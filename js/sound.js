// Instruments are either synthesized here or played from recordings (see sampled.js).
import { RECORDED, LOOP, bankOf, loadRecorded, KIT_RECORDINGS, kitOf, loadKit } from './sampled.js';

// Turn a sound down quickly from wherever it is now, so that stopping it does not click.
export function fadeOut(param, t, tau = 0.006) {
  if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(t);
  else { param.cancelScheduledValues(t); param.setValueAtTime(param.value, t); }
  param.setTargetAtTime(0, t, tau);
}
export const PRESETS = {
  epiano: { name: 'Electric piano', group: 'Keys', fm: { ratio: 1, index: 1.6, decay: 0.5 }, waves: [['sine', 0, 1]], env: [0.004, 1.6, 0.15, 0.35], gain: 0.32 },
  pad: { name: 'Warm pad', group: 'Pads', waves: [['sawtooth', -9, 0.5], ['sawtooth', 9, 0.5], ['triangle', -1200, 0.4]], env: [0.35, 1.2, 0.8, 0.9], filter: [1400, 0.5], gain: 0.2 },
  pluck: { name: 'Pluck', group: 'Synth', waves: [['sawtooth', 0, 0.7], ['square', 1200, 0.25]], env: [0.002, 0.45, 0, 0.2], filter: [3800, 2, 500, 0.25], gain: 0.3 },
  lead: { name: 'Saw lead', group: 'Synth', waves: [['sawtooth', -6, 0.6], ['square', 6, 0.4]], env: [0.01, 0.3, 0.7, 0.18], filter: [3200, 4], vibrato: [5.5, 9], gain: 0.18 },
  sub: { name: 'Sub bass', group: 'Bass', waves: [['sine', 0, 1], ['triangle', 0, 0.3]], env: [0.008, 0.4, 0.8, 0.12], gain: 0.5 },
  bass: { name: 'Synth bass', group: 'Bass', waves: [['sawtooth', 0, 0.6], ['square', -1200, 0.5]], env: [0.005, 0.35, 0.45, 0.1], filter: [1600, 6, 260, 0.18], gain: 0.3 },
  organ: { name: 'Organ', group: 'Keys', waves: [['sine', 0, 0.6], ['sine', 1200, 0.4], ['sine', 1902, 0.25]], env: [0.01, 0.1, 1, 0.06], gain: 0.24 },
  guitar: { name: 'Guitar', group: 'Guitar', pluck: true, waves: [], env: [0.002, 3, 1, 0.12], gain: 0.55 },
  bell: { name: 'Bells', group: 'Mallets', fm: { ratio: 3.51, index: 2.4, decay: 1.2 }, waves: [['sine', 0, 1]], env: [0.002, 2.2, 0, 1.2], gain: 0.25 },
  strings: { name: 'Strings', group: 'Strings', waves: [['sawtooth', -14, 0.34], ['sawtooth', 0, 0.34], ['sawtooth', 13, 0.34]], env: [0.18, 0.8, 0.85, 0.45], filter: [3000, 0.3], vibrato: [4.8, 6], gain: 0.2 },
  grand: { name: 'Soft grand', group: 'Keys', waves: [['triangle', 0, 0.8], ['sine', 1200, 0.3], ['sine', 1902, 0.08]], env: [0.004, 1.6, 0, 0.35], filter: [5200, 0.3, 1400, 1.2], gain: 0.34 },
  'bright-piano': { name: 'Bright piano', group: 'Keys', waves: [['triangle', -3, 0.6], ['square', 3, 0.15], ['sine', 1200, 0.4]], env: [0.002, 1.3, 0, 0.3], filter: [7000, 0.3, 2200, 0.9], gain: 0.3 },
  toy: { name: 'Toy piano', group: 'Keys', fm: { ratio: 5.02, index: 1.4, decay: 0.5 }, waves: [['sine', 0, 1]], env: [0.002, 0.9, 0, 0.4], gain: 0.26 },
  clav: { name: 'Clav', group: 'Keys', waves: [['square', 0, 0.5], ['sawtooth', 4, 0.4]], env: [0.001, 0.5, 0, 0.08], filter: [3400, 7, 900, 0.15], gain: 0.24 },
  harpsi: { name: 'Harpsichord', group: 'Keys', waves: [['sawtooth', 0, 0.5], ['square', 1200, 0.3]], env: [0.001, 1.1, 0, 0.15], filter: [6500, 1, 2600, 0.6], gain: 0.22 },
  wurli: { name: 'Reed piano', group: 'Keys', fm: { ratio: 1.0, index: 0.9, decay: 0.5 }, waves: [['triangle', 0, 0.8], ['square', 0, 0.12]], env: [0.004, 1.4, 0.15, 0.25], vibrato: [5.2, 3], gain: 0.3 },
  'rock-organ': { name: 'Rock organ', group: 'Keys', waves: [['square', 0, 0.3], ['sine', 1200, 0.5], ['sine', 1902, 0.35], ['sine', 2400, 0.25]], env: [0.006, 0.1, 1, 0.08], vibrato: [6.6, 7], gain: 0.18 },
  church: { name: 'Church organ', group: 'Keys', waves: [['sine', -1200, 0.5], ['sine', 0, 0.5], ['sine', 1200, 0.35], ['sine', 1902, 0.2], ['sine', 2800, 0.12]], env: [0.06, 0.2, 1, 0.5], gain: 0.2 },
  accordion: { name: 'Accordion', group: 'Keys', waves: [['square', -9, 0.3], ['sawtooth', 9, 0.35]], env: [0.05, 0.2, 0.9, 0.12], filter: [2800, 1], vibrato: [5.5, 5], gain: 0.18 },
  'soft-lead': { name: 'Soft lead', group: 'Synth', waves: [['triangle', 0, 0.8], ['sine', 1200, 0.2]], env: [0.03, 0.3, 0.8, 0.25], vibrato: [5, 8], gain: 0.32 },
  'square-lead': { name: 'Square lead', group: 'Synth', waves: [['square', 0, 0.6]], env: [0.004, 0.2, 0.8, 0.1], filter: [4200, 1], vibrato: [5.8, 6], gain: 0.16 },
  acid: { name: 'Acid line', group: 'Synth', waves: [['sawtooth', 0, 0.8]], env: [0.002, 0.25, 0.3, 0.08], filter: [2600, 14, 180, 0.22], gain: 0.24 },
  supersaw: { name: 'Super saw', group: 'Synth', waves: [['sawtooth', -22, 0.3], ['sawtooth', -9, 0.3], ['sawtooth', 0, 0.3], ['sawtooth', 9, 0.3], ['sawtooth', 22, 0.3]], env: [0.02, 0.6, 0.8, 0.3], filter: [5200, 0.5], gain: 0.17 },
  chip: { name: 'Chiptune', group: 'Synth', waves: [['square', 0, 0.7], ['square', 1200, 0.15]], env: [0.001, 0.1, 0.9, 0.03], gain: 0.15 },
  trance: { name: 'Trance stab', group: 'Synth', waves: [['sawtooth', -15, 0.5], ['sawtooth', 15, 0.5], ['square', -1200, 0.3]], env: [0.003, 0.3, 0, 0.15], filter: [5000, 3, 700, 0.25], gain: 0.24 },
  'glide-pad': { name: 'Glass pad', group: 'Pads', waves: [['sine', -8, 0.6], ['sine', 8, 0.6], ['triangle', 1200, 0.2]], env: [0.5, 1, 0.8, 1.2], vibrato: [3.5, 5], gain: 0.24 },
  'dark-pad': { name: 'Dark pad', group: 'Pads', waves: [['sawtooth', -11, 0.4], ['square', 11, 0.3], ['sawtooth', -1200, 0.3]], env: [0.4, 1.5, 0.8, 1], filter: [1100, 2], gain: 0.2 },
  choir: { name: 'Choir pad', group: 'Pads', waves: [['sawtooth', -10, 0.4], ['sawtooth', 10, 0.4], ['triangle', 1200, 0.25]], env: [0.25, 0.8, 0.85, 0.7], filter: [1500, 4], vibrato: [5, 11], gain: 0.2 },
  air: { name: 'Air pad', group: 'Pads', waves: [['triangle', -6, 0.6], ['triangle', 1206, 0.4], ['sine', 1902, 0.2]], env: [0.8, 1.5, 0.7, 1.6], filter: [3600, 1], gain: 0.22 },
  'finger-bass': { name: 'Finger bass', group: 'Bass', waves: [['triangle', 0, 0.9], ['sawtooth', 0, 0.2]], env: [0.006, 0.7, 0.3, 0.1], filter: [1100, 1, 300, 0.25], gain: 0.46 },
  'pick-bass': { name: 'Pick bass', group: 'Bass', waves: [['sawtooth', 0, 0.6], ['square', 0, 0.25]], env: [0.002, 0.6, 0.25, 0.08], filter: [2400, 2, 500, 0.12], gain: 0.34 },
  '808': { name: '808 bass', group: 'Bass', waves: [['sine', 0, 1], ['triangle', 0, 0.15]], env: [0.002, 1.6, 0.35, 0.18], gain: 0.55 },
  reese: { name: 'Reese bass', group: 'Bass', waves: [['sawtooth', -18, 0.5], ['sawtooth', 18, 0.5], ['sine', -1200, 0.4]], env: [0.01, 0.5, 0.8, 0.12], filter: [900, 3], gain: 0.28 },
  wobble: { name: 'Wobble bass', group: 'Bass', waves: [['sawtooth', 0, 0.6], ['square', -1200, 0.4]], env: [0.01, 0.3, 0.9, 0.1], filter: [800, 9], vibrato: [4, 30], gain: 0.26 },
  slap: { name: 'Slap bass', group: 'Bass', waves: [['square', 0, 0.4], ['triangle', 0, 0.6]], env: [0.001, 0.4, 0.2, 0.07], filter: [4200, 5, 350, 0.07], gain: 0.38 },
  nylon: { name: 'Nylon guitar', group: 'Guitar', waves: [['triangle', 0, 0.8], ['sine', 1200, 0.25]], env: [0.003, 1.4, 0, 0.2], filter: [2600, 1, 900, 0.4], gain: 0.36 },
  'muted-guitar': { name: 'Muted guitar', group: 'Guitar', pluck: true, waves: [], env: [0.001, 0.22, 0, 0.05], gain: 0.55 },
  banjo: { name: 'Banjo', group: 'Guitar', waves: [['square', 0, 0.3], ['sawtooth', 1200, 0.3]], env: [0.001, 0.45, 0, 0.1], filter: [5200, 3, 1800, 0.15], gain: 0.22 },
  sitar: { name: 'Sitar', group: 'Guitar', waves: [['sawtooth', 0, 0.5]], env: [0.002, 1.8, 0, 0.4], filter: [3200, 9, 1100, 0.7], vibrato: [6, 9], gain: 0.24 },
  koto: { name: 'Koto', group: 'Guitar', waves: [['triangle', 0, 0.7], ['sawtooth', 1200, 0.15]], env: [0.001, 1.1, 0, 0.3], filter: [4200, 2, 1200, 0.3], gain: 0.34 },
  harp: { name: 'Harp', group: 'Guitar', waves: [['triangle', 0, 0.9], ['sine', 1200, 0.2]], env: [0.002, 2.2, 0, 0.8], gain: 0.34 },
  violin: { name: 'Violin', group: 'Strings', waves: [['sawtooth', 0, 0.8]], env: [0.09, 0.4, 0.85, 0.2], filter: [3600, 2], vibrato: [5.6, 14], gain: 0.22 },
  cello: { name: 'Cello', group: 'Strings', waves: [['sawtooth', 0, 0.6], ['square', -1200, 0.2]], env: [0.12, 0.5, 0.85, 0.25], filter: [1500, 2], vibrato: [5, 11], gain: 0.26 },
  pizz: { name: 'Pizzicato', group: 'Strings', waves: [['sawtooth', -6, 0.4], ['triangle', 6, 0.6]], env: [0.002, 0.3, 0, 0.15], filter: [2600, 1, 700, 0.12], gain: 0.34 },
  brass: { name: 'Brass section', group: 'Winds', waves: [['sawtooth', -7, 0.45], ['sawtooth', 7, 0.45]], env: [0.045, 0.35, 0.8, 0.14], filter: [900, 2, 3200, 0.12], vibrato: [5, 4], gain: 0.22 },
  trumpet: { name: 'Trumpet', group: 'Winds', waves: [['sawtooth', 0, 0.6], ['square', 0, 0.2]], env: [0.03, 0.25, 0.8, 0.1], filter: [2600, 3], vibrato: [5.4, 9], gain: 0.2 },
  sax: { name: 'Sax', group: 'Winds', waves: [['square', 0, 0.4], ['sawtooth', 3, 0.4]], env: [0.035, 0.3, 0.8, 0.12], filter: [1900, 4], vibrato: [5.2, 12], gain: 0.21 },
  flute: { name: 'Flute', group: 'Winds', waves: [['sine', 0, 0.9], ['triangle', 1200, 0.12]], env: [0.06, 0.3, 0.85, 0.18], vibrato: [5, 13], gain: 0.34 },
  suling: { name: 'Suling (bamboo flute)', group: 'Winds', waves: [['sine', 0, 0.8], ['triangle', 0, 0.3], ['sine', 1902, 0.08]], env: [0.04, 0.3, 0.8, 0.14], vibrato: [6.2, 22], gain: 0.32 },
  clarinet: { name: 'Clarinet', group: 'Winds', waves: [['square', 0, 0.5], ['sine', 0, 0.4]], env: [0.04, 0.2, 0.9, 0.12], filter: [2200, 0.7], vibrato: [4.6, 5], gain: 0.2 },
  harmonica: { name: 'Harmonica', group: 'Winds', waves: [['square', -12, 0.35], ['square', 12, 0.35]], env: [0.03, 0.2, 0.85, 0.09], filter: [3000, 3], vibrato: [6, 12], gain: 0.16 },
  marimba: { name: 'Marimba', group: 'Mallets', waves: [['sine', 0, 1], ['sine', 2400, 0.15]], env: [0.001, 0.55, 0, 0.3], gain: 0.45 },
  vibes: { name: 'Vibraphone', group: 'Mallets', waves: [['sine', 0, 1], ['sine', 1200, 0.12]], env: [0.002, 2.4, 0, 0.9], vibrato: [5.5, 6], gain: 0.32 },
  kalimba: { name: 'Kalimba', group: 'Mallets', fm: { ratio: 6.27, index: 0.9, decay: 0.15 }, waves: [['sine', 0, 1]], env: [0.001, 0.8, 0, 0.35], gain: 0.38 },
  gamelan: { name: 'Gamelan', group: 'Mallets', fm: { ratio: 2.76, index: 1.8, decay: 0.9 }, waves: [['sine', 0, 0.9], ['sine', -7, 0.5]], env: [0.001, 2, 0, 1.2], gain: 0.24 },
  steel: { name: 'Steel pan', group: 'Mallets', fm: { ratio: 2.0, index: 1.2, decay: 0.25 }, waves: [['sine', 0, 1], ['triangle', 1200, 0.2]], env: [0.002, 0.9, 0, 0.5], gain: 0.3 },
  'music-box': { name: 'Music box', group: 'Mallets', fm: { ratio: 4.01, index: 0.7, decay: 0.4 }, waves: [['sine', 1200, 1]], env: [0.001, 1.4, 0, 0.9], gain: 0.24 },

  // `modes` are the separate tones of a struck object: how high above the note, how loud, how long.
  saron: { name: 'Saron', group: 'Indonesian', modes: [[1, 1, 2.6], [2.71, 0.4, 0.9], [5.15, 0.22, 0.35], [8.4, 0.1, 0.12]], env: [0.001, 2.6, 0, 0.4], gain: 0.34 },
  peking: { name: 'Saron peking', group: 'Indonesian', modes: [[2, 1, 1.6], [5.42, 0.36, 0.5], [10.3, 0.18, 0.18]], env: [0.001, 1.6, 0, 0.3], gain: 0.3 },
  demung: { name: 'Demung', group: 'Indonesian', modes: [[0.5, 1, 3.4], [1.36, 0.42, 1.1], [2.6, 0.24, 0.4], [4.2, 0.1, 0.14]], env: [0.001, 3.4, 0, 0.5], gain: 0.4 },
  gender: { name: 'Gendèr', group: 'Indonesian', modes: [[1, 0.7, 3.8], [1.006, 0.6, 3.8], [2.76, 0.12, 0.5], [5.4, 0.05, 0.15]], env: [0.004, 3.8, 0, 0.7], gain: 0.4 },
  slenthem: { name: 'Slenthem', group: 'Indonesian', modes: [[0.5, 1, 4.5], [0.503, 0.6, 4.5], [1.38, 0.1, 0.5]], env: [0.006, 4.5, 0, 0.8], gain: 0.48 },
  gangsa: { name: 'Gangsa Bali', group: 'Indonesian', modes: [[1, 0.8, 1.9], [1.014, 0.8, 1.9], [2.74, 0.5, 0.8], [2.78, 0.4, 0.8], [5.3, 0.3, 0.3], [8.7, 0.15, 0.1]], env: [0.001, 1.9, 0, 0.12], gain: 0.27 },
  bonang: { name: 'Bonang', group: 'Indonesian', modes: [[1, 1, 1.5], [1.52, 0.42, 0.8], [2.34, 0.3, 0.5], [3.1, 0.24, 0.3], [4.6, 0.1, 0.14]], env: [0.001, 1.5, 0, 0.4], gain: 0.36 },
  kenong: { name: 'Kenong', group: 'Indonesian', modes: [[1, 1, 3.2], [1.004, 0.4, 3.2], [2.02, 0.4, 1.4], [2.9, 0.2, 0.7], [4.3, 0.12, 0.3]], env: [0.002, 3.2, 0, 0.9], gain: 0.36 },
  gong: { name: 'Gong ageng', group: 'Indonesian', modes: [[0.25, 1, 7], [0.2525, 0.9, 7], [0.5, 0.6, 5], [0.76, 0.35, 3], [1.12, 0.22, 2], [1.61, 0.15, 1.4], [2.3, 0.08, 0.8]], env: [0.012, 7, 0, 2.5], gain: 0.42 },
  angklung: { name: 'Angklung', group: 'Indonesian', modes: [[1, 1, Infinity], [2, 0.75, Infinity], [3.98, 0.12, Infinity]], rattle: 9.5, env: [0.02, 0.4, 0.9, 0.25], gain: 0.34 },
  kolintang: { name: 'Kolintang', group: 'Indonesian', modes: [[1, 1, 0.7], [3.94, 0.34, 0.2], [9.2, 0.12, 0.06]], env: [0.001, 0.7, 0, 0.25], gain: 0.42 },
  jegog: { name: 'Jegog bamboo', group: 'Indonesian', modes: [[0.5, 1, 0.9], [1.42, 0.3, 0.2], [2.9, 0.16, 0.08]], env: [0.001, 0.9, 0, 0.25], gain: 0.5 },
  sasando: { name: 'Sasando', group: 'Indonesian', waves: [['triangle', -4, 0.6], ['triangle', 5, 0.5], ['sine', 1200, 0.25]], env: [0.001, 1.8, 0, 0.6], filter: [5600, 2, 1700, 0.4], gain: 0.34 },
  kacapi: { name: 'Kacapi', group: 'Indonesian', waves: [['sawtooth', 0, 0.4], ['triangle', 0, 0.6]], env: [0.001, 1.3, 0, 0.35], filter: [6000, 3, 1300, 0.2], gain: 0.32 },
  rebab: { name: 'Rebab', group: 'Indonesian', waves: [['sawtooth', 0, 0.6], ['square', 0, 0.2]], env: [0.1, 0.4, 0.85, 0.16], filter: [2300, 5], vibrato: [5.9, 24], gain: 0.2 },

  handpan: { name: 'Handpan', group: 'Mallets', modes: [[1, 1, 2.2], [2, 0.55, 1.5], [3, 0.3, 1], [5.1, 0.05, 0.2]], env: [0.002, 2.2, 0, 0.8], gain: 0.36 },
  'singing-bowl': { name: 'Singing bowl', group: 'Mallets', modes: [[1, 0.8, 6], [1.005, 0.7, 6], [2.77, 0.4, 3.5], [2.785, 0.3, 3.5], [5.2, 0.15, 1.6]], env: [0.01, 6, 0, 2.5], gain: 0.3 },
  'temple-bell': { name: 'Temple bell', group: 'Mallets', modes: [[0.5, 0.6, 4.5], [1, 1, 3.6], [1.19, 0.5, 2.6], [1.5, 0.3, 2], [2, 0.5, 1.8], [2.66, 0.2, 0.8]], env: [0.002, 4.5, 0, 2], gain: 0.27 },
  'log-drum': { name: 'Log drum', group: 'Bass', modes: [[1, 1, 0.55], [2.02, 0.35, 0.12], [3.4, 0.14, 0.05]], env: [0.002, 0.55, 0, 0.12], gain: 0.6 },

  'dx-bass': { name: 'FM bass', group: 'Bass', fm: { ratio: 1, index: 3.4, decay: 0.18 }, waves: [['sine', 0, 1]], env: [0.001, 0.7, 0.3, 0.08], gain: 0.42 },
  growl: { name: 'Growl bass', group: 'Bass', fm: { ratio: 0.5, index: 2.6, decay: 1.4 }, waves: [['sawtooth', 0, 0.5]], env: [0.006, 0.4, 0.85, 0.09], filter: [1500, 7], vibrato: [5.4, 12], gain: 0.26 },
  donk: { name: 'Donk bass', group: 'Bass', fm: { ratio: 2, index: 4.5, decay: 0.07 }, waves: [['sine', 0, 1]], env: [0.001, 0.32, 0, 0.06], gain: 0.5 },
  'hyper-lead': { name: 'Hyper lead', group: 'Synth', waves: [['sawtooth', -28, 0.3], ['sawtooth', 0, 0.35], ['sawtooth', 28, 0.3], ['square', 1200, 0.2]], env: [0.004, 0.25, 0.75, 0.12], filter: [7800, 1], gain: 0.16 },
  'fm-stab': { name: 'FM stab', group: 'Synth', fm: { ratio: 3, index: 2.2, decay: 0.12 }, waves: [['sine', 0, 0.7], ['sine', 700, 0.4]], env: [0.001, 0.4, 0, 0.12], gain: 0.28 },
  'whistle-lead': { name: 'Whistle lead', group: 'Synth', waves: [['sine', 0, 1]], env: [0.025, 0.2, 0.9, 0.09], vibrato: [5.6, 17], gain: 0.32 },
  'phonk-bell': { name: 'Phonk cowbell', group: 'Synth', waves: [['square', 0, 0.45], ['square', 684, 0.4]], env: [0.001, 0.38, 0, 0.08], filter: [5200, 3, 2100, 0.12], gain: 0.2 },
  'vapor-keys': { name: 'Vapor keys', group: 'Keys', fm: { ratio: 2, index: 0.8, decay: 0.9 }, waves: [['sine', -11, 0.6], ['sine', 11, 0.6]], env: [0.006, 1.8, 0.2, 0.6], vibrato: [3.2, 9], gain: 0.28 },
  'swell-pad': { name: 'Swell pad', group: 'Pads', waves: [['sawtooth', -16, 0.3], ['sawtooth', 0, 0.3], ['sawtooth', 16, 0.3], ['sawtooth', 700, 0.15]], env: [1.2, 1.5, 0.9, 1.4], filter: [500, 2, 2600, 1.6], gain: 0.2 },
  'fifth-pad': { name: 'Fifths pad', group: 'Pads', waves: [['triangle', -7, 0.5], ['triangle', 702, 0.4], ['sawtooth', 5, 0.15]], env: [0.5, 1, 0.85, 1.1], filter: [2200, 1], gain: 0.24 },
  erhu: { name: 'Erhu', group: 'Strings', waves: [['sawtooth', 0, 0.7]], env: [0.07, 0.3, 0.88, 0.14], filter: [2900, 6], vibrato: [6, 26], gain: 0.18 },
  oud: { name: 'Oud', group: 'Guitar', waves: [['sawtooth', 0, 0.4], ['sawtooth', 5, 0.4]], env: [0.001, 0.9, 0, 0.2], filter: [3000, 3, 700, 0.2], gain: 0.3 }
};

// Each recorded instrument borrows a synth, which plays until its recording has loaded.
for (const s of RECORDED) PRESETS[s.id] = { ...PRESETS[s.stand], name: s.name, group: s.group, recorded: s };

export const DRUM_LANES = ['Kick', 'Snare', 'Clap', 'Closed hat', 'Open hat', 'Low tom', 'High tom', 'Shaker', 'Crash'];

export const KITS = {
  studio: { name: 'Studio kit', kick: [150, 48, 0.32], snare: [190, 0.17], hat: 7600, tone: 1 },
  boom: { name: 'Boom kit', kick: [120, 38, 0.85], snare: [165, 0.24], hat: 9500, tone: 0.75 },
  lofi: { name: 'Dusty kit', kick: [130, 52, 0.24], snare: [150, 0.13], hat: 5200, tone: 0.55 },
  eight: { name: '808 kit', kick: [110, 34, 1.2], snare: [180, 0.14], hat: 8800, tone: 0.85 },
  trap: { name: 'Trap kit', kick: [140, 36, 0.95], snare: [230, 0.12], hat: 10500, tone: 1.1 },
  house: { name: 'House kit', kick: [165, 52, 0.28], snare: [210, 0.15], hat: 8200, tone: 1.15 },
  rock: { name: 'Rock kit', kick: [180, 58, 0.22], snare: [175, 0.3], hat: 6200, tone: 1.2 },
  tight: { name: 'Tight kit', kick: [200, 60, 0.14], snare: [260, 0.09], hat: 11000, tone: 1 },
  soft: { name: 'Brush kit', kick: [100, 45, 0.3], snare: [140, 0.34], hat: 4200, tone: 0.45 },
  deep: { name: 'Sub kit', kick: [90, 30, 1.4], snare: [130, 0.2], hat: 6800, tone: 0.65 },
  kendang: { name: 'Kendang kit', kick: [210, 85, 0.3], snare: [330, 0.08], hat: 3600, tone: 0.9 },
  hands: { name: 'Cajon & hands kit', kick: [120, 60, 0.2], snare: [220, 0.1], hat: 9000, tone: 0.9, lanes: ['Cajon low', 'Cajon slap', 'Claps', 'Small shaker', 'Tambourine', 'Conga', 'Bongo', 'Big shaker', 'Cymbal'] },
  latin: { name: 'Latin percussion', kick: [150, 90, 0.2], snare: [300, 0.08], hat: 7000, tone: 1.1, lanes: ['Conga muted', 'Low bongo', 'Claves', 'Cowbell muted', 'Cowbell', 'Conga', 'Quinto', 'Shaker', 'Agogo'] },
  darbuka: { name: 'Darbuka kit', kick: [170, 95, 0.2], snare: [420, 0.06], hat: 8000, tone: 1.1, lanes: ['Doum', 'Tek', 'Clap', 'Tambourine', 'Tambourine shake', 'Frame drum', 'Darbuka slap', 'Shaker', 'Finger cymbals'] },
  orchestra: { name: 'Orchestra kit', kick: [90, 45, 0.7], snare: [190, 0.2], hat: 7000, tone: 0.9, lanes: ['Bass drum', 'Snare', 'Woodblock', 'Closed hat', 'Open hat', 'Low tom', 'High tom', 'Sleigh bells', 'Clash cymbals'] }
};
export const laneNames = (kit) => KITS[kit]?.lanes || DRUM_LANES;

export const midiHz = (m) => 440 * 2 ** ((m - 69) / 12);

export function voice(ctx, out, presetId, midi, time, vel = 0.8) {
  const p = PRESETS[presetId] || PRESETS.epiano;
  if (p.recorded) {
    const bank = bankOf(p.recorded.file);
    if (bank) return recorded(ctx, out, p.recorded, bank, midi, time, vel);
    loadRecorded(presetId).catch(() => {});
  }
  const [a, d, s, r] = p.env;
  const freq = midiHz(midi);
  const amp = ctx.createGain();
  const peak = p.gain * vel;
  amp.gain.setValueAtTime(0, time);
  amp.gain.linearRampToValueAtTime(peak, time + a);
  amp.gain.setTargetAtTime(peak * s, time + a, d / 3);
  amp.connect(out);

  let dest = amp;
  if (p.filter) {
    const [cut, q, end, fdecay] = p.filter;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = q;
    f.frequency.setValueAtTime(cut, time);
    if (end) f.frequency.setTargetAtTime(end, time, fdecay / 2);
    f.connect(amp);
    dest = f;
  }

  const sources = [];
  const osc = (type, hz, cents) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = hz;
    o.detune.value = cents;
    sources.push(o);
    return o;
  };
  let lfo = null;
  if (p.vibrato) {
    lfo = ctx.createGain();
    lfo.gain.value = p.vibrato[1];
    osc('sine', p.vibrato[0], 0).connect(lfo);
  }
  if (p.pluck) {
    const src = ctx.createBufferSource();
    src.buffer = stringBuffer(ctx, midi);
    src.connect(dest);
    sources.push(src);
  }
  if (p.rattle) {
    // Shaken bamboo: the tone comes and goes, never quite evenly.
    const shake = ctx.createGain();
    shake.gain.value = 0.55;
    for (const [hz, depth] of [[p.rattle, 0.35], [p.rattle * 0.62, 0.14]]) {
      const g = ctx.createGain();
      g.gain.value = depth;
      osc('sine', hz, 0).connect(g).connect(shake.gain);
    }
    shake.connect(dest);
    dest = shake;
  }
  for (const [ratio, level, seconds] of p.modes || []) {
    if (freq * ratio > ctx.sampleRate * 0.45) continue;
    const g = ctx.createGain();
    // Harder strokes sound brighter, and high tones die away sooner.
    g.gain.setValueAtTime(ratio > 1.1 ? level * (0.4 + 0.75 * vel) : level, time);
    if (seconds < Infinity) g.gain.setTargetAtTime(0, time + a, seconds / 4.5);
    osc('sine', freq * ratio, 0).connect(g).connect(dest);
  }
  for (const [type, cents, level] of p.waves || []) {
    const o = osc(type, freq, cents);
    if (lfo) lfo.connect(o.detune);
    const g = ctx.createGain();
    g.gain.value = level;
    o.connect(g).connect(dest);
    if (p.fm) {
      const depth = ctx.createGain();
      depth.gain.setValueAtTime(freq * p.fm.index, time);
      depth.gain.setTargetAtTime(freq * 0.1, time, p.fm.decay / 3);
      osc('sine', freq * p.fm.ratio, 0).connect(depth).connect(o.frequency);
    }
  }
  sources.forEach((o) => o.start(time));
  // Unplug finished notes, so the graph does not grow as a song plays.
  sources[0].onended = () => amp.disconnect();
  // Notes that decay to silence still need a stop time.
  if (s === 0) sources.forEach((o) => o.stop(time + a + d * 2));

  const api = {
    end: Infinity,
    release(t) {
      const at = Math.max(t, time + a + 0.002);
      amp.gain.setTargetAtTime(0, at, r / 4);
      api.end = at + r * 1.6;
      sources.forEach((o) => o.stop(api.end));
    },
    kill(t) {
      // A note that has not started yet is stopped at its start, so it never sounds.
      if (t < time) api.end = time;
      else { fadeOut(amp.gain, t, 0.01); api.end = t + 0.07; }
      sources.forEach((o) => o.stop(api.end));
    }
  };
  return api;
}

// Play the nearest recorded note, shifted to the wanted pitch.
function recorded(ctx, out, sound, bank, midi, time, vel) {
  let nearest = null;
  for (const note of bank.notes.keys()) if (nearest === null || Math.abs(note - midi) < Math.abs(nearest - midi)) nearest = note;
  const src = ctx.createBufferSource();
  src.buffer = bank.notes.get(nearest);
  src.playbackRate.value = 2 ** ((midi - nearest) / 12);
  if (sound.held && src.buffer.duration > LOOP.end) {
    src.loop = true;
    src.loopStart = LOOP.start;
    src.loopEnd = LOOP.end;
  }
  const amp = ctx.createGain();
  const peak = 0.42 * vel * bank.scale;
  amp.gain.setValueAtTime(0, time);
  amp.gain.linearRampToValueAtTime(peak, time + 0.004);
  src.connect(amp).connect(out);
  src.start(time);
  src.onended = () => amp.disconnect();
  const release = sound.held ? 0.2 : 0.35;
  const api = {
    end: src.loop ? Infinity : time + src.buffer.duration / src.playbackRate.value,
    release(t) {
      const at = Math.max(t, time + 0.006);
      amp.gain.setTargetAtTime(0, at, release / 4);
      api.end = Math.min(api.end, at + release * 1.6);
      src.stop(at + release * 1.6);
    },
    kill(t) {
      if (t < time) api.end = time;
      else { fadeOut(amp.gain, t, 0.01); api.end = t + 0.07; }
      src.stop(api.end);
    }
  };
  return api;
}

// Karplus-Strong plucked string: a burst of noise circulating in a short, damped delay line.
const strings = new WeakMap();
function stringBuffer(ctx, midi) {
  let cache = strings.get(ctx);
  if (!cache) strings.set(ctx, (cache = new Map()));
  if (cache.has(midi)) return cache.get(midi);
  const sr = ctx.sampleRate;
  const period = Math.max(2, Math.round(sr / midiHz(midi)));
  const buf = ctx.createBuffer(1, sr * 2, sr);
  const d = buf.getChannelData(0);
  let seed = 4321 + midi;
  for (let i = 0; i < period; i++) {
    seed = (seed * 16807) % 2147483647;
    d[i] = (seed / 2147483647) * 2 - 1;
  }
  for (let i = period; i < d.length; i++) d[i] = 0.498 * (d[i - period] + d[i - period + 1]);
  cache.set(midi, buf);
  return buf;
}

// Play a recorded or generated sample once, for the sampler pads.
export function sample(ctx, out, buffer, time, vel = 0.9) {
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const g = ctx.createGain();
  g.gain.value = vel;
  src.connect(g).connect(out);
  src.start(time);
  src.onended = () => g.disconnect();
  const api = {
    end: time + buffer.duration,
    release() {},
    kill(t) {
      if (t >= time) fadeOut(g.gain, t, 0.008);
      api.end = t < time ? time : t + 0.06;
      src.stop(api.end);
    }
  };
  return api;
}

const noiseCache = new WeakMap();
function noiseBuffer(ctx) {
  let b = noiseCache.get(ctx);
  if (!b) {
    b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = b.getChannelData(0);
    let seed = 1234567;
    for (let i = 0; i < d.length; i++) {
      seed = (seed * 16807) % 2147483647;
      d[i] = (seed / 2147483647) * 2 - 1;
    }
    noiseCache.set(ctx, b);
  }
  return b;
}

// How loud the loudest point of each drum lane is at full velocity.
const LANE_PEAKS = [0.95, 0.8, 0.6, 0.38, 0.4, 0.7, 0.65, 0.3, 0.55];

function recordedDrum(ctx, out, recording, lane, time, vel) {
  const [bank, rate] = recording.lanes?.[lane] || [recording.bank, recording.rate || 1];
  const hit = kitOf(bank)?.[lane];
  if (!hit) return null;
  const src = ctx.createBufferSource();
  src.buffer = hit.buffer;
  src.playbackRate.value = rate;
  const g = ctx.createGain();
  g.gain.value = (LANE_PEAKS[lane] / hit.peak) * vel;
  let last = g;
  if (recording.lowpass) {
    last = ctx.createBiquadFilter();
    last.type = 'lowpass';
    last.frequency.value = recording.lowpass;
    g.connect(last);
  }
  src.connect(g);
  last.connect(out);
  src.start(time);
  src.onended = () => last.disconnect();
  const api = {
    end: time + hit.buffer.duration / rate,
    release() {},
    kill(t) {
      if (t >= time) fadeOut(g.gain, t, 0.008);
      api.end = t < time ? time : t + 0.06;
      src.stop(api.end);
    }
  };
  return api;
}

export function drum(ctx, out, kitId, lane, time, vel = 0.9) {
  const recording = KIT_RECORDINGS[kitId];
  if (recording) {
    const played = recordedDrum(ctx, out, recording, lane, time, vel);
    if (played) return played;
    // Not loaded yet: the synth stands in this once.
    loadKit(kitId).catch(() => {});
  }
  const k = KITS[kitId] || KITS.studio;
  const nodes = [];
  const levels = [];
  let longest = 0;

  const env = (level, decay, dest = out) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(level * vel, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + decay);
    g.connect(dest);
    levels.push(g);
    longest = Math.max(longest, decay);
    return g;
  };
  const tone = (type, from, to, decay, level) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, time);
    o.frequency.exponentialRampToValueAtTime(to, time + decay * 0.6);
    const g = env(level, decay);
    o.connect(g);
    o.onended = () => g.disconnect();
    o.start(time);
    o.stop(time + decay + 0.02);
    nodes.push(o);
  };
  const noise = (type, hz, decay, level, q = 0.7, delay = 0) => {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx);
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = hz;
    f.Q.value = q;
    const g = ctx.createGain();
    const t = time + delay;
    g.gain.setValueAtTime(0, time);
    g.gain.setValueAtTime(level * vel, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + decay);
    src.connect(f).connect(g).connect(out);
    levels.push(g);
    src.onended = () => g.disconnect();
    src.start(t, (lane * 0.13) % 1);
    src.stop(t + decay + 0.02);
    longest = Math.max(longest, delay + decay);
    nodes.push(src);
  };

  switch (lane) {
    case 0: tone('sine', k.kick[0], k.kick[1], k.kick[2], 1.0); noise('lowpass', 2500 * k.tone, 0.02, 0.3); break;
    case 1: tone('triangle', k.snare[0] * 1.3, k.snare[0], 0.1, 0.5); noise('highpass', 1700 * k.tone, k.snare[1], 0.55); break;
    case 2: for (let i = 0; i < 3; i++) noise('bandpass', 1500 * k.tone, i === 2 ? 0.18 : 0.02, 0.9, 1.2, i * 0.011); break;
    case 3: noise('highpass', k.hat, 0.045, 0.38); break;
    case 4: noise('highpass', k.hat * 0.9, 0.34, 0.32); break;
    case 5: tone('sine', 170, 85, 0.3, 0.7); break;
    case 6: tone('sine', 260, 140, 0.24, 0.65); break;
    case 7: noise('bandpass', 6000 * k.tone, 0.07, 0.5, 2, 0.008); break;
    case 8: noise('highpass', 4200 * k.tone, 1.3, 0.34); break;
  }

  const api = {
    end: time + longest + 0.05,
    release() {},
    kill(t) {
      if (t >= time) levels.forEach((g) => fadeOut(g.gain, t));
      api.end = t < time ? time : t + 0.04;
      nodes.forEach((n) => n.stop(api.end));
    }
  };
  return api;
}
