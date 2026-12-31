// Starts TensorFlow.js for the small models: on the graphics card if asked and there is a real one,
// otherwise on the processor.
import { tf, setWasmPaths } from '../basic-pitch/engine.js';
import { realCard } from './card.js';

export { tf };

export async function start(preferCard) {
  const at = (file) => new URL(`../basic-pitch/${file}`, import.meta.url).href;
  setWasmPaths({
    'tfjs-backend-wasm.wasm': at('tfjs-backend-wasm.wasm'),
    'tfjs-backend-wasm-simd.wasm': at('tfjs-backend-wasm-simd.wasm'),
    'tfjs-backend-wasm-threaded-simd.wasm': at('tfjs-backend-wasm-simd.wasm')
  });
  const order = preferCard && realCard() ? ['webgl', 'wasm'] : ['wasm', 'webgl'];
  for (const backend of order) if (await tf.setBackend(backend).catch(() => false)) break;
  if (!order.includes(tf.getBackend())) throw new Error('This browser cannot run the model.');
  await tf.ready();
  // On the processor, filling with zeros fails when nobody says what kind of number is meant.
  const engine = tf.engine();
  if (!engine.fills) {
    const run = engine.runKernel.bind(engine);
    engine.fills = true;
    engine.runKernel = (name, inputs, attrs) => run(name, inputs, name === 'Fill' && !attrs.dtype ? { ...attrs, dtype: 'float32' } : attrs);
  }
  return tf.getBackend();
}

export async function file(name) {
  const res = await fetch(new URL(`./${name}`, import.meta.url));
  if (!res.ok) throw new Error(`The model could not be loaded (${res.status}).`);
  return res.arrayBuffer();
}
