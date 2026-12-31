// Making sure a recording can be heard, and saying why when nothing can.
import { clipBeats } from './model.js';

const WINDOW = 0.05; // seconds
const TARGET = 0.16; // how loud the sung parts should be (RMS)
const MOST = 30;
export const NOTHING = 0.0006; // quieter than this is a muted or unplugged microphone

// How loud the parts with a voice in them are, leaving out the pauses.
export function voiceLevel(buffer) {
  const data = buffer.getChannelData(0);
  const size = Math.max(1, Math.round(WINDOW * buffer.sampleRate));
  const levels = [];
  for (let at = 0; at < data.length; at += size) {
    const end = Math.min(data.length, at + size);
    let sum = 0;
    let mean = 0;
    for (let i = at; i < end; i++) { mean += data[i]; sum += data[i] * data[i]; }
    mean /= end - at;
    levels.push(Math.sqrt(Math.max(0, sum / (end - at) - mean * mean)));
  }
  levels.sort((a, b) => a - b);
  // One loud knock must not decide, so measure from just under the top.
  const top = levels[Math.floor((levels.length - 1) * 0.97)];
  const sung = levels.filter((v) => v > top * 0.2);
  return sung[Math.floor((sung.length - 1) * 0.75)] || 0;
}

// Phone microphones record quietly, as browsers give the raw signal. Turn a quiet take up in place,
// rounding off knocks and pops that would clip. Returns the gain used, or 0 when there is no voice.
export function levelVoice(buffer) {
  const level = voiceLevel(buffer);
  if (level < NOTHING) return 0;
  const gain = Math.min(MOST, TARGET / level);
  if (gain <= 1.1) return 1;
  const knee = 0.8;
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < data.length; i++) {
      const v = data[i] * gain;
      const a = Math.abs(v);
      data[i] = a <= knee ? v : Math.sign(v) * (knee + (1 - knee) * Math.tanh((a - knee) / (1 - knee)));
    }
  }
  return gain;
}

export const audible = (project, t) => !t.mute && t.vol > 0 && (t.solo || !project.tracks.some((x) => x.solo));

// Why pressing Play from `beat` would be silent, in words, or null when something will sound.
export function whySilent(project, buffers, { beat = 0, muted = false } = {}) {
  if (muted) return 'The sound is muted. Press the speaker button to turn it on.';
  if (project.master.vol <= 0) return 'The song volume is all the way down. Turn it up in the Mixer.';
  const filled = project.tracks.filter((t) => t.clips.length);
  if (!filled.length) return 'This song is empty. Record a voice, play an instrument or make a beat first.';
  const on = filled.filter((t) => audible(project, t));
  if (!on.length) {
    const solo = project.tracks.find((t) => t.solo);
    return solo ? `Only “${solo.name}” can be heard, because its solo (S) is on. Turn it off in the Mixer.`
      : 'Every track is muted or turned down. Turn them up in the Mixer.';
  }
  const clips = on.flatMap((t) => t.clips);
  const lost = (c) => c.type === 'audio' && !buffers.get(c.audioId);
  if (clips.every(lost)) return 'The recordings of this song are missing from this browser. Import them again.';
  const { loop } = project;
  const looping = loop.on && beat < loop.end;
  const ahead = clips.some((c) => !lost(c) && c.start + clipBeats(c, project.bpm) > (looping ? Math.min(beat, loop.start) : beat) && (!looping || c.start < loop.end));
  if (ahead) return null;
  return looping ? 'The loop is on over an empty part of the song. Turn the loop off to hear the rest.'
    : 'There is nothing after the playhead. Go back to the start to hear the song.';
}
