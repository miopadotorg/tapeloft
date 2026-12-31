// Autotune: moves a sung voice to the notes of the song's key. Everything here works on plain numbers, so
// that the worker (finished recordings) and the audio worklet (while you sing) share it.
export const STEPS = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] };
const LOW = 70; // Hz
const HIGH = 1000;
const LIVE_LOW = 80; // the lower the note, the longer it takes to recognise
const AHEAD = 0.6;
const HOP = 0.01; // seconds between looks at the pitch
const toMidi = (hz) => 69 + 12 * Math.log2(hz / 440);

// amount: how much of the way to the note (0 to 1). speed: how long it takes to get there, in seconds.
export const AUTOTUNE = {
  soft: { name: 'Soft', text: 'In tune, and still natural', amount: 0.8, speed: 0.08 },
  medium: { name: 'Medium', text: 'Clearly tuned, as in most pop', amount: 1, speed: 0.025 },
  hard: { name: 'Hard', text: 'Jumps from note to note, the famous effect', amount: 1, speed: 0 }
};

function nearest(key, midi) {
  if (key.root < 0) return Math.round(midi);
  let best = Math.round(midi);
  let distance = Infinity;
  for (let n = Math.floor(midi) - 2; n <= Math.ceil(midi) + 2; n++) {
    if (STEPS[key.scale].includes((((n - key.root) % 12) + 12) % 12) && Math.abs(n - midi) < distance) { best = n; distance = Math.abs(n - midi); }
  }
  return best;
}

// Decides the correction, in semitones, from one look at the pitch to the next.
export class Corrector {
  constructor({ key, amount, speed }) { Object.assign(this, { key, amount, speed, note: null, quiet: 1, moved: 0, by: 0, middle: 0 }); }

  // midi: the pitch sung now, or 0 for none. dt: seconds since the last look. centre: the middle of the
  // vibrato around now, where it is known; without it, what was sung just before has to do.
  step(midi, dt, centre = 0) {
    if (!midi) {
      this.quiet += dt;
      if (this.quiet > 0.08) { this.note = null; this.by = 0; }
      return this.by;
    }
    // A slide or a leap moves the middle at once, vibrato hardly at all.
    if (this.note === null || Math.abs(midi - this.middle) > 0.8) this.middle = midi;
    else this.middle += (midi - this.middle) * Math.min(1, dt / 0.08);
    this.quiet = 0;
    const heard = centre || this.middle;
    const near = nearest(this.key, heard);
    if (this.note === null) { this.note = near; this.moved = 0; }
    else if (near !== this.note) {
      // A wobble around the border between two notes is not a change of note.
      const closer = Math.abs(heard - this.note) - Math.abs(heard - near);
      this.moved = closer > 0.2 ? this.moved + dt : 0;
      if (this.moved > 0.015 || closer > 1.5) { this.note = near; this.moved = 0; }
    } else this.moved = 0;
    const wanted = (this.note - midi) * this.amount;
    this.by += (wanted - this.by) * (this.speed > 0 ? 1 - Math.exp(-dt / this.speed) : 1);
    return this.by;
  }
}

// Averages groups of `by` samples: enough of a filter for finding a pitch.
function thin(data, by) {
  const out = new Float32Array(Math.floor(data.length / by));
  for (let i = 0; i < out.length; i++) {
    let sum = 0;
    for (let j = 0; j < by; j++) sum += data[i * by + j];
    out[i] = sum / by;
  }
  return out;
}

// The time between repeats of the wave around `middle` (YIN), in samples, or 0 where there is no clear one.
function period(low, lowRate, middle, scratch, lowest = LOW, extra = 60) {
  const most = Math.floor(lowRate / lowest);
  const least = Math.max(2, Math.floor(lowRate / HIGH));
  const window = most + extra;
  const start = Math.round(middle - (window + most) / 2);
  if (start < 0 || start + window + most >= low.length) return 0;
  let energy = 0;
  for (let i = start; i < start + window; i++) energy += low[i] * low[i];
  if (energy / window < 4e-6) return 0;
  let sum = 0;
  scratch[0] = 1;
  for (let lag = 1; lag <= most; lag++) {
    let d = 0;
    for (let i = start, end = start + window; i < end; i++) { const x = low[i] - low[i + lag]; d += x * x; }
    sum += d;
    scratch[lag] = sum ? (d * lag) / sum : 1;
  }
  for (let lag = least; lag < most; lag++) {
    if (scratch[lag] > 0.18) continue;
    while (lag + 1 < most && scratch[lag + 1] < scratch[lag]) lag++;
    const a = scratch[lag - 1];
    const b = scratch[lag];
    const c = scratch[lag + 1];
    const shift = (a - c) / (2 * (a - 2 * b + c) || 1);
    return lag + (Math.abs(shift) < 1 ? shift : 0);
  }
  return 0;
}

// The same time, measured more closely in the full recording.
function closer(data, guess, middle, by) {
  const from = Math.max(2, Math.floor(guess - by));
  const to = Math.ceil(guess + by);
  const window = Math.round(Math.max(guess * 1.5, 300));
  const start = Math.round(middle - (window + guess) / 2);
  if (start < 0 || start + window + to + 1 >= data.length) return guess;
  let best = Infinity;
  let at = guess;
  let before = 0;
  let last = 0;
  let after = 0;
  const cost = (lag) => { let d = 0; for (let i = start; i < start + window; i++) { const x = data[i] - data[i + lag]; d += x * x; } return d; };
  for (let lag = from; lag <= to; lag++) { const d = cost(lag); if (d < best) { best = d; at = lag; } }
  before = cost(at - 1); last = best; after = cost(at + 1);
  const shift = (before - after) / (2 * (before - 2 * last + after) || 1);
  return at + (Math.abs(shift) < 1 ? shift : 0);
}

// The pitch every HOP seconds, as a note number with cents, 0 where nothing is sung.
export function followPitch(data, rate, onProgress) {
  const by = Math.max(1, Math.round(rate / 11025));
  const low = thin(data, by);
  const lowRate = rate / by;
  const scratch = new Float32Array(Math.ceil(lowRate / LOW) + 2);
  const count = Math.ceil(data.length / (rate * HOP));
  const found = new Float32Array(count);
  for (let f = 0; f < count; f++) {
    const middle = f * HOP * rate;
    const guess = period(low, lowRate, middle / by, scratch);
    if (guess) found[f] = toMidi(rate / closer(data, guess * by, middle, by));
    if (onProgress && f % 500 === 499) onProgress(f / count);
  }
  // A look or two that lands an octave away from its neighbours is a mistake; a hole that short is not a pause.
  const out = found.slice();
  for (let f = 2; f < count - 2; f++) {
    const around = [found[f - 2], found[f - 1], found[f + 1], found[f + 2]].filter(Boolean).sort((a, b) => a - b);
    if (around.length < 3) { if (around.length < 2) out[f] = 0; continue; }
    const usual = around[around.length >> 1];
    if (around.at(-1) - around[0] < 2 && Math.abs(found[f] - usual) > 4) out[f] = usual;
  }
  return out;
}

// The middle of the vibrato at every look: the average of what is sung close by, up to a leap or a pause.
function centres(pitches) {
  const reach = Math.round(0.09 / HOP);
  return pitches.map((midi, f) => {
    if (!midi) return 0;
    let sum = midi;
    let n = 1;
    for (const way of [-1, 1]) {
      for (let k = 1; k <= reach; k++) {
        const other = pitches[f + way * k];
        if (!other || Math.abs(other - pitches[f + way * (k - 1)]) > 0.7 || Math.abs(other - midi) > 1.3) break;
        sum += other;
        n++;
      }
    }
    return sum / n;
  });
}

// Re-spaces the repeats of the voice's wave, which moves the pitch and keeps the voice's colour (PSOLA).
export function tuneVoice(channels, rate, pitches, settings) {
  const { length } = channels[0];
  const mono = channels.length === 1 ? channels[0] : Float32Array.from(channels[0], (v, i) => (v + channels[1][i]) / 2);
  const hop = HOP * rate;
  const corrector = new Corrector(settings);
  const middles = centres(pitches);
  const by = pitches.map((midi, f) => corrector.step(midi, HOP, middles[f]));
  const look = (list, i) => list[Math.max(0, Math.min(list.length - 1, Math.round(i / hop)))];

  // One mark per repeat where something is sung, each as like the one before as can be; one per HOP elsewhere.
  const marks = [];
  for (let at = 0; at < length;) {
    const midi = look(pitches, at);
    const size = midi ? rate / (440 * 2 ** ((midi - 69) / 12)) : hop;
    marks.push({ at, size, by: midi ? look(by, at) : 0, sung: !!midi });
    let next = at + size;
    const half = Math.round(size / 2);
    if (midi && at > half && at + size * 1.6 + 2 < length) {
      let best = -Infinity;
      const a = Math.round(at);
      const reach = Math.max(1, Math.round(size * 0.08));
      const middle = Math.round(at + size);
      const score = (to) => { let s = 0; let e = 1e-9; for (let i = -half; i < half; i += 2) { const y = mono[to + i]; s += mono[a + i] * y; e += y * y; } return s / Math.sqrt(e); };
      let found = middle;
      for (let to = middle - reach; to <= middle + reach; to++) { const s = score(to); if (s > best) { best = s; found = to; } }
      const l = score(found - 1);
      const r = score(found + 1);
      const shift = (l - r) / (2 * (l - 2 * best + r) || 1);
      next = found + (at - a) + (Math.abs(shift) < 1 ? shift : 0);
    }
    next = Math.max(next, at + 16);
    marks.at(-1).gap = next - at; // to the next mark
    at = next;
  }

  const out = channels.map(() => new Float32Array(length));
  const weight = new Float32Array(length);
  // The gaps as sung keep every detail; the measured size is steadier, which strong tuning needs.
  const strict = settings.amount * Math.exp(-settings.speed / 0.03);
  let index = 0;
  for (let at = 0; at < length;) {
    while (index + 1 < marks.length && Math.abs(marks[index + 1].at - at) <= Math.abs(marks[index].at - at)) index++;
    const m = marks[index];
    const from = Math.max(0, Math.ceil(at - m.size));
    const to = Math.min(length - 1, Math.floor(at + m.size));
    const offset = m.at - at;
    const whole = Math.floor(offset);
    const f = offset - whole;
    // Between samples: a curve through the four around it.
    const w0 = f * (-0.5 + f * (1 - 0.5 * f));
    const w1 = 1 + f * f * (-2.5 + 1.5 * f);
    const w2 = f * (0.5 + f * (2 - 1.5 * f));
    const w3 = f * f * (-0.5 + 0.5 * f);
    for (let i = from; i <= to; i++) {
      const w = 0.5 + 0.5 * Math.cos((Math.PI * (i - at)) / m.size);
      const s = i + whole;
      if (s < 1 || s + 2 >= length) continue;
      weight[i] += w;
      for (let ch = 0; ch < channels.length; ch++) {
        const d = channels[ch];
        out[ch][i] += w * (d[s - 1] * w0 + d[s] * w1 + d[s + 1] * w2 + d[s + 2] * w3);
      }
    }
    at += Math.max(16, (m.gap + (m.size - m.gap) * strict) * 2 ** (-m.by / 12));
  }
  for (const data of out) for (let i = 0; i < length; i++) if (weight[i] > 0.05) data[i] /= weight[i];
  return out;
}

// For while you sing. Reads the sound a moment late, a little faster or slower than it comes in, and
// steps over (or repeats) one whole repeat of the wave when it runs out of room.
export class LiveTuner {
  constructor(rate, settings) {
    this.rate = rate;
    this.by = Math.max(1, Math.round(rate / 11025));
    this.ring = new Float32Array(1 << 14);
    this.low = new Float32Array(Math.ceil((2 * rate) / LOW / this.by) + 80);
    this.scratch = new Float32Array(Math.ceil(rate / this.by / LOW) + 2);
    this.sum = 0;
    this.write = 0;
    this.least = Math.round(rate * 0.002);
    this.delay = this.least + rate / 200;
    this.size = rate / 200;
    this.ratio = 1;
    this.next = 0;
    this.fade = 0;
    this.set(settings);
  }

  set(settings) { this.corrector = new Corrector(settings); }

  at(delay) {
    const p = this.write - 1 - delay;
    const i = Math.floor(p);
    const f = p - i;
    const mask = this.ring.length - 1;
    return this.ring[i & mask] * (1 - f) + this.ring[(i + 1) & mask] * f;
  }

  process(input, output) {
    const mask = this.ring.length - 1;
    for (let n = 0; n < input.length; n++) {
      this.ring[this.write & mask] = input[n];
      this.write++;
      this.sum += input[n];
      if (this.write % this.by === 0) {
        this.low.copyWithin(0, 1);
        this.low[this.low.length - 1] = this.sum / this.by;
        this.sum = 0;
      }
      this.delay += 1 - this.ratio;
      if (!this.fade) {
        // Too close to now, or a whole repeat behind: move by one repeat, blending the two.
        const jump = this.delay < this.least ? this.size : this.delay > this.least + this.size * 1.2 ? -this.size : 0;
        if (jump) { this.other = this.delay; this.delay += jump; this.fade = this.fadeOver = Math.max(32, Math.round(Math.min(this.size, this.rate * 0.004))); }
      }
      let v = this.at(Math.max(0, this.delay));
      if (this.fade) {
        this.other += 1 - this.ratio;
        const g = this.fade-- / this.fadeOver;
        v = v * (1 - g) + this.at(Math.max(0, this.other)) * g;
      }
      output[n] = v;
    }
    this.next -= input.length;
    if (this.next > 0) return;
    const every = Math.round(this.rate * 0.008);
    this.next += every;
    const lowRate = this.rate / this.by;
    const behind = (Math.floor(lowRate / LIVE_LOW) * 2) / 2 + 1; // the middle of the newest stretch long enough to look at
    const size = period(this.low, lowRate, this.low.length - 1 - behind, this.scratch, LIVE_LOW, 0) * this.by;
    let midi = 0;
    if (size) {
      this.size = size;
      midi = toMidi(this.rate / size);
      // That was a moment ago: carry on a pitch that is on its way up or down.
      const move = this.midi && Math.abs(midi - this.midi) < 1 ? midi - this.midi : 0;
      this.midi = midi;
      midi += move * AHEAD;
    } else this.midi = 0;
    this.ratio = 2 ** (this.corrector.step(midi, every / this.rate) / 12);
    if (!size) this.ratio = 1;
  }
}
