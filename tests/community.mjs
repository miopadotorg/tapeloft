// Two people using the community screens, against a local Supabase (`supabase start`).
//   SUPABASE_URL=… SUPABASE_KEY=… SUPABASE_LIB=…/@supabase/supabase-js/dist/umd/supabase.js node tests/community.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

// page.waitForFunction does not await an async function (a promise already counts as true), so poll here.
async function until(page, fn, arg, { timeout = 30000 } = {}) {
  const end = Date.now() + timeout;
  while (!await page.evaluate(fn, arg)) {
    if (Date.now() > end) throw new Error(`Timed out waiting for ${fn}`);
    await page.waitForTimeout(100);
  }
}
const { SUPABASE_URL, SUPABASE_KEY, SUPABASE_LIB, SHOTS, LAME_PATH } = process.env;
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

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const errors = [];
async function person(label, options = { viewport: { width: 1360, height: 850 } }) {
  const context = await browser.newContext(options);
  await context.route('**/js/config.js', (r) => r.fulfill({ contentType: 'text/javascript', body: `export const SUPABASE_URL = ${JSON.stringify(SUPABASE_URL)};\nexport const SUPABASE_KEY = ${JSON.stringify(SUPABASE_KEY)};` }));
  await context.route('**/cdn.jsdelivr.net/**', (r) => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(SUPABASE_LIB) }));
  await context.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await context.route('**/lame.min.js', (r) => (LAME_PATH ? r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(LAME_PATH) }) : r.abort()));
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  await page.goto(url);
  await page.waitForSelector('.clip');
  return page;
}
const ok = (text) => console.log(`ok ${text}`);
const stamp = Date.now().toString(36);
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

const ann = await person('Ann');
const bo = await person('Bo', { viewport: { width: 390, height: 844 }, hasTouch: true });
await open(ann);
await open(bo);
await profile(ann, `Ann ${stamp}`);
await profile(bo, `Bo ${stamp}`);
ok('two people make profiles');

const track = `Track ${stamp}`;
await tab(ann, 'publish');
await ann.fill('#post-title', track);
await ann.fill('#post-caption', 'first one');
await ann.check('#post-forks');
await ann.click('#post-publish');
await ann.waitForSelector(`[data-post="${track}"]`, { timeout: 60000 });
ok('Ann publishes a track with cover art');

await tab(bo, 'feed');
const post = bo.locator(`[data-post="${track}"]`);
await post.waitFor();
assert.match(await post.textContent(), new RegExp(`Ann ${stamp}`));
const media = await bo.evaluate(async (t) => {
  const card = document.querySelector(`[data-post="${t}"]`);
  const audio = await fetch(card.querySelector('audio').src);
  const cover = await fetch(card.querySelector('img').src);
  return { audio: audio.ok && (await audio.arrayBuffer()).byteLength, cover: cover.ok && cover.headers.get('content-type') };
}, track);
assert.ok(media.audio > 50000 && media.cover === 'image/jpeg', JSON.stringify(media));
await post.locator('.like').click();
await bo.waitForFunction((t) => document.querySelector(`[data-post="${t}"] .like`).textContent.includes('♥ 1'), track);
await post.locator('[data-comments]').click();
await post.locator('.thread input').fill('nice groove');
await post.locator('[data-send]').click();
await bo.waitForSelector(`[data-post="${track}"] .thread p:has-text("nice groove")`);
await post.locator('button:has-text("Follow")').click();
await bo.waitForSelector(`[data-post="${track}"] button:has-text("Following")`);
await bo.click('[data-filter="following"]');
await bo.waitForSelector(`[data-post="${track}"]`);
if (SHOTS) await bo.screenshot({ path: path.join(SHOTS, 'community-phone.png') });
assert.ok(await bo.evaluate(() => { const b = document.querySelector('#modal .modal-body'); return b.scrollWidth <= b.clientWidth + 1; }), 'feed fits a phone');
ok('Bo hears it, likes, comments and follows');

await post.locator('button:has-text("Message")').click();
await bo.fill('#dm-text', 'want to sing on this?');
await bo.click('#dm-send');
await bo.waitForSelector('.dm p.mine');
await tab(ann, 'messages');
await ann.click(`[data-chat="Bo ${stamp}"]`);
await ann.waitForSelector('.dm p:has-text("want to sing on this?")');
await ann.fill('#dm-text', 'yes, send a take');
await ann.press('#dm-text', 'Enter');
await bo.waitForSelector('.dm p:has-text("yes, send a take")', { timeout: 20000 });
ok('direct messages arrive, live');

const call = `Singer wanted ${stamp}`;
await tab(ann, 'opportunities');
await ann.click('.new-opp summary');
await ann.fill('#opp-title', call);
await ann.fill('#opp-body', 'Looking for a hook.');
await ann.click('#opp-post');
await ann.waitForSelector(`[data-opp="${call}"]`);
await tab(bo, 'publish');
await bo.fill('#post-title', `Hook ${stamp}`);
await bo.click('#post-publish');
await bo.waitForSelector(`[data-post="Hook ${stamp}"]`, { timeout: 60000 });
await tab(bo, 'opportunities');
await bo.click(`[data-submit="${call}"]`);
await bo.waitForSelector(`[data-opp="${call}"] .meta:has-text("You submitted")`);
await tab(ann, 'opportunities');
await ann.waitForSelector(`[data-opp="${call}"] span:has-text("Hook ${stamp}")`);
if (SHOTS) await ann.screenshot({ path: path.join(SHOTS, 'community-desktop.png') });
ok('an opportunity gets a submission only its author can see');

// Bo may not read other people's messages or private songs, or change their posts.
const attempts = await bo.evaluate(async (name) => {
  const { signIn } = await import('/js/collab.js');
  const { db, user } = await signIn();
  const theirs = (await db.from('posts').select('id,user_id').eq('title', name).single()).data;
  const removed = await db.from('posts').delete().eq('id', theirs.id).select();
  const forged = await db.from('posts').insert({ title: 'x', audio_path: `${theirs.user_id}/a.mp3`, user_id: theirs.user_id });
  const plays = await db.from('posts').update({ plays: 999 }).eq('id', theirs.id).select();
  const upload = await db.storage.from('posts').upload(`${theirs.user_id}/intruder.jpg`, new Blob(['x'], { type: 'image/jpeg' }));
  const songs = await db.from('cloud_songs').select('id');
  const mail = await db.from('direct_messages').select('sender,recipient');
  return {
    removed: removed.data?.length || 0, forged: !!forged.error, plays: !!plays.error || !plays.data.length, upload: !!upload.error,
    songs: songs.data.length, othersMail: mail.data.filter((m) => m.sender !== user.id && m.recipient !== user.id).length
  };
}, track);
assert.deepEqual(attempts, { removed: 0, forged: true, plays: true, upload: true, songs: 0, othersMail: 0 });
ok('other people’s posts, files, songs and messages are protected');

await tab(bo, 'feed');
await bo.click('[data-filter="new"]');
await bo.locator(`[data-post="${track}"] button:has-text("Remix")`).click();
await until(bo, async (t) => (await import('/js/app.js')).app.project.name === `${t} (remix)`, track);
ok('Bo remixes the song into a copy of their own');

await ann.click('.modal-head .btn');
await open(ann);
await tab(ann, 'profile');
await ann.click('#cloud-upload');
await ann.waitForSelector('[data-cloud]', { timeout: 60000 });
await ann.evaluate(async () => { const { edit, app } = await import('/js/app.js'); edit(() => { app.project.name = 'Changed locally'; }); });
await ann.locator('[data-cloud] button:has-text("Open")').first().click();
await until(ann, async () => (await import('/js/app.js')).app.project.name === 'First light (demo)', null, { timeout: 30000 });
ok('a cloud song uploads and opens again');

await open(ann);
await tab(ann, 'feed');
await ann.click('[data-filter="mine"]');
const mine = ann.locator(`[data-post="${track}"]`);
await mine.locator('button:has-text("Delete")').click();
await mine.locator('button:has-text("Delete for good?")').click();
await ann.waitForSelector(`[data-post="${track}"]`, { state: 'detached' });
ok('Ann deletes a post');

assert.deepEqual(errors, []);
ok('no page errors');
await browser.close();
server.close();
