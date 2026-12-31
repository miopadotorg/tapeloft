// Splitting further: drums into kick, snare and cymbals, and voices into lead and backing.
import { makeFft, hann, channelsOf, toBuffer } from './dsp.js';

const pause = () => new Promise((r) => setTimeout(r));

export const DRUM_PARTS = [
  { id: 'kick', name: 'Kick', color: '#ff6a13' },
  { id: 'snare', name: 'Snare', color: '#ffb014' },
  { id: 'cymbals', name: 'Cymbals', color: '#ffe06a' }
];
export const VOICE_PARTS = [
  { id: 'lead', name: 'Lead vocals', color: '#ff3f8e' },
  { id: 'backing', name: 'Backing vocals', color: '#b400ff' }
];

// Runs a stereo sound through its spectrum and back, `parts` times over with a mask for each. The
// parts add back up to the original. masksFor(frame) fills masks[part][bin].
async function throughMasks(buffer, { n, hop, parts, masksFor, onProgress = () => {} }) {
  const [left, right = left] = channelsOf(buffer);
  const { length } = buffer;
  const bins = n / 2 + 1;
  const fft = makeFft(n);
  const window = hann(n);
  const re = new Float64Array(n);
  const im = new Float64Array(n);
  const spec = { lr: new Float32Array(bins), li: new Float32Array(bins), rr: new Float32Array(bins), ri: new Float32Array(bins) };
  const masks = Array.from({ length: parts }, () => new Float32Array(bins));
  const out = masks.map(() => [new Float32Array(length), new Float32Array(length)]);
  const weight = new Float32Array(length);
  const frames = Math.ceil((length + n - hop) / hop);
  for (let f = 0; f < frames; f++) {
    const from = f * hop - (n - hop);
    transform(left, right, from, { n, bins, fft, window, re, im, spec });
    masksFor(f, spec, masks);
    masks.forEach((mask, part) => {
      for (let k = 0; k < bins; k++) {
        const lr = spec.lr[k] * mask[k];
        const li = spec.li[k] * mask[k];
        const rr = spec.rr[k] * mask[k];
        const ri = spec.ri[k] * mask[k];
        re[k] = lr - ri; im[k] = li + rr;
        if (k && k < n / 2) { re[n - k] = lr + ri; im[n - k] = rr - li; }
      }
      fft(re, im, true);
      for (let i = Math.max(0, -from); i < n && from + i < length; i++) {
        out[part][0][from + i] += re[i] * window[i];
        out[part][1][from + i] += im[i] * window[i];
      }
    });
    for (let i = Math.max(0, -from); i < n && from + i < length; i++) weight[from + i] += window[i] * window[i];
    if (f % 60 === 59) { onProgress(f / frames); await pause(); }
  }
  return out.map((pair) => {
    for (const data of pair) for (let i = 0; i < length; i++) data[i] /= weight[i] || 1;
    return toBuffer(pair, buffer.sampleRate);
  });
}

// Two real signals share one transform; pull their spectra apart.
function transform(left, right, from, { n, bins, fft, window, re, im, spec }) {
  for (let i = 0; i < n; i++) {
    const j = from + i;
    const inside = j >= 0 && j < left.length;
    re[i] = inside ? left[j] * window[i] : 0;
    im[i] = inside ? right[j] * window[i] : 0;
  }
  fft(re, im);
  for (let k = 0; k < bins; k++) {
    const m = (n - k) % n;
    spec.lr[k] = (re[k] + re[m]) / 2; spec.li[k] = (im[k] - im[m]) / 2;
    spec.rr[k] = (im[k] + im[m]) / 2; spec.ri[k] = (re[m] - re[k]) / 2;
  }
}

// ---- Drums ----
// Every drum has a colour of its own (which bands it fills) and moments when it is hit. Guess the
// colours, then let the recording correct both, over and over, until they explain what is heard.
// (Non-negative matrix factorisation, on 48 bands.)
const BANDS = 48;
const COLOURS = [
  // [part, strength at a frequency]
  [0, (f) => bell(f, 60, 0.7) + 0.02],
  [0, (f) => bell(f, 100, 0.8) + 0.12 * bell(f, 3000, 1.2) + 0.02],
  [1, (f) => bell(f, 210, 0.45) + 0.45 * bell(f, 2500, 1.4) + 0.01],
  [1, (f) => 0.3 * bell(f, 400, 0.8) + bell(f, 1800, 1.1) + 0.3 * bell(f, 6000, 1) + 0.005],
  [2, (f) => bell(f, 9500, 0.65) + 0.003],
  [2, (f) => bell(f, 6000, 0.8) + 0.5 * bell(f, 12000, 0.7) + 0.003]
];
const bell = (f, centre, width) => Math.exp(-0.5 * (Math.log2(f / centre) / width) ** 2);

export async function splitDrums(buffer, onProgress = () => {}) {
  const n = 2048;
  const hop = 512;
  const bins = n / 2 + 1;
  const rate = buffer.sampleRate;
  // Bands narrow at the bottom, wide at the top.
  const bandOf = Uint8Array.from({ length: bins }, (_, k) => Math.min(BANDS - 1, Math.max(0, Math.round((BANDS - 1) * (Math.log2(Math.max(30, (k * rate) / n) / 30) / Math.log2(16000 / 30))))));
  const used = [...new Set(bandOf)];
  const [left, right = left] = channelsOf(buffer);
  const frames = Math.ceil((buffer.length + n - hop) / hop);
  const heard = new Float32Array(frames * BANDS);
  const work = {
    n, bins, fft: makeFft(n), window: hann(n), re: new Float64Array(n), im: new Float64Array(n),
    spec: { lr: new Float32Array(bins), li: new Float32Array(bins), rr: new Float32Array(bins), ri: new Float32Array(bins) }
  };
  for (let f = 0; f < frames; f++) {
    transform(left, right, f * hop - (n - hop), work);
    const { lr, li, rr, ri } = work.spec;
    for (let k = 1; k < bins; k++) heard[f * BANDS + bandOf[k]] += Math.hypot(lr[k], li[k]) + Math.hypot(rr[k], ri[k]);
    if (f % 200 === 199) { onProgress((0.3 * f) / frames); await pause(); }
  }
  const K = COLOURS.length;
  const width = new Float32Array(BANDS);
  for (const b of bandOf) width[b]++;
  const colour = new Float32Array(K * BANDS);
  COLOURS.forEach(([, at], c) => { for (const b of used) colour[c * BANDS + b] = at(30 * (16000 / 30) ** (b / (BANDS - 1))) * Math.sqrt(width[b]); });
  const guess = colour.slice();
  const level = (c) => { let s = 0; for (let b = 0; b < BANDS; b++) s += colour[c * BANDS + b]; return s || 1; };
  for (let c = 0; c < K; c++) { const s = level(c); for (let b = 0; b < BANDS; b++) { colour[c * BANDS + b] /= s; guess[c * BANDS + b] /= s; } }
  const hits = new Float32Array(frames * K).fill(1);
  const ratio = new Float32Array(frames * BANDS);
  const ROUNDS = 40;
  for (let round = 0; round < ROUNDS; round++) {
    const compare = () => {
      for (let f = 0; f < frames; f++) {
        for (const b of used) {
          let sum = 1e-6;
          for (let c = 0; c < K; c++) sum += hits[f * K + c] * colour[c * BANDS + b];
          ratio[f * BANDS + b] = heard[f * BANDS + b] / sum;
        }
      }
    };
    compare();
    for (let f = 0; f < frames; f++) {
      for (let c = 0; c < K; c++) {
        let sum = 0;
        for (const b of used) sum += colour[c * BANDS + b] * ratio[f * BANDS + b];
        hits[f * K + c] *= sum;
      }
    }
    // Colours follow the recording after a few rounds, but keep half of the guess, so that a kick
    // stays a kick.
    if (round > 4) {
      compare();
      for (let c = 0; c < K; c++) {
        let total = 0;
        for (const b of used) {
          let sum = 0;
          for (let f = 0; f < frames; f++) sum += hits[f * K + c] * ratio[f * BANDS + b];
          colour[c * BANDS + b] *= sum;
          total += colour[c * BANDS + b];
        }
        for (const b of used) colour[c * BANDS + b] = 0.5 * (colour[c * BANDS + b] / (total || 1)) + 0.5 * guess[c * BANDS + b];
      }
    }
    onProgress(0.3 + (0.3 * round) / ROUNDS);
    await pause();
  }
  const share = Array.from({ length: 3 }, () => new Float32Array(BANDS));
  return throughMasks(buffer, {
    n, hop, parts: 3, onProgress: (p) => onProgress(0.6 + 0.4 * p),
    masksFor(f, spec, masks) {
      for (const s of share) s.fill(0);
      for (const b of used) {
        for (let c = 0; c < K; c++) share[COLOURS[c][0]][b] += hits[f * K + c] * colour[c * BANDS + b];
        const sum = share[0][b] ** 2 + share[1][b] ** 2 + share[2][b] ** 2 + 1e-12;
        for (const s of share) s[b] = s[b] ** 2 / sum;
        if (sum <= 1e-11) share[1][b] = 1;
      }
      for (let k = 0; k < bins; k++) for (let p = 0; p < 3; p++) masks[p][k] = share[p][bandOf[k]];
    }
  });
}

// ---- Voices ----
// A lead is mixed to the middle, and backing voices to the sides.
export function splitVoices(buffer, onProgress) {
  const n = 4096;
  return throughMasks(buffer, {
    n, hop: 1024, parts: 2, onProgress,
    masksFor(f, { lr, li, rr, ri }, masks) {
      for (let k = 0; k <= n / 2; k++) {
        const mid = Math.hypot(lr[k] + rr[k], li[k] + ri[k]);
        const side = Math.hypot(lr[k] - rr[k], li[k] - ri[k]);
        const lead = (mid * mid) / (mid * mid + 6 * side * side + 1e-12);
        masks[0][k] = lead;
        masks[1][k] = 1 - lead;
      }
    }
  });
}
