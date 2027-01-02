// Earlier versions of each song, kept by themselves while you work, and what was backed up when.
// They are in a database of their own, so that a tab with an older Tapeloft cannot hold it up.
import { same } from './diff.js';
import { uid } from './model.js';

const EVERY = 10 * 60e3;
const DAY = 24 * 3600e3;
const MOST = 60; // versions of one song, besides the ones you named

let dbPromise;
function open() {
  dbPromise ??= new Promise((resolve) => {
    try {
      const req = indexedDB.open('tapeloft-history', 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore('versions', { keyPath: 'id' }).createIndex('song', 'song');
        req.result.createObjectStore('meta', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = req.onblocked = () => resolve(null);
    } catch { resolve(null); }
  });
  return dbPromise;
}

async function run(store, mode, action) {
  const db = await open();
  if (!db) return undefined;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const req = action(tx.objectStore(store));
    tx.oncomplete = () => resolve(req?.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}

export const note = async (id) => (await run('meta', 'readonly', (s) => s.get(id)))?.value;
export const setNote = (id, value) => run('meta', 'readwrite', (s) => s.put({ id, value }));

// The music itself: switching the loop or metronome does not make a new version.
const VIEW = ['loop', 'metronome', 'countIn', 'cloud'];
export const music = (project) => Object.fromEntries(Object.entries(project).filter(([k]) => !VIEW.includes(k)));

export const versionsOf = async (song) => ((await run('versions', 'readonly', (s) => s.index('song').getAll(song))) ?? []).sort((a, b) => b.at - a.at);
export const allVersions = async () => (await run('versions', 'readonly', (s) => s.getAll())) ?? [];
export const removeVersion = (id) => run('versions', 'readwrite', (s) => s.delete(id));
export async function removeVersions(song) { for (const v of await versionsOf(song)) await removeVersion(v.id); }

// Everything from the last day, then the last one of each day, and after a month the last one of each week.
export function surplus(versions, now = Date.now()) {
  const taken = new Set();
  const extra = [];
  let count = 0;
  for (const v of versions) { // newest first
    if (v.label) continue;
    const age = now - v.at;
    const slot = age < DAY ? v.id : age < 30 * DAY ? `d${Math.floor(v.at / DAY)}` : `w${Math.floor(v.at / (7 * DAY))}`;
    if (taken.has(slot) || count >= MOST) extra.push(v.id);
    else { taken.add(slot); count++; }
  }
  return extra;
}

let last = null; // the newest version of the song that was saved last: { song, at, data }
let busy = Promise.resolve();

// Keep the song as it is now, unless it is the same as the last version. Resolves to whether it was kept.
export function keepVersion(project, { label = '', now = Date.now() } = {}) {
  const data = structuredClone(project);
  const work = async () => {
    const versions = await versionsOf(data.id);
    last = versions[0] ? { song: data.id, at: versions[0].at, data: versions[0].data } : { song: data.id, at: 0, data: null };
    if (!label && last.data && same(music(last.data), music(data))) return false;
    const version = { id: uid(), song: data.id, name: data.name, at: now, label, data };
    await run('versions', 'readwrite', (s) => s.put(version));
    last = { song: data.id, at: now, data };
    for (const id of surplus([version, ...versions], now)) await removeVersion(id);
    return true;
  };
  const done = busy.then(work);
  busy = done.catch((err) => console.warn('Version not kept', err));
  return done;
}

// After every save: the first one of a visit is the song as you left it, then one every ten minutes of work.
export function afterSave(project, now = Date.now()) {
  if (last?.song === project.id && now - last.at < EVERY) return;
  last = { song: project.id, at: now, data: null };
  keepVersion(project, { now }).catch(() => {});
}
