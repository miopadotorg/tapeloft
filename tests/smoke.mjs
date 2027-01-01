// End-to-end smoke test: serves the app, drives it in Chromium and checks the audio it renders.
// Run: node tests/smoke.mjs   (needs Playwright with Chromium)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

// Recording starts once the backing has been prepared. (page.waitForFunction does not await async functions.)
async function until(page, fn, arg, { timeout = 60000 } = {}) {
  const end = Date.now() + timeout;
  while (!await page.evaluate(fn, arg)) {
    if (Date.now() > end) throw new Error(`Timed out waiting for ${fn}`);
    await page.waitForTimeout(100);
  }
}

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    const body = await readFile(join(root, path === '/' ? 'index.html' : path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'text/html' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/`;

const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 1360, height: 850 }, permissions: ['microphone'], acceptDownloads: true });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
// Lets the MP3 check run without network access.
if (process.env.LAME_PATH) await page.route('**/lame.min.js', async (route) => route.fulfill({ body: await readFile(process.env.LAME_PATH), contentType: 'text/javascript' }));

const state = () => page.evaluate(async () => {
  const { app, engine } = await import('/js/app.js');
  return { tracks: app.project.tracks.map((t) => ({ type: t.type, clips: t.clips.length, notes: t.clips.reduce((a, c) => a + (c.notes?.length || 0), 0) })), position: engine.now(), bpm: app.project.bpm };
});
const step = (name) => console.log('ok', name);

await page.goto(url);
await page.waitForSelector('.clip');
assert.equal((await state()).tracks.length, 5);
step('demo song loads');
if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT });

const peak = await page.evaluate(async () => {
  const { app, buffers } = await import('/js/app.js');
  const { renderMix } = await import('/js/engine.js');
  const mix = await renderMix(app.project, buffers);
  let p = 0;
  for (const v of mix.getChannelData(0)) p = Math.max(p, Math.abs(v));
  return { p, seconds: mix.duration };
});
assert.ok(peak.p > 0.1 && peak.p <= 0.981, `peak ${peak.p}`);
assert.ok(peak.seconds > 20);
step(`offline mix has signal (peak ${peak.p.toFixed(2)}, ${peak.seconds.toFixed(1)} s)`);

await page.click('#play');
await until(page, async () => (await import('/js/app.js')).engine.playing);
await page.waitForTimeout(1700);
assert.ok((await state()).position > 1.5);
await page.click('#stop');
step('transport plays and stops');

// Effects: the demo opens on the keys track with its rack showing.
assert.ok(await page.locator('.effect').count() > 0);
// The line of an effect goes up and down by mouse and by keys, and a slider set from code is drawn there.
await page.evaluate("Promise.all([import('/js/app.js'), import('/js/effects.js')]).then(([A, F]) => A.edit(() => { A.track().rack = [F.newEffect('reverb')]; A.track().preset = null; }))");
const line = page.locator('#fx-reverb-mix.level');
const mix = () => page.evaluate("import('/js/app.js').then((A) => A.track().rack[0].p.mix)");
const was = await mix();
const at = await line.boundingBox();
await page.mouse.move(at.x + 20, at.y + 20);
await page.mouse.down();
await page.mouse.move(at.x + 20, at.y - 20, { steps: 4 });
await page.mouse.up();
const dragged = await mix();
assert.ok(dragged > was + 0.2, `${was} to ${dragged}`);
await line.press('ArrowDown');
assert.ok(Math.abs(await mix() - dragged + 0.05) < 0.001);
assert.equal(await line.getAttribute('aria-valuetext'), `${Math.round((dragged - 0.05) * 100)}%`);
assert.equal(await page.evaluate("import('/js/dom.js').then(({ h }) => { const s = h('input', { type: 'range', min: 0, max: 2, step: 0.1, value: 0.5 }); const a = s.style.getPropertyValue('--v'); s.value = 1.5; return [a, s.style.getPropertyValue('--v'), s.value].join(); })"), '0.25,0.75,1.5');
await page.evaluate("import('/js/app.js').then((A) => { A.undo(); A.undo(); A.undo(); })");
assert.ok(await page.evaluate("document.fonts.ready.then(() => document.fonts.check('13px Lexend'))"));
await page.click('.effect .switch >> nth=0');
assert.equal(await page.getAttribute('.effect .switch >> nth=0', 'aria-checked'), 'false');
await page.click('#undo');
step('effect rack toggles and undoes');

// Drum grid
await page.click('.row:nth-child(2) .clip');
await page.click('#tabs [data-panel="editor"]');
const before = (await state()).tracks[0].notes;
await page.click('.cell[data-lane="8"][data-step="0"]');
assert.equal((await state()).tracks[0].notes, before + 1);
await page.click('#undo');
assert.equal((await state()).tracks[0].notes, before);
step('drum step edit and undo');

await page.click('.row:nth-child(3) .clip');
const bassNotes = (await state()).tracks[1].notes;
const roll = page.locator('#roll');
const box = await page.locator('.scroller.roll').boundingBox();
await page.mouse.click(box.x + 40 + 26 * 6 + 5, box.y + 30);
assert.equal((await state()).tracks[1].notes, bassNotes + 1);
await roll.press('Delete');
assert.equal((await state()).tracks[1].notes, bassNotes);
step('piano roll add and delete');

await page.click('.loop[data-loop="hook"] .add-one');
assert.equal((await state()).tracks.length, 6);
step('loop library adds a track');

await page.click('#add-track');
await page.click('.track-type[data-type="audio"]');
await page.click('#record');
await until(page, async () => (await import('/js/app.js')).app.recording);
await page.waitForTimeout(2200);
await page.click('#record');
await page.click('#tabs [data-panel="editor"]');
await page.waitForSelector('.wave');
assert.equal((await state()).tracks.at(-1).clips, 1);
step('microphone recording creates a clip');

await page.click('.row:nth-child(4) .head .track-name');
await page.click('#tabs [data-panel="source"]');
const keyNotes = (await state()).tracks[2];
await page.keyboard.press('r');
await until(page, async () => (await import('/js/app.js')).app.recording);
await page.waitForTimeout(500);
for (const k of ['a', 'd', 'g']) await page.keyboard.press(k, { delay: 200 });
await page.keyboard.press('Space');
assert.equal((await state()).tracks[2].notes, keyNotes.notes + 3);
step('typing keyboard records notes');

await page.click('#automation');
await page.waitForSelector('svg.auto');
await page.click('#automation');
for (const panel of ['tune', 'mixer', 'effects']) await page.click(`#tabs [data-panel="${panel}"]`);
await page.click('#tabs [data-act="mastering"]');
await page.waitForSelector('#master-play', { timeout: 60000 });
await page.click('.master-preset >> nth=1');
await page.click('.modal-head .btn');
step('automation, panels and mastering open');

await page.click('#export');
for (const [id, magic] of [['wav', 'RIFF'], ['mp3', null], ['project', '{"app"']]) {
  if (id === 'mp3' && !process.env.LAME_PATH) continue;
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.click(`#export-${id}`)]);
  const data = await readFile(await download.path());
  assert.ok(data.length > 1000);
  if (magic) assert.equal(data.subarray(0, magic.length).toString(), magic);
  if (id === 'project') var projectData = data;
  step(`export ${id} (${(data.length / 1e6).toFixed(1)} MB)`);
}
await page.click('.modal-head .btn');

const count = (await state()).tracks.length;
await page.waitForTimeout(900);
await page.reload();
await page.waitForSelector('.clip');
assert.equal((await state()).tracks.length, count);
step('song survives a reload');

await page.setInputFiles('#file', { name: 'x.tapeloft.json', mimeType: 'application/json', buffer: projectData });
await page.waitForFunction(() => !document.querySelector('#toast').hidden);
assert.equal((await state()).tracks.length, count);
step('project file imports');

// A real phone context: touch, narrow, its own layout.
const phoneContext = await browser.newContext({ viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true });
const phone = await phoneContext.newPage();
phone.on('pageerror', (e) => errors.push(e.message));
await phone.goto(url);
await phone.waitForSelector('.clip');
const fits = () => phone.evaluate(() => document.documentElement.scrollWidth <= 390);
assert.ok(await fits());
for (const sel of ['#export', '#songs', '.big-record', '.fab']) {
  const box = await phone.locator(sel).boundingBox();
  assert.ok(box && box.x >= 0 && box.x + box.width <= 390, `${sel} is on screen`);
}
if (process.env.SHOT_PHONE) await phone.screenshot({ path: process.env.SHOT_PHONE });
await phone.tap('.head .fxpill >> nth=1');
for (const panel of ['source', 'editor', 'mixer', 'effects']) {
  await phone.tap(`.sheet-nav [data-panel="${panel}"]`);
  assert.ok(await fits(), `${panel} sheet fits`);
}
await phone.tap('.panel-close');
await phone.tap('.fab');
await phone.waitForSelector('.loop');
await phone.tap('.lib-close');
await phone.tap('#add-square');
await phone.tap('.track-type[data-type="sampler"]');
assert.equal(await phone.locator('.pads.sampler .pad').count(), 16);
step('phone layout: sheets, library and sampler');

assert.deepEqual(errors, []);
step('no page errors');
await browser.close();
server.close();
