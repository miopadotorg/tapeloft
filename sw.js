// Keeps Tapeloft on the device, so that it opens and works without internet.
// The app is stored as one exact version: every file is checked against the list in sw-files.js, so an
// update can never mix old and new files. Large extras (instruments, the splitter) are kept once used.
importScripts('sw-files.js');
const { build, files } = self.TAPELOFT; // files: path -> [hash or '', bytes]
const STORE = 'tapeloft-files';
const WEB = 'tapeloft-web';
const base = self.registration.scope;
// Downloads of a fixed version from elsewhere, which AI tools and sharing need. They never change.
const PINNED = [/^https:\/\/cdn\.jsdelivr\.net\/npm\/(@[\w-]+\/)?[\w-]+@\d/, /^https:\/\/storage\.googleapis\.com\/magentadata\/js\/checkpoints\//];

// The code of the AI tools belongs to the app; their models are fetched when wanted.
const groupOf = (path) => (path.startsWith('samples/') ? 'sounds' : path.startsWith('js/ai/') && files[path][1] > 100000 ? 'tools' : 'app');
const keyOf = (path) => `${base}${path}?v=${files[path][0]}`;
const listed = (path) => Object.prototype.hasOwnProperty.call(files, path);

async function right(path, res) {
  if (!files[path][0]) return true; // config.js is yours to change
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', await res.arrayBuffer()));
  return [...hash.subarray(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('') === files[path][0];
}

async function fetchNew(store, path) {
  const res = await fetch(new Request(`${base}${path}`, { cache: 'no-cache', credentials: 'same-origin' }));
  if (res.status !== 200 || !await right(path, res.clone())) throw new Error(`${path} does not belong to this version`);
  await store.put(keyOf(path), res);
}

async function install() {
  const store = await caches.open(STORE);
  const waiting = Object.keys(files).filter((path) => groupOf(path) === 'app');
  const work = async () => {
    for (let path; (path = waiting.pop());) if (!files[path][0] || !await store.match(keyOf(path))) await fetchNew(store, path);
  };
  await Promise.all([1, 2, 3, 4, 5, 6].map(work));
}
self.addEventListener('install', (event) => event.waitUntil(install()));

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  const store = await caches.open(STORE);
  const mine = new Set(Object.keys(files).map(keyOf));
  for (const request of await store.keys()) if (!mine.has(request.url)) await store.delete(request);
  await self.clients.claim();
})()));

async function serve(event, path) {
  const store = await caches.open(STORE);
  const hit = await store.match(keyOf(path), { ignoreVary: true });
  if (hit) {
    if (!files[path][0]) event.waitUntil(fetchNew(store, path).catch(() => {}));
    return hit;
  }
  const res = await fetch(event.request);
  if (res.status === 200) {
    const copy = res.clone();
    event.waitUntil((async () => { if (await right(path, copy.clone())) await store.put(keyOf(path), copy); })().catch(() => {}));
  }
  return res;
}

async function serveWeb(event) {
  const store = await caches.open(WEB).catch(() => null);
  const hit = await store?.match(event.request.url);
  if (hit) return hit;
  const res = await fetch(new Request(event.request.url, { mode: 'cors', credentials: 'omit' }));
  if (res.status === 200 && store) event.waitUntil(store.put(event.request.url, res.clone()).catch(() => {}));
  return res;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  const page = url.origin + url.pathname;
  if (page.startsWith(base)) {
    const path = page.slice(base.length) || 'index.html';
    if (listed(path)) event.respondWith(serve(event, path));
  } else if (PINNED.some((p) => p.test(request.url))) event.respondWith(serveWeb(event));
});

self.addEventListener('message', (event) => {
  if (event.data === 'use') return self.skipWaiting();
  const port = event.ports[0];
  if (event.data !== 'status' || !port) return;
  event.waitUntil((async () => {
    const store = await caches.open(STORE);
    const have = new Set((await store.keys()).map((r) => r.url));
    const groups = {};
    for (const path of Object.keys(files)) {
      const g = (groups[groupOf(path)] ??= { bytes: 0, kept: 0, missing: [] });
      g.bytes += files[path][1];
      if (have.has(keyOf(path))) g.kept += files[path][1];
      else g.missing.push([path, files[path][1]]);
    }
    port.postMessage({ build, groups });
  })());
});
