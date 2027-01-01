// Decodes sound to the same timing in every browser.
//
// An MP3 starts with a moment of padding, and its first frame says how much. Chrome and Firefox leave it
// out; Safari can keep it, which makes a drum or a note come in some 25 ms late.
const DECODER = 529; // what every decoder adds by itself
const FRAME = 1152;

// From the first frame: { rate, frames, start, end }, the last two in samples, or null when it does not say.
export function padding(bytes) {
  const d = new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 65536));
  let at = 0;
  // Skip a title and cover in front (ID3).
  if (d[0] === 0x49 && d[1] === 0x44 && d[2] === 0x33) at = 10 + ((d[6] << 21) | (d[7] << 14) | (d[8] << 7) | d[9]);
  // MPEG-1 layer III, as all of ours are. The older low-rate kinds have shorter frames.
  if (d[at] !== 0xff || (d[at + 1] & 0xfe) !== 0xfa) return null;
  const rate = [44100, 48000, 32000][(d[at + 2] >> 2) & 3];
  at += 4 + (d[at + 1] & 1 ? 0 : 2) + (d[at + 3] >> 6 === 3 ? 17 : 32);
  const name = String.fromCharCode(...d.subarray(at, at + 4));
  if (name !== 'Info' && name !== 'Xing') return null;
  const flags = d[at + 7];
  if (!(flags & 1)) return null;
  const frames = ((d[at + 8] << 24) | (d[at + 9] << 16) | (d[at + 10] << 8) | d[at + 11]) >>> 0;
  const gap = at + 12 + (flags & 2 ? 4 : 0) + (flags & 4 ? 100 : 0) + (flags & 8 ? 4 : 0) + 21;
  if (gap + 3 > d.length) return null;
  const start = (d[gap] << 4) | (d[gap + 1] >> 4);
  const end = ((d[gap + 1] & 15) << 8) | d[gap + 2];
  return start || end ? { rate, frames, start: start + DECODER, end: Math.max(0, end - DECODER) } : null;
}

export async function decodeSound(ctx, bytes) {
  const pad = padding(bytes);
  const buffer = await ctx.decodeAudioData(bytes);
  return pad ? withoutPadding(buffer, pad) : buffer;
}

function withoutPadding(buffer, { rate, frames, start, end }) {
  const scale = buffer.sampleRate / rate;
  // What is there beyond the sound itself. Some decoders also play the first frame, which is silent.
  const extra = Math.round(buffer.length / scale) - (frames * FRAME - start - end);
  const first = extra >= start + end + FRAME - 64 ? FRAME : 0;
  if (extra < start / 2) return buffer;
  const from = Math.round((start + first) * scale);
  const length = Math.min(buffer.length - from, Math.round((frames * FRAME - start - end) * scale));
  if (length <= 0) return buffer;
  const out = new AudioBuffer({ length, numberOfChannels: buffer.numberOfChannels, sampleRate: buffer.sampleRate });
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) out.copyToChannel(buffer.getChannelData(ch).subarray(from, from + length), ch);
  return out;
}
