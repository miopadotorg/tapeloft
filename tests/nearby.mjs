// People on the same Wi-Fi find each other by opening the site, and share a song straight between browsers.
// The meeting point and the STUN server are stand-ins that run here.   node tests/nearby.mjs
// MEETING=ws://… uses a real MQTT broker instead.
import assert from 'node:assert/strict';
import dgram from 'node:dgram';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { browserType, name as browserName } from './browser.mjs';

const { SHOTS, MEETING } = process.env;
const root = path.resolve(fileURLToPath(import.meta.url), '../..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://x').pathname;
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}).listen(0);

// Says that whoever asks comes from `address`.
const here = Object.values(os.networkInterfaces()).flat().find((a) => a.family === 'IPv4' && !a.internal)?.address;
assert.ok(here, 'This test needs a network interface.');
async function stun(address) {
  const socket = dgram.createSocket('udp4');
  socket.on('message', (m, from) => {
    if (m.readUInt16BE(0) !== 1) return;
    const out = Buffer.alloc(32);
    out.writeUInt16BE(0x0101, 0);
    out.writeUInt16BE(12, 2);
    m.copy(out, 4, 4, 20);
    out.writeUInt16BE(0x0020, 20);
    out.writeUInt16BE(8, 22);
    out[25] = 1;
    out.writeUInt16BE(from.port ^ 0x2112, 26);
    address.split('.').forEach((b, i) => { out[28 + i] = Number(b) ^ m[4 + i]; });
    socket.send(out, from.port, from.address);
  });
  await new Promise((r) => socket.bind(0, '0.0.0.0', r));
  return `stun:${here}:${socket.address().port}`;
}
const home = await stun('203.0.113.7');
const elsewhere = await stun('198.51.100.9');

// An MQTT broker that does the little that is needed.
const clients = new Set();
const overheard = [];
function broker(ws) {
  const me = { ws, topics: [] };
  clients.add(me);
  ws.onClose(() => clients.delete(me));
  ws.onMessage((data) => {
    const m = Buffer.from(data);
    let at = 1;
    while (m[at++] & 128);
    const kind = m[0] >> 4;
    if (kind === 1) ws.send(Buffer.from([0x20, 2, 0, 0]));
    if (kind === 8) {
      for (let i = at + 2; i < m.length;) { const n = m.readUInt16BE(i); me.topics.push(m.toString('utf8', i + 2, i + 2 + n)); i += n + 3; }
      ws.send(Buffer.from([0x90, 2 + me.topics.length, m[at], m[at + 1], ...me.topics.map(() => 0)]));
    }
    if (kind === 12) ws.send(Buffer.from([0xd0, 0]));
    if (kind === 3) {
      overheard.push(m);
      const topic = m.toString('utf8', at + 2, at + 2 + m.readUInt16BE(at));
      for (const c of clients) if (c.topics.includes(topic)) c.ws.send(m);
    }
  });
}

// Firefox only connects over the network the page came from, so there it has to come from a real one.
const HOST = browserName === 'firefox' ? here : 'localhost';
const browser = await browserType.launch({ secureHost: HOST, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
const points = MEETING ? [MEETING] : ['wss://one.example/mqtt', 'wss://two.example/mqtt'];
const PHONE = { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true };
async function device(name, { at = home, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
  await context.route(/^https:/, (r) => r.abort());
  await context.route('**/js/config.js', (r) => r.fulfill({ contentType: 'text/javascript', body: `export const SUPABASE_URL = '', SUPABASE_KEY = ''; export const NEARBY_MEETING_POINTS = ${JSON.stringify(points)}; export const NEARBY_STUN = [${JSON.stringify(at)}];` }));
  await context.routeWebSocket(/^wss:/, broker);
  if (name) await context.addInitScript((n) => { if (location.protocol === 'http:') localStorage.getItem('tapeloft.name') ?? localStorage.setItem('tapeloft.name', n); }, name);
  // Safari has the system look up hidden .local names. WebKit elsewhere cannot, so do it for it.
  if (browserName === 'webkit') await context.addInitScript((address) => {
    const set = RTCPeerConnection.prototype.setRemoteDescription;
    RTCPeerConnection.prototype.setRemoteDescription = function (d) { return set.call(this, { type: d.type, sdp: d.sdp.replace(/ [\w-]+\.local /g, ` ${address} `) }); };
  }, here);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  page.on('console', (m) => { if (process.env.LOUD) console.log(name, m.text().slice(0, 300)); });
  page.setDefaultTimeout(10000);
  await page.goto(`http://${HOST}:${server.address().port}/`);
  await page.waitForSelector('.clip');
  return page;
}
const run = (page, body, arg) => page.evaluate(`(async (arg) => {
  const [A, { collab, peers }, N, M] = await Promise.all([import('/js/app.js'), import('/js/collab.js'), import('/js/nearby.js'), import('/js/model.js')]); const { app, edit, undo, buffers } = A;
  ${body}
})(${JSON.stringify(arg ?? null)})`);
async function until(what, check, ms = 15000) {
  const end = Date.now() + ms;
  let last;
  while (Date.now() < end) {
    try { if (await check()) return; } catch (err) { last = err; }
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error(`Timed out waiting for: ${what}${last ? ` (${last.message})` : ''}`);
}
const shared = (page) => run(page, `
  const p = structuredClone(app.project);
  for (const k of ['id', 'cloud', 'metronome', 'countIn', 'loop']) delete p[k];
  for (const t of p.tracks) { delete t.autoParam; for (const c of t.clips) c.notes?.sort((a, b) => a.s - b.s || a.p - b.p); }
  const stable = (v) => Array.isArray(v) ? v.map(stable) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => [k, stable(v[k])])) : v;
  return JSON.stringify(stable(p));`);
const converged = (a, b, what) => until(what, async () => await shared(a) === await shared(b));
const sees = (page, name) => until(`${name} to be seen`, () => run(page, 'return N.nearby.people.some((p) => p.name === arg);', name), 20000);
const live = (page) => until('the song to be live', () => run(page, "return collab.status === 'live';"));
const ok = (text) => console.log(`ok ${text}`);
const shot = (page, name) => SHOTS && page.screenshot({ path: `${SHOTS}/near-${name}.png` });

// Only the page is opened. Nothing is pressed.
const started = Date.now();
const [ann, bo, far] = await Promise.all([device('Ann'), device('Bo', PHONE), device('Far', { at: elsewhere })]);
await Promise.all([sees(ann, 'Bo'), sees(bo, 'Ann')]);
console.log(`   found each other in ${((Date.now() - started) / 1000).toFixed(1)} s, pages included`);
assert.equal(await ann.textContent('#near-count'), '1');
assert.equal(await run(far, 'return N.nearby.people.length;'), 0);
assert.equal(await run(ann, 'return N.nearby.people.length;'), 1);
ok('opening the site is enough to see each other, and only on the same network');

// What is given out and accepted: hidden names and private addresses, never one on the internet.
assert.deepEqual(await run(ann, `return N.onlyLocal(['v=0', 'a=candidate:1 1 udp 1 ab-12.local 5 typ host', 'a=candidate:1 1 udp 1 192.168.1.4 5 typ host', 'a=candidate:1 1 udp 1 8.8.8.8 5 typ host', 'a=candidate:1 1 udp 1 192.168.1.4 5 typ srflx', 'a=candidate:1 1 udp 1 2001:db8::1 5 typ host', 'a=candidate:1 1 udp 1 fd12::1 5 typ host', 'a=candidate:1 1 udp 1 172.32.0.1 5 typ host'].join('\\r\\n')).split('\\r\\n').map((l) => l.split(' ')[4]);`), [undefined, 'ab-12.local', '192.168.1.4', 'fd12::1']);
if (!MEETING) {
  const all = Buffer.concat(overheard).toString('latin1');
  for (const word of ['Ann', 'Bo', 'hello', 'candidate', '203.0.113.7', 'First light']) assert.ok(!all.includes(word), `the meeting point can read “${word}”`);
}
ok('the meeting point learns no names, songs or addresses');

// Tap a name, press Open.
await ann.click('#collab');
await shot(ann, 'list');
await ann.click('[data-near]');
await bo.waitForSelector('#near-join');
assert.match(await bo.textContent('#modal h2'), /^Ann wants to share a song$/);
await shot(bo, 'offer');
await bo.click('#near-join');
await Promise.all([live(ann), live(bo)]);
await converged(ann, bo, 'the song to arrive');
await until('Bo to show as in the song', async () => /In this song/.test(await ann.textContent('[data-near]')));
await shot(ann, 'live'); await shot(bo, 'live-phone');
ok('tap a name, they press Open, and both have the song');

await run(ann, "edit(() => { app.project.bpm = 101; });");
await run(bo, "edit(() => { app.project.tracks[0].clips[0].notes.push({ p: 1, s: 0.5, d: 0.25, v: 0.8 }); });");
await converged(ann, bo, 'edits both ways');
assert.equal(await run(bo, 'return app.project.bpm;'), 101);
await bo.fill('#chat-text', 'hello from the phone');
await bo.click('#chat-send');
await until('the message', () => run(ann, "return collab.messages.some((m) => m.name === 'Bo' && m.body === 'hello from the phone');"));
ok('edits and chat go both ways');

// Recordings, one of them long: 40 seconds in stereo is 7 MB.
const add = (page, id, seconds) => run(page, `
  const b = new AudioBuffer({ length: 44100 * arg.seconds, numberOfChannels: 2, sampleRate: 44100 });
  for (const ch of [0, 1]) { const d = b.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = 0.3 * Math.sin(i / (20 + ch)); }
  await A.storeAudio(arg.id, b);
  edit(() => { const t = M.newTrack('audio', app.project, { name: arg.id }); t.clips.push({ id: 'c' + arg.id, type: 'audio', name: 'Take', start: 0, audioId: arg.id, offset: 0, dur: arg.seconds, gain: 1, fadeIn: 0, fadeOut: 0 }); app.project.tracks.push(t); });`, { id, seconds });
const same = (page, id, seconds) => run(page, "const b = buffers.get(arg.id); return !!b && Math.abs(b.duration - arg.seconds) < 0.01 && Math.abs(b.getChannelData(1)[1000] - 0.3 * Math.sin(1000 / 21)) < 0.001;", { id, seconds });
await add(ann, 'fromann', 2);
await until('Ann’s recording at Bo', () => same(bo, 'fromann', 2));
await add(bo, 'frombo', 40);
await run(bo, 'edit(() => { app.project.bpm = 99; });');
await until('Bo’s long recording at Ann', () => same(ann, 'frombo', 40), 30000);
await converged(ann, bo, 'the recordings');
ok('recordings go both ways, long ones too');

// The device that shares is reloaded: sharing goes on, with what Bo did meanwhile.
await run(bo, "edit(() => { app.project.swing = 0.2; });");
await converged(ann, bo, 'before the reload');
await new Promise((r) => setTimeout(r, 600));
await ann.goto('about:blank');
await until('Bo to notice', () => run(bo, "return collab.status === 'offline';"));
await run(bo, "edit(() => { app.project.name = 'Changed alone'; });");
await shot(bo, 'away');
assert.match(await bo.textContent('.collab-status'), /Ann is out of reach/);
await ann.goto(`http://${HOST}:${server.address().port}/`);
await ann.waitForSelector('.clip');
await live(ann);
await until('Bo to be back', () => run(bo, "return collab.status === 'live';"), 30000);
await converged(ann, bo, 'what Bo did alone');
assert.equal(await run(ann, 'return app.project.name;'), 'Changed alone');
await until('both to show as online', async () => await run(ann, 'return peers().length;') === 1 && await run(bo, 'return peers().length;') === 1);
ok('sharing goes on after the sharing device reloads');

// The one who joined reloads and is still in the song.
await bo.reload();
await bo.waitForSelector('.clip');
await until('Bo to be live again', () => run(bo, "return collab.status === 'live';"), 30000);
await run(bo, "edit(() => { app.project.bpm = 88; });");
await converged(ann, bo, 'an edit after Bo’s reload');
assert.equal(await run(ann, 'return collab.members.length;'), 2);
ok('so it does after the other one reloads');

// A third person joins, says no first, and hides.
const cy = await device('Cy');
await sees(ann, 'Cy');
await run(ann, "const T = await import('/js/timeline.js'); T.openPanel('collab');");
await ann.click('.near-person:has-text("Cy")');
await cy.click('#near-later');
await until('the no', async () => /Said not now/.test(await ann.textContent('.near-person:has-text("Cy")')));
await ann.click('.near-person:has-text("Cy")');
await cy.click('#near-join');
await live(cy);
await run(cy, "edit(() => { app.project.bpm = 77; });");
await Promise.all([converged(ann, cy, 'three people'), converged(bo, cy, 'three people')]);
ok('a third person can say no, and join later');

// Someone who is not in the song cannot get at it, even from the same Wi-Fi.
const dee = await device('Dee');
await sees(dee, 'Ann');
const refused = await run(dee, `
  const id = N.nearby.people.find((p) => p.name === 'Ann').id;
  const { guestOf } = await import('/js/nearsong.js');
  const db = guestOf(arg, id);
  await db.auth.signInAnonymously();
  const out = [await db.from('songs').select('*'), await db.rpc('join_song', { p_code: 'guess', p_name: 'Dee' }), await db.storage.from('takes').download(arg + '/fromann.wav'), await db.from('users').select('*'), await db.rpc('create_song', { p_snapshot: {}, p_name: 'x' })];
  return out.map((o) => (o.error ? 'refused' : JSON.stringify(o.data)));`, await run(ann, 'return collab.songId;'));
assert.deepEqual(refused, ['[]', 'refused', 'refused', 'refused', 'refused']);
await run(dee, 'N.setNearby(false);');
await until('Dee to vanish', () => run(ann, "return !N.nearby.people.some((p) => p.name === 'Dee');"));
await dee.reload();
await dee.waitForSelector('.clip');
await new Promise((r) => setTimeout(r, 1500));
assert.equal(await run(dee, 'return N.nearby.state;'), 'off');
ok('nobody gets in uninvited, and hiding works');

// Stop sharing: the others keep a copy of their own.
await ann.click('#collab-stop');
await ann.click('#collab-stop');
await until('the others to be told', async () => await run(bo, 'return !collab.songId && !app.project.cloud && app.project.bpm === 77;') && await run(cy, 'return !collab.songId;'), 25000);
await until('the list to be back', () => run(ann, "return !collab.songId && N.nearby.people.length === 2;"));
ok('after sharing stops, everyone keeps a copy');

// The name is changed, someone is recording, and small screens.
await run(ann, "const T = await import('/js/timeline.js'); T.openPanel('collab');");
await ann.fill('#near-name', 'Annabel');
await ann.press('#near-name', 'Enter');
await sees(cy, 'Annabel');
await run(cy, 'app.recording = {};');
await ann.click('.near-person:has-text("Cy")');
await until('busy', async () => /Is recording/.test(await ann.textContent('.near-person:has-text("Cy")')));
await run(cy, 'app.recording = null;');
await run(bo, "const T = await import('/js/timeline.js'); T.openPanel('collab');");
for (const [width, height] of [[320, 568], [360, 640], [390, 780], [780, 390]]) {
  await bo.setViewportSize({ width, height });
  await new Promise((r) => setTimeout(r, 250));
  const wide = await bo.evaluate((w) => [document.documentElement.scrollWidth, ...[...document.querySelectorAll('.near-card, .near-card *')].map((e) => e.getBoundingClientRect().right)].filter((n) => n > w + 0.5), width);
  assert.deepEqual(wide, [], `too wide at ${width}×${height}`);
  await shot(bo, `${width}`);
}
ok('names can be changed, a recording is not interrupted, and small screens fit');

// Without a way to find out the network, or without a meeting point, it says so.
const lost = await device('Lost', { at: 'stun:127.0.0.1:9' });
await until('no network', () => run(lost, "return N.nearby.state === 'no-network';"));
await lost.click('#collab');
assert.match(await lost.textContent('.near-none'), /Could not look around/);
ok('it says when it cannot look around');

assert.deepEqual(errors, []);
ok('no page errors');
await browser.close();
process.exit(0);
