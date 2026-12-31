// Looper: trigger loops live, one per instrument column, locked to the bar.
import { BAR, clearBlank, isEmptyTrack, newNoteClip, newTrack } from './model.js';
import { app, engine, edit } from './app.js';
import { PRESETS, voice, drum } from './sound.js';
import { LOOPS } from './loops.js';
import { h, toast } from './dom.js';
import { icon } from './icons.js';
import { transposed } from './library.js';

const COLUMNS = [
  ['Drums', '#ff6a13', (l) => l.instrument === 'Drums'],
  ['Bass', '#1493ff', (l) => l.instrument === 'Bass'],
  ['Keys', '#8f1bff', (l) => l.instrument === 'Keys' || l.instrument === 'Strings'],
  ['Melody', '#14d39a', (l) => l.instrument === 'Synth' || l.instrument === 'Guitar' || l.instrument === 'Percussion']
];
const active = new Map();
let timer = null;
let origin = 0;
let nextBar = 0;
let outputs = [];

const barSeconds = () => (BAR * 60) / app.project.bpm;

function tick() {
  const ctx = engine.ctx;
  const bar = barSeconds();
  while (origin + nextBar * bar < ctx.currentTime + (document.hidden ? 1.5 : 0.15)) {
    const at = origin + nextBar * bar;
    for (const [column, loop] of active) {
      // Loops are written in bars of four beats; the song's bar may be shorter or longer.
      const length = loop.bars * 4;
      const from = (nextBar * BAR) % length;
      for (const n of loop.notes) {
        for (let beat = (n.s - from + length) % length; beat < BAR; beat += length) {
          const t = at + (beat * 60) / app.project.bpm;
          if (loop.type === 'drum') drum(ctx, outputs[column], loop.sound, n.p, t, n.v);
          else voice(ctx, outputs[column], loop.sound, n.p, t, n.v).release(t + (n.d * 60) / app.project.bpm);
        }
      }
    }
    nextBar++;
  }
}

export function stopLooper() {
  clearInterval(timer);
  timer = null;
  active.clear();
  outputs.forEach((o) => o.disconnect());
  outputs = [];
  document.querySelectorAll('.looppad.on').forEach((el) => el.classList.remove('on'));
}

function toggle(column, loop, el) {
  const was = active.get(column)?.id === loop.id;
  el.parentElement.parentElement.querySelectorAll(`[data-column="${column}"]`).forEach((b) => b.classList.remove('on'));
  if (was) {
    active.delete(column);
    outputs[column]?.disconnect();
    if (!active.size) stopLooper();
    return;
  }
  const graph = engine.wake();
  engine.quiet();
  outputs[column]?.disconnect();
  outputs[column] = engine.ctx.createGain();
  outputs[column].connect(graph.sum);
  active.set(column, transposed(loop));
  el.classList.add('on');
  if (!timer) {
    origin = engine.ctx.currentTime + 0.06;
    nextBar = 0;
    timer = setInterval(tick, 25);
    tick();
  }
}

function addToSong() {
  if (!active.size) return toast('Start some loops first.');
  const p = app.project;
  const start = Math.floor(engine.position / BAR) * BAR;
  const bars = Math.max(...[...active.values()].map((l) => l.bars));
  edit(() => {
    for (const loop of active.values()) {
      let t = p.tracks.find((x) => x.type === loop.type && x.sound === loop.sound);
      // An empty drum track takes the kit you heard, rather than standing beside a second one.
      if (!t && loop.type === 'drum') {
        t = p.tracks.find((x) => x.type === 'drum' && isEmptyTrack(x));
        if (t) t.sound = loop.sound;
      }
      if (!t) {
        t = newTrack(loop.type, p, { sound: loop.sound, name: loop.type === 'drum' ? 'Drums' : PRESETS[loop.sound].name });
        p.tracks.push(t);
      }
      clearBlank(t, start, bars * 4);
      t.clips.push(newNoteClip(start, 1, structuredClone(loop.notes), { name: loop.name, pattern: loop.bars * 4, length: bars * 4 }));
      app.trackId = t.id;
    }
    app.clipId = null;
  }, { audio: true });
  toast(`Added ${active.size} loop${active.size > 1 ? 's' : ''} to the song at bar ${start / BAR + 1}.`);
}

export function looperView() {
  const columns = COLUMNS.map(([name, color, match], column) => h('div', { class: 'loopcol', style: `--c:${color}` },
    h('strong', {}, name),
    ...LOOPS.filter(match).map((loop) => h('button', {
      class: `looppad${active.get(column)?.id === loop.id ? ' on' : ''}`, 'data-column': column, 'data-looper': loop.id,
      onclick: (e) => toggle(column, loop, e.currentTarget)
    }, h('span', {}, loop.name)))));
  return h('div', { class: 'looper' },
    h('p', { class: 'meta' }, `Tap a pad to loop it at ${app.project.bpm} bpm. Changes land on the next bar.`),
    h('div', { class: 'loopgrid' }, ...columns),
    h('div', { class: 'toolbar' },
      h('button', { class: 'pill', id: 'looper-stop', onclick: stopLooper }, icon('stop', 14), 'Stop all'),
      h('button', { class: 'pill white', id: 'looper-add', onclick: addToSong }, 'Add to song')));
}
