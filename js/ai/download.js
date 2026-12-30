// Fetch a large model once and keep it in the browser's cache.
const NAME = 'tapeloft-models';

export async function cached(url) {
  try { return !!(await (await caches.open(NAME)).match(url)); } catch { return false; }
}

export async function download(url, expected, onProgress = () => {}) {
  let cache = null;
  try { cache = await caches.open(NAME); } catch { /* private windows may have no cache */ }
  const hit = await cache?.match(url);
  if (hit) return hit.arrayBuffer();
  const res = await fetch(url);
  if (!res.ok) throw new Error(`The model could not be downloaded (${res.status}).`);
  const total = expected || Number(res.headers.get('content-length')) || 0;
  let data = new Uint8Array(total || 1 << 20);
  let size = 0;
  const reader = res.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > data.length) {
      const bigger = new Uint8Array(Math.max(data.length * 2, size + value.length));
      bigger.set(data.subarray(0, size));
      data = bigger;
    }
    data.set(value, size);
    size += value.length;
    if (total) onProgress(Math.min(1, size / total));
  }
  if (expected && size !== expected) throw new Error('The model download was cut off. Try again.');
  const buffer = size === data.length ? data.buffer : data.buffer.slice(0, size);
  try { await cache?.put(url, new Response(buffer.slice(0))); } catch { /* not enough room to keep it */ }
  return buffer;
}
