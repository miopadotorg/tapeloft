// The sound library: instruments, packs, loops and one-shots.
import { offered } from './sampled.js';
import { BAR, NOTE_NAMES, clearBlank, isEmptyTrack, newNoteClip, newTrack, voiceName } from './model.js';
import { app, engine, edit, track, refresh } from './app.js';
import { PRESETS, KITS } from './sound.js';
import { presetRack } from './effects.js';
import { LOOPS, SHOTS } from './loops.js';
import { $, h, toast } from './dom.js';
import { icon } from './icons.js';

const filter = { text: '', instrument: '', genre: '' };
const PACK_COLORS = ['#1fc16b', '#ffb014', '#ff6a13', '#2f95ff', '#b400ff', '#f02d1e', '#22d3e0', '#ff3f8e'];

export const findLoop = (id) => LOOPS.find((l) => l.id === id) || SHOTS.find((l) => l.id === id) || null;

// Pitched loops are written in A minor and move to the song's key.
function shiftFor(loop) {
  const { key } = app.project;
  if (!loop.key || key.root < 0) return 0;
  const minorRoot = key.scale === 'major' ? (key.root + 9) % 12 : key.root;
  return ((minorRoot - loop.key.root + 18) % 12) - 6;
}

export function transposed(loop) {
  const by = shiftFor(loop);
  return by ? { ...loop, notes: loop.notes.map((n) => ({ ...n, p: n.p + by })) } : loop;
}

const keyText = (loop) => (loop.key ? `${NOTE_NAMES[(loop.key.root + shiftFor(loop) + 12) % 12]} min` : '');
const soundName = (type, sound) => (type === 'drum' ? 'Drums' : PRESETS[sound].name);

export function addLoop(loop, { trackId = null, beat = null } = {}) {
  const p = app.project;
  const fits = (t) => t && t.type === loop.type && (loop.type === 'drum' || t.sound === loop.sound);
  const dropped = p.tracks.find((t) => t.id === trackId);
  let t = dropped?.type === loop.type ? dropped : fits(track()) ? track() : p.tracks.find(fits);
  const start = beat ?? (loop.oneShot ? Math.floor(engine.now() + 0.001) : Math.floor(engine.now() / BAR + 0.001) * BAR);
  const beats = loop.oneShot ? 1 : loop.bars * 4;
  const c = newNoteClip(start, 1, structuredClone(transposed(loop).notes), { name: loop.name, length: beats, pattern: beats });
  edit(() => {
    if (!t) {
      t = newTrack(loop.type, p, { sound: loop.sound, name: soundName(loop.type, loop.sound) });
      p.tracks.push(t);
    }
    clearBlank(t, c.start, c.length);
    t.clips.push(c);
    app.trackId = t.id;
    app.clipId = c.id;
  }, { audio: true });
  toast(`Added “${loop.name}” to ${t.name} at bar ${Math.floor(start / BAR) + 1}.`);
}

export function addInstrument(type, sound, name) {
  if (type === 'audio') name ||= voiceName(app.project);
  const t = newTrack(type, app.project, {
    ...(sound ? { sound } : {}), ...(name ? { name } : {}),
    // A voice starts with a little polish. Effects shows it, and can take it off.
    ...(type === 'audio' ? { rack: presetRack('Clean vocal'), preset: 'Clean vocal' } : {})
  });
  edit(() => { app.project.tracks.push(t); app.trackId = t.id; app.clipId = null; app.panel = 'source'; });
  return t;
}

// "I want to sing / play / make a beat": go to an empty track of that kind, or make one.
export function makeSomething(type) {
  const t = [track(), ...app.project.tracks].find((x) => x?.type === type && isEmptyTrack(x));
  if (!t) return addInstrument(type);
  app.trackId = t.id;
  app.clipId = null;
  app.panel = 'source';
  refresh();
  return t;
}

// For people who cannot play it themselves: a part written from musical rules, in the song's key.
export async function writePart(t, part) {
  const { idea } = await import('./generate.js');
  const p = app.project;
  const root = p.key.root < 0 ? 9 : p.key.root; // the ready-made loops are in A minor
  const genre = p.key.root >= 0 && p.key.scale === 'major' ? 'Pop' : 'Hip hop';
  const seed = [...p.id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 100000, 7);
  const bar = Math.floor(engine.now() / BAR + 0.001) * BAR;
  // Pressing again swaps the part just written for another; anything else is left alone.
  const old = t.clips.find((c) => c.written?.part === part && c.start >= bar);
  const variant = old ? old.written.variant + 1 : 0;
  const made = idea(genre, seed + variant, root, BAR).parts.find((x) => x.name === part);
  const beats = made.bars * BAR;
  const length = 4 * BAR;
  const taken = !isEmptyTrack(t) && t.clips.some((c) => c !== old && c.start < bar + length && c.start + c.length > bar);
  const start = old ? old.start : taken ? Math.ceil(Math.max(...t.clips.map((c) => c.start + (c.length || 0))) / BAR) * BAR : bar;
  const c = newNoteClip(start, 1, structuredClone(made.notes), { name: `${part === 'Drums' ? 'Beat' : part} (written)`, length, pattern: beats, written: { part, variant } });
  edit(() => {
    if (old) t.clips.splice(t.clips.indexOf(old), 1);
    clearBlank(t, start, length);
    // A bass line on an otherwise empty track gets a bass to play it.
    if (part === 'Bass' && !t.clips.length) t.sound = made.sound;
    t.clips.push(c);
    app.trackId = t.id;
    app.clipId = c.id;
  }, { audio: true });
  toast(`Wrote ${part === 'Drums' ? 'a beat' : part === 'Bass' ? 'a bass line' : part === 'Chords' ? 'some chords' : 'a melody'}. Press play to hear it, or press the same button for another.`);
}

function row(loop) {
  return h('div', {
    class: 'loop', 'data-loop': loop.id, draggable: 'true',
    ondragstart: (e) => e.dataTransfer.setData('text/loop', loop.id),
    ondblclick: () => addLoop(loop)
  },
    h('button', { class: 'play-one', 'aria-label': `Listen to ${loop.name}`, onclick: () => engine.preview(transposed(loop), app.project.bpm) }, icon('play', 12)),
    h('span', { class: 'loop-name' }, loop.name),
    h('span', { class: 'loop-inst' }, loop.instrument),
    h('span', { class: 'loop-bpm' }, loop.bpm ? String(loop.bpm) : ''),
    h('span', { class: 'loop-key' }, keyText(loop)),
    h('button', { class: 'add-one', 'aria-label': `Add ${loop.name}`, onclick: () => addLoop(loop) }, icon('plus', 16)));
}

function results() {
  const tab = app.sideTab;
  if (tab === 'instruments') {
    const item = (label, sub, ic, fn, id) => h('button', { class: 'inst', 'data-inst': id, onclick: fn }, icon(ic, 20), h('span', {}, label), h('small', {}, sub));
    const add = (type, sound, name) => () => { addInstrument(type, sound, name); if (isPhone.matches) app.side = false; refresh(); };
    return [
      item('Voice / audio', 'Microphone or file', 'mic', add('audio'), 'audio'),
      item('Sampler', '16 pads', 'sampler', add('sampler'), 'sampler'),
      ...Object.entries(KITS).map(([id, k]) => item(k.name, 'Drum machine', 'drum', add('drum', id, 'Drums'), id)),
      // Recorded instruments first, then the synths.
      ...[...new Set(Object.values(PRESETS).map((s) => s.group))].sort((a, b) => b.startsWith('Recorded') - a.startsWith('Recorded')).flatMap((group) => {
        const found = Object.entries(PRESETS).filter(([, s]) => s.group === group && offered(s) && `${s.name} ${group}`.toLowerCase().includes(filter.text.toLowerCase()));
        return found.length ? [h('h4', { class: 'inst-group' }, group), ...found.map(([id, s]) => item(s.name, group, 'piano', add('synth', id, s.name), id))] : [];
      })
    ];
  }
  if (tab === 'packs') {
    const genres = [...new Set(LOOPS.map((l) => l.genre))].sort();
    return genres.map((genre, i) => h('button', {
      class: 'pack', 'data-pack': genre, style: `--c:${PACK_COLORS[i % PACK_COLORS.length]}`,
      onclick: () => { Object.assign(filter, { genre, instrument: '', text: '' }); app.sideTab = 'loops'; refresh(); }
    }, h('b', {}, genre[0]), h('span', {}, `${genre} pack`), h('small', {}, `${LOOPS.filter((l) => l.genre === genre).length} loops`)));
  }
  const text = filter.text.trim().toLowerCase();
  const list = (tab === 'shots' ? SHOTS : LOOPS).filter((l) => (!filter.instrument || l.instrument === filter.instrument)
    && (!filter.genre || tab === 'shots' || l.genre === filter.genre)
    && (!text || `${l.name} ${l.instrument} ${l.genre}`.toLowerCase().includes(text)));
  return list.length ? list.map(row) : [h('p', { class: 'meta pad' }, 'No sounds match. Clear the search or filters.')];
}

const TABS = [['instruments', 'Instruments', 'piano'], ['packs', 'Packs', 'pads'], ['loops', 'Loops', 'loop'], ['shots', 'One Shots', 'wave']];
let shell = null;

function build() {
  const list = h('div', { class: 'lib-list' });
  const fill = () => list.replaceChildren(...results());
  const select = (label, key, values) => h('select', {
    'aria-label': label, id: `filter-${key}`, onchange: (e) => { filter[key] = e.target.value; fill(); }
  }, h('option', { value: '' }, label), ...values.map((v) => h('option', { value: v }, v)));
  const search = h('input', { type: 'search', id: 'search', placeholder: 'Search sounds', 'aria-label': 'Search sounds', oninput: (e) => { filter.text = e.target.value; fill(); } });
  const tabs = h('div', { class: 'lib-tabs', role: 'tablist' },
    ...TABS.map(([id, label, ic]) => h('button', {
      role: 'tab', 'data-side': id, title: label, onclick: () => { app.sideTab = id; refresh(); }
    }, icon(ic, 18), h('span', {}, label))),
    h('button', { class: 'lib-close', 'aria-label': 'Close library', onclick: () => { app.side = false; engine.stopPreview(); refresh(); } }, icon('close', 18)));
  const instrument = select('Instrument', 'instrument', [...new Set([...LOOPS, ...SHOTS].map((l) => l.instrument))].sort());
  const genre = select('Genre', 'genre', [...new Set(LOOPS.map((l) => l.genre))].sort());
  const filters = h('div', { class: 'lib-filters' },
    h('label', { class: 'search' }, icon('search', 16), search),
    h('div', { class: 'lib-selects' }, instrument, genre));
  $('#library').replaceChildren(tabs, filters, list);
  return { fill, tabs, filters, search, instrument, genre };
}

export function renderLibrary() {
  const root = $('#library');
  root.hidden = !app.side;
  if (!app.side) return;
  shell ??= build();
  for (const b of shell.tabs.querySelectorAll('[data-side]')) b.setAttribute('aria-selected', String(b.dataset.side === app.sideTab));
  shell.filters.hidden = app.sideTab === 'packs';
  shell.filters.querySelector('.lib-selects').style.display = app.sideTab === 'instruments' ? 'none' : '';
  shell.search.value = filter.text;
  shell.instrument.value = filter.instrument;
  shell.genre.value = filter.genre;
  shell.fill();
}
