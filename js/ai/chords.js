// Audio to notes with several notes at once, using Spotify's Basic Pitch model. It ships with the app.
import { monoOf, toBuffer } from '../dsp.js';

const RATE = 22050;
let loading = null;

function load() {
  loading ??= (async () => {
    const [{ tf, BasicPitch, outputToNotesPoly, noteFramesToTime }, { MODEL, WEIGHTS }, { start }] =
      await Promise.all([import('./basic-pitch/engine.js'), import('./basic-pitch/model.js'), import('./fast/engine.js')]);
    // Without a graphics card it still works, only slower.
    await start(true).catch(() => tf.setBackend('cpu'));
    await tf.ready();
    const weights = Uint8Array.from(atob(WEIGHTS), (c) => c.charCodeAt(0)).buffer;
    const model = await tf.loadGraphModel(tf.io.fromMemory({
      modelTopology: MODEL.modelTopology, weightSpecs: MODEL.weightsManifest[0].weights, weightData: weights,
      signature: MODEL.signature, userDefinedMetadata: MODEL.userDefinedMetadata
    }));
    return { pitch: new BasicPitch(Promise.resolve(model)), outputToNotesPoly, noteFramesToTime };
  })();
  loading.catch(() => { loading = null; });
  return loading;
}

async function resample(buffer) {
  const ctx = new OfflineAudioContext(1, Math.ceil(buffer.duration * RATE), RATE);
  const source = ctx.createBufferSource();
  source.buffer = toBuffer([monoOf(buffer)], buffer.sampleRate);
  source.connect(ctx.destination);
  source.start();
  return (await ctx.startRendering()).getChannelData(0);
}

// A single note also rings at these distances above itself, so the model hears faint extra notes there.
const PARTIALS = [12, 19, 24, 28, 31, 34, 36, 38];
function overtone(n, all) {
  const end = n.startTimeSeconds + n.durationSeconds;
  return all.some((o) => {
    const together = o.startTimeSeconds < end - 0.05 && o.startTimeSeconds + o.durationSeconds > n.startTimeSeconds + 0.05;
    if (!together) return false;
    // Real doubled notes are about as loud as each other; overtones are clearly quieter.
    if (PARTIALS.includes(n.pitchMidi - o.pitchMidi)) return n.amplitude < o.amplitude * 0.86;
    // Now and then a short faint note appears an octave below a real one.
    return o.pitchMidi - n.pitchMidi === 12 && n.durationSeconds < 0.3 && n.amplitude < o.amplitude * 0.8;
  });
}

// Notes as { p, s, d, v } with start and length in beats.
export async function audioToChords(buffer, bpm, onProgress = () => {}) {
  const { pitch, outputToNotesPoly, noteFramesToTime } = await load();
  const data = await resample(buffer);
  const frames = [];
  const onsets = [];
  await pitch.evaluateModel(data, (f, o) => { frames.push(...f); onsets.push(...o); }, onProgress);
  const found = noteFramesToTime(outputToNotesPoly(frames, onsets, 0.5, 0.3, 11));
  const loudest = Math.max(0.01, ...found.map((n) => n.amplitude));
  return found
    .filter((n) => !overtone(n, found))
    .map((n) => ({
      p: n.pitchMidi, s: (n.startTimeSeconds * bpm) / 60, d: (n.durationSeconds * bpm) / 60,
      v: Math.min(1, 0.3 + (0.7 * n.amplitude) / loudest)
    }))
    .sort((a, b) => a.s - b.s || a.p - b.p);
}
