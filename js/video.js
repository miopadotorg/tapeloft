// Videos for a song: the cover art, or your own footage from a file or the camera, with the song under it.
import { app, engine, buffers } from './app.js';
import { renderMix } from './engine.js';
import { saveFile, isHosted } from './files.js';
import { details, coverCanvas } from './publish.js';
import { screen } from './screens.js';
import { h } from './dom.js';

const SHAPES = {
  square: { name: 'Square', width: 720, height: 720 },
  tall: { name: 'Tall (9:16)', width: 720, height: 1280 },
  wide: { name: 'Wide (16:9)', width: 1280, height: 720 }
};
const PICTURES = { cover: { name: 'Cover art' }, clip: { name: 'My video' } };
// Level 3.1 (1F) is the smallest one of H.264 that takes 1280 by 720.
const TYPES = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];

const choice = { picture: 'cover', shape: 'square', title: true, wave: true, own: 1 };
// The footage, kept while the app is open: { blob, name, skip (seconds before the song starts), take }.
let footage = null;

const recorderType = () => window.MediaRecorder && TYPES.find((t) => MediaRecorder.isTypeSupported(t));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Fill a box with a picture or a video frame, cropping what does not fit.
function fill(g, source, width, height) {
  const w = source.videoWidth || source.width;
  const tall = source.videoHeight || source.height;
  if (!w || !tall) return;
  const scale = Math.max(width / w, height / tall);
  g.drawImage(source, (width - w * scale) / 2, (height - tall * scale) / 2, w * scale, tall * scale);
}

function peaksOf(mix, bars) {
  const data = mix.getChannelData(0);
  const step = Math.floor(data.length / bars);
  return Array.from({ length: bars }, (_, i) => {
    let peak = 0;
    for (let j = i * step; j < (i + 1) * step; j += 16) peak = Math.max(peak, Math.abs(data[j]));
    return peak;
  });
}

function loudest(buffer) {
  let peak = 0;
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) for (const v of buffer.getChannelData(ch)) peak = Math.max(peak, Math.abs(v));
  return peak;
}

// One frame: the picture, then the title and waveform over its lower edge.
function paint(g, { width, height }, picture, cover, peaks, done) {
  g.fillStyle = '#000';
  g.fillRect(0, 0, width, height);
  if (picture) fill(g, picture, width, height);
  else {
    // The cover in full, over a dim copy of itself where the shape is not square.
    fill(g, cover, width, height);
    g.fillStyle = 'rgb(0 0 0 / .6)';
    g.fillRect(0, 0, width, height);
    const side = Math.min(width, height);
    g.drawImage(cover, (width - side) / 2, (height - side) / 2, side, side);
  }
  const band = (choice.title ? 90 : 0) + (choice.wave ? 110 : 0);
  if (!band) return;
  const shade = g.createLinearGradient(0, height - band - 60, 0, height);
  shade.addColorStop(0, 'rgb(0 0 0 / 0)');
  shade.addColorStop(0.45, 'rgb(0 0 0 / .6)');
  shade.addColorStop(1, 'rgb(0 0 0 / .75)');
  g.fillStyle = shade;
  g.fillRect(0, height - band - 60, width, band + 60);
  if (choice.title) {
    const artist = details().artist;
    const base = height - (choice.wave ? 120 : 30);
    g.fillStyle = '#fff';
    g.font = '700 34px Lexend, system-ui, sans-serif';
    g.fillText(app.project.name, 28, base - (artist ? 30 : 8), width - 56);
    if (artist) {
      g.font = '500 22px Lexend, system-ui, sans-serif';
      g.fillText(artist, 28, base, width - 56);
    }
  }
  if (choice.wave && peaks) {
    const gap = (width - 56) / peaks.length;
    peaks.forEach((peak, i) => {
      g.fillStyle = i / peaks.length < done ? '#fff' : 'rgb(255 255 255 / .35)';
      const tall = 6 + Math.min(1, peak) * 70;
      g.fillRect(28 + i * gap, height - 58 - tall / 2, Math.max(2, gap - 3), tall);
    });
  }
}

async function openVideo(blob) {
  const video = h('video', { playsinline: true, preload: 'auto' });
  video.muted = true;
  video.src = URL.createObjectURL(blob);
  await new Promise((resolve, reject) => {
    video.onloadeddata = resolve;
    video.onerror = () => reject(new Error('This browser cannot read that video. Try an MP4 or WebM file.'));
  });
  return video;
}
const closeVideo = (video) => { if (!video) return; video.pause(); URL.revokeObjectURL(video.src); video.removeAttribute('src'); };

// Some browsers finish a recording with only the sound in it, or nothing at all.
async function hasPicture(blob) {
  if (!blob.size) return false;
  const video = h('video', { playsinline: true, preload: 'auto' });
  video.muted = true;
  const seen = await new Promise((resolve) => {
    video.onloadedmetadata = () => resolve(video.videoWidth > 0);
    video.onerror = () => resolve(false);
    setTimeout(() => resolve(true), 5000); // phones may not load it before a tap
    video.src = URL.createObjectURL(blob);
  });
  closeVideo(video);
  return seen;
}

// Play the song through once while the frames are recorded.
async function compose(onProgress, signal) {
  const type = recorderType();
  if (!type) throw new Error('This browser cannot record video.');
  const size = SHAPES[choice.shape];
  const mix = await renderMix(app.project, buffers);
  const cover = await coverCanvas(720, { words: !choice.title });
  const canvas = h('canvas', { width: size.width, height: size.height });
  const g = canvas.getContext('2d');
  const peaks = peaksOf(mix, choice.shape === 'wide' ? 130 : 80);
  const clip = choice.picture === 'clip' ? footage : null;
  let video = null;
  let ownSound = null;
  let length = mix.duration;
  if (clip) {
    video = await openVideo(clip.blob);
    engine.wake();
    ownSound = await engine.ctx.decodeAudioData(await clip.blob.arrayBuffer()).catch(() => null);
    // A take ends where you stopped; other footage repeats until the song is over.
    if (clip.take) length = Math.max(1, Math.min(length, clip.seconds - clip.skip));
    else video.loop = true;
  }
  engine.wake();
  engine.quiet();
  const ctx = engine.ctx;
  const out = ctx.createMediaStreamDestination();
  // Turn both down together if the song and your own sound would be too loud added up.
  const level = ctx.createGain();
  if (ownSound) level.gain.value = Math.min(1, 0.98 / (loudest(mix) + choice.own * loudest(ownSound) || 1));
  level.connect(out);
  const song = ctx.createBufferSource();
  song.buffer = mix;
  song.connect(level);
  let own = null;
  if (ownSound && choice.own > 0) {
    own = ctx.createBufferSource();
    own.buffer = ownSound;
    const gain = ctx.createGain();
    gain.gain.value = choice.own;
    own.connect(gain).connect(level);
  }
  const skip = clip?.skip || 0;
  if (video) {
    // Run the picture up to where the song begins, rather than seeking: camera takes often cannot seek.
    await video.play();
    await wait(skip * 1000);
  }
  paint(g, size, video, cover, peaks, 0);
  const stream = new MediaStream([...canvas.captureStream(30).getVideoTracks(), ...out.stream.getAudioTracks()]);
  const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: choice.shape === 'square' ? 2_500_000 : 4_000_000 });
  const chunks = [];
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const stopped = new Promise((r) => { recorder.onstop = r; });
  let failed = false;
  recorder.onerror = () => { failed = true; };
  recorder.start(500);
  const began = ctx.currentTime;
  song.start(began);
  own?.start(began, Math.min(skip, ownSound.duration));
  await new Promise((resolve) => {
    // A timer, so it keeps going if the tab is in the background.
    const timer = setInterval(() => {
      const done = (ctx.currentTime - began) / length;
      paint(g, size, video, cover, peaks, done * (length / mix.duration));
      onProgress(Math.min(1, done));
      if (done >= 1 || signal.cancelled || failed) { clearInterval(timer); resolve(); }
    }, 33);
  });
  song.stop();
  own?.stop();
  if (recorder.state !== 'inactive') recorder.stop();
  await stopped;
  stream.getTracks().forEach((t) => t.stop());
  closeVideo(video);
  if (signal.cancelled) return null;
  const blob = new Blob(chunks, { type: type.split(';')[0] });
  if (failed || !await hasPicture(blob)) throw new Error('This browser could not record the picture. Try Chrome or Firefox.');
  return { blob, ext: type.includes('mp4') ? 'mp4' : 'webm', silent: !!clip && !ownSound };
}

export async function videoScreen() {
  const body = h('div', { class: 'video-maker' });
  const status = h('p', { class: 'meta', id: 'video-status', role: 'status' });
  const signal = { cancelled: false };
  let camera = null;
  let take = null;
  let result = null;
  let busy = false;
  const stopCamera = () => {
    camera?.getTracks().forEach((t) => t.stop());
    camera = null;
  };
  screen('full', 'Video', () => {
    signal.cancelled = true;
    take?.stop();
    stopCamera();
    if (result) URL.revokeObjectURL(result.url);
  }, body);

  const chips = (options, key, after) => h('div', { class: 'chips' }, ...Object.entries(options).map(([id, o]) => h('button', {
    class: `chip${choice[key] === id ? ' on' : ''}`, 'data-video': `${key}-${id}`, 'aria-pressed': String(choice[key] === id),
    onclick: () => { if (!busy) { choice[key] = id; after(); } }
  }, o.name)));
  const check = (label, key) => h('label', { class: 'check' }, h('input', {
    type: 'checkbox', id: `video-${key}`, checked: choice[key], onchange: (e) => { choice[key] = e.target.checked; draw(); }
  }), h('span', {}, label));

  const preview = h('canvas', { class: 'video-preview', 'aria-label': 'Preview' });
  async function draw() {
    const size = SHAPES[choice.shape];
    preview.width = size.width;
    preview.height = size.height;
    let video = null;
    try {
      if (choice.picture === 'clip' && footage) {
        video = await openVideo(footage.blob);
        // Camera takes start dark, so look a little way in.
        await Promise.race([video.play().then(() => wait(250)), wait(600)]).catch(() => {});
      }
      paint(preview.getContext('2d'), size, video, await coverCanvas(720, { words: !choice.title }), Array.from({ length: 80 }, (_, i) => 0.25 + 0.5 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23))), 0.35);
    } catch (err) {
      status.textContent = err.message;
    } finally {
      closeVideo(video);
    }
  }

  const file = h('input', {
    type: 'file', accept: 'video/*', hidden: true, id: 'video-file',
    onchange: (e) => {
      const f = e.target.files[0];
      if (!f) return;
      footage = { blob: f, name: f.name, skip: 0, take: false };
      status.textContent = '';
      show();
    }
  });

  async function openCamera() {
    status.textContent = 'Starting the camera…';
    try {
      const { width, height } = SHAPES[choice.shape];
      camera = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: width }, height: { ideal: height } },
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
    } catch (err) {
      status.textContent = err.name === 'NotFoundError' ? 'No camera was found.'
        : isHosted() ? 'The camera was not allowed here. If you just allowed it, press Record with camera again. Otherwise choose a video file.'
          : 'The camera was not allowed. Allow it in the browser, or choose a video file.';
      return;
    }
    if (!body.isConnected) return stopCamera();
    cameraView();
  }

  function cameraView() {
    const live = h('video', { class: 'video-preview mirror', playsinline: true, autoplay: true });
    live.muted = true;
    live.srcObject = camera;
    const count = h('p', { class: 'video-count', 'aria-live': 'assertive' });
    const start = h('button', { class: 'pill rec', id: 'camera-start', onclick: record }, 'Start recording');
    const cancel = h('button', { class: 'pill', id: 'camera-cancel', onclick: () => { take?.stop(true); stopCamera(); show(); } }, 'Cancel');
    status.textContent = '';
    body.replaceChildren(
      h('p', { class: 'meta' }, 'The song plays while you record. Use headphones, so the microphone does not pick it up a second time.'),
      live, count, h('div', { class: 'toolbar center' }, start, cancel), status);

    async function record() {
      const type = recorderType();
      if (!type) { status.textContent = 'This browser cannot record video.'; return; }
      start.disabled = true;
      status.textContent = 'Preparing the song…';
      engine.wake();
      engine.quiet();
      const mix = await renderMix(app.project, buffers);
      for (let n = 3; n > 0; n--) {
        if (!camera) return;
        count.textContent = n;
        status.textContent = 'Get ready…';
        await wait(800);
      }
      if (!camera) return;
      count.textContent = '';
      const ctx = engine.ctx;
      const recorder = new MediaRecorder(camera, { mimeType: type, videoBitsPerSecond: 4_000_000 });
      const chunks = [];
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      const started = new Promise((r) => { recorder.onstart = () => r(ctx.currentTime); });
      const stopped = new Promise((r) => { recorder.onstop = r; });
      recorder.start(500);
      const zero = await started;
      const song = ctx.createBufferSource();
      song.buffer = mix;
      song.connect(ctx.destination);
      const t0 = ctx.currentTime + 0.1;
      song.start(t0);
      // What is heard, sung along to and picked up again arrives this much later than it was sent.
      const input = camera.getAudioTracks()[0]?.getSettings().latency || 0;
      let extra = 0;
      try { extra = Number(localStorage.getItem('tapeloft.offset')) / 1000 || 0; } catch { /* storage blocked */ }
      const skip = Math.max(0, t0 - zero + (ctx.outputLatency || ctx.baseLatency || 0) + input + extra);
      let discard = false;
      take = {
        stop(throwAway) {
          discard ||= !!throwAway;
          if (recorder.state !== 'inactive') recorder.stop();
        }
      };
      song.onended = () => take?.stop();
      start.disabled = false;
      start.textContent = 'Stop';
      start.onclick = () => take.stop();
      status.textContent = 'Recording…';
      await stopped;
      const seconds = ctx.currentTime - zero;
      take = null;
      song.onended = null;
      try { song.stop(); } catch { /* already over */ }
      stopCamera();
      if (discard || !body.isConnected) return;
      footage = { blob: new Blob(chunks, { type: type.split(';')[0] }), name: 'Your take', skip, seconds, take: true };
      show();
    }
  }

  async function make(button) {
    if (busy) return;
    busy = true;
    button.disabled = true;
    signal.cancelled = false;
    status.textContent = 'Preparing…';
    try {
      const made = await compose((p) => { status.textContent = `Making the video… ${Math.round(p * 100)}%. Keep this tab open.`; }, signal);
      if (!made) return;
      if (result) URL.revokeObjectURL(result.url);
      result = { ...made, url: URL.createObjectURL(made.blob) };
      status.textContent = made.silent ? 'Video ready. This browser could not read the sound of your video, so only the song is in it.' : 'Video ready.';
      showResult();
    } catch (err) {
      console.warn(err);
      status.textContent = err.message;
    } finally {
      busy = false;
      button.disabled = false;
    }
  }

  function showResult() {
    const name = `${app.project.name || 'song'}.${result.ext}`;
    const file = new File([result.blob], name, { type: result.blob.type });
    const player = h('video', { class: 'video-preview', id: 'video-result', controls: true, playsinline: true, src: result.url });
    body.querySelector('.video-stage').replaceChildren(player);
    body.querySelector('.video-done').replaceChildren(...[
      h('button', {
        class: 'pill white', id: 'video-save', onclick: async () => {
          try { await saveFile(name, result.blob); status.textContent = 'Video saved.'; } catch (err) { status.textContent = err.code === 'declined' ? 'Cancelled.' : err.message; }
        }
      }, 'Save video'),
      !isHosted() && navigator.canShare?.({ files: [file] }) && h('button', {
        class: 'pill', id: 'video-share', onclick: () => navigator.share({ files: [file], title: app.project.name }).catch(() => {})
      }, 'Share')
    ].filter(Boolean));
  }

  function show() {
    const clip = choice.picture === 'clip';
    const slider = h('input', { type: 'range', id: 'video-own', min: 0, max: 1, step: 0.05, value: choice.own, oninput: (e) => { choice.own = Number(e.target.value); } });
    body.replaceChildren(...[
      chips(PICTURES, 'picture', show),
      clip && h('div', { class: 'toolbar' },
        h('button', { class: 'pill', id: 'video-choose', onclick: () => file.click() }, 'Choose a video'),
        navigator.mediaDevices?.getUserMedia && h('button', { class: 'pill', id: 'video-camera', onclick: openCamera }, 'Record with camera'),
        footage && h('span', { class: 'meta' }, footage.name), file),
      chips(SHAPES, 'shape', show),
      h('div', { class: 'toolbar' }, check('Song title', 'title'), check('Waveform', 'wave')),
      clip && h('label', { class: 'pitch-flat' }, h('span', {}, 'Sound from my video'), slider),
      h('div', { class: 'video-stage' }, preview),
      h('div', { class: 'toolbar center' },
        h('button', { class: 'pill white', id: 'video-make', disabled: clip && !footage, onclick: (e) => make(e.currentTarget) }, 'Make video'),
        h('div', { class: 'video-done toolbar' })),
      h('p', { class: 'meta' }, clip && !footage ? 'Choose or record a video first. On a phone, Choose a video can also open the camera.' : 'Making the video takes as long as the song.'),
      status
    ].filter(Boolean));
    draw();
  }
  show();
}
