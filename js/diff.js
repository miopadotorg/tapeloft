// Describes the difference between two versions of a song as small operations, and replays them.
// Undo uses this, and so does collaboration, so that two people's edits to different things both survive.
//
// Items with an `id` (tracks, clips, effects) are matched by it. Notes and automation points have none,
// so they are added and removed by value. Everything else is set field by field.

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const keyed = (list) => list.every((x) => isObj(x) && typeof x.id === 'string');
const valueList = (list) => list.every((x) => isObj(x) && x.id === undefined && (('p' in x && 's' in x) || 'b' in x));
const UNSAFE = new Set(['__proto__', 'constructor', 'prototype']);
const clone = (v) => (v !== null && typeof v === 'object' ? structuredClone(v) : v);

export function same(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a).filter((k) => a[k] !== undefined);
  return keys.length === Object.keys(b).filter((k) => b[k] !== undefined).length && keys.every((k) => same(a[k], b[k]));
}

// `skip(path, key)` leaves fields out of the comparison.
export function diff(from, to, skip = () => false) {
  const ops = [];
  object(from, to, [], ops, skip);
  return ops;
}

function object(a, b, path, ops, skip) {
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (skip(path, key)) continue;
    if (b[key] === undefined) {
      if (a[key] !== undefined) ops.push({ o: 'unset', path, key });
    } else value(a[key], b[key], path, key, ops, skip);
  }
}

function value(a, b, path, key, ops, skip) {
  if (isObj(a) && isObj(b)) return object(a, b, [...path, key], ops, skip);
  if (Array.isArray(a) && Array.isArray(b)) {
    const all = [...a, ...b];
    if (keyed(all)) return list(a, b, [...path, key], ops, skip);
    if (valueList(all)) {
      const remove = a.filter((x) => !b.some((y) => same(x, y)));
      const add = b.filter((y) => !a.some((x) => same(x, y)));
      if (remove.length || add.length) ops.push({ o: 'bag', path, key, add: clone(add), remove: clone(remove) });
      return;
    }
    // Fixed slots, such as sampler pads.
    if (a.length === b.length && all.every(isObj)) return a.forEach((x, i) => object(x, b[i], [...path, key, i], ops, skip));
  }
  if (!same(a, b)) ops.push({ o: 'set', path, key, value: clone(b) });
}

function list(a, b, path, ops, skip) {
  const before = new Map(a.map((x) => [x.id, x]));
  const after = new Set(b.map((x) => x.id));
  const order = a.map((x) => x.id).filter((id) => after.has(id));
  for (const x of a) if (!after.has(x.id)) ops.push({ o: 'del', path, id: x.id });
  b.forEach((y, i) => {
    if (before.has(y.id)) return object(before.get(y.id), y, [...path, { id: y.id }], ops, skip);
    const prev = i ? b[i - 1].id : null;
    ops.push({ o: 'ins', path, item: clone(y), after: prev });
    order.splice(prev === null ? 0 : order.indexOf(prev) + 1, 0, y.id);
  });
  if (order.some((id, i) => id !== b[i].id)) ops.push({ o: 'order', path, ids: b.map((x) => x.id) });
}

function resolve(doc, path) {
  let node = doc;
  for (const step of path) {
    if (node === null || typeof node !== 'object') return null;
    if (isObj(step)) node = Array.isArray(node) ? node.find((x) => x.id === step.id) : null;
    else if (UNSAFE.has(step)) return null;
    else node = node[step];
  }
  return node !== null && typeof node === 'object' ? node : null;
}

// Changes `doc` in place, so that code holding a track or clip keeps seeing it.
// An operation whose target no longer exists does nothing.
export function apply(doc, ops) {
  for (const op of ops) {
    const node = resolve(doc, op.path);
    if (!node || UNSAFE.has(op.key)) continue;
    if (op.o === 'set') node[op.key] = clone(op.value);
    else if (op.o === 'unset') delete node[op.key];
    else if (op.o === 'bag') {
      const items = Array.isArray(node[op.key]) ? node[op.key] : (node[op.key] = []);
      for (let i = items.length - 1; i >= 0; i--) if (op.remove.some((x) => same(x, items[i]))) items.splice(i, 1);
      for (const x of op.add) if (!items.some((y) => same(x, y))) items.push(clone(x));
      if (items[0] && 'b' in items[0]) items.sort((x, y) => x.b - y.b);
    } else if (!Array.isArray(node)) continue;
    else if (op.o === 'del') {
      const i = node.findIndex((x) => x.id === op.id);
      if (i >= 0) node.splice(i, 1);
    } else if (op.o === 'ins') {
      const found = node.find((x) => x.id === op.item.id);
      if (found) {
        for (const key of Object.keys(found)) delete found[key];
        Object.assign(found, clone(op.item));
      } else {
        const at = op.after === null ? 0 : node.findIndex((x) => x.id === op.after) + 1;
        node.splice(op.after !== null && at === 0 ? node.length : at, 0, clone(op.item));
      }
    } else if (op.o === 'order') {
      const rank = (x) => { const i = op.ids.indexOf(x.id); return i < 0 ? op.ids.length : i; };
      node.sort((x, y) => rank(x) - rank(y));
    }
  }
  return doc;
}
