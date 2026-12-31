// Autotune: finished takes, while singing, the key finder, and that the recording itself never changes.
// Run: node tests/autotune.mjs (needs Playwright with Chromium)
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://x').pathname;
  const file = path.join(root, name === '/' ? 'index.html' : name);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}).listen(0);
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
const step = (name) => console.log(`ok ${name}`);
const errors = [];

async function open() {
  const context = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, permissions: ['microphone'] });
  await context.route(/^https:/, (r) => r.abort());
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(10000);
  await page.addInitScript(() => {
    // The microphone hears someone holding a note 40 cents above A3.
    AudioContext.prototype.createMediaStreamSource = function () {
      const out = this.createGain();
      out.gain.value = 0.15;
      [1, 0.6, 0.4, 0.25, 0.15].forEach((level, i) => {
        const o = this.createOscillator();
        o.frequency.value = 440 * 2 ** ((57.4 - 69) / 12) * (i + 1);
        const g = this.createGain();
        g.gain.value = level / 2.4;
        o.connect(g).connect(out);
        o.start();
      });
      return out;
    };
  });
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.waitForSelector('.clip');
  const run = (body) => page.evaluate(`(async () => {
    const A = await import('/js/app.js'); const { app, engine, buffers, edit } = A; const M = await import('/js/model.js'); const T = await import('/js/timeline.js');
    const { renderMix } = await import('/js/engine.js'); const { detectPitch, hzToMidi } = await import('/js/pitch.js');
    // The pitch sung between two moments: [middle, spread], in semitones.
    const sung = (b, from, to) => { const d = b.getChannelData(0); const all = []; for (let s = from; s < to; s += 0.02) { const hz = detectPitch(d, b.sampleRate, Math.round(s * b.sampleRate)); if (hz) all.push(hzToMidi(hz)); } all.sort((x, y) => x - y); return all.length < 5 ? null : [all[all.length >> 1], all[Math.floor(all.length * 0.9)] - all[Math.floor(all.length * 0.1)]]; };
    const mix = () => renderMix(app.project, buffers);
    ${body} })()`);
  const until = async (body, ms = 15000) => {
    for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(50)) if (await run(body)) return;
    throw new Error(`Timed out: ${body}`);
  };
  return { page, context, run, until };
}
const near = (got, want, by, what) => assert.ok(got && Math.abs(got[0] - want) <= by, `${what}: ${got} is not ${want}`);

async function takes() {
  const t = await open();
  // Four seconds: A3 sung 40 cents sharp with vibrato, then C#4 a little flat, which A minor does not have.
  await t.run(`
    const rate = 44100; const b = new AudioBuffer({ length: rate * 4, numberOfChannels: 1, sampleRate: rate }); const d = b.getChannelData(0); let phase = 0;
    for (let i = 0; i < d.length; i++) { const s = i / rate; const midi = s < 2 ? 57.4 + 0.3 * Math.sin(2 * Math.PI * 5.5 * s) : 60.8; phase += (440 * 2 ** ((midi - 69) / 12)) / rate; for (let k = 1; k < 9; k++) d[i] += (0.2 / k) * Math.sin(2 * Math.PI * k * phase); }
    const p = M.newProject('Test'); p.bpm = 60; const tr = M.newTrack('audio', p, { name: 'Vocals' }); tr.clips.push({ id: 'c', type: 'audio', name: 'Take', recorded: true, start: 0, audioId: 'sung', offset: 0, dur: 4, gain: 1, fadeIn: 0, fadeOut: 0 }); p.tracks.push(tr);
    await A.storeAudio('sung', b); await A.openProject(p); window.before = d.slice(); T.openPanel('source');`);
  near(await t.run('return sung(await mix(), 0.3, 1.8);'), 57.4, 0.1, 'as sung');
  await t.page.click('[data-autotune="hard"]');
  assert.ok(await t.page.isVisible('#autotune-key'));
  const steady = await t.run('return sung(await mix(), 0.3, 1.8);');
  near(steady, 57, 0.06, 'hard');
  assert.ok(steady[1] < 0.15, `hard takes the vibrato out: ${steady}`);
  near(await t.run('return sung(await mix(), 2.3, 3.8);'), 61, 0.06, 'without a key: the nearest of all twelve');
  await t.page.click('#autotune-key');
  await t.page.click('[data-root="9"]');
  await t.page.click('#modal .chip:has-text("Minor")');
  await t.page.keyboard.press('Escape');
  near(await t.run('return sung(await mix(), 2.3, 3.8);'), 60, 0.06, 'in A minor');
  await t.page.click('[data-autotune="soft"]');
  const natural = await t.run('return sung(await mix(), 0.3, 1.8);');
  near(natural, 57, 0.15, 'soft');
  assert.ok(natural[1] > 0.25, `soft keeps the vibrato: ${natural}`);
  // The recording is as it was, and undo, off and a reload all do what they say.
  assert.equal(await t.run('const c = app.project.tracks[0].clips[0]; return c.audioId === "sung" && buffers.get("sung").getChannelData(0).every((v, i) => v === window.before[i]);'), true);
  await t.run('A.undo();');
  near(await t.run('return sung(await mix(), 0.3, 1.8);'), 57, 0.06, 'undo goes back to hard');
  await t.run('await A.flushSave();');
  await t.page.reload();
  await t.page.waitForSelector('.clip');
  assert.equal(await t.run('return app.project.tracks[0].autotune.on;'), true);
  near(await t.run('return sung(await mix(), 0.3, 1.8);'), 57, 0.06, 'after a reload');
  // Playing live has the tuned voice too, and Tune has the fine settings.
  await t.run(`localStorage.setItem('tapeloft.playback', 'live'); T.openPanel('tune'); engine.sync();`);
  await t.until(`const { voiceFor } = await import('/js/tuned.js'); return voiceFor(app.project.tracks[0], app.project, buffers.get('sung')) !== buffers.get('sung');`);
  await t.page.locator('#autotune-amount').fill('0.5');
  assert.equal(await t.run('return app.project.tracks[0].autotune.amount;'), 0.5);
  near(await t.run('return sung(await mix(), 0.3, 1.8);'), 57.2, 0.08, 'half strength goes half way');
  assert.equal(await t.page.locator('.autotune .chip.on').count(), 0);
  await t.page.click('[data-autotune="off"]');
  near(await t.run('return sung(await mix(), 0.3, 1.8);'), 57.4, 0.1, 'off');
  // The clips of a cut and moved take are tuned as well.
  await t.page.click('[data-autotune="hard"]');
  await t.run('edit(() => { const c = app.project.tracks[0].clips[0]; const [a, b] = M.splitClip(c, 1, 60); b.start = 5; app.project.tracks[0].clips = [a, b]; });');
  near(await t.run('return sung(await mix(), 5.2, 5.8);'), 57, 0.06, 'a cut clip');
  await t.context.close();
  step('takes are tuned to the key, by how much you like, and the recording stays as it was');
}

async function singing() {
  const t = await open();
  await t.run(`const p = M.newProject('Test'); p.key = { root: 9, scale: 'minor' }; await A.openProject(p); T.openPanel(null);
    const connect = AudioNode.prototype.connect; window.heard = null;
    AudioNode.prototype.connect = function (to, ...rest) { if (this instanceof AudioWorkletNode && to instanceof AudioNode && this.context instanceof AudioContext && !(to.gain && to.gain.value === 0)) { window.heard = this.context.createAnalyser(); window.heard.fftSize = 8192; connect.call(this, window.heard); } return connect.call(this, to, ...rest); };`);
  const record = async () => {
    await t.page.click('.mic-button');
    await t.until('return !!app.recording;');
    await t.page.waitForTimeout(1500);
    const pitch = await t.run('if (!window.heard) return null; const b = new AudioBuffer({ length: 8192, numberOfChannels: 1, sampleRate: window.heard.context.sampleRate }); window.heard.getFloatTimeDomainData(b.getChannelData(0)); return sung(b, 0, 0.12);');
    await t.page.click('.mic-button');
    await t.until('return !app.recording && app.project.tracks.some((x) => x.clips.length);');
    return pitch;
  };
  await t.run(`(await import('/js/library.js')).makeSomething('audio');`);
  await t.page.click('[data-autotune="hard"]');
  assert.equal(await record(), null, 'not heard unless asked for');
  near(await t.run('const c = app.project.tracks[0].clips[0]; return sung(buffers.get(c.audioId), 0.3, 1);'), 57.4, 0.1, 'the take is kept as sung');
  await t.run('T.openPanel("source");');
  await t.page.check('#autotune-hear');
  near(await record(), 57, 0.08, 'heard in tune while singing');
  await t.run('T.openPanel("source");');
  near(await t.run('const c = app.project.tracks.at(-1).clips.at(-1); return sung(buffers.get(c.audioId), 0.3, 1);'), 57.4, 0.1, 'that take is as sung as well');
  await t.context.close();
  step('hears itself in tune while recording, and only when asked');
}

async function key() {
  const t = await open();
  // The demo song is in A minor. Take the key away and have it found, or chosen from the two likeliest.
  await t.run(`(await import('/js/library.js')).makeSomething('audio'); edit(() => { app.project.key = { root: -1, scale: 'major' }; });`);
  await t.page.click('[data-autotune="medium"]');
  await t.page.click('#autotune-find');
  await t.until(`return app.project.key.root >= 0 || document.querySelectorAll('#toast .pill').length === 2;`, 60000);
  if (await t.page.locator('#toast .pill').count()) await t.page.click('#toast .pill:has-text(/A min|C maj/)');
  // C major has the same notes, so for tuning it is as right.
  assert.match(await t.page.textContent('#autotune-key'), /A min|C maj/);
  await t.context.close();
  step('finds the key of the song');
}

async function waiting() {
  const t = await open();
  // Two minutes of voice, so that tuning takes a while.
  await t.run(`
    const rate = 44100; const b = new AudioBuffer({ length: rate * 120, numberOfChannels: 1, sampleRate: rate }); const d = b.getChannelData(0); let phase = 0;
    for (let i = 0; i < d.length; i++) { phase += 226 / rate; phase -= Math.floor(phase); d[i] = 0.4 * (phase - 0.5); }
    const p = M.newProject('Test'); p.bpm = 60; const tr = M.newTrack('audio', p, { name: 'Vocals' }); tr.clips.push({ id: 'c', type: 'audio', name: 'Take', recorded: true, start: 0, audioId: 'long', offset: 0, dur: 120, gain: 1, fadeIn: 0, fadeOut: 0 }); p.tracks.push(tr);
    await A.storeAudio('long', b); await A.openProject(p); T.openPanel('source');`);
  const watch = () => t.page.evaluate(() => { window.said = []; clearInterval(window.eye); window.eye = setInterval(() => { const el = document.querySelector('#toast'); const card = document.querySelector('.autotune .tuning')?.textContent; if (!el.hidden) window.said.push(el.textContent); if (card) window.said.push(`card ${card}`); }, 40); });
  const said = () => t.page.evaluate(() => window.said);
  const settled = () => t.until(`return engine.tuningProgress() === null && document.querySelector('#toast').hidden && !document.querySelector('.autotune .tuning').textContent;`, 40000);
  for (const mode of ['live', 'smooth']) {
    await t.run(`localStorage.setItem('tapeloft.playback', '${mode}');`);
    await t.page.click('[data-autotune="off"]');
    await t.page.click('.phone-transport [data-act="play"]');
    await t.until('return engine.playing;', 40000);
    await watch();
    await t.page.click(`[data-autotune="${mode === 'live' ? 'hard' : 'soft'}"]`);
    await t.until('return engine.tuningProgress() !== null;', 3000);
    await settled();
    const all = await said();
    assert.ok(all.some((s) => /^Tuning your voice… \d+%$/.test(s)), `${mode}, over the song: ${JSON.stringify([...new Set(all)])}`);
    assert.ok(all.some((s) => /^card Tuning… \d+%$/.test(s)), `${mode}, in the card`);
    assert.equal(await t.run('return engine.playing;'), true);
    await t.run('engine.pause();');
  }
  // What has been made once is there at once.
  await watch();
  await t.page.click('[data-autotune="hard"]');
  await t.page.waitForTimeout(500);
  assert.equal((await said()).length, 0);
  await t.context.close();
  step('says so while a long recording is being tuned');
}

const results = await Promise.allSettled([takes, singing, key, waiting].filter((f) => !process.env.ONLY || f.name === process.env.ONLY).map((f) => f()));
for (const r of results) if (r.status === 'rejected') console.error(r.reason);
if (errors.length) console.error(errors);
else step('no page errors');
await browser.close();
server.close();
process.exit(errors.length || results.some((r) => r.status === 'rejected') ? 1 : 0);
