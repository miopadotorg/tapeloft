// Vocal processing on recordings: AutoPitch styles, voice changer and harmonies.
import { retune, harmonyShift } from './pitch.js';
import { inKey } from './model.js';
import { transpose, channelsOf, toBuffer } from './dsp.js';

const tune = (buffer, key, strength, glide) => retune(buffer, {
  shift: (midi) => {
    let best = Math.round(midi);
    for (const n of [best, best - 1, best + 1, best - 2, best + 2]) if (inKey(key, n)) { best = n; break; }
    return (best - midi) * strength;
  },
  glide
});

// Lay several takes on top of each other: [buffer, level].
function blend(layers) {
  const [first] = layers[0];
  const out = channelsOf(first).map(() => new Float32Array(first.length));
  for (const [buffer, level] of layers) {
    channelsOf(buffer).forEach((data, ch) => {
      for (let i = 0; i < data.length && i < first.length; i++) out[ch][i] += data[i] * level;
    });
  }
  let peak = 0;
  for (const data of out) for (const v of data) peak = Math.max(peak, Math.abs(v));
  if (peak > 0.98) for (const data of out) for (let i = 0; i < data.length; i++) data[i] *= 0.98 / peak;
  return toBuffer(out, first.sampleRate);
}

const harmony = (buffer, key, steps) => retune(buffer, { shift: harmonyShift(key, steps), glide: 0.6 });

export const AUTOPITCH = {
  natural: { name: 'Natural', text: 'Gentle correction', run: (b, key) => tune(b, key, 0.5, 0.15) },
  classic: { name: 'Classic', text: 'Clearly in tune', run: (b, key) => tune(b, key, 0.85, 0.35) },
  hard: { name: 'Hard tune', text: 'Snaps between notes', run: (b, key) => tune(b, key, 1, 1) },
  duet: {
    name: 'Duet', text: 'A third above',
    run: async (b, key) => {
      const main = await tune(b, key, 0.85, 0.4);
      const up = await harmony(b, key, 2);
      return { buffer: blend([[main.buffer, 0.85], [up.buffer, 0.5]]), voiced: main.voiced };
    }
  },
  choir: {
    name: 'Choir', text: 'Third, fifth and low octave',
    run: async (b, key) => {
      const main = await tune(b, key, 0.85, 0.4);
      const parts = [];
      for (const steps of [2, 4, -7]) parts.push([(await harmony(b, key, steps)).buffer, 0.34]);
      return { buffer: blend([[main.buffer, 0.75], ...parts]), voiced: main.voiced };
    }
  },
  shine: {
    name: 'Shine', text: 'Quiet octave on top',
    run: async (b, key) => {
      const main = await tune(b, key, 0.85, 0.4);
      const up = await harmony(b, key, 7);
      return { buffer: blend([[main.buffer, 0.9], [up.buffer, 0.25]]), voiced: main.voiced };
    }
  },
  undertow: {
    name: 'Undertow', text: 'Low octave double',
    run: async (b, key) => {
      const main = await tune(b, key, 0.85, 0.4);
      const down = await harmony(b, key, -7);
      return { buffer: blend([[main.buffer, 0.8], [down.buffer, 0.5]]), voiced: main.voiced };
    }
  },
  soft: { name: 'Soft touch', text: 'Only what is clearly off', run: (b, key) => tune(b, key, 0.3, 0.08) },
  velvet: { name: 'Velvet', text: 'In tune, with slow slides', run: (b, key) => tune(b, key, 1, 0.06) },
  gospel: {
    name: 'Gospel', text: 'Third and fifth above, octave below',
    run: async (b, key) => {
      const main = await tune(b, key, 0.85, 0.4);
      const parts = [];
      for (const [steps, level] of [[2, 0.4], [4, 0.34], [-7, 0.3]]) parts.push([(await harmony(b, key, steps)).buffer, level]);
      return { buffer: blend([[main.buffer, 0.8], ...parts]), voiced: main.voiced };
    }
  },
  fifths: {
    name: 'Fifths', text: 'A fifth above and below',
    run: async (b, key) => {
      const main = await tune(b, key, 1, 0.7);
      return { buffer: blend([[main.buffer, 0.8], [(await harmony(b, key, 4)).buffer, 0.4], [(await harmony(b, key, -3)).buffer, 0.4]]), voiced: main.voiced };
    }
  },
  monks: {
    name: 'Monks', text: 'Two low voices underneath',
    run: async (b, key) => {
      const main = await tune(b, key, 0.9, 0.5);
      return { buffer: blend([[main.buffer, 0.55], [(await harmony(b, key, -7)).buffer, 0.6], [(await harmony(b, key, -10)).buffer, 0.35]]), voiced: main.voiced };
    }
  },
  sky: {
    name: 'Sky', text: 'High voices only',
    run: async (b, key) => {
      const up = await harmony(b, key, 7);
      return { buffer: blend([[up.buffer, 0.75], [(await harmony(b, key, 9)).buffer, 0.3]]), voiced: up.voiced };
    }
  },
  'tuned-phone': {
    name: 'Tuned phone', text: 'Hard tune through a phone',
    run: async (b, key) => {
      const main = await tune(b, key, 1, 1);
      return { buffer: await offline(main.buffer, (ctx, s) => band(ctx, s, 450, 3000)), voiced: main.voiced };
    }
  },
  android: {
    name: 'Android', text: 'Hard tune with a metallic edge',
    run: async (b, key) => {
      const main = await tune(b, key, 1, 1);
      return { buffer: await offline(main.buffer, (ctx, s) => ring(ctx, s, 110, 0.35)), voiced: main.voiced };
    }
  },
  crowd: {
    name: 'Crowd', text: 'Many of you at once',
    run: async (b, key) => {
      const main = await tune(b, key, 0.6, 0.2);
      // The same line a little late and a little out of tune, a few times over.
      const others = [];
      for (const [cents, late] of [[-14, 0.021], [11, 0.034], [-7, 0.047], [17, 0.012]]) {
        const one = await transpose(main.buffer, cents / 100);
        const shift = Math.round(late * b.sampleRate);
        others.push([toBuffer(channelsOf(one).map((d) => { const o = new Float32Array(b.length); o.set(d.subarray(0, Math.max(0, b.length - shift)), Math.min(shift, b.length)); return o; }), b.sampleRate), 0.36]);
      }
      return { buffer: blend([[main.buffer, 0.6], ...others]), voiced: main.voiced };
    }
  },
  robot: {
    name: 'Robot', text: 'Sings one note',
    run: async (b, key) => {
      const root = key.root < 0 ? 0 : key.root;
      return retune(b, { shift: (midi) => root + 12 * Math.round((midi - root) / 12) - midi, glide: 1 });
    }
  }
};

// Run a buffer through a small offline Web Audio graph.
async function offline(buffer, wire, tail = 0) {
  const ctx = new OfflineAudioContext(buffer.numberOfChannels, buffer.length + Math.round(tail * buffer.sampleRate), buffer.sampleRate);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  wire(ctx, source).connect(ctx.destination);
  source.start();
  return ctx.startRendering();
}

function ring(ctx, source, hz, mix) {
  const out = ctx.createGain();
  const dry = ctx.createGain();
  dry.gain.value = 1 - mix;
  const wet = ctx.createGain();
  wet.gain.value = 0;
  const osc = ctx.createOscillator();
  osc.frequency.value = hz;
  const depth = ctx.createGain();
  depth.gain.value = mix * 1.6;
  osc.connect(depth).connect(wet.gain);
  osc.start();
  source.connect(dry).connect(out);
  source.connect(wet).connect(out);
  return out;
}

function band(ctx, source, low, high) {
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = low;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = high;
  source.connect(hp).connect(lp);
  return lp;
}

// Replace the voice's buzz with noise but keep its shape, which sounds like whispering.
function whisper(buffer) {
  const frame = 256;
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  return toBuffer(channelsOf(buffer).map((data) => {
    const out = new Float32Array(data.length);
    for (let i = 1; i < data.length; i++) out[i] = data[i] - 0.95 * data[i - 1];
    let level = 0;
    for (let i = 0; i < out.length; i += frame) {
      let sum = 0;
      const end = Math.min(out.length, i + frame);
      for (let j = i; j < end; j++) sum += data[j] * data[j];
      const next = Math.sqrt(sum / (end - i));
      for (let j = i; j < end; j++) out[j] = out[j] * 2 + random() * (level + ((next - level) * (j - i)) / frame) * 0.9;
      level = next;
    }
    return out;
  }), buffer.sampleRate);
}

export const VOICES = {
  deep: { name: 'Deep', run: (b) => transpose(b, -4) },
  giant: { name: 'Giant', run: async (b) => offline(await transpose(b, -8), (ctx, s) => { const f = ctx.createBiquadFilter(); f.type = 'lowshelf'; f.frequency.value = 220; f.gain.value = 5; return s.connect(f); }) },
  bright: { name: 'Bright', run: (b) => transpose(b, 3) },
  tiny: { name: 'Tiny', run: (b) => transpose(b, 8) },
  robot: { name: 'Robot', run: (b) => offline(b, (ctx, s) => ring(ctx, s, 55, 0.85)) },
  alien: { name: 'Alien', run: async (b) => offline(await transpose(b, 5), (ctx, s) => ring(ctx, s, 190, 0.55)) },
  phone: { name: 'Telephone', run: (b) => offline(b, (ctx, s) => band(ctx, s, 450, 2800)) },
  whisper: { name: 'Whisper', run: async (b) => whisper(b) }
};

export const HARMONIES = [
  { id: 'third-up', name: 'Third above', steps: 2 },
  { id: 'fifth-up', name: 'Fifth above', steps: 4 },
  { id: 'third-down', name: 'Third below', steps: -2 },
  { id: 'octave-down', name: 'Octave below', steps: -7 },
  { id: 'octave-up', name: 'Octave above', steps: 7 }
];
export const makeHarmony = harmony;
