// From how likely a beat and the start of a bar are at each moment (50 times a second, as logits;
// NaN where nobody looked)
// to one tempo and where its beats and bars fall.
const FPS = 50;
const chance = (v) => 1 / (1 + Math.exp(-v));

// The tops of the curve that stand out, in seconds.
function peaks(curve, least = 0) {
  const out = [];
  for (let i = 0; i < curve.length; i++) {
    if (!(curve[i] > least)) continue;
    let top = true;
    for (let j = Math.max(0, i - 3); j <= Math.min(curve.length - 1, i + 3); j++) if (curve[j] > curve[i] || (curve[j] === curve[i] && j < i)) top = false;
    if (!top) continue;
    const a = chance(curve[i - 1] || -9);
    const b = chance(curve[i]);
    const c = chance(curve[i + 1] || -9);
    const bend = a - 2 * b + c;
    out.push((i + (bend < -1e-6 ? Math.max(-0.5, Math.min(0.5, (a - c) / (2 * bend))) : 0)) / FPS);
  }
  return out;
}

// Returns null without a clear beat, or { bpm, firstBeat, firstBar, beatsPerBar, steady }, times in
// seconds. `steady` is false when the tempo wanders, as with a band playing without a click.
export function beatGrid(beats, bars) {
  const times = peaks(beats);
  if (times.length < 6) return null;
  const gaps = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b);
  const usual = gaps[gaps.length >> 1];
  const near = gaps.filter((g) => Math.abs(g / usual - 1) < 0.12);
  if (near.length < gaps.length * 0.4) return null;
  const middle = near.reduce((s, g) => s + g, 0) / near.length;
  const span = times.at(-1) - times[0];
  // How well the beats fit a tempo, from 0 to 1, and where in the beat they fall.
  const fit = (bpm, list = times) => {
    let c = 0;
    let s = 0;
    for (const t of list) { const turn = (2 * Math.PI * t * bpm) / 60; c += Math.cos(turn); s += Math.sin(turn); }
    return { bpm, sure: Math.hypot(c, s) / list.length, at: Math.atan2(s, c) / (2 * Math.PI) };
  };
  let best = { sure: -1 };
  const step = 60 / (12 * span);
  for (let bpm = (60 / middle) * 0.95; bpm <= (60 / middle) * 1.05; bpm += step) { const f = fit(bpm); if (f.sure > best.sure) best = f; }
  for (let bpm = best.bpm - step; bpm <= best.bpm + step; bpm += step / 12) { const f = fit(bpm); if (f.sure > best.sure) best = f; }
  const steady = best.sure > 0.8;
  // Where the tempo moves, the grid can at least follow the first half minute.
  const opening = 30 * FPS;
  if (!steady && beats.length > opening + 5 * FPS) {
    const start = beatGrid(beats.slice(0, opening), bars.slice(0, opening));
    if (start) return { ...start, steady: false };
  }
  let bpm = steady ? best.bpm : 60 / middle;
  // Music made on a computer has whole tempos; a short piece cannot tell them from their neighbours.
  // A tempo and a half is one counted at half speed, as trap often is.
  const half = Math.round(bpm * 2) / 2;
  if (steady && Math.abs(bpm - half) < Math.max(0.12, Math.min(0.25, 4 / span)) && fit(half).sure > best.sure - 0.05) bpm = half;
  if (steady && bpm < 85 && bpm % 1 === 0.5) bpm *= 2;
  bpm = Math.round(bpm * 10) / 10;
  const beat = 60 / bpm;
  // Where the tempo wanders, line up with the start; it cannot stay lined up all the way.
  const { at } = fit(bpm, steady ? times : times.slice(0, 12));
  let first = at * beat;
  while (first < -0.02) first += beat;
  while (first >= beat - 0.02) first -= beat;
  // Bars: which beat of every three or four is most often the first.
  const count = Math.max(1, Math.floor(((steady ? beats.length / FPS : times[Math.min(times.length - 1, 24)]) - first) / beat));
  const strong = Array.from({ length: count }, (_, i) => {
    if (Number.isNaN(bars[Math.round((first + i * beat) * FPS)])) return null;
    const mid = Math.round((first + i * beat) * FPS);
    let top = 0;
    for (let j = mid - 3; j <= mid + 3; j++) if (bars[j] > -99) top = Math.max(top, chance(bars[j]));
    return top;
  });
  let bar = { score: -1, beats: 4, from: 0 };
  for (const size of [4, 3]) {
    for (let from = 0; from < size; from++) {
      let on = 0;
      let all = 0;
      let hits = 0;
      let seen = 0;
      strong.forEach((v, i) => { if (v == null) return; seen++; all += v; if (i % size === from) { on += v; hits++; } });
      // What the first beats hold, less what the others do.
      const score = on / (hits || 1) - (all - on) / (seen - hits || 1);
      if (score > bar.score + (size === 3 ? 0.12 : 0)) bar = { score, beats: size, from };
    }
  }
  return { bpm, firstBeat: Math.max(0, first), firstBar: Math.max(0, first + bar.from * beat), beatsPerBar: bar.beats, steady };
}

// The network marks the middle of a hit. Slide the beats to where the sound of them starts.
export function toOnsets(grid, sound, rate) {
  const size = Math.round(rate * 0.003);
  const level = new Float32Array(Math.floor(sound.length / size));
  let top = 0;
  for (let i = 0; i < level.length; i++) {
    let sum = 0;
    for (let k = i * size; k < (i + 1) * size; k++) sum += sound[k] * sound[k];
    level[i] = Math.sqrt(sum / size);
    top = Math.max(top, level[i]);
  }
  if (!top) return grid;
  const reach = 20; // 60 ms to either side
  const rise = new Float64Array(2 * reach + 1);
  const beat = 60 / grid.bpm;
  const until = grid.steady ? sound.length / rate : Math.min(sound.length / rate, grid.firstBeat + 12 * beat);
  for (let t = grid.firstBeat; t < until; t += beat) {
    const mid = Math.round((t * rate) / size);
    for (let o = -reach; o <= reach; o++) {
      const after = (level[mid + o] || 0) + (level[mid + o + 1] || 0) + (level[mid + o + 2] || 0);
      const before = (level[mid + o - 1] || 0) + (level[mid + o - 2] || 0) + (level[mid + o - 3] || 0);
      rise[o + reach] += Math.max(0, Math.log((after + 0.03 * top) / (before + 0.03 * top)));
    }
  }
  let best = { score: 0, at: 0 };
  rise.forEach((v, i) => { const o = i - reach; const score = v * Math.exp(-0.5 * ((o * 3) / 30) ** 2); if (score > best.score) best = { score, at: o }; });
  const shift = (best.at * size) / rate;
  const bar = beat * grid.beatsPerBar;
  const from = (v, length) => { const x = v + shift; return x < -0.005 ? x + length : Math.max(0, x); };
  return { ...grid, firstBeat: from(grid.firstBeat, beat), firstBar: from(grid.firstBar, bar) };
}
