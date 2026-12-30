// Note-by-note pitch correction: find the sung notes in a recording, and move only the ones that were changed.
import { retune, detectPitch, hzToMidi } from './pitch.js';
import { monoOf, toBuffer, channelsOf } from './dsp.js';

const HOP = 0.01;
const pause = () => new Promise((r) => setTimeout(r));
const middle = (values) => [...values].sort((a, b) => a - b)[values.length >> 1];

// The pitch every 10 ms (0 where there is none), and the notes it makes up.
export async function findNotes(buffer, onProgress = () => {}) {
  // Pitch is found just as well, and much faster, at about 16 kHz.
  const factor = Math.max(1, Math.round(buffer.sampleRate / 16000));
  const rate = buffer.sampleRate / factor;
  const full = monoOf(buffer);
  const data = new Float32Array(Math.floor(full.length / factor));
  for (let i = 0; i < data.length; i++) {
    let sum = 0;
    for (let j = 0; j < factor; j++) sum += full[i * factor + j];
    data[i] = sum / factor;
  }
  const size = 1024;
  const raw = new Float32Array(Math.floor(buffer.duration / HOP));
  for (let f = 0; f < raw.length; f++) {
    const at = Math.max(0, Math.min(data.length - size, Math.round(f * HOP * rate) - size / 2));
    const hz = detectPitch(data, rate, at, size);
    raw[f] = hz ? hzToMidi(hz) : 0;
    if (f % 200 === 199) { onProgress(f / raw.length); await pause(); }
  }
  // A short median removes single-frame octave slips.
  const frames = raw.map((v, i) => {
    const near = [...raw.subarray(Math.max(0, i - 2), i + 3)].filter(Boolean);
    return v && near.length > 2 ? middle(near) : 0;
  });
  return { frames, notes: segment(frames) };
}

function segment(frames) {
  const notes = [];
  let from = -1;
  let last = -1;
  let values = [];
  let away = 0;
  const close = () => {
    if (from >= 0 && last - from >= 7) notes.push({ start: from * HOP, end: (last + 1) * HOP, median: middle(values), shift: 0, flat: 0 });
    from = -1;
    values = [];
    away = 0;
  };
  for (let i = 0; i < frames.length; i++) {
    const v = frames[i];
    if (!v) {
      if (from >= 0 && i - last > 3) close();
      continue;
    }
    if (from >= 0 && Math.abs(v - middle(values.slice(-25))) > 0.8) {
      // A few frames in a row somewhere else: the singer has moved to another note.
      if (++away >= 4) {
        const next = i - 3;
        last = next - 1;
        close();
        for (let j = next; j <= i; j++) if (frames[j]) values.push(frames[j]);
        from = next;
        last = i;
      }
      continue;
    }
    away = 0;
    if (from < 0) from = i;
    last = i;
    values.push(v);
  }
  close();
  return notes;
}

export const changed = (notes) => notes.filter((n) => n.shift || n.flat);

// The semitones to add to a note heard at `midi`: the move, plus evening out its wobble.
export const correction = (note, midi) => {
  const off = note.median - midi;
  // Far from the note means the detector slipped an octave; leave the wobble alone there.
  return note.shift + (Math.abs(off) < 2.5 ? note.flat * off : 0);
};

// The recording with the changed notes moved. Everything else is kept sample for sample.
export async function applyNotes(base, notes) {
  const edits = changed(notes);
  if (!edits.length) return base;
  const rate = base.sampleRate;
  const fade = Math.round(rate * 0.012);
  const source = channelsOf(base);
  const out = source.map((d) => d.slice());
  // Notes that nearly touch are processed together.
  const groups = [];
  for (const note of [...edits].sort((a, b) => a.start - b.start)) {
    const group = groups[groups.length - 1];
    if (group && note.start - group.end < 0.15) { group.notes.push(note); group.end = note.end; } else groups.push({ start: note.start, end: note.end, notes: [note] });
  }
  for (const group of groups) {
    const from = Math.max(0, Math.round((group.start - 0.1) * rate));
    const to = Math.min(base.length, Math.max(from + 8192, Math.round((group.end + 0.1) * rate)));
    const piece = toBuffer(source.map((d) => d.slice(from, to)), rate);
    const offset = from / rate;
    const { buffer } = await retune(piece, {
      glide: 0.6,
      shift: (midi, time) => {
        const t = time + offset;
        const note = group.notes.find((n) => t >= n.start - 0.02 && t <= n.end + 0.02);
        return note ? correction(note, midi) : 0;
      }
    });
    // Cross-fade the moved notes into the untouched take.
    const mask = new Float32Array(buffer.length);
    for (const n of group.notes) {
      const a = Math.round(n.start * rate) - from - fade;
      const b = Math.round(n.end * rate) - from + fade;
      for (let i = Math.max(0, a); i < Math.min(mask.length, b); i++) mask[i] = Math.max(mask[i], Math.min(1, (i - a) / fade, (b - i) / fade));
    }
    out.forEach((data, ch) => {
      const moved = buffer.getChannelData(ch);
      for (let i = 0; i < mask.length && from + i < data.length; i++) data[from + i] += (moved[i] - data[from + i]) * mask[i];
    });
  }
  return toBuffer(out, rate);
}
