// Pitch detection, offline pitch correction and noise cleaning for recorded audio.
import { inKey } from './model.js';

// YIN estimate of the fundamental in `data[start, start + size)`. Returns Hz, or 0 when unpitched.
export function detectPitch(data, rate, start = 0, size = 2048, { low = 70, high = 900 } = {}) {
  const maxLag = Math.min(Math.floor(rate / low), size >> 1);
  const minLag = Math.floor(rate / high);
  const window = size - maxLag;
  if (start + size > data.length) return 0;
  let energy = 0;
  for (let i = start; i < start + window; i++) energy += data[i] * data[i];
  if (energy / window < 1e-5) return 0;
  const diff = new Float32Array(maxLag + 1);
  let sum = 0;
  diff[0] = 1;
  for (let lag = 1; lag <= maxLag; lag++) {
    let d = 0;
    for (let i = start; i < start + window; i++) {
      const x = data[i] - data[i + lag];
      d += x * x;
    }
    sum += d;
    diff[lag] = sum ? (d * lag) / sum : 1;
  }
  for (let lag = Math.max(2, minLag); lag < maxLag; lag++) {
    if (diff[lag] > 0.15) continue;
    while (lag + 1 < maxLag && diff[lag + 1] < diff[lag]) lag++;
    const a = diff[lag - 1];
    const b = diff[lag];
    const c = diff[lag + 1];
    const shift = (a - c) / (2 * (a - 2 * b + c) || 1);
    return rate / (lag + (Math.abs(shift) < 1 ? shift : 0));
  }
  return 0;
}

export const hzToMidi = (hz) => 69 + 12 * Math.log2(hz / 440);

function nearestInKey(key, midi) {
  let best = Math.round(midi);
  let distance = Infinity;
  for (let n = Math.floor(midi) - 2; n <= Math.ceil(midi) + 2; n++) {
    if (inKey(key, n) && Math.abs(n - midi) < distance) { best = n; distance = Math.abs(n - midi); }
  }
  return best;
}

const pause = () => new Promise((r) => setTimeout(r));

// Move sung notes toward the song key.
export const correctPitch = (buffer, key, strength = 1) => retune(buffer, {
  shift: (midi) => (nearestInKey(key, midi) - midi) * strength, glide: 0.15 + 0.5 * strength
});

// A harmony line: `steps` scale notes above (or below) what was sung.
export const harmonyShift = (key, steps) => (midi) => {
  if (key.root < 0) return { 2: 4, 4: 7, '-2': -3, '-4': -7, 7: 12, '-7': -12 }[steps] ?? steps;
  let note = nearestInKey(key, midi);
  for (let i = 0; i < Math.abs(steps); i++) {
    do { note += Math.sign(steps); } while (!inKey(key, note));
  }
  return note - midi;
};

// Change the pitch of sung audio by re-spacing each pitch period (PSOLA), which keeps the voice's colour.
// `shift` gives the semitones to add for a detected note (and the time in seconds); `glide` is how fast it gets there (0 to 1).
export async function retune(buffer, { shift, glide = 0.5 }) {
  const rate = buffer.sampleRate;
  const length = buffer.length;
  const channels = [...Array(buffer.numberOfChannels).keys()].map((i) => buffer.getChannelData(i));
  const mono = channels.length === 1 ? channels[0] : Float32Array.from(channels[0], (v, i) => (v + channels[1][i]) / 2);

  const hop = Math.round(rate * 0.01);
  const pitches = new Float32Array(Math.ceil(length / hop));
  for (let f = 0; f < pitches.length; f++) {
    pitches[f] = detectPitch(mono, rate, Math.max(0, Math.min(length - 2048, f * hop - 1024)));
    if (f % 100 === 99) await pause();
  }
  const pitchAt = (i) => pitches[Math.min(pitches.length - 1, Math.floor(i / hop))];

  // One mark per period in voiced sound, every 10 ms elsewhere.
  const marks = [];
  for (let at = 0; at < length;) {
    const f0 = pitchAt(at);
    const period = f0 ? Math.round(rate / f0) : hop;
    marks.push({ at, period, f0 });
    let next = at + period;
    if (f0) {
      let peak = -Infinity;
      for (let i = at + Math.floor(period * 0.85); i <= at + Math.ceil(period * 1.15) && i < length; i++) {
        if (mono[i] > peak) { peak = mono[i]; next = i; }
      }
    }
    at = Math.max(next, at + 16);
  }

  const out = channels.map(() => new Float32Array(length));
  const weight = new Float32Array(length);
  let index = 0;
  let ratio = 1;
  let voicedFrames = 0;
  for (let at = 0; at < length;) {
    while (index + 1 < marks.length && Math.abs(marks[index + 1].at - at) <= Math.abs(marks[index].at - at)) index++;
    const m = marks[index];
    let wanted = 1;
    if (m.f0) {
      const midi = hzToMidi(m.f0);
      wanted = 2 ** (shift(midi, m.at / rate) / 12);
      voicedFrames++;
    }
    // Glide between corrections.
    ratio += (wanted - ratio) * glide;
    const half = m.period;
    for (let i = -half; i < half; i++) {
      const from = m.at + i;
      const to = Math.round(at) + i;
      if (from < 0 || from >= length || to < 0 || to >= length) continue;
      const w = 0.5 + 0.5 * Math.cos((Math.PI * i) / half);
      weight[to] += w;
      for (let ch = 0; ch < channels.length; ch++) out[ch][to] += channels[ch][from] * w;
    }
    at += Math.max(16, m.f0 ? m.period / ratio : m.period);
  }
  const result = new AudioBuffer({ length, numberOfChannels: channels.length, sampleRate: rate });
  out.forEach((data, ch) => {
    for (let i = 0; i < length; i++) if (weight[i] > 0.05) data[i] /= weight[i];
    result.copyToChannel(data, ch);
  });
  return { buffer: result, voiced: voicedFrames > 0 };
}

// Cut rumble below the voice and turn down the gaps between phrases.
export async function cleanNoise(buffer, amount = 0.8) {
  const ctx = new OfflineAudioContext(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = 80;
  source.connect(highpass).connect(ctx.destination);
  source.start();
  const out = await ctx.startRendering();
  const frame = Math.round(buffer.sampleRate * 0.01);
  const levels = [];
  const first = out.getChannelData(0);
  for (let i = 0; i < out.length; i += frame) {
    let sum = 0;
    const end = Math.min(out.length, i + frame);
    for (let j = i; j < end; j++) sum += first[j] * first[j];
    levels.push(Math.sqrt(sum / (end - i)));
  }
  const floor = [...levels].sort((a, b) => a - b)[Math.floor(levels.length * 0.1)] || 0;
  const loudest = Math.max(...levels);
  // Never gate above a tenth of the loudest part, so a take with no gaps is left alone.
  const threshold = Math.min(floor * 3, loudest * 0.1);
  const gains = levels.map((l) => (l > threshold ? 1 : 1 - amount * 0.95));
  // Open a little early and close slowly, so word edges survive.
  for (let i = 0; i < gains.length - 2; i++) gains[i] = Math.max(gains[i], gains[i + 1], gains[i + 2]);
  for (let i = 1; i < gains.length; i++) gains[i] = Math.max(gains[i], gains[i - 1] * 0.8);
  for (let ch = 0; ch < out.numberOfChannels; ch++) {
    const data = out.getChannelData(ch);
    let g = gains[0];
    for (let i = 0; i < data.length; i++) {
      g += (gains[Math.floor(i / frame)] - g) * 0.01;
      data[i] *= g;
    }
  }
  return out;
}
