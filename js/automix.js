// AutoMix: listen to each track on its own, then set faders and panning by the part it plays.
import { renderMix } from './engine.js';
import { PRESETS } from './sound.js';

// Loudness of the parts that are actually playing, so rests do not count as quiet.
function loudness(buffer) {
  const data = buffer.getChannelData(0);
  const other = buffer.getChannelData(1);
  const frame = 4410;
  const levels = [];
  for (let at = 0; at < data.length; at += frame) {
    let sum = 0;
    for (let i = at; i < Math.min(data.length, at + frame); i++) sum += (data[i] * data[i] + other[i] * other[i]) / 2;
    levels.push(sum / frame);
  }
  const top = Math.max(...levels);
  const playing = levels.filter((l) => l > top / 100);
  return Math.sqrt(playing.reduce((a, b) => a + b, 0) / (playing.length || 1));
}

function role(t) {
  if (t.type === 'drum') return 'drums';
  if (t.type === 'audio') return 'voice';
  if (t.type === 'sampler') return 'other';
  const group = PRESETS[t.sound]?.group.replace('Recorded · ', '');
  if (group === 'Bass') return 'bass';
  if (['Pads', 'Strings', 'Ensemble', 'Synth pad'].includes(group)) return 'bed';
  return 'other';
}
const TARGET = { drums: -17, bass: -19, voice: -17, bed: -25, other: -22 };

export async function autoMix(project, buffers) {
  const result = [];
  let side = -1;
  for (const t of project.tracks) {
    if (!t.clips.length) continue;
    const alone = { ...project, master: { preset: 'off', intensity: 0, gain: 0, vol: 1 }, tracks: [{ ...t, vol: 0.7, pan: 0, mute: false, solo: false, auto: {} }] };
    const level = loudness(await renderMix(alone, buffers));
    if (level < 1e-4) continue;
    const kind = role(t);
    // Fader gain is vol squared.
    const vol = Math.min(1, Math.max(0.15, 0.7 * Math.sqrt(10 ** (TARGET[kind] / 20) / level)));
    let pan = 0;
    if (kind === 'other' || kind === 'bed') { pan = side * (kind === 'bed' ? 0.12 : 0.28); side = -side; }
    result.push({ id: t.id, vol: Math.round(vol * 100) / 100, pan });
  }
  if (!result.length) throw new Error('Add some clips first, then AutoMix can balance them.');
  return result;
}
