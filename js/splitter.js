// Splitter: pull a song apart into stems, practise with it (speed, pitch, loop), then use the parts.
import { BAR, newTrack, uid } from './model.js';
import { app, engine, buffers, edit, storeAudio } from './app.js';
import { separate, stretch, transpose, channelsOf, toBuffer, STEMS } from './dsp.js';
import { encodeWav, zipFiles, saveFile } from './files.js';
import * as ai from './ai/split.js';
import { screen } from './screens.js';
import { h, $, toast } from './dom.js';
import { icon } from './icons.js';
import { drawWave, isPhone } from './timeline.js';
import { readSound, SOUND_FILES } from './media.js';
import { splitDrums, splitVoices, DRUM_PARTS, VOICE_PARTS } from './finer.js';
import { findBeat, phrases } from './listen.js';
import { splitPrefs, setSplitPrefs } from './split-prefs.js';

const LIMIT = 10 * 60;
let song = null; // { name, parts: [{ id, name, color, buffer }], missing, beat, from } — kept while the app is open.
let method = null; // 'ai' or 'quick'

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const PARTS = {
  2: ['Voice + music', 'The voice, and everything else: for karaoke or a new beat under a voice.'],
  4: ['4 parts', 'Vocals, drums, bass and the rest.'],
  7: ['7 parts', 'Also lead and backing vocals, and kick, snare and cymbals.']
};

const added = (buffers) => {
  const channels = [0, 1].map((ch) => {
    const out = new Float32Array(buffers[0].length);
    for (const b of buffers) { const data = b.getChannelData(Math.min(ch, b.numberOfChannels - 1)); for (let i = 0; i < out.length; i++) out[i] += data[i]; }
    return out;
  });
  return toBuffer(channels, buffers[0].sampleRate);
};

// Turns the four stems into the parts asked for, leaving out what the song does not have.
async function makeParts(stems, wanted, step) {
  const four = STEMS.map((stem, i) => ({ ...stem, buffer: stems[i] }));
  let parts = four;
  if (wanted === '2') parts = [four[0], { id: 'music', name: 'Music', color: '#1fc16b', buffer: added(stems.slice(1)) }];
  if (wanted === '7') {
    const voices = await splitVoices(stems[0], (p) => step(p, 'Separating the voices…'));
    const drums = await splitDrums(stems[1], (p) => step(p, 'Separating the drums…'));
    parts = [...VOICE_PARTS.map((v, i) => ({ ...v, buffer: voices[i] })), ...DRUM_PARTS.map((d, i) => ({ ...d, buffer: drums[i] })), four[2], four[3]];
  }
  const heard = parts.filter((p) => phrases(p.buffer).length);
  return { parts: heard.length ? heard : parts, missing: heard.length ? parts.filter((p) => !heard.includes(p)).map((p) => p.name.toLowerCase()) : [] };
}

// Put the parts on tracks. Returns what to tell the person.
async function addTracks({ parts, name, beat, from }, speed = 1) {
  const ids = [];
  for (const p of parts) { const id = uid(); await storeAudio(id, p.buffer); ids.push(id); }
  const p = app.project;
  const home = from?.clip && p.tracks.find((t) => t.clips.includes(from.clip));
  // Alone in the song, so the song may take its tempo and line its bars up with the beat.
  const alone = !from?.mix && p.tracks.every((t) => t.clips.every((c) => c === from?.clip));
  const { tidy } = splitPrefs();
  const quietened = home && home.clips.length === 1;
  let bpm = 0;
  edit(() => {
    let start = from?.mix ? 0 : from?.clip ? from.clip.start : Math.floor(engine.now() / BAR + 0.001) * BAR;
    if (alone && beat) {
      bpm = Math.max(40, Math.min(240, Math.round(beat.bpm * speed * 10) / 10));
      p.bpm = bpm;
      const late = ((beat.firstBeat / speed) * bpm) / 60;
      start = late > 0.03 && late < 0.97 ? 1 - late : 0;
    }
    if (quietened) home.mute = true;
    parts.forEach((part, i) => {
      const t = newTrack('audio', p, { name: part.name, color: part.color, vol: 0.85 });
      const pieces = tidy ? phrases(part.buffer) : [];
      for (const [a, b] of pieces.length ? pieces : [[0, part.buffer.duration]]) {
        const fade = pieces.length ? 0.02 : 0;
        t.clips.push({ id: uid(), type: 'audio', name: `${name} · ${part.name}`, start: start + (a * p.bpm) / 60, audioId: ids[i], offset: a, dur: b - a, gain: 1, fadeIn: fade, fadeOut: fade });
      }
      p.tracks.push(t);
      app.trackId = t.id;
      app.clipId = t.clips[0].id;
    });
  }, { audio: true });
  return `Split “${name}” into ${parts.length} track${parts.length > 1 ? 's' : ''}${bpm ? `, and set the tempo to ${bpm} bpm` : ''}.${home ? (quietened ? ' The original is muted.' : ' Turn the original down, or you will hear both.') : ''}`;
}

// With `file`, or `buffer` and `name`, it splits at once and puts the parts on tracks by itself.
export function splitterScreen({ file: given, buffer: sound, name: title, clip = null } = {}) {
  const auto = !!(given || sound);
  const body = h('div', { class: 'splitter' });
  let playing = [];
  let gains = [];
  let shown = song?.parts.map((p) => p.buffer) || [];
  let at = 0;
  let began = 0;
  let raf = 0;
  let speed = 1;
  let pitch = 0;
  let looping = false;
  let busy = false;
  let alive = true;
  let level = shown.map(() => ({ vol: 1, mute: false, solo: false }));

  const position = () => (playing.length ? (at + engine.ctx.currentTime - began) % (shown[0].duration || 1) : at);
  const stop = () => {
    at = position();
    playing.forEach((s) => { s.onended = null; s.stop(); });
    playing = [];
    cancelAnimationFrame(raf);
  };
  screen('full', 'Splitter', () => { alive = false; stop(); gains.forEach((g) => g.disconnect()); if (busy) ai.cancel(); }, body);
  // The model is slow on a phone and may need more memory than it has, so there it is a choice.
  method ||= splitPrefs().method || (isPhone.matches ? 'quick' : 'ai');
  if (!ai.available()) method = 'quick';

  const applyLevels = () => {
    const solo = level.some((l) => l.solo);
    gains.forEach((g, i) => g.gain.setTargetAtTime(!level[i].mute && (!solo || level[i].solo) ? level[i].vol : 0, engine.ctx.currentTime, 0.01));
  };

  const songsAudio = () => app.project.tracks.flatMap((t) => t.clips.filter((c) => c.type === 'audio' && buffers.has(c.audioId))
    .map((c) => ({ c, label: `${t.name}: ${c.name}` })));

  async function split(source, name, from = null) {
    if (busy) return;
    if (source.duration > LIMIT) return pick('That recording is longer than 10 minutes. Trim it first.');
    busy = true;
    const bar = h('progress', { max: 1, value: 0 });
    const percent = h('p', { class: 'meta', role: 'status' }, 'Separating…');
    let cancelled = false;
    body.replaceChildren(h('div', { class: 'progress-box' }, h('h3', {}, name), bar, percent,
      method === 'ai' && h('p', { class: 'meta' }, 'Keep this window open until it finishes.'),
      method === 'ai' && h('button', { class: 'pill', id: 'split-cancel', onclick: () => { cancelled = true; ai.cancel(); busy = false; pick(); } }, 'Cancel'),
      method === 'ai' && h('button', { class: 'pill', id: 'split-faster', onclick: () => { cancelled = true; ai.cancel(); busy = false; method = 'quick'; split(source, name, from); } }, 'Use the quick split instead')));
    const step = (p, text) => {
      if (!alive) throw new Error('closed');
      bar.value = p;
      percent.textContent = `${text} ${Math.round(p * 100)}%`;
    };
    try {
      let stems;
      if (method === 'ai') {
        let began = 0;
        stems = await ai.aiSeparate(source, (s) => {
          if (!alive) return;
          if (s.type === 'download') step(s.progress, 'Downloading the model…');
          else if (s.type === 'starting') { began = performance.now() / 1000; bar.removeAttribute('value'); percent.textContent = 'Starting the model…'; }
          else {
            const left = ((performance.now() / 1000 - began) / Math.max(s.progress, 0.01)) * (1 - s.progress);
            step(s.progress, `Separating${s.gpu ? ' on the graphics card' : ''}…`);
            if (s.progress > 0.05 && left > 20) percent.textContent += `, about ${left > 90 ? `${Math.round(left / 60)} min` : `${Math.round(left)} s`} left`;
          }
        });
      } else {
        stems = await separate(source, (p) => step(p, 'Separating…'));
      }
      if (cancelled || !alive) return;
      if (!bar.hasAttribute('value')) bar.value = 0;
      const { parts, missing } = await makeParts(stems, splitPrefs().parts, step);
      percent.textContent = 'Finding the beat…';
      const beat = await findBeat(source).catch(() => null);
      if (cancelled || !alive) return;
      song = { name, parts, missing, method, beat, from };
      if (auto) {
        percent.textContent = 'Adding the parts as tracks…';
        const message = await addTracks(song);
        busy = false;
        song = null; // done with: the splitter opens ready for another
        $('#modal').close();
        toast(message + (missing.length ? ` No ${missing.join(' or ')} heard.` : ''));
        return;
      }
      shown = parts.map((p) => p.buffer);
      level = shown.map(() => ({ vol: 1, mute: false, solo: false }));
      speed = 1;
      pitch = 0;
      at = 0;
      show();
    } catch (err) {
      if (alive && !cancelled) {
        console.warn(err);
        pick(method === 'ai' ? `The AI model could not finish: ${err.message} Try again, or use the quick split.` : 'Could not separate that recording.');
      }
    } finally {
      if (!cancelled) busy = false;
    }
  }

  const option = (id, label, text) => h('label', { class: 'split-option' },
    h('input', { type: 'checkbox', id: `split-${id}`, checked: splitPrefs()[id], onchange: (e) => setSplitPrefs({ [id]: e.target.checked }) }),
    h('span', {}, h('b', {}, label), h('small', {}, text)));

  function pick(message) {
    const file = h('input', {
      type: 'file', accept: SOUND_FILES, hidden: true, id: 'split-file',
      onchange: async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        try {
          split(await readSound(f), f.name.replace(/\.[^.]+$/, ''));
        } catch (err) {
          pick(err.friendly ? err.message : `Could not read ${f.name}. Use WAV, MP3, OGG, M4A or MP4.`);
        }
      }
    });
    const mine = songsAudio();
    const note = h('p', { class: 'meta', id: 'split-note' });
    const describeMethod = async () => {
      if (method === 'quick') {
        note.textContent = 'Quick split analyses the sound without a model. It takes seconds, but the parts bleed into each other.';
        return;
      }
      const ready = await ai.downloaded();
      note.textContent = `A trained model (Demucs) separates far more cleanly, on your own device. ${ready ? 'The model is already downloaded.' : 'It downloads 172 MB the first time.'} Expect a few minutes per song; a computer is much faster than a phone.`;
    };
    const choose = ai.available() && h('div', { class: 'chips' }, ...[['ai', 'AI model'], ['quick', 'Quick']].map(([id, label]) => h('button', {
      class: `chip${method === id ? ' on' : ''}`, 'aria-pressed': String(method === id), 'data-method': id,
      onclick: () => { method = id; setSplitPrefs({ method }); pick(); }
    }, label)));
    describeMethod();
    body.replaceChildren(
      h('p', { class: 'meta' }, 'Splits a song, or the sound of an MP4 video, into its parts.'),
      h('div', { class: 'chips' }, ...Object.entries(PARTS).map(([id, [label]]) => h('button', {
        class: `chip${splitPrefs().parts === id ? ' on' : ''}`, 'aria-pressed': String(splitPrefs().parts === id), 'data-parts': id,
        onclick: () => { setSplitPrefs({ parts: id }); pick(); }
      }, label))),
      h('p', { class: 'meta' }, PARTS[splitPrefs().parts][1]),
      choose || '',
      note,
      message ? h('p', { class: 'meta', role: 'alert' }, message) : '',
      h('div', { class: 'toolbar center' },
        h('button', { class: 'pill white', id: 'split-import', onclick: () => file.click() }, icon('file', 16), 'Import a song'),
        app.project.tracks.some((t) => t.clips.length) && h('button', {
          class: 'pill', id: 'split-mix', onclick: async () => {
            const { renderMix } = await import('./engine.js');
            split(await renderMix(app.project, buffers), app.project.name, { mix: true });
          }
        }, 'Split the open song')),
      h('div', { class: 'split-options' },
        option('auto', 'Split every song I import', 'New imports go straight to separate tracks.'),
        option('tidy', 'Cut out the silent parts', 'Set the tempo first: changing it later moves the pieces.')),
      mine.length ? h('div', { class: 'choices' }, ...mine.map(({ c, label }) => h('button', {
        class: 'choice', onclick: () => {
          const whole = buffers.get(c.audioId);
          const from = Math.round(c.offset * whole.sampleRate);
          const to = from + Math.round(c.dur * whole.sampleRate);
          split(toBuffer(channelsOf(whole).map((d) => d.slice(from, to)), whole.sampleRate), c.name, { clip: c });
        }
      }, h('strong', {}, label), h('span', {}, clock(c.dur))))) : '',
      file);
  }

  function show() {
    engine.wake();
    engine.quiet();
    gains.forEach((g) => g.disconnect());
    gains = shown.map(() => { const g = engine.ctx.createGain(); g.connect(engine.ctx.destination); return g; });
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
      for (const { buffer: stem } of song.parts) out.push(await stretch(await transpose(stem, pitch), 1 / speed));
      busy = false;
      if (!alive) return;
      shown = out;
      at = fraction * out[0].duration;
      body.querySelectorAll('select, .splitter button').forEach((el) => { el.disabled = false; });
      status.textContent = '';
      paint();
    };

    const rows = song.parts.map((stem, i) => {
      const wave = h('canvas', { class: 'wave', width: 600, height: 44 });
      const g = wave.getContext('2d');
      g.fillStyle = stem.color;
      drawWave(g, stem.buffer, { width: 600, height: 44 });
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
      h('p', { class: 'meta' }, `${song.method === 'ai' ? 'Separated by the AI model.' : 'Separated with the quick split.'}${song.beat ? ` ${song.beat.bpm} bpm.` : ''}${song.missing.length ? ` No ${song.missing.join(' or ')} heard.` : ''}`),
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
            const message = await addTracks({ ...song, parts: song.parts.map((p, i) => ({ ...p, buffer: shown[i] })) }, speed);
            $('#modal').close();
            toast(message);
          }
        }, 'Open in Studio'),
        h('button', {
          class: 'pill', id: 'split-download', onclick: async () => {
            status.textContent = 'Preparing your download…';
            try {
              await saveFile(`${song.name} stems.zip`, zipFiles(song.parts.map((stem, i) => [`${song.name} - ${stem.name}.wav`, encodeWav(shown[i])])));
              status.textContent = 'File ready.';
            } catch (err) {
              status.textContent = err.code === 'declined' ? 'Download cancelled.' : err.message;
            }
          }
        }, 'Download stems'),
        h('button', { class: 'pill', id: 'split-new', onclick: () => { stop(); song = null; pick(); } }, 'Import new song')));
    paint();
  }

  if (auto) {
    (async () => {
      try {
        body.replaceChildren(h('div', { class: 'progress-box' }, h('p', { class: 'meta', role: 'status' }, 'Reading the sound…')));
        const buffer = sound || await readSound(given);
        if (alive) await split(buffer, title || given.name.replace(/\.[^.]+$/, ''), clip ? { clip } : null);
      } catch (err) {
        if (alive) pick(err.friendly ? err.message : `Could not read ${given?.name}. Use WAV, MP3, OGG, M4A or MP4.`);
      }
    })();
  } else if (song) show();
  else pick();
}
