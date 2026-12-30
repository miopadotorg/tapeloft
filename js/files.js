// Encoding and saving: WAV, MP3, zip and project files.
export function encodeWav(buffer) {
  const channels = buffer.numberOfChannels;
  const bytes = buffer.length * channels * 2;
  const view = new DataView(new ArrayBuffer(44 + bytes));
  const text = (at, s) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + bytes, true); text(8, 'WAVE');
  text(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, channels, true); view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true); view.setUint16(34, 16, true);
  text(36, 'data'); view.setUint32(40, bytes, true);
  const data = Array.from({ length: channels }, (_, i) => buffer.getChannelData(i));
  let at = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < channels; ch++, at += 2) {
      view.setInt16(at, Math.max(-1, Math.min(1, data[ch][i])) * 32767, true);
    }
  }
  return new Uint8Array(view.buffer);
}

export async function encodeMp3(buffer) {
  if (!window.lamejs) throw new Error('The MP3 encoder did not load. Check your connection, or export WAV.');
  const encoder = new window.lamejs.Mp3Encoder(2, buffer.sampleRate, 192);
  const toInt = (f) => {
    const out = new Int16Array(f.length);
    for (let i = 0; i < f.length; i++) out[i] = Math.max(-1, Math.min(1, f[i])) * 32767;
    return out;
  };
  const left = toInt(buffer.getChannelData(0));
  const right = toInt(buffer.getChannelData(Math.min(1, buffer.numberOfChannels - 1)));
  const parts = [];
  for (let i = 0; i < left.length; i += 1152) {
    const part = encoder.encodeBuffer(left.subarray(i, i + 1152), right.subarray(i, i + 1152));
    if (part.length) parts.push(part);
    if (i % (1152 * 400) === 0) await new Promise((r) => setTimeout(r));
  }
  parts.push(encoder.flush());
  return new Blob(parts, { type: 'audio/mpeg' });
}

const CRC = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

// Uncompressed zip of [name, bytes] pairs.
export function zipFiles(files) {
  const record = (size, fields) => {
    const v = new DataView(new ArrayBuffer(size));
    for (const [at, value, width] of fields) width === 4 ? v.setUint32(at, value, true) : v.setUint16(at, value, true);
    return new Uint8Array(v.buffer);
  };
  const body = [];
  const directory = [];
  let offset = 0;
  let listed = 0;
  for (const [name, data] of files) {
    let crc = 0xffffffff;
    for (let i = 0; i < data.length; i++) crc = CRC[(crc ^ data[i]) & 255] ^ (crc >>> 8);
    crc = (crc ^ 0xffffffff) >>> 0;
    const file = new TextEncoder().encode(name);
    const common = (base) => [[base, 20, 2], [base + 2, 0x800, 2], [base + 8, 0x21, 2], [base + 10, crc, 4], [base + 14, data.length, 4], [base + 18, data.length, 4], [base + 22, file.length, 2]];
    const local = record(30, [[0, 0x04034b50, 4], ...common(4)]);
    const central = record(46, [[0, 0x02014b50, 4], [4, 20, 2], ...common(6), [42, offset, 4]]);
    body.push(local, file, data);
    directory.push(central, file);
    offset += local.length + file.length + data.length;
    listed += central.length + file.length;
  }
  const end = record(22, [[0, 0x06054b50, 4], [8, files.length, 2], [10, files.length, 2], [12, listed, 4], [16, offset, 4]]);
  return new Blob([...body, ...directory, end], { type: 'application/zip' });
}
// The names of a set of files as track names: "My Song - Drums.wav" and "My Song - Bass.wav"
// become "Drums" and "Bass" in a song called "My Song".
export function stemNames(files) {
  const bare = files.map((f) => f.replace(/\.[^.]+$/, ''));
  let same = 0;
  while (bare.length > 1 && same < bare[0].length && bare.every((s) => s[same] === bare[0][same])) same++;
  const shared = bare[0]?.slice(0, same).match(/^(.*?)(?: - | – |_)(?:.*(?: - | – |_))?/);
  const cut = shared?.[0].length || 0;
  return { song: shared?.[0].replace(/( - | – |_)$/, '') || '', tracks: bare.map((s) => s.slice(cut).trim() || s) };
}

export const zipOne = (name, data) => zipFiles([[name, data]]);

const toBase64 = (bytes) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
};
const fromBase64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export function projectFile(project, buffers) {
  const audio = {};
  const keep = (id) => {
    // Built-in pad sounds are synthesized again on load.
    if (id && !id.startsWith('kit-') && buffers.has(id)) audio[id] ??= toBase64(encodeWav(buffers.get(id)));
  };
  for (const t of project.tracks) {
    for (const c of t.clips) if (c.type === 'audio') { keep(c.audioId); keep(c.originalAudioId); c.takes?.forEach(keep); }
    for (const pad of t.pads || []) keep(pad.audioId);
  }
  // The link to a shared song stays out of the file.
  return new Blob([JSON.stringify({ app: 'tapeloft', project: { ...project, cloud: undefined }, audio })], { type: 'application/json' });
}

export async function readProjectFile(file, decode) {
  let data;
  try { data = JSON.parse(await file.text()); } catch { throw new Error('That file is not a Tapeloft project.'); }
  if (data.app !== 'tapeloft' || !Array.isArray(data.project?.tracks)) throw new Error('That file is not a Tapeloft project.');
  const audio = [];
  for (const [id, b64] of Object.entries(data.audio || {})) audio.push([id, await decode(fromBase64(b64).buffer)]);
  return { project: data.project, audio };
}

const hosted = () => typeof window.claude?.use === 'function';
export const isHosted = hosted;

// Saves through the host page's download capability when there is one.
export async function saveFile(filename, blob) {
  const name = filename.replace(/[\\/:*?"<>|]+/g, '-');
  if (hosted()) {
    const downloads = await window.claude.use('downloads');
    if (!downloads) throw new Error('Downloads are not available in this view. Open the app in a desktop browser.');
    await downloads.save({ filename: name, data: blob });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
