// The arpeggiator: held notes are played one after another instead of together. It never changes the
// notes of a clip, only how they sound, so it can be turned off again.
export const ARP_PATTERNS = { up: 'Up', down: 'Down', updown: 'Up and down', downup: 'Down and up', played: 'As played', random: 'Random', chord: 'Chord pulse' };
export const ARP_RATES = { 1: '1/4', 0.5: '1/8', 0.25: '1/16', 0.125: '1/32', 0.75: '1/8 dotted', [1 / 3]: '1/8 triplet', [1 / 6]: '1/16 triplet' };
export const ARP = { on: false, pattern: 'up', rate: 0.25, gate: 0.8, octaves: 1, swing: 0 };

// Which of `held` (pitches in the order they were pressed) sound at this step.
export function arpStep(held, step, { pattern, octaves }) {
  if (pattern === 'chord') { const up = 12 * (step % octaves); return held.map((p) => p + up); }
  const base = pattern === 'played' ? held : [...held].sort((a, b) => a - b);
  let row = Array.from({ length: octaves }, (_, o) => base.map((p) => p + 12 * o)).flat();
  if (pattern === 'down' || pattern === 'downup') row.reverse();
  if (pattern === 'random') {
    // The same at every play, so that an export sounds like what was heard.
    const r = Math.sin((step + 1) * 127.1 + row.length * 31.7) * 43758.5453;
    return [row[Math.floor((r - Math.floor(r)) * row.length)]];
  }
  // Going there and back, the ends sound once.
  if ((pattern === 'updown' || pattern === 'downup') && row.length > 2) row = [...row, ...row.slice(1, -1).reverse()];
  return [row[step % row.length]];
}

// notes: [{ p, s, d, v }] in beats, as noteEvents gives them, in a clip that starts at beat `start`.
export function arpeggiate(notes, arp, start = 0) {
  if (!arp?.on || !notes.length) return notes;
  const list = [...notes].sort((a, b) => a.s - b.s || a.p - b.p);
  const out = [];
  const { rate } = arp;
  const end = Math.max(...list.map((n) => n.s + n.d));
  const first = Math.floor((start + list[0].s) / rate + 1e-6);
  let step = 0;
  let next = 0;
  let held = [];
  for (let i = first; i * rate - start < end - 1e-6; i++) {
    const at = i * rate - start;
    // A note a little late still counts for the step it was meant for.
    while (next < list.length && list[next].s < at + rate * 0.5) held.push(list[next++]);
    held = held.filter((n) => n.s + n.d > at + rate * 0.25);
    if (!held.length) { step = 0; continue; }
    const late = i % 2 ? arp.swing * rate * 0.5 : 0;
    const v = Math.max(...held.map((n) => n.v));
    const pitches = arpStep([...new Set(held.map((n) => n.p))], step++, arp);
    for (const p of pitches) if (at + late >= -1e-6 && p <= 127) out.push({ p, s: Math.max(0, at + late), d: rate * arp.gate, v });
  }
  return out;
}
