// Sound from videos, and splitting a song by itself.
// Run: node tests/media.mjs (needs Playwright and a Chromium that can read AAC)
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://x').pathname;
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}).listen(0);
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const step = (name) => console.log(`ok ${name}`);
const errors = [];
const fixture = (name) => path.join(here, 'fixtures', name);

async function open() {
  const context = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });
  await context.route(/^https:/, (r) => r.abort());
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  if (process.env.VERBOSE) page.on('console', (m) => { if (m.type() !== 'log') console.log('  console:', m.text().slice(0, 300)); });
  page.setDefaultTimeout(10000);
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.waitForSelector('.clip');
  const run = (body) => page.evaluate(`(async () => { const A = await import('/js/app.js'); const { app, engine, buffers, edit } = A; const M = await import('/js/model.js'); const T = await import('/js/timeline.js'); ${body} })()`);
  const until = async (body, ms = 40000) => {
    for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(80)) if (await run(body)) return;
    throw new Error(`Timed out: ${body}`);
  };
  const empty = () => run(`await A.openProject(M.newProject('Test')); T.openPanel(null);`);
  const says = (text) => page.waitForFunction((t) => document.querySelector('#toast').textContent.includes(t), text);
  await empty();
  return { page, context, run, until, empty, says };
}

async function videos() {
  const t = await open();
  // The picture must never be loaded: count what is read of the file.
  await t.page.evaluate(() => {
    const whole = Blob.prototype.arrayBuffer;
    window.read = 0;
    Blob.prototype.arrayBuffer = function () { window.read += this.size; return whole.call(this); };
  });
  for (const [name, partial] of [['phone.mp4', true], ['camera.mov', true], ['mp3.mp4', true], ['fragments.mp4', false], ['video.webm', false]]) {
    await t.empty();
    await t.page.evaluate(() => { window.read = 0; });
    await t.page.setInputFiles('#file', fixture(name));
    await t.until('return app.project.tracks.some((x) => x.clips.length);');
    await t.says('without the picture');
    const got = await t.run(`const c = app.project.tracks[0].clips[0]; const b = buffers.get(c.audioId); const d = b.getChannelData(0);
      let from = 0; while (Math.abs(d[from]) < 0.1) from++;
      let turns = 0; for (let i = 60000; i < 104100; i++) if (d[i - 1] < 0 && d[i] >= 0) turns++;
      return { dur: b.duration, from: from / b.sampleRate, hz: turns, name: app.project.tracks[0].name, read: window.read };`);
    assert.ok(Math.abs(got.dur - 3) < 0.12, `${name} lasts ${got.dur}`);
    assert.ok(Math.abs(got.from - 1) < (name === 'mp3.mp4' ? 0.06 : partial ? 0.012 : 0.03), `${name} starts at ${got.from}`);
    assert.ok(Math.abs(got.hz - 440) <= 1, `${name} ${got.hz} Hz`);
    assert.equal(got.name, name.replace(/\..+$/, ''));
    if (partial) assert.ok(got.read < fs.statSync(fixture(name)).size * 0.95, `${name}: read ${got.read} bytes`);
  }
  await t.empty();
  await t.page.setInputFiles('#file', fixture('silent.mp4'));
  await t.says('has no sound in it');
  await t.page.setInputFiles('#file', { name: 'broken.mp4', mimeType: 'video/mp4', buffer: Buffer.from('this is not a video at all, only text') });
  await t.says('No sound could be read');
  assert.equal(await t.run('return app.project.tracks.length;'), 0);
  await t.context.close();
  step('MP4, MOV and WebM give their sound, in time, without the picture');
}

// A song made by the app itself, so its tempo is known, as a file that starts a little late.
const songFile = async (t) => Buffer.from(await t.run(`
  const { idea, ideaProject } = await import('/js/generate.js'); const { renderMix } = await import('/js/engine.js'); const { encodeWav } = await import('/js/files.js');
  const p = ideaProject(idea('Pop', 5), 8); const mix = await renderMix(p, buffers); window.bpm = p.bpm; window.made = p;
  const late = new AudioBuffer({ length: mix.length + 6000, numberOfChannels: 2, sampleRate: 44100 });
  for (const ch of [0, 1]) late.copyToChannel(mix.getChannelData(ch), ch, 6000);
  const bytes = new Uint8Array(await new Blob([encodeWav(late)]).arrayBuffer());
  let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); return btoa(s);`), 'base64');

async function autoSplit() {
  const t = await open();
  const file = { name: 'My song.wav', mimeType: 'audio/wav', buffer: await songFile(t) };
  // From the New track screen, into seven parts.
  await t.run(`const P = await import('/js/split-prefs.js'); P.setSplitPrefs({ method: 'quick', parts: '7', notes: true });`);
  await t.page.click('#add-square');
  await t.page.setInputFiles('#auto-split-file', file);
  await t.until('return app.project.tracks.length > 3;', 60000);
  await t.says('tempo to');
  const made = await t.run(`return { bpm: app.project.bpm, want: window.bpm, key: app.project.key, wantKey: window.made.key, toast: [...document.querySelectorAll('#toast button')].map((b) => b.textContent),
    names: app.project.tracks.map((x) => x.name), starts: [...new Set(app.project.tracks.filter((x) => x.type === 'audio').flatMap((x) => x.clips.map((c) => c.start)))], open: document.querySelector('#modal').open };`);
  assert.equal(made.bpm, made.want);
  assert.equal(made.open, false);
  for (const name of ['Kick', 'Snare', 'Cymbals', 'Bass']) assert.ok(made.names.includes(name), `${name} in ${made.names}`);
  // The first bar (6000 samples in) starts on a bar line.
  const beat = made.starts[0] + ((6000 / 44100) * made.bpm) / 60;
  assert.ok(Math.abs(beat / 4 - Math.round(beat / 4)) * 4 < 0.05, `first bar at beat ${beat}`);
  // Either it is sure of the key, or the right one is among the two it asks about (or its relative is).
  const { NOTE_NAMES } = await t.page.evaluate(async () => ({ NOTE_NAMES: (await import('/js/model.js')).NOTE_NAMES }));
  const { root, scale } = made.wantKey;
  const right = [`${NOTE_NAMES[root]} ${scale}`, scale === 'major' ? `${NOTE_NAMES[(root + 9) % 12]} minor` : `${NOTE_NAMES[(root + 3) % 12]} major`];
  const said = made.key.root < 0 ? made.toast : [`${NOTE_NAMES[made.key.root]} ${made.key.scale}`];
  assert.ok(said.some((k) => right.includes(k)), `key ${said}, not ${right}`);
  if (process.env.VERBOSE) console.log(JSON.stringify(made));
  // The note tracks: the kick is written where the song's own kick is.
  const drums = await t.run(`const own = window.made.tracks.find((x) => x.type === 'drum'); const kicks = own.clips.flatMap((k) => Array.from({ length: Math.ceil(k.length / k.pattern) }, (_, i) => k.notes.filter((n) => n.p === 0).map((n) => k.start + i * k.pattern + n.s))).flat();
    const t = app.project.tracks.find((x) => x.name === 'Drums (notes)'); const got = t.clips[0].notes.filter((n) => n.p === 0).map((n) => n.s + t.clips[0].start - ${beat});
    return { mute: t.mute, kicks, got, bass: app.project.tracks.find((x) => x.name === 'Bass (notes)')?.clips[0].notes.length };`);
  if (process.env.VERBOSE) console.log(JSON.stringify(drums));
  assert.equal(drums.mute, true);
  const found = drums.kicks.filter((k) => drums.got.some((g) => Math.abs(g - k) < 0.1)).length;
  assert.ok(found > drums.kicks.length * 0.85 && drums.got.length < drums.kicks.length * 1.25, `${found} of ${drums.kicks.length} kicks written, ${drums.got.length} in all`);
  assert.ok(drums.bass > 4, `bass notes ${drums.bass}`);
  // The parts add back up to the song.
  const rest = await t.run(`const all = app.project.tracks.filter((x) => x.type === 'audio').map((x) => buffers.get(x.clips[0].audioId)); const n = all[0].length; let e = 0, s = 0;
    const want = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await (await fetch('data:audio/wav;base64,${file.buffer.toString('base64').slice(0, 4e6)}')).arrayBuffer()).catch(() => null);
    if (!want) return null; for (let i = 0; i < Math.min(n, want.length); i += 7) { let v = 0; for (const b of all) v += b.getChannelData(0)[i]; e += (v - want.getChannelData(0)[i]) ** 2; s += want.getChannelData(0)[i] ** 2; } return e / s;`);
  if (rest != null) assert.ok(rest < 0.05, `parts differ from the song by ${rest}`);
  await t.context.close();
  step(`a song splits by itself into ${made.names.length} tracks at ${made.bpm} bpm`);
  return file;
}

async function onImport() {
  const t = await open();
  const file = { name: 'My song.wav', mimeType: 'audio/wav', buffer: await songFile(t) };
  // From a clip: the original is muted. Two parts, silences cut.
  await t.page.setInputFiles('#file', file);
  await t.until('return app.project.tracks.length === 1 && app.project.tracks[0].clips.length === 1;');
  await t.run(`const P = await import('/js/split-prefs.js'); P.setSplitPrefs({ method: 'quick', parts: '2', tidy: true, notes: false }); T.openPanel('editor');`);
  await t.page.click('#split-clip');
  // Nobody sings in it, so there is no voice to put on a track.
  await t.until('return app.project.tracks.length === 2;', 90000);
  await t.says('No vocals heard');
  assert.deepEqual(await t.run('return app.project.tracks.map((x) => [x.name, x.mute]);'), [['My song', true], ['Music', false]]);
  assert.equal(await t.run('return app.project.bpm === window.bpm;'), true);
  await t.page.click('.phone-transport [data-act="undo"]');
  assert.deepEqual(await t.run('return app.project.tracks.map((x) => [x.name, x.mute]);'), [['My song', false]]);
  // Every import, once that is turned on from the splitter.
  await t.empty();
  await t.page.click('#add-square');
  await t.page.click('[data-tool="splitter"]');
  await t.page.check('#split-auto');
  await t.page.click('[data-parts="4"]');
  assert.equal(await t.page.isChecked('#split-auto'), true);
  await t.page.click('.modal-head .btn');
  await t.page.setInputFiles('#file', file);
  await t.until('return app.project.tracks.length === 3 && !document.querySelector("#modal").open;', 60000);
  // Short sounds are left whole.
  await t.empty();
  await t.page.setInputFiles('#file', fixture('phone.mp4'));
  await t.until('return app.project.tracks.length === 1;');
  await t.context.close();
  step('splitting from a clip, and on every import');
}

const results = await Promise.allSettled([videos, autoSplit, onImport].filter((f) => !process.env.ONLY || f.name === process.env.ONLY).map((f) => f()));
await browser.close();
server.close();
for (const r of results) if (r.status === 'rejected') { console.error(r.reason); process.exitCode = 1; }
assert.deepEqual(errors, []);
step('no page errors');
