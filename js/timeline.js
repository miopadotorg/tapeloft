// Arrangement view: ruler, track heads, lanes, automation and clip gestures.
import { BAR, clearBlank, clipBeats, newNoteClip, noteEvents, songEnd, splitClip, uid, clamp, TRACK_COLORS } from './model.js';
import { app, engine, buffers, begin, end, edit, select, track, clip, snap, refresh } from './app.js';
import { peerDots } from './collab-panel.js';
import { AUTOMATION, autoValue } from './engine.js';
import { $, h, drag, menu } from './dom.js';
import { icon, TYPE_ICON } from './icons.js';
import { addTrackDialog } from './screens.js';
import { addLoop, findLoop } from './library.js';

// The same queries as in style.css. A phone held sideways is wide but still a phone.
export const isPhone = matchMedia('(max-width: 820px), (max-height: 500px) and (pointer: coarse)');
export const isShort = matchMedia('(max-height: 500px) and (max-width: 820px), (max-height: 500px) and (pointer: coarse)');

let lastTap = { time: 0, x: 0, y: 0 };
let clipboard = null;

const RULER = 36;
// The timeline has no end: it starts past the last clip and grows as you scroll or play towards its edge.
const MORE = 32 * BAR;
let reach = 0;
let reachSong = null;
let drawn = 0; // beats the timeline is drawn for
const totalBeats = () => {
  if (reachSong !== app.project.id) { reachSong = app.project.id; reach = 0; }
  return Math.max(64, Math.ceil((songEnd(app.project) + 64) / BAR) * BAR, app.project.loop.end + 8, reach);
};
const cssPx = (name) => parseFloat(getComputedStyle($('#timeline')).getPropertyValue(name)) || 0;
export const headWidth = () => cssPx('--head');

const svg = (tag, attrs = {}) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};

// Also used by the audio editor and the mastering screen.
export function drawWave(g, buffer, { from = 0, dur = buffer.duration, width, height, gain = 1, fadeIn = 0, fadeOut = 0 }) {
  const data = buffer.getChannelData(0);
  const first = from * buffer.sampleRate;
  const per = (dur * buffer.sampleRate) / width;
  const step = Math.max(1, Math.floor(per / 40));
  g.beginPath();
  const amps = [];
  for (let x = 0; x <= width; x += 2) {
    let peak = 0;
    for (let i = Math.floor(first + x * per); i < first + (x + 2) * per && i < data.length; i += step) peak = Math.max(peak, Math.abs(data[i]));
    const sec = (x / width) * dur;
    const fade = Math.min(1, fadeIn ? sec / fadeIn : 1, fadeOut ? (dur - sec) / fadeOut : 1);
    amps.push(Math.max(0.6, Math.min(1, peak * gain * Math.max(0, fade)) * (height / 2)));
  }
  amps.forEach((a, i) => g.lineTo(i * 2, height / 2 - a));
  for (let i = amps.length - 1; i >= 0; i--) g.lineTo(i * 2, height / 2 + amps[i]);
  g.fill();
}

function drawClip(canvas, t, c) {
  const w = canvas.width;
  const ht = canvas.height;
  const g = canvas.getContext('2d');
  g.fillStyle = t.color;
  if (c.type === 'audio') {
    const buf = buffers.get(c.audioId);
    if (!buf) return;
    drawWave(g, buf, { from: c.offset, dur: c.dur, width: w, height: ht, gain: c.gain ?? 1, fadeIn: c.fadeIn, fadeOut: c.fadeOut });
    // Shade the faded corners.
    g.fillStyle = 'rgb(0 0 0 / .35)';
    for (const [sec, edge, dir] of [[c.fadeIn, 0, 1], [c.fadeOut, w, -1]]) {
      if (!sec) continue;
      const x = edge + dir * (sec / c.dur) * w;
      g.beginPath(); g.moveTo(edge, 0); g.lineTo(x, 0); g.lineTo(edge, ht); g.fill();
    }
    return;
  }
  const events = noteEvents(c);
  if (!events.length) return;
  const lanes = t.type === 'drum' ? 9 : t.type === 'sampler' ? 16 : 0;
  const low = lanes ? 0 : Math.min(...events.map((n) => n.p));
  const span = lanes || Math.max(10, Math.max(...events.map((n) => n.p)) - low + 1);
  const nh = Math.max(2, Math.min(6, (ht - 6) / span));
  for (const n of events) {
    const row = lanes ? n.p / span : 1 - (n.p - low + 1) / span;
    g.fillRect((n.s / c.length) * w, 3 + row * (ht - 6), Math.max(3, (n.d / c.length) * w - 2), nh);
  }
  g.globalAlpha = 0.3;
  for (let b = c.pattern - c.offset; b < c.length; b += c.pattern) g.fillRect((b / c.length) * w, 0, 1, ht);
}

function clipEl(t, c, rowH) {
  const width = Math.max(6, clipBeats(c, app.project.bpm) * app.zoom);
  const canvas = h('canvas', { width: Math.min(4000, Math.ceil(width)), height: rowH - 22 });
  const el = h('div', {
    class: `clip${c.id === app.clipId ? ' selected' : ''}`,
    style: `left:${c.start * app.zoom}px;width:${width}px;--c:${t.color}`,
    'data-clip': c.id
  },
    h('span', { class: 'clip-name' }, c.name),
    canvas,
    h('i', { class: 'edge left' }),
    h('i', { class: 'edge right' }));
  drawClip(canvas, t, c);
  el.addEventListener('pointerdown', (e) => startClipDrag(e, t, c));
  el.addEventListener('dblclick', () => openPanel('editor'));
  return el;
}

export function openPanel(panel) {
  app.panel = panel;
  engine.stopPreview();
  refresh();
}

function startClipDrag(e, t, c) {
  if (e.button !== 0) return;
  e.stopPropagation();
  // On touch, the first swipe over a clip scrolls; only a selected clip is dragged.
  if (e.pointerType === 'touch' && app.clipId !== c.id) {
    drag(e, () => {}, (dx, dy, ev) => {
      if (ev.type !== 'pointercancel' && Math.abs(dx) < 8 && Math.abs(dy) < 8) select(t.id, c.id);
    });
    return;
  }
  e.preventDefault();
  const mode = e.target.classList.contains('left') ? 'left' : e.target.classList.contains('right') ? 'right' : 'move';
  const original = structuredClone(c);
  const bpm = app.project.bpm;
  const wasSelected = app.clipId === c.id;
  if (!wasSelected) select(t.id, c.id);
  begin();
  let moved = false;
  drag(e, (dx, dy, ev) => {
    if (!moved && Math.abs(dx) < 4 && Math.abs(dy) < 8) return;
    moved = true;
    const delta = dx / app.zoom;
    if (mode === 'move') {
      c.start = Math.max(0, snap(original.start + delta));
      const lane = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.lane');
      const target = lane && app.project.tracks.find((x) => x.id === lane.dataset.track);
      const source = app.project.tracks.find((x) => x.clips.includes(c));
      if (target && target !== source && target.type === source.type) {
        source.clips.splice(source.clips.indexOf(c), 1);
        target.clips.push(c);
        app.trackId = target.id;
      }
    } else if (mode === 'right') {
      const len = Math.max(app.snap || 0.25, snap(original.start + clipBeats(original, bpm) + delta) - c.start);
      if (c.type === 'audio') c.dur = Math.min((len * 60) / bpm, (buffers.get(c.audioId)?.duration ?? original.dur) - c.offset);
      else c.length = len;
    } else {
      const max = original.start + clipBeats(original, bpm) - (app.snap || 0.25);
      const start = clamp(snap(original.start + delta), 0, max);
      if (c.type === 'audio') {
        const sec = Math.max(-original.offset, ((start - original.start) * 60) / bpm);
        c.start = original.start + (sec * bpm) / 60;
        c.offset = original.offset + sec;
        c.dur = original.dur - sec;
      } else {
        const shift = start - original.start;
        c.start = start;
        c.length = original.length - shift;
        c.offset = (((original.offset + shift) % c.pattern) + c.pattern) % c.pattern;
      }
    }
    render();
  }, () => {
    if (c.type === 'audio' && mode !== 'move' && moved) { fitFades(c); render(); }
    const home = moved && app.project.tracks.find((x) => x.clips.includes(c));
    if (home) clearBlank(home, c.start, clipBeats(c, bpm), c);
    end({ audio: true, render: moved });
  });
}

function laneDown(e, t) {
  if (e.button !== 0 || e.target.closest('.clip, .auto')) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const beat = (e.clientX - rect.left) / app.zoom;
  const x = e.clientX;
  const y = e.clientY;
  drag(e, () => {}, (dx, dy, ev) => {
    if (ev.type === 'pointercancel' || Math.abs(dx) > 6 || Math.abs(dy) > 6) return;
    const double = performance.now() - lastTap.time < 400 && Math.abs(x - lastTap.x) < 12 && Math.abs(y - lastTap.y) < 12;
    lastTap = { time: performance.now(), x, y };
    if (double && t.type !== 'audio') return addClip(t, Math.floor(beat));
    engine.seek(snap(beat));
    select(t.id, null);
  });
}

// ---- Automation ----
function automationLayer(t, width, rowH) {
  const key = t.autoParam;
  const layer = svg('svg', { class: 'auto', width, height: rowH, 'data-auto': t.id });
  const pad = 7;
  const y = (v) => pad + (1 - v) * (rowH - pad * 2);
  const line = svg('polyline', {});
  layer.append(line);
  const points = () => t.auto[key] || [];
  const draw = () => {
    const list = points();
    const rest = AUTOMATION[key].rest;
    const shown = list.length
      ? [{ b: 0, v: autoValue(list, 0) }, ...list, { b: width / app.zoom, v: list.at(-1).v }]
      : [{ b: 0, v: rest }, { b: width / app.zoom, v: rest }];
    line.setAttribute('points', shown.map((p) => `${p.b * app.zoom},${y(p.v)}`).join(' '));
    layer.querySelectorAll('circle').forEach((c) => c.remove());
    for (const p of list) layer.append(svg('circle', { cx: p.b * app.zoom, cy: y(p.v), r: 5 }));
  };
  const remove = (p) => {
    edit(() => {
      t.auto[key].splice(t.auto[key].indexOf(p), 1);
      if (!t.auto[key].length) delete t.auto[key];
    }, { audio: true });
  };
  const locate = (e) => {
    const r = layer.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const nearest = (at) => points().find((p) => Math.hypot(p.b * app.zoom - at.x, y(p.v) - at.y) < 13);
  layer.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const p = nearest(locate(e));
    if (p) remove(p);
  });
  layer.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const at = locate(e);
    let p = nearest(at);
    if (p && performance.now() - lastTap.time < 400 && lastTap.point === p) return remove(p);
    begin();
    const value = (py) => clamp(1 - (py - pad) / (rowH - pad * 2), 0, 1);
    if (!p) {
      p = { b: Math.max(0, snap(at.x / app.zoom)), v: value(at.y) };
      (t.auto[key] ??= []).push(p);
      t.auto[key].sort((a, b) => a.b - b.b);
    }
    lastTap = { time: performance.now(), point: p, x: 0, y: 0 };
    const from = { ...p };
    draw();
    drag(e, (dx, dy) => {
      p.b = Math.max(0, snap(from.b + dx / app.zoom));
      p.v = value(y(from.v) + dy);
      t.auto[key].sort((a, b) => a.b - b.b);
      draw();
    }, () => end({ audio: true }));
  });
  draw();
  return layer;
}

// ---- Tracks and clips ----
export function addClip(t, start) {
  if (!t || t.type === 'audio') return;
  const c = newNoteClip(Math.max(0, start), 1, []);
  edit(() => { t.clips.push(c); app.trackId = t.id; app.clipId = c.id; app.panel = 'editor'; });
}

export function deleteClip() {
  const t = track();
  const c = clip();
  if (c) edit(() => { t.clips.splice(t.clips.indexOf(c), 1); app.clipId = null; }, { audio: true });
}

export function duplicateClip() {
  const t = track();
  const c = clip();
  if (!c) return;
  const copy = { ...structuredClone(c), id: uid(), start: c.start + clipBeats(c, app.project.bpm) };
  edit(() => { clearBlank(t, copy.start, clipBeats(copy, app.project.bpm)); t.clips.push(copy); app.clipId = copy.id; }, { audio: true });
}

export function splitAtPlayhead() {
  const t = track();
  const c = clip();
  const parts = c && splitClip(c, snap(engine.now()), app.project.bpm);
  if (!parts) return false;
  edit(() => { t.clips.splice(t.clips.indexOf(c), 1, ...parts); app.clipId = parts[1].id; }, { audio: true });
  return true;
}

export const copiedClip = () => clipboard;

export function copyClip() {
  if (clip()) clipboard = { type: track().type, clip: structuredClone(clip()) };
}

export function pasteClip() {
  const t = track();
  if (!clipboard || !t || t.type !== clipboard.type) return;
  const copy = { ...structuredClone(clipboard.clip), id: uid(), start: Math.max(0, snap(engine.now())) };
  edit(() => { clearBlank(t, copy.start, clipBeats(copy, app.project.bpm)); t.clips.push(copy); app.clipId = copy.id; }, { audio: true });
}

export function trackMenu(anchor, t) {
  const tracks = app.project.tracks;
  const i = tracks.indexOf(t);
  // Positions are read when an item is chosen: a collaborator may have moved tracks while the menu was open.
  const at = (fn) => () => { const now = tracks.indexOf(t); if (now >= 0) fn(now); };
  const move = (by) => at((now) => edit(() => { if (tracks[now + by]) { tracks.splice(now, 1); tracks.splice(now + by, 0, t); } }));
  menu(anchor, [
    { label: 'Rename', id: 'rename', run: () => {
      const name = h('input', { class: 'menu-input', value: t.name, maxlength: 30, 'aria-label': 'Track name',
        onchange: (e) => edit(() => { t.name = e.target.value.trim() || t.name; }),
        onkeydown: (e) => { if (e.key === 'Enter') e.target.blur(); } });
      menu(anchor, [name]);
      name.focus();
      name.select();
    } },
    { label: 'Duplicate track', id: 'duplicate', run: at((now) => edit(() => {
      const copy = structuredClone(t);
      copy.id = uid();
      copy.clips.forEach((c) => { c.id = uid(); });
      copy.rack.forEach((f) => { f.id = uid(); });
      tracks.splice(now + 1, 0, copy);
      app.trackId = copy.id;
      app.clipId = null;
    }, { audio: true })) },
    { label: 'Next color', id: 'color', run: () => edit(() => { t.color = TRACK_COLORS[(TRACK_COLORS.indexOf(t.color) + 1) % TRACK_COLORS.length]; }) },
    i > 0 && { label: 'Move up', id: 'up', run: move(-1) },
    i < tracks.length - 1 && { label: 'Move down', id: 'down', run: move(1) },
    { label: 'Mixer', id: 'mixer', run: () => openPanel('mixer') },
    { label: 'Delete track', id: 'delete', run: at((now) => edit(() => {
      tracks.splice(now, 1);
      if (app.trackId === t.id) { app.trackId = tracks[0]?.id ?? null; app.clipId = null; }
    }, { audio: true })) }
  ]);
}

function trackHead(t) {
  const toggle = (key, label, title) => h('button', {
    class: `ms ${key}${t[key] ? ' on' : ''}`, title, 'aria-label': `${title} ${t.name}`, 'aria-pressed': String(t[key]),
    onclick: () => edit(() => { t[key] = !t[key]; })
  }, label);
  const open = (panel) => () => {
    if (app.trackId !== t.id) { app.trackId = t.id; app.clipId = null; }
    openPanel(panel);
  };
  return h('div', {
    class: `head${t.id === app.trackId ? ' selected' : ''}`, style: `--c:${t.color}`, 'data-head': t.id,
    onpointerdown: (e) => { if (!e.target.closest('button,input,select') && app.trackId !== t.id) select(t.id, null); }
  },
    h('div', { class: 'ms-col' }, toggle('mute', 'M', 'Mute'), toggle('solo', 'S', 'Solo')),
    h('div', { class: 'head-main' },
      h('div', { class: 'head-title' },
        h('button', {
          class: 'type-icon', title: 'Open instrument', 'aria-label': `Open ${t.name}`,
          onclick: () => (isPhone.matches && app.trackId !== t.id ? select(t.id, null) : open('source')())
        }, icon(TYPE_ICON[t.type], 22)),
        h('span', { class: 'track-name', ondblclick: (e) => trackMenu(e.currentTarget, t) }, t.name),
        h('button', { class: 'dots', title: 'Track options', 'aria-label': `${t.name} options`, onclick: (e) => trackMenu(e.currentTarget, t) }, icon('dots', 18))),
      h('button', { class: `fxpill${t.rack.length ? ' on' : ''}`, onclick: open('effects') },
        h('i', {}, t.rack.length ? 'Fx' : '+ Fx'), t.rack.length ? h('span', {}, t.preset || 'Custom') : null),
      app.automation
        ? h('select', {
          class: 'auto-param', 'aria-label': `${t.name} automation`, value: t.autoParam,
          onchange: (e) => edit(() => { t.autoParam = e.target.value; })
        }, ...Object.entries(AUTOMATION).map(([id, a]) => h('option', { value: id }, a.name)))
        : h('input', {
          type: 'range', class: 'head-vol', id: `vol-${t.id}`, min: 0, max: 1, step: 0.01, value: t.vol, 'aria-label': `${t.name} volume`,
          oninput: (e) => { begin(); t.vol = Number(e.target.value); engine.sync(); },
          onchange: () => end({ render: false })
        })),
    peerDots(t.id));
}

const barMark = (bar) => h('span', { style: `left:${bar * BAR * app.zoom}px` }, String(bar + 1));

// Make the drawn timeline longer without rebuilding it, so a drag in progress is not disturbed.
function extend(upTo) {
  const root = $('#timeline');
  const el = root.querySelector('.ruler');
  if (!el) return;
  reach = Math.ceil(upTo / MORE) * MORE + MORE;
  const beats = totalBeats();
  if (beats <= drawn) return;
  const every = app.zoom < 9 ? 4 : app.zoom < 18 ? 2 : 1;
  const knob = el.querySelector('#playknob');
  for (let bar = Math.ceil(drawn / BAR / every) * every; bar * BAR < beats; bar += every) el.insertBefore(barMark(bar), knob);
  drawn = beats;
  const width = beats * app.zoom;
  root.style.setProperty('--width', `${width}px`);
  for (const layer of root.querySelectorAll('svg.auto')) {
    layer.setAttribute('width', width);
    // The line holds its last value to the new edge.
    const line = layer.querySelector('polyline');
    const points = line.getAttribute('points').split(' ');
    points[points.length - 1] = `${width},${points.at(-1).split(',')[1]}`;
    line.setAttribute('points', points.join(' '));
  }
}

function ruler(beats) {
  const { loop } = app.project;
  const every = app.zoom < 9 ? 4 : app.zoom < 18 ? 2 : 1;
  const marks = [];
  for (let bar = 0; bar * BAR < beats; bar += every) marks.push(barMark(bar));
  const el = h('div', { class: 'ruler', title: 'Click to move the playhead. Drag to set the loop.' },
    h('div', { class: `loop-range${loop.on ? ' on' : ''}`, style: `left:${loop.start * app.zoom}px;width:${(loop.end - loop.start) * app.zoom}px` }),
    ...marks,
    h('i', { id: 'playknob' }));
  el.addEventListener('pointerdown', (e) => {
    const left = el.getBoundingClientRect().left;
    const at = (x) => Math.max(0, (x - left) / app.zoom);
    const from = at(e.clientX);
    let looping = false;
    drag(e, (dx, dy, ev) => {
      if (!looping && Math.abs(dx) < 8) return;
      if (!looping) { looping = true; begin(); }
      const [a, b] = [from, at(ev.clientX)].sort((x, y) => x - y);
      const start = Math.floor(a);
      app.project.loop = { on: true, start, end: Math.max(start + 1, Math.ceil(b)) };
      render();
    }, (dx, dy, ev) => {
      if (looping) end({ audio: true });
      else if (ev.type !== 'pointercancel') { engine.seek(snap(from)); refresh(); }
    });
  });
  return el;
}

// Library loops dropped onto a lane or the drop zone.
function acceptLoops(el, trackId) {
  el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('over'); });
  el.addEventListener('dragleave', () => el.classList.remove('over'));
  el.addEventListener('drop', (e) => {
    el.classList.remove('over');
    const loop = findLoop(e.dataTransfer.getData('text/loop'));
    if (!loop) return;
    e.preventDefault();
    e.stopPropagation();
    const beat = Math.max(0, snap((e.clientX - el.getBoundingClientRect().left) / app.zoom));
    addLoop(loop, { trackId, beat: trackId ? Math.floor(beat) : 0 });
  });
}

export function render() {
  const root = $('#timeline');
  const beats = totalBeats();
  drawn = beats;
  const width = beats * app.zoom;
  if (!root.dataset.endless) {
    root.dataset.endless = '1';
    root.addEventListener('scroll', () => {
      // Within one screen of the edge: add more.
      const seen = (root.scrollLeft + root.clientWidth * 2) / app.zoom;
      if (seen > drawn) extend(seen);
    }, { passive: true });
  }
  const rowH = cssPx('--row');
  root.style.setProperty('--width', `${width}px`);
  root.style.setProperty('--beat', `${app.zoom}px`);
  root.style.setProperty('--bar', `${app.zoom * BAR}px`);
  root.style.setProperty('--view', `${root.clientWidth}px`);
  const rows = app.project.tracks.map((t) => {
    const lane = h('div', { class: `lane${t.id === app.trackId ? ' selected' : ''}`, 'data-track': t.id }, ...t.clips.map((c) => clipEl(t, c, rowH)));
    if (app.automation) lane.append(automationLayer(t, width, rowH));
    lane.addEventListener('pointerdown', (e) => laneDown(e, t));
    acceptLoops(lane, t.id);
    return h('div', { class: 'row' }, trackHead(t), lane);
  });
  const zone = h('button', { class: 'dropzone', onclick: () => $('#file').click() },
    icon('addnote', 26), h('span', {}, 'Drop a loop, audio, MP4 or MIDI file'));
  acceptLoops(zone, null);
  const { scrollLeft, scrollTop } = root;
  root.replaceChildren(
    h('div', { class: 'row ruler-row' },
      h('div', { class: 'head corner' },
        h('button', { class: 'addpill', id: 'add-track', onclick: addTrackDialog }, icon('plus', 16), 'Add Track'),
        h('button', {
          class: `cbtn${app.automation ? ' on' : ''}`, id: 'automation', title: 'Automation', 'aria-label': 'Automation', 'aria-pressed': String(app.automation),
          onclick: () => { app.automation = !app.automation; refresh(); }
        }, icon('automation', 18)),
        h('span', { id: 'ruler-clock', class: 'clock' }, '00:00.0')),
      ruler(beats)),
    ...rows,
    h('div', { class: 'row end-row' },
      h('div', { class: 'head end-head' }, h('button', { class: 'addsquare', id: 'add-square', 'aria-label': 'Add track', onclick: addTrackDialog }, icon('plus', 24))),
      h('div', { class: 'end-space' }, zone)),
    h('div', { id: 'playhead' }));
  root.scrollLeft = scrollLeft;
  root.scrollTop = scrollTop;
  $('#playhead').style.height = `${Math.max(root.clientHeight, RULER + (rows.length + 1) * rowH) - RULER + 8}px`;
  movePlayhead(engine.now());
}

export function movePlayhead(beat, follow = false) {
  const head = $('#playhead');
  if (!head) return;
  const root = $('#timeline');
  const x = beat * app.zoom;
  const view = root.clientWidth - headWidth();
  if (beat + view / app.zoom > drawn) extend(beat + view / app.zoom);
  if (follow) {
    // Phones keep the playhead near the middle; larger screens page along.
    if (isPhone.matches && engine.playing) root.scrollLeft = Math.max(0, x - view / 2);
    else if (x > root.scrollLeft + view - 40 || x < root.scrollLeft) root.scrollLeft = Math.max(0, x - 40);
  }
  head.style.transform = `translateX(${headWidth() + x}px)`;
  head.hidden = x < root.scrollLeft - 1;
  $('#playknob').style.transform = `translateX(${x}px)`;
}
