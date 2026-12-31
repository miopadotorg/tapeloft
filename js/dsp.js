// Offline signal processing: stem separation, time stretching, transposing, note tracking and tone analysis.
// Plain signal maths, no trained models, so results are honest approximations.
import { detectPitch, hzToMidi } from './pitch.js';

const pause = () => new Promise((r) => setTimeout(r));
export const hann = (n) => Float32Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n));

// In-place radix-2 FFT of size n.
export function makeFft(n) {
  const rev = new Uint32Array(n);
  const bits = Math.log2(n);
  for (let i = 0; i < n; i++) {
    let r = 0;
    for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b);
    rev[i] = r;
  }
  const cos = new Float64Array(n / 2);
  const sin = new Float64Array(n / 2);
  for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos((2 * Math.PI * i) / n); sin[i] = Math.sin((2 * Math.PI * i) / n); }
  return (re, im, inverse = false) => {
    for (let i = 0; i < n; i++) {
      const j = rev[i];
      if (j > i) {
        let t = re[i]; re[i] = re[j]; re[j] = t;
        t = im[i]; im[i] = im[j]; im[j] = t;
      }
    }
    for (let size = 2; size <= n; size *= 2) {
      const half = size / 2;
      const step = n / size;
      for (let start = 0; start < n; start += size) {
        for (let k = 0; k < half; k++) {
          const a = start + k;
          const b = a + half;
          const wr = cos[k * step];
          const wi = inverse ? sin[k * step] : -sin[k * step];
          const tr = re[b] * wr - im[b] * wi;
          const ti = re[b] * wi + im[b] * wr;
          re[b] = re[a] - tr; im[b] = im[a] - ti;
          re[a] += tr; im[a] += ti;
        }
      }
    }
    if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  };
}

export const channelsOf = (buffer) => Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i));

export function toBuffer(channels, sampleRate) {
  const out = new AudioBuffer({ length: Math.max(1, channels[0].length), numberOfChannels: channels.length, sampleRate });
  channels.forEach((data, ch) => out.copyToChannel(data, ch));
  return out;
}

export function monoOf(buffer) {
  const [a, b] = channelsOf(buffer);
  return b ? Float32Array.from(a, (v, i) => (v + b[i]) / 2) : a;
}

// ---- Time stretching (phase vocoder with peak locking) ----
async function stretchChannel(data, ratio) {
  const n = 2048;
  const hopOut = 512;
  const hopIn = hopOut / ratio;
  const fft = makeFft(n);
  const window = hann(n);
  const length = Math.max(1, Math.round(data.length * ratio));
  const out = new Float32Array(length);
  const weight = new Float32Array(length);
  const re = new Float64Array(n);
  const im = new Float64Array(n);
  const bins = n / 2 + 1;
  const mag = new Float64Array(bins);
  const phase = new Float64Array(bins);
  const last = new Float64Array(bins);
  const sum = new Float64Array(bins);
  const peaks = [];
  let previous = 0;
  const frames = Math.ceil(length / hopOut) + 2;
  for (let f = 0; f < frames; f++) {
    // Frames are centred, so the first one starts half a window early.
    const from = Math.round(f * hopIn) - n / 2;
    for (let i = 0; i < n; i++) { re[i] = (data[from + i] || 0) * window[i]; im[i] = 0; }
    fft(re, im);
    for (let k = 0; k < bins; k++) { mag[k] = Math.hypot(re[k], im[k]); phase[k] = Math.atan2(im[k], re[k]); }
    const hop = from - previous;
    previous = from;
    peaks.length = 0;
    for (let k = 2; k < bins - 2; k++) {
      if (mag[k] > mag[k - 1] && mag[k] >= mag[k + 1] && mag[k] > mag[k - 2] && mag[k] >= mag[k + 2]) peaks.push(k);
    }
    const advance = (k) => {
      if (f === 0 || hop <= 0) return phase[k];
      const omega = (2 * Math.PI * k) / n;
      let delta = phase[k] - last[k] - omega * hop;
      delta -= 2 * Math.PI * Math.round(delta / (2 * Math.PI));
      return sum[k] + (omega + delta / hop) * hopOut;
    };
    if (!peaks.length) for (let k = 0; k < bins; k++) sum[k] = advance(k);
    else {
      // Bins around a peak keep their phase relation to it, which avoids the "watery" sound.
      const next = peaks.map(advance);
      let p = 0;
      for (let k = 0; k < bins; k++) {
        while (p + 1 < peaks.length && Math.abs(peaks[p + 1] - k) <= Math.abs(peaks[p] - k)) p++;
        sum[k] = next[p] + phase[k] - phase[peaks[p]];
      }
    }
    last.set(phase);
    for (let k = 0; k < bins; k++) {
      re[k] = mag[k] * Math.cos(sum[k]);
      im[k] = mag[k] * Math.sin(sum[k]);
      if (k && k < n / 2) { re[n - k] = re[k]; im[n - k] = -im[k]; }
    }
    fft(re, im, true);
    const at = f * hopOut - n / 2;
    for (let i = 0; i < n; i++) {
      const j = at + i;
      if (j < 0 || j >= length) continue;
      out[j] += re[i] * window[i];
      weight[j] += window[i] * window[i];
    }
    if (f % 200 === 199) await pause();
  }
  for (let i = 0; i < length; i++) if (weight[i] > 1e-3) out[i] /= weight[i];
  return out;
}

// Change length without changing pitch. ratio 2 is twice as long.
export async function stretch(buffer, ratio) {
  if (Math.abs(ratio - 1) < 0.001) return buffer;
  const out = [];
  for (const data of channelsOf(buffer)) out.push(await stretchChannel(data, ratio));
  return toBuffer(out, buffer.sampleRate);
}

// Read a signal at `rate` times its speed (cubic interpolation). Changes pitch and length together.
export function resample(data, rate, length = Math.max(1, Math.round(data.length / rate))) {
  const out = new Float32Array(length);
  const at = (i) => data[Math.max(0, Math.min(data.length - 1, i))];
  for (let i = 0; i < length; i++) {
    const x = i * rate;
    const k = Math.floor(x);
    const t = x - k;
    const a = at(k - 1);
    const b = at(k);
    const c = at(k + 1);
    const d = at(k + 2);
    out[i] = b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  }
  return out;
}

// Move pitch by semitones and keep the length. The tone colour moves with the pitch.
export async function transpose(buffer, semitones) {
  if (!semitones) return buffer;
  const rate = 2 ** (semitones / 12);
  const long = await stretch(buffer, rate);
  return toBuffer(channelsOf(long).map((d) => resample(d, rate, buffer.length)), buffer.sampleRate);
}

// ---- Stem separation ----
export const STEMS = [
  { id: 'vocals', name: 'Vocals', color: '#ff3f8e' },
  { id: 'drums', name: 'Drums', color: '#ff6a13' },
  { id: 'bass', name: 'Bass', color: '#2f95ff' },
  { id: 'other', name: 'Others', color: '#1fc16b' }
];

const median = (scratch, count) => {
  for (let i = 1; i < count; i++) {
    const v = scratch[i];
    let j = i - 1;
    while (j >= 0 && scratch[j] > v) { scratch[j + 1] = scratch[j]; j--; }
    scratch[j + 1] = v;
  }
  return scratch[count >> 1];
};
const ramp = (x, lo, hi) => Math.min(1, Math.max(0, (x - lo) / (hi - lo)));

// Split into vocals, drums, bass and the rest. Drums are what is short and wide in pitch, bass is the
// steady low end, vocals are the steady mid band in the middle of the stereo picture. The four stems
// add back up to the original recording.
export async function separate(buffer, onProgress = () => {}) {
  const n = 4096;
  const hop = 1024;
  const bins = n / 2 + 1;
  const reach = 5;
  const wide = 2 * reach + 1;
  const rate = buffer.sampleRate;
  const [left, right = left] = channelsOf(buffer);
  const length = buffer.length;
  const stems = STEMS.map(() => [new Float32Array(length), new Float32Array(length)]);
  const weight = new Float32Array(length);
  const fft = makeFft(n);
  const window = hann(n);
  const re = new Float64Array(n);
  const im = new Float64Array(n);
  const ring = Array.from({ length: wide }, () => ({
    lr: new Float32Array(bins), li: new Float32Array(bins), rr: new Float32Array(bins), ri: new Float32Array(bins), mag: new Float32Array(bins)
  }));
  const frames = Math.ceil((length + n - hop) / hop);
  const start = (f) => f * hop - (n - hop);
  const read = (f) => {
    const slot = ring[f % wide];
    const from = start(f);
    for (let i = 0; i < n; i++) {
      const j = from + i;
      const inside = j >= 0 && j < length;
      re[i] = inside ? left[j] * window[i] : 0;
      im[i] = inside ? right[j] * window[i] : 0;
    }
    fft(re, im);
    // Two real signals share one transform; pull their spectra apart.
    for (let k = 0; k < bins; k++) {
      const m = (n - k) % n;
      slot.lr[k] = (re[k] + re[m]) / 2; slot.li[k] = (im[k] - im[m]) / 2;
      slot.rr[k] = (im[k] + im[m]) / 2; slot.ri[k] = (re[m] - re[k]) / 2;
      slot.mag[k] = Math.hypot(slot.lr[k] + slot.rr[k], slot.li[k] + slot.ri[k]);
    }
  };
  const low = new Float32Array(bins);
  const voice = new Float32Array(bins);
  for (let k = 0; k < bins; k++) {
    const f = (k * rate) / n;
    low[k] = 1 - ramp(f, 180, 300);
    voice[k] = ramp(f, 150, 260) * (1 - ramp(f, 6000, 10000));
  }
  const masks = STEMS.map(() => new Float32Array(bins));
  const scratch = new Float32Array(Math.max(wide, 17));
  let read_ = 0;
  for (let f = 0; f < frames; f++) {
    while (read_ < frames && read_ <= f + reach) read(read_++);
    const slot = ring[f % wide];
    for (let k = 0; k < bins; k++) {
      let count = 0;
      for (let t = Math.max(0, f - reach); t <= Math.min(frames - 1, f + reach); t++) scratch[count++] = ring[t % wide].mag[k];
      const steady = median(scratch, count);
      count = 0;
      for (let j = Math.max(0, k - 8); j <= Math.min(bins - 1, k + 8); j++) scratch[count++] = slot.mag[j];
      const sharp = median(scratch, count);
      const drums = (sharp * sharp) / (sharp * sharp + steady * steady + 1e-12);
      const tonal = 1 - drums;
      const side = Math.hypot(slot.lr[k] - slot.rr[k], slot.li[k] - slot.ri[k]);
      const centre = Math.max(0, 1 - side / (slot.mag[k] + 1e-9));
      const bass = tonal * low[k];
      const vocal = (tonal - bass) * voice[k] * centre * centre;
      masks[0][k] = vocal;
      masks[1][k] = drums;
      masks[2][k] = bass;
      masks[3][k] = Math.max(0, tonal - bass - vocal);
    }
    const from = start(f);
    masks.forEach((mask, s) => {
      for (let k = 0; k < bins; k++) {
        const g = mask[k];
        const lr = slot.lr[k] * g;
        const li = slot.li[k] * g;
        const rr = slot.rr[k] * g;
        const ri = slot.ri[k] * g;
        re[k] = lr - ri; im[k] = li + rr;
        if (k && k < n / 2) { re[n - k] = lr + ri; im[n - k] = rr - li; }
      }
      fft(re, im, true);
      for (let i = 0; i < n; i++) {
        const j = from + i;
        if (j < 0 || j >= length) continue;
        stems[s][0][j] += re[i] * window[i];
        stems[s][1][j] += im[i] * window[i];
      }
    });
    for (let i = 0; i < n; i++) {
      const j = from + i;
      if (j >= 0 && j < length) weight[j] += window[i] * window[i];
    }
    if (f % 40 === 39) { onProgress(f / frames); await pause(); }
  }
  return stems.map((pair) => {
    for (const data of pair) for (let i = 0; i < length; i++) data[i] /= weight[i] || 1;
    return toBuffer(pair, rate);
  });
}

// ---- Audio to notes (one note at a time) ----
export async function audioToNotes(buffer, bpm) {
  const rate = buffer.sampleRate;
  const data = monoOf(buffer);
  const hop = Math.round(rate * 0.01);
  const size = 2048;
  const frames = [];
  for (let at = 0; at + size <= data.length; at += hop) {
    let energy = 0;
    for (let i = at; i < at + size; i++) energy += data[i] * data[i];
    const level = Math.sqrt(energy / size);
    const hz = level > 0.01 ? detectPitch(data, rate, at, size, { low: 65, high: 1100 }) : 0;
    frames.push({ pitch: hz ? hzToMidi(hz) : 0, level });
    if (frames.length % 150 === 0) await pause();
  }
  // A short median removes single-frame octave slips.
  const smooth = frames.map((f, i) => {
    const near = frames.slice(Math.max(0, i - 3), i + 4).map((x) => x.pitch).filter(Boolean).sort((a, b) => a - b);
    return f.pitch && near.length > 2 ? near[near.length >> 1] : 0;
  });
  const notes = [];
  let open = null;
  const close = (end) => {
    if (open && end - open.from >= 7) {
      const sorted = open.pitches.sort((a, b) => a - b);
      const seconds = (open.from * hop) / rate + size / rate / 4;
      notes.push({
        p: Math.round(sorted[sorted.length >> 1]), s: (seconds * bpm) / 60,
        d: ((((end - open.from) * hop) / rate) * bpm) / 60, v: Math.min(1, 0.35 + open.peak * 2.5)
      });
    }
    open = null;
  };
  smooth.forEach((pitch, i) => {
    const jumped = open && pitch && Math.abs(pitch - open.pitches[open.pitches.length - 1]) > 0.7;
    // A sudden rise in level restarts a repeated note.
    const struck = open && i > 3 && frames[i].level > frames[i - 3].level * 1.8 && i - open.from > 8;
    if (!pitch || jumped || struck) close(i);
    if (!pitch) return;
    open ??= { from: i, pitches: [], peak: 0 };
    open.pitches.push(pitch);
    open.peak = Math.max(open.peak, frames[i].level);
  });
  close(smooth.length);
  return notes;
}

// ---- Tone analysis, used to match a reference track ----
export function analyseTone(buffer) {
  const n = 4096;
  const fft = makeFft(n);
  const window = hann(n);
  const data = monoOf(buffer);
  const re = new Float64Array(n);
  const im = new Float64Array(n);
  const bands = [0, 0, 0];
  let square = 0;
  for (let i = 0; i < data.length; i++) square += data[i] * data[i];
  const step = Math.max(n, Math.floor(data.length / 200));
  for (let at = 0; at + n <= data.length; at += step) {
    for (let i = 0; i < n; i++) { re[i] = data[at + i] * window[i]; im[i] = 0; }
    fft(re, im);
    for (let k = 1; k < n / 2; k++) {
      const f = (k * buffer.sampleRate) / n;
      bands[f < 250 ? 0 : f < 4000 ? 1 : 2] += re[k] * re[k] + im[k] * im[k];
    }
  }
  const total = bands[0] + bands[1] + bands[2] || 1;
  return { rms: Math.sqrt(square / (data.length || 1)), bands: bands.map((b) => b / total) };
}
