// Listening to a song: its key, its tempo, where its beats and bars fall, and where a part is playing.
import { makeFft, hann } from './dsp.js';
import { beatGrid, toOnsets } from './beatgrid.js';
import { RATE as KEY_RATE } from './keysense.js';

const pause = () => new Promise((r) => setTimeout(r));
const RATE = 11025;
const HOP = 128;
const LATE = 170; // samples between an onset showing in the curve and it sounding

let worker = null;
let queue = Promise.resolve();

// One question at a time for the worker, which keeps its model for the next one.
function ask(message, onProgress = () => {}) {
  const answer = queue.then(() => new Promise((resolve, reject) => {
    worker ||= new Worker(new URL('./ai/fast/beats-worker.js', import.meta.url), { type: 'module' });
    const fail = (text) => { worker?.terminate(); worker = null; reject(new Error(text)); };
    worker.onerror = (e) => fail(e.message || 'The listener could not start.');
    worker.onmessage = ({ data }) => {
      if (data.type === 'progress') onProgress(data.progress);
      else if (data.type === 'done') resolve(data);
      else fail(data.message);
    };
    worker.postMessage(message, [message.sound.buffer]);
  }));
  queue = answer.catch(() => {});
  return answer;
}

export function stopListening() {
  worker?.terminate();
  worker = null;
  queue = Promise.resolve();
}

// Returns { bpm, firstBeat, firstBar, beatsPerBar, steady }, with times in seconds, or null when
// there is no clear beat.
export async function findBeat(buffer, onProgress) {
  let heard;
  const sound = await lowRate([buffer], 22050);
  try {
    heard = await ask({ type: 'beats', sound: sound.slice() }, onProgress);
  } catch (err) {
    console.warn(err);
    const beat = await beatByRules(buffer);
    return beat && { ...beat, firstBar: beat.firstBeat, beatsPerBar: 4, steady: true };
  }
  const grid = beatGrid(heard.beats, heard.bars);
  return grid && toOnsets(grid, sound, 22050);
}

// The likeliest keys of these sounds together, best first: [{ root, scale, sure }]. Leave the drums
// out where they are apart: a kick has a pitch that is in no key.
export async function findKeys(buffers) {
  return (await ask({ type: 'key', sound: await lowRate(buffers, KEY_RATE) })).keys;
}

// Without the model: by when most sound starts.
async function beatByRules(buffer) {
  const data = await lowRate([buffer], RATE);
  // Three minutes from the middle is plenty, and keeps this quick.
  const most = 180 * RATE;
  const from = Math.max(0, Math.floor((data.length - most) / 2));
  const { all, low } = await onsetCurve(data.subarray(from, from + most));
  const beat = findTempo(all, low);
  return beat && { bpm: beat.bpm, firstBeat: (from / RATE + beat.first) % (60 / beat.bpm) };
}

// Sounds together in one channel at a low rate.
async function lowRate(buffers, rate) {
  const length = Math.max(...buffers.map((b) => b.duration));
  const ctx = new OfflineAudioContext(1, Math.max(1, Math.ceil(length * rate)), rate);
  for (const buffer of buffers) {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start();
  }
  return (await ctx.startRendering()).getChannelData(0);
}

// How much new sound starts at each moment.
async function onsetCurve(data) {
  const n = 512;
  const fft = makeFft(n);
  const window = hann(n);
  const re = new Float64Array(n);
  const im = new Float64Array(n);
  let before = new Float32Array(n / 2);
  let now = new Float32Array(n / 2);
  const count = Math.max(0, Math.floor((data.length - n) / HOP));
  const all = new Float32Array(count);
  const low = new Float32Array(count);
  for (let f = 0; f < count; f++) {
    for (let i = 0; i < n; i++) { re[i] = data[f * HOP + i] * window[i]; im[i] = 0; }
    fft(re, im);
    let sum = 0;
    let deep = 0;
    for (let k = 1; k < n / 2; k++) {
      now[k] = Math.log1p(100 * Math.hypot(re[k], im[k]));
      if (now[k] <= before[k]) continue;
      sum += now[k] - before[k];
      if (k < 8) deep += now[k] - before[k];
    }
    if (f) { all[f] = sum; low[f] = deep; }
    [before, now] = [now, before];
    if (f % 2000 === 1999) await pause();
  }
  return { all: flatten(all), low: flatten(low) };
}

// Take away the slow changes in loudness, and level what is left.
function flatten(curve) {
  const near = Math.round(RATE / HOP / 2);
  let sum = 0;
  let power = 0;
  const flat = new Float32Array(curve.length);
  for (let i = -near; i < curve.length; i++) {
    if (i + near < curve.length) sum += curve[i + near];
    if (i - near - 1 >= 0) sum -= curve[i - near - 1];
    if (i >= 0) { flat[i] = Math.max(0, curve[i] - sum / (2 * near + 1)); power += flat[i] * flat[i]; }
  }
  const level = Math.sqrt(power / (curve.length || 1)) || 1;
  for (let i = 0; i < flat.length; i++) flat[i] /= level;
  return flat;
}

function findTempo(all, low) {
  const fps = RATE / HOP;
  const curve = all.map((v, i) => v + low[i]);
  const total = curve.reduce((s, v) => s + v * v, 0);
  if (curve.length < fps * 4 || total < 1e-6) return null;
  const most = Math.min(curve.length - 1, Math.ceil(fps * 8.5));
  const auto = new Float32Array(most + 2);
  const mean = curve.reduce((s, v) => s + v, 0) / curve.length;
  for (let lag = 1; lag <= most; lag++) {
    let sum = 0;
    for (let i = lag; i < curve.length; i++) sum += (curve[i] - mean) * (curve[i - lag] - mean);
    auto[lag] = sum / total / (1 - lag / curve.length);
  }
  // The highest point within a frame or two, as few beats last a whole number of frames.
  const at = (lag) => { const k = Math.round(lag); let v = 0; for (let j = k - 1; j <= k + 1; j++) if (j >= 1 && j <= most) v = Math.max(v, auto[j]); return v; };
  let best = null;
  for (let bpm = 60; bpm <= 190; bpm += 0.25) {
    const lag = (60 / bpm) * fps;
    // The pattern comes back after a beat, two beats, a bar and two bars; and a quarter of a beat is
    // a step that notes start on, where a third of one seldom is.
    const score = (0.7 * at(lag) + at(lag * 2) + 1.5 * at(lag * 4) + 1.5 * at(lag * 8) + 0.6 * at(lag / 2) + 0.6 * at(lag / 4) - 0.6 * at(lag / 3) - 0.8 * at((lag * 4) / 3))
      * Math.exp(-0.5 * (Math.log2(bpm / 112) / 0.8) ** 2);
    if (!best || score > best.score) best = { bpm, score };
  }
  if (best.score < 0.2) return null;
  // Line rows of beats, halves and quarters up with the whole song: that finds the exact tempo.
  const span = curve.length / fps;
  const wave = (bpm, times) => {
    const turn = (2 * Math.PI * times * bpm) / 60 / fps;
    let c = 0;
    let s = 0;
    for (let i = 0; i < curve.length; i++) if (curve[i]) { c += curve[i] * Math.cos(turn * i); s += curve[i] * Math.sin(turn * i); }
    return Math.hypot(c, s);
  };
  let exact = { power: -1, bpm: best.bpm };
  const search = (from, to, step) => {
    for (let bpm = from; bpm <= to; bpm += step) {
      const power = wave(bpm, 1) + wave(bpm, 2) + wave(bpm, 4);
      if (power > exact.power) exact = { power, bpm };
    }
  };
  const step = 4 / span;
  search(best.bpm - 1.5, best.bpm + 1.5, step);
  search(exact.bpm - step, exact.bpm + step, step / 8);
  let { bpm } = exact;
  // Music made on a computer has whole tempos, and a short piece cannot tell them from their neighbours.
  if (Math.abs(bpm - Math.round(bpm)) < Math.max(0.1, 5 / span)) bpm = Math.round(bpm);
  bpm = Math.round(bpm * 10) / 10;
  // Beats fall where most starts, the low drum above all.
  const beat = (60 / bpm) * fps;
  let first = { sum: -1, at: 0 };
  for (let p = 0; p < beat; p += 0.5) {
    let sum = 0;
    for (let x = p, n = 0; x < curve.length - 1; x += beat, n++) { const k = Math.round(x); sum += 0.5 * all[k] + 1.5 * Math.min(4, low[k]); }
    if (sum > first.sum) first = { sum, at: p };
  }
  return { bpm, first: Math.max(0, first.at * HOP + LATE) / RATE };
}

// Where a part is playing, as [from, to] in seconds, leaving out silences longer than `gap`.
export function phrases(buffer, { gap = 1.2, floor = 0.004 } = {}) {
  const size = Math.round(buffer.sampleRate * 0.05);
  const levels = new Float32Array(Math.ceil(buffer.length / size));
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch);
    for (let w = 0; w < levels.length; w++) {
      let sum = 0;
      const end = Math.min(data.length, (w + 1) * size);
      for (let i = w * size; i < end; i++) sum += data[i] * data[i];
      levels[w] = Math.max(levels[w], Math.sqrt(sum / size));
    }
  }
  const top = [...levels].sort((a, b) => a - b)[Math.floor(levels.length * 0.98)] || 0;
  const loud = Math.max(floor, top * 0.02);
  const out = [];
  for (let w = 0; w < levels.length; w++) {
    if (levels[w] < loud) continue;
    const from = Math.max(0, w * 0.05 - 0.1);
    const to = Math.min(buffer.duration, w * 0.05 + 0.3);
    const last = out.at(-1);
    if (last && from - last[1] < gap) last[1] = to;
    else out.push([from, to]);
  }
  return out.filter(([from, to]) => to - from > 0.45);
}
