// The tuned versions of recordings. The recording itself is never changed: a track says how it wants its
// voice tuned, and the player asks here for that version.
import { followPitch, tuneVoice } from './autotune.js';

const KEEP = 3; // versions of one recording
const made = new WeakMap(); // recording -> Map(settings -> { buffer, done })
const numbers = new WeakMap();
let count = 0;
let worker = null;
const jobs = new Map();

const wants = (t) => t.type === 'audio' && t.autotune?.on;
const settingsOf = (t, project) => ({ key: { root: project.key.root, scale: project.key.scale }, amount: t.autotune.amount, speed: t.autotune.speed });

// Everything that decides how the tuned tracks of a song sound.
export const tuningKey = (project) => (project.tracks.some(wants) ? JSON.stringify([project.key, project.tracks.filter(wants).map((t) => [t.autotune, t.clips.map((c) => c.audioId)])]) : '');

function start() {
  worker = new Worker(new URL('./autotune-worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = ({ data }) => { const job = jobs.get(data.job); if (data.progress) return job?.onProgress(data.progress); jobs.delete(data.job); if (data.error) job?.reject(new Error(data.error)); else job?.resolve(data.out); };
  worker.onerror = () => { for (const job of jobs.values()) job.reject(new Error('The worker stopped.')); jobs.clear(); worker = null; };
}

async function tune(buffer, settings, onProgress) {
  const rate = buffer.sampleRate;
  const channels = Array.from({ length: Math.min(2, buffer.numberOfChannels) }, (_, i) => buffer.getChannelData(i));
  if (!numbers.has(buffer)) numbers.set(buffer, ++count);
  let out;
  try {
    if (!worker) start();
    const copies = channels.map((d) => d.slice());
    out = await new Promise((resolve, reject) => {
      const job = `${numbers.get(buffer)}-${jobs.size}-${performance.now()}`;
      jobs.set(job, { resolve, reject, onProgress });
      worker.postMessage({ job, sound: numbers.get(buffer), channels: copies, rate, settings }, copies.map((d) => d.buffer));
    });
  } catch (err) {
    console.warn(err); // no worker here: do it on the spot
    const mono = channels.length === 1 ? channels[0] : channels[0].map((v, i) => (v + channels[1][i]) / 2);
    out = tuneVoice(channels, rate, followPitch(mono, rate), settings);
  }
  const result = new AudioBuffer({ length: buffer.length, numberOfChannels: out.length, sampleRate: rate });
  out.forEach((d, i) => result.copyToChannel(d, i));
  return result;
}

// Makes the versions this song needs that are not there yet.
export async function prepareTuned(project, buffers) {
  const waiting = [];
  for (const t of project.tracks.filter(wants)) {
    const settings = settingsOf(t, project);
    const name = JSON.stringify(settings);
    for (const id of new Set(t.clips.map((c) => c.audioId))) {
      const buffer = buffers.get(id);
      if (!buffer) continue;
      if (!made.has(buffer)) made.set(buffer, new Map());
      const versions = made.get(buffer);
      let version = versions.get(name);
      if (version) versions.delete(name); // and back in, as the newest
      else {
        version = { progress: 0 };
        const mine = version;
        // Following the pitch is the longer part of the work.
        mine.done = tune(buffer, settings, (part) => { mine.progress = part * 0.6; }).then((b) => { mine.buffer = b; }, (err) => { console.warn(err); mine.failed = true; });
      }
      versions.set(name, version);
      while (versions.size > KEEP) versions.delete(versions.keys().next().value);
      waiting.push(version.done);
    }
  }
  await Promise.all(waiting);
}

// How far the tuned versions this song needs are, from 0 to 1, or null when there is nothing to wait for.
export function tuningProgress(project, buffers) {
  const all = [];
  for (const t of project.tracks.filter(wants)) {
    const name = JSON.stringify(settingsOf(t, project));
    for (const id of new Set(t.clips.map((c) => c.audioId))) {
      const version = made.get(buffers.get(id))?.get(name);
      if (version && !version.failed) all.push(version.buffer ? 1 : version.progress);
    }
  }
  return all.every((v) => v === 1) ? null : all.reduce((sum, v) => sum + v, 0) / all.length;
}

// Which recordings are tuned, and how.
export const tunedParts = (project) => project.tracks.filter(wants).flatMap((t) => t.clips.map((c) => `${c.audioId} ${JSON.stringify(settingsOf(t, project))}`));

// What this track plays for a recording: the tuned version if it wants one and it is ready.
export function voiceFor(t, project, buffer) {
  return (buffer && wants(t) && made.get(buffer)?.get(JSON.stringify(settingsOf(t, project)))?.buffer) || buffer;
}
