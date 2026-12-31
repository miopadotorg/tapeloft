// Two browsers on one shared song, against a local Supabase (`supabase start`).
//   SUPABASE_URL=… SUPABASE_KEY=… SUPABASE_LIB=…/@supabase/supabase-js/dist/umd/supabase.js node tests/collab.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { SUPABASE_URL, SUPABASE_KEY, SUPABASE_LIB, SHOT, SHOT_PHONE } = process.env;
assert.ok(SUPABASE_URL && SUPABASE_KEY && SUPABASE_LIB, 'Set SUPABASE_URL, SUPABASE_KEY and SUPABASE_LIB');
const root = path.resolve(fileURLToPath(import.meta.url), '../..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://x').pathname;
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}).listen(0);
const url = `http://localhost:${server.address().port}/`;

const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
async function person(label, options = { viewport: { width: 1440, height: 900 } }) {
  const context = await browser.newContext({ ...options, permissions: ['microphone'] });
  await context.route('**/js/config.js', (r) => r.fulfill({ contentType: 'text/javascript', body: `export const SUPABASE_URL = ${JSON.stringify(SUPABASE_URL)};\nexport const SUPABASE_KEY = ${JSON.stringify(SUPABASE_KEY)};` }));
  await context.route('**/cdn.jsdelivr.net/**', (r) => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(SUPABASE_LIB) }));
  await context.route(/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/, (r) => r.abort());
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.label = label;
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

async function until(what, check, ms = 12000) {
  const end = Date.now() + ms;
  let last;
  while (Date.now() < end) {
    try { if (await check()) return; } catch (err) { last = err; }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for: ${what}${last ? ` (${last.message})` : ''}`);
}
const converged = async (a, b, what) => {
  let diff;
  await until(what, async () => {
    try { assert.deepEqual(await shared(a), await shared(b)); return true; } catch (err) { diff = err; return false; }
  }).catch((err) => { throw diff || err; });
};
const ok = (text) => console.log(`ok ${text}`);

const ann = await person('Ann');
await ann.goto(url);
await ann.waitForSelector('.clip');
await ann.click('#collab');
await ann.fill('#collab-name', 'Ann');
await ann.click('#collab-share');
await until('Ann to be live', async () => (await ann.getAttribute('.collab-status', 'data-status')) === 'live');
const link = await ann.inputValue('#invite-link');
assert.match(link, /\?join=[0-9a-f]{32}$/);
ok('owner shares a song and gets an invite link');

const bo = await person('Bo');
await bo.goto(link);
await bo.fill('#collab-name', 'Bo');
await bo.click('#join-confirm');
await until('Bo to be live', async () => (await run(bo, 'return collab.status;')) === 'live');
await converged(ann, bo, 'the joined song to match');
assert.equal(new URL(bo.url()).search, '');
ok('a second browser joins from the link and sees the same song');

await until('both to see each other', async () => (await run(ann, 'return peers().length;')) === 1 && (await run(bo, 'return peers().length;')) === 1);
await run(bo, "app.trackId = app.project.tracks[1].id; const { refresh } = await import('/js/app.js'); refresh();");
await until('Ann to see Bo on the bass track', async () => (await ann.locator('.head .peers .avatar[title="Bo"]').count()) === 1
  && (await ann.getAttribute('.head:has(.peers .avatar[title="Bo"])', 'data-head')) === (await run(ann, 'return app.project.tracks[1].id;')));
ok('each sees the other online and which track they are on');

// Different things changed at the same moment both survive.
await Promise.all([
  run(ann, "edit(() => { app.project.tracks[0].mute = true; app.project.tracks[2].clips[0].name = 'Ann chords'; });"),
  run(bo, "edit(() => { app.project.tracks[1].vol = 0.33; app.project.bpm = 101; });")
]);
await converged(ann, bo, 'edits to different things to merge');
assert.deepEqual(await run(bo, 'return [app.project.tracks[0].mute, app.project.tracks[2].clips[0].name, app.project.tracks[1].vol, app.project.bpm];'), [true, 'Ann chords', 0.33, 101]);
ok('simultaneous edits to different things both survive');

await Promise.all([
  run(ann, 'edit(() => { app.project.tracks[0].clips[0].notes.push({ p: 2, s: 0.25, d: 0.25, v: 0.8 }); });'),
  run(bo, 'edit(() => { app.project.tracks[0].clips[0].notes.push({ p: 3, s: 0.75, d: 0.25, v: 0.8 }); });')
]);
await converged(ann, bo, 'two drum steps to merge');
assert.equal(await run(ann, 'return app.project.tracks[0].clips[0].notes.filter((n) => (n.p === 2 && n.s === 0.25) || (n.p === 3 && n.s === 0.75)).length;'), 2);
ok('two people adding drum steps to one pattern keep both');

await Promise.all([
  run(ann, "edit(() => { app.project.tracks[3].name = 'Lead A'; });"),
  run(bo, "edit(() => { app.project.tracks[3].name = 'Lead B'; });")
]);
await converged(ann, bo, 'a clash on one field to settle');
assert.match(await run(ann, 'return app.project.tracks[3].name;'), /^Lead [AB]$/);
ok('a clash on the same field settles the same way for both');

await run(ann, "edit(() => { app.project.tracks[1].pan = -0.5; });");
await converged(ann, bo, 'pan to arrive');
await run(bo, "edit(() => { app.project.tracks[2].pan = 0.5; });");
await converged(ann, bo, 'second pan to arrive');
await ann.click('#undo');
await converged(ann, bo, 'undo to arrive');
assert.deepEqual(await run(bo, 'return [app.project.tracks[1].pan, app.project.tracks[2].pan];'), [0, 0.5]);
ok('undo takes back only your own edit');

await run(ann, "edit(() => { app.project.loop.on = false; app.project.metronome = true; });");
await run(ann, "edit(() => { app.project.swing = 0.2; });");
await until('swing to arrive', async () => (await run(bo, 'return app.project.swing;')) === 0.2);
assert.deepEqual(await run(bo, 'return [app.project.loop.on, app.project.metronome];'), [true, false]);
ok('loop and metronome stay personal');

// Offline, then back, including a reload that loses everything in memory.
await bo.context().setOffline(true);
await run(bo, "edit(() => { app.project.tracks[1].solo = true; });");
await run(ann, "edit(() => { app.project.tracks[2].solo = true; });");
await bo.waitForTimeout(1500);
assert.equal(await run(ann, 'return app.project.tracks[1].solo;'), false);
await bo.context().setOffline(false);
await converged(ann, bo, 'offline edits to sync');
assert.deepEqual(await run(ann, 'return [app.project.tracks[1].solo, app.project.tracks[2].solo];'), [true, true]);
ok('edits made offline are sent on reconnect');

await bo.route('**/rest/v1/rpc/push_ops', (r) => r.abort());
await run(bo, "edit(() => { app.project.tracks[1].solo = false; });");
await bo.waitForTimeout(1200);
await run(ann, "edit(() => { app.project.tracks[2].solo = false; });");
await bo.reload();
await bo.unroute('**/rest/v1/rpc/push_ops');
await bo.waitForSelector('.clip');
await converged(ann, bo, 'unsent edits to survive a reload');
assert.deepEqual(await run(ann, 'return [app.project.tracks[1].solo, app.project.tracks[2].solo];'), [false, false]);
ok('unsent edits survive a page reload');

await ann.click('#collab');
await run(ann, "if (app.panel !== 'collab') (await import('/js/timeline.js')).openPanel('collab');");
await ann.fill('#chat-text', 'Take the second verse');
await ann.click('#chat-send');
await until('Bo to get an unread badge', async () => !(await bo.locator('#unread').isHidden()));
await bo.click('#collab');
await until('Bo to read the message', async () => (await bo.textContent('.chat-log')).includes('Ann Take the second verse'));
// Typing is not lost when the other person changes the song.
await bo.fill('#chat-text', 'half a sent');
await run(ann, "edit(() => { app.project.tracks[0].vol = 0.6; });");
await converged(ann, bo, 'volume to arrive');
assert.equal(await bo.inputValue('#chat-text'), 'half a sent');
assert.equal(await run(bo, 'return document.activeElement.id;'), 'chat-text');
await bo.fill('#chat-text', 'On it <img src=x onerror=alert(1)>');
await bo.click('#chat-send');
await until('Ann to get the reply', async () => (await ann.textContent('.chat-log')).includes('Bo On it <img src=x onerror=alert(1)>'));
assert.equal(await ann.locator('.chat-log img').count(), 0);
if (SHOT) await ann.screenshot({ path: SHOT });
ok('chat arrives both ways as plain text, without disturbing typing');

await run(ann, "const { select } = await import('/js/app.js'); select(app.project.tracks.at(-1).id);");
await ann.click('#record');
await ann.waitForTimeout(5000); // past the count-in
await ann.click('#record');
await until('Ann to have a take', async () => (await run(ann, 'return app.project.tracks.at(-1).clips.length;')) === 1);
await until('Bo to get the clip and its audio', async () => run(bo, `
  const clip = app.project.tracks.at(-1).clips[0];
  return Boolean(clip && buffers.get(clip.audioId)?.duration > 1);`), 20000);
ok('a recording reaches the other person with its audio');

// How a voice is tuned is part of the song, and each device makes the tuned version itself.
await run(ann, "edit(() => { app.project.tracks.at(-1).autotune = { on: true, amount: 1, speed: 0 }; app.project.key = { root: 9, scale: 'minor' }; });");
await converged(ann, bo, 'autotune to arrive');
await until('Bo to have the tuned voice', async () => run(bo, `
  const t = app.project.tracks.at(-1); const buffer = buffers.get(t.clips[0].audioId);
  return t.autotune.on && (await import('/js/tuned.js')).voiceFor(t, app.project, buffer) !== buffer;`), 20000);
ok('autotune settings reach the other person');

// Someone without the link.
const outsider = await person('Cy');
await outsider.goto(url);
await outsider.waitForSelector('.clip');
const songId = await run(ann, 'return app.project.cloud.id;');
const audioId = await run(ann, 'return app.project.tracks.at(-1).clips[0].audioId;');
await outsider.addScriptTag({ url: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js' });
const probe = await outsider.evaluate(async ([u, k, song, audio]) => {
  const db = window.supabase.createClient(u, k, { auth: { persistSession: false } });
  const anon = await db.from('songs').select('id').eq('id', song);
  await db.auth.signInAnonymously();
  const read = async (table) => (await db.from(table).select('*').eq('song_id', song)).data?.length ?? 0;
  const channel = db.channel(`song:${song}`, { config: { private: true } });
  const joined = await new Promise((resolve) => {
    setTimeout(() => resolve('timeout'), 8000);
    channel.subscribe((s) => { if (s !== 'CLOSED') resolve(s); });
  });
  return {
    signedOut: anon.data?.length ?? 0,
    songs: (await db.from('songs').select('id').eq('id', song)).data.length,
    members: await read('song_members'), changes: await read('song_ops'), chat: await read('song_messages'), invite: await read('song_invites'),
    push: (await db.rpc('push_ops', { p_song: song, p_batch: 'x', p_ops: [] })).error?.code,
    write: Boolean((await db.from('song_messages').insert({ song_id: song, body: 'hi' })).error),
    take: Boolean((await db.storage.from('takes').download(`${song}/${audio}.wav`)).error),
    selfAdd: Boolean((await db.from('song_members').insert({ song_id: song, user_id: (await db.auth.getUser()).data.user.id, role: 'editor', name: 'Cy' })).error),
    badCode: (await db.rpc('join_song', { p_code: '0'.repeat(32), p_name: 'Cy' })).error?.code,
    joined
  };
}, [SUPABASE_URL, SUPABASE_KEY, songId, audioId]);
const { joined, ...refused } = probe;
assert.deepEqual(refused, { signedOut: 0, songs: 0, members: 0, changes: 0, chat: 0, invite: 0, push: '42501', write: true, take: true, selfAdd: true, badCode: '22023' });
assert.notEqual(joined, 'SUBSCRIBED');
ok('someone without the link cannot read, write, listen or add themselves');

// Enough changes for a stored snapshot, which a late joiner then starts from.
for (let i = 1; i <= 55; i++) {
  await run(ann, 'edit(() => { app.project.tracks[0].pan = arg / 100; });', i);
  await ann.waitForTimeout(130);
}
await converged(ann, bo, 'a long run of edits to arrive');
await until('a snapshot to be stored', async () => run(ann, `
  const { SUPABASE_URL, SUPABASE_KEY } = await import('/js/config.js');
  const token = JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.endsWith('-auth-token')))).access_token;
  const res = await fetch(SUPABASE_URL + '/rest/v1/songs?select=head,snapshot_seq&id=eq.' + app.project.cloud.id, { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + token } });
  const [song] = await res.json();
  return song.snapshot_seq >= 50 && song.head >= song.snapshot_seq;`));
ok('a long session stores a snapshot');

// Phone layout of the panel.
const dee = await person('Dee', { viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true });
await dee.goto(link);
await dee.fill('#collab-name', 'Dee');
await dee.tap('#join-confirm');
await until('Dee to be live', async () => (await dee.getAttribute('.collab-status', 'data-status')) === 'live');
await until('Dee to see the chat', async () => (await dee.textContent('.chat-log')).includes('Take the second verse'));
assert.ok(await dee.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector('#export').getBoundingClientRect().right <= innerWidth));
if (SHOT_PHONE) await dee.screenshot({ path: SHOT_PHONE });
await converged(ann, dee, 'the phone to match');
ok('a phone joins and the panel fits');

await ann.click('button:has-text("New invite link")');
await ann.click('button:has-text("Old link will stop working")');
await until('a new link', async () => (await ann.inputValue('#invite-link')) !== link);
const stale = await outsider.evaluate(async ([u, k, code]) => {
  const db = window.supabase.createClient(u, k, { auth: { persistSession: false } });
  await db.auth.signInAnonymously();
  return (await db.rpc('join_song', { p_code: code, p_name: 'Cy' })).error?.code;
}, [SUPABASE_URL, SUPABASE_KEY, new URL(link).searchParams.get('join')]);
assert.equal(stale, '22023');
ok('replacing the invite link stops the old one');

// A menu opened before a collaborator reorders tracks still acts on its own track.
const bass = await run(ann, 'return app.project.tracks[1].id;');
await ann.click(`[data-head="${bass}"] .dots`);
await run(bo, 'edit(() => { const t = app.project.tracks; t.splice(0, 0, ...t.splice(3, 1)); });');
await converged(ann, bo, 'the new track order to arrive');
await ann.click('.menu [data-item="delete"]');
await converged(ann, bo, 'the deletion to arrive');
assert.equal(await run(bo, 'return app.project.tracks.some((t) => t.id === arg);', bass), false);
await ann.click('#undo');
await converged(ann, bo, 'the track to come back');
assert.equal(await run(bo, 'return app.project.tracks.some((t) => t.id === arg);', bass), true);
ok('a track menu acts on its own track after others reorder');

await ann.click('#collab');
await run(ann, "const { openPanel } = await import('/js/timeline.js'); openPanel('collab');");
await ann.click('.person:has-text("Bo") button');
await ann.click('.person:has-text("Bo") button');
await until('Bo to be removed', async () => (await run(bo, 'return [app.project.cloud === undefined, collab.status];')).join() === 'true,off', 25000);
await run(bo, "edit(() => { app.project.name = 'Bo alone'; });");
await ann.waitForTimeout(1000);
assert.notEqual(await run(ann, 'return app.project.name;'), 'Bo alone');
ok('a removed person keeps a local copy and can no longer change the song');

await ann.click('#collab-stop');
await ann.click('#collab-stop');
await until('sharing to stop', async () => (await run(ann, 'return app.project.cloud === undefined;')));
await until('Dee to be disconnected', async () => (await run(dee, 'return app.project.cloud === undefined;')), 25000);
assert.ok((await run(ann, 'return app.project.tracks.length;')) >= 5);
ok('the owner can stop sharing and keeps the song');

assert.deepEqual(errors, []);
ok('no page errors');
await browser.close();
server.close();
