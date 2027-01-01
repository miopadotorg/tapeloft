// Every instrument, kit and playing tool: does it sound, in tune, and at a sensible level.
// Run: node tests/sounds.mjs (needs Playwright)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { browserType } from './browser.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://x').pathname;
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}).listen(0);
const browser = await browserType.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const step = (name) => console.log(`ok ${name}`);
const errors = [];
async function open(viewport = { width: 1280, height: 800 }) {
  const context = await browser.newContext({ viewport });
  await context.route(/^https:/, (r) => r.abort());
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(10000);
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.waitForSelector('.clip');
  const run = (body) => page.evaluate(`(async () => { const A = await import('/js/app.js'); const { app, engine, buffers, edit } = A; const M = await import('/js/model.js'); const T = await import('/js/timeline.js'); ${body} })()`);
  return { page, context, run };
}

async function instruments() {
  const t = await open();
  const found = await t.run(`
    const S = await import('/js/sound.js'); const R = await import('/js/sampled.js'); 
    const out = [];
    const ids = Object.keys(S.PRESETS).filter((id) => !S.PRESETS[id].recorded || R.BUNDLED.has(S.PRESETS[id].recorded.file));
    for (const id of ids) {
      if (S.PRESETS[id].recorded) await R.loadRecorded(id);
      const peaks = [];
      let hz = 0;
      for (const midi of [48, 69, 84]) {
        const ctx = new OfflineAudioContext(1, 44100 * 1.5, 44100);
        const v = S.voice(ctx, ctx.destination, id, midi, 0.05, 0.8); v.release(1);
        const d = (await ctx.startRendering()).getChannelData(0);
        let peak = 0; for (const x of d) { if (!Number.isFinite(x)) peak = NaN; peak = Math.max(peak, Math.abs(x)); }
        peaks.push(peak);
        if (midi === 69) {
          // The strongest tone near A, in the octave where it is strongest.
          let top = 0;
          for (const octave of [220, 440, 880]) for (let c = -70; c <= 70; c += 2) { const f = octave * 2 ** (c / 1200); let re = 0, im = 0; for (let i = 3000; i < 35000; i++) { const w = 0.5 - 0.5 * Math.cos((2 * Math.PI * (i - 3000)) / 32000); re += w * d[i] * Math.cos((2 * Math.PI * f * i) / 44100); im += w * d[i] * Math.sin((2 * Math.PI * f * i) / 44100); } const v = Math.hypot(re, im); if (v > top) { top = v; hz = f; } }
        }
      }
      out.push({ id, peaks, hz, vs: id.startsWith('vs-') });
    }
    return out;`);
  assert.ok(found.length > 140, `${found.length} instruments`);
  for (const f of found) for (const p of f.peaks) assert.ok(p > 0.01 && p < 1.1, `${f.id} peaks at ${f.peaks}`);
  // A recording is in tune when A4 gives A, in any octave as organs hold several. The note of these two
  // kinds of bells is not one a machine can measure.
  const off = found.filter((f) => f.vs && f.hz && !['vs-orchestra_bells', 'vs-church_bells'].includes(f.id)).map((f) => { const st = 12 * Math.log2(f.hz / 440); const to12 = st - 12 * Math.round(st / 12); return [f.id, Math.round(to12 * 100), Math.round(f.hz)]; }).filter(([, c]) => Math.abs(c) > 25);
  if (process.env.VERBOSE) console.log(found.filter((f) => f.vs).map((f) => `${f.id} ${Math.round(f.hz)}`).join(', '));
  assert.deepEqual(off, [], 'recordings out of tune');
  const names = await t.run(`const S = await import('/js/sound.js'); return Object.values(S.PRESETS).map((p) => p.group + p.name);`);
  assert.equal(new Set(names).size, names.length, 'two instruments with the same name');
  await t.context.close();
  step(`${found.length} instruments sound, and the recorded ones are in tune`);
}

async function kits() {
  const t = await open();
  const got = await t.run(`const S = await import('/js/sound.js'); const R = await import('/js/sampled.js'); const out = [];
    for (const id of Object.keys(S.KITS)) { await R.loadKit(id); for (let lane = 0; lane < 9; lane++) { const ctx = new OfflineAudioContext(1, 44100, 44100); S.drum(ctx, ctx.destination, id, lane, 0.05, 0.9); const d = (await ctx.startRendering()).getChannelData(0); let peak = 0; for (const x of d) peak = Math.max(peak, Math.abs(x)); out.push([id, lane, peak]); } }
    return out;`);
  assert.equal(got.length % 9, 0);
  for (const [id, lane, peak] of got) assert.ok(peak > 0.03 && peak < 1.3, `${id} lane ${lane}: ${peak}`);
  // A kit with its own sounds names them.
  await t.run(`await A.openProject(M.newProject('Kit')); edit(() => { const x = M.newTrack('drum', app.project, { sound: 'latin' }); app.project.tracks.push(x); app.trackId = x.id; }); T.openPanel('source');`);
  await t.page.waitForFunction(() => document.querySelector('.pads.drums')?.textContent.includes('Quinto'));
  await t.context.close();
  step(`${got.length / 9} drum kits sound on every pad`);
}

// With many instruments asked for at once, the song's own come first and every one still loads.
async function firstThingsFirst() {
  const t = await open();
  const order = await t.run(`const S = await import('/js/sampled.js'); await S.loadSounds(app.project); const files = [...S.BUNDLED].slice(20, 29); const id = (f) => S.RECORDED.find((x) => x.file === f).id; const order = [];
    const all = files.map((f) => S.loadRecorded(id(f)).then(() => order.push(f)));
    edit(() => { app.project.tracks.push(M.newTrack('synth', app.project, { sound: id(files[3]) })); }); await S.loadSounds(app.project); await Promise.all(all);
    return order.map((f) => files.indexOf(f));`);
  assert.equal(order.length, 9);
  assert.ok(order.indexOf(3) <= 5, `order ${order}`); // without that it would start last
  await t.context.close();
  step('of many instruments, the ones of the song load first');
}

// Safari can keep the padding at the start of an MP3. Whatever the browser does, a sound has to start at once.
async function samePlace() {
  const t = await open();
  const got = await t.run(`const { decodeSound, padding } = await import('/js/mp3.js'); const kit = (await import('/samples/kits/standard.js')).default;
    const bytes = () => Uint8Array.from(atob(kit[0]), (c) => c.charCodeAt(0)).buffer; const pad = padding(bytes());
    const plain = await decodeSound(new OfflineAudioContext(2, 1, 44100), bytes());
    // As it comes out with the padding left in, and with the silent first frame as well.
    const same = []; for (const first of [0, 1152]) { const full = new AudioBuffer({ length: pad.frames * 1152 + first, numberOfChannels: plain.numberOfChannels, sampleRate: 44100 });
      for (let ch = 0; ch < plain.numberOfChannels; ch++) full.copyToChannel(plain.getChannelData(ch), ch, first + pad.start);
      const cut = await decodeSound({ decodeAudioData: async () => full }, bytes()); const a = plain.getChannelData(0); const b = cut.getChannelData(0);
      same.push(Math.abs(a.length - b.length) < 2 && b.every((v, i) => v === (a[i] ?? 0))); }
    const d = plain.getChannelData(0); let from = 0; while (Math.abs(d[from]) < 0.02) from++; return { same, from };`);
  assert.deepEqual(got.same, [true, true]);
  assert.ok(got.from < 300, `the kick starts at sample ${got.from}`);
  await t.context.close();
  step('recorded sounds start at once in every browser');
}

async function arpeggiator() {
  const t = await open();
  await t.run(`await A.openProject(M.newProject('Arp')); edit(() => { app.project.bpm = 120; const x = M.newTrack('synth', app.project, { sound: 'chip' }); x.clips.push(M.newNoteClip(0, 1, [57, 60, 64].map((p) => ({ p, s: 0, d: 4, v: 0.8 })))); app.project.tracks.push(x); app.trackId = x.id; app.clipId = x.clips[0].id; }); T.openPanel('source');`);
  await t.page.click('#arp-open');
  await t.page.click('[data-arp-pattern="up"]');
  await t.page.click('[data-arp-rate="0.5"]');
  await t.page.click('.modal-head .btn');
  assert.equal(await t.page.getAttribute('#arp-open', 'aria-pressed'), 'true');
  // What is exported: A, C, E, A… each an eighth note, half apart.
  const heard = await t.run(`const { renderMix } = await import('/js/engine.js'); const { detectPitch } = await import('/js/pitch.js'); const b = await renderMix(app.project, buffers); const d = b.getChannelData(0);
    return [0, 1, 2, 3, 4].map((i) => Math.round(69 + 12 * Math.log2(detectPitch(d, b.sampleRate, Math.round((i * 0.25 + 0.06) * b.sampleRate), 4096, { low: 100, high: 900 }) / 440)));`);
  assert.deepEqual(heard, [57, 60, 64, 57, 60]);
  assert.equal(await t.run('return app.project.tracks[0].clips[0].notes.length;'), 3);
  // Played by hand: holding three keys sounds one at a time.
  // (Firefox takes a moment to get its clock going.)
  await t.run('engine.wake(); while (!(engine.ctx.currentTime > 0.1)) await new Promise((r) => setTimeout(r, 30));');
  await t.run(`window.played = []; const on = engine.noteOn.bind(engine); engine.noteOn = (x, p, v) => { played.push(p); return on(x, p, v); };`);
  for (const k of ['a', 'd', 'g']) await t.page.keyboard.down(k);
  await t.page.waitForTimeout(1300);
  for (const k of ['a', 'd', 'g']) await t.page.keyboard.up(k);
  await t.page.waitForTimeout(400);
  const played = await t.run('return played;');
  assert.ok(played.length >= 5 && played.length <= 7 && new Set(played).size === 3, `played ${played}`);
  await t.page.waitForTimeout(400);
  assert.equal(await t.run('return played.length;'), played.length, 'it stops when the keys are let go');
  // Written into the clip, it sounds the same with the arpeggiator off.
  await t.page.click('#arp-open');
  await t.page.click('#arp-write');
  assert.deepEqual(await t.run('return [app.project.tracks[0].arp.on, app.project.tracks[0].clips[0].notes.map((n) => n.p)];'), [false, [57, 60, 64, 57, 60, 64, 57, 60]]);
  // Humanize moves notes a little, and undo takes it back.
  await t.run(`T.openPanel('editor');`);
  await t.page.click('#humanize');
  const moved = await t.run('return app.project.tracks[0].clips[0].notes.map((n, i) => n.s - i / 2);');
  assert.ok(moved.some((m) => Math.abs(m) > 0.001) && moved.every((m) => Math.abs(m) < 0.04), `moved ${moved}`);
  await t.run('A.undo();');
  assert.deepEqual(await t.run('return app.project.tracks[0].clips[0].notes.map((n) => n.s);'), [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]);
  // Humanized notes still swing: the gap to the same song without swing is a twelfth of a beat on every
  // second sixteenth, also in a clip that was cut and repeats, and nothing on the others.
  const swung = await t.run(`
    const { newProject, newTrack, newNoteClip } = await import('/js/model.js');
    const { renderMix } = await import('/js/engine.js');
    const { humanize } = await import('/js/editors.js');
    const p = newProject();
    p.bpm = 60;
    const track = newTrack('drum', p);
    const c = newNoteClip(0, 1, [0.5, 1.25, 2, 3.75].map((s) => ({ p: 1, s, d: 0.25, v: 1 })), { length: 7, offset: 1 });
    for (let i = 0; i < 5; i++) humanize(c);
    track.clips.push(c);
    p.tracks.push(track);
    const onsets = async (swing) => {
      p.swing = swing;
      const b = await renderMix(p, new Map());
      const d = b.getChannelData(0);
      const out = [];
      for (const s of [0.25, 1, 2.75, 3.5, 4.25, 5, 6.75]) for (let i = Math.floor((s - 0.1) * b.sampleRate); i < d.length; i++) if (Math.abs(d[i]) > 0.02) { out.push(i / b.sampleRate); break; }
      return out;
    };
    const straight = await onsets(0);
    return (await onsets(1)).map((x, i) => x - straight[i]);`);
  assert.equal(swung.length, 7);
  swung.forEach((late, i) => assert.ok(Math.abs(late - ([0, 2, 4, 6].includes(i) ? 1 / 12 : 0)) < 0.004, `swing ${swung}`));
  await t.context.close();
  step('arpeggiator, humanize and swing');
}

async function mastering() {
  const t = await open();
  const wide = await t.run(`const { createMaster } = await import('/js/engine.js'); const out = {};
    for (const preset of ['off', 'natural', 'spatial']) { const ctx = new OfflineAudioContext(2, 44100, 44100); const m = createMaster(ctx); m.set({ preset, intensity: 0.5 }, { instant: true });
      const src = ctx.createBufferSource(); const b = ctx.createBuffer(2, 44100, 44100); for (let i = 0; i < 44100; i++) { const mid = 0.1 * Math.sin(i * 0.05); const side = 0.04 * Math.sin(i * 0.083); b.getChannelData(0)[i] = mid + side; b.getChannelData(1)[i] = mid - side; } src.buffer = b; src.connect(m.input); m.output.connect(ctx.destination); src.start();
      const r = await ctx.startRendering(); const [L, R] = [r.getChannelData(0), r.getChannelData(1)]; let mid = 0, side = 0; for (let i = 4410; i < 44100; i++) { mid += (L[i] + R[i]) ** 2; side += (L[i] - R[i]) ** 2; } out[preset] = { ratio: side / mid }; }
    return out;`);
  assert.ok(Math.abs(wide.off.ratio - 0.16) < 0.008, `off changes the stereo picture: ${wide.off.ratio}`);
  assert.ok(wide.spatial.ratio > wide.off.ratio * 1.6, JSON.stringify(wide));
  assert.ok(Math.abs(wide.natural.ratio / wide.off.ratio - 1) < 0.35, JSON.stringify(wide));
  const styles = await t.run(`const { AUTOPITCH } = await import('/js/voice.js'); const rate = 22050; const b = new AudioBuffer({ length: rate * 1.2, numberOfChannels: 1, sampleRate: rate }); const d = b.getChannelData(0); for (let i = 0, ph = 0; i < d.length; i++) { ph += (2 * Math.PI * 226) / rate; d[i] = 0.3 * (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph)); }
    const out = []; for (const [id, s] of Object.entries(AUTOPITCH)) { const { buffer, voiced } = await s.run(b, { root: 9, scale: 'minor' }); let peak = 0; for (const v of buffer.getChannelData(0)) peak = Math.max(peak, Math.abs(v)); out.push([id, voiced, peak]); } return out;`);
  for (const [id, voiced, peak] of styles) assert.ok(voiced && peak > 0.05 && peak <= 1, `${id}: ${voiced} ${peak}`);
  await t.context.close();
  step(`spatial mastering, and ${styles.length} AutoPitch styles`);
}

const results = await Promise.allSettled([instruments, kits, arpeggiator, samePlace, firstThingsFirst, mastering].filter((f) => !process.env.ONLY || f.name === process.env.ONLY).map((f) => f()));
await browser.close();
server.close();
for (const r of results) if (r.status === 'rejected') { console.error(r.reason); process.exitCode = 1; }
assert.deepEqual(errors, []);
step('no page errors');
