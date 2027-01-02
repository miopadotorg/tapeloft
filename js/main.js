// App shell: header, transport, recording, import and shortcuts.
import { BAR, clearBlank, newNoteClip, newProject, newTrack, uid, clamp, keyName, voiceName, isVoice, canRecordVoice } from './model.js';
import { liveTuning } from './autotune-card.js';
import { app, engine, buffers, hooks, edit, begin, end, track, onChange, refresh, undo, redo, flushSave, storeAudio, openProject, demoProject, setTempo, emptyBin } from './app.js';
import * as storage from './storage.js';
import { $, h, toast, menu, modal } from './dom.js';
import { icon } from './icons.js';
import { SONG_DELAY } from './engine.js';
import * as timeline from './timeline.js';
import { deleteNote } from './editors.js';
import { renderPanel, showPanel, updateMeters } from './panels.js';
import { renderLibrary, makeSomething } from './library.js';
import { typingKey, recording, closeNote } from './instruments.js';
import { addTrackDialog, keyDialog, songsDialog, settingsDialog, exportDialog, masteringScreen, metronomeDialog, watchDialog } from './screens.js';
import { offerTiming, recordOffset, useDevices } from './offset.js';
import { afterSave } from './history.js';
import { folder, inWords, openBackup, startBackups } from './backup.js';
import { startOffline } from './offline.js';
import { openMic } from './recorder.js';
import { readProjectFile, stemNames } from './files.js';
import { takeClip } from './takes.js';
import { readSound, isVideo } from './media.js';
import { decodeSound } from './mp3.js';
import { splitPrefs } from './split-prefs.js';
import { levelVoice, whySilent, audible } from './hear.js';
import { parseMidi } from './midi.js';
import { available, markRead } from './collab.js';
import { joinDialog } from './collab-panel.js';
import { startNearby } from './nearby.js';

const UNITY = 0.85;
let take = null;

const each = (act, fn) => document.querySelectorAll(`[data-act="${act}"]`).forEach(fn);
function setIcon(el, name, size) {
  if (el.dataset.icon === name) return;
  el.dataset.icon = name;
  el.replaceChildren(icon(name, size || Number(el.dataset.size) || 20));
}

const dbText = (vol) => {
  if (vol <= 0.001) return '-∞ dB';
  const db = 20 * Math.log10(vol / UNITY);
  return `${db >= -0.05 ? '+' : ''}${Math.abs(db) < 0.05 ? '0.0' : db.toFixed(1)} dB`;
};
const savedText = () => (app.savedAt ? app.savedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'never');

// Fill empty elements that ask for an icon.
function paintIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    if (!el.firstElementChild?.classList.contains('icon')) el.prepend(icon(el.dataset.icon, Number(el.dataset.size) || 20));
  });
}

function render() {
  const p = app.project;
  document.body.classList.toggle('library-open', app.side);
  renderPanel();
  renderLibrary();
  timeline.render();
  if (document.activeElement !== $('#project-name')) $('#project-name').value = p.name;
  if (document.activeElement !== $('#bpm')) $('#bpm').value = p.bpm;
  if (document.activeElement !== $('#master-vol')) $('#master-vol').value = p.master.vol;
  $('#db').textContent = dbText(p.master.vol);
  $('#sig').textContent = `${p.sig} / 4`;
  $('#key').textContent = keyName(p.key);
  $('#saved-time').textContent = savedText();
  each('loop', (el) => el.setAttribute('aria-pressed', String(p.loop.on)));
  each('metronome', (el) => el.setAttribute('aria-pressed', String(p.metronome)));
  each('sounds', (el) => el.setAttribute('aria-pressed', String(app.side)));
  each('tracks', (el) => el.setAttribute('aria-selected', String(app.panel !== 'lyrics')));
  each('lyrics', (el) => el.setAttribute('aria-selected', String(app.panel === 'lyrics')));
  $('#snap-toggle')?.setAttribute('aria-pressed', String(app.snap > 0));
  updateHistory();
  updateTransport();
}

function updateHistory() {
  each('undo', (el) => { el.disabled = !app.undoStack.length; });
  each('redo', (el) => { el.disabled = !app.redoStack.length; });
}

function updateTransport() {
  each('play', (el) => {
    setIcon(el, engine.playing || preparing ? 'pause' : 'play');
    el.setAttribute('aria-label', engine.playing ? 'Pause' : preparing ? 'Cancel' : 'Play');
    el.classList.toggle('preparing', preparing);
  });
  each('record', (el) => {
    el.setAttribute('aria-pressed', String(!!take));
    el.classList.toggle('rec', !!take);
  });
}

function showTime() {
  const sec = (engine.now() * 60) / app.project.bpm;
  const text = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${(sec % 60).toFixed(1).padStart(4, '0')}`;
  $('#time').textContent = text;
  const small = $('#ruler-clock');
  if (small) small.textContent = text;
}

const meterData = new Float32Array(512);
function frame() {
  const beat = engine.now();
  showTime();
  if (engine.playing) {
    timeline.movePlayhead(beat, true);
  }
  if (engine.graph) {
    engine.graph.meter.getFloatTimeDomainData(meterData);
    let peak = 0;
    for (const v of meterData) peak = Math.max(peak, Math.abs(v));
    $('#vol-level').style.width = `${Math.min(100, Math.sqrt(peak) * 100)}%`;
  }
  if (take?.mic) showMicLevel();
  if (app.panel === 'mixer') updateMeters();
  requestAnimationFrame(frame);
}

// Shows that the microphone hears you, and says so when it does not.
let micShown = 0;
function showMicLevel() {
  const { mic, time } = take;
  micShown = Math.max(Math.sqrt(mic.level()), micShown * 0.9);
  const bar = $('#mic-level i');
  if (bar) bar.style.width = `${Math.min(100, micShown * 130)}%`;
  if (!take.warned && engine.ctx.currentTime > time + 3 && mic.loudest < 0.002) {
    take.warned = true;
    toast('The microphone is not picking anything up. Check that it is not muted or used by another app.');
  }
}

// ---- Transport and recording ----
async function togglePlay() {
  if (take) return stopRecording();
  if (engine.playing) engine.pause();
  else if (preparing) preparing = false; // pressed again while waiting: never mind
  else {
    engine.wake();
    if (!await readyToPlay()) return updateTransport();
    startPlaying();
  }
  updateTransport();
}

function startPlaying() {
  engine.play();
  const why = whySilent(app.project, buffers, { beat: engine.startBeat, muted: engine.muted });
  if (why) toast(why);
  // A browser can hold the sound back, after a phone call for example. A new start gets it going.
  // One that has not made a sound yet may only be waiting for the headphones or the sound card.
  const { ctx } = engine;
  const from = ctx.currentTime;
  const held = () => engine.playing && engine.ctx === ctx && ctx.currentTime <= from;
  const giveUp = () => {
    if (!held()) return;
    engine.pause();
    engine.stale = true;
    toast('The browser stopped the sound. Press play again.');
  };
  setTimeout(() => {
    if (!held()) return;
    if (from > 0) return giveUp();
    toast('Waiting for the browser to start the sound…');
    setTimeout(giveUp, 8000);
  }, 1500);
}

// Play the newest recording on this track from where it starts.
async function hearTake() {
  if (engine.playing) { engine.pause(); return updateTransport(); }
  const c = track()?.clips.at(-1);
  if (!c || take) return;
  engine.seek(c.start);
  timeline.movePlayhead(c.start, true);
  await togglePlay();
}

// Put the newest recording aside (Undo brings it back) and record again from the same place.
async function recordAgain() {
  const t = track();
  const c = t?.clips.at(-1);
  if (!c || take || arming) return;
  engine.pause();
  edit(() => { t.clips.splice(t.clips.indexOf(c), 1); app.clipId = null; }, { audio: true });
  engine.seek(c.start);
  await toggleRecord();
}

// With smooth playback the song is rendered before it starts. Resolves false if cancelled meanwhile.
let preparing = false;
async function readyToPlay() {
  if (!engine.canSmooth() || engine.mixReady()) return true;
  preparing = true;
  updateTransport();
  // Say so at once: a second press would cancel it.
  const slow = setInterval(() => {
    const done = engine.rendering?.progress;
    const tuning = engine.tuningProgress();
    if (preparing) toast(tuning === null ? `Getting the song ready… ${done ? `${Math.round(done * 100)}%` : ''}` : `Tuning your voice… ${Math.round(tuning * 100)}%`);
  }, 300);
  try {
    await engine.prepare();
  } catch (err) {
    console.warn(err);
    toast('Could not prepare the song, so it is playing live.');
  }
  clearInterval(slow);
  if (/^(Getting the song|Tuning your voice)/.test($('#toast').textContent)) $('#toast').hidden = true;
  const wanted = preparing;
  preparing = false;
  return wanted;
}

// Says that a voice is being tuned: in the Autotune card, and over the song while it still plays untuned.
let watching = 0;
function watchTuning() {
  clearInterval(watching);
  const look = () => {
    const part = engine.tuningProgress();
    const label = part === null ? '' : `Tuning… ${Math.round(part * 100)}%`;
    for (const el of document.querySelectorAll('.autotune .tuning')) el.textContent = label;
    const note = $('#toast');
    const ours = /^Tuning your voice/.test(note.textContent);
    if (part === null) {
      clearInterval(watching);
      if (ours && !preparing) note.hidden = true;
    } else if (engine.playing && !take && (note.hidden || ours)) toast(`Tuning your voice… ${Math.round(part * 100)}%`);
  };
  watching = setInterval(look, 200);
}

function stop() {
  if (take) return stopRecording();
  preparing = false;
  const wasPlaying = engine.playing;
  engine.pause();
  if (!wasPlaying) engine.position = 0;
  timeline.movePlayhead(engine.position, true);
  updateTransport();
}

function toStart() {
  if (take) return stopRecording();
  engine.seek(0);
  timeline.movePlayhead(0, true);
  updateTransport();
}

let arming = false;
async function toggleRecord() {
  if (take) return stopRecording();
  if (arming) { preparing = false; return updateTransport(); } // pressed again: never mind
  let t = track();
  if (!t) t = makeSomething('audio');
  if (t.type !== 'audio' && !['source', 'midi'].includes(app.panel)) return askWhatToRecord(t);
  // The selected track holds an imported beat or song: the voice gets a track of its own.
  if (t.type === 'audio' && !canRecordVoice(t)) t = makeSomething('audio');
  arming = true;
  try {
    engine.wake();
    engine.pause();
    preparing = false;
    // Have the backing rendered before the take starts, so that it plays cleanly under it.
    if (!await readyToPlay()) return;
    let mic = null;
    if (t.type === 'audio') {
      await flushSave();
      const tuning = liveTuning(t);
      const into = tuning && engine.graph.chains.get(t.id)?.input;
      mic = await openMic(engine.ctx, { hear: into ? { tuning, into } : null });
      await useDevices(mic.label);
      await mic.settled();
      if (tuning && !mic.heard) toast('This browser cannot tune your voice while you sing. The take will still be tuned.');
    }
    engine.pause();
    // With the loop on, a microphone recording goes round and keeps every pass as a take.
    const { loop } = app.project;
    const looped = !!mic && loop.on && loop.end - loop.start >= 1;
    if (looped) engine.position = loop.start;
    const at = engine.play({ countIn: app.project.countIn, noLoop: !looped });
    take = { trackId: t.id, mic, looped, ...at };
    app.recording = true;
    if (!mic) {
      recording.notes = [];
      recording.open.clear();
      timeline.openPanel('source');
    }
    toast(looped ? 'Recording over the loop. Each pass is a take; press stop when you have enough.'
      : mic ? 'Recording your microphone. Use headphones to keep playback out of the take.' : 'Recording notes. Play the keys or pads, then press stop.');
  } catch (err) {
    const denied = err.name === 'NotAllowedError';
    toast(denied ? 'Microphone access was not given. You can still import audio or record notes.'
      : err.name === 'NotFoundError' ? 'No microphone found. Plug one in and try again.' : err.message);
  } finally {
    arming = false;
    updateTransport();
  }
}

function askWhatToRecord(t) {
  const choose = (fn) => () => { $('#modal').close(); fn(); };
  $('#modal').className = '';
  modal('What do you want to record?',
    h('button', { class: 'pill white', id: 'record-voice', onclick: choose(() => { makeSomething('audio'); toggleRecord(); }) }, 'My voice (microphone)'),
    h('button', { class: 'pill', id: 'record-notes', onclick: choose(() => timeline.openPanel('source')) }, `${t.type === 'synth' ? 'Notes on the keys' : 'Hits on the pads'} (${t.name})`));
}

async function stopRecording() {
  if (!take) return;
  const { trackId, mic, time, beat, looped } = take;
  take = null;
  app.recording = false;
  [...recording.open.keys()].forEach(closeNote);
  engine.pause();
  const t = app.project.tracks.find((x) => x.id === trackId);
  if (mic) {
    const buffer = mic.finish(time, recordOffset() + SONG_DELAY * 1000);
    engine.afterMic();
    if (!buffer || !t) toast('Nothing was recorded.');
    else {
      const gain = levelVoice(buffer);
      if (!gain) toast('That recording is silent. Check that the microphone is not muted, then record again.');
      else if (!audible(app.project, t)) toast(`Saved, but “${t.name}” cannot be heard: it is muted, or another track is on solo. Change that in the Mixer.`);
      else if (offerTiming()) toast('Saved. Press play to hear it. Does your voice land late or early?', [['Fix the timing', async () => (await import('./timing.js')).timingScreen()]]);
      else toast('Saved. Press play to hear it.');
      const { loop, bpm, sig } = app.project;
      const seconds = ((loop.end - loop.start) * 60) / bpm;
      if (looped && buffer.duration > seconds * 1.15) {
        const c = await takeClip(buffer, seconds, loop.start, Math.max(1, Math.round((loop.end - loop.start) / (sig || 4))));
        edit(() => { nameVoice(t); t.clips.push(c); app.trackId = t.id; app.clipId = c.id; app.panel = 'editor'; }, { audio: true });
        toast(`Kept ${c.takes.length} takes. Choose the best bars in the Editor.`);
      } else await addAudioClip(t, buffer, 'Take', beat, true);
    }
  } else {
    const notes = recording.notes;
    recording.notes = null;
    if (notes?.length && t) {
      const start = Math.floor(beat / BAR) * BAR;
      const last = Math.max(...notes.map((n) => n.s + n.d));
      const bars = Math.max(1, Math.ceil((last - start) / BAR - 0.02));
      const c = newNoteClip(start, bars, notes.map((n) => ({ ...n, s: n.s - start, d: Math.min(n.d, start + bars * BAR - n.s) })), { name: 'Take' });
      edit(() => { clearBlank(t, c.start, c.length); t.clips.push(c); app.clipId = c.id; app.trackId = t.id; app.panel = 'editor'; });
    } else toast('No notes were played. Tap the keys or pads while it is recording.');
  }
  engine.position = beat;
  refresh();
}

// Empty tracks from earlier versions were all called "Audio".
function nameVoice(t) {
  if (!t.clips.length && t.name === 'Audio') t.name = voiceName(app.project);
}

async function addAudioClip(t, buffer, name, start, recorded = false) {
  const audioId = uid();
  await storeAudio(audioId, buffer);
  const c = { id: uid(), type: 'audio', name, start, audioId, offset: 0, dur: buffer.duration, gain: 1, fadeIn: 0, fadeOut: 0, ...(recorded ? { recorded } : {}) };
  edit(() => { if (recorded) nameVoice(t); t.clips.push(c); app.trackId = t.id; app.clipId = c.id; }, { audio: true });
}

// ---- Import ----
const decode = (bytes) => decodeSound(new OfflineAudioContext(1, 1, 44100), bytes);

async function importMidi(file) {
  const { notes, drums, bpm } = parseMidi(await file.arrayBuffer());
  const name = file.name.replace(/\.[^.]+$/, '');
  const empty = !app.project.tracks.some((t) => t.clips.length);
  if (empty) setTempo(bpm);
  const start = Math.floor(engine.now() / BAR) * BAR;
  edit(() => {
    for (const [list, type, extra] of [[notes, 'synth', { sound: 'gm-electric_piano_1', name }], [drums, 'drum', { name: `${name} drums` }]]) {
      if (!list.length) continue;
      const t = newTrack(type, app.project, extra);
      const bars = Math.max(1, Math.ceil(Math.max(...list.map((n) => n.s + n.d)) / BAR - 0.02));
      t.clips.push(newNoteClip(start, bars, list, { name }));
      app.project.tracks.push(t);
      app.trackId = t.id;
      app.clipId = t.clips[0].id;
    }
  }, { audio: true });
  toast(`Imported ${name}.${empty || !bpm ? '' : ` The file was written at ${bpm} bpm.`}`);
}

// Several recordings at once are the tracks of one song: each gets its own track, and they start together.
async function importFiles(chosen, { ownTracks = false } = {}) {
  const isAudio = (f) => !/\.(json|midi?|zip)$/i.test(f.name);
  const files = [...chosen].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  const audio = files.filter(isAudio);
  const apart = ownTracks || audio.length > 1;
  const names = stemNames(audio.map((f) => f.name)).tracks;
  let together = null;
  for (const file of files) {
    try {
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.json')) {
        const { project, audio } = await readProjectFile(file, decode);
        for (const [id, buffer] of audio) await storeAudio(id, buffer);
        project.id = uid();
        delete project.cloud;
        await stopRecording();
        await openProject(project);
        toast(`Opened “${project.name}”.`);
        continue;
      }
      if (/\.midi?$/.test(lower)) { await importMidi(file); continue; }
      if (lower.endsWith('.zip')) {
        toast('Opening the backup…');
        toast(inWords(await openBackup(file)));
        continue;
      }
      if (isVideo(file)) toast(`Taking the sound from “${file.name}”…`);
      const buffer = await readSound(file);
      const name = names[audio.indexOf(file)];
      if (!apart && splitPrefs().auto && buffer.duration > 20) {
        await stopRecording();
        (await import('./splitter.js')).splitterScreen({ buffer, name });
        continue;
      }
      let t = !apart && track()?.type === 'audio' && !isVoice(track()) ? track() : null;
      if (!t) {
        t = newTrack('audio', app.project, { name: name.slice(0, 30) || 'Audio' });
        edit(() => app.project.tracks.push(t));
      }
      together ??= Math.floor(engine.now() / BAR) * BAR;
      await addAudioClip(t, buffer, name, together);
      if (isVideo(file)) toast(`Added the sound of “${file.name}”, without the picture.`);
    } catch (err) {
      console.warn(err);
      toast(err.friendly || err.message?.includes('Tapeloft') ? err.message : `Could not read ${file.name}. Use audio (WAV, MP3, OGG, M4A), MP4 video, MIDI or a Tapeloft project file.`);
    }
  }
}

// ---- Wiring ----
function toggleLibrary() {
  app.side = !app.side;
  if (!app.side) engine.stopPreview();
  refresh();
}

const ACTIONS = {
  play: togglePlay,
  stop,
  record: toggleRecord,
  tostart: toStart,
  undo,
  redo,
  loop: () => edit(() => { app.project.loop.on = !app.project.loop.on; }, { audio: true }),
  metronome: () => edit(() => { app.project.metronome = !app.project.metronome; }),
  'metronome-menu': (button) => menu(button, [
    { label: 'Metronome', id: 'metro', on: app.project.metronome, run: ACTIONS.metronome },
    { label: 'Count in', id: 'countin', on: app.project.countIn, run: () => edit(() => { app.project.countIn = !app.project.countIn; }) },
    { label: 'Tap tempo and practice', id: 'tap', run: metronomeDialog },
    { label: 'Swing and settings', id: 'settings', run: settingsDialog }
  ]),
  settings: settingsDialog,
  key: keyDialog,
  songs: () => songsDialog(stopRecording, async (files, bpm) => {
    await stopRecording();
    await openProject(newProject(stemNames(files.map((f) => f.name)).song || 'Song from BandLab'));
    await importFiles(files, { ownTracks: true });
    if (bpm) setTempo(bpm);
    const made = app.project.tracks.length;
    toast(made ? `Brought in ${made} track${made > 1 ? 's' : ''}.` : 'None of those files could be read.');
  }),
  save: async () => { await flushSave(); toast(storage.persistent ? 'Saved in this browser.' : 'Browser storage is blocked. Export a project file to keep this song.'); },
  export: exportDialog,
  import: () => $('#file').click(),
  sounds: toggleLibrary,
  mastering: masteringScreen,
  mixer: () => showPanel('mixer'),
  lyrics: () => timeline.openPanel('lyrics'),
  collab: () => { showPanel('collab'); markRead(); },
  tracks: () => timeline.openPanel(null),
  'add-track': addTrackDialog,
  hear: hearTake,
  again: recordAgain,
  mute: (button) => {
    const muted = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(muted));
    setIcon(button, muted ? 'muted' : 'volume');
    engine.setMuted(muted);
  },
  snap: () => { app.snap = app.snap ? 0 : 0.25; refresh(); toast(app.snap ? 'Snap to grid is on.' : 'Snap to grid is off.'); },
  zoomin: () => { app.zoom = clamp(Math.round(app.zoom * 1.3), 8, 96); timeline.render(); },
  zoomout: () => { app.zoom = clamp(Math.round(app.zoom / 1.3), 8, 96); timeline.render(); }
};

function bind() {
  hooks.stop = stopRecording;
  paintIcons();
  watchDialog();
  document.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]');
    if (act) return ACTIONS[act.dataset.act]?.(act);
    const make = e.target.closest('button[data-make]');
    if (make) return makeSomething(make.dataset.make);
    const panel = e.target.closest('button[data-panel]');
    if (panel) showPanel(panel.dataset.panel);
  });
  $('#project-name').addEventListener('change', (e) => edit(() => { app.project.name = e.target.value.trim() || 'Untitled song'; }));
  engine.onTuning = watchTuning;
  engine.onState = updateTransport;
  engine.onEnd = () => { timeline.movePlayhead(0, true); updateTransport(); };
  engine.onQuiet = () => { preparing = false; updateTransport(); };
  $('#bpm').addEventListener('change', (e) => { setTempo(Number(e.target.value)); e.target.value = app.project.bpm; });
  $('#master-vol').addEventListener('input', (e) => {
    begin();
    app.project.master.vol = Number(e.target.value);
    $('#db').textContent = dbText(app.project.master.vol);
    engine.sync();
  });
  $('#master-vol').addEventListener('change', () => end({ render: false }));
  $('#file').addEventListener('change', (e) => { importFiles([...e.target.files]); e.target.value = ''; });
  addEventListener('dragover', (e) => e.preventDefault());
  addEventListener('drop', (e) => { e.preventDefault(); if (e.dataTransfer.files.length) importFiles([...e.dataTransfer.files]); });
  document.addEventListener('toast', (e) => toast(e.detail));
  document.addEventListener('history', updateHistory);
  document.addEventListener('saved', () => { $('#saved-time').textContent = savedText(); afterSave(app.project); });
  timeline.isPhone.addEventListener('change', refresh);
  timeline.isShort.addEventListener('change', refresh);
  addEventListener('resize', () => timeline.render());
  addEventListener('pagehide', flushSave);
  // Unlock audio on the first interaction.
  addEventListener('pointerdown', () => engine.wake(), { once: true });
  // Drop focus after a mouse click so Space keeps controlling playback.
  addEventListener('click', (e) => { if (e.detail && !$('#modal').open) e.target.closest('button')?.blur(); });

  addEventListener('keydown', (e) => {
    if ($('#modal').open || e.target.matches('input:not([type=range]), textarea, select')) return;
    const mod = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();
    const run = (fn) => { e.preventDefault(); fn(); };
    if (mod) {
      if (key === 'z') run(e.shiftKey ? redo : undo);
      else if (key === 'y') run(redo);
      else if (key === 'd') run(timeline.duplicateClip);
      else if (key === 'c') timeline.copyClip();
      else if (key === 'v') timeline.pasteClip();
      return;
    }
    if (e.altKey) return;
    if (typingKey(e, true)) return e.preventDefault();
    if (e.key === ' ' && !e.target.matches('button')) run(() => { if (!e.repeat) togglePlay(); });
    else if (e.key === 'Enter' && !e.target.matches('button')) run(stop);
    else if (e.key === 'Delete' || e.key === 'Backspace') run(() => { if (!deleteNote()) timeline.deleteClip(); });
    else if (e.repeat) return;
    else if (key === 'r') run(toggleRecord);
    else if (key === 'l') ACTIONS.loop();
    else if (key === 'm') ACTIONS.metronome();
    else if (key === 's') timeline.splitAtPlayhead();
  });
  addEventListener('keyup', (e) => typingKey(e, false));
}

async function start() {
  bind();
  let saved = null;
  try {
    const last = localStorage.getItem('tapeloft.last');
    if (last) saved = (await storage.get('projects', last))?.data;
  } catch { /* first run or blocked storage */ }
  const phone = timeline.isPhone.matches;
  app.panel = phone ? null : 'effects';
  app.side = !phone && innerWidth >= 1200;
  onChange(render);
  await openProject(saved || demoProject());
  if (!saved) {
    // The demo opens on a track with effects, so the panel has something to show.
    const keys = app.project.tracks[2];
    app.trackId = keys.id;
    app.clipId = keys.clips[0].id;
  }
  app.zoom = clamp(Math.floor(($('#timeline').clientWidth - timeline.headWidth()) / (phone ? 16 : 34)), 14, 40);
  refresh();
  requestAnimationFrame(frame);
  followInvite();
  startNearby();
  startOffline();
  emptyBin().catch((err) => console.warn(err));
  const open = async () => (await import('./keep.js')).backupScreen();
  startBackups((count) => (folder.state === 'asleep'
    ? toast('Automatic backups are paused until you allow the folder again.', [['Backup', open]])
    : toast(`${count} song${count > 1 ? 's are' : ' is'} only in this browser. Make a copy to keep ${count > 1 ? 'them' : 'it'} safe.`, [['Back up', open]]))).catch((err) => console.warn(err));
}

function followInvite() {
  const code = new URLSearchParams(location.search).get('join');
  if (!code) return;
  if (!available()) return toast('This invite needs a copy of Tapeloft that is set up for collaboration.');
  joinDialog(code, () => {
    history.replaceState(null, '', location.pathname);
    timeline.openPanel('collab');
  });
}

start();
