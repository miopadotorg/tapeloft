// Microphone capture aligned to the transport.
let loadedFor = null;
let liveFor = null;

// hear: { tuning, into } plays the voice back tuned, while it is sung, into an audio node.
export async function openMic(ctx, { hear = null } = {}) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('This browser cannot reach a microphone here. Use https or localhost.');
  if (!ctx.audioWorklet) throw new Error('This browser does not support audio recording. Try a current browser.');
  if (navigator.audioSession) navigator.audioSession.type = 'play-and-record';
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
  });
  if (loadedFor !== ctx) {
    await ctx.audioWorklet.addModule(new URL('./capture-worklet.js', import.meta.url));
    loadedFor = ctx;
  }
  const source = ctx.createMediaStreamSource(stream);
  const node = new AudioWorkletNode(ctx, 'capture');
  const silent = ctx.createGain();
  silent.gain.value = 0;
  const chunks = [];
  let loudest = 0;
  let recent = 0;
  node.port.onmessage = (e) => {
    chunks.push(e.data);
    for (const v of e.data.channels[0]) recent = Math.max(recent, Math.abs(v));
    loudest = Math.max(loudest, recent);
  };
  source.connect(node).connect(silent).connect(ctx.destination);
  let tuner = null;
  if (hear) {
    try {
      if (liveFor !== ctx) { await ctx.audioWorklet.addModule(new URL('./autotune-live.js', import.meta.url)); liveFor = ctx; }
      tuner = new AudioWorkletNode(ctx, 'autotune', { processorOptions: hear.tuning });
      source.connect(tuner).connect(hear.into);
    } catch (err) { console.warn('Not heard while singing', err); } // the take itself does not need it
  }
  const [input] = stream.getAudioTracks();
  const inputLatency = input.getSettings().latency || 0;

  const close = () => {
    node.port.onmessage = null;
    source.disconnect();
    node.disconnect();
    tuner?.disconnect();
    stream.getTracks().forEach((t) => t.stop());
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
  };

  return {
    close,
    label: input.label,
    heard: !!tuner,
    // Opening a microphone can hold all sound up for a second or two, while the browser or a Bluetooth
    // headset changes over. What is played meanwhile comes out late, so wait until both keep moving.
    async settled(most = 3000) {
      const end = performance.now() + most;
      let clock = ctx.currentTime;
      let count = chunks.length;
      for (let calm = 0; calm < 3 && performance.now() < end;) {
        await new Promise((r) => setTimeout(r, 100));
        calm = ctx.currentTime > clock && chunks.length > count ? calm + 1 : 0;
        clock = ctx.currentTime;
        count = chunks.length;
      }
    },
    // The loudest sample since the last look, and of the whole take.
    level() { const v = recent; recent = 0; return v; },
    get loudest() { return loudest; },
    // Trim to `startTime`, shifting by the round-trip latency. Returns an AudioBuffer or null.
    finish(startTime, extraMs = 0) {
      close();
      if (!chunks.length) return null;
      const latency = (ctx.outputLatency || ctx.baseLatency || 0) + inputLatency + extraMs / 1000;
      const skip = Math.max(0, Math.round((startTime + latency) * ctx.sampleRate) - chunks[0].frame);
      const last = chunks[chunks.length - 1];
      const total = last.frame + last.channels[0].length - chunks[0].frame;
      const length = total - skip;
      if (length < ctx.sampleRate * 0.1) return null;
      const count = Math.max(...new Set(chunks.map((c) => c.channels.length)));
      const buffer = new AudioBuffer({ length, numberOfChannels: count, sampleRate: ctx.sampleRate });
      for (let ch = 0; ch < count; ch++) {
        const out = buffer.getChannelData(ch);
        for (const c of chunks) {
          const at = c.frame - chunks[0].frame - skip;
          const data = c.channels[ch] || c.channels[0];
          if (at + data.length <= 0 || at >= length) continue;
          out.set(data.subarray(Math.max(0, -at), Math.min(data.length, length - at)), Math.max(0, at));
        }
      }
      return buffer;
    }
  };
}
