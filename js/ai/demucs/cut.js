// Makes an ONNX model end earlier: keeps only the steps that lead to the named results. The file is
// a protocol buffer, so this only has to copy the right pieces of it.
const text = new TextDecoder();

// Every field of a message as [number, wire type, start of the field, start and end of its content].
function* fields(b, at, end) {
  const varint = () => { let v = 0; let scale = 1; for (;;) { const x = b[at++]; v += (x & 127) * scale; if (x < 128) return v; scale *= 128; } };
  while (at < end) {
    const from = at;
    const tag = varint();
    const wire = tag % 8;
    let start = at;
    if (wire === 0) varint();
    else if (wire === 1) at += 8;
    else if (wire === 5) at += 4;
    else if (wire === 2) { const size = varint(); start = at; at += size; } else throw new Error('Not a model file.');
    yield [Math.floor(tag / 8), wire, from, start, at];
  }
}

const varint = (v) => { const out = []; while (v >= 128) { out.push((v % 128) | 128); v = Math.floor(v / 128); } out.push(v); return out; };
const field = (number, bytes) => [number * 8 + 2, ...varint(bytes.length), ...bytes];

// names: results, all of them ordinary numbers. Returns the smaller model.
export function cutModel(model, names) {
  const b = new Uint8Array(model);
  const whole = [...fields(b, 0, b.length)];
  const graph = whole.find(([n]) => n === 7);
  const parts = [...fields(b, graph[3], graph[4])];
  const steps = parts.filter(([n]) => n === 1).map((p) => {
    const step = { p, in: [], out: [] };
    for (const [n, , , s, e] of fields(b, p[3], p[4])) if (n === 1 || n === 2) step[n === 1 ? 'in' : 'out'].push(text.decode(b.subarray(s, e)));
    return step;
  });
  const maker = new Map(steps.flatMap((s) => s.out.map((o) => [o, s])));
  const kept = new Set();
  const todo = [...names];
  while (todo.length) {
    const s = maker.get(todo.pop());
    if (s && !kept.has(s.p)) { kept.add(s.p); todo.push(...s.in); }
  }
  if (names.some((n) => !maker.has(n))) throw new Error('This is not the expected model.');
  const encode = new TextEncoder();
  // A result: its name, and its type, which is a tensor of 32-bit numbers.
  const results = names.map((n) => Uint8Array.from(field(12, [...field(1, [...encode.encode(n)]), ...field(2, field(1, [8, 1]))])));
  const pieces = [...parts.filter((p) => (p[0] === 1 ? kept.has(p) : p[0] !== 12 && p[0] !== 13)).map((p) => b.subarray(p[2], p[4])), ...results];
  const size = pieces.reduce((s, p) => s + p.length, 0);
  const head = Uint8Array.from([7 * 8 + 2, ...varint(size)]);
  const rest = whole.filter((p) => p !== graph).map((p) => b.subarray(p[2], p[4]));
  const all = [...rest, head, ...pieces];
  const out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
  let at = 0;
  for (const p of all) { out.set(p, at); at += p.length; }
  return out;
}
