// Audio graph, transport scheduler and offline rendering.
import { loadSounds } from './sampled.js';
import { BAR, clipBeats, noteEvents, songEnd } from './model.js';
import { prepareTuned, tunedParts, tuningKey, tuningProgress, voiceFor } from './tuned.js';
import { voice, drum, sample, fadeOut as fadeNow } from './sound.js';
import { createEffect } from './effects.js';
import { arpeggiate } from './arp.js';

export const MASTER_PRESETS = {
  off: { name: 'Off', low: 0, mid: 0, high: 0, drive: 0, threshold: 0, ratio: 1, gain: 1, color: '#9aa4b2' },
  universal: { name: 'Universal', low: 1.5, mid: -0.5, high: 2, drive: 0, threshold: -18, ratio: 2.5, gain: 1.25, color: '#b400ff' },
  fire: { name: 'Fire', low: 4, mid: -1.5, high: 2.5, drive: 0.12, threshold: -22, ratio: 4, gain: 1.45, color: '#f02d1e' },
  clarity: { name: 'Clarity', low: -1, mid: 0.5, high: 5, drive: 0, threshold: -18, ratio: 2, gain: 1.15, color: '#2f95ff' },
  tape: { name: 'Tape', low: 2, mid: 0.5, high: -3, drive: 0.3, threshold: -20, ratio: 2.5, gain: 1.2, color: '#ff6a13' },
  warm: { name: 'Warm', low: 2.5, mid: -1, high: -1.5, drive: 0.05, threshold: -16, ratio: 2, gain: 1.15, color: '#ffb014' },
  bass: { name: 'Bass', low: 6, mid: -1, high: 0.5, drive: 0, threshold: -18, ratio: 3, gain: 1.15, color: '#1fc16b' },
  natural: { name: 'Natural', low: 0.5, mid: 0, high: 0.8, drive: 0, threshold: -14, ratio: 1.6, gain: 1.1, color: '#8ddc4a' },
  punch: { name: 'Punch', low: 3, mid: 1.5, high: 1, drive: 0.08, threshold: -24, ratio: 4, gain: 1.4, color: '#ff3f8e' },
  cinematic: { name: 'Cinematic', low: 3.5, mid: -2.5, high: 2.5, drive: 0, threshold: -20, ratio: 2, gain: 1.15, color: '#4ad7ff' },
  spatial: { name: 'Spatial', low: 1, mid: -1, high: 2, drive: 0, threshold: -16, ratio: 1.8, gain: 1.12, wide: 0.45, color: '#8f7bff' },
  vocal: { name: 'Vocal', low: -1.5, mid: 3, high: 1.5, drive: 0, threshold: -20, ratio: 3, gain: 1.2, color: '#ffd23f' }
};

function filterNode(ctx, type, freq) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  return f;
}

// The finishing chain on the whole mix, also used by the mastering screen.
export function createMaster(ctx) {
  const input = ctx.createGain();
  const low = filterNode(ctx, 'lowshelf', 180);
  const mid = filterNode(ctx, 'peaking', 1000);
  const high = filterNode(ctx, 'highshelf', 5000);
  const shaper = ctx.createWaveShaper();
  const glue = ctx.createDynamicsCompressor();
  const output = ctx.createGain();
  // The mastering EQ on top of the preset.
  const eq = [filterNode(ctx, 'lowshelf', 180), filterNode(ctx, 'peaking', 1200), filterNode(ctx, 'highshelf', 5200)];
  eq[1].Q.value = 0.7;
  input.connect(low).connect(mid).connect(high).connect(eq[0]).connect(eq[1]).connect(eq[2]).connect(shaper).connect(glue);
  // Wider stereo: each side gives up some of what it shares with the other.
  const sides = ctx.createChannelSplitter(2);
  const both = ctx.createChannelMerger(2);
  const stereo = ctx.createGain();
  stereo.channelCount = 2;
  stereo.channelCountMode = 'explicit';
  const own = [ctx.createGain(), ctx.createGain()];
  const other = [ctx.createGain(), ctx.createGain()];
  other.forEach((g) => { g.gain.value = 0; });
  glue.connect(stereo).connect(sides);
  for (const ch of [0, 1]) {
    sides.connect(own[ch], ch).connect(both, 0, ch);
    sides.connect(other[ch], ch).connect(both, 0, 1 - ch);
  }
  both.connect(output);
  let drive = 0;
  function set(master, { instant = false, volume = 1 } = {}) {
    // Switched off, mastering leaves the sound alone but remembers its settings.
    if (master.off) master = { preset: 'off', gain: 0, intensity: 0 };
    const m = MASTER_PRESETS[master.preset] || MASTER_PRESETS.off;
    const amount = m === MASTER_PRESETS.off ? 0 : master.intensity * 2;
    const to = (param, value) => {
      if (instant) param.value = value;
      else param.setTargetAtTime(value, ctx.currentTime, 0.015);
    };
    to(input.gain, 10 ** ((master.gain || 0) / 20));
    ['low', 'mid', 'high'].forEach((band, i) => to(eq[i].gain, master.eq?.[band] || 0));
    to(low.gain, m.low * amount);
    to(mid.gain, m.mid * amount);
    to(high.gain, m.high * amount);
    to(glue.threshold, m.threshold * Math.min(1.5, amount));
    to(glue.ratio, 1 + (m.ratio - 1) * amount);
    const wide = (m.wide || 0) * amount;
    own.forEach((g) => to(g.gain, 1 + wide / 2));
    other.forEach((g) => to(g.gain, -wide / 2));
    to(output.gain, (1 + (m.gain - 1) * amount) * volume);
    const next = m.drive * amount;
    if (next !== drive) {
      drive = next;
      const k = 1 + next * 4;
      shaper.curve = next ? Float32Array.from({ length: 1025 }, (_, i) => Math.tanh(k * (i / 512 - 1)) / Math.tanh(k)) : null;
    }
  }
  return { input, output, set };
}

// How much later the song is heard than it was sent: a compressor looks 6 ms ahead, and every sound goes
// through two (glue and limiter). A singer follows what is heard, so takes are moved back by this.
export const SONG_DELAY = 0.012;

// Firefox's own compressor holds on longer after a sharp hit, which made drums softer there.
const FIREFOX = /Firefox\//.test(navigator.userAgent);

export function limiterNode(ctx) {
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -2;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.002;
  if (FIREFOX) limiter.release.value = 0.05;
  return limiter;
}

export function buildGraph(ctx) {
  const master = createMaster(ctx);
  const sum = master.input;
  const meter = ctx.createAnalyser();
  meter.fftSize = 512;
  const speaker = ctx.createGain();
  // The limiter adds some level of its own, so leave headroom after it.
  const trim = ctx.createGain();
  trim.gain.value = 0.9;
  master.output.connect(limiterNode(ctx)).connect(trim).connect(meter).connect(speaker).connect(ctx.destination);

  const chains = new Map();

  function makeChain() {
    const c = {
      input: ctx.createGain(), filter: filterNode(ctx, 'lowpass', 22000), level: ctx.createGain(), place: ctx.createStereoPanner(),
      pan: ctx.createStereoPanner(), out: ctx.createGain(), meter: ctx.createAnalyser(), effects: new Map(), shape: null
    };
    c.meter.fftSize = 512;
    c.filter.connect(c.level).connect(c.place).connect(c.pan).connect(c.out);
    c.out.connect(sum);
    c.out.connect(c.meter);
    return c;
  }

  // Rewire only when effects are added, removed, reordered or switched.
  function wireRack(c, rack) {
    const shape = rack.map((f) => `${f.id}${f.on ? 1 : 0}`).join();
    if (shape === c.shape) return;
    c.shape = shape;
    c.input.disconnect();
    for (const [id, node] of c.effects) {
      node.output.disconnect();
      if (!rack.some((f) => f.id === id)) { node.stop(); c.effects.delete(id); }
    }
    let tail = c.input;
    for (const f of rack) {
      if (!f.on) continue;
      let node = c.effects.get(f.id);
      if (!node) c.effects.set(f.id, (node = createEffect(ctx, f.type)));
      tail.connect(node.input);
      tail = node.output;
    }
    tail.connect(c.filter);
  }

  function set(param, value, instant) {
    if (instant) param.value = value;
    else param.setTargetAtTime(value, ctx.currentTime, 0.015);
  }

  function sync(project, instant = false) {
    const anySolo = project.tracks.some((t) => t.solo);
    for (const t of project.tracks) {
      let c = chains.get(t.id);
      if (!c) chains.set(t.id, (c = makeChain()));
      wireRack(c, t.rack);
      for (const f of t.rack) c.effects.get(f.id)?.update(f.p, project.bpm);
      set(c.pan.pan, t.pan, instant);
      const audible = !t.mute && (!anySolo || t.solo);
      set(c.out.gain, audible ? t.vol ** 2 * 1.4 : 0, instant);
    }
    for (const [id, c] of chains) {
      if (!project.tracks.some((t) => t.id === id)) {
        c.effects.forEach((node) => node.stop());
        c.out.disconnect();
        chains.delete(id);
      }
    }
    master.set(project.master, { instant, volume: project.master.vol * 1.1 });
  }

  // Put automated parameters back to neutral.
  function release() {
    for (const c of chains.values()) {
      for (const [param, value] of [[c.level.gain, 1], [c.place.pan, 0], [c.filter.frequency, 22000]]) {
        param.cancelScheduledValues(0);
        param.value = value;
      }
    }
  }

  return { ctx, sum, chains, meter, speaker, sync, release };
}

export const AUTOMATION = {
  volume: { name: 'Volume', rest: 1, param: (c) => c.level.gain, map: (v) => v },
  pan: { name: 'Pan', rest: 0.5, param: (c) => c.place.pan, map: (v) => v * 2 - 1 },
  filter: { name: 'Filter cutoff', rest: 1, param: (c) => c.filter.frequency, map: (v) => 120 * 183 ** v }
};

export function autoValue(points, beat) {
  if (beat <= points[0].b) return points[0].v;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (beat <= b.b) return a.v + ((b.v - a.v) * (beat - a.b)) / (b.b - a.b || 1);
  }
  return points[points.length - 1].v;
}

function playAudioClip(g, chain, clip, buffer, bpm, fromRel, time, hardStop) {
  const ctx = g.ctx;
  const skip = (fromRel * 60) / bpm;
  const length = clip.dur - skip;
  if (length <= 0) return null;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const gain = ctx.createGain();
  const level = clip.gain ?? 1;
  const fadeIn = clip.fadeIn || 0;
  const fadeOut = clip.fadeOut || 0;
  const at = (sec) => level * Math.min(1, fadeIn ? sec / fadeIn : 1, fadeOut ? (clip.dur - sec) / fadeOut : 1);
  gain.gain.setValueAtTime(Math.max(0, at(skip)), time);
  // Fade breakpoints, in seconds from the start of the clip.
  for (const sec of [fadeIn, clip.dur - fadeOut, clip.dur].filter((s) => s > skip).sort((a, b) => a - b)) {
    gain.gain.linearRampToValueAtTime(Math.max(0, at(sec)), time + sec - skip);
  }
  const end = Math.min(time + length, hardStop);
  // A few milliseconds of fade at both edges: a clip cut mid-wave would otherwise click.
  const edge = ctx.createGain();
  const ramp = Math.min(0.005, Math.max(0, end - time) / 2);
  edge.gain.setValueAtTime(0, time);
  edge.gain.linearRampToValueAtTime(1, time + ramp);
  edge.gain.setValueAtTime(1, Math.max(time + ramp, end - ramp));
  edge.gain.linearRampToValueAtTime(0, end);
  src.connect(gain).connect(edge).connect(chain.input);
  src.start(time, clip.offset + skip);
  src.stop(end);
  src.onended = () => edge.disconnect();
  const kill = (t) => {
    if (t >= time) fadeNow(edge.gain, t);
    src.stop(t < time ? time : t + 0.04);
  };
  return { audio: true, end, kill, release() {} };
}

// Schedule everything that starts in [from, to). `time` is the context time of `from`.
function scheduleSpan(g, project, buffers, { from, to, time, overlap, hardStop = Infinity, voices }) {
  const spb = 60 / project.bpm;
  for (const track of project.tracks) {
    const chain = g.chains.get(track.id);
    if (!chain) continue;
    for (const [key, points] of Object.entries(track.auto)) {
      const a = AUTOMATION[key];
      if (!a || !points.length) continue;
      const param = a.param(chain);
      param.setValueAtTime(a.map(autoValue(points, from)), time);
      for (const p of points) if (p.b > from && p.b < to) param.linearRampToValueAtTime(a.map(p.v), time + (p.b - from) * spb);
      param.linearRampToValueAtTime(a.map(autoValue(points, to)), time + (to - from) * spb);
    }
    for (const clip of track.clips) {
      const len = clipBeats(clip, project.bpm);
      if (clip.start >= to || clip.start + len <= from) continue;
      if (clip.type === 'audio') {
        const buffer = voiceFor(track, project, buffers.get(clip.audioId));
        const starts = clip.start >= from;
        if (!buffer || (!starts && !overlap)) continue;
        const fromRel = Math.max(0, from - clip.start);
        const v = playAudioClip(g, chain, clip, buffer, project.bpm, fromRel, time + Math.max(0, clip.start - from) * spb, hardStop);
        if (v) voices.add(v);
        continue;
      }
      const notes = noteEvents(clip);
      for (const n of track.type === 'synth' ? arpeggiate(notes, track.arp, clip.start) : notes) {
        const beat = clip.start + n.s;
        if (beat < from - 1e-6 || beat >= to - 1e-6) continue;
        const offbeat = Math.abs((((clip.start + (n.home ?? n.s)) * 4) % 2) - 1) < 0.01;
        const t = time + (beat - from) * spb + (offbeat ? project.swing * spb / 12 : 0);
        if (track.type === 'drum') {
          voices.add(drum(g.ctx, chain.input, track.sound, n.p, t, n.v));
        } else if (track.type === 'sampler') {
          const buffer = buffers.get(track.pads[n.p]?.audioId);
          if (buffer) voices.add(sample(g.ctx, chain.input, buffer, t, n.v));
        } else {
          const v = voice(g.ctx, chain.input, track.sound, n.p, t, n.v);
          v.release(Math.min(t + n.d * spb * 0.98, hardStop));
          voices.add(v);
        }
      }
    }
  }
}

function click(g, time, accent) {
  const o = g.ctx.createOscillator();
  const e = g.ctx.createGain();
  o.frequency.value = accent ? 1760 : 1180;
  e.gain.setValueAtTime(0.22, time);
  e.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
  o.connect(e).connect(g.speaker);
  o.start(time);
  o.stop(time + 0.06);
}

// How much audio the device prepares in advance. More is safer against crackling; less feels quicker to play.
export const BUFFERS = {
  low: { name: 'Small', hint: 'interactive' },
  medium: { name: 'Medium', hint: 0.04 },
  large: { name: 'Large', hint: 'playback' }
};
export function bufferSetting() {
  try {
    const saved = localStorage.getItem('tapeloft.buffer');
    if (BUFFERS[saved]) return saved;
  } catch { /* storage blocked */ }
  return matchMedia('(pointer: coarse)').matches ? 'large' : 'medium';
}

// Smooth playback renders the whole song to audio first and plays that one recording, so a slow
// device cannot stutter. Live playback makes every sound as it goes, so edits are heard at once.
export const PLAYBACK = { smooth: 'Smooth', live: 'Live' };
export function playbackSetting() {
  try {
    const saved = localStorage.getItem('tapeloft.playback');
    if (saved in PLAYBACK) return saved;
  } catch { /* storage blocked */ }
  return 'smooth';
}

// Longer songs than this would need too much memory to hold as one recording.
const SMOOTH_LIMIT = 8 * 60;

// Everything about a song that changes how it sounds.
export function mixKey(p) {
  // A track with nothing on it makes no sound, so adding one to record into does not count.
  const tracks = p.tracks.filter((t) => t.clips.length || t.solo).map(({ name, color, preset, autoParam, ...sound }) => sound);
  return JSON.stringify([p.id, p.bpm, p.sig, p.swing, p.master, p.loop.on ? p.loop.end : 0, tracks, tuningKey(p)]);
}

// The clips, with the audio each plays. A recording that holds one the song no longer has must not be
// played: it would sound what was just undone or deleted.
const clipsIn = (p) => p.tracks.flatMap((t) => t.clips.map((c) => `${c.id} ${c.audioId || ''}`));

export class Engine {
  constructor(getProject, buffers) {
    this.mix = null;
    this.rendering = null;
    // Set by the app to say when a render would get in the way, such as during a recording.
    this.holdOff = () => false;
    this.getProject = getProject;
    this.buffers = buffers;
    this.graph = null;
    this.playing = false;
    this.voices = new Set();
    this.position = 0;
  }

  get ctx() { return this.graph?.ctx; }

  // Start again with a new context, after the audio buffer setting changes.
  rebuild() {
    if (!this.graph) return;
    this.pause();
    this.stopPreview();
    this.graph.ctx.close();
    this.graph = null;
  }

  // Safari can leave the sound off once the microphone has been used, so begin afresh at the next Play.
  afterMic() { if (navigator.audioSession) this.stale = true; }

  // Must first be called from a user gesture.
  wake() {
    if (this.stale) { this.stale = false; this.rebuild(); }
    if (!this.graph) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      // Safari: play through the speaker even with the ring switch off.
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      this.graph = buildGraph(new Ctx({ latencyHint: BUFFERS[bufferSetting()].hint }));
      this.graph.sync(this.getProject(), true);
      this.graph.speaker.gain.value = this.muted ? 0 : 1;
    }
    if (this.ctx.state !== 'running') this.ctx.resume();
    return this.graph;
  }

  sync() {
    this.graph?.sync(this.getProject());
    this.tuneVoices();
    this.freshenSoon();
    // Something was taken out while its recording plays: play live until the new one is ready.
    if (this.playing && this.fromMix && !this.holdOff() && this.mixOutdated()) this.resync();
  }

  // Autotuned voices are made beforehand. Until one is ready, live playback has the voice as it was sung.
  tuneVoices() {
    const p = this.getProject();
    const key = tuningKey(p) && `${p.id} ${tuningKey(p)} ${this.buffers.size}`;
    if (key === this.tuning) return;
    this.tuning = key;
    if (!key) return;
    prepareTuned(p, this.buffers).then(() => { if (this.tuning === key && this.playing && !this.fromMix && !this.holdOff()) this.resync(); });
    this.onTuning?.();
  }

  // How far the tuned voices are, from 0 to 1, or null when what you hear is as it should be.
  tuningProgress() {
    const p = this.getProject();
    const made = tuningProgress(p, this.buffers);
    if (!this.playing || !this.fromMix || !this.mix) return made;
    // The recording of the song that is playing has to be made again with them as well.
    if (tunedParts(p).every((part) => this.mix.tuned.includes(part))) return null;
    return made === null ? 0.5 + (this.rendering?.progress || 0) / 2 : made / 2;
  }

  // Whether the recording still sounds something that has been removed.
  mixOutdated() {
    const now = new Set(clipsIn(this.getProject()));
    return !!this.mix && this.mix.clips.some((c) => !now.has(c));
  }

  get smooth() { return playbackSetting() === 'smooth'; }

  // Whether a recording of the song as it is now is ready to play.
  mixReady() { return this.mix?.key === mixKey(this.getProject()); }

  canSmooth() {
    const p = this.getProject();
    const beats = songEnd(p);
    return this.smooth && beats > 0 && (beats * 60) / p.bpm <= SMOOTH_LIMIT;
  }

  // Render the song to audio, unless that has been done already.
  async prepare() {
    // Loops again if the song was edited while it rendered.
    for (;;) {
      // Going back to what is already rendered drops any newer render.
      if (this.mixReady()) this.rendering = null;
      if (!this.canSmooth() || this.mixReady()) return;
      const p = this.getProject();
      const key = mixKey(p);
      if (this.rendering?.key !== key) {
        const copy = structuredClone(p);
        const job = { key, progress: 0, clips: clipsIn(copy), tuned: tunedParts(copy) };
        this.rendering = job;
        job.done = renderMix(copy, this.buffers, {
          beats: copy.loop.on ? copy.loop.end : 0,
          onProgress: (fraction) => { job.progress = fraction; },
          // A newer render replaces this one, so it need not finish.
          wanted: () => this.rendering === job
        });
        job.done.catch(() => {});
      }
      const job = this.rendering;
      try {
        const buffer = await job.done;
        if (this.rendering === job) {
          this.mix = { key, buffer, id: p.id, bpm: JSON.parse(key)[1], clips: job.clips, tuned: job.tuned };
          this.rendering = null;
          return;
        }
      } catch (err) {
        // What was rendered before lacks the newest recording, so play live instead.
        if (this.rendering === job) { this.rendering = null; this.mix = null; throw err; }
      }
    }
  }

  // After an edit, make the new recording once things have been quiet for a moment. A song that is
  // playing carries on with the old one until then.
  freshenSoon(delay = 700) {
    clearTimeout(this.freshening);
    if (!this.smooth) return;
    this.freshening = setTimeout(async () => {
      if (!this.canSmooth() || this.mixReady()) return;
      // Rendering while recording could make the microphone drop samples.
      if (this.holdOff()) return this.freshenSoon(2000);
      try { await this.prepare(); } catch (err) { console.warn(err); return; }
      if (!this.mixReady()) return this.freshenSoon();
      if (this.playing) this.swapMix();
    }, delay);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.graph) this.graph.speaker.gain.value = muted ? 0 : 1;
  }

  play({ countIn = false, noLoop = false, metronome } = {}) {
    this.wake();
    this.tuneVoices();
    this.halt();
    const p = this.getProject();
    const spb = 60 / p.bpm;
    const lead = countIn ? BAR * spb : 0;
    let start = this.position;
    if (p.loop.on && !noLoop && start >= p.loop.end - 0.01) start = p.loop.start;
    const t0 = this.ctx.currentTime + 0.08 + lead;
    if (countIn) for (let i = 0; i < BAR; i++) click(this.graph, t0 - lead + i * spb, i === 0);
    this.noLoop = noLoop;
    this.forceClick = metronome;
    this.startBeat = start;
    this.startTime = t0;
    this.segments = [{ t: t0, beat: start }];
    this.cursor = start;
    this.cursorTime = t0;
    this.fresh = true;
    this.playing = true;
    // An older recording of this song still beats stuttering; tempo changes would put it out of step.
    this.fromMix = this.canSmooth() && this.mix?.id === p.id && this.mix.bpm === p.bpm && !this.mixOutdated();
    if (this.fromMix) this.startMix(t0, start, !noLoop);
    this.tick();
    this.timer = setInterval(() => this.tick(), 25);
    this.onState?.();
    return { time: t0, beat: start };
  }

  // Play the rendered song from `beat`, going round the loop if it is on.
  startMix(time, beat, mayLoop) {
    const p = this.getProject();
    const spb = 60 / p.bpm;
    const { buffer } = this.mix;
    const from = beat * spb;
    if (from >= buffer.duration) return;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    if (mayLoop && p.loop.on && beat < p.loop.end) {
      source.loop = true;
      source.loopStart = p.loop.start * spb;
      source.loopEnd = Math.min(buffer.duration, p.loop.end * spb);
    }
    const edge = this.ctx.createGain();
    edge.gain.setValueAtTime(0, time);
    edge.gain.linearRampToValueAtTime(1, time + 0.005);
    source.connect(edge).connect(this.graph.meter);
    source.start(time, from);
    source.onended = () => edge.disconnect();
    const voice = {
      mix: true,
      end: source.loop ? Infinity : time + buffer.duration - from,
      release() {},
      kill(t) {
        if (t >= time) fadeNow(edge.gain, t);
        voice.end = t < time ? time : t + 0.04;
        source.stop(voice.end);
      }
    };
    this.voices.add(voice);
  }

  // Change to the newest recording while playing, without a gap.
  swapMix() {
    if (!this.fromMix) return this.resync();
    const t = this.ctx.currentTime + 0.06;
    let segment = this.segments[0];
    for (const s of this.segments) if (s.t <= t) segment = s;
    const beat = segment.beat + Math.max(0, t - segment.t) * (this.getProject().bpm / 60);
    for (const v of this.voices) if (v.mix) v.kill(t);
    this.startMix(t, beat, !this.noLoop);
  }

  tick() {
    const p = this.getProject();
    const spb = 60 / p.bpm;
    // Schedule far enough ahead that a busy screen cannot make notes late.
    // Background tabs throttle timers to about once a second, so look further ahead there.
    const horizon = this.ctx.currentTime + (document.hidden ? 1.5 : 0.35);
    for (const v of this.voices) if (v.end < this.ctx.currentTime) this.voices.delete(v);
    while (this.cursorTime < horizon - 1e-4) {
      const looping = p.loop.on && !this.noLoop && this.cursor < p.loop.end - 1e-6;
      let to = this.cursor + (horizon - this.cursorTime) / spb;
      if (looping) to = Math.min(to, p.loop.end);
      const hardStop = looping ? this.cursorTime + (p.loop.end - this.cursor) * spb : Infinity;
      // After a long stall, skip what is already past instead of playing it all at once.
      const missed = this.cursorTime + (to - this.cursor) * spb < this.ctx.currentTime - 0.05;
      if (!missed && !this.fromMix) {
        scheduleSpan(this.graph, p, this.buffers, {
          from: this.cursor, to, time: this.cursorTime, overlap: this.fresh, hardStop, voices: this.voices
        });
      }
      if (!missed && (p.metronome || this.forceClick)) {
        for (let b = Math.ceil(this.cursor - 1e-6); b < to - 1e-6; b++) {
          click(this.graph, this.cursorTime + (b - this.cursor) * spb, b % BAR === 0);
        }
      }
      this.cursorTime += (to - this.cursor) * spb;
      this.cursor = to;
      this.fresh = false;
      if (looping && this.cursor >= p.loop.end - 1e-6) {
        this.cursor = p.loop.start;
        this.fresh = true;
        this.segments.push({ t: this.cursorTime, beat: this.cursor });
      }
    }
    // The song has played to its end: go back to the start, instead of running on in silence.
    // Playing from beyond the end, recording and the metronome carry on for as long as you like.
    const end = songEnd(p);
    const looping = p.loop.on && this.cursor <= p.loop.end;
    if (!looping && !this.noLoop && !p.metronome && !this.forceClick && this.startBeat < end && this.now() > end + 2 / spb) {
      this.halt();
      this.position = 0;
      this.onEnd?.();
    }
  }

  // Current playhead in beats.
  now() {
    if (!this.playing) return this.position;
    const t = this.ctx.currentTime - (this.ctx.outputLatency || 0);
    while (this.segments.length > 1 && this.segments[1].t <= t) this.segments.shift();
    const s = this.segments[0];
    return s.beat + Math.max(0, t - s.t) * (this.getProject().bpm / 60);
  }

  halt() {
    clearInterval(this.timer);
    this.playing = false;
    const t = this.ctx?.currentTime ?? 0;
    for (const v of this.voices) v.kill(t);
    this.voices.clear();
    this.graph?.release();
    this.onState?.();
  }

  // Another screen is about to make sound: stop, including a Play still being prepared.
  quiet() {
    this.onQuiet?.();
    this.pause();
  }

  pause() {
    if (!this.playing) return;
    this.position = this.now();
    this.halt();
  }

  seek(beat) {
    const was = this.playing;
    this.halt();
    this.position = Math.max(0, beat);
    if (was) this.play();
  }

  // Restart scheduling from the current position, after tempo or audio clip edits.
  resync() {
    if (!this.playing) return;
    const beat = this.now();
    const opts = { noLoop: this.noLoop, metronome: this.forceClick };
    this.halt();
    this.position = beat;
    this.play(opts);
  }

  noteOn(track, pitch, vel = 0.85) {
    this.wake();
    this.sync();
    const chain = this.graph.chains.get(track.id);
    if (track.type === 'drum') return drum(this.ctx, chain.input, track.sound, pitch, this.ctx.currentTime, vel);
    if (track.type === 'sampler') {
      const buffer = this.buffers.get(track.pads[pitch]?.audioId);
      return buffer ? sample(this.ctx, chain.input, buffer, this.ctx.currentTime, vel) : null;
    }
    return voice(this.ctx, chain.input, track.sound, pitch, this.ctx.currentTime, vel);
  }

  noteOff(v) { v?.release(this.ctx.currentTime); }

  // Play a library loop once, through its own channel.
  preview(loop, bpm) {
    this.wake();
    this.stopPreview();
    const out = this.ctx.createGain();
    out.connect(this.graph.sum);
    const spb = 60 / bpm;
    const t0 = this.ctx.currentTime + 0.05;
    for (const n of loop.notes) {
      const t = t0 + n.s * spb;
      if (loop.type === 'drum') drum(this.ctx, out, loop.sound, n.p, t, n.v);
      else voice(this.ctx, out, loop.sound, n.p, t, n.v).release(t + n.d * spb);
    }
    this.previewOut = out;
  }

  stopPreview() {
    this.previewOut?.disconnect();
    this.previewOut = null;
  }
}

// `beats` makes the result at least that long, for a loop that reaches past the last clip.
export async function renderMix(project, buffers, { beats = 0, onProgress, wanted } = {}) {
  const spb = 60 / project.bpm;
  const end = songEnd(project) && Math.max(songEnd(project), beats);
  if (!end) throw new Error('This song has no clips yet. Add a clip, then export.');
  await loadSounds(project);
  await prepareTuned(project, buffers);
  const rate = 44100;
  const ctx = new OfflineAudioContext(2, Math.ceil((end * spb + 2.5) * rate), rate);
  const graph = buildGraph(ctx);
  graph.sync(project, true);
  // Making every note up front is very slow for a long song, because each one costs time until it
  // has finished. So pause the render now and then to add the next few notes. (Firefox cannot pause
  // one, and gets them all at the start.)
  const voices = new Set();
  const span = typeof ctx.suspend === 'function' ? Math.max(1, Math.round(1 / spb)) : end;
  const schedule = (from) => scheduleSpan(graph, project, buffers, { from, to: Math.min(end, from + span), time: from * spb, overlap: from === 0, voices });
  let abandon;
  const abandoned = new Promise((_, reject) => { abandon = reject; });
  for (let from = span; from < end; from += span) {
    ctx.suspend(from * spb - 0.05).then(() => {
      // Never resuming is how a render is dropped.
      if (wanted && !wanted()) return abandon(new Error('This render was replaced.'));
      onProgress?.(from / end);
      schedule(from);
      ctx.resume();
    });
  }
  schedule(0);
  const mix = await Promise.race([ctx.startRendering(), abandoned]);
  // The limiter is not a brick wall, so turn the whole mix down rather than let an export clip.
  const channels = [...Array(mix.numberOfChannels).keys()].map((i) => mix.getChannelData(i));
  let peak = 0;
  for (const data of channels) for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
  if (peak > 0.98) for (const data of channels) for (let i = 0; i < data.length; i++) data[i] *= 0.98 / peak;
  return mix;
}
