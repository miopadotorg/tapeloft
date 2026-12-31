// The page side of the splitter that ships with the app. Without a graphics card it cuts the song
// into pieces, so that several processor cores can work on it at once.
import { STEMS, channelsOf, resample } from '../../dsp.js';
import { realCard } from './card.js';

const RATE = 44100;
const OVERLAP = RATE; // each piece hears a second past its ends, and fades into the next one there
let workers = [];

export const available = () => typeof Worker === 'function' && typeof WebAssembly === 'object';
export function cancel() {
  workers.forEach((w) => { w.terminate(); w.stop(); });
  workers = [];
}

export function plan({ card = realCard(), cores = navigator.hardwareConcurrency || 2, mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)) } = {}) {
  if (card) return { card, count: 1, bins: 1536 };
  // Every worker needs a few hundred megabytes, which a phone may not have.
  return { card, count: mobile ? (cores >= 6 ? 2 : 1) : Math.max(1, Math.min(3, cores - 1)), bins: mobile ? 1024 : 1536 };
}

// Returns { vocals, drums, bass, other }. onStatus gets { type, progress, gpu }.
export async function fastSeparate(buffer, onStatus = () => {}, how = plan()) {
  cancel();
  const channels = channelsOf(buffer).map((d) => (buffer.sampleRate === RATE ? d : resample(d, buffer.sampleRate / RATE)));
  const [left, right = left] = channels;
  const { length } = left;
  const count = Math.max(1, Math.min(how.count, Math.floor(length / (RATE * 20))));
  // The parts are written straight into the buffers they are used from.
  const buffers = STEMS.map(() => new AudioBuffer({ length, numberOfChannels: 2, sampleRate: RATE }));
  const out = buffers.map((b) => [b.getChannelData(0), b.getChannelData(1)]);
  const done = Array(count).fill(0);
  const loaded = Array(count).fill(0);
  let started = 0;
  const total = (list) => list.reduce((a, b) => a + b, 0) / count;
  const piece = (i) => new Promise((resolve, reject) => {
    const from = i ? Math.round((i * length) / count) - OVERLAP : 0;
    const to = i < count - 1 ? Math.round(((i + 1) * length) / count) + OVERLAP : length;
    const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    worker.stop = () => reject(new Error('cancelled'));
    workers.push(worker);
    worker.onerror = (e) => reject(new Error(e.message || 'The splitter could not start.'));
    worker.onmessage = ({ data }) => {
      if (data.type === 'download') { loaded[i] = data.progress; onStatus({ type: 'loading', progress: total(loaded) }); }
      else if (data.type === 'starting') { if (++started === count) onStatus({ type: 'starting' }); }
      else if (data.type === 'progress') { done[i] = data.progress; onStatus({ type: 'progress', progress: total(done), gpu: data.gpu }); }
      else if (data.type === 'error') reject(new Error(data.message));
      else if (data.type === 'again') { for (const pair of out) for (const d of pair) d.fill(0, from, to); }
      else if (data.type === 'part') {
        const size = to - from;
        data.stems.forEach((pair, s) => pair.forEach((part, ch) => {
          const whole = out[s][ch];
          for (let i = 0; i < part.length; i++) {
            const k = data.from + i;
            let level = 1;
            if (from && k < 2 * OVERLAP) level = k / (2 * OVERLAP);
            if (to < length && size - k < 2 * OVERLAP) level *= (size - k) / (2 * OVERLAP);
            whole[from + k] += part[i] * level;
          }
        }));
      } else if (data.type === 'done') { worker.terminate(); resolve(); }
    };
    const a = left.slice(from, to);
    const b = right.slice(from, to);
    worker.postMessage({ left: a, right: b, bins: how.bins, card: how.card }, [a.buffer, b.buffer]);
  });
  try {
    await Promise.all(Array.from({ length: count }, (_, i) => piece(i)));
  } finally {
    cancel();
  }
  return Object.fromEntries(STEMS.map((s, i) => [s.id, buffers[i]]));
}
