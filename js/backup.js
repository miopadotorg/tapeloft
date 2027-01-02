// Backups: songs as files outside the browser, where clearing its data cannot reach them. One file holds
// every song with its recordings. Where the browser can write to a folder, that happens by itself.
import { app, buffers, engine, hooks, flushSave, openProject } from './app.js';
import * as storage from './storage.js';
import { music, note, setNote } from './history.js';
import { same } from './diff.js';
import { audioIdsIn, uid } from './model.js';
import { isHosted, readZip, saveFile, zipWriter } from './files.js';

const EVERY = 10 * 60e3;
const REMIND = 7 * 86400e3;
const INDEX = 'tapeloft-backup.json';
const text = (value) => new TextEncoder().encode(JSON.stringify(value));
const clean = (name) => name.replace(/[\\/:*?"<>|\x00-\x1f]+/g, '-').replace(/^\.+|[. ]+$/g, '').slice(0, 60) || 'song';
const day = (at = Date.now()) => { const d = new Date(at); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-'); };

// ---- Sound files: 16-bit when that holds the sound, otherwise every value exactly ----
export function packWav({ sampleRate, channels }) {
  const exact = channels.some((d) => d.some((v) => v > 1 || v < -1));
  const bytes = exact ? 4 : 2;
  const [count, length] = [channels.length, channels[0].length];
  const out = new Uint8Array(44 + length * count * bytes);
  const view = new DataView(out.buffer);
  const word = (at, s) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  word(0, 'RIFF'); view.setUint32(4, out.length - 8, true); word(8, 'WAVEfmt ');
  view.setUint32(16, 16, true); view.setUint16(20, exact ? 3 : 1, true); view.setUint16(22, count, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * count * bytes, true);
  view.setUint16(32, count * bytes, true); view.setUint16(34, bytes * 8, true);
  word(36, 'data'); view.setUint32(40, length * count * bytes, true);
  const data = exact ? new Float32Array(out.buffer, 44) : new Int16Array(out.buffer, 44);
  channels.forEach((from, ch) => { for (let i = 0, at = ch; i < length; i++, at += count) data[at] = exact ? from[i] : Math.round(from[i] * 32767); });
  return out;
}

export function unpackWav(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const bad = () => new Error('A recording in this backup is damaged.');
  if (bytes.length < 44 || view.getUint32(0) !== 0x52494646 || view.getUint32(36) !== 0x64617461) throw bad();
  const [kind, count, sampleRate, bits] = [view.getUint16(20, true), view.getUint16(22, true), view.getUint32(24, true), view.getUint16(34, true)];
  const exact = kind === 3 && bits === 32;
  if ((!exact && !(kind === 1 && bits === 16)) || count < 1 || count > 8 || sampleRate < 3000 || sampleRate > 768000) throw bad();
  const length = Math.floor(Math.min(view.getUint32(40, true), bytes.length - 44) / count / (bits / 8));
  if (!length) throw bad();
  const channels = Array.from({ length: count }, (_, ch) => {
    const out = new Float32Array(length);
    for (let i = 0; i < length; i++) out[i] = exact ? view.getFloat32(44 + (i * count + ch) * 4, true) : view.getInt16(44 + (i * count + ch) * 2, true) / 32767;
    return out;
  });
  return { sampleRate, channels };
}

async function recording(id) {
  const rec = await storage.get('audio', id);
  if (rec?.channels[0]?.length) return rec;
  const buffer = buffers.get(id);
  return buffer && { sampleRate: buffer.sampleRate, channels: Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i)) };
}

// ---- Making one ----
const savedSongs = async () => (await storage.all('projects')).filter((rec) => !rec.deleted);

// `records` are saved songs. Resolves to a zip.
export async function makeBackup(records, onProgress = () => {}) {
  const zip = zipWriter();
  const ids = [...new Set(records.flatMap((rec) => audioIdsIn(rec.data)))].filter((id) => !id.startsWith('kit-'));
  let presets = {};
  try { presets = JSON.parse(localStorage.getItem('tapeloft.presets')) || {}; } catch { /* none */ }
  zip.add(INDEX, text({
    app: 'tapeloft-backup', version: 1, made: Date.now(), presets,
    // The link to a shared song stays out of the file.
    songs: records.map((rec) => ({ name: rec.name, updated: rec.updated, project: { ...rec.data, cloud: undefined } }))
  }));
  for (const [i, id] of ids.entries()) {
    const rec = await recording(id);
    if (rec) zip.add(`recordings/${id}.wav`, packWav(rec));
    onProgress((i + 1) / ids.length);
    await new Promise((r) => setTimeout(r));
  }
  return zip.finish();
}

// A short fingerprint of a song, to see whether it changed since it was backed up.
function print(project) {
  let a = 0x811c9dc5;
  let b = 5381;
  const s = JSON.stringify(music(project));
  for (let i = 0; i < s.length; i++) { a = Math.imul(a ^ s.charCodeAt(i), 16777619); b = (Math.imul(b, 33) + s.charCodeAt(i)) | 0; }
  return `${s.length}.${a >>> 0}.${b >>> 0}`;
}
// An example nobody has touched needs no backup.
const untouched = (rec) => / \(demo\)$/.test(rec.name) && !audioIdsIn(rec.data).length;
// kept: { at, songs: { id: print } }
async function waiting(kept) {
  return (await savedSongs()).filter((rec) => !untouched(rec) && kept?.songs[rec.id] !== print(rec.data));
}
const remember = async (what, records) => {
  const was = (await note(what)) || { songs: {} };
  await setNote(what, { at: Date.now(), songs: { ...was.songs, ...Object.fromEntries(records.map((rec) => [rec.id, print(rec.data)])) } });
};

export async function backUp({ onlyOpen = false, onProgress } = {}) {
  await flushSave();
  const records = (await savedSongs()).filter((rec) => !onlyOpen || rec.id === app.project.id);
  const blob = await makeBackup(records, onProgress);
  await saveFile(onlyOpen ? `${clean(app.project.name)}.tapeloft.zip` : `Tapeloft backup ${day()}.zip`, blob);
  await remember('backup', records);
  return records.length;
}

// ---- Opening one ----
const safeId = (id) => typeof id === 'string' && /^[\w-]{1,80}$/.test(id) && !/^(__proto__|constructor|prototype)$/.test(id);

// Adds the songs of a backup to this browser. Nothing here is replaced: a song that is different here
// comes in as a copy. Resolves to { added, copies, present } with lists of songs.
export async function restore(file, onProgress = () => {}) {
  const files = await readZip(file);
  let index;
  try { index = JSON.parse(new TextDecoder().decode(await files.get(INDEX)())); } catch { throw new Error('That file is not a Tapeloft backup.'); }
  if (index.app !== 'tapeloft-backup' || !Array.isArray(index.songs)) throw new Error('That file is not a Tapeloft backup.');
  if (index.version > 1) throw new Error('This backup was made by a newer Tapeloft. Update first.');
  await flushSave();
  const result = { added: [], copies: [], present: [], missing: 0 };
  const coming = [];
  for (const { project } of index.songs) {
    if (!project || !Array.isArray(project.tracks) || !safeId(project.id)) continue;
    delete project.cloud;
    project.name = String(project.name || 'Untitled song').slice(0, 80);
    const here = await storage.get('projects', project.id);
    if (here && !here.deleted && same(music(JSON.parse(JSON.stringify(here.data))), music(project))) { result.present.push(project); continue; }
    if (here && !here.deleted) {
      project.id = uid();
      project.name = `${project.name} (backup ${day(index.made)})`;
      result.copies.push(project);
    } else result.added.push(project);
    coming.push(project);
  }
  // Recordings first, so that no song is listed without its sound. They also come back for songs that
  // are here but lost theirs.
  const ids = [...new Set([...coming, ...result.present].flatMap(audioIdsIn))].filter((id) => safeId(id) && !id.startsWith('kit-'));
  for (const [i, id] of ids.entries()) {
    if (!await storage.get('audio', id)) {
      const read = files.get(`recordings/${id}.wav`);
      if (read) await storage.put('audio', { id, ...unpackWav(await read()) });
      else result.missing++;
    }
    onProgress((i + 1) / ids.length);
  }
  for (const project of coming) await storage.put('projects', { id: project.id, name: project.name, updated: Date.now(), data: project });
  try {
    const mine = JSON.parse(localStorage.getItem('tapeloft.presets')) || {};
    if (index.presets && typeof index.presets === 'object') localStorage.setItem('tapeloft.presets', JSON.stringify({ ...index.presets, ...mine }));
  } catch { /* storage blocked */ }
  return result;
}

// Opening the file the way any other file is opened: a single song opens, several are added to the list.
export async function openBackup(file, onProgress) {
  const result = await restore(file, onProgress);
  const songs = [...result.added, ...result.copies, ...result.present];
  if (!songs.length) throw new Error('There are no songs in that Tapeloft backup.');
  if (songs.length === 1) {
    await hooks.stop();
    await openProject((await storage.get('projects', songs[0].id)).data);
  }
  return result;
}
export const inWords = ({ added, copies, present, missing }) => {
  const say = (n, what) => (n ? `${n} ${n > 1 ? what[1] : what[0]}` : '');
  const parts = [say(added.length, ['song added', 'songs added']), say(copies.length, ['came in as a copy, because yours is different', 'came in as copies, because yours are different']), say(present.length, ['was already here', 'were already here'])].filter(Boolean);
  return `${parts.join(', ')}.${missing ? ` ${missing} recording${missing > 1 ? 's were' : ' was'} not in the file.` : ''}`;
};

// ---- A folder that is kept up to date by itself (Chrome and Edge) ----
export const canUseFolder = () => typeof window.showDirectoryPicker === 'function' && !isHosted() && window.top === window;
export const folder = { handle: null, state: 'off', at: 0, error: '' }; // state: off, on, asleep
let onFolder = () => {};
export const watchFolder = (fn) => { onFolder = fn; };

export async function chooseFolder() {
  const handle = await window.showDirectoryPicker({ id: 'tapeloft-backup', mode: 'readwrite', startIn: 'documents' });
  await setNote('folder', handle);
  await setNote('folder-backup', { at: 0, songs: {}, files: {} });
  Object.assign(folder, { handle, state: 'on', at: 0, error: '' });
  await writeFolder(true);
}
export async function wakeFolder() {
  if (await folder.handle?.requestPermission({ mode: 'readwrite' }) !== 'granted') return false;
  folder.state = 'on';
  await writeFolder(true);
  return true;
}
export async function leaveFolder() {
  await setNote('folder', null);
  Object.assign(folder, { handle: null, state: 'off', at: 0, error: '' });
  onFolder();
}

let writing = false;
// Writes the songs that changed, each to a file of its own.
export async function writeFolder(now = false) {
  if (folder.state !== 'on' || writing || (!now && Date.now() - folder.at < EVERY)) return;
  // Packing long recordings could make the sound stutter.
  if (!now && (engine.playing || app.recording)) return;
  writing = true;
  const work = async () => {
    const kept = (await note('folder-backup')) || { at: 0, songs: {}, files: {} };
    for (const rec of await waiting(kept)) {
      const name = `${clean(rec.name)} (${rec.id.slice(0, 12)}).tapeloft.zip`;
      const blob = await makeBackup([rec]);
      const target = await folder.handle.getFileHandle(name, { create: true });
      const out = await target.createWritable(); // the old file stays until this one is complete
      await out.write(blob);
      await out.close();
      const old = kept.files[rec.id];
      if (old && old !== name) await folder.handle.removeEntry(old).catch(() => {});
      kept.files[rec.id] = name;
      kept.songs[rec.id] = print(rec.data);
      await setNote('folder-backup', kept);
    }
    kept.at = folder.at = Date.now();
    folder.error = '';
    await setNote('folder-backup', kept);
  };
  try {
    // Only one tab writes at a time.
    if (navigator.locks) await navigator.locks.request('tapeloft-backup', { ifAvailable: true }, (lock) => lock && work());
    else await work();
  } catch (err) {
    console.warn('Folder backup failed', err);
    if (err.name === 'NotAllowedError') folder.state = 'asleep';
    else folder.error = err.name === 'NotFoundError' ? 'The folder is gone. Choose it again.' : 'The last automatic backup did not work. Is the disk full?';
  } finally { writing = false; }
  onFolder();
}

// What the Backup screen and the reminder say.
export async function backupState() {
  const byHand = await note('backup');
  const inFolder = await note('folder-backup');
  // A song is safe when either has its newest version.
  const loose = (await waiting(byHand)).filter((rec) => inFolder?.songs[rec.id] !== print(rec.data) || folder.state === 'off');
  return { at: byHand?.at || 0, loose: loose.length };
}

// Ask the browser not to clear the songs by itself when space runs low.
export const keptByBrowser = async () => !!await navigator.storage?.persisted?.().catch(() => false);
export const askToKeep = async () => !!await navigator.storage?.persist?.().catch(() => false);

export async function startBackups(remind) {
  const handle = canUseFolder() ? await note('folder').catch(() => null) : null;
  if (handle) {
    folder.handle = handle;
    folder.at = (await note('folder-backup'))?.at || 0;
    folder.state = await handle.queryPermission({ mode: 'readwrite' }) === 'granted' ? 'on' : 'asleep';
  }
  setInterval(() => writeFolder(), 60e3);
  document.addEventListener('visibilitychange', () => { if (document.hidden && folder.state === 'on' && Date.now() - folder.at > 60e3 && !engine.playing && !app.recording) flushSave().then(() => writeFolder(true)); });
  if (folder.state === 'on') return setTimeout(() => writeFolder(), 20e3);
  // Firefox would show a question out of nowhere, so there it is a button on the Backup screen.
  if (!/Firefox\//.test(navigator.userAgent)) askToKeep();
  let since = 0;
  let said = 0;
  try {
    since = Number(localStorage.getItem('tapeloft.since')) || Date.now();
    localStorage.setItem('tapeloft.since', since);
    said = Number(localStorage.getItem('tapeloft.reminded')) || 0;
  } catch { return; }
  const now = Date.now();
  if (now - since < 2 * 86400e3 || now - said < REMIND) return;
  const { at, loose } = await backupState();
  if (!loose || (folder.state === 'off' && now - at < REMIND)) return;
  try { localStorage.setItem('tapeloft.reminded', now); } catch { /* storage blocked */ }
  remind(loose);
}

