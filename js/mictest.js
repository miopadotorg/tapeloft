// A quick check of the microphone on this device, through the same path that records takes.
import { engine, hooks } from './app.js';
import { openMic } from './recorder.js';
import { screen } from './screens.js';
import { h } from './dom.js';

export function micTest() {
  let mic = null;
  let timer = null;
  let playback = null;
  let alive = true;
  const status = h('p', { class: 'meta', role: 'status', id: 'mic-status' }, 'Press the button, allow the microphone, then sing or speak for four seconds.');
  const meter = h('meter', { id: 'mic-level', min: 0, max: 1, low: 0.05, high: 0.9, optimum: 0.5, value: 0, 'aria-label': 'Input level' });
  const details = h('dl', { class: 'keys-help', id: 'mic-details' });
  const play = h('button', { class: 'pill', id: 'mic-play', disabled: true }, 'Play it back');
  const start = h('button', { class: 'pill white', id: 'mic-start' }, 'Start test');

  const stop = () => {
    clearTimeout(timer);
    mic?.close();
    mic = null;
    playback?.stop();
    playback = null;
  };

  start.addEventListener('click', async () => {
    await hooks.stop();
    engine.wake();
    engine.quiet();
    stop();
    start.disabled = true;
    play.disabled = true;
    try {
      mic = await openMic(engine.ctx);
    } catch (err) {
      status.textContent = err.name === 'NotAllowedError' ? 'Microphone access was not given. Allow it in the browser’s site settings and try again.' : err.name === 'NotFoundError' ? 'No microphone was found.' : err.message;
      start.disabled = false;
      return;
    }
    if (!alive) return stop();
    status.textContent = 'Listening… sing or speak.';
    const from = engine.ctx.currentTime;
    timer = setTimeout(() => {
      const take = mic.finish(from);
      mic = null;
      start.disabled = false;
      start.textContent = 'Test again';
      if (!take) { status.textContent = 'Nothing was recorded. Check that another app is not using the microphone.'; return; }
      const data = take.getChannelData(0);
      let peak = 0;
      let sum = 0;
      for (const v of data) { peak = Math.max(peak, Math.abs(v)); sum += v * v; }
      meter.value = peak;
      status.textContent = peak < 0.01 ? 'It recorded silence. Check the input device and that it is not muted.'
        : peak < 0.08 ? 'It works, but it is very quiet. Move closer to the microphone.'
          : peak > 0.98 ? 'It works, but it is too loud and distorts. Move back a little.'
            : 'The microphone works.';
      const row = (k, v) => [h('dt', {}, k), h('dd', {}, v)];
      details.replaceChildren(...[
        row('Peak level', `${Math.round(peak * 100)}%`),
        row('Average level', `${Math.round(Math.sqrt(sum / data.length) * 100)}%`),
        row('Sample rate', `${engine.ctx.sampleRate} Hz`),
        row('Output delay', `${Math.round((engine.ctx.outputLatency || engine.ctx.baseLatency || 0) * 1000)} ms`)
      ].flat());
      play.disabled = false;
      play.onclick = () => {
        playback?.stop();
        playback = engine.ctx.createBufferSource();
        playback.buffer = take;
        playback.connect(engine.ctx.destination);
        playback.start();
      };
    }, 4000);
  });

  screen('', 'Microphone test', () => { alive = false; stop(); }, status, meter, h('div', { class: 'toolbar center' }, start, play, h('button', { class: 'pill', onclick: async () => (await import('./timing.js')).timingScreen() }, 'Voice timing')), details);
}
