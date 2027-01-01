// The panel under the timeline (a sheet on phones): Source, Tune, Effects, Editor, Lyrics, Mixer and MIDI.
import { keyName, uid, newTrack, newNoteClip, BAR } from './model.js';
import { app, engine, buffers, begin, end, edit, track, clip, refresh, storeAudio, scheduleSave } from './app.js';
import { collabPanel } from './collab-panel.js';
import { PRESETS, KITS } from './sound.js';
import { EFFECTS, FX_GROUPS, FX_PRESETS, newEffect, presetRack } from './effects.js';
import { describe, IDEAS } from './presetmaker.js';
import * as aiPreset from './ai/preset.js';
import { autoMix } from './automix.js';
import { AUTOPITCH, VOICES, HARMONIES, makeHarmony } from './voice.js';
import { audioToNotes, channelsOf, toBuffer } from './dsp.js';
import { $, h, knob, slider, menu, modal, toast } from './dom.js';
import { icon, TYPE_ICON } from './icons.js';
import { isPhone, openPanel, trackMenu } from './timeline.js';
import { clipPanel } from './editors.js';
import { sourcePanel, midiPanel, watchSampling } from './instruments.js';
import { cleanNoise } from './pitch.js';
import { autotuneCard } from './autotune-card.js';
import { audioToChords } from './ai/chords.js';

const percent = (v) => `${Math.round(v * 100)}%`;
const panText = (v) => (Math.abs(v) < 0.02 ? 'C' : `${v < 0 ? 'L' : 'R'} ${Math.round(Math.abs(v) * 100)}`);
const empty = (text, ...more) => h('div', { class: 'pane center' }, h('p', { class: 'meta' }, text), ...more);

// ---- Effects ----
const userPresets = () => {
  try { return JSON.parse(localStorage.getItem('tapeloft.presets')) || {}; } catch { return {}; }
};

function applyPreset(t, name) {
  const mine = userPresets()[name];
  edit(() => {
    t.rack = !name ? [] : mine ? mine.map((f) => ({ ...structuredClone(f), id: uid() })) : presetRack(name);
    t.preset = name || null;
  });
}

function savePreset(t) {
  if (!t.rack.length) return toast('Add an effect first, then save it as a preset.');
  const name = h('input', { id: 'preset-name', class: 'field-input', maxlength: 24, value: `${t.name} sound`, 'aria-label': 'Preset name' });
  name.addEventListener('keydown', (e) => { if (e.key === 'Enter') name.nextElementSibling.click(); });
  const close = modal('Save effects preset', name, h('button', {
    class: 'pill white', onclick: () => {
      const label = name.value.trim();
      if (!label) return;
      try {
        localStorage.setItem('tapeloft.presets', JSON.stringify({ ...userPresets(), [label]: t.rack }));
      } catch { return toast('This browser is blocking storage, so presets cannot be saved.'); }
      close();
      edit(() => { t.preset = label; });
    }
  }, 'Save'));
  return name.select();
}

function moveEffect(t, f, by) {
  const at = t.rack.indexOf(f);
  if (at >= 0 && t.rack[at + by]) t.rack.splice(at + by, 0, ...t.rack.splice(at, 1));
}

// Type what you want to hear and get a rack to start from.
let matcher = 'words'; // or 'ai'
function describeSound(t) {
  const text = h('input', { id: 'describe-text', class: 'field-input', maxlength: 120, placeholder: 'e.g. warm vocal with a little echo', 'aria-label': 'Describe the sound' });
  const status = h('p', { class: 'meta', role: 'status' });
  const note = h('p', { class: 'meta' });
  const explain = () => {
    note.textContent = matcher === 'ai'
      ? `Builds effects for “${t.name}” by meaning, with a small language model on your device. Write a sentence in almost any language. The first use downloads about 135 MB.`
      : `Builds effects for “${t.name}” from the words you type, in English or Indonesian. It matches keywords; it is not an AI model.`;
  };
  let busy = false;
  const make = async () => {
    if (busy || !text.value.trim()) return;
    busy = true;
    let result;
    let fallback = '';
    if (matcher === 'ai') {
      try {
        result = await aiPreset.aiDescribe(text.value, (message) => { status.textContent = message; });
      } catch (err) {
        console.warn(err);
        fallback = `The language model could not be used (${err.message}). `;
      }
    }
    result ||= describe(text.value);
    busy = false;
    if (!result.rack.length) { status.textContent = `${fallback}Nothing matched. Try words like warm, bright, echo, hall, lo-fi, wide, dirty or telephone.`; return; }
    edit(() => { t.rack = result.rack; t.preset = null; });
    status.textContent = `${fallback}Made from: ${result.found.join(', ')}. Undo brings the old effects back.`;
  };
  const choose = aiPreset.available() && h('div', { class: 'chips' }, ...[['words', 'Keywords'], ['ai', 'AI model']].map(([id, label]) => h('button', {
    class: `chip${matcher === id ? ' on' : ''}`, 'aria-pressed': String(matcher === id), 'data-matcher': id,
    onclick: (e) => {
      matcher = id;
      for (const b of choose.children) { b.classList.toggle('on', b === e.currentTarget); b.setAttribute('aria-pressed', String(b === e.currentTarget)); }
      explain();
    }
  }, label)));
  text.addEventListener('keydown', (e) => { if (e.key === 'Enter') make(); });
  explain();
  modal('Describe a sound',
    choose || '',
    note,
    text,
    h('div', { class: 'chips' }, ...IDEAS.map((idea) => h('button', { class: 'chip', onclick: () => { text.value = idea; make(); } }, idea))),
    h('button', { class: 'pill white', id: 'describe-make', onclick: make }, 'Make preset'),
    status);
  text.focus();
}

function presetColumn(t) {
  const names = [...Object.keys(FX_PRESETS), ...Object.keys(userPresets())];
  const step = (by) => () => applyPreset(t, names[(names.indexOf(t.preset) + by + names.length) % names.length] ?? names[0]);
  return h('div', { class: 'preset' },
    h('h3', {}, h('i', {}, 'Fx'), ' Preset'),
    h('div', { class: 'preset-row' },
      h('button', { class: 'bare', 'aria-label': 'Previous preset', onclick: step(-1) }, icon('left', 20)),
      h('b', { class: 'preset-tile', style: `--c:${t.color}` }, (t.preset || (t.rack.length ? 'C' : '–'))[0]),
      h('button', { class: 'bare', 'aria-label': 'Next preset', onclick: step(1) }, icon('right', 20))),
    h('select', {
      id: 'fx-preset', 'aria-label': 'Effects preset', value: t.preset || (t.rack.length ? '*' : ''),
      onchange: (e) => e.target.value !== '*' && applyPreset(t, e.target.value)
    },
      h('option', { value: '' }, 'No effects'),
      t.rack.length && !t.preset ? h('option', { value: '*' }, 'Custom') : null,
      ...Object.entries(FX_GROUPS).map(([group, list]) => h('optgroup', { label: group }, ...Object.keys(list).map((n) => h('option', { value: n }, n)))),
      Object.keys(userPresets()).length ? h('optgroup', { label: 'Yours' }, ...Object.keys(userPresets()).map((n) => h('option', { value: n }, n))) : null),
    h('button', { class: 'pill small', id: 'describe', onclick: () => describeSound(t) }, 'Describe a sound'),
    h('div', { class: 'preset-actions' },
      h('button', { class: 'cbtn', title: 'Save preset', 'aria-label': 'Save preset', onclick: () => savePreset(t) }, icon('save', 16)),
      h('button', {
        class: 'cbtn', title: 'More', 'aria-label': 'Effect rack options', onclick: (e) => menu(e.currentTarget, [
          { label: 'Turn all off', run: () => edit(() => t.rack.forEach((f) => { f.on = false; })) },
          { label: 'Turn all on', run: () => edit(() => t.rack.forEach((f) => { f.on = true; })) },
          { label: 'Remove all', run: () => applyPreset(t, '') }
        ])
      }, icon('dots', 16))));
}

function effectCard(t, f, index) {
  const def = EFFECTS[f.type];
  const set = (key, v) => { f.p[key] = v; t.preset = null; engine.sync(); };
  const controls = def.knobs.map(([key, label, , format]) => {
    const opts = { id: `fx-${f.type}-${key}`, format, onstart: begin, oninput: (v) => set(key, v), onend: () => end({ render: false }), line: key === def.main };
    // Phones get full-width sliders, larger screens get knobs.
    return isPhone.matches ? slider(label, { ...opts, min: 0, max: 1, step: 0.01, value: f.p[key] }) : knob(label, f.p[key], opts);
  });
  return h('article', { class: `effect${f.on ? '' : ' off'}${def.pedal ? ' pedal' : ''}`, 'data-effect': f.type, style: `--c:${def.hue}` },
    h('header', {},
      h('button', {
        class: 'switch', role: 'switch', 'aria-checked': String(f.on), 'aria-label': `${def.name} on`,
        onclick: () => edit(() => { f.on = !f.on; })
      }, h('i')),
      h('button', {
        class: 'effect-name', title: 'Move', onclick: (e) => menu(e.currentTarget, [
          // Positions are read when chosen: a collaborator may have changed the rack while the menu was open.
          index > 0 && { label: 'Move earlier', run: () => edit(() => moveEffect(t, f, -1)) },
          index < t.rack.length - 1 && { label: 'Move later', run: () => edit(() => moveEffect(t, f, 1)) },
          { label: 'Reset knobs', run: () => edit(() => { f.p = newEffect(f.type).p; t.preset = null; }) }
        ])
      }, def.name),
      h('button', { class: 'bare', 'aria-label': `Remove ${def.name}`, onclick: () => edit(() => { const at = t.rack.indexOf(f); if (at >= 0) t.rack.splice(at, 1); t.preset = null; }) }, icon('close', 16))),
    def.select && h('label', { class: 'effect-select' }, h('span', {}, def.select[1]),
      h('select', { value: f.p[def.select[0]], onchange: (e) => edit(() => { f.p[def.select[0]] = e.target.value; t.preset = null; }) },
        ...def.select[2].map((o) => h('option', { value: o }, o)))),
    ...(def.main && !isPhone.matches ? [controls.shift()] : []),
    controls.length ? h('div', { class: `knobs n${controls.length}` }, ...controls) : null);
}

function effectsPanel(t) {
  return h('div', { class: 'fx' },
    presetColumn(t),
    h('div', { class: 'rack' },
      ...t.rack.map((f, i) => effectCard(t, f, i)),
      h('button', {
        class: 'add-effect', id: 'add-effect', onclick: (e) => menu(e.currentTarget, Object.entries(EFFECTS).map(([type, def]) => ({
          label: def.name, id: type, run: () => edit(() => { t.rack.push(newEffect(type)); t.preset = null; })
        })))
      }, icon('plus', 26), h('span', {}, 'Add Effect'))));
}

// ---- Tune: voice tools for recordings ----
let style = 'classic';
let changer = 'deep';
let cleaning = 0.8;
let notesKind = 'chords';
const NOTE_KINDS = {
  chords: { name: 'Chords', text: 'Several notes at once: piano, guitar, a full part' },
  melody: { name: 'One voice', text: 'A single sung or played line, such as humming' }
};
const wanted = new Set(['third-up', 'fifth-up']);
let note = '';

function tunePanel(t) {
  if (t.type !== 'audio') return empty('Tune works on voice and audio recordings. Select an audio track.');
  const c = clip()?.type === 'audio' ? clip() : t.clips.find((x) => x.type === 'audio');
  if (!c) return h('div', { class: 'pane tune' }, autotuneCard(t, { full: true }), h('section', { class: 'card' }, h('p', { class: 'meta' }, 'Record or import a voice on this track for the other tools.'), h('button', { class: 'pill', 'data-act': 'record' }, icon('mic', 16), 'Record')));
  const status = h('p', { class: 'meta', role: 'status' }, note);
  note = '';
  const buf = buffers.get(c.audioId);
  const process = (work) => async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    status.textContent = 'Working on your recording…';
    try {
      const out = await work(buf);
      if (out === true) return;
      if (!out) { status.textContent = 'No clear pitch found in this recording, so nothing changed.'; return; }
      const audioId = uid();
      await storeAudio(audioId, out);
      edit(() => { c.originalAudioId ??= c.audioId; c.audioId = audioId; }, { audio: true });
    } catch (err) {
      console.warn(err);
      status.textContent = 'Could not process this recording.';
    } finally {
      button.disabled = false;
    }
  };
  const amount = (label, id, value, set) => slider(label, { id, min: 0.2, max: 1, step: 0.05, value, format: percent, oninput: set });
  return h('div', { class: 'pane tune' },
    autotuneCard(t, { full: true }),
    h('section', { class: 'card' },
      h('h3', {}, 'AutoPitch styles'),
      h('p', { class: 'meta' }, `Changes this recording: duets, choirs and effects${app.project.key.root < 0 ? '. Set a song key for the best result' : `, in ${keyName(app.project.key)}`}. Works best on a single voice.`),
      picks(AUTOPITCH, style, (id) => { style = id; }),
      h('button', {
        class: 'pill white', id: 'tune-apply', disabled: !buf,
        // Styles start from the untouched take, so trying several does not stack them.
        onclick: process(async (input) => {
          const { buffer, voiced } = await AUTOPITCH[style].run(buffers.get(c.originalAudioId) || input, app.project.key);
          return voiced ? buffer : null;
        })
      }, 'Apply AutoPitch')),
    h('section', { class: 'card' },
      h('h3', {}, 'Pitch editor'),
      h('p', { class: 'meta' }, 'Shows every note of a single voice. Drag each one to the pitch you want.'),
      h('button', {
        class: 'pill white', id: 'pitch-open', disabled: !buf,
        onclick: async () => (await import('./pitch-editor.js')).pitchEditor(c)
      }, 'Edit note by note')),
    h('section', { class: 'card' },
      h('h3', {}, 'Voice changer'),
      picks(VOICES, changer, (id) => { changer = id; }),
      h('button', { class: 'pill white', id: 'voice-apply', disabled: !buf, onclick: process((input) => VOICES[changer].run(buffers.get(c.originalAudioId) || input)) }, 'Change voice')),
    h('section', { class: 'card' },
      h('h3', {}, 'Harmonizer'),
      h('p', { class: 'meta' }, 'Adds sung harmonies as new tracks, in the song key.'),
      h('div', { class: 'chips' }, ...HARMONIES.map((v) => h('button', {
        class: `chip${wanted.has(v.id) ? ' on' : ''}`, 'aria-pressed': String(wanted.has(v.id)),
        onclick: (e) => {
          if (!wanted.delete(v.id)) wanted.add(v.id);
          e.currentTarget.classList.toggle('on', wanted.has(v.id));
          e.currentTarget.setAttribute('aria-pressed', String(wanted.has(v.id)));
        }
      }, v.name))),
      h('button', { class: 'pill white', id: 'harmony-apply', disabled: !buf, onclick: process((input) => addHarmonies(t, c, input, status)) }, 'Create harmony tracks')),
    h('section', { class: 'card' },
      h('h3', {}, 'Audio to MIDI'),
      h('p', { class: 'meta' }, 'Turns a recording into notes on an instrument track. Chords finds several notes at once; One voice suits singing and humming.'),
      picks(NOTE_KINDS, notesKind, (id) => { notesKind = id; }),
      h('button', { class: 'pill white', id: 'midi-apply', disabled: !buf, onclick: process((input) => toNotes(c, input, status)) }, 'Convert to notes')),
    h('section', { class: 'card' },
      h('h3', {}, 'Voice cleaner'),
      h('p', { class: 'meta' }, 'Cuts low rumble and turns down the noise between phrases.'),
      amount('Amount', 'clean-amount', cleaning, (v) => { cleaning = v; }),
      h('button', { class: 'pill white', id: 'clean-apply', disabled: !buf, onclick: process((input) => cleanNoise(input, cleaning)) }, 'Clean recording')),
    h('div', { class: 'tune-foot' },
      h('span', { class: 'meta' }, c.name),
      c.originalAudioId && h('button', {
        class: 'pill', id: 'tune-revert', onclick: () => edit(() => { c.audioId = c.originalAudioId; delete c.originalAudioId; delete c.pitch; }, { audio: true })
      }, 'Restore original'),
      status));
}

const picks = (options, chosen, onPick) => h('div', { class: 'chips' }, ...Object.entries(options).map(([id, o]) => h('button', {
  class: `chip${id === chosen ? ' on' : ''}`, 'aria-pressed': String(id === chosen), title: o.text, 'data-pick': id,
  onclick: (e) => {
    onPick(id);
    for (const other of e.currentTarget.parentElement.children) {
      other.classList.toggle('on', other === e.currentTarget);
      other.setAttribute('aria-pressed', String(other === e.currentTarget));
    }
  }
}, o.name)));

// The part of the recording a clip plays.
function clipSound(c, buffer) {
  const from = Math.round(c.offset * buffer.sampleRate);
  const to = from + Math.round(c.dur * buffer.sampleRate);
  return toBuffer(channelsOf(buffer).map((d) => d.slice(from, to)), buffer.sampleRate);
}

async function addHarmonies(t, c, input, status) {
  const chosen = HARMONIES.filter((v) => wanted.has(v.id));
  if (!chosen.length) { status.textContent = 'Choose at least one harmony.'; return true; }
  const made = [];
  for (const v of chosen) {
    const { buffer, voiced } = await makeHarmony(clipSound(c, input), app.project.key, v.steps);
    if (!voiced) return null;
    const audioId = uid();
    await storeAudio(audioId, buffer);
    made.push({ v, audioId, dur: buffer.duration });
  }
  note = `Added ${made.length} harmony track${made.length > 1 ? 's' : ''}.`;
  edit(() => {
    made.forEach(({ v, audioId, dur }, i) => {
      const track = newTrack('audio', app.project, { name: v.name, vol: 0.6, pan: i % 2 ? 0.35 : -0.35, rack: structuredClone(t.rack).map((f) => ({ ...f, id: uid() })) });
      track.clips.push({ ...structuredClone(c), id: uid(), name: v.name, audioId, offset: 0, dur, originalAudioId: undefined, takes: undefined });
      app.project.tracks.push(track);
    });
  }, { audio: true });
  return true;
}

async function toNotes(c, input, status) {
  const sound = clipSound(c, input);
  const notes = notesKind === 'melody'
    ? await audioToNotes(sound, app.project.bpm)
    : await audioToChords(sound, app.project.bpm, (done) => { status.textContent = `Finding the notes… ${Math.round(done * 100)}%`; });
  if (!notes.length) return null;
  const start = Math.floor(c.start / BAR) * BAR;
  const shifted = notes.map((n) => ({ ...n, s: n.s + c.start - start }));
  const bars = Math.max(1, Math.ceil(Math.max(...shifted.map((n) => n.s + n.d)) / BAR - 0.02));
  edit(() => {
    const t = newTrack('synth', app.project, { name: 'Notes from audio' });
    t.clips.push(newNoteClip(start, bars, shifted.map((n) => ({ ...n, d: Math.min(n.d, bars * BAR - n.s) })), { name: c.name }));
    app.project.tracks.push(t);
    app.trackId = t.id;
    app.clipId = t.clips[0].id;
    app.panel = 'editor';
  }, { audio: true });
  toast(`Made ${notes.length} notes from “${c.name}”. Change the instrument in Source.`);
  return true;
}

// ---- Lyrics and notes ----
function lyricsPanel() {
  return h('div', { class: 'pane lyrics' }, h('textarea', {
    id: 'lyrics', 'aria-label': 'Lyrics and notes', placeholder: 'Write lyrics, chords or notes for this song…', value: app.project.notes,
    oninput: (e) => { app.project.notes = e.target.value; scheduleSave(); }
  }));
}

// ---- Mixer ----
function mixerPanel() {
  const strip = (name, color, key, get, set, extra) => h('div', { class: 'strip', style: `--c:${color}` },
    h('strong', {}, name),
    h('div', { class: 'fader-wrap' },
      h('div', { class: 'meter', 'data-meter': key }, h('i')),
      h('input', {
        type: 'range', class: 'fader', id: `fader-${key}`, min: 0, max: 1, step: 0.01, value: get(), 'aria-label': `${name} volume`,
        oninput: (e) => { begin(); set(Number(e.target.value)); engine.sync(); },
        onchange: () => end({ render: false })
      })),
    extra);
  return h('div', { class: 'mixer' },
    h('div', { class: 'strip tools-strip' }, h('strong', {}, 'AutoMix'),
      h('p', { class: 'meta' }, 'Balances levels and panning.'),
      h('button', {
        class: 'pill small', id: 'automix', onclick: async (e) => {
          const button = e.currentTarget;
          button.disabled = true;
          button.textContent = 'Listening…';
          try {
            const mix = await autoMix(app.project, buffers);
            edit(() => mix.forEach((m) => { const t = app.project.tracks.find((x) => x.id === m.id); if (t) Object.assign(t, { vol: m.vol, pan: m.pan }); }));
            toast('AutoMix set the faders. Undo brings your mix back.');
          } catch (err) {
            toast(err.message);
            button.disabled = false;
            button.textContent = 'Balance';
          }
        }
      }, 'Balance')),
    ...app.project.tracks.map((t) => strip(t.name, t.color, t.id, () => t.vol, (v) => { t.vol = v; }, [
      knob('Pan', (t.pan + 1) / 2, {
        id: `pan-${t.id}`, format: (v) => panText(v * 2 - 1), onstart: begin,
        oninput: (v) => { t.pan = v * 2 - 1; engine.sync(); }, onend: () => end({ render: false })
      }),
      h('div', { class: 'ms-row' }, ...['mute', 'solo'].map((k) => h('button', {
        class: `ms ${k}${t[k] ? ' on' : ''}`, 'aria-pressed': String(t[k]), title: k,
        onclick: () => edit(() => { t[k] = !t[k]; })
      }, k[0].toUpperCase())))
    ])),
    strip('Master', '#ffffff', 'master', () => app.project.master.vol, (v) => { app.project.master.vol = v; },
      h('button', { class: 'pill', 'data-act': 'mastering' }, 'Master')));
}

export function updateMeters() {
  if (!engine.graph) return;
  const data = new Float32Array(512);
  for (const el of document.querySelectorAll('[data-meter]')) {
    const id = el.dataset.meter;
    const node = id === 'master' ? engine.graph.meter : engine.graph.chains.get(id)?.meter;
    if (!node) continue;
    node.getFloatTimeDomainData(data);
    let peak = 0;
    for (const v of data) peak = Math.max(peak, Math.abs(v));
    el.firstChild.style.height = `${Math.min(100, Math.sqrt(peak) * 100)}%`;
  }
}

// ---- Shell ----
const VIEWS = {
  source: sourcePanel,
  tune: tunePanel,
  effects: effectsPanel,
  editor: clipPanel,
  lyrics: lyricsPanel,
  mixer: mixerPanel,
  midi: midiPanel,
  collab: collabPanel
};

const soundLabel = (t) => (t.type === 'drum' ? KITS[t.sound].name : t.type === 'synth' ? PRESETS[t.sound].name : t.type === 'audio' ? 'Voice / audio' : 'Sampler');

// Rebuilding a panel would jump it back to the top, so carry its scroll position over.
let panelKey = '';
const SCROLLS = '.pane, .scroller, .rack, .mixer';

export function renderPanel() {
  watchSampling();
  const root = $('#panel');
  const phone = isPhone.matches;
  root.hidden = !app.panel;
  document.body.classList.toggle('sheet', !!app.panel);
  for (const b of document.querySelectorAll('#tabs [data-panel]')) b.setAttribute('aria-selected', String(b.dataset.panel === app.panel));
  if (!app.panel) return;
  const t = track();
  const key = `${app.panel}:${app.trackId}:${app.clipId}`;
  const scrolled = key === panelKey ? [...root.querySelectorAll(SCROLLS)].map((el) => [el.scrollLeft, el.scrollTop]) : [];
  panelKey = key;
  const needsTrack = !['lyrics', 'mixer', 'midi', 'collab'].includes(app.panel);
  const body = needsTrack && !t ? empty('Add a track to start.') : VIEWS[app.panel](t);
  const close = h('button', { class: 'bare panel-close', 'aria-label': 'Close panel', onclick: () => openPanel(null) }, icon('close', 20));
  const global = { lyrics: 'Lyrics / Notes', mixer: 'Mixer', midi: 'MIDI', collab: 'Collaborate' }[app.panel];
  const head = phone
    ? h('div', { class: 'panel-head' },
      t && !global && h('span', { class: 'panel-icon', style: `--c:${t.color}` }, icon(TYPE_ICON[t.type], 24)),
      h('div', { class: 'panel-title' },
        h('strong', {}, global || t?.name || ''),
        t && !global && h('small', {}, t.rack.length ? [h('i', {}, 'Fx '), t.preset || 'Custom'] : soundLabel(t))),
      t && !global && h('button', { class: 'bare', 'aria-label': 'Track options', onclick: (e) => trackMenu(e.currentTarget, t) }, icon('dots', 22)),
      close)
    : h('div', { class: 'panel-head' }, close, h('strong', {}, global || clip()?.name || t?.name || ''));
  const sheetNav = phone && h('nav', { class: 'sheet-nav' },
    h('button', { class: 'bare', 'data-act': 'sounds', 'aria-label': 'Sound library' }, icon('note', 24)),
    h('div', { class: 'segmented' }, ...[
      ['source', t ? TYPE_ICON[t.type] : 'pads', 'Instrument'],
      ['effects', 'fx', 'Effects'],
      ...(t?.type === 'audio' ? [['tune', 'tune', 'Tune']] : [])
    ].map(([id, ic, label]) => h('button', { 'data-panel': id, 'aria-label': label, 'aria-selected': String(app.panel === id) }, icon(ic, 22)))),
    h('button', { class: 'bare', 'data-panel': 'editor', 'aria-label': 'Editor', 'aria-selected': String(app.panel === 'editor') }, icon('pencil', 24)),
    h('button', { class: 'bare', 'data-panel': 'mixer', 'aria-label': 'Mixer', 'aria-selected': String(app.panel === 'mixer') }, icon('mixer', 24)));
  // A change from a collaborator redraws the panel; keep the caret where the person was typing.
  const typing = root.contains(document.activeElement) && document.activeElement.matches('textarea, input[type=text], input:not([type])') && document.activeElement;
  const caret = typing && [typing.id, typing.selectionStart, typing.selectionEnd];
  root.replaceChildren(head, h('div', { class: 'panel-body' }, body), sheetNav || '');
  const field = caret && caret[0] && document.getElementById(caret[0]);
  if (field) {
    field.focus({ preventScroll: true });
    field.setSelectionRange(caret[1], caret[2]);
  }
  [...root.querySelectorAll(SCROLLS)].forEach((el, i) => { if (scrolled[i]) [el.scrollLeft, el.scrollTop] = scrolled[i]; });
}

// On wide screens a second press on the open tab closes it.
export const showPanel = (panel) => openPanel(!isPhone.matches && app.panel === panel ? null : panel);
