// The effects rack. Every knob is stored as 0..1; each effect maps it to real units.
import { uid } from './model.js';

const pct = (v) => `${Math.round(v * 100)}%`;
const dbText = (v) => `${v >= 0.5 ? '+' : ''}${Math.round((v - 0.5) * 24)} dB`;
const hz = (v) => 60 * 250 ** v;
const hzText = (v) => (hz(v) < 1000 ? `${Math.round(hz(v))} Hz` : `${(hz(v) / 1000).toFixed(1)} kHz`);
const DIVISIONS = { '1/4': 1, '3/16': 0.75, '1/8': 0.5, '1/16': 0.25 };

// knobs: [key, label, default, format]. main: the first knob is drawn as a large line. pedal: painted card.
export const EFFECTS = {
  reverb: { name: 'Reverb', hue: '#ff6a13', main: 'mix', select: ['type', 'Type', ['Room', 'Hall', 'Spring']], knobs: [['mix', 'Mix', 0.25, pct], ['size', 'Size', 0.5, pct], ['tone', 'Tone', 0.65, pct]] },
  overdrive: { name: 'Overdrive', hue: '#1fc16b', pedal: true, knobs: [['drive', 'Drive', 0.4, pct], ['tone', 'Tone', 0.6, pct], ['volume', 'Volume', 0.7, pct]] },
  filter: { name: 'Auto filter', hue: '#2f95ff', select: ['mode', 'Filter mode', ['LPF', 'HPF', 'BPF']], knobs: [['frequency', 'Frequency', 0.6, hzText], ['resonance', 'Resonance', 0.2, pct], ['depth', 'LFO depth', 0.3, pct], ['rate', 'LFO rate', 0.3, (v) => `${(0.1 + v * v * 8).toFixed(1)} Hz`]] },
  chorus: { name: 'Chorus', hue: '#22d3e0', main: 'depth', knobs: [['depth', 'Depth', 0.5, pct], ['speed', 'Speed', 0.35, pct], ['mix', 'Mix', 0.5, pct]] },
  delay: { name: 'Echo', hue: '#b400ff', select: ['time', 'Time', Object.keys(DIVISIONS)], knobs: [['feedback', 'Repeats', 0.36, pct], ['mix', 'Mix', 0.25, pct]] },
  eq: { name: 'EQ', hue: '#ffb014', knobs: [['low', 'Low', 0.5, dbText], ['mid', 'Mid', 0.5, dbText], ['high', 'High', 0.5, dbText]] },
  comp: { name: 'Compressor', hue: '#f02d1e', knobs: [['amount', 'Amount', 0.4, pct], ['gain', 'Gain', 0.2, pct]] },
  tremolo: { name: 'Tremolo', hue: '#ff3f8e', pedal: true, knobs: [['depth', 'Depth', 0.6, pct], ['rate', 'Rate', 0.45, (v) => `${(1 + v * 11).toFixed(1)} Hz`]] },
  crush: { name: 'Bit crush', hue: '#9aa4b2', knobs: [['bits', 'Crush', 0.5, pct], ['mix', 'Mix', 0.6, pct]] }
};

export function newEffect(type, values = {}) {
  const def = EFFECTS[type];
  const p = Object.fromEntries(def.knobs.map(([key, , value]) => [key, value]));
  if (def.select) p[def.select[0]] = def.select[2][0];
  return { id: uid(), type, on: true, p: { ...p, ...values } };
}

const ONE_STYLES = ['Polish', 'Warm', 'Space', 'Dirt', 'Small speaker'];
EFFECTS.deesser = { name: 'De-Esser', hue: '#22d3e0', knobs: [['amount', 'Amount', 0.5, pct], ['frequency', 'Frequency', 0.5, (v) => `${(3 + v * 7).toFixed(1)} kHz`]] };
EFFECTS.gate = { name: 'Noise Gate', hue: '#8ddc4a', knobs: [['threshold', 'Threshold', 0.35, (v) => `${Math.round(-60 + v * 40)} dB`], ['speed', 'Release', 0.5, pct]] };
EFFECTS.phaser = { name: 'Phaser', hue: '#7a7bff', main: 'depth', knobs: [['depth', 'Depth', 0.6, pct], ['rate', 'Rate', 0.25, (v) => `${(0.05 + v * v * 4).toFixed(2)} Hz`], ['mix', 'Mix', 0.6, pct]] };
EFFECTS.widen = { name: 'Widener', hue: '#4ad7ff', main: 'width', knobs: [['width', 'Width', 0.5, pct]] };
EFFECTS.one = { name: 'One Knob', hue: '#ffffff', main: 'amount', select: ['style', 'Style', ONE_STYLES], knobs: [['amount', 'Amount', 0.5, pct]] };

export const FX_GROUPS = {
  Vocal: {
    'Clean vocal': [['eq', { low: 0.38, high: 0.62 }], ['comp', { amount: 0.45 }], ['reverb', { type: 'Room', mix: 0.16 }]],
    'Podcast voice': [['gate', {}], ['eq', { low: 0.42, mid: 0.56 }], ['deesser', {}], ['comp', { amount: 0.55, gain: 0.3 }]],
    'Pop lead': [['eq', { low: 0.36, high: 0.68 }], ['deesser', { amount: 0.55 }], ['comp', { amount: 0.55 }], ['delay', { time: '1/8', mix: 0.12 }], ['reverb', { type: 'Hall', mix: 0.18 }]],
    'Rap upfront': [['gate', {}], ['one', { style: 'Polish', amount: 0.65 }]],
    'Radio voice': [['filter', { mode: 'BPF', frequency: 0.58, resonance: 0.15, depth: 0 }], ['overdrive', { drive: 0.35, tone: 0.8 }]],
    'Stadium': [['comp', { amount: 0.4 }], ['delay', { time: '1/4', feedback: 0.4, mix: 0.22 }], ['reverb', { type: 'Hall', mix: 0.42, size: 0.9 }]],
    'Telephone': [['one', { style: 'Small speaker', amount: 0.9 }]],
    'Doubler': [['chorus', { depth: 0.3, speed: 0.2, mix: 0.7 }], ['widen', { width: 0.6 }]],
    'Whisper room': [['eq', { high: 0.72 }], ['comp', { amount: 0.7, gain: 0.35 }], ['reverb', { type: 'Room', mix: 0.22 }]],
    'Under water': [['filter', { mode: 'LPF', frequency: 0.42, resonance: 0.3, depth: 0.2 }], ['chorus', { mix: 0.6 }], ['reverb', { type: 'Hall', mix: 0.3 }]]
  },
  Guitar: {
    'Jazz guitar': [['reverb', { type: 'Spring', mix: 0.18 }], ['overdrive', { drive: 0.22, tone: 0.45 }], ['chorus', { depth: 0.45, mix: 0.35 }]],
    'Crunch amp': [['overdrive', { drive: 0.6, tone: 0.55, volume: 0.6 }], ['eq', { mid: 0.62 }], ['reverb', { type: 'Room', mix: 0.12 }]],
    'High gain': [['gate', { threshold: 0.4 }], ['overdrive', { drive: 0.95, tone: 0.6, volume: 0.5 }], ['eq', { low: 0.6, mid: 0.4, high: 0.58 }]],
    'Surf spring': [['tremolo', { depth: 0.5, rate: 0.5 }], ['reverb', { type: 'Spring', mix: 0.42 }]],
    'Funk wah': [['filter', { mode: 'BPF', frequency: 0.5, resonance: 0.4, depth: 0.6, rate: 0.5 }], ['comp', { amount: 0.6, gain: 0.3 }]],
    'Phase clean': [['phaser', {}], ['reverb', { type: 'Room', mix: 0.14 }]]
  },
  Bass: {
    'Bass boost': [['eq', { low: 0.78, mid: 0.45 }], ['comp', { amount: 0.55, gain: 0.3 }]],
    'Bass grit': [['overdrive', { drive: 0.45, tone: 0.35, volume: 0.6 }], ['comp', { amount: 0.5, gain: 0.2 }]],
    'Round bass': [['filter', { mode: 'LPF', frequency: 0.55, resonance: 0.05, depth: 0 }], ['comp', { amount: 0.6, gain: 0.3 }]]
  },
  Drums: {
    'Punchy drums': [['eq', { low: 0.62, mid: 0.45, high: 0.6 }], ['comp', { amount: 0.6, gain: 0.3 }]],
    'Drum room': [['comp', { amount: 0.4 }], ['reverb', { type: 'Room', mix: 0.24, size: 0.6 }]],
    'Crushed kit': [['crush', { bits: 0.45, mix: 0.6 }], ['comp', { amount: 0.7, gain: 0.25 }]]
  },
  Creative: {
    'Big hall': [['comp', { amount: 0.3 }], ['reverb', { type: 'Hall', mix: 0.5, size: 0.9 }]],
    'Lo-fi tape': [['filter', { mode: 'LPF', frequency: 0.72, depth: 0.04 }], ['crush', { bits: 0.35, mix: 0.45 }], ['reverb', { type: 'Room', mix: 0.14 }]],
    Dreamy: [['chorus', {}], ['delay', { time: '3/16', mix: 0.3 }], ['reverb', { type: 'Hall', mix: 0.35, size: 0.8 }]],
    'Wide synth': [['chorus', { depth: 0.7, mix: 0.6 }], ['eq', { high: 0.62 }], ['delay', { time: '1/8', mix: 0.18 }]],
    'Pulse gate': [['tremolo', { depth: 1, rate: 0.6 }], ['delay', { time: '3/16', mix: 0.28 }]],
    'Space echo': [['delay', { time: '3/16', feedback: 0.65, mix: 0.45 }], ['phaser', { mix: 0.4 }], ['reverb', { type: 'Hall', mix: 0.3 }]],
    'Old radio': [['one', { style: 'Small speaker', amount: 0.7 }], ['crush', { bits: 0.3, mix: 0.35 }]],
    'Warm glue': [['one', { style: 'Warm', amount: 0.6 }]]
  }
};
export const FX_PRESETS = Object.assign({}, ...Object.values(FX_GROUPS));

export const presetRack = (name) => (FX_PRESETS[name] || []).map(([type, values]) => newEffect(type, values));

const impulses = new WeakMap();
function impulse(ctx, type, size) {
  let cache = impulses.get(ctx);
  if (!cache) impulses.set(ctx, (cache = new Map()));
  const key = `${type}${Math.round(size * 10)}`;
  if (cache.has(key)) return cache.get(key);
  // Long reverb tails are the heaviest thing in the mix, so they stop at 2.4 seconds.
  const seconds = Math.min(2.4, (type === 'Room' ? 0.3 : type === 'Spring' ? 0.6 : 1) * (0.6 + size * 3));
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  let seed = 9871;
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      seed = (seed * 16807) % 2147483647;
      // A spring rings in short repeats.
      const ring = type === 'Spring' ? 0.35 + 0.65 * Math.abs(Math.sin((i / ctx.sampleRate) * Math.PI * (28 + ch * 3))) ** 6 : 1;
      d[i] = ((seed / 2147483647) * 2 - 1) * (1 - i / len) ** 3 * ring;
    }
  }
  cache.set(key, buf);
  return buf;
}

const curve = (fn) => {
  const c = new Float32Array(2049);
  for (let i = 0; i < c.length; i++) c[i] = fn(i / 1024 - 1);
  return c;
};

// Returns { input, output, update(p, bpm, instant), stop() }.
export function createEffect(ctx, type) {
  const input = ctx.createGain();
  const output = ctx.createGain();
  const oscillators = [];
  let fresh = true;
  const set = (param, value) => {
    if (fresh) param.value = value;
    else param.setTargetAtTime(value, ctx.currentTime, 0.02);
  };
  const filter = (kind, freq) => {
    const f = ctx.createBiquadFilter();
    f.type = kind;
    f.frequency.value = freq;
    return f;
  };
  const gain = (value = 1) => {
    const g = ctx.createGain();
    g.gain.value = value;
    return g;
  };
  const lfo = (freq) => {
    const o = ctx.createOscillator();
    o.frequency.value = freq;
    const depth = gain(0);
    o.connect(depth);
    o.start();
    oscillators.push(o);
    return { o, depth };
  };
  // Dry and wet paths for effects that blend.
  const blend = (wetIn, wetOut) => {
    const dry = gain();
    const wet = gain(0);
    input.connect(dry).connect(output);
    input.connect(wetIn);
    wetOut.connect(wet).connect(output);
    return { dry, wet };
  };
  let update;

  if (type === 'reverb') {
    const conv = ctx.createConvolver();
    const tone = filter('lowpass', 6000);
    conv.connect(tone);
    const mix = blend(conv, tone);
    let loaded = '';
    update = (p) => {
      const key = `${p.type}${Math.round(p.size * 10)}`;
      if (key !== loaded) { conv.buffer = impulse(ctx, p.type, p.size); loaded = key; }
      set(tone.frequency, 800 * 20 ** p.tone);
      set(mix.wet.gain, p.mix * 1.4);
      set(mix.dry.gain, 1 - p.mix * 0.5);
    };
  } else if (type === 'overdrive') {
    const shaper = ctx.createWaveShaper();
    const tone = filter('lowpass', 8000);
    input.connect(shaper).connect(tone).connect(output);
    let drive = -1;
    update = (p) => {
      if (p.drive !== drive) {
        drive = p.drive;
        const k = 1 + drive * 30;
        shaper.curve = curve((x) => Math.tanh(k * x) / Math.tanh(k));
      }
      set(tone.frequency, 700 * 22 ** p.tone);
      set(output.gain, p.volume * (1.2 - p.drive * 0.5));
    };
  } else if (type === 'filter') {
    const f = filter('lowpass', 1000);
    input.connect(f).connect(output);
    const mod = lfo(1);
    mod.depth.connect(f.detune);
    update = (p) => {
      f.type = p.mode === 'HPF' ? 'highpass' : p.mode === 'BPF' ? 'bandpass' : 'lowpass';
      set(f.frequency, hz(p.frequency));
      set(f.Q, 0.7 + p.resonance * 14);
      set(mod.o.frequency, 0.1 + p.rate * p.rate * 8);
      set(mod.depth.gain, p.depth * 3600);
    };
  } else if (type === 'chorus') {
    const merge = gain(0.7);
    const mods = [0.014, 0.021].map((time, i) => {
      const delay = ctx.createDelay(0.1);
      delay.delayTime.value = time;
      const pan = ctx.createStereoPanner();
      pan.pan.value = i ? 0.8 : -0.8;
      delay.connect(pan).connect(merge);
      input.connect(delay);
      const mod = lfo(0.5 + i * 0.13);
      mod.depth.connect(delay.delayTime);
      return mod;
    });
    const dry = gain();
    const wet = gain(0);
    input.connect(dry).connect(output);
    merge.connect(wet).connect(output);
    update = (p) => {
      mods.forEach((m, i) => {
        set(m.o.frequency, 0.1 + p.speed * 3 + i * 0.13);
        set(m.depth.gain, p.depth * 0.008);
      });
      set(wet.gain, p.mix);
      set(dry.gain, 1 - p.mix * 0.4);
    };
  } else if (type === 'delay') {
    const delay = ctx.createDelay(2);
    const feedback = gain(0.3);
    const damp = filter('lowpass', 3500);
    delay.connect(damp).connect(feedback).connect(delay);
    const mix = blend(delay, damp);
    update = (p, bpm) => {
      set(delay.delayTime, Math.min(2, (60 / bpm) * (DIVISIONS[p.time] || 0.75)));
      set(feedback.gain, p.feedback * 0.85);
      set(mix.wet.gain, p.mix);
    };
  } else if (type === 'eq') {
    const low = filter('lowshelf', 200);
    const mid = filter('peaking', 1200);
    const high = filter('highshelf', 4500);
    input.connect(low).connect(mid).connect(high).connect(output);
    update = (p) => {
      set(low.gain, (p.low - 0.5) * 24);
      set(mid.gain, (p.mid - 0.5) * 24);
      set(high.gain, (p.high - 0.5) * 24);
    };
  } else if (type === 'comp') {
    const comp = ctx.createDynamicsCompressor();
    input.connect(comp).connect(output);
    update = (p) => {
      set(comp.threshold, -40 * p.amount);
      set(comp.ratio, 1 + 9 * p.amount);
      set(output.gain, 1 + p.gain);
    };
  } else if (type === 'tremolo') {
    const amp = gain(1);
    input.connect(amp).connect(output);
    const mod = lfo(5);
    mod.depth.connect(amp.gain);
    update = (p) => {
      set(mod.o.frequency, 1 + p.rate * 11);
      set(mod.depth.gain, p.depth * 0.5);
      set(amp.gain, 1 - p.depth * 0.5);
    };
  } else if (type === 'gate' || type === 'deesser') {
    // Both listen to the signal with an envelope follower that drives a parameter at audio rate.
    const listen = gain(8);
    const rectify = ctx.createWaveShaper();
    rectify.curve = curve((x) => Math.abs(x));
    const smooth = filter('lowpass', 30);
    smooth.Q.value = 0.5;
    const decide = ctx.createWaveShaper();
    listen.connect(rectify).connect(smooth).connect(decide);
    if (type === 'gate') {
      const amp = gain(0);
      input.connect(amp).connect(output);
      input.connect(listen);
      decide.connect(amp.gain);
      let threshold = -1;
      update = (p) => {
        if (p.threshold !== threshold) {
          threshold = p.threshold;
          const open = Math.min(0.95, 8 * 10 ** ((-60 + threshold * 40) / 20) * 0.6);
          decide.curve = curve((x) => (x <= 0 ? 0 : Math.min(1, Math.max(0, (x - open * 0.75) / (open * 0.25)))));
        }
        set(smooth.frequency, 45 - p.speed * 38);
      };
    } else {
      const shelf = filter('highshelf', 6000);
      const sense = filter('highpass', 5000);
      input.connect(shelf).connect(output);
      input.connect(sense).connect(listen);
      const depth = gain(0);
      decide.curve = curve((x) => Math.min(1, Math.max(0, (x - 0.12) * 3)));
      decide.connect(depth).connect(shelf.gain);
      update = (p) => {
        const freq = 3000 + p.frequency * 7000;
        set(shelf.frequency, freq);
        set(sense.frequency, freq * 0.85);
        set(depth.gain, -20 * p.amount);
      };
    }
  } else if (type === 'phaser') {
    const stages = [300, 600, 1200, 2400].map((f) => filter('allpass', f));
    stages.reduce((a, b) => (a.connect(b), b));
    const mix = blend(stages[0], stages[3]);
    const mod = lfo(0.3);
    for (const stage of stages) mod.depth.connect(stage.detune);
    update = (p) => {
      set(mod.o.frequency, 0.05 + p.rate * p.rate * 4);
      set(mod.depth.gain, p.depth * 2400);
      set(mix.wet.gain, p.mix);
      set(mix.dry.gain, 1 - p.mix * 0.5);
    };
  } else if (type === 'widen') {
    // A few milliseconds of delay on one side, above the bass, spreads the sound across the speakers.
    const delay = ctx.createDelay(0.05);
    delay.delayTime.value = 0.013;
    const high = filter('highpass', 300);
    const sides = [-1, 1].map((side) => { const pan = ctx.createStereoPanner(); pan.pan.value = side; pan.connect(output); return pan; });
    const amount = [gain(0), gain(0)];
    input.connect(output);
    input.connect(high).connect(delay);
    delay.connect(amount[0]).connect(sides[0]);
    delay.connect(amount[1]).connect(sides[1]);
    update = (p) => {
      set(amount[0].gain, p.width * 0.7);
      set(amount[1].gain, -p.width * 0.7);
    };
  } else if (type === 'one') {
    const low = filter('lowshelf', 180);
    const mid = filter('peaking', 1500);
    const high = filter('highshelf', 5000);
    const cut = filter('highpass', 20);
    const top = filter('lowpass', 20000);
    const shaper = ctx.createWaveShaper();
    const glue = ctx.createDynamicsCompressor();
    const room = ctx.createConvolver();
    const send = gain(0);
    input.connect(cut).connect(low).connect(mid).connect(high).connect(top).connect(shaper).connect(glue).connect(output);
    glue.connect(send).connect(room).connect(output);
    let shape = '';
    update = (p) => {
      const a = p.amount;
      const s = p.style;
      set(cut.frequency, s === 'Small speaker' ? 20 + 500 * a : s === 'Polish' ? 20 + 70 * a : 20);
      set(top.frequency, s === 'Small speaker' ? 20000 - 16500 * a : s === 'Warm' ? 20000 - 11000 * a : 20000);
      set(low.gain, s === 'Warm' ? 5 * a : s === 'Polish' ? -2 * a : 0);
      set(mid.gain, s === 'Small speaker' ? 8 * a : s === 'Polish' ? 2 * a : 0);
      set(high.gain, s === 'Polish' ? 6 * a : s === 'Warm' ? -2 * a : s === 'Space' ? 3 * a : 0);
      set(glue.threshold, -30 * a * (s === 'Space' ? 0.4 : 1));
      set(glue.ratio, 1 + 4 * a);
      set(send.gain, s === 'Space' ? a * 1.1 : s === 'Polish' ? a * 0.18 : 0);
      if (s === 'Space' || s === 'Polish') room.buffer ||= impulse(ctx, 'Hall', 0.55);
      const drive = s === 'Dirt' ? 1 + 24 * a : s === 'Warm' ? 1 + 3 * a : 1;
      const next = `${s}${Math.round(a * 20)}`;
      if (next !== shape) {
        shape = next;
        shaper.curve = drive > 1.01 ? curve((x) => Math.tanh(drive * x) / Math.tanh(drive)) : null;
      }
      set(output.gain, s === 'Dirt' ? 1 - 0.45 * a : 1);
    };
  } else {
    const shaper = ctx.createWaveShaper();
    const mix = blend(shaper, shaper);
    let bits = -1;
    update = (p) => {
      if (p.bits !== bits) {
        bits = p.bits;
        const steps = 2 ** Math.round(7 - bits * 5.5);
        shaper.curve = curve((x) => Math.round(x * steps) / steps);
      }
      set(mix.wet.gain, p.mix);
      set(mix.dry.gain, 1 - p.mix);
    };
  }

  return {
    input, output,
    update(p, bpm) { update(p, bpm); fresh = false; },
    stop() {
      oscillators.forEach((o) => o.stop());
      input.disconnect();
      output.disconnect();
    }
  };
}
