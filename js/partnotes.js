// Writes down what the parts of a split song play, as notes that can be edited: drums as hits on
// the drum machine, one-voice parts as a melody, and the rest as chords.
import { audioToNotes, channelsOf } from './dsp.js';
import { audioToChords } from './ai/chords.js';
import { splitDrums } from './finer.js';

const DRUMS = ['drums', 'kick', 'snare', 'cymbals'];
const SUNG = ['vocals', 'lead'];
const SOUNDS = { bass: 'gm-electric_bass_finger', guitar: 'gm-acoustic_guitar_steel', piano: 'gm-acoustic_grand_piano', music: 'gm-acoustic_grand_piano', other: 'gm-electric_piano_1', backing: 'choir', vocals: 'soft-lead', lead: 'soft-lead' };

// When something is hit in this sound, as [{ at, loud, rings }]: seconds, 0 to 1, and how much of it is
// left a tenth of a second later.
export function hits(buffer, { floor = 0.09, gap = 0.1 } = {}) {
  const size = Math.round(buffer.sampleRate * 0.005);
  const level = new Float32Array(Math.floor(buffer.length / size));
  for (const data of channelsOf(buffer)) {
    for (let w = 0; w < level.length; w++) {
      let sum = 0;
      for (let i = w * size; i < (w + 1) * size; i++) sum += data[i] * data[i];
      level[w] = Math.max(level[w], Math.sqrt(sum / size));
    }
  }
  const top = [...level].sort((a, b) => a - b)[Math.floor(level.length * 0.998)] || 0;
  if (top < 0.003) return [];
  const rise = level.map((v, i) => Math.log((v + 0.02 * top) / (Math.max(level[i - 1] || 0, level[i - 2] || 0) * 0.5 + (level[i - 3] || 0) * 0.5 + 0.02 * top)));
  const out = [];
  for (let i = 0; i < level.length; i++) {
    if (rise[i] < 0.55 || rise[i] < (rise[i - 1] || 0) || rise[i] < (rise[i + 1] || 0)) continue;
    let peak = 0;
    for (let k = i; k < Math.min(level.length, i + 6); k++) peak = Math.max(peak, level[k]);
    if (peak < floor * top) continue;
    const at = Math.max(0, (i - 2) * size) / buffer.sampleRate;
    const hit = { at, loud: Math.min(1, peak / top), rings: (level[i + 22] || 0) / peak };
    const last = out.at(-1);
    if (last && at - last.at < gap) { if (hit.loud > last.loud * 1.6) out[out.length - 1] = hit; } else out.push(hit);
  }
  return out;
}

// A bass plays one note at a time: of notes together keep the strongest, and end each at the next.
function oneAtATime(notes) {
  const out = [];
  for (const n of notes) {
    const last = out.at(-1);
    if (last && n.s < last.s + 0.12) { if (n.v > last.v) out[out.length - 1] = n; continue; }
    if (last && n.s < last.s + last.d) {
      if (n.v < last.v * 0.6) continue;
      last.d = n.s - last.s;
    }
    out.push({ ...n });
  }
  return out;
}

async function drumNotes(parts, bpm) {
  let named = Object.fromEntries(parts.map((p) => [p.id, p.buffer]));
  if (named.drums) { const [kick, snare, cymbals] = await splitDrums(named.drums); named = { kick, snare, cymbals }; }
  const notes = [];
  const add = (lane, h) => notes.push({ p: lane, s: (h.at * bpm) / 60, d: 0.25, v: Math.round((0.35 + 0.6 * h.loud) * 100) / 100 });
  if (named.kick) hits(named.kick, { floor: 0.2 }).forEach((h) => add(0, h));
  if (named.snare) hits(named.snare, { floor: 0.2 }).forEach((h) => add(1, h));
  if (named.cymbals) hits(named.cymbals).forEach((h) => add(h.rings > 0.55 ? (h.loud > 0.85 ? 8 : 4) : 3, h));
  return notes.sort((a, b) => a.s - b.s);
}

// parts: [{ id, name, color, buffer }]. Returns [{ type, sound, name, color, notes }], with times in beats
// from the start of the sound.
export async function partsToNotes(parts, bpm, onProgress = () => {}) {
  const out = [];
  const drums = parts.filter((p) => DRUMS.includes(p.id));
  const rest = parts.filter((p) => !DRUMS.includes(p.id));
  const total = rest.length + (drums.length ? 1 : 0);
  if (drums.length) {
    const notes = await drumNotes(drums, bpm);
    if (notes.length) out.push({ type: 'drum', sound: 'studio', name: 'Drums (notes)', color: drums[0].color, notes });
  }
  for (const part of rest) {
    const done = total - rest.length + rest.indexOf(part);
    onProgress(done / total);
    // One part that cannot be written down does not stop the others.
    const notes = await (SUNG.includes(part.id) ? audioToNotes(part.buffer, bpm) : audioToChords(part.buffer, bpm, (p) => onProgress((done + p) / total)))
      .then((found) => (part.id === 'bass' ? oneAtATime(found) : found))
      .catch((err) => { console.warn(err); return []; });
    if (notes.length) out.push({ type: 'synth', sound: SOUNDS[part.id], name: `${part.name} (notes)`, color: part.color, notes });
  }
  onProgress(1);
  return out;
}
