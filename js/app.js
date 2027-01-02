// Shared application state: the open project, selection and undo history.
import { BAR, audioIdsIn, newProject, newTrack, newNoteClip, clamp, setBar, upgrade } from './model.js';
import { presetRack } from './effects.js';
import { ensureKit } from './sampler.js';
import { loadSounds } from './sampled.js';
import { toast } from './dom.js';
import { Engine } from './engine.js';
import { LOOPS } from './loops.js';
import * as storage from './storage.js';
import { diff, apply } from './diff.js';
import { allVersions, keepVersion, removeVersions } from './history.js';

export const buffers = new Map();

export const app = {
  project: newProject(),
  trackId: null,
  clipId: null,
  panel: null,
  side: false,
  sideTab: 'loops',
  automation: false,
  savedAt: null,
  snap: 0.25,
  zoom: 28,
  undoStack: [],
  redoStack: [],
  pending: null,
  listeners: new Set()
};

export const engine = new Engine(() => app.project, buffers);
engine.holdOff = () => !!app.recording;

export const track = () => app.project.tracks.find((t) => t.id === app.trackId) || null;
export const clip = () => track()?.clips.find((c) => c.id === app.clipId) || null;
export const snap = (beat) => (app.snap ? Math.round(beat / app.snap) * app.snap : beat);

// Collaboration fills these in to follow what happens to the open song.
export const hooks = { changed() {}, closing() {}, opened() {}, async stop() {} };

export const onChange = (fn) => app.listeners.add(fn);
// Recorded instruments load as soon as a song uses them.
let soundNames = '';
function prepareSounds() {
  const names = app.project.tracks.map((t) => t.sound).join();
  if (names === soundNames) return;
  soundNames = names;
  loadSounds(app.project).then((failed) => {
    if (failed.length) { toast(`Could not load the recording of ${failed.join(', ')}. A synth is standing in.`); }
  });
}

// Snap "Bar" follows the time signature.
let snapBar = 4;
export function refresh() {
  prepareSounds();
  setBar(app.project.sig);
  if (app.snap === snapBar) app.snap = BAR;
  snapBar = BAR;
  app.listeners.forEach((fn) => fn());
}

export function select(trackId, clipId = null) {
  app.trackId = trackId;
  app.clipId = clipId;
  refresh();
}

// begin()/end() bracket one undoable change, including a whole drag gesture.
export function begin() { app.pending ??= structuredClone(app.project); }

export function end({ audio = false, render = true } = {}) {
  const before = app.pending;
  app.pending = null;
  // History holds each change and its reverse, so undo only takes back your own edits to a shared song.
  const forth = before ? diff(before, app.project) : [];
  if (forth.length) {
    app.undoStack.push({ forth, back: diff(app.project, before) });
    if (app.undoStack.length > 100) app.undoStack.shift();
    app.redoStack.length = 0;
    scheduleSave();
    engine.sync();
    if (audio) engine.resync();
  }
  if (render) refresh();
  else document.dispatchEvent(new CustomEvent('history'));
}

export function edit(fn, opts) {
  begin();
  fn();
  end(opts);
}

function travel(from, to, direction) {
  if (!from.length) return;
  const playing = engine.playing;
  engine.pause();
  const step = from.pop();
  apply(app.project, step[direction]);
  to.push(step);
  setBar(app.project.sig);
  if (!track()) app.trackId = app.project.tracks[0]?.id ?? null;
  engine.sync();
  if (playing) engine.play();
  scheduleSave();
  refresh();
}
export const undo = () => travel(app.undoStack, app.redoStack, 'back');
export const redo = () => travel(app.redoStack, app.undoStack, 'forth');

let saveTimer;
export function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 600);
  hooks.changed();
}

export async function flushSave() {
  clearTimeout(saveTimer);
  const p = app.project;
  try {
    localStorage.setItem('tapeloft.last', p.id);
  } catch { /* storage blocked */ }
  try {
    await storage.put('projects', { id: p.id, name: p.name, updated: Date.now(), data: structuredClone(p) });
    app.savedAt = new Date();
    document.dispatchEvent(new CustomEvent('saved'));
  } catch (err) {
    console.warn('Save failed', err);
    document.dispatchEvent(new CustomEvent('toast', { detail: 'Could not save. Browser storage may be full; export a project file.' }));
  }
}

export async function storeAudio(id, buffer) {
  buffers.set(id, buffer);
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i).slice());
  try {
    await storage.put('audio', { id, sampleRate: buffer.sampleRate, channels });
  } catch (err) {
    console.warn('Audio not saved', err);
    document.dispatchEvent(new CustomEvent('toast', { detail: 'This audio is too large to keep in browser storage. Export a project file.' }));
  }
}

// Put a saved song in the bin. It stays there for 30 days.
export const BIN_DAYS = 30;
export async function binSong(id) {
  const rec = await storage.get('projects', id);
  if (rec) await storage.put('projects', { ...rec, deleted: Date.now() });
}
export async function unbinSong(id) {
  const { deleted, ...rec } = await storage.get('projects', id);
  await storage.put('projects', rec);
}
export async function emptyBin() {
  for (const rec of await storage.all('projects')) if (rec.deleted < Date.now() - BIN_DAYS * 86400e3) await deleteSong(rec.data);
}

// Delete a saved song for good, with its versions, and its recordings unless another song, an undo step or
// a copied clip still uses them.
export async function deleteSong(project, alsoKeep) {
  const versions = await allVersions();
  const own = [project, ...versions.filter((v) => v.song === project.id).map((v) => v.data)];
  await storage.remove('projects', project.id);
  await removeVersions(project.id);
  const others = (await storage.all('projects')).map((rec) => rec.data);
  const inUse = JSON.stringify([others, versions.filter((v) => v.song !== project.id).map((v) => v.data), app.project, app.undoStack, app.redoStack, alsoKeep]);
  for (const id of new Set(own.flatMap(audioIdsIn))) {
    if (id.startsWith('kit-') || inUse.includes(`"${id}"`)) continue;
    buffers.delete(id);
    await storage.remove('audio', id);
  }
}

// Make the open song what it was in an earlier version. Undo takes it back.
export async function bringBack(version) {
  await hooks.stop();
  engine.pause();
  await keepVersion(app.project);
  const was = upgrade(structuredClone(version.data));
  await loadAudio(was);
  edit(() => apply(app.project, diff(app.project, was, (path, key) => !path.length && ['id', 'cloud'].includes(key))), { audio: true });
  if (!track()) app.trackId = app.project.tracks[0]?.id ?? null;
  app.clipId = null;
  refresh();
  await flushSave();
}

async function loadAudio(project) {
  const ids = audioIdsIn(project);
  for (const id of ids) {
    if (buffers.has(id)) continue;
    const rec = await storage.get('audio', id);
    if (!rec) continue;
    const buffer = new AudioBuffer({ length: rec.channels[0].length, numberOfChannels: rec.channels.length, sampleRate: rec.sampleRate });
    rec.channels.forEach((data, i) => buffer.getChannelData(i).set(data));
    buffers.set(id, buffer);
  }
}

export async function openProject(project) {
  hooks.closing();
  engine.halt();
  engine.position = 0;
  upgrade(project);
  setBar(project.sig);
  await ensureKit(buffers);
  await loadAudio(project);
  app.project = project;
  app.trackId = project.tracks[0]?.id ?? null;
  app.clipId = project.tracks[0]?.clips[0]?.id ?? null;
  app.undoStack.length = 0;
  app.redoStack.length = 0;
  engine.sync();
  await flushSave();
  refresh();
  hooks.opened();
}

export function demoProject() {
  setBar(4);
  const p = newProject('First light (demo)');
  p.loop = { on: true, start: 0, end: 32 };
  p.key = { root: 9, scale: 'minor' };
  const add = (type, name, sound, loopId, startBar, bars, mix, rack) => {
    const loop = LOOPS.find((l) => l.id === loopId);
    const t = newTrack(type, p, { name, sound, ...mix });
    t.rack = rack ? presetRack(rack) : [];
    if (rack) t.preset = rack;
    t.clips.push(newNoteClip(startBar * 4, loop.bars, structuredClone(loop.notes), { name: loop.name, length: bars * 4 }));
    p.tracks.push(t);
  };
  add('drum', 'Drums', 'lofi', 'head-nod', 0, 8, { vol: 0.8 });
  add('synth', 'Bass', 'gm-electric_bass_finger', 'root-walk', 0, 8, { vol: 0.7 }, 'Bass boost');
  add('synth', 'Keys', 'gm-electric_piano_1', 'dusk-chords', 0, 8, { vol: 0.75, pan: -0.15 }, 'Dreamy');
  add('synth', 'Guitar', 'gm-acoustic_guitar_nylon', 'porch', 4, 4, { vol: 0.65, pan: 0.2 }, 'Jazz guitar');
  p.tracks[3].auto.volume = [{ b: 16, v: 0.25 }, { b: 20, v: 1 }];
  p.tracks.push(newTrack('audio', p, { name: 'Vocals', rack: presetRack('Clean vocal'), preset: 'Clean vocal' }));
  return p;
}

export function setTempo(bpm) {
  // Hold the playhead in beats while the tempo changes.
  const playing = engine.playing;
  engine.pause();
  edit(() => { app.project.bpm = clamp(Math.round(bpm * 10) / 10 || app.project.bpm, 40, 240); });
  if (playing) engine.play();
  refresh();
}
