// The AI tools, end to end. It downloads real models (about 350 MB), so it is separate from the rest.
//   node tests/ai.mjs
// Where the CDN cannot be reached, AI_MODULES points at a node_modules folder holding
// onnxruntime-web, @magenta/music and @huggingface/transformers, AI_MODEL at the Demucs file and AI_BAND at the six-part one.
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
const { AI_MODULES, AI_MODEL, AI_BAND, SHOTS } = process.env;
const root = path.resolve(fileURLToPath(import.meta.url), '../..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://x').pathname;
  if (name === '/__model.onnx' && AI_MODEL) {
    res.writeHead(200, { 'content-type': 'application/octet-stream', 'content-length': fs.statSync(AI_MODEL).size });
    return fs.createReadStream(AI_MODEL).pipe(res);
  }
  if (name === '/__band.onnx' && AI_BAND) {
    res.writeHead(200, { 'content-type': 'application/octet-stream', 'content-length': fs.statSync(AI_BAND).size });
    return fs.createReadStream(AI_BAND).pipe(res);
  }
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}).listen(0);
const url = `http://localhost:${server.address().port}/`;

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 1360, height: 850 } });
await context.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
if (AI_MODULES) {
  const serve = (pattern, file) => context.route(pattern, (r) => {
    const found = path.join(AI_MODULES, file(new URL(r.request().url()).pathname.split('/').pop()));
    r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: found.endsWith('.wasm') ? 'application/wasm' : 'text/javascript', path: found });
  });
  await serve('**/cdn.jsdelivr.net/npm/onnxruntime-web@*/dist/**', (name) => `onnxruntime-web/dist/${name}`);
  await serve('**/cdn.jsdelivr.net/npm/@magenta/music@*/dist/*', () => '@magenta/music/dist/magentamusic.js');
  await serve('**/cdn.jsdelivr.net/npm/@huggingface/transformers@*/dist/*', () => '@huggingface/transformers/dist/transformers.min.js');
}
if (AI_MODEL) {
  await context.route('**/js/ai/sources.js', (r) => r.fulfill({
    contentType: 'text/javascript',
    body: fs.readFileSync(path.join(root, 'js/ai/sources.js'), 'utf8').replace(/export const DEMUCS = .*;/, `export const DEMUCS = '${url}__model.onnx';`).replace(/export const BAND = .*;/, (line) => (AI_BAND ? `export const BAND = '${url}__band.onnx';` : line))
  }));
}

const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url);
await page.waitForSelector('.clip');
const ok = (text) => console.log(`ok ${text}`);
const openTool = async (id) => { await page.click('#add-square'); await page.click(`[data-tool="${id}"]`); };
const close = () => page.click('.modal-head .btn');
const shot = async (name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name}.png`) }); };

// Splitter, through the screen.
await openTool('splitter');
assert.equal(await page.getAttribute('[data-method="quick"]', 'aria-pressed'), 'true');
await page.click('[data-method="ai"]');
await page.click('#split-mix');
await page.waitForSelector('#split-cancel');
await page.waitForSelector('.stem', { timeout: 900000 });
assert.match(await page.textContent('.splitter'), /Separated with the big model/);
await shot('ai-splitter');
await close();
ok('the AI model splits the open song');

// How clean it is, against parts whose true sound is known.
const scores = await page.evaluate(async () => {
  const { idea, ideaProject } = await import('/js/generate.js');
  const { renderMix } = await import('/js/engine.js');
  const { aiSeparate } = await import('/js/ai/split.js');
  const parts = {};
  for (const name of ['Drums', 'Bass', 'Chords', 'Melody']) {
    const p = ideaProject(idea('Pop', 7), 4);
    p.tracks = p.tracks.filter((t) => t.name === name);
    parts[name] = await renderMix(p, new Map());
  }
  const length = Math.min(...Object.values(parts).map((b) => b.length), 44100 * 8);
  const mix = new AudioBuffer({ length, numberOfChannels: 2, sampleRate: 44100 });
  for (const ch of [0, 1]) {
    const out = mix.getChannelData(ch);
    for (const b of Object.values(parts)) { const d = b.getChannelData(ch); for (let i = 0; i < length; i++) out[i] += d[i]; }
  }
  const stems = await aiSeparate(mix);
  const sdr = (truth, estimate) => {
    const a = truth.getChannelData(0);
    const b = estimate.getChannelData(0);
    let signal = 0;
    let error = 0;
    for (let i = 0; i < length; i++) { signal += a[i] ** 2; error += (a[i] - b[i]) ** 2; }
    return Math.round(10 * Math.log10(signal / error));
  };
  return { drums: sdr(parts.Drums, stems.drums), bass: sdr(parts.Bass, stems.bass) };
});
assert.ok(scores.drums > 10 && scores.bass > 5, JSON.stringify(scores));
ok(`drums ${scores.drums} dB and bass ${scores.bass} dB above the bleed`);

// Guitar and piano on their own.
const band = await page.evaluate(async () => {
  const { renderMix } = await import('/js/engine.js');
  const { newProject, newTrack, newNoteClip } = await import('/js/model.js');
  const { aiSeparate } = await import('/js/ai/split.js');
  const song = (which) => {
    const p = newProject('Band');
    p.bpm = 110;
    const add = (sound, notes) => { if (!which || which === sound) { const t = newTrack(sound === 'rock' ? 'drum' : 'synth', p, { sound }); t.clips.push(newNoteClip(0, 4, notes)); p.tracks.push(t); } };
    add('rock', Array.from({ length: 32 }, (_, i) => ({ p: [0, 3, 1, 3][i % 4], s: i / 2, d: 0.25, v: 0.9 })));
    add('gm-electric_bass_finger', Array.from({ length: 16 }, (_, i) => ({ p: [33, 29, 36, 31][i >> 2], s: i, d: 0.9, v: 0.8 })));
    add('gm-acoustic_guitar_steel', Array.from({ length: 32 }, (_, i) => ({ p: [57, 60, 64, 69, 53, 57, 60, 65, 60, 64, 67, 72, 55, 59, 62, 67][(i >> 3) * 4 + (i % 4)], s: i / 2, d: 0.6, v: 0.8 })));
    return renderMix(p, new Map());
  };
  const [mix, guitar] = [await song(), await song('gm-acoustic_guitar_steel')];
  const cut = new AudioBuffer({ length: 44100 * 8, numberOfChannels: 2, sampleRate: 44100 });
  for (const ch of [0, 1]) cut.copyToChannel(mix.getChannelData(ch).subarray(0, cut.length), ch);
  const stems = await aiSeparate(cut, () => {}, true);
  const loud = (b) => Math.sqrt(b.getChannelData(0).reduce((s, v) => s + v * v, 0) / b.length);
  return { names: Object.keys(stems).sort(), guitar: loud(stems.guitar), piano: loud(stems.piano), true: loud(guitar), finite: Number.isFinite(loud(stems.vocals)) };
});
assert.deepEqual(band.names, ['bass', 'drums', 'guitar', 'other', 'piano', 'vocals']);
assert.ok(band.finite && band.guitar > 0.003, JSON.stringify(band));
ok(`the six-part model hears a guitar (${band.guitar.toFixed(3)}, and ${band.piano.toFixed(3)} as piano)`);

// SongStarter with the trained models.
await openTool('songstarter');
await page.click('[data-writer="ai"]');
await page.waitForFunction(() => document.querySelectorAll('.idea').length === 3, null, { timeout: 300000 });
const ideas = await page.textContent('.idea-list');
assert.equal((ideas.match(/AI melody and drums/g) || []).length, 3, await page.textContent('#idea-status'));
await shot('ai-songstarter');
await page.click('.idea .round >> nth=0');
await page.waitForSelector('.idea .round:has(svg)');
await page.click('.idea .pill >> nth=0');
await until(page, async () => (await import('/js/app.js')).app.project.tracks.length === 4);
const written = await page.evaluate(async () => (await import('/js/app.js')).app.project.tracks.map((t) => t.clips[0].notes.length));
assert.ok(written.every((n) => n >= 4), String(written));
ok('the AI models write a song idea that opens in the studio');

// Describe a sound by meaning.
await page.evaluate(async () => {
  const { edit, app } = await import('/js/app.js');
  edit(() => { app.trackId = app.project.tracks[3].id; app.clipId = null; app.panel = 'effects'; });
});
await page.click('#describe');
await page.click('[data-matcher="ai"]');
await page.fill('#describe-text', 'seperti konser besar di gelora');
await page.click('#describe-make');
await page.waitForFunction(() => /Made from/.test(document.querySelector('#modal [role="status"]').textContent), null, { timeout: 600000 });
assert.match(await page.textContent('#modal [role="status"]'), /big reverb/);
assert.deepEqual(await page.evaluate(async () => (await import('/js/app.js')).app.project.tracks[3].rack.map((e) => e.type)), ['reverb']);
ok('the language model understands a sentence without keywords');

// A recording that is not bundled.
assert.ok(await page.evaluate(async () => {
  const { loadRecorded, bankOf } = await import('/js/sampled.js');
  await loadRecorded('gm-tuba');
  return bankOf('tuba').notes.size > 40;
}));
ok('a recorded instrument downloads on demand');

assert.deepEqual(errors, []);
ok('no page errors');
await browser.close();
server.close();
