// What reaches the speakers: a recorded voice can be heard, and silence is explained.
// Run: node tests/playback.mjs (needs Playwright with Chromium)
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
const browser = await browserType.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
const step = (name) => console.log(`ok ${name}`);
const errors = [];

async function open({ safari = false, micGain = 1 } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, permissions: ['microphone'] });
  await context.route(/^https:/, (r) => r.abort());
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(8000);
  await page.addInitScript(({ safari, micGain }) => {
    if (safari) Object.defineProperty(navigator, 'audioSession', { value: { type: 'auto' } });
    // Listen in on everything sent to the speakers, on every context.
    const connect = AudioNode.prototype.connect;
    window.taps = [];
    AudioNode.prototype.connect = function (to, ...rest) {
      if (to instanceof AudioDestinationNode && this.context instanceof AudioContext) {
        const tap = this.context.createAnalyser();
        tap.fftSize = 8192;
        connect.call(this, tap);
        window.taps.push(tap);
      }
      return connect.call(this, to, ...rest);
    };
    // A microphone as quiet as a phone's.
    const source = AudioContext.prototype.createMediaStreamSource;
    AudioContext.prototype.createMediaStreamSource = function (stream) {
      const gain = this.createGain();
      gain.gain.value = micGain;
      source.call(this, stream).connect(gain);
      return gain;
    };
  }, { safari, micGain });
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.waitForSelector('.clip');
  const run = (body) => page.evaluate(`(async () => { const A = await import('/js/app.js'); const { app, engine, buffers, edit } = A; const M = await import('/js/model.js'); const T = await import('/js/timeline.js'); ${body} })()`);
  const until = async (body, ms = 10000) => {
    for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(50)) if (await run(body)) return;
    throw new Error(`Timed out: ${body}`);
  };
  // The loudest moment (RMS) over a second and a half.
  const loudness = async () => {
    let top = 0;
    for (let i = 0; i < 10; i++) {
      await page.waitForTimeout(150);
      top = Math.max(top, await page.evaluate(() => Math.max(0, ...window.taps.map((tap) => {
        const d = new Float32Array(tap.fftSize);
        tap.getFloatTimeDomainData(d);
        return tap.context.state === 'running' ? Math.sqrt(d.reduce((s, v) => s + v * v, 0) / d.length) : 0;
      }))));
    }
    return top;
  };
  const play = async () => { await page.click('.phone-transport [data-act="play"]'); await until('return engine.playing;'); };
  const pause = () => run('engine.pause();');
  const empty = async () => { await run(`await A.openProject(M.newProject('Test')); T.openPanel(null);`); };
  const record = async (ms = 2500) => {
    await until('return !!app.recording;', 30000); // the song is made first
    await page.waitForTimeout(ms);
    await page.click('.big-record');
    await until('return !app.recording && app.project.tracks.some((t) => t.clips.length);');
  };
  const says = (text, timeout = 8000) => page.waitForFunction((t) => !document.querySelector('#toast').hidden && document.querySelector('#toast').textContent.includes(t), text, { timeout });
  return { page, context, run, until, loudness, play, pause, empty, record, says };
}

async function quietVoice() {
  const t = await open({ micGain: 0.02 });
  await t.empty();
  await t.page.click('.big-record');
  await t.until('return !!app.recording;');
  await t.page.waitForTimeout(1200);
  const seen = await t.page.evaluate(() => new Promise((done) => { let top = 0; const end = Date.now() + 1200; const look = () => { top = Math.max(top, document.querySelector('#mic-level i').getBoundingClientRect().width); Date.now() < end ? requestAnimationFrame(look) : done(top); }; look(); }));
  assert.ok(seen > 2, `mic level bar ${seen}`);
  await t.record(100);
  await t.page.click('[data-act="hear"]');
  await t.until('return engine.playing;');
  const loud = await t.loudness();
  assert.ok(loud > 0.03, `quiet voice plays at ${loud}`);
  await t.pause();
  await t.page.click('[data-act="again"]');
  await t.record(1200);
  assert.equal(await t.run('return app.project.tracks.length + ":" + app.project.tracks[0].clips.length;'), '1:1');
  await t.context.close();
  step(`a quiet voice is heard (${loud.toFixed(3)}), and can be recorded again`);
}

async function deadMic() {
  const t = await open({ micGain: 0 });
  await t.empty();
  await t.page.click('.big-record');
  await t.says('not picking anything up');
  await t.record(100);
  await t.says('is silent');
  await t.context.close();
  step('a muted microphone is reported');
}

async function ending() {
  const t = await open();
  await t.empty();
  await t.page.click('[data-make="audio"]');
  await t.page.click('.mic-button');
  await t.record(1200);
  await t.run('T.openPanel(null); engine.seek(0);');
  await t.play();
  await t.until('return !engine.playing;', 12000);
  assert.equal(await t.run('return engine.position;'), 0);
  await t.play();
  assert.ok(await t.loudness() > 0.03, 'second play is heard');
  await t.pause();
  await t.run('engine.seek(200);');
  await t.play();
  await t.says('nothing after the playhead');
  await t.page.waitForTimeout(1500);
  assert.equal(await t.run('return engine.playing && engine.now() > 200;'), true);
  await t.pause();
  await t.run(`edit(() => { app.project.tracks.push(M.newTrack('drum', app.project, { solo: true })); }); engine.seek(0);`);
  await t.play();
  await t.says('solo');
  await t.context.close();
  step('a song returns to its start, and silence is explained');
}

async function safari() {
  const t = await open({ safari: true });
  await t.run('T.openPanel(null);');
  await t.page.click('[data-make="audio"]');
  await t.page.click('.mic-button');
  await t.record(1500);
  const before = await t.run('window.old = engine.ctx; return engine.stale;');
  assert.equal(before, true);
  await t.page.click('[data-act="hear"]');
  await t.until('return engine.playing;', 20000);
  assert.equal(await t.run('return engine.ctx !== window.old && window.old.state;'), 'closed');
  assert.ok(await t.loudness() > 0.03);
  await t.pause();
  // Record once more on the new context, then a sound the browser holds back.
  await t.page.click('[data-act="again"]');
  await t.record(1200);
  await t.play();
  await t.pause();
  await t.run('await engine.ctx.suspend(); engine.ctx.resume = async () => {};');
  await t.play();
  await t.says('Press play again');
  await t.play();
  assert.ok(await t.loudness() > 0.03, 'heard after a restart');
  await t.context.close();
  step('sound starts afresh after the microphone, and after the browser stops it');
}

// Headphones or a busy computer can take seconds to start. That is no reason to stop.
async function slowStart() {
  const t = await open();
  await t.page.evaluate(() => {
    const { suspend, resume } = AudioContext.prototype;
    const Real = window.AudioContext;
    window.AudioContext = class extends Real { constructor(o) { super(o); suspend.call(this); window.letGo = () => resume.call(this); } resume() { return Promise.resolve(); } };
  });
  await t.page.locator('[data-act="play"]:visible').first().click();
  await t.says('Waiting for the browser', 30000); // the song is made first
  assert.equal(await t.run('return engine.playing && engine.ctx.currentTime < 0.1;'), true);
  await t.run('letGo();');
  await t.until('return engine.now() > 0.5;', 15000);
  assert.ok(await t.loudness() > 0.03, 'heard once the browser is ready');
  await t.context.close();
  step('a slow start is waited for');
}

const results = await Promise.allSettled([quietVoice(), deadMic(), ending(), safari(), slowStart()]);
await browser.close();
server.close();
for (const r of results) if (r.status === 'rejected') { console.error(r.reason); process.exitCode = 1; }
assert.deepEqual(errors, []);
step('no page errors');
