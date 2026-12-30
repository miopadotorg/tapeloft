// The pitch editor: see each sung note, drag it to another pitch, even out its wobble.
import { app, engine, buffers, edit, storeAudio } from './app.js';
import { NOTE_NAMES, inKey, keyName, uid } from './model.js';
import { findNotes, applyNotes, changed, correction } from './pitch-notes.js';
import { screen } from './screens.js';
import { h, drag } from './dom.js';

const ROW = 18;
const GUTTER = 40;
const svg = (tag, attrs = {}, ...kids) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};
const noteName = (midi) => `${NOTE_NAMES[((midi % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`;
const pitchText = (midi) => {
  const near = Math.round(midi);
  const cents = Math.round((midi - near) * 100);
  return `${noteName(near)}${cents ? ` ${cents > 0 ? '+' : ''}${cents} cents` : ''}`;
};

export async function pitchEditor(clip) {
  // Carry on from the last visit, unless the audio has been changed by something else since.
  const saved = clip.pitch && clip.pitch.to === clip.audioId && buffers.has(clip.pitch.from) ? clip.pitch : null;
  const baseId = saved ? saved.from : clip.audioId;
  const base = buffers.get(baseId);
  if (!base) return;
  const key = app.project.key;
  const status = h('p', { class: 'meta', role: 'status' }, 'Listening for notes…');
  const body = h('div', { class: 'pitch-edit' }, status);
  let source = null;
  let frame = 0;
  let closed = false;
  const stop = () => {
    cancelAnimationFrame(frame);
    try { source?.stop(); } catch { /* already stopped */ }
    source = null;
    body.querySelector('.playhead')?.setAttribute('visibility', 'hidden');
    for (const b of body.querySelectorAll('[data-play]')) b.textContent = b.dataset.label;
  };
  const close = screen('full roomy', 'Pitch editor', () => { closed = true; stop(); }, body);

  const { frames, notes: found } = await findNotes(base, (done) => { status.textContent = `Listening for notes… ${Math.round(done * 100)}%`; });
  if (closed) return;
  const notes = saved ? structuredClone(saved.notes) : found;
  const from = clip.offset;
  const length = Math.min(clip.dur, base.duration - from);
  const shown = notes.filter((n) => n.end > from && n.start < from + length);
  if (!shown.length) {
    status.textContent = 'No single sung or played line was found in this clip. The editor works on one voice at a time, not chords or drums.';
    return;
  }

  const low = Math.floor(Math.min(...shown.map((n) => n.median + Math.min(0, n.shift)))) - 4;
  const high = Math.ceil(Math.max(...shown.map((n) => n.median + Math.max(0, n.shift)))) + 4;
  const scroller = h('div', { class: 'pitch-scroll' });
  const perSecond = Math.max(110, Math.min(400, (Math.min(1060, innerWidth) - 80) / length));
  const width = GUTTER + length * perSecond;
  const height = (high - low + 1) * ROW;
  const x = (t) => GUTTER + (t - from) * perSecond;
  const y = (midi) => (high - midi + 0.5) * ROW;
  let chosen = shown[0];
  let cached = null;

  const lanes = svg('g');
  for (let m = low; m <= high; m++) {
    lanes.append(svg('rect', { x: 0, y: y(m) - ROW / 2, width, height: ROW - 1, class: inKey(key, m) && key.root >= 0 ? 'pe-row in-key' : [1, 3, 6, 8, 10].includes(m % 12) ? 'pe-row black' : 'pe-row' }));
  }
  const labels = svg('g', { class: 'labels' });
  for (let m = low; m <= high; m++) labels.append(svg('text', { x: 6, y: y(m) + 4 }, noteName(m)));

  const line = (note, moved) => {
    const points = [];
    for (let i = Math.round(note.start * 100); i < Math.round(note.end * 100); i++) {
      if (!frames[i] || Math.abs(frames[i] - note.median) > 2.5) continue;
      points.push(`${x(i / 100).toFixed(1)},${y(frames[i] + (moved ? correction(note, frames[i]) : 0)).toFixed(1)}`);
    }
    return points.join(' ');
  };

  const items = shown.map((note, i) => {
    const block = svg('rect', { class: 'note', rx: 5, height: ROW - 2, x: x(note.start), width: Math.max(4, x(note.end) - x(note.start) - 1) });
    const before = svg('polyline', { class: 'sung', points: line(note, false) });
    const after = svg('polyline', { class: 'fixed' });
    const group = svg('g', { class: 'item', tabindex: 0, role: 'button', 'data-note': i }, block, before, after);
    group.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      group.focus();
      select(note);
      const start = Math.round(note.median + note.shift);
      const was = note.shift;
      let moved = false;
      drag(e, (dx, dy) => {
        const steps = Math.round(-dy / ROW);
        if (!steps && !moved) return;
        moved = true;
        setShift(note, steps ? start + steps - note.median : was);
      }, () => audition(note));
    });
    group.addEventListener('focus', () => select(note));
    return { note, group, block, after };
  });

  const playhead = svg('line', { class: 'playhead', y1: 0, y2: height, visibility: 'hidden' });
  scroller.append(svg('svg', { width, height, 'aria-label': 'Sung notes' }, lanes, ...items.map((i) => i.group), playhead, labels));

  const info = h('p', { class: 'meta', id: 'pitch-info' });
  const count = h('p', { class: 'meta', id: 'pitch-count' });
  const flat = h('input', { type: 'range', id: 'pitch-flat', min: 0, max: 1, step: 0.05, 'aria-label': 'Even out wobble', oninput: (e) => { chosen.flat = Number(e.target.value); changedNote(); }, onchange: () => audition(chosen) });

  function paint() {
    for (const { note, group, block, after } of items) {
      block.setAttribute('y', y(note.median + note.shift) - ROW / 2 + 1);
      after.setAttribute('points', note.shift || note.flat ? line(note, true) : '');
      group.classList.toggle('on', note === chosen);
      group.classList.toggle('changed', !!(note.shift || note.flat));
      group.setAttribute('aria-label', `Note at ${note.start.toFixed(1)} seconds, ${pitchText(note.median + note.shift)}`);
    }
    info.textContent = `Selected: ${pitchText(chosen.median + chosen.shift)} (sung ${pitchText(chosen.median)})`;
    const n = changed(notes).length;
    count.textContent = `${shown.length} notes, ${n} changed`;
    flat.value = chosen.flat;
  }
  function changedNote() { cached = null; paint(); }
  function select(note) { if (note !== chosen) { chosen = note; paint(); } }
  function setShift(note, shift) {
    const next = Math.max(-12, Math.min(12, Math.round(shift * 1000) / 1000));
    if (next === note.shift) return;
    note.shift = next;
    changedNote();
  }
  const toKey = (note) => {
    for (let d = 0; d < 3; d++) {
      for (const m of [Math.round(note.median) - d, Math.round(note.median) + d].sort((a, b) => Math.abs(a - note.median) - Math.abs(b - note.median))) {
        if (inKey(key, m)) return m - note.median;
      }
    }
    return 0;
  };

  const rendered = async () => (cached ??= await applyNotes(base, notes));

  async function play(buffer, start, seconds, button) {
    stop();
    engine.wake();
    engine.quiet();
    source = engine.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(engine.ctx.destination);
    const began = engine.ctx.currentTime;
    source.start(0, start, seconds);
    if (button) button.textContent = 'Stop';
    const mine = source;
    mine.onended = () => { if (source === mine) stop(); };
    const step = () => {
      if (source !== mine) return;
      const at = x(start + (engine.ctx.currentTime - began));
      playhead.setAttribute('x1', at);
      playhead.setAttribute('x2', at);
      playhead.setAttribute('visibility', 'visible');
      if (button && (at < scroller.scrollLeft || at > scroller.scrollLeft + scroller.clientWidth - 20)) scroller.scrollLeft = at - 60;
      frame = requestAnimationFrame(step);
    };
    step();
  }
  // Hear the one note just touched.
  let turn = 0;
  async function audition(note) {
    const mine = ++turn;
    const buffer = await rendered();
    if (mine === turn && !closed) play(buffer, Math.max(0, note.start - 0.05), note.end - note.start + 0.1);
  }

  const act = (label, id, run, props = {}) => h('button', { class: 'pill', id, onclick: run, ...props }, label);
  const nudge = (by) => { setShift(chosen, Math.round(chosen.median + chosen.shift) + by - chosen.median); audition(chosen); };
  const fine = (by) => { setShift(chosen, chosen.shift + by); audition(chosen); };
  const listen = (label, id, make) => act(label, id, async (e) => {
    const button = e.currentTarget;
    if (source && button.textContent === 'Stop') return stop();
    play(await make(), from, length, button);
  }, { 'data-play': true, 'data-label': label });

  body.addEventListener('keydown', (e) => {
    if (e.target.matches('input')) return;
    const step = { ArrowUp: 1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    if (e.shiftKey) fine(step * 0.1); else nudge(step);
  });

  paint();
  body.replaceChildren(
    h('p', { class: 'meta' }, `Drag a note up or down, or select it and use the buttons. ${key.root < 0 ? 'Set a song key to see its scale.' : `The shaded rows are in ${keyName(key)}.`}`),
    h('div', { class: 'toolbar' }, listen('Play', 'pitch-play', rendered), listen('Play original', 'pitch-original', async () => base), count),
    scroller,
    info,
    h('div', { class: 'toolbar' },
      act('Up', 'pitch-up', () => nudge(1)), act('Down', 'pitch-down', () => nudge(-1)),
      act('+10 cents', 'pitch-fine-up', () => fine(0.1)), act('−10 cents', 'pitch-fine-down', () => fine(-0.1)),
      act('Snap to key', 'pitch-snap', () => { setShift(chosen, toKey(chosen)); audition(chosen); }),
      act('Reset note', 'pitch-reset', () => { chosen.shift = 0; chosen.flat = 0; changedNote(); })),
    h('label', { class: 'pitch-flat' }, h('span', {}, 'Even out wobble'), flat),
    h('div', { class: 'toolbar' },
      act('Snap all to key', 'pitch-snap-all', () => { for (const n of shown) n.shift = Math.round(toKey(n) * 1000) / 1000; changedNote(); }),
      act('Reset all', 'pitch-reset-all', () => { for (const n of notes) { n.shift = 0; n.flat = 0; } changedNote(); }),
      h('button', {
        class: 'pill white', id: 'pitch-apply', onclick: async (e) => {
          e.currentTarget.disabled = true;
          stop();
          status.textContent = 'Working on your recording…';
          const out = await rendered();
          const audioId = out === base ? baseId : uid();
          if (out !== base) await storeAudio(audioId, out);
          edit(() => {
            clip.originalAudioId ??= baseId;
            clip.audioId = audioId;
            clip.pitch = { from: baseId, to: audioId, notes: structuredClone(notes) };
          }, { audio: true });
          close();
        }
      }, 'Apply')),
    status);
  status.textContent = '';
  const first = items.find((i) => i.note === chosen);
  scroller.scrollTop = Math.max(0, y(first.note.median) - scroller.clientHeight / 2);
}
