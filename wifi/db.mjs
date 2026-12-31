// The shared data of one Wi-Fi server, kept in memory and saved to db.json. The rules are in js/shared-rules.js.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { openRules } from '../js/shared-rules.js';

export { Refused } from '../js/shared-rules.js';

export function openDatabase(folder, onInsert) {
  const file = path.join(folder, 'db.json');
  let data = {};
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (err) { if (err.code !== 'ENOENT') throw err; }

  let timer = null;
  const flush = () => {
    clearTimeout(timer);
    timer = null;
    fs.writeFileSync(`${file}.new`, JSON.stringify(data), { mode: 0o600 });
    fs.renameSync(`${file}.new`, file);
  };
  const random = { uuid: () => crypto.randomUUID(), secret: () => crypto.randomBytes(16).toString('hex') };
  const rules = openRules(data, { random, onInsert, onChange: () => { timer ??= setTimeout(flush, 300); } });
  return { ...rules, flush };
}
