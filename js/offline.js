// Installing Tapeloft, using it without internet, and moving to a new version.
import { app, flushSave, hooks } from './app.js';
import { isHosted } from './files.js';
import { screen } from './screens.js';
import { onWifi } from './collab.js';
import { h, toast } from './dom.js';

// A copy on your own computer needs no keeping, and there it would hide changes to the code.
// (localStorage 'tapeloft.offline' = '1' turns it on there, for the tests.)
const local = /^(localhost|127\.\d+\.\d+\.\d+|\[::1\])$/.test(location.hostname);
const wanted = () => { try { return localStorage.getItem('tapeloft.offline') === '1'; } catch { return false; } };
const possible = () => 'serviceWorker' in navigator && window.isSecureContext && !isHosted() && window.top === window && !onWifi() && (!local || wanted());

let registration = null;
let problem = '';
let installer = null; // the browser's own install question, when it has one
let redraw = () => {};
export const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installer = e; redraw(); });
addEventListener('appinstalled', () => { installer = null; redraw(); });

export async function startOffline() {
  if (!possible()) return;
  const before = navigator.serviceWorker.controller;
  let asked = false;
  let offered = null;
  const offer = (worker) => {
    if (!worker || worker === offered || !navigator.serviceWorker.controller) return;
    offered = worker;
    toast('A new version of Tapeloft is ready.', [['Use it now', async () => {
      if (app.recording) await hooks.stop();
      await flushSave();
      asked = true;
      worker.postMessage('use');
    }]]);
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (asked) location.reload();
    else if (before) toast('Tapeloft was updated in another tab.', [['Reload', async () => { await flushSave(); location.reload(); }]]);
  });
  try {
    registration = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
  } catch (err) {
    problem = 'This browser did not allow it.';
    console.warn('Not kept for offline use', err);
    return;
  }
  const follow = (worker) => worker?.addEventListener('statechange', () => {
    if (worker.state === 'installed') offer(worker);
    if (worker.state === 'redundant' && !registration.active) problem = 'The app could not be stored. It tries again the next time you open it.';
    if (worker.state === 'activated') keepWhatIsUsed();
    redraw();
  });
  offer(registration.waiting);
  follow(registration.installing);
  registration.addEventListener('updatefound', () => follow(registration.installing));
  // An installed app can stay open for days.
  let looked = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || Date.now() - looked < 3600e3) return;
    looked = Date.now();
    registration.update().catch(() => {});
  });
  if (before) keepWhatIsUsed();
}

function ask() {
  const worker = registration?.active;
  if (!worker) return Promise.resolve(null);
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    const give = setTimeout(() => resolve(null), 8000);
    port1.onmessage = (e) => { clearTimeout(give); resolve(e.data); };
    worker.postMessage('status', [port2]);
  });
}

// What this page loaded before the service worker was there, such as the instruments of the open song.
async function keepWhatIsUsed() {
  const status = await ask();
  if (!status || !navigator.serviceWorker.controller) return;
  const used = new Set(performance.getEntriesByType('resource').map((r) => r.name));
  for (const { missing } of Object.values(status.groups)) {
    for (const [path] of missing) if (used.has(new URL(path, document.baseURI).href)) await fetch(path).then((r) => r.arrayBuffer()).catch(() => {});
  }
}

const mb = (bytes) => `${Math.max(1, Math.round(bytes / 1e6))} MB`;
const ready = (group) => group && !group.missing.length;

// Fetching a file is enough: the service worker keeps it.
async function getGroup(group, onProgress) {
  const todo = [...group.missing];
  let done = group.kept;
  const work = async () => {
    for (let next; (next = todo.pop());) {
      const res = await fetch(next[0]);
      if (!res.ok) throw new Error('The download stopped. Check your connection and try again.');
      await res.arrayBuffer();
      done += next[1];
      onProgress(done / group.bytes);
    }
  };
  await Promise.all([work(), work(), work(), work()]);
}

const touchMac = () => /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
function howToInstall() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) || touchMac()) {
    return [h('ol', { class: 'steps' },
      h('li', {}, 'Open this page in Safari and tap Share.'),
      h('li', {}, 'Choose Add to Home Screen, then Add.')),
    h('p', { class: 'meta' }, 'On iPhone and iPad the installed app keeps its own songs, apart from the ones in Safari. To bring yours over, back them up first (Settings, Backup) and open that file in the app.')];
  }
  if (/Macintosh/.test(ua) && /Version\/.*Safari/.test(ua)) return [h('p', {}, 'In Safari’s menu bar choose File, then Add to Dock.'), h('p', { class: 'meta' }, 'The installed app keeps its own songs. Back them up first (Settings, Backup) and open that file in the app.')];
  if (/Android/.test(ua)) return [h('p', {}, 'In your browser’s menu choose Add to Home screen or Install app.')];
  if (/Firefox/.test(ua)) return [h('p', {}, 'Firefox on a computer may not install web apps. Tapeloft still works offline in it: open the same address. Chrome and Edge can install it.')];
  return [h('p', {}, 'In the address bar or the browser’s menu, choose Install Tapeloft.')];
}

export function offlineScreen() {
  const body = h('div', { class: 'offline', id: 'offline' });
  let busy = false;
  const draw = async () => {
    if (busy) return;
    const status = await ask();
    const group = (id, title, text) => {
      const g = status.groups[id];
      const button = h('button', {
        class: 'pill', 'data-keep': id, disabled: ready(g), onclick: async () => {
          busy = true;
          button.disabled = true;
          try {
            await getGroup(g, (part) => { button.textContent = `${Math.round(part * 100)}%`; });
            // The last ones are still being stored.
            await new Promise((r) => setTimeout(r, 600));
          } catch (err) { toast(err.message); }
          busy = false;
          draw();
        }
      }, ready(g) ? 'On this device' : `Get (${mb(g.bytes - g.kept)})`);
      return h('div', { class: 'song' }, h('div', {}, h('strong', {}, title), h('span', {}, text)), button);
    };
    const working = ready(status?.groups.app);
    body.replaceChildren(
      h('h3', {}, 'Without internet'),
      ...(!possible() ? [h('p', { id: 'offline-state' }, isHosted() || window.top !== window ? 'This copy runs inside another page, so it cannot work offline. The Tapeloft website can.'
        : onWifi() ? 'This copy comes from a computer on your Wi-Fi, so it needs that computer, but no internet.'
          : local ? 'This copy is on your own computer, so it needs no internet.' : 'This browser cannot keep Tapeloft for offline use.')]
        : [h('p', { id: 'offline-state' }, working ? 'Ready. Tapeloft opens and works without internet.' : problem || 'Storing Tapeloft on this device…'),
          h('p', { class: 'meta' }, 'Recording, mixing and export all work. Instruments you have used stay too. Inviting people, the community and first-time downloads need internet.')]),
      ...(working ? [group('sounds', 'Instruments and drums', 'The 63 instruments and the drum kits that come with the app'),
        group('tools', 'Splitter, beats and chords', 'The fast splitter, the beat finder and audio to MIDI')] : []),
      h('h3', {}, 'Install'),
      ...(installed() ? [h('p', {}, 'Tapeloft is installed.')]
        : installer ? [h('p', {}, 'Gets its own icon and window, and opens without internet.'), h('button', {
          class: 'pill white', id: 'install', onclick: async () => {
            const prompt = installer;
            installer = null;
            prompt.prompt();
            await prompt.userChoice.catch(() => {});
            draw();
          }
        }, 'Install Tapeloft')]
          : possible() || !(isHosted() || onWifi() || window.top !== window) ? howToInstall() : [h('p', {}, 'Open the Tapeloft website to install it.')]));
  };
  redraw = draw;
  screen('', 'Install and offline', () => { redraw = () => {}; }, body);
  draw();
}
