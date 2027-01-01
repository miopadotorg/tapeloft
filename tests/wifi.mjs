// Sharing over Wi-Fi: starts wifi/server.mjs, then uses it from this computer (http://localhost) and as
// another device would (https on the network address).   node tests/wifi.mjs
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { browserType } from './browser.mjs';

const { SHOTS, LAME_PATH } = process.env;
const root = path.resolve(fileURLToPath(import.meta.url), '../..');
const dataFolder = fs.mkdtempSync(path.join(os.tmpdir(), 'tapeloft-wifi-'));
const PORT = 8600 + Math.floor(Math.random() * 300);

let server;
let printed = '';
async function startServer() {
  printed = '';
  server = spawn(process.execPath, [path.join(root, 'wifi/server.mjs'), '--data', dataFolder, '--port', String(PORT), '--local-port', String(PORT + 400)], { stdio: ['ignore', 'pipe', 'inherit'] });
  server.stdout.on('data', (d) => { printed += d; });
  await until('the server to start', () => printed.includes('Ctrl+C'));
}
const stopServer = () => new Promise((resolve) => { server.once('exit', resolve); server.kill('SIGINT'); });

async function until(what, check, ms = 15000) {
  const end = Date.now() + ms;
  let last;
  while (Date.now() < end) {
    try { if (await check()) return; } catch (err) { last = err; }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for: ${what}${last ? ` (${last.message})` : ''}`);
}
const ok = (text) => console.log(`ok ${text}`);
process.on('exit', () => { server?.kill(); fs.rmSync(dataFolder, { recursive: true, force: true }); });

await startServer();
const local = `http://localhost:${PORT + 400}/`;
const lan = printed.match(/https:\/\/[\d.]+:\d+\//)?.[0];
assert.ok(lan, `This test needs a network interface.\n${printed}`);
ok('the server starts and prints its Wi-Fi address');

// Only the app is served: not the keys, the data or the server itself.
const get = (pathname, headers = {}) => new Promise((resolve, reject) => {
  http.get({ host: '127.0.0.1', port: PORT + 400, path: pathname, headers }, (res) => { res.resume(); resolve(res.statusCode); }).on('error', reject);
});
for (const p of ['/wifi/data/db.json', '/wifi/server.mjs', '/js/../wifi/server.mjs', '/js/%2e%2e/wifi/server.mjs', '/.git/config', '/js/..%2fwifi/db.mjs', '/files/takes/../certificate.json']) {
  assert.notEqual(await get(p), 200, p);
}
assert.equal(await get('/', { host: 'evil.example' }), 403);
assert.equal(await get('/'), 200);
ok('only the app is served, and only under this computer’s own addresses');

// The network address is this computer: a system proxy, where one is set, must not be asked for it.
const direct = [process.env.no_proxy || process.env.NO_PROXY, new URL(lan).hostname].filter(Boolean).join(',');
const browser = await browserType.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'], env: { ...process.env, no_proxy: direct, NO_PROXY: direct } });
const errors = [];
const internet = [];
async function person(label, { at = lan, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ignoreHTTPSErrors: true, ...options, permissions: ['microphone'] });
  // As on a Wi-Fi with no internet: nothing outside the server answers.
  await context.route((u) => !['localhost', new URL(lan).hostname].includes(u.hostname) && u.protocol.startsWith('http'), (r) => {
    internet.push(new URL(r.request().url()).hostname);
    if (LAME_PATH && r.request().url().endsWith('lame.min.js')) return r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(LAME_PATH) });
    return r.abort();
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.home = at;
  return page;
}

const run = (page, body, arg) => page.evaluate(`(async (arg) => {
  const [{ app, edit, undo, buffers }, { collab, peers }] = await Promise.all([import('/js/app.js'), import('/js/collab.js')]);
  ${body}
})(${JSON.stringify(arg ?? null)})`);
// The parts of a song everyone should agree on.
const shared = (page) => run(page, `
  const p = structuredClone(app.project);
  for (const k of ['id', 'cloud', 'metronome', 'countIn', 'loop']) delete p[k];
  for (const t of p.tracks) { delete t.autoParam; for (const c of t.clips) c.notes?.sort((a, b) => a.s - b.s || a.p - b.p); }
  const stable = (v) => Array.isArray(v) ? v.map(stable) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => [k, stable(v[k])])) : v;
  return stable(p);`);
const converged = async (a, b, what) => {
  let diff;
  await until(what, async () => {
    try { assert.deepEqual(await shared(a), await shared(b)); return true; } catch (err) { diff = err; return false; }
  }).catch((err) => { throw diff || err; });
};

const ann = await person('Ann', { at: local });
await ann.goto(local);
await ann.waitForSelector('.clip');
await ann.click('#collab');
assert.ok((await ann.textContent('#wifi-note')).includes(lan));
await ann.fill('#collab-name', 'Ann');
await ann.click('#collab-share');
await until('Ann to be live', async () => (await ann.getAttribute('.collab-status', 'data-status')) === 'live');
const link = await ann.inputValue('#invite-link');
assert.ok(link.startsWith(`${lan}?join=`), link);
assert.match(link, /\?join=[0-9a-f]{32}$/);
ok('the owner shares a song and the invite link names the Wi-Fi address');

const bo = await person('Bo');
await bo.goto(link);
await bo.fill('#collab-name', 'Bo');
await bo.click('#join-confirm');
await until('Bo to be live', async () => (await run(bo, 'return collab.status;')) === 'live');
await converged(ann, bo, 'the joined song to match');
assert.ok(await bo.evaluate(() => isSecureContext && !!navigator.mediaDevices?.getUserMedia));
ok('another device joins over https and sees the same song');

await until('both to see each other', async () => (await run(ann, 'return peers().length;')) === 1 && (await run(bo, 'return peers().length;')) === 1);
await Promise.all([
  run(ann, "edit(() => { app.project.tracks[0].mute = true; app.project.tracks[0].clips[0].notes.push({ p: 2, s: 0.25, d: 0.25, v: 0.8 }); });"),
  run(bo, "edit(() => { app.project.bpm = 101; app.project.tracks[0].clips[0].notes.push({ p: 3, s: 0.75, d: 0.25, v: 0.8 }); });")
]);
await converged(ann, bo, 'simultaneous edits to merge');
assert.equal(await run(ann, 'return app.project.bpm;'), 101);
ok('both are online and simultaneous edits survive');

await bo.context().setOffline(true);
await run(bo, "edit(() => { app.project.tracks[1].solo = true; });");
await run(ann, "edit(() => { app.project.tracks[2].solo = true; });");
await bo.waitForTimeout(1500);
await bo.context().setOffline(false);
await converged(ann, bo, 'offline edits to sync');
ok('edits made while off the Wi-Fi are sent on return');

await ann.fill('#chat-text', 'Take the second verse');
await ann.click('#chat-send');
await bo.click('#collab');
await until('Bo to read the message', async () => (await bo.textContent('.chat-log')).includes('Ann Take the second verse'));
ok('chat arrives');

// Each records, so the microphone works both on this computer and over https.
const recorded = `app.project.tracks.flatMap((t) => t.clips.flatMap((c) => [c.audioId, ...(c.takes || [])])).filter(Boolean)`;
for (const [from, to, name] of [[ann, bo, 'Ann'], [bo, ann, 'Bo']]) {
  const before = await run(from, `const { select } = await import('/js/app.js'); select(app.project.tracks.at(-1).id); return ${recorded};`);
  await from.click('#record');
  await until('the count-in to be over', () => run(from, "const { engine } = await import('/js/app.js'); return app.recording && engine.playing && engine.now() > 0.5;"));
  await from.waitForTimeout(2500);
  await from.click('#record');
  let take;
  await until(`${name} to have a take`, async () => (take = (await run(from, `return ${recorded};`)).find((id) => !before.includes(id))));
  await until(`${name}’s take and its audio to arrive`, async () => run(to, `return ${recorded}.includes(arg) && buffers.get(arg)?.duration > 1;`, take), 20000);
}
ok('recordings reach the other person, both ways');

// Someone on the Wi-Fi without the link.
const songId = await run(ann, 'return app.project.cloud.id;');
const audioId = await run(ann, 'return app.project.tracks.at(-1).clips[0].audioId;');
const outsider = await person('Cy');
await outsider.goto(lan);
await outsider.waitForSelector('.clip');
const probe = await outsider.evaluate(async ([song, audio]) => {
  const { wifiClient } = await import('/js/wifi.js');
  const db = wifiClient({ persist: false });
  const signedOut = (await db.from('songs').select('id').eq('id', song)).error?.code;
  await db.auth.signInAnonymously();
  const read = async (table) => (await db.from(table).select('*').eq('song_id', song)).data?.length ?? 0;
  const joined = await new Promise((resolve) => {
    const channel = db.channel(`song:${song}`);
    setTimeout(() => { channel.close(); resolve('timeout'); }, 3000);
    channel.subscribe((s) => { channel.close(); resolve(s); });
  });
  return {
    signedOut, songs: (await db.from('songs').select('id').eq('id', song)).data.length,
    members: await read('song_members'), changes: await read('song_ops'), chat: await read('song_messages'), invite: await read('song_invites'),
    users: (await db.from('users').select('*')).error?.code,
    push: (await db.rpc('push_ops', { p_song: song, p_batch: 'x', p_ops: [] })).error?.code,
    write: Boolean((await db.from('song_messages').insert({ song_id: song, body: 'hi' })).error),
    take: Boolean((await db.storage.from('takes').download(`${song}/${audio}.wav`)).error),
    list: Boolean((await db.storage.from('takes').list(song)).error),
    badCode: (await db.rpc('join_song', { p_code: '0'.repeat(32), p_name: 'Cy' })).error?.code,
    joined
  };
}, [songId, audioId]);
assert.deepEqual(probe, { signedOut: '42501', songs: 0, members: 0, changes: 0, chat: 0, invite: 0, users: '22023', push: '42501', write: true, take: true, list: true, badCode: '22023', joined: 'CHANNEL_ERROR' });
ok('someone without the link cannot read, write or listen');

// Bad or oversized requests get an answer and leave the server running.
const big = await outsider.evaluate(async () => {
  const { wifiClient } = await import('/js/wifi.js');
  const db = wifiClient({ persist: false });
  await db.auth.signInAnonymously();
  const { data } = await db.auth.getSession();
  return (await db.storage.from('posts').upload(`${data.session.user.id}/big.wav`, new Blob([new Uint8Array(51 * 1024 * 1024)]))).error?.statusCode;
});
assert.equal(big, '413');
await new Promise((resolve) => {
  const socket = net.connect(PORT + 400, '127.0.0.1', () => socket.end('GET http://[ HTTP/1.1\r\nHost: localhost\r\n\r\n'));
  socket.on('close', resolve).on('error', resolve).resume();
});
assert.equal(await get('/'), 200);
ok('bad and oversized requests are turned down');

for (let i = 1; i <= 55; i++) {
  await run(ann, 'edit(() => { app.project.tracks[0].pan = arg / 100; });', i);
  await ann.waitForTimeout(130);
}
await converged(ann, bo, 'a long run of edits to arrive');
await until('a snapshot to be stored', () => JSON.parse(fs.readFileSync(path.join(dataFolder, 'db.json'))).songs[0].snapshot_seq >= 50);
ok('a long session stores a snapshot');

// Restarting the computer keeps songs, sign-ins and the certificate.
const certificate = fs.readFileSync(path.join(dataFolder, 'certificate.json'), 'utf8');
await stopServer();
await run(bo, "edit(() => { app.project.tracks[1].vol = 0.33; });");
await bo.waitForTimeout(1200);
await startServer();
await converged(ann, bo, 'edits to arrive after a restart');
assert.equal(await run(ann, 'return app.project.tracks[1].vol;'), 0.33);
assert.equal(fs.readFileSync(path.join(dataFolder, 'certificate.json'), 'utf8'), certificate);
await run(ann, "edit(() => { app.project.tracks[2].vol = 0.5; });");
await converged(ann, bo, 'live updates to resume');
ok('the server can be restarted in the middle of a session');

// ---- Community ----
const open = async (page) => {
  await page.click('#add-square');
  await page.click('[data-tool="community"]');
  await page.waitForSelector('.community [data-tab]');
};
const tab = (page, id) => page.click(`.community [data-tab="${id}"]`);
const profile = async (page, name) => {
  await tab(page, 'profile');
  await page.fill('#profile-name', name);
  await page.click('#profile-save');
  await page.waitForSelector('#cloud-upload');
};
await open(ann);
await open(bo);
await profile(ann, 'Ann');
await profile(bo, 'Bo');
assert.equal(await bo.locator('#account-email').count(), 0, 'no email accounts on Wi-Fi');
await tab(ann, 'publish');
await ann.fill('#post-title', 'Night bus');
await ann.check('#post-forks');
await ann.click('#post-publish');
await ann.waitForSelector('[data-post="Night bus"]', { timeout: 60000 });
await tab(bo, 'feed');
const post = bo.locator('[data-post="Night bus"]');
await post.waitFor();
const media = await bo.evaluate(async () => {
  const card = document.querySelector('[data-post="Night bus"]');
  const player = card.querySelector('audio');
  player.muted = true;
  await player.play();
  player.currentTime = 3;
  await new Promise((r) => setTimeout(r, 800));
  const at = player.currentTime;
  player.pause();
  const cover = await fetch(card.querySelector('img').src);
  return { at, cover: cover.headers.get('content-type') };
});
assert.ok(media.at > 3 && media.cover === 'image/jpeg', JSON.stringify(media));
await post.locator('.like').click();
await bo.waitForFunction(() => document.querySelector('[data-post="Night bus"] .like').textContent.includes('♥ 1'));
await post.locator('[data-comments]').click();
await post.locator('.thread input').fill('nice groove');
await post.locator('[data-send]').click();
await bo.waitForSelector('[data-post="Night bus"] .thread p:has-text("nice groove")');
await post.locator('button:has-text("Follow")').click();
await bo.waitForSelector('[data-post="Night bus"] button:has-text("Following")');
if (SHOTS) await bo.screenshot({ path: path.join(SHOTS, 'wifi-community.png') });
ok('a published track plays on another device, with likes, comments and follows');

await post.locator('button:has-text("Message")').click();
await bo.fill('#dm-text', 'want to sing on this?');
await bo.click('#dm-send');
await bo.waitForSelector('.dm p.mine');
await tab(ann, 'messages');
await ann.click('[data-chat="Bo"]');
await ann.waitForSelector('.dm p:has-text("want to sing on this?")');
await ann.fill('#dm-text', 'yes, send a take');
await ann.press('#dm-text', 'Enter');
await bo.waitForSelector('.dm p:has-text("yes, send a take")', { timeout: 20000 });
ok('direct messages arrive');

await tab(ann, 'opportunities');
await ann.click('.new-opp summary');
await ann.fill('#opp-title', 'Singer wanted');
await ann.fill('#opp-body', 'Looking for a hook.');
await ann.click('#opp-post');
await ann.waitForSelector('[data-opp="Singer wanted"]');
await tab(bo, 'publish');
await bo.fill('#post-title', 'Hook');
await bo.click('#post-publish');
await bo.waitForSelector('[data-post="Hook"]', { timeout: 60000 });
await tab(bo, 'opportunities');
await bo.click('[data-submit="Singer wanted"]');
await bo.waitForSelector('[data-opp="Singer wanted"] .meta:has-text("You submitted")');
await tab(ann, 'opportunities');
await ann.waitForSelector('[data-opp="Singer wanted"] span:has-text("Hook")');
ok('an opportunity gets a submission');

await tab(ann, 'profile');
await until('the follower to show', async () => (await ann.textContent('.community')).includes('1 follower '));
await ann.click('#cloud-upload');
await ann.waitForSelector('[data-cloud]', { timeout: 60000 });
await ann.locator('[data-cloud] button:has-text("Open")').first().click();
await until('the kept song to open', async () => !(await ann.locator('#modal').evaluate((m) => m.open)));
await open(ann);
await tab(ann, 'feed');
await ann.click('[data-filter="mine"]');
const mine = ann.locator('[data-post="Night bus"]');
await mine.locator('button:has-text("Delete")').click();
await mine.locator('button:has-text("Delete for good?")').click();
await ann.waitForSelector('[data-post="Night bus"]', { state: 'detached' });
ok('a song is kept on the computer and opened again, and a post is deleted');

// Phone layout.
const dee = await person('Dee', { viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true });
await dee.goto(link);
await dee.fill('#collab-name', 'Dee');
await dee.tap('#join-confirm');
await until('Dee to be live', async () => (await dee.getAttribute('.collab-status', 'data-status')) === 'live');
assert.ok(await dee.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
if (SHOTS) await dee.screenshot({ path: path.join(SHOTS, 'wifi-phone.png') });
ok('a phone joins and the panel fits');

// People see each other by opening the page: here the computer says who is there.
const [eve, flo] = [await person('Eve'), await person('Flo', { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })];
for (const [page, name] of [[eve, 'Eve'], [flo, 'Flo']]) {
  await page.addInitScript((n) => localStorage.setItem('tapeloft.name', n), name);
  await page.goto(lan);
  await page.waitForSelector('.clip');
}
await eve.click('#collab');
await eve.click('.near-person:has-text("Flo")');
await flo.click('#near-join');
await until('Flo to be in the song', async () => (await run(flo, 'return collab.status;')) === 'live' && !(await run(flo, 'return !!app.project.cloud.near;')));
await converged(eve, flo, 'the song shared with a tap');
await until('Flo to show as in the song', async () => /In this song/.test(await eve.textContent('.near-person:has-text("Flo")')));
ok('people on the Wi-Fi see each other and share with a tap');

assert.deepEqual(errors, []);
assert.deepEqual([...new Set(internet)].filter((h) => !/^(fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com)$/.test(h)), [], 'sharing reaches nothing on the internet');
ok('no page errors, and nothing needed the internet');
await browser.close();
await stopServer();
process.exit(0);
