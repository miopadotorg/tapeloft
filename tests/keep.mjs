// Keeping songs safe and in time: offline use, updates, backups, the folder, earlier versions, the bin and
// voice timing. Run: node tests/keep.mjs (needs Playwright; see README for other browsers)
// One part only: node tests/keep.mjs songs, timing or offline.
// REAL_SOUND=1 measures the timing through the computer's own output and microphone instead of a made-up room.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { browserType, name as browserName } from './browser.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
execFileSync(process.execPath, [path.join(root, 'tools/build-offline.mjs'), '--check'], { stdio: 'inherit' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.png': 'image/png', '.woff2': 'font/woff2' };
const changed = new Map(); // path -> text, to pretend that a new version was put online
let up = true;
const server = http.createServer((req, res) => {
  if (!up) return req.socket.destroy();
  const name = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/$/, '/index.html');
  const file = path.join(root, name);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control': 'max-age=600' });
  res.end(changed.get(name) ?? fs.readFileSync(file));
}).listen(0);
const url = `http://localhost:${server.address().port}/`;
const real = !!process.env.REAL_SOUND;
const browser = await browserType.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', ...(real ? [] : ['--use-fake-device-for-media-stream'])] });
const step = (name) => console.log(`ok ${name}`);
const errors = [];
const part = (name) => !process.argv[2] || process.argv[2] === name;

async function open({ offline = false, room = null, init = null, settings = {} } = {}) {
  const context = await browser.newContext({ viewport: { width: 1300, height: 850 }, permissions: ['microphone'], acceptDownloads: true, ...settings });
  if (!offline) await context.route(/^https:/, (r) => r.abort());
  if (offline) await context.addInitScript(() => { try { localStorage.setItem('tapeloft.offline', '1'); } catch { /* not the app yet */ } });
  if (room) await context.addInitScript(pretendRoom, room);
  if (init) await context.addInitScript(init);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(20000);
  await page.goto(url);
  await page.waitForSelector('.clip');
  const run = (body, arg) => page.evaluate(`(async (arg) => { const A = await import('/js/app.js'); const { app, engine, buffers, edit } = A; const M = await import('/js/model.js'); const S = await import('/js/storage.js'); const H = await import('/js/history.js'); const B = await import('/js/backup.js'); ${body} })(${JSON.stringify(arg)})`);
  const until = async (what, body, ms = 20000) => {
    for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(60)) if (await run(body)) return;
    throw new Error(`Timed out waiting for ${what}`);
  };
  return { context, page, run, until };
}

// A room: whatever goes to the speakers comes back into the microphone, later and softer, with some noise.
function pretendRoom({ delay, level = 0.2, noise = 0.002, deaf = false }) {
  const connect = AudioNode.prototype.connect;
  const rooms = new Map();
  const roomOf = (ctx) => {
    if (!rooms.has(ctx)) {
      const way = new DelayNode(ctx, { maxDelayTime: 2, delayTime: delay });
      const gain = new GainNode(ctx, { gain: deaf ? 0 : level });
      const out = ctx.createMediaStreamDestination();
      const hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      hiss.getChannelData(0).forEach((_, i, d) => { d[i] = (Math.random() * 2 - 1) * noise; });
      const source = new AudioBufferSourceNode(ctx, { buffer: hiss, loop: true });
      connect.call(source, out);
      source.start();
      connect.call(way, gain);
      connect.call(gain, out);
      rooms.set(ctx, { way, out });
    }
    return rooms.get(ctx);
  };
  let latest = null;
  AudioNode.prototype.connect = function (to, ...rest) {
    if (to instanceof AudioDestinationNode && this.context instanceof AudioContext) { latest = this.context; connect.call(this, roomOf(latest).way); }
    return connect.call(this, to, ...rest);
  };
  MediaDevices.prototype.getUserMedia = async () => roomOf(latest).out.stream.clone();
}

const song = (name) => `
  await A.openProject(M.newProject(${JSON.stringify(name)}));
  const rate = 48000;
  const sound = new AudioBuffer({ length: rate, numberOfChannels: 2, sampleRate: rate });
  for (const ch of [0, 1]) sound.getChannelData(ch).forEach((_, i, d) => { d[i] = Math.sin(i * (ch ? 0.05 : 0.031)) * 0.8; });
  await A.storeAudio(${JSON.stringify(`rec-${name}`)}, sound);
  edit(() => {
    const t = M.newTrack('audio', app.project, { name: 'Vocals' });
    t.clips.push({ id: M.uid(), type: 'audio', name: 'Take', start: 0, audioId: ${JSON.stringify(`rec-${name}`)}, offset: 0, dur: 1, gain: 1, fadeIn: 0, fadeOut: 0 });
    app.project.tracks.push(t);
  }, { audio: true });
  await A.flushSave();`;

if (part('songs')) {
// ---- Earlier versions ----
{
  const { context, page, run, until } = await open();
  await run(song('Alpha'));
  const first = await run(`await H.keepVersion(app.project, { label: 'With voice' }); return app.project.id;`);
  await run(`edit(() => { app.project.bpm = 77; app.project.tracks.length = 0; }); await A.flushSave();`);
  await page.click('#songs');
  await page.click('#song-history');
  await page.waitForSelector('[data-version]');
  await page.locator('[data-version]', { hasText: 'With voice' }).locator('button:has-text("Go back")').click();
  await until('the old version', `return app.project.tracks.length === 1 && app.project.bpm !== 77 && app.project.id === '${first}' && buffers.has('rec-Alpha');`);
  await run('A.undo();');
  assert.deepEqual(await run('return [app.project.bpm, app.project.tracks.length];'), [77, 0], 'undo takes going back, back');
  assert.ok((await run(`return (await H.versionsOf(app.project.id)).map((v) => v.data.bpm);`)).includes(77), 'the newest state was kept first');
  await page.click('#songs');
  await page.click('#song-history');
  await page.fill('#version-name', 'Second idea');
  await page.click('#version-keep');
  await page.locator('[data-version]', { hasText: 'Second idea' }).locator('button:has-text("Open as a copy")').click();
  await until('the copy', `return app.project.id !== '${first}' && /Second idea/.test(app.project.name);`);
  // Kept by itself: once on opening, then not again within ten minutes, and not when nothing changed.
  // The copy's own save comes first, or it would count as switching songs in between.
  await run('await A.flushSave(); await new Promise((r) => setTimeout(r, 300));');
  const auto = await run(`
    const out = [];
    const p = M.newProject('Timed');
    const t0 = 1.8e12;
    const count = async () => { await new Promise((r) => setTimeout(r, 150)); return (await H.versionsOf(p.id)).length; };
    H.afterSave(p, t0); out.push(await count());
    p.bpm = 90; H.afterSave(p, t0 + 60e3); out.push(await count());
    H.afterSave(p, t0 + 11 * 60e3); out.push(await count());
    p.loop.on = !p.loop.on; H.afterSave(p, t0 + 30 * 60e3); out.push(await count());
    return out;`);
  assert.deepEqual(auto, [1, 1, 2, 2]);
  const thin = await run(`
    const day = 86400e3, now = 20000 * day, v = [];
    for (let i = 0; i < 2000; i++) v.push({ id: 'v' + i, at: now - i * 0.1 * day });
    v.push({ id: 'named', label: 'x', at: now - 900 * day });
    const gone = new Set(H.surplus(v, now));
    const left = v.filter((x) => !gone.has(x.id));
    return { count: left.length, recent: left.filter((x) => now - x.at < day).length, named: !gone.has('named'), newest: !gone.has('v0') };`);
  assert.ok(thin.recent === 10 && thin.named && thin.newest && thin.count > 40 && thin.count <= 61, JSON.stringify(thin));
  await context.close();
  step('earlier versions: kept by themselves, named, gone back to, undone and opened as a copy');
}

// ---- The bin, backups, and opening them elsewhere ----
let backup;
{
  const { context, page, run, until } = await open();
  await run(song('Beta'));
  const beta = await run('return app.project.id;');
  await run(song('Gamma'));
  // A recording louder than full scale keeps its peaks.
  await run(`const loud = new AudioBuffer({ length: 4800, numberOfChannels: 1, sampleRate: 44100 }); loud.getChannelData(0).fill(1.5); await A.storeAudio('loud', loud);
    edit(() => { app.project.tracks[0].clips.push({ id: M.uid(), type: 'audio', name: 'Loud', start: 4, audioId: 'loud', offset: 0, dur: 0.1, gain: 1, fadeIn: 0, fadeOut: 0 }); }); await A.flushSave();
    localStorage.setItem('tapeloft.presets', JSON.stringify({ Mine: [] }));`);
  await page.click('#songs');
  const row = page.locator('.song', { hasText: 'Beta' });
  await row.locator('button:has-text("Delete")').click();
  await until('the bin', `return !!(await S.get('projects', '${beta}')).deleted;`);
  assert.ok(await run(`return !!await S.get('audio', 'rec-Beta');`), 'its recording stays');
  await page.click('#bin');
  await page.click('#modal .song button:has-text("Put back")');
  await until('the song to be back', `return !(await S.get('projects', '${beta}')).deleted;`);
  await page.click('#modal button:has-text("Back to Songs")');
  await page.click('#backup');
  await page.waitForFunction(() => /2 songs have no backup yet/.test(document.querySelector('#backup-state')?.textContent));
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#backup-all')]);
  assert.match(download.suggestedFilename(), /^Tapeloft backup \d{4}-\d\d-\d\d\.zip$/);
  backup = fs.readFileSync(await download.path());
  await page.waitForFunction(() => /Everything is backed up/.test(document.querySelector('#backup-state')?.textContent));
  await run(`edit(() => { app.project.bpm = 91; }); await A.flushSave();`);
  assert.equal((await run('return B.backupState();')).loose, 1, 'a change counts as not backed up');
  // Deleting for good frees the recording, also when only an earlier version used it.
  await run(`const p = (await S.get('projects', '${beta}')).data; await A.binSong('${beta}'); await S.put('projects', { ...(await S.get('projects', '${beta}')), deleted: Date.now() - 31 * 86400e3 }); await A.emptyBin();`);
  assert.deepEqual(await run(`return [!!await S.get('projects', '${beta}'), !!await S.get('audio', 'rec-Beta'), (await H.versionsOf('${beta}')).length, !!await S.get('audio', 'rec-Gamma')];`), [false, false, 0, true]);
  await context.close();
  step('the bin keeps a deleted song for 30 days; a backup holds everything');

  // The file opens with other programs too.
  const names = execFileSync('python3', ['-I', '-c', 'import sys,io,zipfile;z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read()));assert z.testzip() is None;print("\\n".join(z.namelist()))'], { input: backup }).toString();
  assert.match(names, /recordings\/rec-Beta\.wav/);
}
{
  const { context, page, run } = await open();
  const give = async (data, name = 'Tapeloft backup.zip') => { await page.setInputFiles('#backup-file', { name, mimeType: 'application/zip', buffer: data }); };
  const says = (pattern) => page.waitForFunction((p) => new RegExp(p).test(document.querySelector('#backup-status')?.textContent), pattern);
  await page.click('#songs');
  await page.click('#backup');
  await give(backup);
  await says('songs added');
  const back = await run(`
    const [beta, loud] = [await S.get('audio', 'rec-Beta'), await S.get('audio', 'loud')];
    let worst = 0;
    beta.channels.forEach((d, ch) => d.forEach((v, i) => { worst = Math.max(worst, Math.abs(v - Math.fround(Math.sin(i * (ch ? 0.05 : 0.031)) * 0.8))); }));
    return { names: (await S.all('projects')).map((r) => r.name).sort(), rate: beta.sampleRate, length: beta.channels[0].length, worst, loud: loud.channels[0][10], presets: Object.keys(JSON.parse(localStorage.getItem('tapeloft.presets'))) };`);
  assert.deepEqual(back.names.filter((n) => !/demo/.test(n)), ['Beta', 'Gamma']);
  assert.ok(back.rate === 48000 && back.length === 48000 && back.worst < 2e-5 && back.loud === 1.5, JSON.stringify(back));
  assert.deepEqual(back.presets, ['Mine']);
  await give(backup);
  await says('already here');
  await run(`const rec = (await S.all('projects')).find((r) => r.name === 'Beta'); rec.data.bpm = 66; await S.put('projects', rec);`);
  await give(backup);
  await says('as a copy');
  assert.deepEqual(await run(`return (await S.all('projects')).filter((r) => /^Beta/.test(r.name)).map((r) => r.data.bpm === 66).sort();`), [false, true], 'yours stays as it is');
  await give(backup.subarray(0, 3000));
  await says('damaged');
  await give(Buffer.from('hello'));
  await says('damaged');
  const zipped = execFileSync('python3', ['-I', '-c', 'import sys,io,zipfile;a=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read()));o=io.BytesIO();b=zipfile.ZipFile(o,"w",zipfile.ZIP_DEFLATED);[b.writestr(n,a.read(n)) for n in a.namelist()];b.close();sys.stdout.buffer.write(o.getvalue())'], { input: backup, maxBuffer: 1e9 });
  await give(zipped);
  await says('already here|as a copy');
  await page.click('.modal-head .btn');
  await context.close();
  step('a backup opens in another browser, packs again elsewhere, never replaces a song, and a damaged one says so');
}

// ---- A folder that is kept up to date (the private file system stands in for a real folder) ----
if (browserName === 'chromium') {
  const { context, page, run, until } = await open({ init: () => { window.showDirectoryPicker = () => navigator.storage.getDirectory(); } });
  await run(song('Delta'));
  await page.click('#songs');
  await page.click('#backup');
  await page.click('#folder-choose');
  const files = () => run('const out = []; for await (const [name] of (await navigator.storage.getDirectory()).entries()) out.push(name); return out;');
  await until('the folder', `return B.folder.at > 0;`);
  assert.equal((await files()).length, 1);
  assert.match((await files())[0], /^Delta \(.*\)\.tapeloft\.zip$/);
  await run(`edit(() => { app.project.name = 'Delta two'; }); await A.flushSave(); await B.writeFolder(true);`);
  assert.deepEqual((await files()).map((n) => n.split(' (')[0]), ['Delta two'], 'a renamed song has one file');
  assert.equal((await run('return B.backupState();')).loose, 0);
  await page.reload();
  await page.waitForSelector('.clip');
  await until('the folder to be known again', `return B.folder.state === 'on';`);
  const whole = await run(`const dir = await navigator.storage.getDirectory(); for await (const [, f] of dir.entries()) { const r = await B.restore(await f.getFile()); return B.inWords(r); }`);
  assert.match(whole, /already here/);
  await context.close();
  step('a chosen folder gets each song that changed, also after a reload');
} else {
  const { context, page } = await open();
  await page.click('#songs');
  await page.click('#backup');
  await page.waitForFunction(() => /cannot write backups by itself/.test(document.querySelector('#auto-backup')?.textContent));
  await context.close();
  step('without folders, the screen says so');
}

// The reminder comes after two days with something worth keeping, once a week.
{
  const { context, page, run } = await open();
  await run(song('Epsilon'));
  assert.ok(await page.evaluate(() => document.querySelector('#toast').hidden));
  await run(`localStorage.setItem('tapeloft.since', Date.now() - 3 * 86400e3);`);
  await page.reload();
  await page.waitForSelector('#toast button:has-text("Back up")');
  await page.click('#toast button:has-text("Back up")');
  await page.waitForSelector('#backup-all');
  await page.reload();
  await page.waitForSelector('.clip');
  await page.waitForTimeout(1200);
  assert.ok(!/Make a copy/.test(await page.textContent('#toast')));
  await context.close();
  step('a reminder to back up, once a week');
}

}

if (part('timing')) {
// ---- Voice timing ----
for (const delay of real ? [0] : [0.06, 0.34]) {
  const { context, page, run, until } = await open({ room: real ? null : { delay } });
  await page.click('#sig');
  await page.click('#voice-timing');
  await page.click('#timing-start');
  await page.waitForFunction(() => /^Done/.test(document.querySelector('#timing-status')?.textContent), null, { timeout: 30000 })
    .catch(async () => { throw new Error(`Voice timing said: ${await page.textContent('#timing-status')}`); });
  const offset = await run(`return (await import('/js/offset.js')).recordOffset();`);
  await page.click('.modal-head .btn');
  // The proof: a song of chirps is recorded through the same room. Then the song and the take are each
  // played the way they are heard, and should be at the same place.
  await run(`
    const O = await import('/js/offset.js');
    await A.openProject(M.newProject('Timing'));
    const beat = new AudioBuffer({ length: 44100 * 6, numberOfChannels: 1, sampleRate: 44100 });
    beat.copyToChannel(O.testSound(44100, 0.5), 0);
    await A.storeAudio('beat', beat);
    edit(() => {
      const t = M.newTrack('audio', app.project, { name: 'Beat' });
      t.clips.push({ id: M.uid(), type: 'audio', name: 'Beat', start: 0, audioId: 'beat', offset: 0, dur: 6, gain: 1, fadeIn: 0, fadeOut: 0 });
      app.project.countIn = false;
      app.project.tracks.push(t);
    }, { audio: true });
    app.trackId = null; A.refresh();`);
  await page.click('#make-bar [data-make="audio"]');
  await until('a voice track', `return app.project.tracks.length === 2;`);
  if (!await run('return !!app.recording;')) await page.click('#record');
  await until('recording', 'return !!app.recording;');
  await page.waitForTimeout(5900);
  await page.click('#record');
  await until('the take', `return app.project.tracks.length === 2 && app.project.tracks.every((t) => t.clips.length);`);
  const late = await run(`
    const { renderMix } = await import('/js/engine.js');
    const { findDelay, LISTEN } = await import('/js/offset.js');
    const at = [];
    for (const n of [0, 1]) {
      const only = structuredClone(app.project);
      only.tracks = [only.tracks[n]];
      only.tracks[0].rack = []; // a compressor there would add its own 6 ms
      const mix = await renderMix(only, buffers);
      const r = findDelay(mix.getChannelData(0).slice(0, Math.round(LISTEN * mix.sampleRate)), mix.sampleRate);
      if (r.problem) throw new Error(r.problem);
      at.push(r.ms);
    }
    return at[1] - at[0];`);
  // Playwright's WebKit buffers its pretend microphone differently each time it is opened, by some 20 ms.
  assert.ok(Math.abs(late) <= (real ? 10 : browserName === 'webkit' ? 25 : 3), `with ${delay * 1000} ms in the room and a fix of ${offset} ms, the take is ${late} ms off`);
  // By hand later on counts for the same devices, also after a reload.
  await run(`(await import('/js/offset.js')).setOffset(33);`);
  await page.reload();
  await page.waitForSelector('.clip');
  assert.equal(await run(`const O = await import('/js/offset.js'); await O.useDevices('another mic'); const other = O.recordOffset(); O.setOffset(50); return other;`), 33);
  await context.close();
  step(real ? `voice timing with real devices: a fix of ${offset} ms, and a take lands ${late} ms from the beat` : `voice timing: ${delay * 1000} ms in the room gives a fix of ${offset} ms, and a take lands ${late} ms from the beat`);
}
{
  const { context, page, run } = await open({ room: { delay: 0.1, deaf: true, noise: 0.05 } });
  await page.click('#sig');
  await page.click('#voice-timing');
  await page.click('#timing-start');
  await page.waitForFunction(() => /did not hear/.test(document.querySelector('#timing-status')?.textContent), null, { timeout: 30000 });
  assert.equal(await run(`return (await import('/js/offset.js')).recordOffset();`), 0);
  // The measuring itself, over many rooms: with echoes, hum and noise it is right or says it cannot tell.
  const rooms = await run(`
    const O = await import('/js/offset.js');
    const out = { right: 0, unsure: 0, wrong: 0 };
    for (let n = 0; n < 60; n++) {
      const rate = [44100, 48000, 96000][n % 3];
      const late = -0.08 + Math.random() * 0.56;
      const sound = O.testSound(rate);
      const data = new Float32Array(Math.round(O.LISTEN * rate));
      const noise = [0, 0.0005, 0.005, 0.02, 0.06][n % 5];
      const echo = Math.random() * 0.7;
      const gap = Math.round((0.004 + Math.random() * 0.03) * rate);
      const from = Math.round(late * rate);
      for (let i = 0; i < data.length; i++) data[i] = 0.08 * ((sound[i - from] || 0) + echo * (sound[i - from - gap] || 0)) + (Math.random() - 0.5) * noise + 0.03 * Math.sin(i / rate * 314);
      const r = O.findDelay(data, rate);
      if (r.problem) out.unsure++; else if (Math.abs(r.ms - late * 1000) <= 1) out.right++; else out.wrong++;
    }
    for (let n = 0; n < 20; n++) { const r = O.findDelay(Float32Array.from({ length: 48000 * 5 }, () => Math.random() - 0.5), 48000); if (!r.problem) out.wrong++; }
    return out;`);
  assert.ok(rooms.wrong === 0 && rooms.right >= 50, JSON.stringify(rooms));
  await context.close();
  step(`voice timing says so when it hears nothing; in 60 made-up rooms ${rooms.right} right, ${rooms.unsure} unsure, none wrong`);
}

}

// ---- Offline, and moving to a new version ----
if (part('offline')) {
  const { context, page, run, until } = await open({ offline: true });
  const status = () => page.evaluate(() => new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = (e) => resolve(e.data);
    navigator.serviceWorker.controller.postMessage('status', [port2]);
  }));
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 40000 });
  await until('the song’s instruments to be kept', `const c = await caches.open('tapeloft-files'); return (await c.keys()).some((r) => r.url.includes('/samples/electric_piano_1.js'));`);
  assert.equal((await status()).groups.app.missing.length, 0);
  await page.click('#sig');
  await page.click('#set-offline');
  await page.waitForFunction(() => /^Ready/.test(document.querySelector('#offline-state')?.textContent));
  await run(song('Zeta'));
  up = false;
  await page.goto(`${url}?join=`);
  await page.waitForSelector('.clip');
  assert.equal(await run('return app.project.name;'), 'Zeta');
  // Making a song, and every screen that loads later, with the server gone.
  const made = await run(`
    await A.openProject(A.demoProject());
    const { renderMix } = await import('/js/engine.js');
    const { encodeMp3 } = await import('/js/files.js');
    const S2 = await import('/js/sampled.js');
    await S2.loadSounds(app.project);
    const mp3 = await encodeMp3(await renderMix(app.project, buffers));
    for (const f of ['splitter', 'ideas', 'publish', 'trainer', 'community', 'pitch-editor', 'timing', 'about', 'video', 'keep']) await import('/js/' + f + '.js');
    return { piano: !!S2.bankOf('electric_piano_1'), mp3: mp3.size };`);
  assert.ok(made.piano && made.mp3 > 200000, JSON.stringify(made));
  // Parts that come from elsewhere in a fixed version stay once they were used.
  if (browserName === 'chromium') {
    const cdn = 'https://cdn.jsdelivr.net/npm/some-lib@1.2.3/index.js';
    let asked = 0;
    await context.route('https://cdn.jsdelivr.net/**', (r) => (asked++ ? r.abort() : r.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: 'export default 7;' })));
    const get = () => page.evaluate(async (u) => (await fetch(u)).text(), cdn);
    await get();
    await page.waitForTimeout(200);
    assert.equal(await get(), 'export default 7;');
    assert.equal(asked, 1);
  }
  up = true;
  await page.click('#sig');
  await page.click('#set-offline');
  await page.click('[data-keep="sounds"]');
  await page.waitForFunction(() => document.querySelector('[data-keep="sounds"]')?.textContent === 'On this device', null, { timeout: 60000 });
  await page.click('[data-keep="tools"]');
  await page.waitForFunction(() => document.querySelector('[data-keep="tools"]')?.textContent === 'On this device', null, { timeout: 60000 });
  up = false;
  assert.equal(await page.evaluate(async () => (await (await fetch('js/ai/fast/vocals.bin')).arrayBuffer()).byteLength), 9839232);
  assert.equal(await run(`const S2 = await import('/js/sampled.js'); app.project.tracks.length = 0; app.project.tracks.push(M.newTrack('synth', app.project, { sound: 'vs-mbira' })); await S2.loadSounds(app.project); return !!S2.bankOf('mbira');`), true);
  await page.click('.modal-head .btn');
  step('offline: opens, plays, exports MP3 and loads every screen with the server gone');

  // A new version goes online. Half of it at first: then the old one must go on working as it was.
  up = true;
  const list = fs.readFileSync(path.join(root, 'sw-files.js'), 'utf8');
  const { createHash } = await import('node:crypto');
  const next = fs.readFileSync(path.join(root, 'js/version.js'), 'utf8').replace(/VERSION = '[^']+'/, "VERSION = '9.9'");
  const old = list.match(/"js\/version\.js": \["(\w+)"/)[1];
  changed.set('/sw-files.js', list.replace(old, createHash('sha256').update(next).digest('hex').slice(0, 16)));
  await page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update().catch(() => {}); });
  await page.waitForTimeout(1500);
  const version = () => page.evaluate("import('/js/version.js').then((v) => v.VERSION)");
  await page.reload();
  await page.waitForSelector('.clip');
  assert.notEqual(await version(), '9.9');
  changed.set('/js/version.js', next);
  await page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update().catch(() => {}); });
  await page.waitForSelector('#toast button:has-text("Use it now")', { timeout: 20000 });
  assert.notEqual(await version(), '9.9', 'nothing changes until you say so');
  await Promise.all([page.waitForEvent('load'), page.click('#toast button:has-text("Use it now")')]);
  await page.waitForSelector('.clip');
  assert.equal(await version(), '9.9');
  const keys = await page.evaluate(async () => (await (await caches.open('tapeloft-files')).keys()).filter((r) => r.url.includes('/js/version.js')).length);
  assert.equal(keys, 1, 'the old file is cleared');
  assert.equal((await status()).groups.sounds.missing.length, 0, 'unchanged files are not fetched again');
  await context.close();
  step('a new version waits until it is complete and you say so');
}

assert.deepEqual(errors, []);
await browser.close();
server.close();
console.log('All passed');
process.exit(0);
