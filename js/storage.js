// Projects and recorded audio live in IndexedDB; memory is the fallback when it is blocked.
const memory = { projects: new Map(), audio: new Map() };
let dbPromise;
export let persistent = true;

function open() {
  dbPromise ??= new Promise((resolve) => {
    const fail = () => { persistent = false; resolve(null); };
    try {
      const req = indexedDB.open('tapeloft', 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore('projects', { keyPath: 'id' });
        req.result.createObjectStore('audio', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = fail;
      req.onblocked = fail;
    } catch { fail(); }
  });
  return dbPromise;
}

async function run(store, mode, action) {
  const db = await open();
  if (!db) return null;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const req = action(tx.objectStore(store));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function put(store, value) {
  memory[store].set(value.id, value);
  await run(store, 'readwrite', (s) => s.put(value));
}

export async function get(store, id) {
  return (await run(store, 'readonly', (s) => s.get(id))) ?? memory[store].get(id);
}

export async function all(store) {
  return (await run(store, 'readonly', (s) => s.getAll())) ?? [...memory[store].values()];
}

export async function remove(store, id) {
  memory[store].delete(id);
  await run(store, 'readwrite', (s) => s.delete(id));
}
