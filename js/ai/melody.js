// Trained models write the melody and drum groove of a song idea. The chords and bass line it sits
// on still come from the style's rules (see generate.js).
import { MAGENTA, CHECKPOINTS } from './sources.js';
import { isHosted } from '../files.js';

export const available = () => !isHosted();

// Magenta's drum pitches and the drum lane each one is played on.
const LANES = { 36: 0, 38: 1, 42: 3, 46: 4, 45: 5, 48: 6, 50: 6, 49: 8, 51: 3 };
const PITCHES = [36, 38, 38, 42, 46, 45, 50, 42, 49];

let loading = null;
function load(onStatus) {
  loading ||= (async () => {
    onStatus('Downloading the models (about 20 MB, once)…');
    if (!window.mm) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = MAGENTA;
        script.onload = resolve;
        script.onerror = () => { script.remove(); reject(new Error('The AI library could not be downloaded.')); };
        document.head.append(script);
      });
    }
    const melody = new window.mm.MusicRNN(`${CHECKPOINTS}chord_pitches_improv`);
    const drums = new window.mm.MusicRNN(`${CHECKPOINTS}drum_kit_rnn`);
    await Promise.all([melody.initialize(), drums.initialize()]);
    return { melody, drums };
  })().catch((err) => { loading = null; throw err; });
  return loading;
}

const sequence = (notes, steps) => ({ notes, quantizationInfo: { stepsPerQuarter: 4 }, totalQuantizedSteps: steps });

// Returns a copy of `made` with a new melody and drum part.
export async function compose(made, onStatus = () => {}) {
  const models = await load(onStatus);
  onStatus('Writing…');
  const [drumPart, , , melodyPart] = made.parts;

  const first = melodyPart.notes[0];
  const seed = sequence([{ pitch: Math.min(83, Math.max(48, first?.p ?? 60)), quantizedStartStep: 0, quantizedEndStep: 4 }], 4);
  // Four bars of sixteenths, one chord a bar.
  const line = await models.melody.continueSequence(seed, 64, 1.1, made.chords);
  const melody = line.notes.map((n) => ({
    p: n.pitch, s: n.quantizedStartStep / 4, d: Math.max(0.25, (n.quantizedEndStep - n.quantizedStartStep) / 4), v: n.quantizedStartStep % 4 ? 0.7 : 0.85
  }));

  // The style's first bar of drums leads the model into two bars of its own.
  const groove = sequence(drumPart.notes.filter((n) => n.s < 4).map((n) => ({
    pitch: PITCHES[n.p], quantizedStartStep: Math.round(n.s * 4), quantizedEndStep: Math.round(n.s * 4) + 1, isDrum: true
  })), 16);
  const played = await models.drums.continueSequence(groove, 32, 1);
  const claps = drumPart.notes.some((n) => n.p === 2) && !drumPart.notes.some((n) => n.p === 1);
  const drums = played.notes.filter((n) => n.pitch in LANES).map((n) => {
    const lane = claps && LANES[n.pitch] === 1 ? 2 : LANES[n.pitch];
    return { p: lane, s: n.quantizedStartStep / 4, d: 0.25, v: n.quantizedStartStep % 4 ? 0.7 : 0.95 };
  });

  const copy = structuredClone(made);
  // A model can return next to nothing; keep the written part when it does.
  if (melody.length >= 4) copy.parts[3].notes = melody;
  if (drums.length >= 8) copy.parts[0].notes = drums;
  copy.detail += ' · AI melody and drums';
  copy.ai = true;
  return copy;
}
