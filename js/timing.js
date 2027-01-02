// Voice timing: measures how late recordings land on this device, and lines them up from then on.
import { engine, hooks } from './app.js';
import { openMic } from './recorder.js';
import { screen } from './screens.js';
import { h } from './dom.js';
import { LISTEN, LEAST, MOST, findDelay, measuredHere, recordOffset, setOffset, testSound, useDevices } from './offset.js';

const PROBLEMS = {
  silent: 'The microphone recorded silence. Check that it is not muted or used by another app.',
  unheard: 'The microphone did not hear the clicks. Turn the volume up and go somewhere quieter. With headphones, hold one side right against the microphone.',
  uneven: 'The clicks came back unevenly. Close other apps that use sound and try again.',
  stuck: 'The browser did not start the sound. Reload the page and try again.',
  far: 'The delay is longer than Tapeloft can correct. With Bluetooth headphones, try a cable.'
};

export function timingScreen() {
  let mic = null;
  let sound = null;
  let timer = 0;
  let alive = true;
  const status = h('p', { role: 'status', id: 'timing-status' }, measuredHere() ? `Set for these devices: ${recordOffset()} ms.` : 'Takes five seconds. You will hear eight short clicks.');
  const devices = h('p', { class: 'meta', id: 'timing-devices' });
  const start = h('button', { class: 'pill white', id: 'timing-start' }, measuredHere() ? 'Measure again' : 'Start');
  const stop = () => {
    clearTimeout(timer);
    mic?.close();
    mic = null;
    try { sound?.stop(); } catch { /* not started */ }
    sound = null;
  };

  start.addEventListener('click', async () => {
    await hooks.stop();
    engine.wake();
    engine.quiet();
    stop();
    start.disabled = true;
    const again = (text) => { status.textContent = text; start.disabled = false; start.textContent = 'Try again'; };
    try {
      mic = await openMic(engine.ctx);
      if (!alive) return stop();
      devices.textContent = await useDevices(mic.label);
    } catch (err) {
      return again(err.name === 'NotAllowedError' ? 'Microphone access was not given. Allow it in the browser’s site settings and try again.' : err.name === 'NotFoundError' ? 'No microphone was found.' : err.message);
    }
    await mic?.settled();
    if (!alive || !mic) return stop();
    status.textContent = 'Listening for the clicks… keep quiet for a moment.';
    const { ctx } = engine;
    const data = testSound(ctx.sampleRate);
    const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate);
    buffer.copyToChannel(data, 0);
    sound = ctx.createBufferSource();
    sound.buffer = buffer;
    sound.connect(ctx.destination);
    const from = ctx.currentTime + 0.3;
    sound.start(from);
    const deadline = Date.now() + (LISTEN + 15) * 1000;
    const finish = () => {
      if (!alive || !mic) return;
      // The sound clock can run behind while the device wakes up.
      if (ctx.currentTime < from + LISTEN) {
        if (Date.now() < deadline) { timer = setTimeout(finish, 200); return; }
        stop();
        return again(PROBLEMS.stuck);
      }
      const take = mic.finish(from);
      mic = null;
      engine.afterMic();
      const result = take ? findDelay(take.getChannelData(0), take.sampleRate) : { problem: 'silent' };
      if (!result.problem && (result.ms > MOST || result.ms < LEAST)) result.problem = 'far';
      if (result.problem) return again(PROBLEMS[result.problem]);
      setOffset(result.ms, true);
      status.textContent = Math.abs(result.ms) <= 5 ? 'Done. Your recordings already land on the beat.'
        : `Done. Your recordings landed ${Math.abs(result.ms)} ms too ${result.ms > 0 ? 'late' : 'early'}, and will now be on the beat.`;
      start.disabled = false;
      start.textContent = 'Measure again';
    };
    timer = setTimeout(finish, (0.3 + LISTEN) * 1000);
  });

  screen('', 'Voice timing', () => { alive = false; stop(); },
    h('p', {}, 'Lines up your voice with the music. Tapeloft plays clicks, listens to them with your microphone, and works out how late recordings arrive.'),
    h('ul', { class: 'steps' },
      h('li', {}, 'Speakers: turn the volume up to normal and keep the room quiet.'),
      h('li', {}, 'Headphones: hold one side right against the microphone.'),
      h('li', {}, 'Measure with what you will wear while singing. Each pair of headphones has its own delay, and Tapeloft remembers it.')),
    status, devices,
    h('div', { class: 'toolbar center' }, start),
    h('p', { class: 'meta' }, 'It is used for new recordings. The ones already in your songs stay where they are.'));
}
