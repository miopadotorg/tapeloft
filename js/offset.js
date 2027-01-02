// How late recordings arrive on this device, beyond what the browser itself reports, and how to measure it.
// Each microphone and output has its own delay, so what was measured is remembered for each pair.
const KEY = 'tapeloft.offset';
const KNOWN = 'tapeloft.timings';
export const LEAST = -100;
export const MOST = 500;

const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked: this visit only */ } };

let offset = Number(read(KEY, 0)) || 0;
const { last, ...known } = read(KNOWN, {}); // device pair -> { ms } once measured or set, { asked } once offered
let pair = last || ''; // used last, so that setting it by hand later still counts for the same devices
const remember = () => write(KNOWN, { ...known, last: pair });

export const recordOffset = () => offset;
export function setOffset(ms, measured = false) {
  offset = Math.min(MOST, Math.max(LEAST, Math.round(ms)));
  write(KEY, offset);
  if (pair) { known[pair] = { ms: offset, measured }; remember(); }
}

// Call once the microphone is open: only then does a browser say what things are called.
export async function useDevices(mic) {
  let out = '';
  try {
    // Firefox gives no answer while another window is in front, and a recording must not wait for it.
    const all = await Promise.race([navigator.mediaDevices.enumerateDevices(), new Promise((r) => setTimeout(r, 400))]);
    if (!all) return pair; // most likely still the ones used last
    const outputs = all.filter((d) => d.kind === 'audiooutput');
    out = (outputs.find((d) => d.deviceId === 'default') || outputs[0])?.label || '';
  } catch { /* not every browser lists them */ }
  pair = `${mic || 'Microphone'} → ${out || 'this device'}`;
  if (known[pair]?.ms !== undefined && known[pair].ms !== offset) { offset = known[pair].ms; write(KEY, offset); }
  remember();
  return pair;
}
export const measuredHere = () => !!known[pair]?.measured;
// Whether to offer measuring: once for each pair of devices.
export function offerTiming() {
  if (!pair || known[pair]) return false;
  known[pair] = { asked: true };
  remember();
  return true;
}

// ---- Measuring: short chirps go out through the speaker and are looked for in the recording ----
const CHIRP = 0.014; // seconds
const LOW = 900;
const HIGH = 5000;
// Uneven gaps, so that only the right delay makes all of them fit.
const AT = [0.3, 0.83, 1.49, 1.93, 2.61, 3.09, 3.8, 4.27];
export const LISTEN = 5.1; // seconds to record
const EARLY = 0.2;
const LATE = 0.75;

function chirp(rate) {
  const n = Math.round(CHIRP * rate);
  const sin = new Float32Array(n);
  const cos = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    const phase = 2 * Math.PI * (LOW * t + ((HIGH - LOW) * t * t) / (2 * CHIRP));
    const shape = 0.5 - 0.5 * Math.cos((2 * Math.PI * (i + 0.5)) / n);
    sin[i] = Math.sin(phase) * shape;
    cos[i] = Math.cos(phase) * shape;
  }
  return { sin, cos };
}

export function testSound(rate, level = 0.6) {
  const data = new Float32Array(Math.round((AT.at(-1) + 0.1) * rate));
  const { sin } = chirp(rate);
  for (const at of AT) { const from = Math.round(at * rate); sin.forEach((v, i) => { data[from + i] = v * level; }); }
  return data;
}

// `data` starts where the test sound was sent out. Returns { ms, spread } or { problem }.
export function findDelay(data, rate) {
  // A third of the samples is plenty to find a chirp, and nine times less work.
  const by = Math.max(1, Math.round(rate / 16000));
  const slow = rate / by;
  const low = new Float32Array(Math.floor(data.length / by));
  let loudest = 0;
  for (let i = 0; i < low.length; i++) {
    let sum = 0;
    for (let k = 0; k < by; k++) sum += data[i * by + k];
    low[i] = sum / by;
    loudest = Math.max(loudest, Math.abs(low[i]));
  }
  if (loudest < 1e-5) return { problem: 'silent' };
  const { sin, cos } = chirp(slow);
  const first = -Math.round(EARLY * slow);
  const lags = Math.round((EARLY + LATE) * slow);
  const total = new Float32Array(lags);
  const found = AT.map((at) => {
    const from = Math.round(at * slow) + first;
    const env = new Float32Array(lags);
    for (let lag = 0; lag < lags; lag++) {
      let a = 0;
      let b = 0;
      const start = from + lag;
      for (let i = Math.max(0, -start); i < sin.length && start + i < low.length; i++) { a += low[start + i] * sin[i]; b += low[start + i] * cos[i]; }
      env[lag] = Math.hypot(a, b);
    }
    const usual = [...env].sort((x, y) => x - y)[lags >> 1] || 1e-9;
    // Each click has one vote, however loud it is, and its clearest moment counts most.
    const top = env.reduce((x, y) => Math.max(x, y), 1e-9);
    for (let lag = 0; lag < lags; lag++) { total[lag] += env[lag] / top; env[lag] /= usual; }
    return env;
  });
  let best = 0;
  for (let lag = 1; lag < lags; lag++) if (total[lag] > total[best]) best = lag;
  const near = Math.round(0.006 * slow);
  const heard = found.map((env) => {
    let top = Math.max(0, best - near);
    for (let lag = top; lag <= Math.min(lags - 1, best + near); lag++) if (env[lag] > env[top]) top = lag;
    return { lag: top, clear: env[top] };
  }).filter((f) => f.clear > 5.5).map((f) => ((f.lag + first) / slow + (by - 1) / 2 / rate) * 1000).sort((a, b) => a - b);
  if (heard.length < 6) return { problem: 'unheard' };
  const middle = heard[heard.length >> 1];
  const spread = Math.max(middle - heard[1], heard.at(-2) - middle); // one stray is forgiven
  if (spread > 4) return { problem: 'uneven' };
  return { ms: Math.round(middle), spread };
}
