// How strong each of the twelve notes is in a song, low, middle and high, for finding its key.
import { makeFft, hann } from './dsp.js';

export const RATE = 11025;
const N = 8192;
const HOP = 2048;
const BANDS = [[28, 48], [48, 66], [66, 90]]; // note numbers

// data is one channel at RATE. Returns 36 numbers: twelve per band, starting at C.
export function noteStrengths(data) {
  const fft = makeFft(N);
  const window = hann(N);
  const re = new Float64Array(N);
  const im = new Float64Array(N);
  const loud = new Float32Array(N / 2);
  const frames = [];
  let c = 0;
  let s = 0;
  for (let from = 0; from + N <= data.length; from += HOP) {
    for (let i = 0; i < N; i++) { re[i] = data[from + i] * window[i]; im[i] = 0; }
    fft(re, im);
    let top = 0;
    for (let k = 1; k < N / 2; k++) { loud[k] = Math.hypot(re[k], im[k]); top = Math.max(top, loud[k]); }
    const peaks = [];
    for (let k = 25; k < 1200 && top > 1e-3; k++) {
      if (loud[k] < loud[k - 1] || loud[k] <= loud[k + 1] || loud[k] < top * 0.01) continue;
      // Drums fill whole stretches of the spectrum; a note stands out from what is around it.
      let around = 0;
      const reach = Math.max(4, Math.round(k * 0.05));
      for (let j = Math.max(1, k - reach); j <= k + reach; j++) around += loud[j];
      if (loud[k] < (2 * around) / (2 * reach + 1)) continue;
      const [a, b, d] = [Math.log(loud[k - 1] + 1e-9), Math.log(loud[k] + 1e-9), Math.log(loud[k + 1] + 1e-9)];
      const place = k + (a - d) / (2 * (a - 2 * b + d) - 1e-9);
      const note = 69 + 12 * Math.log2((place * RATE) / N / 440);
      const weight = Math.sqrt(loud[k]);
      peaks.push([note, weight]);
      // Songs are not always tuned to 440 Hz: find by how much they are off.
      if (note > 48) { c += weight * Math.cos(2 * Math.PI * note); s += weight * Math.sin(2 * Math.PI * note); }
    }
    frames.push(peaks);
  }
  const off = Math.atan2(s, c) / (2 * Math.PI);
  const out = new Float64Array(36);
  for (const peaks of frames) {
    const here = new Float64Array(36);
    for (const [note, weight] of peaks) {
      const p = Math.round(note - off);
      const band = BANDS.findIndex(([a, b]) => p >= a && p < b);
      if (band >= 0) here[band * 12 + (((p % 12) + 12) % 12)] += weight;
    }
    for (let b = 0; b < 3; b++) {
      let sum = 0;
      for (let i = 0; i < 12; i++) sum += here[b * 12 + i];
      // Every moment counts the same, however loud.
      if (sum) for (let i = 0; i < 12; i++) out[b * 12 + i] += here[b * 12 + i] / sum;
    }
  }
  for (let b = 0; b < 3; b++) {
    let sum = 0;
    for (let i = 0; i < 12; i++) sum += out[b * 12 + i];
    for (let i = 0; i < 12; i++) out[b * 12 + i] = sum ? out[b * 12 + i] / sum : 1 / 12;
  }
  return out;
}

// Trained on 926 songs with known keys (GTZAN and GiantSteps): for major and minor, how much each step above
// the home note counts, for the square root of its strength and the strength itself, low, middle and high.
const WEIGHTS = [[[2.78, -0.21, -0.41, -0.84, 0.95, 0.4, -1.35, 1.4, -1.39, -0.25, -0.96, -0.15],
  [3.24, -2.62, 0.66, -0.9, 3.05, 2.08, -4.09, 0.84, -0.15, 0.31, -3.58, 1.15],
  [5.4, -5.83, 0.83, -1.19, 4.92, -0.2, -3.32, 3.47, -0.52, -1.7, -3.43, 1.57],
  [-0.72, -0.62, 0.69, 1.23, -0.71, -0.88, 0.8, -0.21, 1.83, -0.2, -0.65, -0.57],
  [2.32, 1.46, -1.83, -0.65, -0.83, -3.26, -0.74, 2.97, 1.0, -0.65, 0.44, -0.23],
  [3.55, -1.99, 0.62, -1.49, 2.65, -2.01, -1.54, 2.94, -0.45, -0.94, -1.8, 0.47]],
  [[3.17, -2.23, 0.03, 0.2, 0.61, -0.02, -0.52, -0.3, 0.87, -1.32, -1.41, 0.93],
  [0.3, -2.04, -0.56, 2.18, 1.05, -0.75, -1.2, 3.64, -1.36, -2.2, 0.55, 0.41],
  [3.44, -4.23, 1.33, 3.71, 0.04, -1.47, -1.29, 3.3, -2.58, -3.12, 2.87, -1.98],
  [-0.48, 3.47, -1.77, -1.15, -0.71, -0.59, 0.51, 1.0, -0.45, -0.06, 0.24, -0.01],
  [5.04, 2.15, -1.03, -1.47, -1.5, -1.48, 1.19, 0.54, 0.21, -0.1, -1.75, -1.81],
  [2.32, 0.81, -0.35, -0.26, -1.3, -2.29, 0.05, 3.44, -0.72, -2.72, 1.29, -0.27]]];
const MINOR = 2.03;

// Returns the likeliest keys, best first: [{ root, scale, sure }], where `sure` is from 0 to 1.
export function likelyKeys(strengths) {
  const rows = [Math.sqrt, (v) => v].flatMap((f) => [0, 1, 2].map((b) => {
    const row = Array.from({ length: 12 }, (_, i) => f(strengths[b * 12 + i]));
    const mean = row.reduce((s, v) => s + v) / 12;
    return row.map((v) => v - mean);
  }));
  const keys = [];
  WEIGHTS.forEach((weights, minor) => {
    for (let root = 0; root < 12; root++) {
      let score = minor ? MINOR : 0;
      weights.forEach((w, b) => w.forEach((v, i) => { score += v * rows[b][(root + i) % 12]; }));
      keys.push({ root, scale: minor ? 'minor' : 'major', score });
    }
  });
  const top = Math.max(...keys.map((k) => k.score));
  const all = keys.reduce((s, k) => s + Math.exp(k.score - top), 0);
  return keys.map(({ root, scale, score }) => ({ root, scale, sure: Math.exp(score - top) / all })).sort((a, b) => b.sure - a.sure);
}
