// SongStarter and the ready-made beats: new song ideas built from musical rules and a random seed.
// Nothing here is a trained model; the same seed always gives the same idea.
import { newProject, newTrack, newNoteClip, SCALES, NOTE_NAMES } from './model.js';
import { presetRack } from './effects.js';

function random(seed) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  const next = () => (s = (s * 48271) % 2147483647) / 2147483647;
  next(); next();
  return next;
}

const rows = (spec) => Object.entries(spec).flatMap(([lane, pattern]) =>
  [...pattern].flatMap((ch, i) => (ch === '.' ? [] : [{ p: Number(lane), s: i / 4, d: 0.25, v: ch === 'X' ? 1 : ch === 'x' ? 0.8 : 0.45 }])));

// degrees are steps of the scale (0 is the home chord). bass rows are [start beat, length, octave jump].
export const GENRES = {
  'Hip hop': {
    bpm: [82, 96], scale: 'minor', kits: ['boom', 'lofi'], chords: ['gm-electric_piano_1', 'wurli', 'pad'], bass: ['sub', 'gm-acoustic_bass'], melody: ['bell', 'gm-vibraphone', 'gm-flute'], fx: 'Lo-fi tape',
    drums: [{ 0: 'X......x..X.....', 1: '....X.......X...', 3: 'x.o.x.o.x.o.x.oo' }, { 0: 'X..x......x..x..', 1: '....X.......X..o', 3: 'x.x.x.x.x.x.x.x.' }],
    progressions: [[0, 5, 2, 6], [0, 3, 4, 3], [5, 6, 0, 0]], line: [[0, 1.5], [1.75, 0.25], [2.5, 1.2]], comp: [[0, 2.4], [2.5, 1.3]], busy: 0.3
  },
  Trap: {
    bpm: [132, 148], scale: 'minor', kits: ['trap', 'eight'], chords: ['dark-pad', 'gm-choir_aahs', 'gm-acoustic_grand_piano'], bass: ['808', 'sub'], melody: ['bell', 'kalimba', 'gm-flute'], fx: 'Dreamy',
    drums: [{ 0: 'X......x..x.....', 2: '........X.......', 3: 'x.x.x.x.xxxxx.x.' }, { 0: 'X.......x...x...', 2: '........X.......', 3: 'x.x.xxx.x.x.xxxx' }],
    progressions: [[0, 0, 5, 4], [0, 5, 0, 6], [0, 3, 0, 4]], line: [[0, 2.2], [2.75, 1]], comp: [[0, 4]], busy: 0.45
  },
  House: {
    bpm: [120, 126], scale: 'minor', kits: ['house'], chords: ['organ', 'trance', 'gm-acoustic_grand_piano'], bass: ['bass', 'reese'], melody: ['soft-lead', 'pluck', 'marimba'], fx: 'Wide synth',
    drums: [{ 0: 'X...X...X...X...', 1: '....x.......x...', 3: '..x...x...x...x.', 7: 'oooooooooooooooo' }],
    progressions: [[0, 3, 4, 3], [0, 5, 6, 4], [3, 4, 0, 0]], line: [[0.5, 0.4], [1.5, 0.4], [2.5, 0.4], [3.5, 0.4]], comp: [[0.5, 0.4], [1.5, 0.4], [2.75, 0.6]], busy: 0.4
  },
  Pop: {
    bpm: [96, 116], scale: 'major', kits: ['studio', 'tight'], chords: ['gm-acoustic_grand_piano', 'gm-acoustic_guitar_steel', 'pad'], bass: ['gm-electric_bass_finger', 'pick-bass'], melody: ['square-lead', 'gm-flute', 'gm-violin'], fx: 'Big hall',
    drums: [{ 0: 'X.......X.x.....', 1: '....X.......X...', 3: 'x.x.x.x.x.x.x.x.' }, { 0: 'X...X...X...X...', 2: '....X.......X...', 3: 'x.x.x.x.x.x.x.x.' }],
    progressions: [[0, 4, 5, 3], [0, 5, 3, 4], [5, 3, 0, 4]], line: [[0, 0.9], [1, 0.9], [2, 0.9], [3, 0.9]], comp: [[0, 1.9], [2, 1.9]], busy: 0.4
  },
  'R&B': {
    bpm: [68, 86], scale: 'minor', kits: ['lofi', 'soft'], chords: ['gm-electric_piano_1', 'wurli', 'air'], bass: ['gm-electric_bass_finger', 'sub'], melody: ['gm-vibraphone', 'gm-alto_sax', 'soft-lead'], fx: 'Dreamy',
    drums: [{ 0: 'X..x....x.......', 2: '....X.......X..o', 3: 'x.o.x.ooxo..x.o.' }],
    progressions: [[3, 4, 2, 5], [0, 3, 6, 2], [5, 4, 0, 0]], line: [[0, 1.4], [2, 0.6], [2.75, 1]], comp: [[0, 3.6]], busy: 0.25, sevenths: true
  },
  'Lo-fi': {
    bpm: [72, 88], scale: 'major', kits: ['lofi'], chords: ['wurli', 'gm-electric_piano_1', 'gm-acoustic_guitar_nylon'], bass: ['sub', 'gm-acoustic_bass'], melody: ['kalimba', 'music-box', 'gm-vibraphone'], fx: 'Lo-fi tape',
    drums: [{ 0: 'X......x..X.....', 1: '....X.......X...', 3: 'o.x.o.x.o.x.o.x.' }],
    progressions: [[1, 4, 0, 5], [3, 2, 1, 0], [0, 5, 1, 4]], line: [[0, 2], [2.5, 1.2]], comp: [[0, 2.2], [2.5, 1.2]], busy: 0.3, sevenths: true
  },
  Afrobeat: {
    bpm: [100, 112], scale: 'minor', kits: ['studio', 'house'], chords: ['gm-electric_guitar_clean', 'gm-marimba', 'organ'], bass: ['gm-electric_bass_finger', 'bass'], melody: ['gm-trumpet', 'gm-marimba', 'gm-flute'], fx: 'Phase clean',
    drums: [{ 0: 'X...X..X..X.X...', 1: '...x..x....x..x.', 3: 'x.xx.x.xx.xx.x.x', 6: '......o.......o.' }],
    progressions: [[0, 4, 5, 3], [0, 3, 4, 3], [5, 4, 0, 4]], line: [[0, 0.7], [1.5, 0.4], [2.5, 0.7], [3.5, 0.4]], comp: [[0, 0.3], [0.75, 0.3], [1.5, 0.3], [2.5, 0.3], [3.25, 0.3]], busy: 0.5
  },
  Dangdut: {
    bpm: [116, 132], scale: 'minor', kits: ['kendang'], chords: ['gm-drawbar_organ', 'muted-guitar', 'rock-organ'], bass: ['gm-electric_bass_finger', 'pick-bass'], melody: ['suling', 'gm-pan_flute', 'soft-lead'], fx: 'Big hall',
    drums: [{ 0: 'X.....X...X.....', 1: '...x......x..x.x', 3: 'o.o.o.o.o.o.o.o.', 5: '....x.......x...' }],
    progressions: [[0, 3, 4, 0], [0, 6, 5, 4], [3, 0, 4, 0]], line: [[0, 0.9], [1.5, 0.4], [2, 0.9], [3, 0.9]], comp: [[0.5, 0.3], [1.5, 0.3], [2.5, 0.3], [3.5, 0.3]], busy: 0.55
  }
};

// The rules above are for four beats in a bar. Other bars are made of groups of two, three or four.
const GROUPS = { 2: [2], 3: [3], 4: [4], 5: [3, 2], 6: [3, 3], 7: [4, 3] };
// Which beats of the four-beat groove a group plays: three beats keep one kick and two answers.
const GROOVE = { 2: [0, 1], 3: [0, 1, 3], 4: [0, 1, 2, 3] };
const groupsOf = (beats) => {
  let from = 0;
  return GROUPS[beats].map((size) => { const group = { from, size }; from += size; return group; });
};
const fitDrums = (notes, groups) => groups.flatMap(({ from, size }) => GROOVE[size].flatMap((beat, i) =>
  notes.filter((n) => Math.floor(n.s) === beat).map((n) => ({ ...n, s: from + i + n.s - beat })))).sort((a, b) => a.p - b.p || a.s - b.s);
// Bass and chord rhythms start again with each group, and stop where it ends.
const fitRhythm = (list, groups) => groups.flatMap(({ from, size }) =>
  list.filter(([s]) => s < size).map(([s, d]) => [from + s, Math.min(d, size - s)]));

const pick = (list, rnd) => list[Math.floor(rnd() * list.length)];

// beats: how many in a bar, 2 to 7.
export function idea(genreName, seed, root = null, beats = 4) {
  const g = GENRES[genreName];
  const rnd = random(seed * 31 + [...genreName].reduce((n, c) => n + c.charCodeAt(0), 0));
  const key = { root: root ?? Math.floor(rnd() * 12), scale: g.scale };
  const bpm = Math.round(g.bpm[0] + rnd() * (g.bpm[1] - g.bpm[0]));
  const scale = SCALES[g.scale];
  // The note `step` places up the scale from the key note in the given octave.
  const note = (step, octave) => 12 * (octave + 1) + key.root + 12 * Math.floor(step / 7) + scale[((step % 7) + 7) % 7];
  const progression = pick(g.progressions, rnd);
  const chord = (degree) => (g.sevenths ? [0, 2, 4, 6] : [0, 2, 4]).map((i) => note(degree + i, degree > 3 ? 2 : 3) + 12);
  // Chord symbols, such as Am or Cmaj7, for the melody model.
  const symbol = (degree) => {
    const [root, third, fifth, seventh] = [0, 2, 4, 6].map((i) => note(degree + i, 3));
    const triad = third - root === 4 ? (fifth - root === 8 ? 'aug' : '') : fifth - root === 6 ? 'dim' : 'm';
    const top = !g.sevenths || triad === 'dim' || triad === 'aug' ? '' : seventh - root === 11 ? 'maj7' : '7';
    return `${NOTE_NAMES[root % 12]}${triad}${top}`;
  };

  const groups = groupsOf(beats);
  const line = fitRhythm(g.line, groups);
  const comp = fitRhythm(g.comp, groups);
  const beat = pick(g.drums, rnd);
  const drums = [0, 1].flatMap((bar) => fitDrums(rows(beat), groups).map((n) => ({ ...n, s: n.s + bar * beats })));
  const bass = progression.flatMap((degree, bar) => line.map(([s, d], i) => ({
    p: note(degree, 1) + (i && rnd() < 0.2 ? 12 : 0) + (i === line.length - 1 && rnd() < 0.3 ? 7 : 0), s: bar * beats + s, d, v: i ? 0.75 : 0.9
  })));
  const chords = progression.flatMap((degree, bar) => comp.flatMap(([s, d], i) => chord(degree).map((p) => ({ p, s: bar * beats + s, d, v: i ? 0.55 : 0.7 }))));
  // A two-bar motif, answered with its ending changed, mostly on chord notes.
  const isStrong = (step) => groups.some(({ from, size }) => step >= from * 2 && step < (from + size) * 2 && (step - from * 2) % 4 === 0);
  const motif = [];
  const perBar = beats * 2; // eighth notes
  for (let step = 0; step < perBar * 2; step++) {
    const strong = isStrong(step % perBar);
    if (rnd() < (strong ? g.busy + 0.3 : g.busy * 0.6)) motif.push({ step, tone: strong ? pick([0, 2, 4], rnd) : pick([0, 1, 2, 3, 4, 5], rnd) });
  }
  if (!motif.length) motif.push({ step: 0, tone: 0 }, { step: perBar, tone: 2 });
  const melody = progression.flatMap((degree, bar) => {
    const half = (bar % 2) * perBar;
    const part = motif.filter((m) => m.step >= half && m.step < half + perBar);
    return part.map((m, i) => {
      const s = (m.step - half) / 2;
      const next = part[i + 1] ? (part[i + 1].step - half) / 2 : beats;
      const tone = bar === 3 && i === part.length - 1 ? 0 : m.tone;
      return { p: note(degree + tone, 4), s: bar * beats + s, d: Math.max(0.25, Math.min(1.5, next - s) * 0.9), v: isStrong(m.step - half) ? 0.85 : 0.65 };
    });
  });

  const chordSound = pick(g.chords, rnd);
  const bassSound = pick(g.bass, rnd);
  const lead = pick(g.melody, rnd);
  return {
    genre: genreName, seed, bpm, key, chords: progression.map(symbol),
    name: `${pick(['Night', 'Paper', 'Harbor', 'Amber', 'Quiet', 'Neon', 'Coastal', 'Velvet'], rnd)} ${pick(['drive', 'window', 'signal', 'bloom', 'echo', 'tide', 'street', 'moon'], rnd)}`,
    detail: `${genreName} · ${NOTE_NAMES[key.root]} ${g.scale === 'major' ? 'maj' : 'min'} · ${bpm} bpm`,
    parts: [
      { type: 'drum', sound: pick(g.kits, rnd), name: 'Drums', notes: drums, bars: 2, vol: 0.78 },
      { type: 'synth', sound: bassSound, name: 'Bass', notes: bass, bars: 4, vol: 0.68 },
      { type: 'synth', sound: chordSound, name: 'Chords', notes: chords, bars: 4, vol: 0.62, pan: -0.18, fx: g.fx },
      { type: 'synth', sound: lead, name: 'Melody', notes: melody, bars: 4, vol: 0.55, pan: 0.18, fx: 'Dreamy' }
    ]
  };
}

// A whole song from an idea: eight bars with every part.
export function ideaProject(made, bars = 8) {
  const p = newProject(made.name[0].toUpperCase() + made.name.slice(1));
  p.bpm = made.bpm;
  p.key = { ...made.key };
  p.loop = { on: true, start: 0, end: bars * 4 };
  for (const part of made.parts) {
    const t = newTrack(part.type, p, { sound: part.sound, name: part.name, vol: part.vol, pan: part.pan || 0 });
    if (part.fx) { t.rack = presetRack(part.fx); t.preset = part.fx; }
    t.clips.push(newNoteClip(0, 1, structuredClone(part.notes), { name: `${part.name} idea`, length: bars * 4, pattern: part.bars * 4 }));
    p.tracks.push(t);
  }
  return p;
}

export const BEATS = Object.keys(GENRES).flatMap((genre, g) => [1, 2, 3].map((n) => ({ id: `${genre}-${n}`, genre, seed: g * 10 + n })));
