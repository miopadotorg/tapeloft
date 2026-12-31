// The Autotune switch and its settings, on the voice page and in Tune.
import { AUTOTUNE } from './autotune.js';
import { app, buffers, edit, begin, end } from './app.js';
import { keyName } from './model.js';
import { renderMix } from './engine.js';
import { h, slider, toast } from './dom.js';
import { openPanel } from './timeline.js';

const HEAR = 'tapeloft.hear-autotune';
let hear = false;
try { hear = localStorage.getItem(HEAR) === '1'; } catch { /* storage blocked */ }

// How to tune the microphone in the headphones while recording on this track, or null.
export const liveTuning = (t) => (hear && t.autotune?.on ? { key: { ...app.project.key }, amount: t.autotune.amount, speed: t.autotune.speed } : null);

// A major key and its relative minor have the same notes, so for tuning they are one answer.
export function noteSets(keys) {
  const sets = new Map();
  for (const k of keys) {
    const home = k.scale === 'minor' ? (k.root + 3) % 12 : k.root;
    const set = sets.get(home);
    if (set) set.sure += k.sure;
    else sets.set(home, { ...k });
  }
  return [...sets.values()].sort((a, b) => b.sure - a.sure);
}

let listening = false;
// Works out the key from everything but the drums, or from the voice when there is nothing else.
async function findKey(button) {
  if (listening) return;
  const song = structuredClone(app.project);
  song.tracks = song.tracks.filter((t) => t.type !== 'drum' && t.type !== 'sampler' && !t.mute && t.clips.some((c) => (c.type === 'audio' ? buffers.has(c.audioId) : c.notes.length)));
  if (!song.tracks.length) return toast('There is nothing to listen to yet. Add some music, or sing first.');
  for (const t of song.tracks) { t.autotune = undefined; t.solo = false; }
  song.master = { ...song.master, preset: 'off', vol: 1 };
  listening = true;
  button.disabled = true;
  button.textContent = 'Listening…';
  const id = app.project.id;
  try {
    const { findKeys, stopListening } = await import('./listen.js');
    const keys = noteSets(await findKeys([await renderMix(song, buffers)]));
    stopListening();
    if (app.project.id !== id) return;
    const choose = (k) => edit(() => { app.project.key = { root: k.root, scale: k.scale }; }, { audio: true });
    if (keys[0].sure > 0.5) {
      choose(keys[0]);
      toast(`Set the key to ${keyName(keys[0])}. If the tuning goes to wrong notes, choose another key.`);
    } else toast('Not sure. It is most likely one of these. Which sounds right?', keys.slice(0, 2).map((k) => [keyName(k), () => choose(k)]));
  } catch (err) {
    console.warn(err);
    toast('Could not work out the key. Choose it yourself.');
  } finally {
    listening = false;
    button.disabled = false;
    button.textContent = 'Find it for me';
  }
}

// full: with the fine settings, for Tune.
export function autotuneCard(t, { full = false } = {}) {
  const now = t.autotune?.on ? t.autotune : null;
  const chosen = !now ? 'off' : Object.keys(AUTOTUNE).find((id) => AUTOTUNE[id].amount === now.amount && AUTOTUNE[id].speed === now.speed);
  const set = (change) => edit(() => { t.autotune = { ...(t.autotune || { amount: 1, speed: 0.025 }), ...change }; }, { audio: true });
  const chip = (id, label, run) => h('button', { class: `chip${chosen === id ? ' on' : ''}`, 'aria-pressed': String(chosen === id), 'data-autotune': id, onclick: run }, label);
  const noKey = app.project.key.root < 0;
  const fine = (label, prop, most, step, format) => slider(label, {
    id: `autotune-${prop}`, min: 0, max: most, step, value: now[prop], format, onstart: begin,
    oninput: (v) => { t.autotune = { ...t.autotune, [prop]: v }; }, onend: () => end({ audio: true })
  });
  return h('section', { class: 'card autotune' },
    h('h3', {}, 'Autotune', h('span', { class: 'tuning' })),
    h('div', { class: 'chips' }, chip('off', 'Off', () => set({ on: false })),
      ...Object.entries(AUTOTUNE).map(([id, { name, amount, speed }]) => chip(id, name, () => set({ on: true, amount, speed })))),
    h('p', { class: 'meta' }, now ? `${AUTOTUNE[chosen]?.text || 'Your own setting'}. Your recording stays as it is, so you can change this at any time.` : 'Puts your singing in tune, before or after you record. Works on one voice at a time.'),
    now && h('div', { class: 'chips' },
      h('button', { class: 'chip', id: 'autotune-key', onclick: async () => (await import('./screens.js')).keyDialog() }, noKey ? 'Choose the key' : `Key: ${keyName(app.project.key)}`),
      h('button', { class: 'chip', id: 'autotune-find', disabled: listening, onclick: (e) => findKey(e.currentTarget) }, listening ? 'Listening…' : 'Find it for me'),
      !full && h('button', { class: 'chip', id: 'autotune-more', onclick: () => openPanel('tune') }, 'More')),
    now && noKey && h('p', { class: 'meta' }, 'The song has no key yet, so each note goes to the nearest of all twelve. It sounds much better with the right key.'),
    now && full && fine('Strength', 'amount', 1, 0.05, (v) => `${Math.round(v * 100)}%`),
    now && full && fine('Slide time', 'speed', 0.3, 0.005, (v) => (v ? `${Math.round(v * 1000)} ms` : 'None')),
    now && h('label', { class: 'check' }, h('input', {
      type: 'checkbox', id: 'autotune-hear', checked: hear,
      onchange: (e) => { hear = e.target.checked; try { localStorage.setItem(HEAR, hear ? '1' : '0'); } catch { /* storage blocked */ } }
    }), 'Hear it while I sing (headphones only)'));
}
