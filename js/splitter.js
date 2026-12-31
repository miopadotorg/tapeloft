// Splitter: pull a song apart into stems, practise with it (speed, pitch, loop), then use the parts.
import { BAR, setBar, newTrack, newNoteClip, uid, NOTE_NAMES } from './model.js';
import { app, engine, buffers, edit, storeAudio } from './app.js';
import { separate, stretch, transpose, channelsOf, toBuffer, STEMS } from './dsp.js';
import { encodeWav, zipFiles, saveFile } from './files.js';
import * as ai from './ai/split.js';
import * as fast from './ai/fast/split.js';
import { screen } from './screens.js';
import { h, $, toast } from './dom.js';
import { icon } from './icons.js';
import { drawWave, isPhone } from './timeline.js';
import { readSound, SOUND_FILES } from './media.js';
import { partsToNotes } from './partnotes.js';
import { splitDrums, splitVoices, DRUM_PARTS, VOICE_PARTS } from './finer.js';
import { findBeat, findKeys, stopListening, phrases } from './listen.js';
import { splitPrefs, setSplitPrefs } from './split-prefs.js';

const LIMIT = 10 * 60;
let song = null; // { name, parts: [{ id, name, color, buffer }], missing, beat, keys, from } — kept while the app is open.
let method = null; // 'quick' is the model that ships with the app, 'ai' the big ones that are downloaded

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const PARTS = {
  2: ['Voice + music', 'The voice, and everything else: for karaoke or a new beat under a voice.'],
  4: ['4 parts', 'Vocals, drums, bass and the rest.'],
  7: ['7 parts', 'Also lead and backing vocals, and kick, snare and cymbals. Backing vocals come apart where they are mixed to the sides; those in the middle stay with the lead.'],
  6: ['+ Guitar, piano', 'Vocals, drums, bass, guitar, piano and the rest. Guitar works better than piano.'],
  9: ['Everything', 'Lead and backing vocals, kick, snare, cymbals, bass, guitar, piano and the rest.']
};
const BAND = [{ id: 'guitar', name: 'Guitar', color: '#ffb014' }, { id: 'piano', name: 'Piano', color: '#8f7bff' }];
// Only the downloaded band model knows guitar and piano.
const needsBand = (parts) => parts === '6' || parts === '9';
const SURE = 0.5; // above this the key is right about four times out of five
const keyText = (k) => `${NOTE_NAMES[k.root]} ${k.scale}`;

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
  const four = STEMS.map((stem) => ({ ...stem, buffer: stems[stem.id] }));
  const band = BAND.filter((b) => stems[b.id]).map((b) => ({ ...b, buffer: stems[b.id] }));
  let parts = [...four.slice(0, 3), ...band, four[3]];
  if (wanted === '2') parts = [four[0], { id: 'music', name: 'Music', color: '#1fc16b', buffer: added(four.slice(1).map((p) => p.buffer)) }];
  if (wanted === '7' || wanted === '9') {
    const voices = await splitVoices(stems.vocals, (p) => step(p, 'Separating the voices…'));
    const drums = await splitDrums(stems.drums, (p) => step(p, 'Separating the drums…'));
    parts = [...VOICE_PARTS.map((v, i) => ({ ...v, buffer: voices[i] })), ...DRUM_PARTS.map((d, i) => ({ ...d, buffer: drums[i] })), four[2], ...band, four[3]];
  }
  const heard = parts.filter((p) => phrases(p.buffer).length);
  return { parts: heard.length ? heard : parts, missing: heard.length ? parts.filter((p) => !heard.includes(p)).map((p) => p.name.toLowerCase()) : [] };
}

// Put the parts on tracks. Returns what to tell the person, and buttons for what is not certain.
async function addTracks({ parts, name, beat, keys = [], from }, { speed = 1, pitch = 0, onProgress } = {}) {
  const ids = [];
  for (const p of parts) { const id = uid(); await storeAudio(id, p.buffer); ids.push(id); }
  const p = app.project;
  const home = from?.clip && p.tracks.find((t) => t.clips.includes(from.clip));
  // Alone in the song, so the song may take its tempo and line its bars up with the beat.
  const alone = !from?.mix && p.tracks.every((t) => t.clips.every((c) => c === from?.clip));
  const { tidy, notes: write } = splitPrefs();
  const bpmOf = () => Math.max(40, Math.min(240, Math.round(beat.bpm * speed * 10) / 10));
  const written = write ? await partsToNotes(parts, alone && beat ? bpmOf() : p.bpm, onProgress).catch((err) => { console.warn(err); return []; }) : [];
  keys = keys.map((k) => ({ ...k, root: (k.root + pitch + 24) % 12 }));
  const key = alone && keys[0]?.sure > SURE ? keys[0] : null;
  const quietened = home && home.clips.length === 1;
  let bpm = 0;
  edit(() => {
    let start = from?.mix ? 0 : from?.clip ? from.clip.start : Math.floor(engine.now() / BAR + 0.001) * BAR;
    if (alone && beat) {
      bpm = bpmOf();
      p.bpm = bpm;
      p.sig = beat.beatsPerBar;
      setBar(p.sig);
      // The song starts so far into a bar that its own first bar line falls on one.
      const late = (((beat.firstBar / speed) * bpm) / 60) % BAR;
      start = late > 0.03 && late < BAR - 0.03 ? BAR - late : 0;
    }
    if (key) p.key = { root: key.root, scale: key.scale };
    if (quietened) home.mute = true;
    for (const w of written) {
      const t = newTrack(w.type, p, { name: w.name, color: w.color, sound: w.sound, vol: 0.8, mute: true });
      const clipStart = Math.floor(start / BAR) * BAR;
      const notes = w.notes.map((n) => ({ ...n, s: n.s + start - clipStart }));
      t.clips.push(newNoteClip(clipStart, Math.max(1, Math.ceil(Math.max(...notes.map((n) => n.s + n.d)) / BAR - 0.02)), notes, { name: `${name} · ${w.name}` }));
      p.tracks.push(t);
    }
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
  const text = `Split “${name}” into ${parts.length} track${parts.length > 1 ? 's' : ''}${bpm ? `, and set the tempo to ${bpm} bpm` : ''}${key ? ` and the key to ${keyText(key)}` : ''}.${written.length ? ' The note tracks are muted.' : ''}${bpm && !beat.steady ? ' The tempo of this song moves, so it will drift from the grid.' : ''}${home ? (quietened ? ' The original is muted.' : ' Turn the original down, or you will hear both.') : ''}`;
  const unsure = alone && !key && keys.length > 1;
  return [unsure ? `${text} Which key is it in?` : text, unsure ? keys.slice(0, 2).map((k) => [keyText(k), () => edit(() => { app.project.key = { root: k.root, scale: k.scale }; })]) : []];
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
  const halt = () => { ai.cancel(); fast.cancel(); stopListening(); };
  screen('full', 'Splitter', () => { alive = false; stop(); gains.forEach((g) => g.disconnect()); if (busy) halt(); }, body);
  method ||= splitPrefs().method || 'quick';
  if (!ai.available()) method = 'quick';
  // What this copy of the app can do of what was chosen.
  const wantedParts = () => { const { parts } = splitPrefs(); return needsBand(parts) && !ai.available() ? (parts === '9' ? '7' : '4') : parts; };
  const big = () => method === 'ai' || needsBand(wantedParts());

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
    const wanted = wantedParts();
    const withBig = big();
    const leave = () => { cancelled = true; halt(); busy = false; };
    body.replaceChildren(h('div', { class: 'progress-box' }, h('h3', {}, name), bar, percent,
      h('p', { class: 'meta' }, 'Keep this window open until it finishes.'),
      h('button', { class: 'pill', id: 'split-cancel', onclick: () => { leave(); pick(); } }, 'Cancel'),
      withBig && h('button', {
        class: 'pill', id: 'split-faster', onclick: () => {
          leave();
          method = 'quick';
          setSplitPrefs({ method, parts: wanted === '9' ? '7' : wanted === '6' ? '4' : wanted });
          split(source, name, from);
        }
      }, 'Use the fast split instead')));
    const step = (p, text) => {
      if (!alive) throw new Error('closed');
      bar.value = p;
      percent.textContent = `${text} ${Math.round(p * 100)}%`;
    };
    try {
      let began = performance.now() / 1000;
      const onStatus = (s) => {
        if (!alive || cancelled) return;
        if (s.type === 'download') return step(s.progress, 'Downloading the model…');
        if (s.type === 'loading' || s.type === 'starting') { began = performance.now() / 1000; bar.removeAttribute('value'); percent.textContent = 'Starting the model…'; return; }
        const left = ((performance.now() / 1000 - began) / Math.max(s.progress, 0.01)) * (1 - s.progress);
        step(s.progress, `Separating${s.gpu ? ' on the graphics card' : ''}…`);
        if (s.progress > 0.05 && left > 20) percent.textContent += `, about ${left > 90 ? `${Math.round(left / 60)} min` : `${Math.round(left)} s`} left`;
      };
      const listen = () => findBeat(source).catch((err) => { console.warn(err); return null; });
      // A phone has too little memory to do both at once.
      const listening = isPhone.matches ? null : listen();
      let stems;
      let simple = false;
      if (withBig) stems = await ai.aiSeparate(source, onStatus, needsBand(wanted));
      else {
        try {
          stems = await fast.fastSeparate(source, onStatus);
        } catch (err) {
          if (cancelled || !alive) return;
          // Without the model there is still a split by rules, which leaves more of the parts in each other.
          console.warn(err);
          simple = true;
          bar.value = 0;
          const four = await separate(source, (p) => step(p, 'Separating…'));
          stems = Object.fromEntries(STEMS.map((stem, i) => [stem.id, four[i]]));
        }
      }
      if (cancelled || !alive) return;
      if (!bar.hasAttribute('value')) bar.value = 0;
      const { parts, missing } = await makeParts(stems, wanted, step);
      percent.textContent = 'Finding the beat and key…';
      const beat = await (listening || listen());
      const { drums, ...pitched } = stems;
      const keys = await findKeys(Object.values(pitched)).catch((err) => { console.warn(err); return []; });
      stopListening();
      if (cancelled || !alive) return;
      song = { name, parts, missing, how: withBig ? 'the big model' : simple ? 'the simple split, as the model could not run here' : 'the fast model', beat, keys, from };
      if (auto) {
        percent.textContent = 'Adding the parts as tracks…';
        const [message, choices] = await addTracks(song, { onProgress: (p) => step(p, 'Writing the notes…') });
        busy = false;
        song = null; // done with: the splitter opens ready for another
        $('#modal').close();
        toast(message.replace(/( Which key.*)?$/, (which) => `${missing.length ? ` No ${missing.join(' or ')} heard.` : ''}${which}`), choices);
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
        pick(withBig ? `The big model could not finish: ${err.message} Try again, or use the fast split.` : 'Could not separate that recording.');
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
      if (!big()) {
        note.textContent = 'A small trained model that comes with the app. Nothing is downloaded, and it works without internet.';
        return;
      }
      const band = needsBand(wantedParts());
      const ready = await ai.downloaded(band);
      note.textContent = `Separates more cleanly, on your own device. ${ready ? 'The model is already downloaded.' : `It downloads ${band ? 130 : 172} MB the first time.`} With a good graphics card it is quick; without one, or on a phone, expect about four times as long as the song.`;
    };
    const choose = ai.available() && h('div', { class: 'chips' }, ...[['quick', 'Fast'], ['ai', 'Best']].map(([id, label]) => h('button', {
      class: `chip${big() === (id === 'ai') ? ' on' : ''}`, 'aria-pressed': String(big() === (id === 'ai')), 'data-method': id,
      onclick: () => {
        method = id;
        const { parts } = splitPrefs();
        setSplitPrefs({ method, ...(id === 'quick' && needsBand(parts) ? { parts: parts === '9' ? '7' : '4' } : {}) });
        pick();
      }
    }, label)));
    describeMethod();
    body.replaceChildren(
      h('p', { class: 'meta' }, 'Splits a song, or the sound of an MP4 video, into its parts.'),
      h('div', { class: 'chips' }, ...['2', '4', '7', ...(ai.available() ? ['6', '9'] : [])].map((id) => [id, PARTS[id]]).map(([id, [label]]) => h('button', {
        class: `chip${wantedParts() === id ? ' on' : ''}`, 'aria-pressed': String(wantedParts() === id), 'data-parts': id,
        onclick: () => { setSplitPrefs({ parts: id }); pick(); }
      }, label))),
      h('p', { class: 'meta' }, PARTS[wantedParts()][1]),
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
        option('tidy', 'Cut out the silent parts', 'Set the tempo first: changing it later moves the pieces.'),
        option('notes', 'Also write the notes', 'Every part becomes an instrument track too, that you can edit. Takes longer.')),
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
      h('p', { class: 'meta' }, `Separated with ${song.how}.${song.beat ? ` ${song.beat.bpm} bpm${song.beat.beatsPerBar === 3 ? ', three beats to a bar' : ''}${song.beat.steady ? '' : ', and the tempo moves'}.` : ''}${song.missing.length ? ` No ${song.missing.join(' or ')} heard.` : ''}`),
      song.keys.length ? h('div', { class: 'chips', id: 'split-keys' }, h('span', { class: 'meta' }, song.keys[0].sure > SURE ? 'Key' : 'Which key?'), ...song.keys.slice(0, 2).map((k) => h('button', {
        class: `chip${k === song.keys[0] && k.sure > SURE ? ' on' : ''}`, 'aria-pressed': String(k === song.keys[0] && k.sure > SURE),
        onclick: () => { stop(); song.keys = [{ ...k, sure: 1 }, ...song.keys.filter((x) => x !== k)]; show(); }
      }, keyText(k)))) : '',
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
            const [message, choices] = await addTracks({ ...song, parts: song.parts.map((p, i) => ({ ...p, buffer: shown[i] })) }, { speed, pitch, onProgress: (p) => { status.textContent = `Writing the notes… ${Math.round(p * 100)}%`; } });
            $('#modal').close();
            toast(message, choices);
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
