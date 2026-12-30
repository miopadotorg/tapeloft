// Original starter loops, written as notes so they stay editable and follow the tempo.
const drums = (id, name, sound, rows) => {
  const notes = [];
  for (const [lane, pat] of Object.entries(rows)) {
    [...pat].forEach((ch, i) => {
      if (ch !== '.') notes.push({ p: Number(lane), s: i / 4, d: 0.25, v: ch === 'X' ? 1 : ch === 'x' ? 0.8 : 0.45 });
    });
  }
  return { id, name, type: 'drum', sound, bars: Object.values(rows)[0].length / 16, notes };
};

const tune = (id, name, sound, bars, list) => ({
  id, name, type: 'synth', sound, bars,
  notes: list.flatMap(([s, pitches, d, v = 0.8]) => [].concat(pitches).map((p) => ({ p, s, d, v })))
});

export const LOOPS = [
  drums('head-nod', 'Head nod', 'lofi', { 0: 'X......x..X.....', 1: '....X.......X...', 3: 'x.o.x.o.x.o.x.oo' }),
  drums('floor', 'Four on the floor', 'studio', { 0: 'X...X...X...X...', 2: '....x.......x...', 3: 'o.o.o.o.o.o.o.o.', 4: '..x...x...x...x.' }),
  drums('half', 'Slow half-time', 'boom', { 0: 'X......x.x......X.....x...x.....', 1: '........X...............X.......', 3: 'x.x.x.x.x.x.xxxxx.x.x.x.x.x.x.x.' }),
  drums('break', 'Loose break', 'studio', { 0: 'X.x.......xx....', 1: '....X..o.o..X..o', 3: 'x.x.x.x.x.x.x.x.' }),
  drums('hands', 'Claps and shaker', 'studio', { 2: '....X.......X..x', 7: 'xoxoxoxoxoxoxoxo' }),
  tune('root-walk', 'Root walk bass', 'gm-electric_bass_finger', 4, [
    [0, 33, 1.4], [1.5, 33, 0.4], [2.5, 45, 0.4], [3, 40, 0.8],
    [4, 29, 1.4], [5.5, 29, 0.4], [6.5, 41, 0.4], [7, 36, 0.8],
    [8, 36, 1.4], [9.5, 36, 0.4], [10.5, 48, 0.4], [11, 43, 0.8],
    [12, 31, 1.4], [13.5, 31, 0.4], [14.5, 43, 0.4], [15, 38, 0.8]
  ]),
  tune('deep-sub', 'Deep sub', 'sub', 2, [[0, 33, 2.5], [2.75, 33, 0.5], [3.5, 36, 0.5], [4, 29, 3], [7, 31, 1]]),
  tune('dusk-chords', 'Dusk chords (Am F C G)', 'gm-electric_piano_1', 4, [
    [0, [57, 60, 64, 67], 2.4, 0.7], [2.5, [57, 60, 64], 1.2, 0.55],
    [4, [53, 57, 60, 64], 2.4, 0.7], [6.5, [53, 57, 60], 1.2, 0.55],
    [8, [55, 60, 64, 67], 2.4, 0.7], [10.5, [55, 60, 64], 1.2, 0.55],
    [12, [55, 59, 62, 65], 2.4, 0.7], [14.5, [55, 59, 62], 1.2, 0.55]
  ]),
  tune('slow-bed', 'Slow string bed', 'gm-string_ensemble_1', 4, [[0, [57, 64, 72], 4], [4, [53, 65, 69], 4], [8, [55, 64, 72], 4], [12, [55, 62, 71], 4]]),
  tune('glass-arp', 'Glass arpeggio', 'pluck', 2, [69, 72, 76, 81, 76, 72, 69, 76, 65, 69, 72, 77, 72, 69, 65, 72].map((p, i) => [i / 2, p, 0.4, i % 4 ? 0.6 : 0.85])),
  tune('window', 'Window melody', 'gm-vibraphone', 4, [[0, 76, 1], [1.5, 74, 0.5], [2, 72, 1.5], [4, 69, 1], [5, 72, 1], [6, 77, 1.5], [8, 79, 1], [9.5, 76, 0.5], [10, 72, 2], [12, 74, 1.5], [13.5, 71, 0.5], [14, 67, 2]]),
  tune('hook', 'Bright hook', 'lead', 2, [[0, 81, 0.5], [0.75, 79, 0.5], [1.5, 76, 1], [3, 74, 0.5], [3.5, 76, 0.5], [4, 72, 1.5], [6, 74, 0.5], [6.5, 76, 0.5], [7, 69, 1]]),

  drums('house-drive', 'House drive', 'studio', { 0: 'X...X...X...X...', 1: '....x.......x...', 3: '..x...x...x...x.', 7: 'oooooooooooooooo' }),
  drums('trap-roll', 'Trap rolls', 'boom', { 0: 'X......x..x.....X......x.x......', 2: '........X...............X.......', 3: 'x.x.x.x.xxxxx.x.x.x.xxx.x.x.xxxx' }),
  drums('afro-bounce', 'Lagos bounce', 'studio', { 0: 'X...X..X..X.X...', 1: '...x..x....x..x.', 3: 'x.xx.x.xx.xx.x.x', 6: '......o.......o.' }),
  drums('pop-straight', 'Straight pop', 'studio', { 0: 'X.......X.x.....', 1: '....X.......X...', 3: 'x.x.x.x.x.x.x.x.' }),
  drums('rnb-pocket', 'Pocket groove', 'lofi', { 0: 'X..x....x.......', 2: '....X.......X..o', 3: 'x.o.x.ooxo..x.o.' }),
  tune('808-slide', 'Low 808 line', 'sub', 2, [[0, 33, 1.4], [1.75, 45, 0.25], [2.5, 36, 1.2], [4, 29, 2.4], [6.5, 31, 1.4]]),
  tune('house-bass', 'Offbeat house bass', 'gm-electric_bass_finger', 2, [0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5].map((s, i) => [s, i < 4 ? 33 : 29, 0.4])),
  tune('porch', 'Porch guitar', 'gm-acoustic_guitar_nylon', 2, [57, 64, 69, 72, 71, 64, 69, 64, 53, 60, 65, 69, 67, 60, 65, 60].map((p, i) => [i / 2, p, 0.9, i % 4 ? 0.6 : 0.85])),
  tune('highlife', 'Highlife guitar', 'gm-acoustic_guitar_nylon', 2, [[0, 69, 0.4], [0.75, 72, 0.4], [1.5, 76, 0.4], [2, 74, 0.4], [2.75, 72, 0.4], [3.5, 69, 0.4], [4, 67, 0.4], [4.75, 72, 0.4], [5.5, 74, 0.4], [6, 76, 0.4], [6.75, 74, 0.4], [7.5, 72, 0.4]]),
  tune('strum', 'Open strums', 'gm-acoustic_guitar_nylon', 4, [0, 4, 8, 12].flatMap((s, i) => { const c = [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]][i]; return [[s, c, 1.4], [s + 1.5, c, 0.9, 0.55], [s + 2.5, c, 1.4, 0.7]]; })),
  tune('organ-stabs', 'Organ stabs', 'gm-drawbar_organ', 2, [[0.5, [57, 60, 64], 0.3], [1.5, [57, 60, 64], 0.3], [2.75, [57, 60, 64], 0.5], [4.5, [53, 57, 60], 0.3], [5.5, [53, 57, 60], 0.3], [6.75, [55, 59, 62], 0.5]]),
  tune('night-pad', 'Night drive pad', 'pad', 4, [[0, [57, 60, 64, 71], 8], [8, [53, 57, 60, 64], 4], [12, [55, 59, 62, 66], 4]]),
  tune('neon', 'Neon arpeggio', 'lead', 1, [57, 64, 69, 72, 57, 64, 69, 76, 57, 64, 69, 72, 57, 64, 71, 76].map((p, i) => [i / 4, p, 0.2, i % 4 ? 0.5 : 0.8]))
];

// Instrument group, genre, tempo it was written at, and the key pitched loops are in.
const TAGS = {
  'head-nod': ['Drums', 'Lo-fi', 86], floor: ['Drums', 'House', 124], half: ['Drums', 'Hip hop', 140], break: ['Drums', 'Hip hop', 96],
  hands: ['Percussion', 'Pop', 100], 'house-drive': ['Drums', 'House', 124], 'trap-roll': ['Drums', 'Trap', 140],
  'afro-bounce': ['Percussion', 'Afrobeat', 108], 'pop-straight': ['Drums', 'Pop', 112], 'rnb-pocket': ['Drums', 'R&B', 82],
  'root-walk': ['Bass', 'Lo-fi', 86], 'deep-sub': ['Bass', 'Hip hop', 90], '808-slide': ['Bass', 'Trap', 140], 'house-bass': ['Bass', 'House', 124],
  'dusk-chords': ['Keys', 'Lo-fi', 86], 'slow-bed': ['Strings', 'R&B', 80], 'glass-arp': ['Synth', 'Pop', 112], window: ['Keys', 'Lo-fi', 86],
  hook: ['Synth', 'Pop', 120], porch: ['Guitar', 'R&B', 92], highlife: ['Guitar', 'Afrobeat', 108], strum: ['Guitar', 'Pop', 96],
  'organ-stabs': ['Keys', 'House', 122], 'night-pad': ['Synth', 'Trap', 130], neon: ['Synth', 'House', 124]
};
for (const loop of LOOPS) {
  const [instrument, genre, bpm] = TAGS[loop.id];
  Object.assign(loop, { instrument, genre, bpm, key: loop.type === 'synth' ? { root: 9, scale: 'minor' } : null });
}

const shot = (id, name, instrument, type, sound, p, d = 0.25) => ({ id, name, instrument, genre: 'One shot', type, sound, bars: 0.25, oneShot: true, key: null, notes: [].concat(p).map((pitch) => ({ p: pitch, s: 0, d, v: 0.9 })) });
export const SHOTS = [
  shot('s-kick', 'Studio kick', 'Drums', 'drum', 'studio', 0), shot('s-boom', 'Boom kick', 'Drums', 'drum', 'boom', 0),
  shot('s-snare', 'Studio snare', 'Drums', 'drum', 'studio', 1), shot('s-clap', 'Wide clap', 'Percussion', 'drum', 'studio', 2),
  shot('s-hat', 'Closed hat', 'Percussion', 'drum', 'studio', 3), shot('s-open', 'Open hat', 'Percussion', 'drum', 'studio', 4),
  shot('s-crash', 'Crash', 'Percussion', 'drum', 'studio', 8), shot('s-sub', 'Sub hit', 'Bass', 'synth', 'sub', 33, 2),
  shot('s-ep', 'Electric piano chord', 'Keys', 'synth', 'gm-electric_piano_1', [57, 60, 64, 67], 2), shot('s-pluck', 'Guitar chord', 'Guitar', 'synth', 'gm-acoustic_guitar_nylon', [45, 57, 60, 64], 2),
  shot('s-bell', 'Bell tone', 'Keys', 'synth', 'gm-vibraphone', 81, 1), shot('s-str', 'String swell', 'Strings', 'synth', 'gm-string_ensemble_1', [57, 64, 72], 3)
];
