// Project data model. Times are in beats (quarter notes) unless a name says seconds.
// Beats in a bar. A live binding, so every importer sees the open song's time signature.
export let BAR = 4;
export const setBar = (n) => { BAR = n || 4; };
export const TRACK_COLORS = ['#1fc16b', '#ffb014', '#ff6a13', '#2f95ff', '#b400ff', '#f02d1e', '#22d3e0', '#ff3f8e'];
export const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
export const SCALES = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] };
export const keyName = (key) => (key.root < 0 ? 'Key' : `${NOTE_NAMES[key.root]} ${key.scale === 'major' ? 'maj' : 'min'}`);
export const inKey = (key, midi) => key.root < 0 || SCALES[key.scale].includes((((midi - key.root) % 12) + 12) % 12);

export const uid = () => Math.random().toString(36).slice(2, 10);
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Voice goes on "Vocals", then "Vocals 2"; imported sound keeps to tracks of its own.
export function voiceName(project) {
  const taken = new Set(project.tracks.map((t) => t.name));
  let name = 'Vocals';
  for (let n = 2; taken.has(name); n++) name = `Vocals ${n}`;
  return name;
}
const isTake = (c) => c.recorded || c.takes || /^Take/.test(c.name);
export const isVoice = (t) => t?.type === 'audio' && (t.clips.length ? t.clips.some(isTake) : /^(vocals|voice)/i.test(t.name));
// A track the microphone may record on: empty, or already holding recordings.
export const canRecordVoice = (t) => t?.type === 'audio' && (!t.clips.length || isVoice(t));

export function newTrack(type, project, extra = {}) {
  const n = project.tracks.length;
  const names = { drum: 'Drums', synth: 'Keys', audio: 'Audio', sampler: 'Sampler' };
  const sound = { drum: 'studio', synth: 'gm-electric_piano_1', audio: null, sampler: null };
  return {
    id: uid(), type, name: names[type], color: TRACK_COLORS[n % TRACK_COLORS.length],
    sound: sound[type], vol: 0.8, pan: 0, mute: false, solo: false, rack: [], preset: null,
    auto: {}, autoParam: 'volume', clips: [],
    ...(type === 'sampler' ? { pads: PAD_NAMES.map((name, i) => ({ audioId: `kit-${i}`, name })) } : {}),
    ...extra
  };
}

export function newNoteClip(start, bars = 1, notes = [], extra = {}) {
  return { id: uid(), type: 'notes', name: 'Pattern', start, length: bars * BAR, pattern: bars * BAR, offset: 0, notes, ...extra };
}

export function newProject(name = 'Untitled song') {
  return {
    id: uid(), version: 2, name, bpm: 96, swing: 0, sig: 4, key: { root: -1, scale: 'major' }, notes: '',
    loop: { on: false, start: 0, end: 16 }, metronome: false, countIn: false,
    master: { vol: 0.85, preset: 'off', intensity: 0.5, gain: 0 }, tracks: []
  };
}

export const PAD_NAMES = [
  'Kick', 'Snare', 'Clap', 'Hat', 'Deep kick', 'Rim', 'Open hat', 'Crash',
  'Am stab', 'F stab', 'C stab', 'G stab', 'Sub A', 'Sub F', 'Bell', 'Zap'
];

// Bring songs saved by earlier versions up to the current shape.
export function upgrade(project) {
  const base = newProject();
  for (const key of ['sig', 'key', 'notes']) project[key] ??= base[key];
  project.master = { ...base.master, ...project.master };
  for (const t of project.tracks) {
    if (!t.rack) {
      const fx = t.fx || {};
      const rack = [];
      const add = (type, p) => rack.push({ id: uid(), type, on: true, p });
      if (fx.drive > 0) add('overdrive', { drive: fx.drive, tone: 0.7, volume: 0.7 });
      if (fx.low || fx.mid || fx.high) add('eq', { low: 0.5 + fx.low / 24, mid: 0.5 + fx.mid / 24, high: 0.5 + fx.high / 24 });
      if (fx.tone < 1) add('filter', { mode: 'LPF', frequency: fx.tone, resonance: 0.1, depth: 0, rate: 0.3 });
      if (fx.comp > 0) add('comp', { amount: fx.comp, gain: 0 });
      if (fx.delay > 0) add('delay', { time: '3/16', feedback: 0.36, mix: fx.delay });
      if (fx.reverb > 0) add('reverb', { type: 'Hall', mix: fx.reverb, size: 0.6, tone: 0.7 });
      t.rack = rack;
      delete t.fx;
    }
    t.auto ??= {};
    t.autoParam ??= 'volume';
  }
  project.version = 2;
  return project;
}

// A pattern nobody has written in yet, such as the one a new song starts with. A track that keeps other
// patterns under its letters is not blank.
const isBlank = (t, c) => c.type === 'notes' && !c.notes.length && !Object.values(t.slots || {}).some((s) => s.notes.length);
export const isEmptyTrack = (t) => t.clips.every((c) => isBlank(t, c));
// Makes room for a clip: takes away the blank patterns it covers. `placed` is that clip, if it is on the
// track already; a blank one moves no other out of the way.
export function clearBlank(t, start, length, placed = null) {
  if (placed && isBlank(t, placed)) return;
  t.clips = t.clips.filter((c) => !isBlank(t, c) || c.start >= start + length || c.start + c.length <= start);
}

export const clipBeats = (clip, bpm) => (clip.type === 'audio' ? (clip.dur * bpm) / 60 : clip.length);

// Where a note was before Humanize moved it. If it was edited since, that is where it is now.
export const homeOf = (n) => (n.was?.s === n.s ? n.was.s0 : n.s);

// Expand a note clip (which repeats its pattern) into clip-relative events. `home` is the beat the note
// belongs to, which decides whether it swings.
export function noteEvents(clip) {
  const out = [];
  const { pattern, offset, length } = clip;
  for (let rep = Math.floor(offset / pattern); rep * pattern - offset < length; rep++) {
    for (const n of clip.notes) {
      if (n.s >= pattern) continue;
      const s = rep * pattern + n.s - offset;
      if (s < -1e-6 || s >= length - 1e-6) continue;
      out.push({ p: n.p, s: Math.max(0, s), d: Math.min(n.d, length - s), v: n.v, home: s + homeOf(n) - n.s });
    }
  }
  return out;
}

export function songEnd(project) {
  let end = 0;
  for (const t of project.tracks) for (const c of t.clips) end = Math.max(end, c.start + clipBeats(c, project.bpm));
  return end;
}

// A fade is at most half the clip, like the sliders allow.
export function fitFades(clip) {
  const most = Math.min(8, clip.dur / 2);
  if (clip.fadeIn > most) clip.fadeIn = most;
  if (clip.fadeOut > most) clip.fadeOut = most;
}

// Split a clip at an absolute beat. Returns the two halves, or null if the beat is outside it.
export function splitClip(clip, at, bpm) {
  const rel = at - clip.start;
  if (rel <= 0.01 || rel >= clipBeats(clip, bpm) - 0.01) return null;
  const a = structuredClone(clip);
  const b = structuredClone(clip);
  b.id = uid();
  b.start = at;
  if (clip.type === 'audio') {
    const sec = (rel * 60) / bpm;
    a.dur = sec; a.fadeOut = 0;
    b.offset += sec; b.dur -= sec; b.fadeIn = 0;
    fitFades(a);
    fitFades(b);
  } else {
    a.length = rel;
    b.length -= rel;
    b.offset = (b.offset + rel) % b.pattern;
  }
  return [a, b];
}

// Every sound a song needs: recordings, what they were made from, takes and sampler pads.
export const audioIdsIn = (project) => project.tracks.flatMap((t) => [...t.clips.filter((c) => c.type === 'audio'), ...(t.pads || [])]
  .flatMap((c) => [c.audioId, c.originalAudioId, c.pitch?.from, c.pitch?.to, ...(c.takes || [])].filter(Boolean)));
