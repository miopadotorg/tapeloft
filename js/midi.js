// Reads the notes out of a Standard MIDI File. Times come back in beats.
const DRUMS = { 35: 0, 36: 0, 38: 1, 40: 1, 39: 2, 42: 3, 44: 3, 46: 4, 41: 5, 43: 5, 45: 5, 47: 5, 48: 5, 50: 5, 37: 6, 70: 7, 69: 7, 82: 7, 49: 8, 57: 8, 51: 8 };

export function parseMidi(bytes) {
  const data = new DataView(bytes);
  const bad = () => new Error('Tapeloft could not read that MIDI file.');
  if (data.byteLength < 14 || data.getUint32(0) !== 0x4d546864) throw bad();
  const division = data.getUint16(12);
  if (division & 0x8000) throw bad();
  let at = 8 + data.getUint32(4);
  const notes = [];
  const drums = [];
  let bpm = 0;
  while (at + 8 <= data.byteLength) {
    const kind = data.getUint32(at);
    const end = Math.min(data.byteLength, at + 8 + data.getUint32(at + 4));
    let p = at + 8;
    at = end;
    if (kind !== 0x4d54726b) continue;
    const byte = () => data.getUint8(p++);
    const varint = () => {
      let v = 0;
      let b;
      do { b = byte(); v = v * 128 + (b & 127); } while (b & 128 && p < end);
      return v;
    };
    let tick = 0;
    let status = 0;
    const open = new Map();
    while (p < end) {
      tick += varint();
      let first = byte();
      if (first === 0xff) {
        const type = byte();
        const len = varint();
        if (type === 0x51 && len === 3 && !bpm) bpm = 60000000 / ((data.getUint8(p) << 16) | data.getUint16(p + 1));
        p += len;
        continue;
      }
      if (first === 0xf0 || first === 0xf7) { p += varint(); continue; }
      if (first & 0x80) { status = first; first = byte(); }
      const high = status & 0xf0;
      const second = high === 0xc0 || high === 0xd0 ? 0 : byte();
      if (high !== 0x80 && high !== 0x90) continue;
      const channel = status & 15;
      const key = channel * 128 + first;
      const beat = tick / division;
      const held = open.get(key);
      if (held) {
        open.delete(key);
        const note = { p: held.p, s: held.s, d: Math.max(0.0625, beat - held.s), v: held.v };
        if (channel === 9) drums.push({ ...note, p: DRUMS[first] ?? 6, d: 0.25 });
        else notes.push(note);
      }
      if (high === 0x90 && second > 0) open.set(key, { p: first, s: beat, v: second / 127 });
    }
  }
  if (!notes.length && !drums.length) throw new Error('Tapeloft found no notes in that MIDI file.');
  return { notes, drums, bpm: Math.round(bpm) };
}
