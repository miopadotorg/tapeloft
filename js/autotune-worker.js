// Tunes whole recordings away from the screen. The pitch of each is followed once, however often the settings change.
import { followPitch, tuneVoice } from './autotune.js';

const followed = new Map();
self.onmessage = ({ data: { job, sound, channels, rate, settings } }) => {
  try {
    if (!followed.has(sound)) {
      const mono = channels.length === 1 ? channels[0] : channels[0].map((v, i) => (v + channels[1][i]) / 2);
      followed.set(sound, followPitch(mono, rate, (progress) => self.postMessage({ job, progress })));
      if (followed.size > 40) followed.delete(followed.keys().next().value);
    }
    const out = tuneVoice(channels, rate, followed.get(sound), settings);
    self.postMessage({ job, out }, out.map((d) => d.buffer));
  } catch (err) {
    self.postMessage({ job, error: err.message });
  }
};
