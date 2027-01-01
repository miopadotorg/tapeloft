import { decodeSound } from './mp3.js';

// Sound from a file. From a video, only the sound: its audio track is read piece by piece and the
// picture is never loaded, so a large phone video does not fill the memory.
export const SOUND_FILES = 'audio/*,video/mp4,video/quicktime,video/webm,.mp4,.m4v,.mov,.webm';
export const isVideo = (f) => /^video\//.test(f.type) || /\.(mp4|m4v|mov|3gp|webm|mkv)$/i.test(f.name);

const LONGEST = 60 * 60; // seconds
const WHOLE = 700e6; // bytes a browser can be asked to take in one go
const decode = (bytes) => decodeSound(new OfflineAudioContext(1, 1, 44100), bytes);
const problem = (message) => Object.assign(new Error(message), { friendly: true });

export async function readSound(file) {
  if (!isVideo(file)) return decode(await file.arrayBuffer());
  let track = null;
  try { track = await findTrack(file); } catch (err) { console.warn(err); }
  if (track?.none) throw problem(`“${file.name}” has no sound in it.`);
  if (track?.seconds > LONGEST) throw problem(`“${file.name}” is longer than an hour. Trim it first.`);
  if (track?.samples) {
    try { return trimStart(await decode(await soundStream(file, track)), track); } catch (err) { console.warn(err); }
  }
  // Other kinds of video, such as WebM, go to the browser whole.
  if (file.size > WHOLE) throw problem(`“${file.name}” is too large to read here. Save it as MP4, or trim it first.`);
  try { return await decode(await file.arrayBuffer()); } catch {
    throw problem(`No sound could be read from “${file.name}”. It may have none, or use a kind this browser does not know.`);
  }
}

// ---- MP4 and MOV ----
const nameAt = (v, at) => String.fromCharCode(v.getUint8(at), v.getUint8(at + 1), v.getUint8(at + 2), v.getUint8(at + 3));
const long = (v, at) => v.getUint32(at) * 2 ** 32 + v.getUint32(at + 4);

// The boxes inside a stretch of a view: { name: [[from, to], …] }
function boxes(v, from, to) {
  const found = {};
  for (let at = from; at + 8 <= to;) {
    let size = v.getUint32(at);
    let head = 8;
    if (size === 1) { size = long(v, at + 8); head = 16; } else if (size === 0) size = to - at;
    if (size < head) break;
    (found[nameAt(v, at + 4)] ||= []).push([at + head, Math.min(to, at + size)]);
    at += size;
  }
  return found;
}

async function findTrack(file) {
  let moov = null;
  for (let at = 0; at + 8 <= file.size;) {
    const v = new DataView(await file.slice(at, at + 16).arrayBuffer());
    let size = v.getUint32(0);
    if (size === 1 && v.byteLength >= 16) size = long(v, 8);
    else if (size === 0) size = file.size - at;
    const name = nameAt(v, 4);
    if (at === 0 && !['ftyp', 'moov', 'mdat', 'wide', 'free', 'skip'].includes(name)) return null; // not an MP4
    if (name === 'moof') return null; // cut in fragments, as live recordings are
    if (name === 'moov') moov = new DataView(await file.slice(at, at + size).arrayBuffer());
    if (size < 8) break;
    at += size;
  }
  if (!moov) return null;
  const top = boxes(moov, moov.getUint32(0) === 1 ? 16 : 8, moov.byteLength);
  if (top.mvex) return null;
  let sound = false;
  for (const [from, to] of top.trak || []) {
    const trak = boxes(moov, from, to);
    const mdia = boxes(moov, ...trak.mdia[0]);
    if (nameAt(moov, mdia.hdlr[0][0] + 8) !== 'soun') continue;
    sound = true;
    const track = readTrack(moov, trak, mdia);
    if (track) return track;
  }
  return sound ? null : { none: true };
}

function readTrack(v, trak, mdia) {
  const stbl = boxes(v, ...boxes(v, ...mdia.minf[0]).stbl[0]);
  const at = (name) => stbl[name]?.[0][0];
  const newer = v.getUint8(mdia.mdhd[0][0]) === 1;
  const mdhd = mdia.mdhd[0][0];
  const scale = v.getUint32(mdhd + (newer ? 20 : 12));
  const seconds = (newer ? long(v, mdhd + 24) : v.getUint32(mdhd + 16)) / scale;
  const codec = readCodec(v, ...stbl.stsd[0]);
  if (!codec) return null;

  // Where every sample is: samples lie in chunks, and stsc says how many are in each.
  const same = v.getUint32(at('stsz') + 4);
  const count = v.getUint32(at('stsz') + 8);
  const sizeOf = (i) => same || v.getUint32(at('stsz') + 12 + i * 4);
  const wide = at('co64') != null;
  const chunks = wide ? at('co64') : at('stco');
  const runs = v.getUint32(at('stsc') + 4);
  const samples = [];
  let run = 0;
  for (let c = 0; c < v.getUint32(chunks + 4) && samples.length < count; c++) {
    while (run + 1 < runs && v.getUint32(at('stsc') + 8 + (run + 1) * 12) <= c + 1) run++;
    let place = wide ? long(v, chunks + 8 + c * 8) : v.getUint32(chunks + 8 + c * 4);
    for (let i = v.getUint32(at('stsc') + 12 + run * 12); i > 0 && samples.length < count; i--) {
      const size = sizeOf(samples.length);
      samples.push([place, size]);
      place += size;
    }
  }
  // Encoders put a moment of silence first, and the edit list says how much to leave out.
  let skip = 0;
  const list = trak.edts && boxes(v, ...trak.edts[0]).elst?.[0][0];
  if (list != null) {
    const big = v.getUint8(list) === 1;
    for (let i = 0; i < v.getUint32(list + 4); i++) {
      const start = big ? long(v, list + 8 + i * 20 + 8) : v.getInt32(list + 8 + i * 12 + 4);
      if (start >= 0 && start < scale) { skip = start / scale; break; }
    }
  }
  return { samples, seconds, skip, codec, each: v.getUint32(at('stts') + 12) / scale };
}

// How the sound is packed: AAC (nearly always) or MP3. Null for anything else.
function readCodec(v, from, to) {
  if (nameAt(v, from + 12) !== 'mp4a') return null;
  let at = -1;
  for (let i = from + 16; i + 4 <= to; i++) if (nameAt(v, i) === 'esds') { at = i + 8; break; }
  if (at < 0) return null;
  const length = () => { let n = 0; let b; do { b = v.getUint8(at++); n = n * 128 + (b & 127); } while (b & 128); return n; };
  let kind = 0;
  while (at < to) {
    const tag = v.getUint8(at++);
    const size = length();
    if (tag === 3) { const flags = v.getUint8(at + 2); at += 3 + (flags & 128 ? 2 : 0) + (flags & 32 ? 2 : 0); if (flags & 64) at += v.getUint8(at) + 1; }
    else if (tag === 4) { kind = v.getUint8(at); at += 13; if (kind === 0x69 || kind === 0x6b) return { mp3: true }; }
    else if (tag === 5) {
      if (kind !== 0x40) return null;
      const bits = (v.getUint8(at) << 8) | v.getUint8(at + 1);
      const type = bits >> 11;
      const rate = (bits >> 7) & 15;
      const channels = (bits >> 3) & 15;
      // Types 5 and 29 are AAC-LC with extra layers, which decoders find by themselves.
      if (![2, 5, 29].includes(type) || rate > 12 || !channels || channels > 7) return null;
      return { rate, channels };
    } else at += size;
  }
  return null;
}

// The samples in a row, each AAC one with the header (ADTS) that lets it stand without its MP4.
async function soundStream(file, { samples, codec }) {
  const extra = codec.mp3 ? 0 : 7;
  const out = new Uint8Array(samples.reduce((n, [, size]) => n + size + extra, 0));
  const pieces = [];
  let to = 0;
  for (const [place, size] of samples) {
    if (extra) {
      const n = size + 7;
      out.set([0xff, 0xf1, (1 << 6) | (codec.rate << 2) | (codec.channels >> 2), ((codec.channels & 3) << 6) | (n >> 11), (n >> 3) & 255, ((n & 7) << 5) | 31, 0xfc], to);
    }
    const last = pieces.at(-1);
    if (last && last.end === place) { last.end += size; last.parts.push([to + extra, size]); }
    else pieces.push({ from: place, end: place + size, parts: [[to + extra, size]] });
    to += size + extra;
  }
  for (let i = 0; i < pieces.length; i += 24) {
    await Promise.all(pieces.slice(i, i + 24).map(async ({ from, end, parts }) => {
      const data = new Uint8Array(await file.slice(from, end).arrayBuffer());
      let at = 0;
      for (const [where, size] of parts) { out.set(data.subarray(at, at + size), where); at += size; }
    }));
  }
  return out.buffer;
}

// Firefox leaves out the first AAC sample by itself: it only warms the decoder up.
function trimStart(buffer, { samples, skip: silence, codec, each }) {
  const gone = codec.mp3 ? 0 : Math.max(0, Math.round(samples.length - buffer.duration / each)) * each;
  const skip = Math.round(Math.max(0, silence - gone) * buffer.sampleRate);
  if (!skip || skip >= buffer.length) return buffer;
  const out = new AudioBuffer({ length: buffer.length - skip, numberOfChannels: buffer.numberOfChannels, sampleRate: buffer.sampleRate });
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) out.copyToChannel(buffer.getChannelData(ch).subarray(skip), ch);
  return out;
}
