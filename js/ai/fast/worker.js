// The small splitter model that ships with the app: Spleeter's four networks (Deezer, MIT; see
// LICENSE.txt), run with TensorFlow.js on the graphics card, or on the processor when there is none.
import { makeFft, hann } from '../../dsp.js';
import { tf, start, file } from './engine.js';

const NAMES = ['vocals', 'drums', 'bass', 'other'];
const N = 4096;
const HOP = 1024;
const BINS = N / 2 + 1;
let HEARD = 1536; // how much the networks look at: everything below 16 kHz, or 11 kHz to save time
const SPAN = 512; // spectra in one look: about 12 seconds
const DOWN = [[2, 16], [16, 32], [32, 64], [64, 128], [128, 256], [256, 512]];
const UP = [[512, 256], [512, 128], [256, 64], [128, 32], [64, 16], [32, 1]];

const STRETCH = 6; // looks worked on together

let files = null;

async function load(card) {
  files = [];
  for (const name of NAMES) {
    files.push(await file(`${name}.bin`));
    postMessage({ type: 'download', progress: files.length / NAMES.length });
  }
  await start(card);
}

// See tools/build-splitter.py for what is where.
function unpack(file) {
  let at = 0;
  const floats = (n) => { const a = new Float32Array(file, at, n); at += n * 4; return a; };
  const layers = [...DOWN.map(([, out], i) => ({ out, norm: i < 5 })), ...UP.map(([, out]) => ({ out, norm: true, up: true })), { out: 2, norm: false }];
  for (const l of layers) {
    l.scale = floats(l.out);
    l.bias = tf.tensor1d(floats(l.out));
    if (l.norm) { l.times = tf.tensor1d(floats(l.out)); l.plus = tf.tensor1d(floats(l.out)); }
  }
  layers.forEach((l, i) => {
    const size = i === 12 ? 4 : 5;
    const from = i < 6 ? DOWN[i][0] : i < 12 ? UP[i - 6][0] : 1;
    const shape = l.up ? [size, size, l.out, from] : [size, size, from, l.out];
    const count = shape.reduce((a, b) => a * b);
    const small = new Int8Array(file, at, count);
    at += count;
    const full = new Float32Array(count);
    // The scale belongs to the output channel: second to last going up, last otherwise.
    for (let k = 0; k < count; k++) full[k] = small[k] * l.scale[l.up ? Math.floor(k / from) % l.out : k % l.out];
    l.weights = l.up ? asOrdinary(full, shape) : tf.tensor4d(full, shape);
  });
  return layers;
}

// A layer that doubles the size is the same as an ordinary one with four times the channels, whose
// channels are then laid out as two by two squares. Without a graphics card that is much faster.
function asOrdinary(full, [size, , out, from]) {
  const k = new Float32Array(9 * from * out * 4);
  for (let square = 0; square < 4; square++) {
    for (let t = 0; t < 9; t++) {
      const y = 3 - 2 * Math.floor(t / 3) + (square >> 1);
      const x = 3 - 2 * (t % 3) + (square & 1);
      if (y < 0 || x < 0) continue;
      for (let i = 0; i < from; i++) for (let o = 0; o < out; o++) k[(t * from + i) * out * 4 + square * out + o] = full[((y * size + x) * out + o) * from + i];
    }
  }
  return tf.tensor4d(k, [3, 3, from, out * 4]);
}

const release = (layers) => layers.forEach((l) => { for (const t of [l.weights, l.bias, l.times, l.plus]) t?.dispose(); });

const normal = (x, l) => x.mul(l.times).add(l.plus);

// loudness: [1, SPAN, HEARD, 2]. Returns how much of each place is this network's part, from 0 to 1.
// Everything is let go as soon as it has been used, for phones.
function run(layers, loudness) {
  const kept = [];
  const next = (made, ...used) => { used.forEach((t) => t.dispose()); return made; };
  let x = loudness.clone();
  for (let i = 0; i < 6; i++) {
    const l = layers[i];
    const y = tf.tidy(() => tf.conv2d(x, l.weights, 2, 'same').add(l.bias));
    x.dispose();
    kept.push(y);
    if (i < 5) x = tf.tidy(() => tf.elu(normal(y, l)));
  }
  x = kept.pop();
  for (let i = 0; i < 6; i++) {
    const l = layers[6 + i];
    if (i) { const beside = kept.pop(); x = next(tf.concat([beside, x], 3), beside, x); }
    x = next(tf.conv2d(x, l.weights, 1, 'same'), x);
    x = next(tf.depthToSpace(x, 2), x);
    x = next(tf.tidy(() => tf.elu(x.add(l.bias))), x);
    x = next(tf.tidy(() => normal(x, l)), x);
  }
  const last = layers[12];
  return next(tf.tidy(() => tf.sigmoid(tf.conv2d(x, last.weights, 1, 'same', 'NHWC', 2).add(last.bias))), x);
}

// Sends the finished sound as it goes, so that nothing large is held twice. Only one network is in
// memory at a time: it goes over a stretch of the song before the next one is unpacked.
async function separate(left, right) {
  const length = left.length;
  const frames = Math.ceil((length + N - HOP) / HOP);
  const spans = Math.ceil(frames / SPAN);
  const fft = makeFft(N);
  const window = hann(N);
  const re = new Float64Array(N);
  const im = new Float64Array(N);
  const spectrum = [0, 1, 2, 3].map(() => new Float32Array(BINS)); // left and right, real and imaginary
  const [lr, li, rr, ri] = spectrum;
  const share = NAMES.map(() => [new Float32Array(BINS), new Float32Array(BINS)]);
  const gpu = tf.getBackend() === 'webgl';
  const start = (f) => f * HOP - (N - HOP);
  // Puts the spectrum of one moment in `spectrum`.
  const analyse = (f) => {
    const from = start(f);
    for (let i = 0; i < N; i++) {
      const j = from + i;
      const inside = j >= 0 && j < length;
      re[i] = inside ? left[j] * window[i] : 0;
      im[i] = inside ? right[j] * window[i] : 0;
    }
    fft(re, im);
    // Two real signals share one transform; pull their spectra apart.
    for (let k = 0; k < BINS; k++) {
      const m = (N - k) % N;
      lr[k] = (re[k] + re[m]) / 2; li[k] = (im[k] - im[m]) / 2;
      rr[k] = (im[k] + im[m]) / 2; ri[k] = (re[m] - re[k]) / 2;
    }
  };
  let done = 0;
  // What reaches past the end of one stretch into the next.
  const tail = N - HOP;
  let carried = NAMES.map(() => [new Float32Array(tail), new Float32Array(tail)]);
  let carriedWeight = new Float32Array(tail);
  for (let first = 0; first < spans; first += STRETCH) {
    const here = Math.min(STRETCH, spans - first);
    const f0 = first * SPAN;
    const count = Math.min(here * SPAN, frames - f0);
    const loud = Array.from({ length: here }, () => new Float32Array(SPAN * HEARD * 2));
    for (let f = 0; f < count; f++) {
      analyse(f0 + f);
      const into = loud[Math.floor(f / SPAN)];
      for (let k = 0, p = (f % SPAN) * HEARD * 2; k < HEARD; k++) { into[p++] = Math.hypot(lr[k], li[k]); into[p++] = Math.hypot(rr[k], ri[k]); }
    }
    // How much of each place belongs to each part, as the root of the share in 255 steps.
    const guesses = [];
    for (const packed of files) {
      const layers = unpack(packed);
      const mine = [];
      for (const one of loud) {
        const input = tf.tensor4d(one, [1, SPAN, HEARD, 2]);
        const out = run(layers, input);
        const guess = await out.data();
        out.dispose();
        input.dispose();
        const small = new Uint8Array(guess.length);
        for (let i = 0; i < small.length; i++) {
          // Some graphics cards count too coarsely for this and give nonsense.
          if (!Number.isFinite(guess[i])) throw new Error('nonsense');
          small[i] = Math.round(255 * Math.sqrt(guess[i]));
        }
        mine.push(small);
        done++;
        postMessage({ type: 'progress', progress: done / (spans * NAMES.length), gpu });
      }
      release(layers);
      guesses.push(mine);
    }
    const size = count * HOP + tail;
    const stems = NAMES.map((_, n) => [0, 1].map((ch) => { const a = new Float32Array(size); a.set(carried[n][ch]); return a; }));
    const weight = new Float32Array(size);
    weight.set(carriedWeight);
    for (let f = 0; f < count; f++) {
      analyse(f0 + f);
      const looks = guesses.map((g) => g[Math.floor(f / SPAN)]);
      const row = (f % SPAN) * HEARD * 2;
      for (let ch = 0; ch < 2; ch++) {
        for (let k = 0; k < HEARD; k++) {
          const p = row + k * 2 + ch;
          let sum = 1e-10;
          for (const g of looks) sum += g[p] ** 4;
          for (let n = 0; n < looks.length; n++) share[n][ch][k] = (looks[n][p] ** 4 + 2.5e-11) / sum;
        }
        // Above what the networks look at, go on as just below it.
        for (const one of share) {
          let sum = 0;
          for (let k = HEARD - 64; k < HEARD; k++) sum += one[ch][k];
          one[ch].fill(sum / 64, HEARD);
        }
      }
      const at = f * HOP;
      stems.forEach(([a, b], n) => {
        const [forLeft, forRight] = share[n];
        for (let k = 0; k < BINS; k++) {
          const xr = lr[k] * forLeft[k];
          const xi = li[k] * forLeft[k];
          const yr = rr[k] * forRight[k];
          const yi = ri[k] * forRight[k];
          re[k] = xr - yi; im[k] = xi + yr;
          if (k && k < N / 2) { re[N - k] = xr + yi; im[N - k] = yr - xi; }
        }
        fft(re, im, true);
        for (let i = 0; i < N; i++) { a[at + i] += re[i] * window[i]; b[at + i] += im[i] * window[i]; }
      });
      for (let i = 0; i < N; i++) weight[at + i] += window[i] * window[i];
    }
    // Everything before the next stretch begins is finished.
    const whole = first + here >= spans ? size : count * HOP;
    const from = start(f0);
    const cut = Math.max(0, -from);
    const stop = Math.min(whole, length - from);
    carried = stems.map((pair) => pair.map((d) => d.slice(whole, whole + tail)));
    carriedWeight = weight.slice(whole, whole + tail);
    const ready = stems.map((pair) => pair.map((d) => { for (let i = cut; i < stop; i++) d[i] /= weight[i] || 1; return d.slice(cut, stop); }));
    postMessage({ type: 'part', from: from + cut, stems: ready }, ready.flat().map((d) => d.buffer));
  }
}

self.onmessage = async ({ data }) => {
  try {
    HEARD = data.bins || HEARD;
    if (!files) await load(data.card);
    const gpu = tf.getBackend() === 'webgl';
    postMessage({ type: 'starting', backend: tf.getBackend() });
    try {
      await separate(data.left, data.right);
    } catch (err) {
      if (!gpu) throw err;
      console.warn(err);
      await tf.setBackend('wasm');
      await tf.ready();
      postMessage({ type: 'again' });
      await separate(data.left, data.right);
    }
    postMessage({ type: 'done' });
  } catch (err) {
    console.warn(err);
    postMessage({ type: 'error', message: String(err?.message || err) });
  }
};
