// Splitter: pull a song apart into stems, practise with it (speed, pitch, loop), then use the parts.
import { newTrack, uid } from './model.js';
import { app, engine, buffers, edit, storeAudio } from './app.js';
import { separate, stretch, transpose, channelsOf, toBuffer, STEMS } from './dsp.js';
import { encodeWav, zipFiles, saveFile } from './files.js';
import { screen } from './screens.js';
import { h, $ } from './dom.js';
import { icon } from './icons.js';
import { drawWave } from './timeline.js';

const LIMIT = 10 * 60;
let song = null; // { name, stems: AudioBuffer[] } — kept while the app is open.

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function splitterScreen() {
  const body = h('div', { class: 'splitter' });
  let playing = [];
  let gains = [];
  let shown = song?.stems || [];
  let at = 0;
  let began = 0;
  let raf = 0;
  let speed = 1;
  let pitch = 0;
  let looping = false;
  let busy = false;
  let alive = true;
  const level = STEMS.map(() => ({ vol: 1, mute: false, solo: false }));

  const position = () => (playing.length ? (at + engine.ctx.currentTime - began) % (shown[0].duration || 1) : at);
  const stop = () => {
    at = position();
    playing.forEach((s) => { s.onended = null; s.stop(); });
    playing = [];
    cancelAnimationFrame(raf);
  };
  screen('full', 'Splitter', () => { alive = false; stop(); gains.forEach((g) => g.disconnect()); }, body);

  const applyLevels = () => {
    const solo = level.some((l) => l.solo);
    gains.forEach((g, i) => g.gain.setTargetAtTime(!level[i].mute && (!solo || level[i].solo) ? level[i].vol : 0, engine.ctx.currentTime, 0.01));
  };

  const songsAudio = () => app.project.tracks.flatMap((t) => t.clips.filter((c) => c.type === 'audio' && buffers.has(c.audioId))
    .map((c) => ({ c, label: `${t.name}: ${c.name}` })));

  async function split(source, name) {
    if (busy) return;
    if (source.duration > LIMIT) return pick('That recording is longer than 10 minutes. Trim it first.');
    busy = true;
    const bar = h('progress', { max: 1, value: 0 });
    const percent = h('p', { class: 'meta', role: 'status' }, 'Separating…');
    body.replaceChildren(h('div', { class: 'progress-box' }, h('h3', {}, name), bar, percent));
    try {
      const stems = await separate(source, (p) => {
        if (!alive) throw new Error('closed');
        bar.value = p;
        percent.textContent = `Separating… ${Math.round(p * 100)}%`;
      });
      song = { name, stems };
      shown = stems;
      speed = 1;
      pitch = 0;
      at = 0;
      show();
    } catch (err) {
      if (alive) { console.warn(err); pick('Could not separate that recording.'); }
    } finally {
      busy = false;
    }
  }

  function pick(message) {
    const file = h('input', {
      type: 'file', accept: 'audio/*', hidden: true, id: 'split-file',
      onchange: async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        try {
          const buffer = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await f.arrayBuffer());
          split(buffer, f.name.replace(/\.[^.]+$/, ''));
        } catch {
          pick(`Could not read ${f.name}. Use WAV, MP3, OGG or M4A.`);
        }
      }
    });
    const mine = songsAudio();
    body.replaceChildren(
      h('p', { class: 'meta' }, 'Splits a recording into vocals, drums, bass and the rest. It works by analysing the sound, without a trained model, so expect some bleed between parts.'),
      message ? h('p', { class: 'meta', role: 'alert' }, message) : '',
      h('div', { class: 'toolbar center' },
        h('button', { class: 'pill white', id: 'split-import', onclick: () => file.click() }, icon('file', 16), 'Import a song'),
        app.project.tracks.some((t) => t.clips.length) && h('button', {
          class: 'pill', id: 'split-mix', onclick: async () => {
            const { renderMix } = await import('./engine.js');
            split(await renderMix(app.project, buffers), app.project.name);
          }
        }, 'Split the open song')),
      mine.length ? h('div', { class: 'choices' }, ...mine.map(({ c, label }) => h('button', {
        class: 'choice', onclick: () => {
          const whole = buffers.get(c.audioId);
          const from = Math.round(c.offset * whole.sampleRate);
          const to = from + Math.round(c.dur * whole.sampleRate);
          split(toBuffer(channelsOf(whole).map((d) => d.slice(from, to)), whole.sampleRate), c.name);
        }
      }, h('strong', {}, label), h('span', {}, clock(c.dur))))) : '',
      file);
  }

  function show() {
    engine.wake();
    engine.pause();
    gains.forEach((g) => g.disconnect());
    gains = STEMS.map(() => { const g = engine.ctx.createGain(); g.connect(engine.ctx.destination); return g; });
    applyLevels();
    const time = h('span', { class: 'meta' }, '0:00');
    const seek = h('input', { type: 'range', min: 0, max: 1, step: 0.001, value: 0, 'aria-label': 'Position', id: 'split-seek' });
    const playButton = h('button', { class: 'round', id: 'split-play', 'aria-label': 'Play' }, icon('play', 20));
    const status = h('p', { class: 'meta', role: 'status' });
    const paint = () => {
      const p = position();
      seek.value = p / shown[0].duration;
      time.textContent = `${clock(p)} / ${clock(shown[0].duration)}`;
    };
    const playIcon = () => playButton.replaceChildren(icon(playing.length ? 'pause' : 'play', 20));
    const play = () => {
      engine.wake();
      if (at >= shown[0].duration - 0.05) at = 0;
      began = engine.ctx.currentTime + 0.05;
      playing = shown.map((buffer, i) => {
        const source = engine.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = looping;
        source.connect(gains[i]);
        source.start(began, at);
        return source;
      });
      playing[0].onended = () => { playing = []; at = 0; cancelAnimationFrame(raf); playIcon(); paint(); };
      const loop = () => { paint(); raf = requestAnimationFrame(loop); };
      loop();
      playIcon();
    };
    const restart = (change) => {
      const was = !!playing.length;
      stop();
      change();
      if (was) play();
      else { playIcon(); paint(); }
    };
    playButton.addEventListener('click', () => { if (playing.length) { stop(); playIcon(); paint(); } else play(); });
    seek.addEventListener('input', () => restart(() => { at = Number(seek.value) * shown[0].duration; }));

    // Speed and pitch are rendered into new copies of the stems.
    const render = async () => {
      if (busy) return;
      busy = true;
      stop();
      playIcon();
      const fraction = at / shown[0].duration;
      status.textContent = 'Preparing speed and pitch…';
      body.querySelectorAll('select, .splitter button').forEach((el) => { el.disabled = true; });
      const out = [];
      for (const stem of song.stems) out.push(await stretch(await transpose(stem, pitch), 1 / speed));
      busy = false;
      if (!alive) return;
      shown = out;
      at = fraction * out[0].duration;
      body.querySelectorAll('select, .splitter button').forEach((el) => { el.disabled = false; });
      status.textContent = '';
      paint();
    };

    const rows = STEMS.map((stem, i) => {
      const wave = h('canvas', { class: 'wave', width: 600, height: 44 });
      const g = wave.getContext('2d');
      g.fillStyle = stem.color;
      drawWave(g, song.stems[i], { width: 600, height: 44 });
      const toggle = (key, label) => h('button', {
        class: 'ms', 'aria-pressed': String(level[i][key]), 'aria-label': `${label} ${stem.name}`,
        onclick: (e) => { level[i][key] = !level[i][key]; e.currentTarget.setAttribute('aria-pressed', String(level[i][key])); applyLevels(); }
      }, label[0]);
      return h('div', { class: 'stem', 'data-stem': stem.id, style: `--c:${stem.color}` },
        h('strong', {}, stem.name), toggle('mute', 'Mute'), toggle('solo', 'Solo'),
        h('input', { type: 'range', min: 0, max: 1.5, step: 0.01, value: level[i].vol, 'aria-label': `${stem.name} volume`, oninput: (e) => { level[i].vol = Number(e.target.value); applyLevels(); } }),
        wave);
    });

    const select = (label, id, value, options, on) => h('label', { class: 'field' }, label,
      h('select', { id, value, onchange: (e) => on(Number(e.target.value)) }, ...options.map(([v, text]) => h('option', { value: v }, text))));

    body.replaceChildren(
      h('h3', {}, song.name),
      ...rows,
      h('div', { class: 'transport-row' }, playButton, seek, time),
      h('div', { class: 'toolbar center' },
        select('Speed', 'split-speed', speed, [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.5].map((v) => [v, `${v.toFixed(2)}x`]), (v) => { speed = v; render(); }),
        select('Pitch', 'split-pitch', pitch, Array.from({ length: 13 }, (_, i) => i - 6).map((v) => [v, `${v > 0 ? '+' : ''}${v} st`]), (v) => { pitch = v; render(); }),
        h('button', { class: 'pill', id: 'split-loop', 'aria-pressed': String(looping), onclick: (e) => { restart(() => { looping = !looping; }); e.currentTarget.setAttribute('aria-pressed', String(looping)); } }, icon('loop', 16), 'Loop')),
      status,
      h('div', { class: 'toolbar center' },
        h('button', {
          class: 'pill white', id: 'split-open', onclick: async () => {
            status.textContent = 'Adding the stems as tracks…';
            const ids = [];
            for (const buffer of shown) { const id = uid(); await storeAudio(id, buffer); ids.push(id); }
            edit(() => {
              STEMS.forEach((stem, i) => {
                const t = newTrack('audio', app.project, { name: stem.name, color: stem.color, vol: 0.85 });
                t.clips.push({ id: uid(), type: 'audio', name: `${song.name} · ${stem.name}`, start: 0, audioId: ids[i], offset: 0, dur: shown[i].duration, gain: 1, fadeIn: 0, fadeOut: 0 });
                app.project.tracks.push(t);
                app.trackId = t.id;
                app.clipId = t.clips[0].id;
              });
            }, { audio: true });
            $('#modal').close();
          }
        }, 'Open in Studio'),
        h('button', {
          class: 'pill', id: 'split-download', onclick: async () => {
            status.textContent = 'Preparing your download…';
            try {
              await saveFile(`${song.name} stems.zip`, zipFiles(STEMS.map((stem, i) => [`${song.name} - ${stem.name}.wav`, encodeWav(shown[i])])));
              status.textContent = 'File ready.';
            } catch (err) {
              status.textContent = err.code === 'declined' ? 'Download cancelled.' : err.message;
            }
          }
        }, 'Download stems'),
        h('button', { class: 'pill', id: 'split-new', onclick: () => { stop(); song = null; pick(); } }, 'Import new song')));
    paint();
  }

  if (song) show();
  else pick();
}
