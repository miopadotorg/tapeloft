// Runs the six-part model. Unlike the four-part one it takes only the sound.
import { cutModel } from './cut.js';

const SPAN = 343980; // samples in one look: 7.8 seconds
// Each part comes in two: one made as a wave, and one made as a spectrum and turned into sound. The model
// ends with a very long way round to trim and level the second, which browsers cannot run; this does it.
const WAVES = '/Add_4_output_0';
const SPECTRA = '/real_istft/Add_output_0';
const TRIM = 3584;
const LEVEL = 1.5; // what overlapping squared windows add up to
const PARTS = ['drums', 'bass', 'other', 'vocals', 'guitar', 'piano'];

export class BandProcessor {
  constructor({ ort, sessionOptions, onProgress }) { Object.assign(this, { ort, sessionOptions, onProgress }); }

  async loadModel(model) {
    this.session = await this.ort.InferenceSession.create(cutModel(model, [WAVES, SPECTRA]), { graphOptimizationLevel: 'all', ...this.sessionOptions });
  }

  async separate(left, right) {
    const { length } = left;
    const step = Math.floor(SPAN * 0.75);
    const looks = Math.max(1, Math.ceil((length - SPAN) / step) + 1);
    // The model expects music at an ordinary level.
    let sum = 0;
    let power = 0;
    for (let i = 0; i < length; i++) { const v = (left[i] + right[i]) / 2; sum += v; power += v * v; }
    const mean = sum / length;
    const level = Math.sqrt(Math.max(0, power / length - mean * mean)) + 1e-8;
    const out = Object.fromEntries(PARTS.map((p) => [p, { left: new Float32Array(length), right: new Float32Array(length) }]));
    const weight = new Float32Array(length);
    for (let n = 0; n < looks; n++) {
      const from = n * step;
      const count = Math.min(SPAN, length - from);
      const input = new Float32Array(2 * SPAN);
      for (let i = 0; i < count; i++) { input[i] = (left[from + i] - mean) / level; input[SPAN + i] = (right[from + i] - mean) / level; }
      const answer = await this.session.run({ [this.session.inputNames[0]]: new this.ort.Tensor('float32', input, [1, 2, SPAN]) });
      const waves = answer[WAVES].data;
      const spectra = answer[SPECTRA].data;
      const row = spectra.length / (2 * PARTS.length);
      if (!Number.isFinite(waves[0] + spectra[TRIM]) || !Number.isFinite(waves[waves.length >> 1])) throw new Error('The model gave no usable sound.');
      // Looks overlap by a quarter; the middle of each one is the most reliable.
      for (let i = 0; i < count; i++) {
        const trust = Math.min(i + 1, SPAN - i);
        weight[from + i] += trust;
        PARTS.forEach((p, k) => {
          out[p].left[from + i] += trust * (waves[2 * k * SPAN + i] + spectra[2 * k * row + TRIM + i] / LEVEL);
          out[p].right[from + i] += trust * (waves[(2 * k + 1) * SPAN + i] + spectra[(2 * k + 1) * row + TRIM + i] / LEVEL);
        });
      }
      Object.values(answer).forEach((t) => t.dispose?.());
      this.onProgress({ progress: (n + 1) / looks });
    }
    for (const { left: a, right: b } of Object.values(out)) for (let i = 0; i < length; i++) { a[i] = (a[i] / weight[i]) * level; b[i] = (b[i] / weight[i]) * level; }
    return out;
  }
}
