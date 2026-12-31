// The page side of the AI splitter.
import { channelsOf, toBuffer, resample } from '../dsp.js';
import { DEMUCS, BAND } from './sources.js';
import { cached } from './download.js';
import { isHosted } from '../files.js';

const RATE = 44100;
let worker = null;

// The copy inside claude.ai may not download anything, so the model cannot run there.
export const available = () => !isHosted() && typeof Worker === 'function' && typeof WebAssembly === 'object';
export const downloaded = (band) => cached(band ? BAND : DEMUCS);

export function cancel() {
  worker?.terminate();
  worker = null;
}

// Returns { vocals, drums, bass, other }, and with `band` also guitar and piano. onStatus gets
// { type, progress, gpu }.
export async function aiSeparate(buffer, onStatus = () => {}, band = false) {
  const channels = channelsOf(buffer).map((d) => (buffer.sampleRate === RATE ? d.slice() : resample(d, buffer.sampleRate / RATE)));
  const [left, right = left.slice()] = channels;
  worker ||= new Worker(new URL('./split-worker.js', import.meta.url), { type: 'module' });
  const stems = await new Promise((resolve, reject) => {
    const fail = (message) => { cancel(); reject(new Error(message)); };
    worker.onerror = (e) => fail(e.message || 'The splitter could not start.');
    worker.onmessage = ({ data }) => {
      if (data.type === 'done') resolve(data.stems);
      else if (data.type === 'error') fail(data.message);
      else onStatus(data);
    };
    worker.postMessage({ left, right, webgpu: true, band }, [left.buffer, right.buffer]);
  });
  return Object.fromEntries(Object.entries(stems).map(([id, pair]) => [id, toBuffer(pair, RATE)]));
}
