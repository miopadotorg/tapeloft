// Runs the Demucs model away from the page, so the app stays usable while it works.
import { DemucsProcessor } from './demucs/processor.js';
import { ORT, DEMUCS, DEMUCS_BYTES } from './sources.js';
import { download } from './download.js';

let processor = null;
let usingGpu = false;

async function load(webgpu) {
  const ort = await import(`${ORT}ort.webgpu.min.mjs`);
  ort.env.wasm.wasmPaths = ORT;
  // Several threads need a cross-origin isolated page; otherwise the runtime uses one.
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(8, navigator.hardwareConcurrency || 4) : 1;
  const model = await download(DEMUCS, DEMUCS_BYTES, (p) => postMessage({ type: 'download', progress: p }));
  postMessage({ type: 'starting' });
  const gpu = webgpu && !!(await navigator.gpu?.requestAdapter().catch(() => null));
  usingGpu = gpu;
  const made = new DemucsProcessor({
    ort,
    sessionOptions: { executionProviders: gpu ? ['webgpu', 'wasm'] : ['wasm'] },
    onProgress: (p) => postMessage({ type: 'progress', progress: Math.min(1, p.progress), gpu })
  });
  await made.loadModel(model);
  return made;
}

self.onmessage = async ({ data }) => {
  try {
    processor ||= await load(data.webgpu);
    let stems;
    try {
      stems = await processor.separate(data.left, data.right);
    } catch (err) {
      if (!usingGpu) throw err;
      // Some graphics drivers cannot run every step of the model; the processor always can.
      console.warn(err);
      processor = await load(false);
      stems = await processor.separate(data.left, data.right);
    }
    const out = Object.fromEntries(Object.entries(stems).map(([name, s]) => [name, [s.left, s.right]]));
    postMessage({ type: 'done', stems: out }, Object.values(out).flat().map((a) => a.buffer));
  } catch (err) {
    console.warn(err);
    postMessage({ type: 'error', message: String(err?.message || err) });
  }
};
