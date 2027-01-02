// Dialogs and full screens: new track, key, songs, export, help, tuner, metronome, looper and mastering.
import { VERSION } from './version.js';
import { isEmptyTrack, NOTE_NAMES, newNoteClip, newProject, newTrack, uid, clamp, keyName } from './model.js';
import { app, engine, buffers, edit, begin, end, track, refresh, openProject, demoProject, flushSave, setTempo, binSong } from './app.js';
import * as storage from './storage.js';
import { renderMix, createMaster, limiterNode, MASTER_PRESETS, BUFFERS, bufferSetting, PLAYBACK, playbackSetting } from './engine.js';
import { encodeWav, encodeMp3, zipOne, projectFile, saveFile, isHosted } from './files.js';
import { $, h, modal, slider } from './dom.js';
import { icon } from './icons.js';
import { openPanel, drawWave } from './timeline.js';
import { detectPitch, hzToMidi } from './pitch.js';
import { analyseTone } from './dsp.js';
import { addInstrument } from './library.js';
import { SOUND_FILES, readSound } from './media.js';
import { looperView, stopLooper } from './looper.js';
import { LEAST, MOST, recordOffset, setOffset } from './offset.js';

// A dialog that runs `cleanup` when it closes or is replaced.
let dispose = null;
export function screen(className, title, cleanup, ...content) {
  dispose?.();
  dispose = null;
  const close = modal(title, ...content);
  const dialog = $('#modal');
  dialog.className = className;
  dispose = cleanup;
  return close;
}
export function watchDialog() {
  $('#modal').addEventListener('close', () => { dispose?.(); dispose = null; });
}

// Screens that are only loaded when first opened.
export const lazy = (file, name) => async () => (await import(file))[name]();

// ---- New track ----
export function addTrackDialog() {
  const done = (fn) => () => { $('#modal').close(); fn(); };
  const card = (type, title, text, ic, color, fn) => h('button', { class: 'track-type', 'data-type': type, style: `--c:${color}`, onclick: done(fn) },
    icon(ic, 30), h('strong', {}, title), h('span', {}, text));
  const tool = (id, title, ic, color, fn) => h('button', { class: 'tool', 'data-tool': id, onclick: fn },
    h('i', { style: `--c:${color}` }, icon(ic, 26)), h('span', {}, title));
  const splitFile = h('input', {
    type: 'file', id: 'auto-split-file', hidden: true, accept: SOUND_FILES,
    onchange: async (e) => { const file = e.target.files[0]; if (file) (await import('./splitter.js')).splitterScreen({ file }); }
  });
  screen('wide', 'New track', null,
    h('h3', {}, 'Track type'),
    h('div', { class: 'track-types' },
      card('audio', 'Record voice', 'Sing or speak into the mic', 'mic', '#f02d1e', () => addInstrument('audio')),
      card('synth', 'Play instrument', 'Piano, guitar, bass', 'piano', '#1493ff', () => addInstrument('synth')),
      card('drum', 'Make a beat', 'Drum pads', 'drum', '#ff6a13', () => addInstrument('drum')),
      card('sampler', 'Sampler', '16 pads, your sounds', 'sampler', '#b400ff', () => addInstrument('sampler')),
      card('import', 'Import file', 'Audio, MP4, MIDI, project', 'file', '#8592a6', () => $('#file').click()),
      card('split', 'Split a song', 'A song or MP4 into its parts', 'wave', '#22d3e0', () => splitFile.click())),
    splitFile,
    h('h3', {}, 'Tools'),
    h('div', { class: 'tools' },
      tool('tune', 'Autotune', 'tune', '#2f95ff', done(() => {
        const t = app.project.tracks.find((x) => x.type === 'audio') || addInstrument('audio');
        app.trackId = t.id;
        app.clipId = null;
        openPanel('tune');
      })),
      tool('metronome', 'Metronome', 'metronome', '#ffb014', metronomeDialog),
      tool('tuner', 'Tuner', 'tuner', '#1fc16b', tunerDialog),
      tool('mastering', 'Mastering', 'master', '#b400ff', masteringScreen),
      tool('looper', 'Looper', 'looper', '#ff3f8e', looperDialog),
      tool('songstarter', 'SongStarter', 'note', '#1fc16b', lazy('./ideas.js', 'songStarter')),
      tool('beats', 'Beats', 'pads', '#ff6a13', lazy('./ideas.js', 'beatsScreen')),
      tool('splitter', 'Splitter', 'wave', '#2f95ff', lazy('./splitter.js', 'splitterScreen')),
      tool('trainer', 'Voice trainer', 'mic', '#ff3f8e', lazy('./trainer.js', 'voiceTrainer')),
      tool('publish', 'Publish', 'cloud', '#ffb014', lazy('./publish.js', 'publishScreen')),
      tool('community', 'Community', 'people', '#22d3e0', lazy('./community.js', 'communityScreen'))));
}

// ---- Song key ----
export function keyDialog() {
  let { root, scale } = app.project.key;
  const apply = () => { edit(() => { app.project.key = { root, scale }; }); draw(); };
  const body = h('div', { class: 'keys' });
  const chip = (label, on, fn, data) => h('button', { class: `chip${on ? ' on' : ''}`, 'data-root': data, onclick: fn }, label);
  const draw = () => body.replaceChildren(
    h('div', { class: 'chips' }, ...NOTE_NAMES.map((n, i) => chip(n, root === i, () => { root = i; apply(); }, i))),
    h('div', { class: 'chips' },
      chip('Major', root >= 0 && scale === 'major', () => { scale = 'major'; if (root < 0) root = 0; apply(); }),
      chip('Minor', root >= 0 && scale === 'minor', () => { scale = 'minor'; if (root < 0) root = 9; apply(); }),
      chip('No key', root < 0, () => { root = -1; apply(); }, -1)),
    h('p', { class: 'meta' }, 'Pitched loops move to this key when you add them. Vocal tuning snaps to it. The piano roll shades notes outside it.'));
  draw();
  screen('', 'Song key', null, body);
}

// ---- Songs ----
// BandLab has no project file that others can read, so a song moves over track by track.
function bringSongDialog(bring) {
  const tempo = h('input', { type: 'number', id: 'bring-bpm', class: 'field-input', min: 40, max: 240, placeholder: '120' });
  const file = h('input', {
    type: 'file', id: 'bring-files', hidden: true, multiple: true, accept: `${SOUND_FILES},.mid,.midi`,
    onchange: (e) => {
      const files = [...e.target.files];
      if (!files.length) return;
      $('#modal').close();
      bring(files, Number(tempo.value));
    }
  });
  screen('', 'Bring a song from BandLab', null,
    h('p', {}, 'Tapeloft cannot open a BandLab project, but it can take its tracks.'),
    h('ol', { class: 'steps' },
      h('li', {}, 'In BandLab on the web, open your song, then Project, Download, Tracks. Download each track as WAV.'),
      h('li', {}, 'To keep editing notes, export that track from its ⋯ menu as MIDI instead.'),
      h('li', {}, 'Choose all the downloaded files here at once. Each becomes its own track in a new song.')),
    h('div', { class: 'fields' }, h('label', {}, h('span', {}, 'Tempo in BandLab (bpm)'), tempo)),
    h('p', { class: 'meta' }, 'BandLab effects, instruments and automation do not come across as settings you can change.'),
    h('button', { class: 'pill white', id: 'bring-choose', onclick: () => file.click() }, 'Choose the files'),
    file);
}

export async function songsDialog(beforeOpen, bring) {
  await flushSave();
  const saved = (await storage.all('projects')).sort((a, b) => b.updated - a.updated);
  const list = saved.filter((rec) => !rec.deleted);
  const binned = saved.length - list.length;
  const open = async (p) => { close(); await beforeOpen(); await openProject(p); };
  const bin = h('button', { class: 'pill', id: 'bin', hidden: !binned, onclick: async () => (await import('./keep.js')).binScreen(beforeOpen, bring) }, 'Deleted songs');
  const close = screen('', 'Songs', null,
    h('div', { class: 'toolbar' },
      h('button', {
        class: 'pill white', id: 'new-song', onclick: () => {
          const p = newProject();
          p.tracks.push(newTrack('drum', p));
          p.tracks[0].clips.push(newNoteClip(0, 1, [], { length: p.sig, pattern: p.sig }));
          open(p);
        }
      }, 'New song'),
      h('button', { class: 'pill', onclick: () => open(demoProject()) }, 'New demo song'),
      h('button', { class: 'pill', onclick: () => { close(); $('#file').click(); } }, 'Open a file'),
      h('button', { class: 'pill', id: 'bring-song', onclick: () => bringSongDialog(bring) }, 'Coming from BandLab?'),
      h('button', { class: 'pill', id: 'song-history', onclick: lazy('./keep.js', 'historyScreen') }, 'History'),
      h('button', { class: 'pill', id: 'backup', onclick: lazy('./keep.js', 'backupScreen') }, 'Backup'),
      h('button', { class: 'pill', onclick: helpDialog }, 'Help')),
    !storage.persistent && h('p', { class: 'meta' }, 'Browser storage is blocked, so songs last only until you close this tab. Export a project file to keep your work.'),
    ...list.map((rec) => h('div', { class: 'song' },
      h('div', {}, h('strong', {}, rec.name), h('span', {}, `${rec.data.cloud ? 'Shared · ' : ''}${rec.data.tracks.length} tracks · ${new Date(rec.updated).toLocaleString()}`)),
      h('button', { class: 'pill', onclick: () => open(rec.data) }, rec.id === app.project.id ? 'Open now' : 'Open'),
      h('button', { class: 'pill', onclick: () => open({ ...structuredClone(rec.data), id: uid(), name: `${rec.name} copy`, cloud: undefined }) }, 'Copy'),
      rec.id !== app.project.id && h('button', {
        class: 'pill', onclick: async (e) => {
          const item = e.currentTarget.closest('.song');
          await binSong(rec.id);
          item.remove();
          bin.hidden = false;
        }
      }, 'Delete'))),
    bin,
    h('p', { class: 'meta' }, 'Songs save automatically in this browser. A backup keeps them safe outside it.'));
}

export function settingsDialog() {
  const p = app.project;
  const toggle = (label, id, on, fn) => h('label', { class: 'check' }, h('input', { type: 'checkbox', id, checked: on, onchange: fn }), label);
  screen('', 'Settings', null,
    h('div', { class: 'fields' },
      h('label', {}, h('span', {}, 'Tempo (bpm)'), h('input', { type: 'number', class: 'field-input', min: 40, max: 240, value: p.bpm, onchange: (e) => { setTempo(Number(e.target.value)); e.target.value = app.project.bpm; } })),
      h('label', {}, h('span', {}, 'Beats per bar'), h('select', {
        id: 'set-sig', value: p.sig, onchange: (e) => {
          const before = p.sig;
          edit(() => {
            p.sig = Number(e.target.value);
            // A pattern nobody has written in yet stays one bar long.
            for (const t of p.tracks) if (isEmptyTrack(t)) for (const c of t.clips) if (c.length === before && c.pattern === before) c.length = c.pattern = p.sig;
          }, { audio: true });
          const snapBox = $('#snap');
          snapBox.lastElementChild.value = p.sig;
          snapBox.value = app.snap;
        }
      }, ...[2, 3, 4, 5, 6, 7].map((n) => h('option', { value: n }, `${n} / 4`)))),
      h('label', {}, h('span', {}, 'Snap'), h('select', { id: 'snap', value: app.snap, onchange: (e) => { app.snap = Number(e.target.value); refresh(); } },
        ...[[0, 'Off'], [0.25, '1/16'], [0.5, '1/8'], [1, 'Beat'], [p.sig, 'Bar']].map(([v, l]) => h('option', { value: v }, l))))),
    toggle('Metronome', 'set-metronome', p.metronome, () => edit(() => { p.metronome = !p.metronome; })),
    toggle('Count in before recording', 'set-countin', p.countIn, () => edit(() => { p.countIn = !p.countIn; })),
    toggle('Show automation on the timeline', 'set-automation', app.automation, () => { app.automation = !app.automation; refresh(); }),
    slider('Swing', { id: 'swing', min: 0, max: 1, step: 0.05, value: p.swing, format: (v) => `${Math.round(v * 100)}%`, onstart: begin, oninput: (v) => { p.swing = v; }, onend: () => end({ audio: true, render: false }) }),
    slider('Recording delay fix', {
      id: 'rec-offset', min: LEAST, max: MOST, step: 1, value: recordOffset(), format: (v) => `${v} ms`, oninput: (v) => setOffset(v)
    }),
    h('div', { class: 'toolbar' }, h('button', { class: 'pill', id: 'voice-timing', onclick: lazy('./timing.js', 'timingScreen') }, 'Measure it for me')),
    h('p', { class: 'meta' }, 'If your voice lands late or early in the song, let Tapeloft measure the delay of this device.'),
    h('div', { class: 'fields' }, h('label', {}, h('span', {}, 'Playback'), h('select', {
      id: 'set-playback', value: playbackSetting(), onchange: (e) => {
        try { localStorage.setItem('tapeloft.playback', e.target.value); } catch { /* storage blocked */ }
        engine.pause();
        engine.freshenSoon(0);
        refresh();
      }
    }, ...Object.entries(PLAYBACK).map(([id, name]) => h('option', { value: id }, name))))),
    h('p', { class: 'meta' }, 'Smooth renders the song first, so a slow device cannot stutter; a change is heard a moment later. Live makes every sound as it plays.'),
    h('div', { class: 'fields' }, h('label', {}, h('span', {}, 'Audio buffer'), h('select', {
      id: 'set-buffer', value: bufferSetting(), onchange: (e) => {
        try { localStorage.setItem('tapeloft.buffer', e.target.value); } catch { /* storage blocked */ }
        engine.rebuild();
      }
    }, ...Object.entries(BUFFERS).map(([id, b]) => h('option', { value: id }, b.name))))),
    h('p', { class: 'meta' }, 'If playback crackles or stutters, choose the large buffer. The small one makes keys and pads answer quickest.'),
    h('div', { class: 'toolbar' }, h('button', { class: 'pill', onclick: keyDialog }, `Key: ${keyName(p.key)}`),
      h('button', { class: 'pill', id: 'mic-test', onclick: lazy('./mictest.js', 'micTest') }, 'Test microphone'),
      h('button', { class: 'pill', id: 'set-backup', onclick: lazy('./keep.js', 'backupScreen') }, 'Backup'),
      h('button', { class: 'pill', id: 'set-offline', onclick: lazy('./offline.js', 'offlineScreen') }, 'Install and offline'),
      h('button', { class: 'pill', onclick: helpDialog }, 'Help'),
      h('button', { class: 'pill', id: 'about', onclick: lazy('./about.js', 'aboutDialog') }, `About · v${VERSION}`)));
}

export function helpDialog() {
  screen('', 'Help', null,
    h('p', {}, 'On the timeline: drag clips to move them, drag either end to trim or repeat, double-tap an empty lane for a new clip, and drag across the bar numbers to set a loop.'),
    h('p', {}, 'The round automation button draws volume, pan or filter changes over time.'),
    h('dl', { class: 'keys-help' }, ...[
      ['Space', 'Play or pause'], ['Enter', 'Stop, press again to rewind'], ['R', 'Record'], ['L', 'Loop on or off'], ['M', 'Metronome'],
      ['S', 'Split clip at playhead'], ['Delete', 'Delete note or clip'], ['Ctrl+D', 'Duplicate clip'], ['Ctrl+C, Ctrl+V', 'Copy and paste clip'],
      ['Ctrl+Z, Ctrl+Shift+Z', 'Undo and redo'], ['A to ;', 'Play notes while Source is open']
    ].flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));
}

// ---- Export ----
export function exportDialog() {
  const status = h('p', { class: 'meta', role: 'status' });
  const run = (work) => async () => {
    status.textContent = 'Preparing your file…';
    try {
      await work();
      status.textContent = 'File ready.';
    } catch (err) {
      console.warn(err);
      status.textContent = err.code === 'declined' ? 'Download cancelled.' : err.message;
    }
  };
  const name = () => app.project.name || 'song';
  const option = (id, title, text, work) => h('button', { class: 'choice', id, onclick: run(work) }, h('strong', {}, title), h('span', {}, text));
  screen('', 'Export', null,
    option('export-mp3', 'MP3 mix', 'Small file, ready to send or upload.', async () => {
      await saveFile(`${name()}.mp3`, await encodeMp3(await renderMix(app.project, buffers)));
    }),
    option('export-wav', isHosted() ? 'WAV mix (zipped)' : 'WAV mix', 'Full quality, 16-bit stereo.', async () => {
      await saveWav(name(), await renderMix(app.project, buffers));
    }),
    option('export-project', 'Project file', 'Every track and recording, to reopen here or share with a collaborator.', async () => {
      await saveFile(`${name()}.tapeloft.json`, projectFile(app.project, buffers));
    }),
    status);
}

export async function saveWav(name, mix) {
  const wav = encodeWav(mix);
  if (isHosted()) await saveFile(`${name}.zip`, zipOne(`${name}.wav`, wav));
  else await saveFile(`${name}.wav`, new Blob([wav], { type: 'audio/wav' }));
}

// ---- Metronome ----
export function metronomeDialog() {
  let timer = null;
  let next = 0;
  let beat = 0;
  const taps = [];
  const bpm = h('b', { class: 'big' }, String(app.project.bpm));
  const set = (v) => { setTempo(v); bpm.textContent = String(app.project.bpm); };
  const click = (at, accent) => {
    const o = engine.ctx.createOscillator();
    const g = engine.ctx.createGain();
    o.frequency.value = accent ? 1760 : 1100;
    g.gain.setValueAtTime(0.35, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 0.05);
    o.connect(g).connect(engine.ctx.destination);
    o.start(at);
    o.stop(at + 0.06);
  };
  const halt = () => { clearInterval(timer); timer = null; };
  const start = h('button', {
    class: 'pill white', id: 'metro-start', onclick: () => {
      if (timer) { halt(); start.textContent = 'Start'; return; }
      engine.wake();
      next = engine.ctx.currentTime + 0.05;
      beat = 0;
      timer = setInterval(() => {
        while (next < engine.ctx.currentTime + 0.15) {
          click(next, beat++ % app.project.sig === 0);
          next += 60 / app.project.bpm;
        }
      }, 25);
      start.textContent = 'Stop';
    }
  }, 'Start');
  screen('', 'Metronome', halt,
    h('div', { class: 'metro' },
      h('button', { class: 'cbtn', 'aria-label': 'Slower', onclick: () => set(app.project.bpm - 1) }, '−'),
      h('div', {}, bpm, h('span', {}, 'bpm')),
      h('button', { class: 'cbtn', 'aria-label': 'Faster', onclick: () => set(app.project.bpm + 1) }, '+')),
    h('div', { class: 'toolbar center' }, start,
      h('button', {
        class: 'pill', onclick: () => {
          const now = performance.now();
          if (now - taps.at(-1) > 2000) taps.length = 0;
          taps.push(now);
          if (taps.length > 6) taps.shift();
          if (taps.length > 1) set(60000 / ((taps.at(-1) - taps[0]) / (taps.length - 1)));
        }
      }, 'Tap tempo')));
}

// ---- Tuner ----
export function tunerDialog() {
  let stream = null;
  let source = null;
  let raf = 0;
  let closed = false;
  const note = h('b', { class: 'big', id: 'tuner-note' }, '–');
  const cents = h('p', { class: 'meta', role: 'status' }, 'Allow the microphone, then play or sing one note.');
  const needle = h('i');
  screen('', 'Tuner', () => {
    closed = true;
    cancelAnimationFrame(raf);
    source?.disconnect();
    stream?.getTracks().forEach((t) => t.stop());
  }, h('div', { class: 'tuner' }, note, h('div', { class: 'tuner-scale' }, needle), cents));
  (async () => {
    try {
      engine.wake();
      await flushSave();
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (closed) return stream.getTracks().forEach((t) => t.stop());
      source = engine.ctx.createMediaStreamSource(stream);
      const analyser = engine.ctx.createAnalyser();
      analyser.fftSize = 4096;
      source.connect(analyser);
      const data = new Float32Array(analyser.fftSize);
      let last = 0;
      const read = (time) => {
        raf = requestAnimationFrame(read);
        if (time - last < 90) return;
        last = time;
        analyser.getFloatTimeDomainData(data);
        const hz = detectPitch(data, engine.ctx.sampleRate, 0, 2048, { low: 55, high: 1200 });
        if (!hz) return;
        const midi = hzToMidi(hz);
        const near = Math.round(midi);
        const off = Math.round((midi - near) * 100);
        note.textContent = `${NOTE_NAMES[((near % 12) + 12) % 12]}${Math.floor(near / 12) - 1}`;
        needle.style.left = `${50 + clamp(off, -50, 50)}%`;
        needle.classList.toggle('good', Math.abs(off) <= 5);
        cents.textContent = `${hz.toFixed(1)} Hz, ${Math.abs(off) <= 5 ? 'in tune' : `${Math.abs(off)} cents ${off < 0 ? 'flat' : 'sharp'}`}`;
      };
      raf = requestAnimationFrame(read);
    } catch (err) {
      cents.textContent = err.name === 'NotAllowedError' ? 'Microphone access was not given.' : 'No microphone could be opened.';
    }
  })();
}

// ---- Looper ----
export function looperDialog() {
  screen('full', 'Looper', stopLooper, looperView());
}

// ---- Mastering ----
const clockText = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const PRESET_ICONS = { off: 'close', universal: 'note', fire: 'wave', clarity: 'feather', tape: 'sampler', warm: 'volume', bass: 'drum', natural: 'feather', punch: 'drum', cinematic: 'wave', spatial: 'mixer', vocal: 'mic' };

export async function masteringScreen() {
  const project = app.project;
  const master = () => project.master;
  let raw = null;
  let source = null;
  let chain = null;
  let original = false;
  let at = 0;
  let began = 0;
  let raf = 0;
  const trim = [0, 1];
  const status = h('p', { class: 'meta', role: 'status' }, 'Mixing your song…');
  const body = h('div', { class: 'mastering' }, h('h3', {}, project.name), status);

  const stop = () => {
    if (source) {
      source.onended = null;
      at = position();
      source.stop();
      source.disconnect();
      source = null;
    }
    cancelAnimationFrame(raf);
  };
  screen('full', 'Mastering', () => stop(), body);
  engine.quiet();
  try {
    raw = await renderMix({ ...project, master: { preset: 'off', intensity: 0.5, gain: 0, vol: 1 } }, buffers);
  } catch (err) {
    status.textContent = err.message;
    return;
  }
  if (!body.isConnected) return;

  const position = () => (source ? Math.min(raw.duration * trim[1], at + engine.ctx.currentTime - began) : at);
  const canvas = h('canvas', { width: 800, height: 90 });
  const head = h('i', { class: 'preview-head' });
  const times = h('div', { class: 'trim-times' }, h('span', {}), h('span', { class: 'now' }), h('span', {}));
  const paint = () => {
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, 800, 90);
    g.fillStyle = original ? '#8b929c' : MASTER_PRESETS[master().preset].color;
    drawWave(g, raw, { width: 800, height: 90 });
    g.fillStyle = 'rgb(0 0 0 / .65)';
    g.fillRect(0, 0, trim[0] * 800, 90);
    g.fillRect(trim[1] * 800, 0, 800, 90);
    times.children[0].textContent = clockText(trim[0] * raw.duration);
    times.children[1].textContent = clockText(position());
    times.children[2].textContent = clockText(trim[1] * raw.duration);
    head.style.left = `${(position() / raw.duration) * 100}%`;
  };
  const apply = () => {
    if (!chain) return;
    chain.set(original ? { preset: 'off', gain: 0, intensity: 0 } : master(), { volume: original || master().off ? 1 : master().vol });
  };
  const playButton = h('button', { class: 'round', id: 'master-play', 'aria-label': 'Play preview' }, icon('play', 20));
  const setPlayIcon = () => playButton.replaceChildren(icon(source ? 'pause' : 'play', 20));
  const play = () => {
    engine.wake();
    if (!chain) {
      chain = createMaster(engine.ctx);
      chain.output.connect(limiterNode(engine.ctx)).connect(engine.ctx.destination);
    }
    apply();
    const from = at < raw.duration * trim[0] || at >= raw.duration * trim[1] - 0.05 ? raw.duration * trim[0] : at;
    source = engine.ctx.createBufferSource();
    source.buffer = raw;
    source.connect(chain.input);
    at = from;
    began = engine.ctx.currentTime;
    source.start(0, from, raw.duration * trim[1] - from);
    source.onended = () => { source = null; at = raw.duration * trim[0]; cancelAnimationFrame(raf); setPlayIcon(); paint(); };
    const loop = () => { paint(); raf = requestAnimationFrame(loop); };
    loop();
    setPlayIcon();
  };
  playButton.addEventListener('click', () => {
    if (source) { stop(); setPlayIcon(); paint(); } else play();
  });

  const gainText = (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)} dB`;
  const gainOut = h('output', {}, gainText(master().gain));
  const gain = h('input', {
    type: 'range', id: 'master-gain', min: -12, max: 12, step: 0.5, value: master().gain, 'aria-label': 'Input gain',
    oninput: (e) => { begin(); master().gain = Number(e.target.value); gainOut.textContent = gainText(master().gain); engine.sync(); apply(); },
    onchange: () => end({ render: false })
  });
  const auto = () => {
    let peak = 0;
    for (let ch = 0; ch < raw.numberOfChannels; ch++) for (const v of raw.getChannelData(ch)) peak = Math.max(peak, Math.abs(v));
    edit(() => { master().gain = peak ? clamp(Math.round((-3 - 20 * Math.log10(peak)) * 2) / 2, -12, 12) : 0; });
    gain.value = master().gain;
    gainOut.textContent = gainText(master().gain);
    apply();
  };
  const tiles = h('div', { class: 'master-presets' });
  const drawTiles = () => tiles.replaceChildren(...Object.entries(MASTER_PRESETS).map(([id, m]) => h('button', {
    class: `master-preset${master().preset === id ? ' on' : ''}`, 'data-master': id, style: `--c:${m.color}`,
    onclick: () => { edit(() => { master().preset = id; }); drawTiles(); apply(); paint(); }
  }, icon(PRESET_ICONS[id], 24), h('span', {}, m.name))));
  const ab = h('div', { class: 'segmented ab' });
  const drawAb = () => ab.replaceChildren(...[['Original', true], ['Mastered', false]].map(([label, value]) => h('button', {
    'aria-selected': String(original === value), onclick: () => { original = value; drawAb(); apply(); paint(); }
  }, label)));

  const wave = h('div', { class: 'preview-wave' }, canvas, head,
    ...[0, 1].map((side) => h('input', {
      type: 'range', class: 'trim', min: 0, max: 1, step: 0.001, value: trim[side], 'aria-label': side ? 'End of export' : 'Start of export',
      id: side ? 'trim-end' : 'trim-start',
      oninput: (e) => {
        const playing = !!source;
        stop();
        trim[side] = side ? Math.max(Number(e.target.value), trim[0] + 0.02) : Math.min(Number(e.target.value), trim[1] - 0.02);
        e.target.value = trim[side];
        at = trim[0] * raw.duration;
        if (playing) setPlayIcon();
        paint();
      }
    })));

  const exportAs = async (format) => {
    status.textContent = 'Preparing your file…';
    try {
      const mix = await renderMix(project, buffers);
      const from = Math.round(trim[0] * mix.length);
      const length = Math.max(1, Math.round(trim[1] * mix.length) - from);
      const cut = new AudioBuffer({ length, numberOfChannels: mix.numberOfChannels, sampleRate: mix.sampleRate });
      for (let ch = 0; ch < mix.numberOfChannels; ch++) cut.copyToChannel(mix.getChannelData(ch).subarray(from, from + length), ch);
      const name = `${project.name || 'song'} (master)`;
      if (format === 'mp3') await saveFile(`${name}.mp3`, await encodeMp3(cut));
      else await saveWav(name, cut);
      status.textContent = 'File ready.';
    } catch (err) {
      console.warn(err);
      status.textContent = err.code === 'declined' ? 'Download cancelled.' : err.message;
    }
  };

  // Three-band EQ after the preset.
  const eqRow = h('div', { class: 'master-eq' });
  const setEq = (band, v) => { master().eq = { low: 0, mid: 0, high: 0, ...master().eq, [band]: v }; engine.sync(); apply(); };
  const drawEq = () => eqRow.replaceChildren(h('h4', {}, 'EQ'), ...['low', 'mid', 'high'].map((band) => slider(band[0].toUpperCase() + band.slice(1), {
    id: `master-eq-${band}`, min: -9, max: 9, step: 0.5, value: master().eq?.[band] || 0, format: gainText,
    onstart: begin, oninput: (v) => setEq(band, v), onend: () => end({ render: false })
  })));
  const redraw = () => {
    drawTiles();
    drawEq();
    gain.value = master().gain;
    gainOut.textContent = gainText(master().gain);
    power.setAttribute('aria-checked', String(!master().off));
    const intensity = body.querySelector('#intensity');
    if (intensity) intensity.value = master().intensity;
    apply();
    paint();
  };
  const power = h('button', {
    class: 'switch', role: 'switch', id: 'master-power', 'aria-label': 'Mastering on', 'aria-checked': String(!master().off),
    onclick: () => { edit(() => { master().off = !master().off; }); redraw(); }
  }, h('i'));
  const reset = h('button', {
    class: 'pill small', id: 'master-reset',
    onclick: () => { edit(() => Object.assign(master(), { preset: 'off', intensity: 0.5, gain: 0, eq: { low: 0, mid: 0, high: 0 }, off: false })); redraw(); }
  }, 'Reset');

  // Reference matching: move gain and EQ toward the tone and loudness of a track you like.
  const referenceFile = h('input', {
    type: 'file', accept: SOUND_FILES, hidden: true, id: 'reference-file',
    onchange: async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      status.textContent = `Listening to ${file.name}…`;
      try {
        const reference = analyseTone(await readSound(file));
        const mine = analyseTone(raw);
        const db = (a, b) => 10 * Math.log10((a + 1e-6) / (b + 1e-6));
        const half = (v, limit) => Math.round(clamp(v, -limit, limit) * 2) / 2;
        const [low, mid, high] = reference.bands.map((b, i) => half(db(b, mine.bands[i]) * 0.6, 9));
        edit(() => Object.assign(master(), {
          preset: 'universal', intensity: 0.35, off: false, eq: { low, mid, high },
          gain: half(20 * Math.log10((reference.rms + 1e-6) / (mine.rms + 1e-6)) - 2, 12)
        }));
        redraw();
        status.textContent = `Matched toward ${file.name}. Compare Original and Mastered, and adjust by ear.`;
      } catch {
        status.textContent = `Could not read ${file.name}. Use WAV, MP3, OGG or M4A.`;
      }
    }
  });

  status.textContent = 'These settings apply to the song as you hear it and as you export it.';
  drawTiles();
  drawEq();
  drawAb();
  body.replaceChildren(
    h('h3', {}, project.name),
    h('div', { class: 'master-bar' }, power, h('span', {}, 'Mastering'),
      h('button', { class: 'pill small', id: 'reference', onclick: () => referenceFile.click() }, 'Match a reference'), reset, referenceFile),
    h('div', { class: 'gain-row' }, h('label', {}, h('span', {}, 'Input gain ', gainOut), gain), h('button', { class: 'pill', id: 'master-auto', onclick: auto }, 'Auto')),
    ab,
    tiles,
    h('div', { class: 'intensity' }, slider('Intensity', {
      id: 'intensity', min: 0, max: 1, step: 0.05, value: master().intensity, format: (v) => (v < 0.34 ? 'Light' : v > 0.66 ? 'Heavy' : 'Normal'),
      onstart: begin, oninput: (v) => { master().intensity = v; engine.sync(); apply(); }, onend: () => end({ render: false })
    }), h('div', { class: 'ticks' }, h('span', {}, 'Light'), h('span', {}, 'Normal'), h('span', {}, 'Heavy'))),
    eqRow,
    h('div', { class: 'preview' }, playButton, h('div', {}, wave, times)),
    h('div', { class: 'toolbar center' },
      h('button', { class: 'pill white', id: 'master-mp3', onclick: () => exportAs('mp3') }, 'Export MP3'),
      h('button', { class: 'pill', id: 'master-wav', onclick: () => exportAs('wav') }, 'Export WAV')),
    status);
  paint();
}
