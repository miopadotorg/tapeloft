// Writes sw-files.js: every file of the app with its hash and size, for working offline.
// Run it after changing any file of the app: node tools/build-offline.mjs
// With --check it only says whether the list is up to date.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = {};
const walk = (at) => {
  for (const entry of fs.readdirSync(path.join(root, at), { withFileTypes: true })) {
    const name = path.posix.join(at, entry.name);
    if (entry.name.startsWith('.')) continue;
    if (entry.isDirectory()) walk(name);
    else {
      const data = fs.readFileSync(path.join(root, name));
      // config.js holds your own settings, so a changed one is fine.
      files[name] = [name === 'js/config.js' ? '' : crypto.createHash('sha256').update(data).digest('hex').slice(0, 16), data.length];
    }
  }
};
['css', 'icons', 'js', 'samples'].forEach(walk);
for (const name of ['index.html', 'manifest.webmanifest']) {
  const data = fs.readFileSync(path.join(root, name));
  files[name] = [crypto.createHash('sha256').update(data).digest('hex').slice(0, 16), data.length];
}
const sorted = Object.fromEntries(Object.keys(files).sort().map((k) => [k, files[k]]));
const build = crypto.createHash('sha256').update(JSON.stringify(sorted)).digest('hex').slice(0, 12);
const text = `// Made by tools/build-offline.mjs. Run it again after changing any file of the app.\nself.TAPELOFT = { build: '${build}', files: {\n${Object.entries(sorted).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n} };\n`;
const target = path.join(root, 'sw-files.js');
if (process.argv.includes('--check')) {
  const right = fs.existsSync(target) && fs.readFileSync(target, 'utf8') === text;
  console.log(right ? 'sw-files.js is up to date.' : 'sw-files.js is out of date: run node tools/build-offline.mjs');
  process.exit(right ? 0 : 1);
}
fs.writeFileSync(target, text);
console.log(`sw-files.js: ${Object.keys(files).length} files, build ${build}`);
