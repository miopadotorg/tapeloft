// Composite recording: record several passes over a loop, then keep the best bar from each.
import { uid } from './model.js';
import { app, buffers, edit, storeAudio } from './app.js';
import { channelsOf, toBuffer } from './dsp.js';
import { h } from './dom.js';
import { drawWave } from './timeline.js';

// Build one recording from the chosen take for each slice, with a short crossfade at every join.
function compose(takes, comp) {
  const [first] = takes;
  const length = first.length;
  const size = length / comp.length;
  const fade = Math.min(Math.round(first.sampleRate * 0.008), Math.floor(size / 2));
  const out = channelsOf(first).map(() => new Float32Array(length));
  comp.forEach((take, k) => {
    const from = Math.round(k * size);
    const to = Math.round((k + 1) * size);
    const lead = k && comp[k - 1] !== take ? fade : 0;
    const tail = k < comp.length - 1 && comp[k + 1] !== take ? fade : 0;
    channelsOf(takes[take]).forEach((data, ch) => {
      for (let i = Math.max(0, from - lead); i < Math.min(length, to + tail); i++) {
        let g = 1;
        if (lead && i < from + lead) g = (i - (from - lead)) / (2 * lead);
        if (tail && i >= to - tail) g = (to + tail - i) / (2 * tail);
        out[ch][i] += data[i] * g;
      }
    });
  });
  return toBuffer(out, first.sampleRate);
}

// Cut a recording made over a loop into equal passes. The last one is padded with silence.
export function splitPasses(buffer, seconds) {
  const size = Math.round(seconds * buffer.sampleRate);
  // A short tail after the last pass is the reaction time for pressing stop, not a take.
  const count = Math.floor(buffer.length / size) + (buffer.length % size > size * 0.15 ? 1 : 0);
  return Array.from({ length: Math.max(1, count) }, (_, i) => toBuffer(channelsOf(buffer).map((d) => {
    const pass = new Float32Array(size);
    pass.set(d.subarray(i * size, Math.min(d.length, (i + 1) * size)));
    return pass;
  }), buffer.sampleRate));
}

// The clip for a looped recording session: every pass is kept, the last full one is heard.
export async function takeClip(buffer, seconds, start, slices) {
  const passes = splitPasses(buffer, seconds);
  const takes = [];
  for (const pass of passes) {
    const id = uid();
    await storeAudio(id, pass);
    takes.push(id);
  }
  const best = buffer.length % passes[0].length > passes[0].length * 0.15 && passes.length > 1 ? passes.length - 2 : passes.length - 1;
  const comp = Array(slices).fill(best);
  const audioId = takes[best];
  return { id: uid(), type: 'audio', name: 'Takes', start, audioId, offset: 0, dur: passes[0].duration, gain: 1, fadeIn: 0, fadeOut: 0, takes, comp };
}

async function choose(c, slice, take) {
  const takes = c.takes.map((id) => buffers.get(id));
  if (takes.some((b) => !b)) return;
  const comp = slice === null ? c.comp.map(() => take) : c.comp.map((v, i) => (i === slice ? take : v));
  let audioId = c.takes[comp[0]];
  if (comp.some((v) => v !== comp[0])) {
    audioId = uid();
    await storeAudio(audioId, compose(takes, comp));
  }
  edit(() => { delete c.originalAudioId; c.comp = comp; c.audioId = audioId; }, { audio: true });
}

export function takeLanes(t, c) {
  const lanes = c.takes.map((id, take) => {
    const wave = h('canvas', { class: 'take-wave', width: 800, height: 34 });
    const buffer = buffers.get(id);
    if (buffer) {
      const g = wave.getContext('2d');
      g.fillStyle = t.color;
      drawWave(g, buffer, { width: 800, height: 34 });
    }
    return h('div', { class: 'take' },
      h('button', { class: 'pill small', 'aria-label': `Use all of take ${take + 1}`, onclick: () => choose(c, null, take) }, `Take ${take + 1}`),
      h('div', { class: 'take-body' }, wave, h('div', { class: 'slices' }, ...c.comp.map((chosen, slice) => h('button', {
        class: chosen === take ? 'on' : '', 'aria-pressed': String(chosen === take), 'aria-label': `Take ${take + 1}, part ${slice + 1}`,
        'data-take': take, 'data-slice': slice, onclick: () => choose(c, slice, take)
      })))));
  });
  return h('div', { class: 'takes' }, h('p', { class: 'meta' }, `${app.project.sig === 4 ? 'Tap a bar' : 'Tap a part'} in the take you like best.`), ...lanes);
}
