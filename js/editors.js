// Clip editors: drum step grid, piano roll and audio clip settings.
import { BAR, clipBeats, uid, clamp, inKey } from './model.js';
import { app, engine, buffers, begin, end, edit, track, clip, storeAudio } from './app.js';
import { laneNames, PRESETS } from './sound.js';
import { h, drag, slider, toast } from './dom.js';
import { stretch, transpose, channelsOf, toBuffer } from './dsp.js';
import { cleanNoise } from './pitch.js';
import { takeLanes } from './takes.js';
import { render as renderTimeline, addClip, duplicateClip, splitAtPlayhead, deleteClip, drawWave, openPanel } from './timeline.js';

const HIGH = 96;
const LOW = 24;
const ROW = 14;
const STEP_W = 26;
const KEY_W = 40;
let selectedNote = null;
let lastLength = 0.5;
let rollScroll = null;
let rollClip = null;

const audition = (t, pitch) => {
  const v = engine.noteOn(t, pitch, 0.8);
  if (t.type === 'synth') setTimeout(() => engine.noteOff(v), 220);
};

function clipActions() {
  return [
    h('button', { class: 'btn', onclick: duplicateClip, title: 'Ctrl+D' }, 'Duplicate'),
    h('button', { class: 'btn', title: 'S', onclick: () => splitAtPlayhead() || toast('Move the playhead inside this clip, then split.') }, 'Split at playhead'),
    h('button', { class: 'btn', onclick: deleteClip, title: 'Delete' }, 'Delete clip')
  ];
}

function lengthSelect(c) {
  return h('label', { class: 'field' }, 'Pattern',
    h('select', {
      id: 'pattern-length', value: c.pattern,
      onchange: (e) => edit(() => {
        const next = Number(e.target.value);
        if (c.length === c.pattern || c.length < next) c.length = next;
        c.pattern = next;
        c.offset %= next;
      })
    }, ...[1, 2, 4, 8].map((n) => h('option', { value: n * BAR }, `${n} bar${n > 1 ? 's' : ''}`)),
    ![1, 2, 4, 8].some((n) => n * BAR === c.pattern) && h('option', { value: c.pattern }, `${c.pattern} beats`)));
}

// Moves every note a little off the grid and changes how hard it is played, as a person would.
// Each note remembers where it was (`was`: now and before, for time and for strength), so pressing again
// gives another variation instead of drifting away. A note that was edited since starts from where it is.
export function humanize(c, random = Math.random) {
  const about = (most) => (random() + random() - 1) * most; // small changes are likelier than big ones
  for (const n of c.notes) {
    const s = n.was?.s === n.s ? n.was.s0 : n.s;
    const v = n.was?.v === n.v ? n.was.v0 : n.v;
    n.s = Math.min(Math.max(s, c.pattern - 0.05), Math.max(0, s + about(0.035)));
    n.v = Math.min(1, Math.max(0.15, v + about(0.14)));
    n.was = { s: n.s, s0: s, v: n.v, v0: v };
  }
}
const humanizeButton = (c) => h('button', { class: 'btn', id: 'humanize', title: 'Small changes in timing and loudness', onclick: () => edit(() => humanize(c), { audio: true }) }, 'Humanize');

function drumGrid(t, c) {
  const lanes = t.type === 'sampler' ? t.pads.map((p, i) => `${i + 1} ${p.name}`) : laneNames(t.sound);
  const steps = c.pattern * 4;
  // Every hit that plays belongs to its nearest step, so none can be heard but not seen.
  const stepOf = (n) => Math.min(steps - 1, Math.round(n.s * 4));
  const find = (lane, i) => c.notes.find((n) => n.p === lane && n.s < c.pattern && stepOf(n) === i);
  let painting = null;
  const paint = (cell) => {
    const lane = Number(cell.dataset.lane);
    const i = Number(cell.dataset.step);
    const note = find(lane, i);
    if (painting && !note) {
      c.notes.push({ p: lane, s: i / 4, d: 0.25, v: 0.85 });
      if (!engine.playing) audition(t, lane);
    } else if (!painting) {
      for (let hit = note; hit; hit = find(lane, i)) c.notes.splice(c.notes.indexOf(hit), 1);
    }
    cell.classList.toggle('on', painting);
    cell.setAttribute('aria-pressed', String(painting));
  };
  const grid = h('div', { class: 'drum-grid', style: `--steps:${steps}` },
    ...lanes.flatMap((name, lane) => [
      h('button', { class: 'lane-name', onclick: () => audition(t, lane) }, name),
      ...Array.from({ length: steps }, (_, i) => {
        const on = !!find(lane, i);
        return h('button', {
          class: `cell${on ? ' on' : ''}${Math.floor(i / 4) % 2 ? ' alt' : ''}`, 'data-lane': lane, 'data-step': i,
          'aria-label': `${name} step ${i + 1}`, 'aria-pressed': String(on),
          onpointerdown: (e) => {
            e.preventDefault();
            begin();
            painting = !find(lane, i);
            paint(e.currentTarget);
            drag(e, (dx, dy, ev) => {
              const over = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.cell');
              if (over && grid.contains(over)) paint(over);
            }, () => end());
          },
          // Keyboard activation; pointer clicks are handled above.
          onclick: (e) => {
            if (e.detail) return;
            begin();
            painting = !find(lane, i);
            paint(e.currentTarget);
            end({ render: false });
          }
        });
      })
    ]));
  return h('div', { class: 'editor' },
    h('div', { class: 'toolbar' }, lengthSelect(c),
      h('label', { class: 'field' }, 'Swing', h('input', {
        type: 'range', id: 'swing', min: 0, max: 1, step: 0.05, value: app.project.swing, 'aria-label': 'Swing',
        oninput: (e) => { begin(); app.project.swing = Number(e.target.value); }, onchange: () => end({ audio: true, render: false })
      })),
      humanizeButton(c),
      h('button', { class: 'btn', onclick: () => edit(() => { c.notes = []; }) }, 'Clear'),
      ...clipActions()),
    patternBar(t, c),
    h('div', { class: 'scroller' }, grid));
}

const LETTERS = 'ABCDEFGH';

// Eight patterns per track. A clip shows one; choosing another keeps what you had under its letter.
function patternBar(t, c) {
  const current = c.slot || 'A';
  const choose = (letter) => edit(() => {
    t.slots = { ...t.slots, [current]: { notes: structuredClone(c.notes), pattern: c.pattern } };
    const saved = t.slots[letter];
    if (saved) {
      if (c.length === c.pattern || c.length < saved.pattern) c.length = saved.pattern;
      c.pattern = saved.pattern;
      c.notes = structuredClone(saved.notes);
      c.offset %= c.pattern;
    }
    // An empty letter starts as a copy, ready to vary.
    c.slot = letter;
    c.name = `Pattern ${letter}`;
  }, { audio: true });
  const add = () => edit(() => {
    const finish = Math.max(...t.clips.map((x) => x.start + x.length));
    const copy = { ...structuredClone(c), id: uid(), start: finish, length: c.pattern, offset: 0, slot: current, name: `Pattern ${current}` };
    t.clips.push(copy);
    app.clipId = copy.id;
  }, { audio: true });
  return h('div', { class: 'patterns', role: 'group', 'aria-label': 'Patterns' },
    ...[...LETTERS].map((letter) => h('button', {
      class: `slot${letter === current ? ' on' : ''}${t.slots?.[letter] ? ' used' : ''}`, 'aria-pressed': String(letter === current), 'data-slot': letter,
      onclick: () => letter !== current && choose(letter)
    }, letter)),
    h('button', { class: 'pill small', id: 'add-pattern', onclick: add, title: 'Put this pattern at the end of the track' }, `Add ${current}`));
}

function pianoRoll(t, c) {
  const beats = c.pattern;
  const width = beats * 4 * STEP_W;
  // C1 to C7, stretched by whole octaves when a clip has notes beyond that.
  const low = Math.floor(c.notes.reduce((a, n) => Math.min(a, n.p), LOW) / 12) * 12;
  const high = Math.ceil(c.notes.reduce((a, n) => Math.max(a, n.p), HIGH) / 12) * 12;
  const height = (high - low + 1) * ROW;
  const key = app.project.key;
  // With a song key set, the notes outside it are the dark rows.
  const rowShade = (p) => (key.root < 0 ? (black(p) ? '#111315' : '#181b1e') : inKey(key, p) ? '#20242a' : '#0e0f11');
  const keys = h('canvas', { class: 'roll-keys', width: KEY_W, height });
  const canvas = h('canvas', { class: 'roll-grid', width, height, id: 'roll', tabindex: 0, 'aria-label': 'Piano roll' });
  const px = STEP_W * 4;
  const black = (p) => [1, 3, 6, 8, 10].includes(p % 12);

  const draw = () => {
    const k = keys.getContext('2d');
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, width, height);
    for (let p = low; p <= high; p++) {
      const y = (high - p) * ROW;
      k.fillStyle = black(p) ? '#22252a' : '#e8eaed';
      k.fillRect(0, y, KEY_W, ROW - 1);
      if (p % 12 === 0) {
        k.fillStyle = '#22252a';
        k.font = '10px sans-serif';
        k.fillText(`C${p / 12 - 1}`, KEY_W - 20, y + ROW - 3);
      }
      g.fillStyle = rowShade(p);
      g.fillRect(0, y, width, ROW - 1);
      if (p % 12 === 0) { g.fillStyle = '#3a3f46'; g.fillRect(0, y + ROW - 1, width, 1); }
    }
    for (let s = 0; s <= beats * 4; s++) {
      g.fillStyle = s % 16 === 0 ? '#565c66' : s % 4 === 0 ? '#363b42' : '#23272c';
      g.fillRect(s * STEP_W, 0, 1, height);
    }
    for (const n of c.notes) {
      if (n.s >= beats) continue;
      g.globalAlpha = 0.45 + n.v * 0.55;
      g.fillStyle = t.color;
      g.fillRect(n.s * px + 1, (high - n.p) * ROW, Math.max(4, n.d * px - 2), ROW - 1);
      g.globalAlpha = 1;
      if (n === selectedNote) {
        g.strokeStyle = '#fff';
        g.lineWidth = 2;
        g.strokeRect(n.s * px + 2, (high - n.p) * ROW + 1, Math.max(3, n.d * px - 4), ROW - 3);
      }
    }
  };

  const hit = (x, y) => {
    const p = high - Math.floor(y / ROW);
    const beat = x / px;
    return { p, beat, note: [...c.notes].reverse().find((n) => n.p === p && beat >= n.s && beat < n.s + n.d) };
  };
  const remove = (note) => {
    edit(() => c.notes.splice(c.notes.indexOf(note), 1), { render: false });
    if (selectedNote === note) selectedNote = null;
    draw();
    renderTimeline();
  };

  canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const { note } = hit(e.offsetX, e.offsetY);
    if (note) remove(note);
  });
  let lastTap = 0;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    canvas.focus({ preventScroll: true });
    let { p, beat, note } = hit(e.offsetX, e.offsetY);
    if (note && note === selectedNote && performance.now() - lastTap < 350) return remove(note);
    lastTap = performance.now();
    const grid = app.snap || 0.25;
    begin();
    const created = !note;
    if (created) {
      const s = Math.floor(beat / grid) * grid;
      note = { p: clamp(p, low, high), s, d: Math.min(lastLength, beats - s), v: 0.8 };
      c.notes.push(note);
    }
    selectedNote = note;
    audition(t, note.p);
    const original = { ...note };
    const resizing = created || (e.offsetX > (note.s + note.d) * px - 9);
    draw();
    drag(e, (dx, dy) => {
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      const q = (v) => (app.snap ? Math.round(v / app.snap) * app.snap : v);
      if (resizing) {
        note.d = clamp(q(original.d + dx / px), app.snap || 0.0625, beats - note.s);
      } else {
        note.s = clamp(q(original.s + dx / px), 0, beats - note.d);
        const next = clamp(original.p - Math.round(dy / ROW), low, high);
        if (next !== note.p) { note.p = next; audition(t, next); }
      }
      draw();
    }, () => {
      lastLength = note.d;
      end({ render: false });
      renderTimeline();
      velocity.value = note.v;
    });
  });

  const transform = (fn) => () => { edit(() => c.notes.forEach(fn)); };
  // Moves all the notes or none, so a chord keeps its shape.
  const octave = (by) => () => { if (c.notes.every((n) => n.p + by >= 0 && n.p + by <= 127)) edit(() => c.notes.forEach((n) => { n.p += by; })); };
  const velocity = h('input', {
    type: 'range', id: 'velocity', min: 0.1, max: 1, step: 0.05, value: selectedNote?.v ?? 0.8,
    oninput: (e) => { if (selectedNote) { begin(); selectedNote.v = Number(e.target.value); draw(); } },
    onchange: () => end({ render: false })
  });

  draw();
  const scroller = h('div', { class: 'scroller roll' }, keys, canvas);
  if (rollClip !== c.id) {
    const mean = c.notes.length ? c.notes.reduce((a, n) => a + n.p, 0) / c.notes.length : 60;
    rollScroll = { top: (high - mean) * ROW - 80, left: 0, high };
    rollClip = c.id;
  }
  // Keep the same notes in view when the range grows.
  rollScroll.top += (high - rollScroll.high) * ROW;
  rollScroll.high = high;
  const scroll = rollScroll;
  requestAnimationFrame(() => {
    scroller.scrollTop = scroll.top;
    scroller.scrollLeft = scroll.left;
    scroller.addEventListener('scroll', () => { rollScroll = { top: scroller.scrollTop, left: scroller.scrollLeft, high }; });
  });

  return h('div', { class: 'editor' },
    h('div', { class: 'toolbar' }, lengthSelect(c),
      h('label', { class: 'field' }, 'Velocity', velocity),
      h('button', { class: 'btn', onclick: transform((n) => { const g = app.snap || 0.25; n.s = Math.min(c.pattern - g, Math.round(n.s / g) * g); }) }, 'Quantize'),
      humanizeButton(c),
      h('button', { class: 'btn', onclick: octave(12) }, 'Octave up'),
      h('button', { class: 'btn', onclick: octave(-12) }, 'Octave down'),
      ...clipActions()),
    scroller,
    h('p', { class: 'hint' }, `Tap to add a note, drag to move it, drag its right end to resize. Double-tap ${matchMedia('(pointer: coarse)').matches ? '' : 'or right-click '}removes it. Sound: ${PRESETS[t.sound]?.name}.`));
}

// Removes the selected piano roll note, if any. Used by the Delete key.
export function deleteNote() {
  const c = clip();
  if (!c?.notes || !c.notes.includes(selectedNote) || document.activeElement?.id !== 'roll') return false;
  edit(() => c.notes.splice(c.notes.indexOf(selectedNote), 1));
  selectedNote = null;
  document.getElementById('roll')?.focus({ preventScroll: true });
  return true;
}

function audioEditor(t, c) {
  const buf = buffers.get(c.audioId);
  const wave = h('canvas', { class: 'wave', width: 1200, height: 90 });
  if (buf) {
    const g = wave.getContext('2d');
    g.fillStyle = t.color;
    drawWave(g, buf, { from: c.offset, dur: c.dur, width: wave.width, height: wave.height, gain: c.gain ?? 1, fadeIn: c.fadeIn, fadeOut: c.fadeOut });
  }
  const control = (label, key, max, format) => slider(label, {
    id: `clip-${key}`, min: 0, max, step: 0.01, value: c[key] ?? 0, format,
    onstart: begin, oninput: (v) => { c[key] = v; }, onend: () => end({ audio: true })
  });
  const half = Math.min(8, c.dur / 2);
  const replace = async (fn) => {
    const out = new AudioBuffer({ length: buf.length, numberOfChannels: buf.numberOfChannels, sampleRate: buf.sampleRate });
    for (let ch = 0; ch < buf.numberOfChannels; ch++) fn(buf.getChannelData(ch), out.getChannelData(ch));
    const id = uid();
    await storeAudio(id, out);
    return id;
  };
  // Render a changed copy of the part this clip plays, and point the clip at it.
  const change = (label, work) => async () => {
    toast(label);
    const from = Math.round(c.offset * buf.sampleRate);
    const to = from + Math.round(c.dur * buf.sampleRate);
    const out = await work(toBuffer(channelsOf(buf).map((d) => d.slice(from, to)), buf.sampleRate));
    const id = uid();
    await storeAudio(id, out);
    edit(() => { delete c.originalAudioId; delete c.takes; delete c.comp; c.audioId = id; c.offset = 0; c.dur = out.duration; }, { audio: true });
  };
  const amountSelect = (label, id, options, run) => h('label', { class: 'field' }, label, h('select', {
    id, disabled: !buf, value: '', onchange: (e) => e.target.value && run(Number(e.target.value))
  }, h('option', { value: '' }, '–'), ...options.map(([v, text]) => h('option', { value: v }, text))));
  const others = t.clips.filter((x) => x.type === 'audio' && x !== c);
  // Join every recording on the track into one clip.
  const merge = async () => {
    const list = [c, ...others].filter((x) => buffers.has(x.audioId));
    const spb = 60 / app.project.bpm;
    const start = Math.min(...list.map((x) => x.start));
    const seconds = Math.max(...list.map((x) => (x.start - start) * spb + x.dur));
    const rate = buf.sampleRate;
    const ctx = new OfflineAudioContext(2, Math.ceil(seconds * rate), rate);
    for (const x of list) {
      const source = ctx.createBufferSource();
      source.buffer = buffers.get(x.audioId);
      const gain = ctx.createGain();
      const at = (x.start - start) * spb;
      const level = x.gain ?? 1;
      gain.gain.setValueAtTime(x.fadeIn ? 0 : level, at);
      if (x.fadeIn) gain.gain.linearRampToValueAtTime(level, at + x.fadeIn);
      if (x.fadeOut) {
        gain.gain.setValueAtTime(level, at + x.dur - x.fadeOut);
        gain.gain.linearRampToValueAtTime(0, at + x.dur);
      }
      source.connect(gain).connect(ctx.destination);
      source.start(at, x.offset, x.dur);
    }
    const out = await ctx.startRendering();
    const id = uid();
    await storeAudio(id, out);
    edit(() => {
      const merged = { id: uid(), type: 'audio', name: 'Merged', start, audioId: id, offset: 0, dur: out.duration, gain: 1, fadeIn: 0, fadeOut: 0 };
      t.clips = [...t.clips.filter((x) => !list.includes(x)), merged];
      app.clipId = merged.id;
    }, { audio: true });
  };
  return h('div', { class: 'editor scroll-y' },
    h('div', { class: 'toolbar' }, h('span', { class: 'meta' }, `${c.name} · ${c.dur.toFixed(1)} s · ${clipBeats(c, app.project.bpm).toFixed(1)} beats`), ...clipActions()),
    wave,
    c.takes && takeLanes(t, c),
    h('div', { class: 'sliders' },
      control('Gain', 'gain', 3, (v) => `${Math.round(v * 100)}%`),
      control('Fade in', 'fadeIn', half, (v) => `${v.toFixed(2)} s`),
      control('Fade out', 'fadeOut', half, (v) => `${v.toFixed(2)} s`)),
    h('div', { class: 'toolbar' },
      h('button', {
        class: 'btn', disabled: !buf, onclick: () => {
          // Only the part this clip plays counts, not what was trimmed away.
          const from = Math.round(c.offset * buf.sampleRate);
          const to = from + Math.round(c.dur * buf.sampleRate);
          let peak = 0;
          for (let ch = 0; ch < buf.numberOfChannels; ch++) for (const v of buf.getChannelData(ch).subarray(from, to)) peak = Math.max(peak, Math.abs(v));
          if (peak > 0) edit(() => { c.gain = Math.min(3, 0.95 / peak); }, { audio: true });
        }
      }, 'Normalize'),
      h('button', {
        class: 'btn', disabled: !buf, onclick: async () => {
          const id = await replace((from, to) => { to.set(from); to.reverse(); });
          edit(() => { delete c.originalAudioId; delete c.takes; delete c.comp; c.audioId = id; c.offset = Math.max(0, buf.duration - c.offset - c.dur); }, { audio: true });
        }
      }, 'Reverse'),
      h('button', { class: 'btn', disabled: !buf, id: 'denoise', onclick: change('Reducing noise…', (b) => cleanNoise(b)) }, 'Denoise'),
      amountSelect('Transpose', 'transpose', Array.from({ length: 25 }, (_, i) => 12 - i).filter(Boolean).map((v) => [v, `${v > 0 ? '+' : ''}${v} st`]), (v) => change('Changing the pitch…', (b) => transpose(b, v))()),
      amountSelect('Stretch', 'stretch', [0.5, 0.75, 0.9, 1.1, 1.25, 1.5, 2].map((v) => [v, `${v}x length`]), (v) => change('Stretching…', (b) => stretch(b, v))()),
      others.length > 0 && h('button', { class: 'btn', disabled: !buf, id: 'merge', onclick: merge }, 'Merge'),
      h('button', {
        class: 'btn', disabled: !buf, id: 'split-clip', onclick: async () => {
          const from = Math.round(c.offset * buf.sampleRate);
          const to = from + Math.round(c.dur * buf.sampleRate);
          const part = new AudioBuffer({ length: Math.max(1, to - from), numberOfChannels: buf.numberOfChannels, sampleRate: buf.sampleRate });
          for (let ch = 0; ch < buf.numberOfChannels; ch++) part.copyToChannel(buf.getChannelData(ch).subarray(from, to), ch);
          (await import('./splitter.js')).splitterScreen({ buffer: part, name: c.name, clip: c });
        }
      }, 'Split into parts'),
      h('button', { class: 'btn', onclick: () => openPanel('tune') }, 'Voice tools'),
      h('label', { class: 'field' }, 'Nudge',
        h('button', { class: 'btn', onclick: () => edit(() => { c.start = Math.max(0, c.start - (0.01 * app.project.bpm) / 60); }, { audio: true }) }, '−10 ms'),
        h('button', { class: 'btn', onclick: () => edit(() => { c.start += (0.01 * app.project.bpm) / 60; }, { audio: true }) }, '+10 ms'))));
}

export function clipPanel() {
  const t = track();
  const c = clip();
  if (!t) return h('p', { class: 'pane center' }, 'Add a track to start.');
  if (!c) {
    return h('div', { class: 'pane center' },
      h('p', {}, t.type === 'audio' ? 'Press record to sing or play into this track, or import an audio file.' : 'Select a clip to edit it, or double-tap an empty spot on the track.'),
      t.type !== 'audio' && h('button', { class: 'pill white', id: 'new-clip', onclick: () => addClip(t, Math.floor(engine.now() / BAR) * BAR) }, 'New clip at playhead'));
  }
  if (c.type === 'audio') return audioEditor(t, c);
  return t.type === 'synth' ? pianoRoll(t, c) : drumGrid(t, c);
}
