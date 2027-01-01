// Tests for the voice tools, studio tools and screens: drives the app in Chromium and measures the audio.
// Run: node tests/features.mjs   (needs Playwright with Chromium)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { browserType } from './browser.mjs';


// page.waitForFunction does not await an async function (a promise already counts as true), so poll here.
async function until(page, fn, arg, { timeout = 30000 } = {}) {
  const end = Date.now() + timeout;
  while (!await page.evaluate(fn, arg)) {
    if (Date.now() > end) throw new Error(`Timed out waiting for ${fn}`);
    await page.waitForTimeout(100);
  }
}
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

const browser = await browserType.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 1360, height: 850 }, permissions: ['microphone'], acceptDownloads: true });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ICE failed/.test(m.text())) errors.push(m.text()); });
if (process.env.LAME_PATH) await page.route('**/lame.min.js', async (route) => route.fulfill({ body: await readFile(process.env.LAME_PATH), contentType: 'text/javascript' }));
const shots = process.env.SHOTS;
if (shots) await mkdir(shots, { recursive: true });
const shot = async (name) => { if (shots) await page.screenshot({ path: join(shots, `${name}.png`) }); };
const step = (name) => console.log('ok', name);
const closeDialog = () => page.click('.modal-head .btn');
const panel = (name) => page.evaluate(async (n) => (await import('/js/timeline.js')).openPanel(n), name);
const openTool = async (tool) => { await page.click('#tools'); await page.click(`[data-tool="${tool}"]`); };
const download = async (selector) => {
  const [file] = await Promise.all([page.waitForEvent('download', { timeout: 120000 }), page.click(selector)]);
  return readFile(await file.path());
};

await page.goto(url);
await page.waitForSelector('.clip');

// ---- Signal processing ----
const dsp = await page.evaluate(async () => {
  const { separate, stretch, transpose, audioToNotes, analyseTone } = await import('/js/dsp.js');
  const { detectPitch } = await import('/js/pitch.js');
  const rate = 44100;
  const make = (seconds, fn) => {
    const b = new AudioBuffer({ length: Math.round(seconds * rate), numberOfChannels: 2, sampleRate: rate });
    for (let ch = 0; ch < 2; ch++) b.copyToChannel(Float32Array.from({ length: b.length }, (_, i) => fn(i / rate, ch)), ch);
    return b;
  };
  const rms = (d) => Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length);
  // A centred "voice" tone, a low bass tone, a wide pad and clicks for drums.
  let seed = 3;
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const parts = {
    vocals: (t) => 0.25 * Math.sin(2 * Math.PI * 660 * t),
    bass: (t) => 0.3 * Math.sin(2 * Math.PI * 70 * t),
    other: (t, ch) => 0.2 * Math.sin(2 * Math.PI * (ch ? 1320 : 990) * t),
    drums: (t) => (t % 0.5 < 0.008 ? 0.7 * noise() : 0)
  };
  const solo = Object.fromEntries(Object.entries(parts).map(([k, fn]) => [k, make(3, fn)]));
  const mix = make(3, () => 0);
  for (const s of Object.values(solo)) for (let ch = 0; ch < 2; ch++) {
    const d = mix.getChannelData(ch);
    s.getChannelData(ch).forEach((v, i) => { d[i] += v; });
  }
  const stems = await separate(mix);
  let error = 0;
  for (let i = 4096; i < mix.length - 4096; i++) {
    const sum = stems.reduce((a, s) => a + s.getChannelData(0)[i], 0);
    error = Math.max(error, Math.abs(sum - mix.getChannelData(0)[i]));
  }
  // How much of each source ends up in its own stem.
  const share = {};
  ['vocals', 'drums', 'bass', 'other'].forEach((name, s) => {
    const want = solo[name].getChannelData(0);
    const dot = (a, b) => a.reduce((x, v, i) => x + v * b[i], 0);
    share[name] = dot(stems[s].getChannelData(0), want) / dot(want, want);
  });
  const tone = make(2, (t) => 0.4 * Math.sin(2 * Math.PI * 220 * t));
  const long = await stretch(tone, 1.5);
  const up = await transpose(tone, 7);
  const hz = (b) => detectPitch(b.getChannelData(0), rate, rate, 2048);
  const scale = [60, 64, 67, 72];
  const sung = make(2, (t) => (t % 0.5 < 0.4 ? 0.4 * Math.sin(2 * Math.PI * 440 * 2 ** ((scale[Math.floor(t / 0.5)] - 69) / 12) * t) : 0));
  const notes = await audioToNotes(sung, 120);
  return {
    error, share, longSeconds: long.duration, longHz: hz(long), longRms: rms(long.getChannelData(0).subarray(rate, 2 * rate)),
    upHz: hz(up), upSeconds: up.duration, notes: notes.map((n) => [n.p, Math.round(n.s * 10) / 10]), bands: analyseTone(mix).bands
  };
});
console.log('   ', JSON.stringify(dsp));
assert.ok(dsp.error < 0.01, 'stems add back up to the recording');
assert.ok(dsp.share.vocals > 0.6 && dsp.share.bass > 0.6 && dsp.share.other > 0.6 && dsp.share.drums > 0.4, 'each source mostly lands in its stem');
assert.ok(Math.abs(dsp.longSeconds - 3) < 0.01 && Math.abs(dsp.longHz - 220) < 3 && dsp.longRms > 0.2, 'stretch keeps pitch and level');
assert.ok(Math.abs(dsp.upHz - 220 * 2 ** (7 / 12)) < 4 && Math.abs(dsp.upSeconds - 2) < 0.01, 'transpose keeps length');
assert.deepEqual(dsp.notes.map((n) => n[0]), [60, 64, 67, 72]);
step('stems, stretch, transpose and audio to notes');

// ---- Voice styles ----
const voice = await page.evaluate(async () => {
  const { AUTOPITCH, VOICES, HARMONIES, makeHarmony } = await import('/js/voice.js');
  const rate = 44100;
  const b = new AudioBuffer({ length: rate, numberOfChannels: 1, sampleRate: rate });
  // A slightly flat A with harmonics, like a voice.
  b.copyToChannel(Float32Array.from({ length: rate }, (_, i) => [1, 2, 3].reduce((a, k) => a + (0.3 / k) * Math.sin((2 * Math.PI * 214 * k * i) / rate), 0)), 0);
  const level = (x) => { const d = x.getChannelData(0); return Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length); };
  const key = { root: 9, scale: 'minor' };
  const out = {};
  for (const [id, s] of Object.entries(AUTOPITCH)) out[`tune-${id}`] = level((await s.run(b, key)).buffer);
  for (const [id, v] of Object.entries(VOICES)) out[`voice-${id}`] = level(await v.run(b));
  for (const v of HARMONIES) out[v.id] = level((await makeHarmony(b, key, v.steps)).buffer);
  return out;
});
for (const [name, level] of Object.entries(voice)) assert.ok(level > 0.01 && level < 1, `${name} makes sound (${level})`);
step(`${Object.keys(voice).length} pitch styles, voices and harmonies`);

// ---- Every instrument, kit and effects preset ----
const sounds = await page.evaluate(async () => {
  const { PRESETS, KITS, DRUM_LANES, voice, drum } = await import('/js/sound.js');
  const { FX_PRESETS, EFFECTS, presetRack, createEffect, newEffect } = await import('/js/effects.js');
  const render = async (wire) => {
    const ctx = new OfflineAudioContext(2, 44100, 44100);
    wire(ctx);
    const out = await ctx.startRendering();
    const d = out.getChannelData(0);
    let peak = 0;
    for (const v of d) { if (!Number.isFinite(v)) return NaN; peak = Math.max(peak, Math.abs(v)); }
    return peak;
  };
  const silent = [];
  for (const id of Object.keys(PRESETS)) {
    const peak = await render((ctx) => voice(ctx, ctx.destination, id, 60, 0, 0.9).release(0.5));
    if (!(peak > 0.02 && peak < 1.5)) silent.push(`${id} ${peak}`);
  }
  for (const id of Object.keys(KITS)) {
    for (let lane = 0; lane < DRUM_LANES.length; lane++) {
      const peak = await render((ctx) => drum(ctx, ctx.destination, id, lane, 0));
      if (!(peak > 0.01 && peak < 2)) silent.push(`${id}/${lane} ${peak}`);
    }
  }
  const racks = [...Object.keys(FX_PRESETS).map((n) => [n, presetRack(n)]), ...Object.keys(EFFECTS).map((t) => [t, [newEffect(t)]])];
  for (const [name, rack] of racks) {
    const peak = await render((ctx) => {
      let tail = ctx.createOscillator();
      tail.type = 'sawtooth';
      tail.frequency.value = 220;
      const level = ctx.createGain();
      level.gain.value = 0.4;
      tail.start();
      tail.connect(level);
      tail = level;
      for (const f of rack) {
        const node = createEffect(ctx, f.type);
        node.update(f.p, 100);
        tail.connect(node.input);
        tail = node.output;
      }
      tail.connect(ctx.destination);
    });
    if (!(peak > 0.005 && peak < 4)) silent.push(`${name} ${peak}`);
  }
  // The gate lets a loud note through and shuts out quiet noise; the de-esser turns down harsh highs.
  const measure = async (type, hz, amp) => {
    const ctx = new OfflineAudioContext(1, 44100, 44100);
    const o = ctx.createOscillator();
    o.frequency.value = hz;
    const g = ctx.createGain();
    g.gain.value = amp;
    const fx = createEffect(ctx, type);
    fx.update(newEffect(type).p, 100);
    o.connect(g).connect(fx.input);
    fx.output.connect(ctx.destination);
    o.start();
    const d = (await ctx.startRendering()).getChannelData(0).subarray(22050);
    return Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length) / (amp / Math.SQRT2);
  };
  return {
    silent, instruments: Object.keys(PRESETS).length, kits: Object.keys(KITS).length, presets: Object.keys(FX_PRESETS).length,
    gateLoud: await measure('gate', 300, 0.4), gateQuiet: await measure('gate', 300, 0.003),
    essHigh: await measure('deesser', 8000, 0.4), essLow: await measure('deesser', 500, 0.4)
  };
});
console.log('   ', JSON.stringify(sounds));
assert.deepEqual(sounds.silent, []);
assert.ok(sounds.gateLoud > 0.85 && sounds.gateQuiet < 0.15, 'noise gate');
assert.ok(sounds.essHigh < 0.6 && sounds.essLow > 0.85, 'de-esser');
step(`${sounds.instruments} instruments, ${sounds.kits} kits, ${sounds.presets} effect presets, gate and de-esser`);

// ---- Panels ----
const evaluate = (fn, arg) => page.evaluate(fn, arg);
const project = () => evaluate(async () => (await import('/js/app.js')).app.project);
await panel('effects');
await page.click('#describe');
await page.fill('#describe-text', 'warm vocal with a little echo, no reverb');
await page.click('#describe-make');
assert.deepEqual((await project()).tracks[2].rack.map((f) => f.type), ['one', 'delay']);
await shot('describe');
await closeDialog();
step('describe a sound builds a rack and leaves out what was refused');

await panel('mixer');
const before = (await project()).tracks.map((t) => t.vol);
await page.click('#automix');
await until(page, async (b) => (await import('/js/app.js')).app.project.tracks.some((t, i) => t.vol !== b[i]), before, { timeout: 60000 });
await shot('automix');
step('AutoMix sets the faders');

// Drum patterns
await evaluate(async () => { const { app, select } = await import('/js/app.js'); select(app.project.tracks[0].id, app.project.tracks[0].clips[0].id); });
await panel('editor');
const notesA = (await project()).tracks[0].clips[0].notes.length;
await page.click('[data-slot="B"]');
await page.click('.cell >> nth=2');
await page.click('[data-slot="A"]');
assert.equal((await project()).tracks[0].clips[0].notes.length, notesA);
await page.click('[data-slot="B"]');
assert.notEqual((await project()).tracks[0].clips[0].notes.length, notesA);
await page.click('#add-pattern');
assert.equal((await project()).tracks[0].clips.length, 2);
await shot('patterns');
step('drum patterns A to H keep their own steps');

// A recording to work on: a flat sung phrase.
await evaluate(async () => {
  const { app, edit, storeAudio, select } = await import('/js/app.js');
  const rate = 44100;
  const buf = new AudioBuffer({ length: rate * 3, numberOfChannels: 1, sampleRate: rate });
  const notes = [218, 262, 327];
  buf.copyToChannel(Float32Array.from({ length: buf.length }, (_, i) => [1, 2, 3].reduce((a, k) => a + (0.25 / k) * Math.sin((2 * Math.PI * notes[Math.floor(i / rate)] * k * i) / rate), 0)), 0);
  await storeAudio('sung', buf);
  const t = app.project.tracks.find((x) => x.type === 'audio');
  edit(() => t.clips.push({ id: 'sungclip', type: 'audio', name: 'Phrase', start: 0, audioId: 'sung', offset: 0, dur: 3, gain: 1, fadeIn: 0, fadeOut: 0 }), { audio: true });
  select(t.id, 'sungclip');
});
await panel('tune');
const sungClip = async () => (await project()).tracks.flatMap((t) => t.clips).find((c) => c.id === 'sungclip');
const changed = (from) => until(page, async (id) => (await import('/js/app.js')).app.project.tracks.some((t) => t.clips.some((c) => c.id === 'sungclip' && c.audioId !== id)), from, { timeout: 60000 });
await page.click('[data-pick="duet"]');
await page.click('#tune-apply');
await changed('sung');
let id = (await sungClip()).audioId;
await page.click('[data-pick="robot"] >> nth=1');
await page.click('#voice-apply');
await changed(id);
await page.click('#tune-revert');
assert.equal((await sungClip()).audioId, 'sung');
await shot('voice-tools');
let count = (await project()).tracks.length;
await page.click('#harmony-apply');
await until(page, async (n) => (await import('/js/app.js')).app.project.tracks.length === n + 2, count, { timeout: 60000 });
await evaluate(async () => { const { app, select } = await import('/js/app.js'); select(app.project.tracks.find((t) => t.clips.some((c) => c.id === 'sungclip')).id, 'sungclip'); });
await page.click('#midi-apply');
await until(page, async () => (await import('/js/app.js')).app.project.tracks.some((t) => t.name === 'Notes from audio'), null, { timeout: 60000 });
const made = (await project()).tracks.find((t) => t.name === 'Notes from audio').clips[0].notes.map((n) => n.p);
assert.deepEqual(made, [57, 60, 64]);
step('AutoPitch, voice changer, harmony tracks and audio to MIDI from the Tune panel');

// Region tools
await evaluate(async () => { const { app, select } = await import('/js/app.js'); select(app.project.tracks.find((t) => t.clips.some((c) => c.id === 'sungclip')).id, 'sungclip'); });
await panel('editor');
id = 'sung';
await page.selectOption('#transpose', '3');
await changed(id);
id = (await sungClip()).audioId;
await page.selectOption('#stretch', '1.5');
await changed(id);
assert.ok(Math.abs((await sungClip()).dur - 4.5) < 0.05);
id = (await sungClip()).audioId;
await page.click('#denoise');
await changed(id);
await shot('region-tools');
step('transpose, stretch and denoise a region');

// Takes: a looped recording with the fake microphone.
await evaluate(async () => {
  const { app, edit, select, engine } = await import('/js/app.js');
  edit(() => { app.project.loop = { on: true, start: 0, end: 4 }; app.project.bpm = 160; app.project.tracks.push({ id: 'takes', type: 'audio', name: 'Takes', color: '#22d3e0', sound: null, vol: 0.8, pan: 0, mute: false, solo: false, rack: [], preset: null, auto: {}, autoParam: 'volume', clips: [] }); });
  engine.pause();
  select('takes');
});
await page.click('#record');
await until(page, async () => (await import('/js/app.js')).app.recording);
await page.waitForTimeout(5200);
await page.click('#record');
await page.waitForSelector('.takes', { timeout: 30000 });
let takes = (await project()).tracks.find((t) => t.id === 'takes').clips[0];
assert.ok(takes.takes.length >= 3 && Math.abs(takes.dur - 1.5) < 0.01, `takes ${takes.takes.length} ${takes.dur}`);
await evaluate(async () => {
  const { app } = await import('/js/app.js');
  const c = app.project.tracks.find((t) => t.id === 'takes').clips[0];
  c.comp = [0];
});
await page.click('.slices button[data-take="1"][data-slice="0"]');
await page.waitForTimeout(300);
takes = (await project()).tracks.find((t) => t.id === 'takes').clips[0];
assert.equal(takes.audioId, takes.takes[1]);
await shot('takes');
step(`looped recording kept ${takes.takes.length} takes to choose from`);

// ---- Screens ----
await openTool('songstarter');
await page.click('.ideas .chip:has-text("Dangdut")');
await page.click('.idea .round >> nth=0');
await page.waitForSelector('.idea .round:has(svg)', { timeout: 30000 });
await shot('songstarter');
await page.click('.idea .pill >> nth=0');
await until(page, async () => (await import('/js/app.js')).app.project.tracks.length === 4 && (await import('/js/app.js')).app.project.tracks[0].sound === 'kendang', null, { timeout: 30000 });
step('SongStarter opens a Dangdut idea as a new song');

await openTool('beats');
await page.waitForSelector('.idea');
assert.equal(await page.locator('.idea').count(), 24);
await shot('beats');
await closeDialog();
step('24 ready-made beats');

await openTool('splitter');
// The fast split comes with the app; the big models have their own test (ai.mjs).
await page.click('[data-method="quick"]');
await page.click('#split-mix');
await page.waitForSelector('.stem', { timeout: 180000 });
await page.click('#split-play');
await page.waitForTimeout(500);
await page.click('.stem[data-stem="drums"] [aria-label="Mute Drums"]');
await page.selectOption('#split-speed', '0.8');
await page.waitForFunction(() => !document.querySelector('#split-speed').disabled, null, { timeout: 120000 });
await shot('splitter');
const zip = await download('#split-download');
assert.equal(zip.readUInt32LE(0), 0x04034b50);
// Drums, bass and the rest. Nobody sings, but a flute melody is sometimes taken for a voice.
const stems4 = await page.locator('.stem').count();
assert.ok(stems4 === 3 || stems4 === 4, `${stems4} parts`);
assert.equal(zip.readUInt16LE(zip.length - 22 + 10), stems4);
await page.click('#split-open');
await until(page, async (n) => (await import('/js/app.js')).app.project.tracks.length === 4 + n, stems4, { timeout: 60000 });
step(`splitter: four stems, speed change, download (${(zip.length / 1e6).toFixed(1)} MB) and open in studio`);

await openTool('publish');
await page.fill('#release-artist', 'Test Artist');
await page.press('#release-artist', 'Tab');
await page.waitForSelector('.cover canvas');
await shot('publish');
const pack = await download('#publish-package');
assert.equal(pack.readUInt16LE(pack.length - 22 + 10), 3);
assert.ok(pack.includes('Main artist: Test Artist'));
step('release package holds audio, cover and details');
// Playwright's WebKit has no video recorder (Safari does).
if (await page.evaluate(() => 'MediaRecorder' in window)) {
  await page.click('#publish-video');
  await page.click('#video-make');
  await page.waitForSelector('#video-result', { timeout: 120000 });
  assert.ok(!/undefined|false|null/.test(await page.textContent('.video-maker')));
  const video = await download('#video-save');
  assert.ok(video.length > 50000);
  if (shots) await writeFile(join(shots, 'video.bin'), video);
  step(`video of the cover and waveform (${(video.length / 1e6).toFixed(1)} MB)`);
}
await closeDialog();
await openTool('publish');
await page.click('#publish-community');
await page.waitForSelector('.community .meta');
assert.match(await page.textContent('.community .meta'), /Supabase/);
await closeDialog();
step('community explains that it needs Supabase');

await openTool('mastering');
await page.waitForSelector('#master-play', { timeout: 60000 });
await page.click('[data-master="punch"]');
await evaluate(() => { const i = document.querySelector('#master-eq-low'); i.value = 4; i.dispatchEvent(new Event('input')); i.dispatchEvent(new Event('change')); });
assert.equal((await project()).master.eq.low, 4);
await page.click('#master-power');
assert.equal((await project()).master.off, true);
await page.click('#master-reset');
assert.equal((await project()).master.preset, 'off');
const reference = Buffer.alloc(44 + 44100 * 2);
reference.write('RIFF', 0); reference.writeUInt32LE(36 + 88200, 4); reference.write('WAVEfmt ', 8); reference.writeUInt32LE(16, 16);
reference.writeUInt16LE(1, 20); reference.writeUInt16LE(1, 22); reference.writeUInt32LE(44100, 24); reference.writeUInt32LE(88200, 28);
reference.writeUInt16LE(2, 32); reference.writeUInt16LE(16, 34); reference.write('data', 36); reference.writeUInt32LE(88200, 40);
for (let i = 0; i < 44100; i++) reference.writeInt16LE(Math.round(20000 * Math.sin((2 * Math.PI * 100 * i) / 44100)), 44 + i * 2);
await page.setInputFiles('#reference-file', { name: 'reference.wav', mimeType: 'audio/wav', buffer: reference });
await until(page, async () => (await import('/js/app.js')).app.project.master.preset === 'universal', null, { timeout: 30000 });
const matched = (await project()).master;
assert.ok(matched.eq.low > matched.eq.high, `bass-heavy reference lifts the lows: ${JSON.stringify(matched.eq)}`);
await shot('mastering');
await closeDialog();
step('mastering presets, EQ, power, reset and reference matching');

await openTool('trainer');
await page.click('[data-exercise="1"]');
await page.waitForSelector('.cents');
await page.waitForTimeout(2500);
await shot('trainer');
await page.click('#stop-exercise');
await page.click('#find-range');
await page.waitForSelector('.big-note');
await closeDialog();
step('voice trainer runs an exercise and the range finder');

await page.click('#settings-button, #sig');
await page.selectOption('#set-buffer', 'large');
await closeDialog();
await page.click('#play');
await until(page, async () => (await import('/js/app.js')).engine.playing);
await page.waitForTimeout(600);
await until(page, async () => (await import('/js/app.js')).engine.now() > 0.2, null, { timeout: 20000 });
await page.click('#play');
step('audio buffer setting');

// ---- Phone ----
await page.setViewportSize({ width: 390, height: 844 });
await page.reload();
await page.waitForSelector('.clip');
for (const tool of ['songstarter', 'publish', 'splitter', 'trainer']) {
  await page.click('#add-square');
  await page.click(`[data-tool="${tool}"]`);
  await page.waitForTimeout(600);
  const overflow = await evaluate(() => { const b = document.querySelector('#modal .modal-body'); return b.scrollWidth - b.clientWidth; });
  assert.ok(overflow <= 1, `${tool} fits the phone (${overflow})`);
  await shot(`phone-${tool}`);
  await closeDialog();
}
step('tool screens fit a phone');

const recorded = await page.evaluate(async () => {
  const { voice } = await import('/js/sound.js');
  const { BUNDLED, RECORDED, loadRecorded, bankOf } = await import('/js/sampled.js');
  const quiet = [];
  for (const file of BUNDLED) {
    const { id, held } = RECORDED.find((r) => r.file === file);
    await loadRecorded(id);
    const ctx = new OfflineAudioContext(1, 44100 * 5, 44100);
    voice(ctx, ctx.destination, id, 62, 0, 0.8).release(4.5);
    const d = (await ctx.startRendering()).getChannelData(0);
    const loudest = (a, b) => d.slice(a * 44100, b * 44100).reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    // Held instruments must still be sounding after the recording itself has run out.
    if (!bankOf(file) || loudest(0, 1) < 0.03 || loudest(0, 1) > 0.7 || (held && loudest(3.5, 4.4) < 0.02)) quiet.push(file);
  }
  return { count: BUNDLED.size, quiet };
});
assert.deepEqual(recorded.quiet, []);
step(`${recorded.count} bundled recordings load, sound and sustain`);

await page.evaluate(async () => {
  const { edit, app } = await import('/js/app.js');
  const t = app.project.tracks.find((x) => x.type === 'synth');
  edit(() => { app.trackId = t.id; app.clipId = null; app.panel = 'source'; });
});
await page.selectOption('#sound-pick', 'gm-violin');
await until(page, async () => !!(await import('/js/sampled.js')).bankOf('violin'));
step('a recorded instrument can be chosen for a track');

await page.click('[data-act="settings"]');
await page.click('#about');
await page.waitForSelector('#modal h3:has-text("Tapeloft 2.")');
await closeDialog();
await page.click('[data-act="settings"]');
await page.click('#mic-test');
await page.click('#mic-start');
await page.waitForSelector('#mic-details dt', { timeout: 15000 });
assert.match(await page.textContent('#mic-status'), /microphone works|quiet|loud|silence/);
await closeDialog();
step('version, credits and the microphone test');

// Chords: render a known progression and read the notes back from the sound.
const chords = await evaluate(async () => {
  const { app } = await import('/js/app.js');
  const { renderMix } = await import('/js/engine.js');
  const { newTrack, newNoteClip } = await import('/js/model.js');
  const { audioToChords } = await import('/js/ai/chords.js');
  const song = structuredClone(app.project);
  song.tracks = [newTrack('synth', song, { sound: 'piano' })];
  song.loop.on = false;
  const notes = [[60, 64, 67], [57, 60, 64]].flatMap((c, i) => c.map((p) => ({ p, s: i * 2, d: 1.8, v: 0.8 })));
  song.tracks[0].clips.push(newNoteClip(0, 1, notes));
  const found = await audioToChords(await renderMix(song, new Map()), song.bpm);
  return {
    hit: notes.filter((n) => found.some((f) => f.p === n.p && Math.abs(f.s - n.s) < 0.5)).length,
    extra: found.filter((f) => !notes.some((n) => n.p === f.p && f.s > n.s - 0.5 && f.s < n.s + n.d)).length
  };
});
assert.equal(chords.hit, 6, `chords ${JSON.stringify(chords)}`);
assert.ok(chords.extra <= 2, `chords ${JSON.stringify(chords)}`);
step('audio to notes hears chords');

// Pitch editor: move one of two sung notes, and leave the other exactly as it was.
const pitch = await evaluate(async () => {
  const { findNotes, applyNotes } = await import('/js/pitch-notes.js');
  const rate = 48000;
  const take = new AudioBuffer({ length: rate * 2, numberOfChannels: 1, sampleRate: rate });
  const data = take.getChannelData(0);
  for (const [midi, at] of [[57, 0], [60, 1]]) {
    for (let i = 0; i < rate * 0.8; i++) {
      const phase = (i * 440 * 2 ** ((midi - 69) / 12)) / rate;
      let v = 0;
      for (let k = 1; k <= 6; k++) v += Math.sin(2 * Math.PI * k * phase) / k;
      data[at * rate + i] = v * 0.25 * Math.min(1, i / 400, (rate * 0.8 - i) / 400);
    }
  }
  const { notes } = await findNotes(take);
  notes[1].shift = 2;
  const out = await applyNotes(take, notes);
  const after = (await findNotes(out)).notes;
  let moved = 0;
  for (let i = 0; i < rate * 0.85; i++) moved = Math.max(moved, Math.abs(out.getChannelData(0)[i] - data[i]));
  return { before: notes.map((n) => Math.round(n.median)), after: after.map((n) => Math.round(n.median)), moved };
});
assert.deepEqual(pitch, { before: [57, 60], after: [57, 62], moved: 0 });
step('pitch editor moves one note and leaves the rest');

// Smooth playback plays one rendered recording, and takes up an edit without stopping.
const playback = () => evaluate(async () => {
  const { engine } = await import('/js/app.js');
  return { playing: engine.playing, fromMix: engine.fromMix, ready: engine.mixReady(), sounds: engine.voices.size };
});
await page.setViewportSize({ width: 1360, height: 850 });
await page.click('#stop');
await page.click('#play');
await until(page, async () => (await import('/js/app.js')).engine.playing);
assert.deepEqual(await playback(), { playing: true, fromMix: true, ready: true, sounds: 1 });
await evaluate(async () => { const { edit, app } = await import('/js/app.js'); edit(() => { app.project.tracks[0].vol = 0.33; }); });
assert.equal((await playback()).playing, true);
await until(page, async () => (await import('/js/app.js')).engine.mixReady());
await page.waitForTimeout(200);
assert.deepEqual(await playback(), { playing: true, fromMix: true, ready: true, sounds: 1 });
// What is undone or deleted must stop sounding at once, not when the next recording is ready.
const stale = () => evaluate(async () => { const { engine } = await import('/js/app.js'); return engine.fromMix && !engine.mixReady(); });
await evaluate(async () => {
  const { edit, app, engine } = await import('/js/app.js');
  edit(() => { app.project.tracks[2].clips.push({ ...structuredClone(app.project.tracks[2].clips[0]), id: 'extra', start: 32 }); });
  await engine.prepare();
  engine.swapMix();
});
assert.equal(await stale(), false);
await page.click('#undo');
assert.equal(await stale(), false, 'undo keeps playing what it removed');
await until(page, async () => { const { engine } = await import('/js/app.js'); return engine.fromMix && engine.mixReady(); });
await evaluate(async () => { const { edit, app } = await import('/js/app.js'); edit(() => { app.project.tracks[2].clips.length = 0; }); });
assert.equal(await stale(), false, 'deleting keeps playing what it removed');
await until(page, async () => { const { engine } = await import('/js/app.js'); return engine.fromMix && engine.mixReady(); });
await page.click('#undo');
assert.equal((await playback()).playing, true);
await page.click('#play');
await page.click('#sig');
await page.selectOption('#set-playback', 'live');
await closeDialog();
await page.click('#play');
await until(page, async () => (await import('/js/app.js')).engine.playing);
await page.waitForTimeout(400);
assert.equal((await playback()).fromMix, false);
await page.click('#play');
step('smooth playback by default, live on request');

// No end: the timeline grows as you go, and playback carries on past the last clip.
const bars = () => evaluate(async () => Number([...document.querySelectorAll('.ruler span')].at(-1).textContent));
const first = await bars();
await evaluate(async () => { const t = document.querySelector('#timeline'); t.scrollLeft = t.scrollWidth; });
await page.waitForTimeout(300);
assert.ok(await bars() > first + 30, 'timeline grew');
await evaluate(async () => {
  const { app, edit, engine } = await import('/js/app.js');
  edit(() => { app.project.loop.on = false; });
  engine.seek(600);
});
await page.click('#play');
await until(page, async () => (await import('/js/app.js')).engine.playing);
await page.waitForTimeout(700);
assert.ok(await evaluate(async () => { const { engine } = await import('/js/app.js'); return engine.playing && engine.now() > 600; }));
assert.ok(await bars() > 150);
await page.click('#stop');
step('timeline and playback have no end');

// The drum machine plays recordings.
assert.ok(await evaluate(async () => {
  const { drum } = await import('/js/sound.js');
  const { loadKit, kitOf } = await import('/js/sampled.js');
  await loadKit('rock');
  const ctx = new OfflineAudioContext(2, 4410, 44100);
  return !!kitOf('power') && drum(ctx, ctx.destination, 'rock', 0, 0, 1).end > 0.5;
}));
step('recorded drum kits load and play');

// Fixes from a walk through every feature.
await page.reload();
await page.waitForSelector('.clip');
const run = (body) => page.evaluate(`(async () => {
  const A = await import('/js/app.js'); const { app, engine, edit } = A;
  ${body}
})()`);

// Normalize measures the trimmed part, and a split piece keeps no fade longer than it.
await run(`
  engine.wake(); const rate = engine.ctx.sampleRate;
  const b = new AudioBuffer({ length: rate * 4, numberOfChannels: 1, sampleRate: rate });
  b.getChannelData(0).forEach((_, i, d) => { d[i] = (i < rate ? 0.9 : 0.1) * Math.sin(i / 20); });
  await A.storeAudio('fixwave', b);
  edit(() => { app.project.name = 'Song with fixwave'; });
  const t = app.project.tracks.find((x) => x.type === 'audio');
  edit(() => { t.clips = [{ id: 'fixclip', type: 'audio', name: 'quiet', start: 0, audioId: 'fixwave', offset: 2, dur: 2, gain: 1, fadeIn: 0, fadeOut: 0 }]; app.trackId = t.id; app.clipId = 'fixclip'; app.panel = 'editor'; }, { audio: true });`);
await page.click('#panel button:has-text("Normalize")');
assert.equal(await run('return A.clip().gain;'), 3);
await run(`const c = A.clip(); c.offset = 0; c.dur = 4; c.fadeIn = 2; c.fadeOut = 2; c.gain = 1; engine.seek((0.5 * app.project.bpm) / 60); A.refresh();`);
await page.click('#panel button:has-text("Split at playhead")');
const pieces = await run(`return A.track().clips.map((c) => [c.dur, c.fadeIn, c.fadeOut]);`);
assert.ok(pieces.every(([d, i, o]) => i <= d / 2 && o <= d / 2), JSON.stringify(pieces));
await run(`const c = A.clip(); c.takes = [c.audioId]; c.comp = [0]; A.refresh();`);
await page.click('#panel button:has-text("Reverse")');
await until(page, async () => { const { clip } = await import('/js/app.js'); return !clip().takes && !clip().comp; });
step('normalize, split and reverse treat a trimmed clip correctly');

// The piano roll covers notes outside C1 to C7 and keeps them there.
await run(`const t = app.project.tracks[1]; app.trackId = t.id; app.clipId = t.clips[0].id; edit(() => { t.clips[0].notes.push({ p: 12, s: 0, d: 1, v: 0.8 }, { p: 110, s: 1, d: 1, v: 0.8 }); }, { audio: true }); app.panel = 'editor'; A.refresh();`);
assert.equal(await page.$eval('#roll', (c) => c.height), (120 - 12 + 1) * 14);
await page.click('#panel button:has-text("Octave up")');
await page.click('#panel button:has-text("Octave up")');
assert.equal(await run('return Math.max(...A.clip().notes.map((n) => n.p));'), 122, 'no note passes 127');

// The tempo box shows the tempo used, and Snap "Bar" follows the time signature.
await page.fill('#bpm', '500');
await page.press('#bpm', 'Enter');
assert.equal(await page.inputValue('#bpm'), '240');
await page.locator('#bpm').blur();
await page.click('#sig');
await page.selectOption('#snap', '4');
await page.selectOption('#set-sig', '3');
assert.equal(await page.inputValue('#snap'), '3');
await closeDialog();

// A new song made from a 3/4 one is a clean 4/4.
await page.click('[data-act="songs"]');
await page.click('#new-song');
await until(page, async () => (await import('/js/app.js')).app.project.name === 'Untitled song');
assert.deepEqual(await run('const c = app.project.tracks[0].clips[0]; return [app.project.sig, c.length, c.pattern];'), [4, 4, 4]);

// Deleting a song frees the recordings only it used.
assert.ok(await run(`return !!await (await import('/js/storage.js')).get('audio', 'fixwave');`));
await page.click('[data-act="songs"]');
const old = page.locator('.song', { hasText: 'Song with fixwave' });
await old.locator('button:has-text("Delete")').click();
await old.locator('button:has-text("Confirm delete")').click();
await until(page, async () => !await (await import('/js/storage.js')).get('audio', 'fixwave'));
await closeDialog();
step('note range, tempo box, snap, new song and song deletion');

// A four-beat loop loses no notes in 3/4: twelve beats are three times round a one-bar loop.
await run(`edit(() => { app.project.sig = 3; }); A.refresh(); (await import('/js/screens.js')).looperDialog();`);
const looped = await run(`
  const { LOOPS } = await import('/js/loops.js');
  engine.wake();
  let count = 0;
  const make = engine.ctx.createBufferSource.bind(engine.ctx);
  engine.ctx.createBufferSource = () => { const s = make(); const go = s.start.bind(s); s.start = (...a) => { count++; go(...a); }; return s; };
  const from = engine.ctx.currentTime;
  document.querySelector('[data-looper="head-nod"]').click();
  while (engine.ctx.currentTime - from < (60 / app.project.bpm) * 12 - 0.3) await new Promise((r) => setTimeout(r, 20));
  delete engine.ctx.createBufferSource;
  return [count, LOOPS.find((l) => l.id === 'head-nod').notes.length];`);
assert.ok(looped[0] >= looped[1] * 3, `looper played ${looped[0]} of ${looped[1] * 3} notes`);
await closeDialog();
await run(`edit(() => { app.project.sig = 4; }); A.refresh();`);

// Another screen taking over stops the song, cancels a pending Play and leaves the button right.
await page.click('#play');
await until(page, async () => (await import('/js/app.js')).engine.playing);
await run(`(await import('/js/screens.js')).masteringScreen();`);
assert.equal(await page.$eval('#play', (e) => e.dataset.icon), 'play');
await closeDialog();
await run(`edit(() => { app.project.bpm = 97; }, { audio: true }); engine.seek(0);`);
await page.click('#play');
await run('engine.quiet();');
await page.waitForTimeout(4000);
assert.equal(await run('return engine.playing;'), false);

// Leaving the pads keeps what was being recorded and lets the microphone go.
await run(`(await import('/js/library.js')).addInstrument('sampler'); app.panel = 'source'; A.refresh();`);
await page.click('#pad-record');
await page.waitForTimeout(1200);
await run(`app.panel = 'mixer'; A.refresh();`);
await until(page, async () => (await import('/js/app.js')).track().pads[0].name === 'Recording');
step('looper in 3/4, takeover by other screens and pad recording');

// Coming from another studio: several recordings become one track each, in a new song.
await page.reload();
await page.waitForSelector('.clip');
const wav = (hz) => {
  const rate = 8000; const n = rate; const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF'); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(8000 * Math.sin((2 * Math.PI * hz * i) / rate)), 44 + i * 2);
  return b;
};
const stems = ['Drums', 'Bass', 'Vocals'].map((name, i) => ({ name: `My Song - ${name}.wav`, mimeType: 'audio/wav', buffer: wav(200 + i * 100) }));
await page.click('[data-act="songs"]');
await page.click('#bring-song');
await page.fill('#bring-bpm', '87');
await page.setInputFiles('#bring-files', stems);
await until(page, async () => (await import('/js/app.js')).app.project.tracks.length === 3);
await until(page, async () => (await import('/js/app.js')).app.project.bpm === 87);
assert.deepEqual(await run('return [app.project.name, app.project.tracks.map((t) => t.name), app.project.tracks.map((t) => t.clips.map((c) => c.start))];'),
  ['My Song', ['Bass', 'Drums', 'Vocals'], [[0], [0], [0]]]);
// Dropping files into an open song keeps them apart too.
await page.setInputFiles('#file', stems.slice(0, 2));
await until(page, async () => (await import('/js/app.js')).app.project.tracks.length === 5);
step('several recordings import as one track each');

// Someone new: plain ways in, and the red button never records something that is out of sight.
await page.click('[data-make="audio"]');
await page.waitForSelector('.mic-button');
assert.equal(await run('return app.project.tracks.find((t) => t.id === app.trackId).type;'), 'audio');
await page.click('[data-make="synth"]');
await page.waitForSelector('#write-part');
const targetTrack = () => run('const t = app.project.tracks.find((x) => x.id === app.trackId); return [t.type, t.clips.length, t.clips.map((c) => c.name)];');
assert.deepEqual(await targetTrack(), ['synth', 0, []]);
for (let i = 0; i < 2; i++) {
  await page.click('#write-part');
  await page.click('[data-item="Bass"]');
  await until(page, async () => (await import('/js/app.js')).app.project.tracks.some((t) => t.clips.some((c) => c.written)));
  await page.waitForTimeout(300);
}
assert.deepEqual(await targetTrack(), ['synth', 1, ['Bass (written)']]); // the second press swaps it, not stacks it
await page.click('[data-make="drum"]');
await page.click('#write-part');
await until(page, async () => (await import('/js/app.js')).app.project.tracks.some((t) => t.type === 'drum' && t.clips.some((c) => c.written)));
await run('(await import("/js/timeline.js")).openPanel("effects");');
await page.click('#record');
await page.waitForSelector('#record-notes');
assert.equal(await run('return !!app.recording;'), false);
await page.click('#record-notes');
await page.waitForSelector('#panel .coach');
step('make buttons, written parts and the record question');

// A new song has a blank Drums track. Making a beat uses it, and the beat takes the place of the blank pattern.
const newSong = async () => {
  await page.click('[data-act="songs"]');
  await page.click('#new-song');
  await until(page, async () => { const { app } = await import('/js/app.js'); return app.project.name === 'Untitled song' && app.project.tracks.length === 1 && !app.project.tracks[0].clips[0].notes.length; });
};
const shape = () => run('return app.project.tracks.map((t) => [t.name, ...t.clips.map((c) => [c.start, c.length, c.pattern, c.notes.length > 0])]);');
for (const sig of [4, 2, 3, 5, 6, 7]) {
  await newSong();
  if (sig !== 4) {
    await page.click('#sig');
    await page.selectOption('#set-sig', String(sig));
    await closeDialog();
  }
  assert.deepEqual(await shape(), [['Drums', [0, sig, sig, false]]]);
  await page.click('[data-make="drum"]');
  await page.click('#write-part');
  await until(page, async () => (await import('/js/app.js')).app.project.tracks.some((t) => t.clips.some((c) => c.written)));
  assert.deepEqual(await shape(), [['Drums', [0, 4 * sig, 2 * sig, true]]], `${sig}/4`);
  // The next beat is for a new track: this one has something on it.
  await page.click('[data-make="drum"]');
  assert.equal((await shape()).length, 2);
}
const fits = await evaluate(async () => {
  const { idea, GENRES } = await import('/js/generate.js');
  const wrong = [];
  for (const beats of [2, 3, 4, 5, 6, 7]) for (const genre of Object.keys(GENRES)) for (let seed = 0; seed < 25; seed++) {
    for (const p of idea(genre, seed, null, beats).parts) if (!p.notes.length || p.notes.some((n) => n.s < 0 || n.s >= p.bars * beats)) wrong.push([beats, genre, seed, p.name]);
  }
  return wrong;
});
assert.deepEqual(fits, []);
// Recording drums on it takes the blank pattern's place too.
await newSong();
await page.click('[data-make="drum"]');
await page.click('#panel [data-act="record"]');
await until(page, async () => (await import('/js/app.js')).app.recording);
await page.waitForTimeout(300);
await page.locator('.pads.drums .pad').first().dispatchEvent('pointerdown');
await page.waitForTimeout(200);
await page.click('#record');
await until(page, async () => (await import('/js/app.js')).app.project.tracks[0].clips[0]?.name === 'Take');
assert.equal((await shape())[0].length, 2);
step('making a beat uses the empty drum track, and fits every time signature');

// Whatever is put over the blank pattern takes its place: a loop, which is then dragged to bar 3.
const boxes = () => run('return app.project.tracks.map((t) => t.clips.map((c) => [c.name, c.start]));');
await newSong();
await run("app.side = true; app.sideTab = 'loops'; A.refresh();");
await page.click('.loop:has-text("Head nod") .add-one');
assert.deepEqual(await boxes(), [[['Head nod', 0]]]);
const box = await page.locator('.clip').boundingBox();
const zoom = await run('return app.zoom;');
await page.mouse.move(box.x + 30, box.y + 40);
await page.mouse.down();
await page.mouse.move(box.x + 30 + 4 * zoom, box.y + 40);
await page.mouse.move(box.x + 30 + 8 * zoom, box.y + 40);
await page.mouse.up();
assert.deepEqual(await boxes(), [[['Head nod', 8]]]);
assert.equal(await page.locator('.clip').count(), 1);
await run('A.undo(); A.undo();');
assert.deepEqual(await boxes(), [[['Pattern', 0]]]); // undo brings the blank one back
// Dragged onto it from later in the song; one it does not reach stays.
await run("edit(() => { app.project.tracks[0].clips.push(M.newNoteClip(8, 1, [{ p: 0, s: 0, d: 0.25, v: 1 }], { name: 'Mine' }), M.newNoteClip(16, 1, [], { name: 'Later' })); app.clipId = app.project.tracks[0].clips[1].id; });".replace('edit(', "const M = await import('/js/model.js'); edit("));
const mine = await page.locator('.clip:has-text("Mine")').boundingBox();
await page.mouse.move(mine.x + 40, mine.y + 40);
await page.mouse.down();
await page.mouse.move(mine.x + 40 - 4 * zoom, mine.y + 40);
await page.mouse.move(mine.x + 40 - 8 * zoom, mine.y + 40);
await page.mouse.up();
assert.deepEqual(await boxes(), [[['Mine', 0], ['Later', 16]]]);
// Pasted and duplicated.
await run("const T = await import('/js/timeline.js'); T.copyClip(); engine.seek(16); T.pasteClip();");
assert.deepEqual(await boxes(), [[['Mine', 0], ['Mine', 16]]]);
await run("const T = await import('/js/timeline.js'); const M = await import('/js/model.js'); edit(() => { app.project.tracks[0].clips.push(M.newNoteClip(20, 1, [])); }); T.duplicateClip();");
assert.deepEqual(await boxes(), [[['Mine', 0], ['Mine', 16], ['Mine', 20]]]);
// The looper.
await newSong();
await run("(await import('/js/screens.js')).looperDialog();");
await page.click('.loopcol button >> nth=0');
await page.waitForTimeout(300);
await page.click('#looper-add');
await page.waitForTimeout(200);
assert.deepEqual(await boxes(), [[['Head nod', 0]]]);
assert.equal(await run("const { LOOPS } = await import('/js/loops.js'); return app.project.tracks[0].sound === LOOPS.find((l) => l.name === 'Head nod').sound;"), true);
await closeDialog();
step('a loop, a pasted, a duplicated or a dragged clip takes the place of a blank pattern');

// Humanize never drifts, and a hit that plays can always be seen and taken away.
await newSong();
await run(`const t = app.project.tracks[0]; edit(() => { app.trackId = t.id; app.clipId = t.clips[0].id; t.clips[0].notes = Array.from({ length: 16 }, (_, i) => ({ p: i % 2 ? 3 : 0, s: i / 4, d: 0.25, v: 0.8 })); }); (await import('/js/timeline.js')).openPanel('editor');`);
for (let i = 0; i < 40; i++) await page.click('#humanize');
assert.equal(await page.locator('.cell.on').count(), 16);
const drift = await run('return app.project.tracks[0].clips[0].notes.map((n, i) => [Math.abs(n.s - i / 4), Math.abs(n.v - 0.8)]);');
assert.ok(drift.every(([s, v]) => s <= 0.05 && v <= 0.141), JSON.stringify(drift));
assert.ok(drift.some(([s]) => s > 0.001));
// Songs from before may hold hits far off the grid, or two in one step.
await run('edit(() => { app.project.tracks[0].clips[0].notes = [{ p: 1, s: 0.62, d: 0.25, v: 0.8 }, { p: 1, s: 0.49, d: 0.25, v: 0.8 }, { p: 3, s: 3.97, d: 0.25, v: 0.8 }]; });');
assert.equal(await page.locator('.cell.on').count(), 2);
await page.click('.cell[data-lane="1"][data-step="2"]');
await page.click('.cell[data-lane="3"][data-step="15"]');
assert.equal(await run('return app.project.tracks[0].clips[0].notes.length;'), 0);
step('humanize stays near the original, and every hit shows in the grid');

// A voice goes on a Vocals track, never on top of an imported beat.
await evaluate(async () => {
  const { newProject } = await import('/js/model.js');
  await (await import('/js/app.js')).openProject(newProject('Voice'));
});
const layout = () => run('return app.project.tracks.map((t) => [t.name, t.clips.map((c) => c.name)]);');
const clipTotal = (n) => until(page, async (want) => (await import('/js/app.js')).app.project.tracks.reduce((sum, t) => sum + t.clips.length, 0) === want, n);
await page.setInputFiles('#file', { ...stems[0], name: 'My beat.wav' });
await clipTotal(1);
for (const [button, n] of [['#record', 2], ['[data-make="audio"]', 3]]) {
  await page.click(button);
  if (n === 3) await page.click('.mic-button');
  await until(page, async () => (await import('/js/app.js')).app.recording);
  await page.waitForTimeout(700);
  await page.click('#record');
  await clipTotal(n);
}
await page.setInputFiles('#file', { ...stems[1], name: 'Other beat.wav' });
await clipTotal(4);
assert.deepEqual(await layout(), [['My beat', ['My beat']], ['Vocals', ['Take']], ['Vocals 2', ['Take']], ['Other beat', ['Other beat']]]);
step('voice records on a Vocals track, apart from imported beats');

// A phone held sideways: the panel gets the whole space, whatever the phone's width.
const phone = await browser.newContext({ viewport: { width: 915, height: 412 }, hasTouch: true, isMobile: true });
const small = await phone.newPage();
small.on('pageerror', (e) => errors.push(e.message));
await small.goto(url);
await small.waitForSelector('.clip');
assert.ok(await small.isHidden('#tabs'), 'phone layout');
assert.ok(await small.isVisible('.phone-transport [data-act="sounds"]'));
await small.click('[data-track] .clip');
await small.evaluate(async () => (await import('/js/timeline.js')).openPanel('source'));
const room = await small.evaluate(() => [document.querySelector('#panel').offsetHeight, document.querySelector('#workspace').offsetHeight]);
assert.equal(room[0], room[1]);
await small.setViewportSize({ width: 320, height: 640 });
await small.waitForTimeout(200);
assert.ok(await small.evaluate(() => document.querySelector('#export').getBoundingClientRect().right <= innerWidth), 'header fits 320px');
assert.ok(await small.isHidden('.phone-transport [data-act="sounds"]'));
// The + of a loop is at the right edge, and its name has the room up to there; no panel is wider than the screen.
for (const width of [320, 360, 390, 430]) {
  await small.setViewportSize({ width, height: 640 });
  const { add, name, cut } = await small.evaluate(async () => {
    const A = await import('/js/app.js');
    const T = await import('/js/timeline.js');
    T.openPanel(null); A.app.side = true; A.app.sideTab = 'loops'; A.refresh();
    const row = [...document.querySelectorAll('.loop')].find((x) => x.textContent.includes('Four on the floor'));
    const label = row.querySelector('.loop-name');
    return { add: row.getBoundingClientRect().right - row.querySelector('.add-one').getBoundingClientRect().right, name: label.textContent, cut: label.scrollWidth > label.clientWidth };
  });
  assert.ok(add >= 0 && add < 8, `+ is ${add}px from the edge at ${width}px`);
  assert.equal(cut, false, `${name} is cut off at ${width}px`);
  for (const panel of ['source', 'tune', 'effects', 'editor', 'mixer']) {
    const over = await small.evaluate(async (panel) => {
      const A = await import('/js/app.js');
      const T = await import('/js/timeline.js');
      const M = await import('/js/model.js');
      A.app.side = false;
      if (!A.app.project.tracks.some((t) => t.type === 'audio')) A.edit(() => A.app.project.tracks.push(M.newTrack('audio', A.app.project, { name: 'Vocals' })));
      A.app.trackId = A.app.project.tracks.find((t) => t.type === 'audio').id;
      T.openPanel(panel);
      return Math.max(...[...document.querySelectorAll('.sheet-nav, .sheet-nav *, #panel')].map((el) => el.getBoundingClientRect().right));
    }, panel);
    assert.ok(over <= width + 0.5, `${panel} reaches ${over}px of ${width}px`);
  }
}
await phone.close();
step('phone layout sideways and at 320px');

assert.deepEqual(errors, []);
step('no page errors');
await browser.close();
server.close();
