// Match a description to effects by meaning, with a small language model that reads many languages.
// It chooses among the sounds below; it does not invent new effects.
import { TRANSFORMERS, SENTENCES, ORT } from './sources.js';
import { buildRack, describe } from '../presetmaker.js';
import { isHosted } from '../files.js';

export const available = () => !isHosted();

// Each sound: the words shown to the person, its effects, and a few ways someone might ask for it.
const SOUNDS = [
  ['warm', [['one', { style: 'Warm', amount: 0.6 }]], ['warm cozy analog sound', 'suara hangat dan enak didengar', 'soft and cosy like sitting by a fireplace']],
  ['bright', [['eq', { high: 0.72, low: 0.45 }]], ['bright crisp sparkling treble', 'suara terang, jernih dan renyah', 'make it less muffled']],
  ['mellow', [['filter', { mode: 'LPF', frequency: 0.62, resonance: 0.05, depth: 0 }]], ['dark mellow muffled and soft on the ears', 'suara lembut, tidak menusuk telinga', 'behind a closed door']],
  ['punchy', [['comp', { amount: 0.65, gain: 0.35 }], ['eq', { mid: 0.6 }]], ['loud punchy and in your face', 'vokal tegas dan menonjol di depan', 'make it hit harder']],
  ['more low end', [['eq', { low: 0.76 }]], ['deep heavy bass, fat and thick', 'bass tebal yang bikin dada bergetar', 'more weight at the bottom']],
  ['light and airy', [['eq', { low: 0.28, high: 0.68 }]], ['light thin and airy voice', 'suara ringan seperti bisikan angin']],
  ['polished', [['one', { style: 'Polish', amount: 0.55 }]], ['clean professional studio quality like a radio hit', 'rapi seperti rekaman studio profesional', 'podcast presenter voice']],
  ['noise gate', [['gate', {}]], ['remove background noise and hiss between phrases', 'hilangkan suara berisik di belakang', 'fan noise or humming in the background', 'ada bunyi kipas angin atau dengungan di latar']],
  ['de-esser', [['deesser', {}]], ['harsh s sounds that hurt', 'huruf s terlalu tajam dan mendesis']],
  ['grit', [['overdrive', { drive: 0.55 }]], ['dirty distorted aggressive rock', 'suara kasar dan garang seperti musik metal', 'screaming through a broken amplifier']],
  ['lo-fi', [['crush', { bits: 0.35, mix: 0.4 }], ['filter', { mode: 'LPF', frequency: 0.72, depth: 0.04 }]], ['old vintage tape or vinyl record', 'seperti kaset lama zaman dulu', 'nostalgic memories from the past']],
  ['small speaker', [['one', { style: 'Small speaker', amount: 0.8 }]], ['talking through a telephone or walkie talkie', 'seperti suara di telepon', 'announcement from a tiny loudspeaker']],
  ['wide', [['chorus', { depth: 0.4, mix: 0.5 }], ['widen', { width: 0.6 }]], ['wide stereo, many voices singing together', 'terdengar lebar seperti banyak orang bernyanyi']],
  ['swirl', [['phaser', {}]], ['swirling psychedelic spinning effect', 'efek berputar yang memusingkan']],
  ['pulse', [['tremolo', {}]], ['pulsing volume that goes up and down quickly', 'suara bergetar putus-putus']],
  ['echo', [['delay', { time: '3/16', mix: 0.3 }]], ['repeating echo, shouting into a canyon', 'suara memantul berulang seperti di pegunungan', 'the voice repeats itself', 'suaranya berulang-ulang']],
  ['big reverb', [['reverb', { type: 'Hall', mix: 0.42, size: 0.85 }]], ['singing in a huge cathedral or stadium concert', 'seperti konser di stadion atau di dalam gua besar', 'gema yang luas dan panjang']],
  ['small room', [['reverb', { type: 'Room', mix: 0.2 }]], ['intimate small room, like singing in a bathroom', 'seperti bernyanyi di kamar mandi', 'close and natural bedroom recording']],
  ['dreamy space', [['delay', { time: '1/4', mix: 0.25 }], ['reverb', { type: 'Hall', mix: 0.45, size: 0.9 }]], ['dreamy floating in outer space', 'melayang-layang seperti di dalam mimpi', 'ethereal ambient atmosphere']],
  ['under water', [['filter', { mode: 'LPF', frequency: 0.42, resonance: 0.3, depth: 0.2 }], ['chorus', { mix: 0.6 }]], ['sounds like it is under water', 'seperti tenggelam di dalam laut']]
];

let loading = null;
function load(onStatus) {
  loading ||= (async () => {
    onStatus('Downloading the language model (about 135 MB, once)…');
    const { pipeline, env } = await import(TRANSFORMERS);
    env.backends.onnx.wasm.wasmPaths = ORT;
    env.backends.onnx.wasm.numThreads = self.crossOriginIsolated ? 4 : 1;
    const embed = await pipeline('feature-extraction', SENTENCES.model, {
      revision: SENTENCES.revision, dtype: 'q8',
      progress_callback: (p) => { if (p.status === 'progress' && p.file?.endsWith('.onnx')) onStatus(`Downloading the language model… ${Math.round(p.progress)}%`); }
    });
    const vectors = async (texts) => (await embed(texts, { pooling: 'mean', normalize: true })).tolist();
    const phrases = SOUNDS.flatMap(([, , list], i) => list.map((text) => ({ text, i })));
    onStatus('Getting the model ready…');
    const known = await vectors(phrases.map((p) => p.text));
    return { vectors, phrases, known };
  })().catch((err) => { loading = null; throw err; });
  return loading;
}

const MATCH = 0.45; // how alike a phrase must be to count
const NEAR = 0.06; // and how close to the best one

export async function aiDescribe(text, onStatus = () => {}) {
  const { vectors, phrases, known } = await load(onStatus);
  // "tanpa gema" and "no reverb" leave that part out. Each clause is matched on its own, so that a
  // sentence asking for two things gets both.
  const wanted = text.toLowerCase().replace(/\b(no|without|tanpa|jangan)\s+[\w-]+/g, ' ');
  const clauses = [...new Set([wanted, ...wanted.split(/[,.;]|\b(?:and|but|with|dan|tapi|dengan|serta)\b/)].map((s) => s.trim()).filter((s) => s.length > 2))];
  if (!clauses.length) return { rack: [], found: [] };
  const chosen = new Map();
  const asked = await vectors(clauses);
  const split = asked.length > 1;
  asked.forEach((vector, c) => {
    const scores = new Array(SOUNDS.length).fill(0);
    known.forEach((other, k) => {
      const score = vector.reduce((sum, v, d) => sum + v * other[d], 0);
      scores[phrases[k].i] = Math.max(scores[phrases[k].i], score);
    });
    const best = Math.max(...scores);
    // The whole sentence gives its single best match when its clauses are matched too.
    const near = split && c === 0 ? 0 : NEAR;
    scores.forEach((score, i) => { if (score >= MATCH && score >= best - near) chosen.set(i, Math.max(score, chosen.get(i) || 0)); });
  });
  const picked = [...chosen].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([i]) => SOUNDS[i]);
  // Words the keyword rules know are certain, so keep those too.
  const sure = describe(text);
  const effects = [...picked.map(([, list]) => list), sure.rack.map((e) => [e.type, e.p])];
  return { rack: buildRack(effects), found: [...new Set([...sure.found, ...picked.map(([label]) => label)])] };
}
