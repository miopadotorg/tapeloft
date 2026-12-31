// Autotune while you sing: microphone in, tuned voice out, for the headphones only.
import { LiveTuner } from './autotune.js';

class Autotune extends AudioWorkletProcessor {
  constructor({ processorOptions }) {
    super();
    this.tuner = new LiveTuner(sampleRate, processorOptions);
    this.peak = 0.1;
    this.gain = 1;
  }

  process([input], [output]) {
    if (!input.length) return true;
    const out = output[0];
    this.tuner.process(input[0], out);
    // Phone microphones are quiet, so turn a quiet voice up a little.
    let loud = 0;
    for (const v of out) loud = Math.max(loud, Math.abs(v));
    this.peak = Math.max(loud, this.peak * 0.9995, 0.02);
    const gain = Math.min(4, Math.max(1, 0.35 / this.peak));
    for (let i = 0; i < out.length; i++) { this.gain += (gain - this.gain) * 0.001; out[i] *= this.gain; }
    for (let ch = 1; ch < output.length; ch++) output[ch].set(out);
    return true;
  }
}
registerProcessor('autotune', Autotune);
