// Recorded instruments and drum kits from the FluidR3 soundfont by Frank Wen (MIT).
// The ones in BUNDLED and every drum kit ship with the app; the other instruments of General MIDI
// are downloaded, at lower quality, the first time they are used.
import { isHosted } from './files.js';

const REMOTE = 'https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/044fab8e1456bfafc5776e86dfd6bb8697149aef/FluidR3_GM/';
export const BUNDLED = new Set([
  'acoustic_grand_piano', 'electric_piano_1', 'drawbar_organ', 'acoustic_guitar_nylon', 'acoustic_guitar_steel',
  'electric_guitar_clean', 'distortion_guitar', 'acoustic_bass', 'electric_bass_finger', 'violin', 'cello',
  'string_ensemble_1', 'choir_aahs', 'trumpet', 'alto_sax', 'flute', 'pan_flute', 'vibraphone', 'marimba', 'steel_drums'
]);

const NAMES = `acoustic_grand_piano bright_acoustic_piano electric_grand_piano honkytonk_piano electric_piano_1 electric_piano_2 harpsichord clavinet
celesta glockenspiel music_box vibraphone marimba xylophone tubular_bells dulcimer
drawbar_organ percussive_organ rock_organ church_organ reed_organ accordion harmonica tango_accordion
acoustic_guitar_nylon acoustic_guitar_steel electric_guitar_jazz electric_guitar_clean electric_guitar_muted overdriven_guitar distortion_guitar guitar_harmonics
acoustic_bass electric_bass_finger electric_bass_pick fretless_bass slap_bass_1 slap_bass_2 synth_bass_1 synth_bass_2
violin viola cello contrabass tremolo_strings pizzicato_strings orchestral_harp timpani
string_ensemble_1 string_ensemble_2 synth_strings_1 synth_strings_2 choir_aahs voice_oohs synth_choir orchestra_hit
trumpet trombone tuba muted_trumpet french_horn brass_section synth_brass_1 synth_brass_2
soprano_sax alto_sax tenor_sax baritone_sax oboe english_horn bassoon clarinet
piccolo flute recorder pan_flute blown_bottle shakuhachi whistle ocarina
lead_1_square lead_2_sawtooth lead_3_calliope lead_4_chiff lead_5_charang lead_6_voice lead_7_fifths lead_8_bass__lead
pad_1_new_age pad_2_warm pad_3_polysynth pad_4_choir pad_5_bowed pad_6_metallic pad_7_halo pad_8_sweep
fx_1_rain fx_2_soundtrack fx_3_crystal fx_4_atmosphere fx_5_brightness fx_6_goblins fx_7_echoes fx_8_scifi
sitar banjo shamisen koto kalimba bagpipe fiddle shanai
tinkle_bell agogo steel_drums woodblock taiko_drum melodic_tom synth_drum reverse_cymbal
guitar_fret_noise breath_noise seashore bird_tweet telephone_ring helicopter applause gunshot`.split(/\s+/);

// One row per General MIDI family of eight: name, the synth that stands in while loading, and
// whether a held note should keep sounding.
const FAMILIES = [
  ['Piano', 'grand', false], ['Tuned percussion', 'vibes', false], ['Organ', 'organ', true], ['Guitar', 'nylon', false],
  ['Bass', 'finger-bass', false], ['Strings', 'violin', true], ['Ensemble', 'strings', true], ['Brass', 'brass', true],
  ['Reed', 'sax', true], ['Pipe', 'flute', true], ['Synth lead', 'lead', true], ['Synth pad', 'pad', true],
  ['Effects', 'air', true], ['World', 'koto', false], ['Percussion', 'marimba', false], ['Sound effects', 'air', false]
];
const ONE_SHOT = new Set(['pizzicato_strings', 'orchestral_harp', 'timpani', 'orchestra_hit']);
const HELD = new Set(['bagpipe', 'fiddle', 'shanai']);

export const RECORDED = NAMES.map((file, i) => {
  const [family, stand, held] = FAMILIES[i >> 3];
  const words = file.replace(/_+/g, ' ').replace(/^(lead|pad|fx) \d /, '');
  return {
    id: `gm-${file}`, file, stand, group: `Recorded · ${family}`,
    name: words[0].toUpperCase() + words.slice(1),
    held: (held && !ONE_SHOT.has(file)) || HELD.has(file)
  };
});

const banks = new Map(); // file -> { notes: Map(midi -> AudioBuffer), scale }
const loading = new Map();

export const bankOf = (file) => banks.get(file);
// The copy inside claude.ai may not download anything, so only the bundled recordings work there.
export const reachable = (file) => BUNDLED.has(file) || !isHosted();
// Whether to offer a sound at all in this copy of the app.
export const offered = (preset) => !preset.recorded || reachable(preset.recorded.file);

const LETTERS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const noteNumber = (name) => {
  const [, letter, flat, octave] = name.match(/^([A-G])(b?)(-?\d)$/);
  return 12 * (Number(octave) + 1) + LETTERS[letter] - flat.length;
};

async function source(file) {
  if (BUNDLED.has(file)) return (await import(`../samples/${file}.js`)).default;
  if (!reachable(file)) throw new Error('not available here');
  const url = `${REMOTE}${file}-mp3.js`;
  let cache = null;
  try { cache = await caches.open('tapeloft-sounds'); } catch { /* private windows may have no cache */ }
  let res = await cache?.match(url);
  if (!res) {
    res = await fetch(url);
    if (!res.ok) throw new Error(`download failed (${res.status})`);
    try { await cache?.put(url, res.clone()); } catch { /* not enough room to keep it */ }
  }
  const text = await res.text();
  return Object.fromEntries([...text.matchAll(/"([A-G]b?-?\d)": "data:audio\/mp3;base64,([^"]+)"/g)].map((m) => [noteNumber(m[1]), m[2]]));
}

// Blend the end of the loop into the sound just before its start, so going round does not click.
export const LOOP = { start: 1.1, end: 2.8, fade: 0.3 };
function smoothLoop(buffer) {
  const from = Math.round(LOOP.start * buffer.sampleRate);
  const to = Math.min(buffer.length, Math.round(LOOP.end * buffer.sampleRate));
  const fade = Math.round(LOOP.fade * buffer.sampleRate);
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const d = buffer.getChannelData(ch);
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      d[to - fade + i] = d[to - fade + i] * Math.cos((t * Math.PI) / 2) + d[from - fade + i] * Math.sin((t * Math.PI) / 2);
    }
  }
}

export function loadRecorded(id) {
  const sound = RECORDED.find((s) => s.id === id);
  if (!sound) return Promise.resolve();
  const { file, held } = sound;
  if (banks.has(file)) return Promise.resolve();
  if (!loading.has(file)) {
    loading.set(file, (async () => {
      const decoder = new OfflineAudioContext(1, 1, 44100);
      const notes = new Map();
      let peak = 0;
      for (const [midi, data] of Object.entries(await source(file))) {
        const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
        const buffer = await decoder.decodeAudioData(bytes.buffer);
        for (let ch = 0; ch < buffer.numberOfChannels; ch++) for (const v of buffer.getChannelData(ch)) peak = Math.max(peak, Math.abs(v));
        if (held && buffer.duration > LOOP.end) smoothLoop(buffer);
        notes.set(Number(midi), buffer);
      }
      if (!notes.size) throw new Error('the recording is empty');
      banks.set(file, { notes, scale: 1 / (peak || 1) });
    })().catch((err) => { loading.delete(file); throw err; }));
  }
  return loading.get(file);
}

// Which recording each drum machine kit plays. `lanes` takes single drums from another one.
export const KIT_RECORDINGS = {
  studio: { bank: 'standard' }, boom: { bank: 'tr808', rate: 0.9 }, lofi: { bank: 'jazz', rate: 0.96, lowpass: 7500 },
  eight: { bank: 'tr808' }, trap: { bank: 'electronic', lanes: { 0: ['tr808', 0.85] } }, house: { bank: 'electronic' },
  rock: { bank: 'power' }, tight: { bank: 'room', rate: 1.06 }, soft: { bank: 'brush' }, deep: { bank: 'tr808', rate: 0.8 }
};
const kits = new Map(); // name -> [{ buffer, peak }] by lane
export const kitOf = (name) => kits.get(name);

export function loadKit(id) {
  const recording = KIT_RECORDINGS[id];
  if (!recording) return Promise.resolve();
  const names = [recording.bank, ...Object.values(recording.lanes || {}).map(([bank]) => bank)];
  return Promise.all(names.map((name) => {
    const key = `kit:${name}`;
    if (kits.has(name)) return null;
    if (!loading.has(key)) {
      loading.set(key, (async () => {
        const decoder = new OfflineAudioContext(2, 1, 44100);
        const lanes = [];
        for (const [lane, data] of Object.entries((await import(`../samples/kits/${name}.js`)).default)) {
          const buffer = await decoder.decodeAudioData(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer);
          let peak = 0;
          for (let ch = 0; ch < buffer.numberOfChannels; ch++) for (const v of buffer.getChannelData(ch)) peak = Math.max(peak, Math.abs(v));
          lanes[lane] = { buffer, peak: peak || 1 };
        }
        kits.set(name, lanes);
      })().catch((err) => { loading.delete(key); throw err; }));
    }
    return loading.get(key);
  }));
}

// Load every recorded instrument and drum kit a song uses. Resolves with the names that could not be loaded.
export async function loadSounds(project) {
  await Promise.allSettled(project.tracks.filter((t) => t.type === 'drum').map((t) => loadKit(t.sound)));
  const ids = [...new Set(project.tracks.filter((t) => t.type === 'synth' && t.sound.startsWith('gm-')).map((t) => t.sound))];
  const results = await Promise.allSettled(ids.map(loadRecorded));
  return ids.filter((_, i) => results[i].status === 'rejected').map((id) => RECORDED.find((s) => s.id === id)?.name || id);
}
