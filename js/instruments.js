// Playing: on-screen keys and pads, computer keyboard, MIDI, and the Source panel.
import { app, engine, buffers, edit, track, refresh, storeAudio, flushSave } from './app.js';
import { PRESETS, KITS, DRUM_LANES } from './sound.js';
import { loadRecorded, offered } from './sampled.js';
import { uid, isVoice } from './model.js';
import { levelVoice } from './hear.js';
import { h, toast, menu } from './dom.js';
import { icon } from './icons.js';
import { openMic } from './recorder.js';
import { drawWave, isPhone, isShort } from './timeline.js';
import { writePart } from './library.js';

const held = new Map();
export const recording = { notes: null, open: new Map() };
let octave = 4;
let selectedPad = 0;
let sampling = null;
const KEYMAP = 'awsedftgyhujkolp;';

export function playOn(key, pitch, vel = 0.85) {
  const t = track();
  if (!t || t.type === 'audio' || held.has(key)) return;
  held.set(key, engine.noteOn(t, pitch, vel));
  document.querySelectorAll(`[data-pitch="${pitch}"]`).forEach((el) => el.classList.add('down'));
  if (recording.notes && engine.playing && engine.ctx.currentTime >= engine.startTime - 0.15) {
    recording.open.set(key, { p: pitch, s: Math.max(engine.startBeat, engine.now()), v: vel });
  }
}

export function playOff(key, pitch) {
  if (!held.has(key)) return;
  engine.noteOff(held.get(key));
  held.delete(key);
  document.querySelectorAll(`[data-pitch="${pitch}"]`).forEach((el) => el.classList.remove('down'));
  closeNote(key);
}

export function closeNote(key) {
  const n = recording.open.get(key);
  if (!n) return;
  recording.open.delete(key);
  recording.notes?.push({ ...n, d: Math.max(0.125, engine.now() - n.s) });
}

const laneCount = (t) => (t?.type === 'drum' ? DRUM_LANES.length : t?.type === 'sampler' ? 16 : 0);

// Returns true when the key was used to play.
export function typingKey(e, down) {
  if (app.panel !== 'source') return false;
  const key = `kb-${e.code}`;
  if (!down) {
    const pitch = held.get(`${key}-pitch`);
    if (pitch == null) return false;
    playOff(key, pitch);
    held.delete(`${key}-pitch`);
    return true;
  }
  const t = track();
  if (!t || t.type === 'audio') return false;
  if (e.key === 'z' || e.key === 'x') {
    octave = Math.min(6, Math.max(1, octave + (e.key === 'x' ? 1 : -1)));
    refresh();
    return true;
  }
  const i = KEYMAP.indexOf(e.key.toLowerCase());
  const lanes = laneCount(t);
  if (i < 0 || (lanes && i >= lanes)) return false;
  const pitch = lanes ? i : (octave + 1) * 12 + i;
  if (!e.repeat) { playOn(key, pitch); held.set(`${key}-pitch`, pitch); }
  return true;
}

// A button that sounds while held. Each finger is tracked on its own.
function playable(pitch, props, ...kids) {
  return h('button', {
    ...props, 'data-pitch': pitch,
    onpointerdown: (e) => {
      e.preventDefault();
      const id = e.pointerId;
      const key = `ui-${id}`;
      playOn(key, pitch);
      props.onpick?.();
      const up = (ev) => {
        if (ev.pointerId !== id) return;
        playOff(key, pitch);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
      };
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
    },
    onpick: null
  }, ...kids);
}

function piano(base, count, hints) {
  let whites = 0;
  const keys = [];
  for (let i = 0; i < count; i++) {
    const black = [1, 3, 6, 8, 10].includes(i % 12);
    const label = i % 12 === 0 ? `C${(base + i) / 12 - 1}` : '';
    const key = playable(base + i, { class: black ? 'key black' : 'key white', 'aria-label': `Note ${base + i}` },
      h('span', {}, label), hints && KEYMAP[i] && h('kbd', {}, KEYMAP[i].toUpperCase()));
    if (black) key.style.setProperty('--at', whites);
    else whites++;
    keys.push(key);
  }
  return h('div', { class: 'piano', style: `--whites:${whites}` }, ...keys);
}

async function connectMidi() {
  if (!navigator.requestMIDIAccess) return toast('This browser has no MIDI support. Chrome and Edge do.');
  try {
    const access = await navigator.requestMIDIAccess();
    const bind = () => access.inputs.forEach((input) => {
      input.onmidimessage = ({ data: [status, note, vel] }) => {
        const lanes = laneCount(track());
        const pitch = lanes ? note % lanes : note;
        if ((status & 0xf0) === 0x90 && vel > 0) playOn(`midi-${note}`, pitch, vel / 127);
        else if ((status & 0xf0) === 0x80 || (status & 0xf0) === 0x90) playOff(`midi-${note}`, pitch);
      };
    });
    bind();
    access.onstatechange = bind;
    toast(access.inputs.size ? `MIDI connected: ${access.inputs.size} input(s).` : 'No MIDI devices found. Plug one in.');
  } catch {
    toast('MIDI access is not allowed here.');
  }
}

export function midiPanel() {
  return h('div', { class: 'pane center' },
    h('button', { class: 'pill', onclick: connectMidi }, icon('midi', 18), 'Connect a MIDI keyboard'),
    h('p', { class: 'meta' }, 'A connected keyboard plays the selected instrument track. Press record to capture what you play.'),
    h('p', { class: 'meta' }, 'Computer keyboard, with the Source tab open: A to ; play notes or pads, Z and X change octave.'));
}

const chips = (t, sounds) => h('div', { class: 'chips', role: 'group', 'aria-label': 'Sound' },
  ...Object.entries(sounds).map(([id, s]) => h('button', {
    class: `chip${t.sound === id ? ' on' : ''}`, 'aria-pressed': String(t.sound === id),
    onclick: () => {
      edit(() => { t.sound = id; });
      const v = engine.noteOn(track(), t.type === 'drum' ? 0 : 60);
      setTimeout(() => engine.noteOff(v), 300);
    }
  }, s.name)));

// There are too many instrument sounds for chips, so they are a list grouped by family.
function soundPicker(t) {
  const groups = [...new Set(Object.values(PRESETS).map((s) => s.group))].sort((a, b) => b.startsWith('Recorded') - a.startsWith('Recorded'));
  return h('label', { class: 'field sound-field' }, 'Sound', h('select', {
    id: 'sound-pick', value: t.sound,
    onchange: async (e) => {
      const id = e.target.value;
      edit(() => { t.sound = id; });
      await loadRecorded(id).catch(() => {});
      const v = engine.noteOn(track(), 60);
      setTimeout(() => engine.noteOff(v), 500);
    }
  }, ...groups.map((group) => h('optgroup', { label: group },
    ...Object.entries(PRESETS).filter(([id, s]) => s.group === group && (offered(s) || id === t.sound)).map(([id, s]) => h('option', { value: id }, s.name))))
    .filter((list) => list.children.length)));
}

async function finishSampling() {
  if (!sampling) return;
  const { mic, from, pad, trackId } = sampling;
  sampling = null;
  const buffer = mic.finish(from);
  engine.afterMic();
  const t = app.project.tracks.find((x) => x.id === trackId);
  if (!buffer || !t) {
    toast('Nothing was recorded.');
    return refresh();
  }
  if (!levelVoice(buffer)) toast('That recording is silent. Check that the microphone is not muted.');
  const audioId = uid();
  await storeAudio(audioId, buffer);
  selectedPad = pad;
  edit(() => { t.pads[pad] = { audioId, name: 'Recording' }; }, { audio: true });
}

export function watchSampling() {
  if (sampling && (app.panel !== 'source' || app.trackId !== sampling.trackId)) queueMicrotask(finishSampling);
}

// Pad 1 sits bottom left, pad 16 top right.
const PAD_COLORS = ['#1493ff', '#1493ff', '#1493ff', '#1493ff', '#ff9d14', '#ff9d14', '#14d39a', '#14d39a', '#ff9d14', '#14d39a', '#14d39a', '#8f1bff', '#8f1bff', '#8f1bff', '#8f1bff', '#8f1bff'];

function samplerPads(t) {
  const name = h('strong', {});
  const file = h('input', { type: 'file', accept: 'audio/*', hidden: true });
  const show = () => { name.textContent = `Pad ${selectedPad + 1}: ${t.pads[selectedPad].name}`; };
  const assign = async (buffer, label) => {
    const audioId = uid();
    await storeAudio(audioId, buffer);
    edit(() => { t.pads[selectedPad] = { audioId, name: label }; }, { audio: true });
  };
  file.addEventListener('change', async () => {
    const [f] = file.files;
    if (!f) return;
    try {
      const buffer = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await f.arrayBuffer());
      await assign(buffer, f.name.replace(/\.[^.]+$/, '').slice(0, 24));
    } catch (err) {
      console.warn(err);
      toast(`Could not read ${f.name}. Use WAV, MP3, OGG or M4A audio.`);
    }
  });
  const sampleButton = h('button', {
    class: 'pill', id: 'pad-record', onclick: async () => {
      if (sampling) return finishSampling();
      try {
        engine.wake();
        await flushSave();
        const mic = await openMic(engine.ctx);
        sampling = { mic, from: engine.ctx.currentTime, pad: selectedPad, trackId: t.id };
        sampleButton.textContent = 'Stop recording';
        sampleButton.classList.add('rec');
      } catch (err) {
        toast(err.name === 'NotAllowedError' ? 'Microphone access was not given.' : err.message);
      }
    }
  }, sampling ? 'Stop recording' : 'Record onto pad');
  if (sampling) sampleButton.classList.add('rec');
  const grid = h('div', { class: 'pads sampler' });
  for (let row = 3; row >= 0; row--) {
    for (let col = 0; col < 4; col++) {
      const i = row * 4 + col;
      const canvas = h('canvas', { width: 160, height: 60 });
      const buf = buffers.get(t.pads[i].audioId);
      if (buf) {
        const g = canvas.getContext('2d');
        g.fillStyle = 'rgb(255 255 255 / .55)';
        drawWave(g, buf, { width: 160, height: 60 });
      }
      grid.append(playable(i, {
        class: 'pad', style: `--c:${PAD_COLORS[i]}`, 'aria-label': `Pad ${i + 1} ${t.pads[i].name}`,
        onpick: () => { selectedPad = i; show(); }
      }, canvas, h('span', {}, String(i + 1))));
    }
  }
  show();
  return h('div', { class: 'pane instrument' }, grid,
    h('div', { class: 'toolbar pad-tools' }, name,
      h('button', { class: 'pill', onclick: () => file.click() }, 'Load sample'),
      sampleButton,
      h('button', { class: 'pill', onclick: () => edit(() => { t.pads[selectedPad] = { audioId: `kit-${selectedPad}`, name: 'Built-in' }; }, { audio: true }) }, 'Built-in'),
      file));
}

// A button that reads Record, then Stop while recording.
const recordButton = () => h('button', { class: 'pill rec-go', 'data-act': 'record', 'aria-pressed': String(!!app.recording) },
  h('span', { class: 'go' }, 'Record'), h('span', { class: 'halt' }, 'Stop'));

// What to do on an instrument, in one line.
function coach(t) {
  const drum = t.type === 'drum';
  return h('div', { class: 'coach' },
    h('p', {},
      h('span', { class: 'go' }, `Tap the ${drum ? 'pads' : 'keys'} to try the sound. To keep it: Record, play, Stop.`),
      h('span', { class: 'halt' }, `Recording. Tap the ${drum ? 'pads' : 'keys'} now, then Stop.`)),
    recordButton(),
    h('button', {
      class: 'pill', id: 'write-part', onclick: (e) => (drum ? writePart(t, 'Drums') : menu(e.currentTarget,
        [['Chords', 'Chords'], ['Bass', 'Bass line'], ['Melody', 'Melody']].map(([id, label]) => ({ id, label, run: () => writePart(t, id) }))))
    }, 'Write one for me'));
}

export function sourcePanel(t) {
  if (t.type === 'audio') {
    return h('div', { class: 'pane center' },
      h('button', { class: 'mic-button', 'data-act': 'record', 'aria-label': 'Record', 'aria-pressed': String(!!app.recording) }, icon('mic', 34)),
      h('p', { class: 'voice-says' },
        h('span', { class: 'go' }, 'Press the red mic, then sing or speak.'),
        h('span', { class: 'halt' }, 'Recording. Press the mic again to stop.')),
      h('div', { class: 'mic-level', id: 'mic-level', 'aria-hidden': 'true' }, h('i')),
      isVoice(t) && t.clips.length ? h('div', { class: 'after-take' },
        h('button', { class: 'pill white', 'data-act': 'hear' }, icon('play', 14), 'Hear it'),
        h('button', { class: 'pill', 'data-act': 'again' }, icon('undo', 14), 'Record again')) : null,
      h('p', { class: 'meta' }, 'Allow the microphone if asked. Wear headphones so the music stays out of your recording.'),
      h('button', { class: 'pill', 'data-act': 'import' }, icon('file', 18), 'Import a file'));
  }
  if (t.type === 'sampler') return samplerPads(t);
  if (t.type === 'drum') {
    return h('div', { class: 'pane instrument' }, coach(t), chips(t, KITS),
      h('div', { class: 'pads drums' }, ...DRUM_LANES.map((label, i) => playable(i, { class: 'pad', style: `--c:${t.color}` },
        h('span', {}, label), h('kbd', {}, KEYMAP[i].toUpperCase())))));
  }
  const shift = (by) => () => { octave = Math.min(6, Math.max(1, octave + by)); refresh(); };
  const base = (octave + 1) * 12;
  return h('div', { class: 'pane instrument' }, coach(t), soundPicker(t),
    h('div', { class: 'octave' },
      h('button', { class: 'cbtn', 'aria-label': 'Octave down', onclick: shift(-1) }, icon('left', 18)),
      h('span', {}, `Octave ${octave}`),
      h('button', { class: 'cbtn', 'aria-label': 'Octave up', onclick: shift(1) }, icon('right', 18))),
    ...(isPhone.matches && !isShort.matches ? [piano(base + 12, 13, false), piano(base, 13, false)] : [piano(base, 25, !isPhone.matches)]));
}
