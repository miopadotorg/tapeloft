// Voice trainer: find your range, then sing along to warm-ups and see how close you are.
import { NOTE_NAMES } from './model.js';
import { engine } from './app.js';
import { openMic } from './recorder.js';
import { detectPitch, hzToMidi } from './pitch.js';
import { midiHz } from './sound.js';
import { screen } from './screens.js';
import { h } from './dom.js';

const noteName = (m) => `${NOTE_NAMES[((m % 12) + 12) % 12]}${Math.floor(m / 12) - 1}`;
const BEAT = 0.6;

// [name, level, what to do, semitone steps from the start note]
export const EXERCISES = [
  ['Lip trills', 'Warm up', 'Buzz your lips and follow each note up and down the scale.', [0, 2, 4, 5, 7, 9, 11, 12, 11, 9, 7, 5, 4, 2, 0]],
  ['Five-note hum', 'Warm up', 'Hum with your mouth closed, up five notes and back.', [0, 2, 4, 5, 7, 5, 4, 2, 0]],
  ['Octave slides', 'Conditioning', 'Slide from the low note to the one an octave above and back, on "oo".', [0, 12, 0, 2, 14, 2, 4, 16, 4]],
  ['Arpeggios', 'Conditioning', 'Sing "ah" on each note of the chord.', [0, 4, 7, 12, 7, 4, 0, 2, 5, 9, 14, 9, 5, 2]],
  ['Long tone', 'Breathing', 'One steady note for as long as the guide holds it.', [4, 4, 4, 4, 4, 4, 4, 4]]
];

const range = () => {
  try { return JSON.parse(localStorage.getItem('tapeloft.range')) || [48, 69]; } catch { return [48, 69]; }
};

export function voiceTrainer() {
  let ctx = null;
  let analyser = null;
  let stream = null;
  let timer = null;
  let token = 0;
  let guides = [];
  const data = new Float32Array(2048);
  const body = h('div', { class: 'trainer' });

  const stop = () => {
    token++;
    clearInterval(timer);
    // Also silences the guide notes still to come.
    guides.forEach((o) => { try { o.stop(); } catch { /* already stopped */ } });
    guides = [];
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
  };
  screen('', 'Voice trainer', stop, body);

  async function listen() {
    engine.wake();
    engine.quiet();
    ctx = engine.ctx;
    if (navigator.audioSession) navigator.audioSession.type = 'play-and-record';
    // Echo cancelling keeps the guide tone out of the microphone as far as the device can.
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
    analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    ctx.createMediaStreamSource(stream).connect(analyser);
  }
  const sung = () => {
    analyser.getFloatTimeDomainData(data);
    const hz = detectPitch(data, ctx.sampleRate, 0, 2048, { low: 60, high: 1200 });
    return hz ? hzToMidi(hz) : null;
  };
  const tone = (midi, when, length) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = midiHz(midi);
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(0.18, when + 0.02);
    g.gain.setValueAtTime(0.18, when + length - 0.08);
    g.gain.linearRampToValueAtTime(0, when + length);
    o.connect(g).connect(ctx.destination);
    o.start(when);
    o.stop(when + length + 0.02);
    return o;
  };
  const micError = (err) => {
    stop();
    menu(err.name === 'NotAllowedError' ? 'Microphone access was not given, so the trainer cannot hear you.' : 'No microphone could be opened.');
  };

  function menu(message) {
    stop();
    const [low, high] = range();
    body.replaceChildren(
      message ? h('p', { class: 'meta', role: 'alert' }, message) : '',
      h('div', { class: 'range-row' }, h('span', {}, 'Your range ', h('b', {}, `${noteName(low)} – ${noteName(high)}`)),
        h('button', { class: 'pill', id: 'find-range', onclick: findRange }, 'Find my range')),
      h('div', { class: 'choices' }, ...EXERCISES.map(([name, level, text], i) => h('button', { class: 'choice', 'data-exercise': i, onclick: () => exercise(i) },
        h('strong', {}, name), h('span', {}, `${level}. ${text}`)))),
      h('p', { class: 'meta' }, 'Headphones help the trainer hear only you.'));
  }

  async function findRange() {
    try { await listen(); } catch (err) { return micError(err); }
    const found = [];
    const big = h('div', { class: 'big-note' }, '–');
    const prompt = h('h3', {}, 'Sing your lowest comfortable note');
    const bar = h('progress', { max: 1, value: 0 });
    body.replaceChildren(prompt, big, bar, h('p', { class: 'meta' }, 'Hold it for about two seconds without straining.'),
      h('button', { class: 'pill', onclick: () => menu() }, 'Cancel'));
    let held = [];
    timer = setInterval(() => {
      const m = sung();
      if (m === null) return;
      if (held.length && Math.abs(m - held[held.length - 1]) > 1.2) held = [];
      held.push(m);
      big.textContent = noteName(Math.round(m));
      bar.value = held.length / 25;
      if (held.length < 25) return;
      found.push(Math.round([...held].sort((a, b) => a - b)[12]));
      held = [];
      bar.value = 0;
      if (found.length === 1) { prompt.textContent = 'Now your highest comfortable note'; return; }
      const [a, b] = found.sort((x, y) => x - y);
      try { localStorage.setItem('tapeloft.range', JSON.stringify([a, b])); } catch { /* storage blocked */ }
      menu(b - a < 5 ? 'Those two notes were very close. Try again if that is not your whole range.' : '');
    }, 80);
  }

  async function exercise(i) {
    const [name, , text, steps] = EXERCISES[i];
    try { await listen(); } catch (err) { return micError(err); }
    const mine = ++token;
    const [low, high] = range();
    const span = Math.max(...steps);
    const base = Math.max(low, Math.min(low + 3, high - span));
    const notes = steps.map((s) => base + s);
    const target = h('div', { class: 'big-note' }, noteName(notes[0]));
    const yours = h('p', { class: 'meta', role: 'status' }, 'Get ready…');
    const needle = h('i');
    const bar = h('progress', { max: notes.length, value: 0 });
    body.replaceChildren(h('h3', {}, name), h('p', { class: 'meta' }, text), target, h('div', { class: 'cents' }, needle), yours, bar,
      h('button', { class: 'pill', id: 'stop-exercise', onclick: () => menu() }, 'Stop'));
    const t0 = ctx.currentTime + 1;
    guides = notes.map((m, n) => tone(m, t0 + n * BEAT, BEAT));
    let heard = 0;
    let good = 0;
    timer = setInterval(() => {
      const n = Math.floor((ctx.currentTime - t0) / BEAT);
      if (mine !== token) return;
      if (n >= notes.length) {
        clearInterval(timer);
        stream?.getTracks().forEach((t) => t.stop());
        const score = heard ? Math.round((good / heard) * 100) : 0;
        body.replaceChildren(h('div', { class: 'big-note' }, `${score}%`),
          h('p', { class: 'meta', role: 'status' }, heard ? 'of the time you were within half a semitone of the guide.' : 'The microphone did not hear a clear note.'),
          h('div', { class: 'toolbar center' }, h('button', { class: 'pill white', onclick: () => exercise(i) }, 'Again'), h('button', { class: 'pill', onclick: () => menu() }, 'All exercises')));
        return;
      }
      if (n < 0) return;
      bar.value = n;
      target.textContent = noteName(notes[n]);
      const m = sung();
      if (m === null) { yours.textContent = 'Listening…'; return; }
      // Any octave counts, so every voice can use the same exercise.
      const off = ((((m - notes[n]) % 12) + 18) % 12) - 6;
      heard++;
      if (Math.abs(off) <= 0.5) good++;
      needle.style.left = `${50 + Math.max(-2, Math.min(2, off)) * 25}%`;
      yours.textContent = Math.abs(off) <= 0.5 ? 'On the note' : off < 0 ? 'A little higher' : 'A little lower';
    }, 80);
  }

  menu();
}
