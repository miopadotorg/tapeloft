// Listens to a song away from the page: its key, and its beats and the starts of its bars with the small "Beat This!" network (Institute of Computational
// Perception, JKU Linz, MIT; see LICENSE.txt), which ships with the app.
import { makeFft, hann } from '../../dsp.js';
import { noteStrengths, likelyKeys } from '../../keysense.js';
import { tf, start, file } from './engine.js';

const N = 1024;
const HOP = 441; // at 22050 Hz: 50 times a second
const MELS = 128;
const LOOK = 1500; // half a minute at a time
const MOST = 3; // looks at a long song: its start, its middle and its end
const EDGE = 6;
let net = null;

async function load() {
  await start(false);
  const data = await file('beats.bin');
  const size = new Uint32Array(data, 0, 1)[0];
  const list = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, size)));
  let at = 4 + size;
  const w = {};
  for (const [name, shape, small] of list) {
    const count = shape.reduce((a, b) => a * b);
    if (small) {
      const outs = shape.at(-1);
      const scale = new Float32Array(data, at, outs);
      const from = new Int8Array(data, at + outs * 4, count);
      w[name] = tf.tensor(Float32Array.from(from, (v, i) => v * scale[i % outs]), shape.length === 2 ? [1, 1, ...shape] : shape);
      at += outs * 4 + count + (-count & 3);
    } else {
      w[name] = tf.tensor(new Float32Array(data.slice(at, at + count * 4)), shape);
      at += count * 4;
    }
  }
  return w;
}

// The strength of 128 bands of pitch, 50 times a second.
function spectrogram(x) {
  const toMel = (hz) => (hz >= 1000 ? 15 + (Math.log(hz / 1000) * 27) / Math.log(6.4) : (hz * 3) / 200);
  const toHz = (mel) => (mel >= 15 ? 1000 * Math.exp((Math.log(6.4) / 27) * (mel - 15)) : (mel * 200) / 3);
  const points = Array.from({ length: MELS + 2 }, (_, i) => toHz(toMel(30) + ((toMel(11000) - toMel(30)) * i) / (MELS + 1)));
  const bands = Array.from({ length: MELS }, (_, m) => {
    const out = [];
    for (let k = 0; k <= N / 2; k++) {
      const hz = (k * 22050) / N;
      const v = Math.min((hz - points[m]) / (points[m + 1] - points[m]), (points[m + 2] - hz) / (points[m + 2] - points[m + 1]));
      if (v > 0) out.push([k, v]);
    }
    return out;
  });
  const fft = makeFft(N);
  const window = hann(N);
  const re = new Float64Array(N);
  const im = new Float64Array(N);
  const loud = new Float64Array(N / 2 + 1);
  const frames = Math.floor(x.length / HOP) + 1;
  const out = new Float32Array(frames * MELS);
  for (let f = 0; f < frames; f++) {
    for (let i = 0; i < N; i++) {
      let j = f * HOP + i - N / 2;
      if (j < 0) j = -j;
      if (j >= x.length) j = 2 * (x.length - 1) - j;
      re[i] = (x[j] || 0) * window[i];
      im[i] = 0;
    }
    fft(re, im);
    for (let k = 0; k <= N / 2; k++) loud[k] = Math.hypot(re[k], im[k]) / 32;
    bands.forEach((band, m) => { let s = 0; for (const [k, v] of band) s += loud[k] * v; out[f * MELS + m] = Math.log1p(1000 * s); });
  }
  return out;
}

// x · Φ(x), with Φ to seven digits (Abramowitz and Stegun 7.1.26), read from a table with straight
// lines in between.
const STEPS = 256;
const table = Float32Array.from({ length: 8 * STEPS + 2 }, (_, i) => {
  const x = i / STEPS;
  const a = x * Math.SQRT1_2;
  const t = 1 / (1 + 0.3275911 * a);
  return x * 0.5 * ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
});
const gelu = (x) => {
  const from = x.dataSync();
  const out = new Float32Array(from.length);
  for (let i = 0; i < out.length; i++) {
    const v = from[i];
    const at = (v < 0 ? -v : v) * STEPS;
    const k = at | 0;
    const less = k < 8 * STEPS ? table[k] + (table[k + 1] - table[k]) * (at - k) : 0;
    out[i] = (v > 0 ? v : 0) - less;
  }
  return tf.tensor(out, x.shape);
};
const norm = (x, gamma) => {
  const size = x.shape.at(-1);
  return x.div(x.square().sum(-1, true).sqrt().maximum(1e-12)).mul(gamma.mul(Math.sqrt(size)));
};
const times = (x, w) => {
  const { shape } = x;
  return tf.conv2d(x.reshape([1, -1, 1, shape.at(-1)]), w, 1, 'valid').reshape([...shape.slice(0, -1), w.shape[3]]);
};

// One row at a time: all of them together would need hundreds of megabytes. The products are written
// as convolutions, which TensorFlow.js runs several times faster here than matMul.
const fewLarge = (q, k, v) => {
  const [rows, n] = q.shape;
  return tf.concat(Array.from({ length: rows }, (_, i) => tf.tidy(() => {
    const cut = (t) => t.slice([i, 0, 0], [1, n, 32]);
    const like = tf.conv2d(cut(q).reshape([1, n, 1, 32]), cut(k).reshape([n, 32]).transpose().reshape([1, 1, 32, n]), 1, 'valid');
    const share = tf.softmax(like.reshape([n, n]).div(Math.sqrt(32)));
    return tf.conv2d(share.reshape([1, n, 1, n]), cut(v).reshape([1, 1, n, 32]), 1, 'valid').reshape([1, n, 32]);
  })), 0);
};

// Thousands of tiny rows, where calling TensorFlow.js for each would take longer than the sums.
const manySmall = (tq, tk, tv) => {
  const [rows, n] = tq.shape;
  const [q, k, v] = [tq.dataSync(), tk.dataSync(), tv.dataSync()];
  const out = new Float32Array(q.length);
  const share = new Float64Array(n);
  for (let r = 0; r < rows; r++) {
    const base = r * n * 32;
    for (let i = 0; i < n; i++) {
      const from = base + i * 32;
      let total = 0;
      for (let j = 0; j < n; j++) {
        let sum = 0;
        for (let d = 0, a = from, b = base + j * 32; d < 32; d++) sum += q[a++] * k[b++];
        share[j] = Math.exp(sum / Math.sqrt(32));
        total += share[j];
      }
      for (let j = 0; j < n; j++) {
        const part = share[j] / total;
        for (let d = 0, a = from, b = base + j * 32; d < 32; d++) out[a++] += part * v[b++];
      }
    }
  }
  return tf.tensor3d(out, [rows, n, 32]);
};

// x: [several, n, size]. Every place looks at every other place of its own row.
const attend = (x, name) => tf.tidy(() => {
  const [many, n, size] = x.shape;
  const heads = size / 32;
  const y = norm(x, net[`${name}.norm`]);
  const qkv = times(y, net[`${name}.qkv`]).reshape([many, n, 3, heads, 32]).transpose([2, 0, 3, 1, 4]).reshape([3, many * heads, n, 32]);
  const [q, k, v] = tf.unstack(qkv);
  const place = tf.range(0, n).reshape([n, 1]);
  const angle = tf.matMul(place, tf.tensor2d(Array.from({ length: 16 }, (_, i) => 10000 ** (-i / 16)), [1, 16]));
  const [cos, sin] = [angle.cos(), angle.sin()];
  const turn = (t) => { const [a, b] = tf.split(t, 2, 2); return tf.concat([a.mul(cos).sub(b.mul(sin)), b.mul(cos).add(a.mul(sin))], 2); };
  const [tq, tk] = [turn(q), turn(k)];
  const seen = (n <= 32 ? manySmall : fewLarge)(tq, tk, v).reshape([many, heads, n, 32]).transpose([0, 2, 1, 3]);
  const gates = times(y, net[`${name}.gates`]).add(net[`${name}.gates.bias`]).sigmoid().reshape([many, n, heads, 1]);
  return times(seen.mul(gates).reshape([many, n, size]), net[`${name}.out`]);
});
const think = (x, name) => tf.tidy(() => times(gelu(times(norm(x, net[`${name}.norm2`]), net[`${name}.up`]).add(net[`${name}.up.bias`])), net[`${name}.down`]).add(net[`${name}.down.bias`]));
const block = (x, name) => tf.tidy(() => { const y = x.add(attend(x, name)); return y.add(think(y, name)); });
const convolve = (x, i, down) => gelu(tf.conv2d(x, net[`conv${i}`], [down, 1], [[0, 0], [0, 0], [1, 1], [0, 0]]).add(net[`conv${i}.bias`]));

function run(sound, frames) {
  return tf.tidy(() => {
    let x = tf.tensor2d(sound, [frames, MELS]).mul(net['in.times']).add(net['in.plus']);
    x = convolve(x.transpose().reshape([1, MELS, frames, 1]), 0, 4); // [1, pitch, time, channels]
    for (let b = 0; b < 3; b++) {
      const before = x;
      x = tf.tidy(() => {
        let y = block(tf.squeeze(before, [0]).transpose([1, 0, 2]), `part${b}F`);
        y = block(y.transpose([1, 0, 2]), `part${b}T`);
        return convolve(y.expandDims(0), b + 1, 2);
      });
    }
    const [, pitches, , channels] = x.shape;
    x = times(tf.squeeze(x, [0]).transpose([1, 2, 0]).reshape([1, frames, channels * pitches]), net.join).add(net['join.bias']);
    for (let i = 0; i < 6; i++) x = block(x, `layer${i}`);
    return times(norm(x, net.norm), net.head).add(net['head.bias']).reshape([frames, 2]);
  });
}

self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'key') {
      postMessage({ type: 'done', keys: likelyKeys(noteStrengths(data.sound)).slice(0, 3) });
      return;
    }
    net ||= await load();
    const all = spectrogram(data.sound);
    // Not one more look for a few hundredths of a second.
    const whole = all.length / MELS;
    const frames = whole > LOOK && whole < LOOK + 50 ? LOOK : whole;
    const beats = new Float32Array(frames).fill(NaN); // NaN: not looked at
    const bars = new Float32Array(frames).fill(NaN);
    const next = LOOK - 2 * EDGE;
    const looks = frames <= LOOK ? [0] : Array.from({ length: Math.ceil((frames - LOOK) / next) + 1 }, (_, i) => Math.min(i * next, frames - LOOK));
    const some = looks.length > MOST ? Array.from({ length: MOST }, (_, i) => Math.round((i * (frames - LOOK)) / (MOST - 1))) : looks;
    for (const [i, begin] of some.entries()) {
      const count = Math.min(LOOK, frames - begin);
      const out = run(all.slice(begin * MELS, (begin + count) * MELS), count);
      const values = await out.data();
      out.dispose();
      for (let f = begin ? EDGE : 0; f < count; f++) { bars[begin + f] = values[f * 2 + 1]; beats[begin + f] = values[f * 2] + values[f * 2 + 1]; }
      postMessage({ type: 'progress', progress: (i + 1) / some.length });
    }
    postMessage({ type: 'done', beats, bars });
  } catch (err) {
    console.warn(err);
    postMessage({ type: 'error', message: String(err?.message || err) });
  }
};
