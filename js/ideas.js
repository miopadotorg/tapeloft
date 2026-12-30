// SongStarter and Beats: listen to generated ideas, then open one as a new song.
import { NOTE_NAMES } from './model.js';
import { engine, hooks, openProject, flushSave } from './app.js';
import { renderMix } from './engine.js';
import { GENRES, BEATS, idea, ideaProject } from './generate.js';
import * as ai from './ai/melody.js';
import { screen } from './screens.js';
import { h, $ } from './dom.js';
import { icon } from './icons.js';

const cache = new Map();

// Plays one idea at a time, rendered to audio so it sounds as it will in the studio.
function player() {
  let source = null;
  let current = null;
  let token = 0;
  const stop = () => {
    token++;
    source?.stop();
    source = null;
    current?.replaceChildren(icon('play', 16));
    current = null;
  };
  const toggle = async (button, made) => {
    if (current === button) return stop();
    stop();
    engine.wake();
    engine.quiet();
    const mine = token;
    current = button;
    button.replaceChildren('…');
    const key = made.ai ? made : `${made.genre}-${made.seed}-${made.key.root}`;
    if (!cache.has(key)) cache.set(key, await renderMix(ideaProject(made, 4), new Map()));
    if (mine !== token) return;
    source = engine.ctx.createBufferSource();
    source.buffer = cache.get(key);
    source.loop = true;
    source.loopEnd = (16 * 60) / made.bpm;
    source.connect(engine.ctx.destination);
    source.start();
    button.replaceChildren(icon('stop', 16));
  };
  return { toggle, stop };
}

async function open(made) {
  await hooks.stop();
  await flushSave();
  $('#modal').close();
  await openProject(ideaProject(made));
}

const card = (made, play) => h('div', { class: 'idea', 'data-genre': made.genre },
  h('button', { class: 'round', 'aria-label': `Listen to ${made.name}`, onclick: (e) => play.toggle(e.currentTarget, made) }, icon('play', 16)),
  h('div', {}, h('strong', {}, made.name), h('span', {}, made.detail)),
  h('button', { class: 'pill', onclick: () => open(made) }, 'Open in Studio'));

const chips = (names, chosen, onPick) => h('div', { class: 'chips' }, ...names.map((name) => h('button', {
  class: `chip${name === chosen ? ' on' : ''}`, 'aria-pressed': String(name === chosen), onclick: () => onPick(name)
}, name)));

let writer = null; // 'ai' or 'rules'

export function songStarter() {
  const play = player();
  let genre = 'Pop';
  let root = null;
  let round = Math.floor(Math.random() * 1e6);
  let drawing = 0;
  writer ||= 'rules';
  const body = h('div', { class: 'ideas' });
  const list = h('div', { class: 'idea-list' });
  const status = h('p', { class: 'meta', role: 'status', id: 'idea-status' });

  const fill = async () => {
    const mine = ++drawing;
    const ideas = [0, 1, 2].map((i) => idea(genre, round + i, root));
    status.textContent = '';
    if (writer === 'rules') return list.replaceChildren(...ideas.map((made) => card(made, play)));
    list.replaceChildren();
    try {
      for (const made of ideas) {
        const written = await ai.compose(made, (text) => { if (mine === drawing) status.textContent = text; });
        if (mine !== drawing) return;
        list.append(card(written, play));
      }
      status.textContent = '';
    } catch (err) {
      console.warn(err);
      if (mine !== drawing) return;
      status.textContent = `The AI models could not be used: ${err.message} These ideas come from the rules instead.`;
      list.replaceChildren(...ideas.map((made) => card(made, play)));
    }
  };

  const draw = () => {
    play.stop();
    body.replaceChildren(
      h('p', { class: 'meta' }, writer === 'ai'
        ? 'Trained models write the melody and drum groove over chords and bass for the style. The first use downloads about 20 MB. It opens as a new song of editable notes.'
        : 'Pick a style. SongStarter writes drums, bass, chords and a melody from musical rules, as notes you can edit. It opens as a new song.'),
      ai.available() ? h('div', { class: 'chips' }, ...[['rules', 'Rules'], ['ai', 'AI model']].map(([id, label]) => h('button', {
        class: `chip${writer === id ? ' on' : ''}`, 'aria-pressed': String(writer === id), 'data-writer': id, onclick: () => { writer = id; draw(); }
      }, label))) : '',
      chips(Object.keys(GENRES), genre, (name) => { genre = name; draw(); }),
      h('label', { class: 'field' }, 'Key', h('select', {
        id: 'idea-key', value: root ?? '', onchange: (e) => { root = e.target.value === '' ? null : Number(e.target.value); draw(); }
      }, h('option', { value: '' }, 'Surprise me'), ...NOTE_NAMES.map((n, i) => h('option', { value: i }, n)))),
      status,
      list,
      h('button', { class: 'pill white', id: 'regenerate', onclick: () => { round += 3; draw(); } }, 'New ideas'));
    fill();
  };
  screen('wide', 'SongStarter', () => { drawing++; play.stop(); }, body);
  draw();
}

export function beatsScreen() {
  const play = player();
  let genre = 'All';
  const body = h('div', { class: 'ideas' });
  const draw = () => {
    play.stop();
    body.replaceChildren(
      h('p', { class: 'meta' }, 'Ready-made beats to write or sing over. All are free to use, with no weekly limit.'),
      chips(['All', ...Object.keys(GENRES)], genre, (name) => { genre = name; draw(); }),
      ...BEATS.filter((b) => genre === 'All' || b.genre === genre).map((b) => card(idea(b.genre, b.seed), play)));
  };
  screen('wide', 'Beats', play.stop, body);
  draw();
}
