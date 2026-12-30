// Turns a short description into an effects rack with keyword rules: it looks for words it knows, in
// English or Indonesian, and says which ones it used. ai/preset.js matches by meaning instead.
import { newEffect } from './effects.js';

const RULES = [
  [/\b(warm|hangat|analog)\b/, 'warm', [['one', { style: 'Warm', amount: 0.6 }]]],
  [/\b(bright|clear|crisp|shine|terang|jernih|bening|renyah)\b/, 'bright', [['eq', { high: 0.72, low: 0.45 }]]],
  [/\b(dark|muffled|mellow|gelap|redup|lembut|halus)\b/, 'mellow', [['filter', { mode: 'LPF', frequency: 0.62, resonance: 0.05, depth: 0 }]]],
  [/\b(punchy|upfront|loud|presence|tegas|keras|nendang|depan)\b/, 'punchy', [['comp', { amount: 0.65, gain: 0.35 }], ['eq', { mid: 0.6 }]]],
  [/\b(bass|thick|fat|deep|tebal|bulat|berat)\b/, 'more low end', [['eq', { low: 0.76 }]]],
  [/\b(thin|airy|tipis|ringan)\b/, 'light and airy', [['eq', { low: 0.28, high: 0.68 }]]],
  [/\b(clean|polished|professional|pro|bersih|rapi)\b/, 'polished', [['one', { style: 'Polish', amount: 0.55 }]]],
  [/\b(noise|noisy|hum|hiss|berisik|desis|dengung)\b/, 'noise gate', [['gate', {}]]],
  [/\b(sibilant|sibilance|sss+|mendesis)\b/, 'de-esser', [['deesser', {}]]],
  [/\b(dirty|distort\w*|grit\w*|crunch\w*|aggressive|kotor|pecah|kasar|garang|rock|metal)\b/, 'grit', [['overdrive', { drive: 0.55 }]]],
  [/\b(lo-?fi|tape|vintage|vinyl|old|retro|jadul|kaset|lawas)\b/, 'lo-fi', [['crush', { bits: 0.35, mix: 0.4 }], ['filter', { mode: 'LPF', frequency: 0.72, depth: 0.04 }]]],
  [/\b(phone|telephone|radio|megaphone|telepon|walkie)\b/, 'small speaker', [['one', { style: 'Small speaker', amount: 0.8 }]]],
  [/\b(wide|stereo|double\w*|thicken|lebar|ganda)\b/, 'wide', [['chorus', { depth: 0.4, mix: 0.5 }], ['widen', { width: 0.6 }]]],
  [/\b(phaser|swirl\w*|psychedelic|berputar)\b/, 'swirl', [['phaser', {}]]],
  [/\b(tremolo|pulse|pulsing|choppy|denyut|putus)\b/, 'pulse', [['tremolo', {}]]],
  [/\b(echo\w*|delay\w*|gaung|memantul)\b/, 'echo', [['delay', { time: '3/16', mix: 0.3 }]]],
  [/\b(reverb\w*|hall|church|cathedral|stadium|huge|gema|aula|gereja|masjid|stadion|megah)\b/, 'big reverb', [['reverb', { type: 'Hall', mix: 0.42, size: 0.85 }]]],
  [/\b(room|intimate|small space|ruangan|kamar|dekat)\b/, 'small room', [['reverb', { type: 'Room', mix: 0.2 }]]],
  [/\b(spring|surf|amp)\b/, 'spring reverb', [['reverb', { type: 'Spring', mix: 0.3 }]]],
  [/\b(space\w*|spacious|spacey|dream\w*|ambient|atmospher\w*|melayang|mimpi|luas)\b/, 'dreamy space', [['delay', { time: '1/4', mix: 0.25 }], ['reverb', { type: 'Hall', mix: 0.45, size: 0.9 }]]],
  [/\b(under ?water|bawah air|tenggelam)\b/, 'under water', [['filter', { mode: 'LPF', frequency: 0.42, resonance: 0.3, depth: 0.2 }], ['chorus', { mix: 0.6 }]]]
];
// Signal order, so the result sounds sensible however the words were typed.
const ORDER = ['gate', 'deesser', 'eq', 'filter', 'overdrive', 'crush', 'comp', 'one', 'phaser', 'chorus', 'tremolo', 'widen', 'delay', 'reverb'];

// Merge lists of [effect, settings] into one rack in signal order.
export function buildRack(lists) {
  const parts = new Map();
  for (const effects of lists) for (const [type, values] of effects) parts.set(type, { ...parts.get(type), ...values });
  return [...parts].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])).map(([type, values]) => newEffect(type, values));
}

export function describe(text) {
  // "no reverb" or "tanpa gema" leaves that word out.
  const wanted = text.toLowerCase().replace(/\b(no|without|less|tanpa|jangan|kurangi)\s+[\w-]+/g, ' ');
  const rules = RULES.filter(([pattern]) => pattern.test(wanted));
  return { rack: buildRack(rules.map(([, , effects]) => effects)), found: rules.map(([, label]) => label) };
}

export const IDEAS = ['Warm and close vocal', 'Big dreamy space', 'Dirty lo-fi tape', 'Telephone voice', 'Punchy and bright', 'Suara jernih dengan sedikit gema'];
