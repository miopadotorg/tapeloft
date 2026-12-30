// The sampler's built-in pad sounds, synthesized once so no sample files are shipped.
import { drum, voice } from './sound.js';
import { loadKit } from './sampled.js';

const hit = (lane, kit = 'studio') => [0.7, (ctx) => drum(ctx, ctx.destination, kit, lane, 0, 1)];
const tones = (preset, notes, length) => [length + 0.4, (ctx) => notes.forEach((p) => voice(ctx, ctx.destination, preset, p, 0, 0.8).release(length))];
const zap = [0.4, (ctx) => {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'square';
  o.frequency.setValueAtTime(1800, 0);
  o.frequency.exponentialRampToValueAtTime(90, 0.3);
  g.gain.setValueAtTime(0.25, 0);
  g.gain.exponentialRampToValueAtTime(0.001, 0.35);
  o.connect(g).connect(ctx.destination);
  o.start(0);
}];

const KIT = [
  hit(0), hit(1), hit(2), hit(3), hit(0, 'boom'), hit(7, 'lofi'), hit(4), hit(8),
  tones('epiano', [57, 60, 64], 0.5), tones('epiano', [53, 57, 60], 0.5), tones('epiano', [55, 60, 64], 0.5), tones('epiano', [55, 59, 62], 0.5),
  tones('sub', [33], 0.6), tones('sub', [29], 0.6), tones('bell', [81], 0.5), zap
];

let ready;
export function ensureKit(buffers) {
  // The drum pads use the recorded studio kit, so that has to be in first.
  ready ??= loadKit('studio').catch(() => {}).then(() => Promise.all(KIT.map(async ([seconds, play], i) => {
    const ctx = new OfflineAudioContext(1, Math.ceil(seconds * 44100), 44100);
    play(ctx);
    buffers.set(`kit-${i}`, await ctx.startRendering());
  })));
  return ready;
}
