#!/usr/bin/env node
// Tapeloft for one Wi-Fi network: serves the app and keeps what people share on this computer.
// Nothing goes to the internet. Run `node wifi/server.mjs` (Node 18 or newer, nothing to install).
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeCertificate } from './cert.mjs';
import { openDatabase, Refused } from './db.mjs';

const option = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at > 0 ? process.argv[at + 1] : fallback;
};
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = path.resolve(option('data', path.join(root, 'wifi', 'data')));
const port = Number(option('port', 8443));
const localPort = Number(option('local-port', 8000));
fs.mkdirSync(path.join(folder, 'files'), { recursive: true, mode: 0o700 });

// This computer's addresses on the network, home networks first.
const addresses = Object.values(os.networkInterfaces()).flat()
  .filter((a) => a && a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.'))
  .map((a) => a.address)
  .sort((a, b) => Number(b.startsWith('192.168.')) - Number(a.startsWith('192.168.')));

// Keep the certificate between runs, so that people only have to accept it once.
function certificate() {
  const file = path.join(folder, 'certificate.json');
  try {
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
    const made = new crypto.X509Certificate(saved.cert);
    if (Date.parse(made.validTo) > Date.now() + 86400000 && addresses.every((a) => made.checkIP(a))) return saved;
  } catch { /* none yet */ }
  const fresh = makeCertificate(addresses);
  fs.writeFileSync(file, JSON.stringify(fresh), { mode: 0o600 });
  return fresh;
}

const connections = new Set(); // open live updates: { res, user, channel, key, meta }
const send = (connection, message) => connection.res.write(`data: ${JSON.stringify(message)}\n\n`);
const db = openDatabase(folder, (table, row) => {
  for (const c of connections) if (db.canRead(table, row, c.user)) send(c, { event: 'insert', table, row });
});

function presence(channel) {
  const here = [...connections].filter((c) => c.channel === channel);
  const state = Object.fromEntries(here.filter((c) => c.meta).map((c) => [c.key, [c.meta]]));
  for (const c of here) send(c, { event: 'presence', state });
}

// ---- Files: recordings and published tracks ----
const FILE_TYPES = { '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
const MAX_FILE = 50 * 1024 * 1024;
const BUCKETS = {
  // Who may do what with takes/<song>/…, posts/<user>/… and cloud/<user>/…
  takes: { read: (owner, u) => db.isMember(owner, u), write: (owner, u) => db.isMember(owner, u), remove: (owner, u) => db.isSongOwner(owner, u) },
  posts: { read: () => true, write: (owner, u) => owner === u, remove: (owner, u) => owner === u },
  cloud: { read: (owner, u) => owner === u, write: (owner, u) => owner === u, remove: (owner, u) => owner === u }
};
function filePath(bucket, name) {
  if (!BUCKETS[bucket] || !/^[\w-]+(\/[\w-]+(\.[a-z0-9]+)?)?$/.test(name)) throw new Refused('No such file.', '22023');
  return path.join(folder, 'files', bucket, ...name.split('/'));
}
const allow = (bucket, action, name, user) => {
  if (!BUCKETS[bucket]?.[action](name.split('/')[0], user)) throw new Refused('You may not do that.');
};

// ---- Requests ----
function body(req, limit) {
  return new Promise((resolve, reject) => {
    const parts = [];
    let size = 0;
    req.on('data', (part) => {
      size += part.length;
      // The rest of a too large upload is still read, and dropped, so that the reply can be delivered.
      if (size <= limit) parts.push(part);
      else if (parts.length || size === part.length) { parts.length = 0; reject(Object.assign(new Error('The object exceeded the maximum allowed size'), { status: 413 })); }
    });
    req.on('end', () => resolve(Buffer.concat(parts)));
    req.on('error', reject);
  });
}
const reply = (res, status, value, headers = {}) => {
  const data = Buffer.isBuffer(value) ? value : Buffer.from(typeof value === 'string' ? value : JSON.stringify(value));
  res.writeHead(status, { 'content-type': 'application/json', 'x-content-type-options': 'nosniff', 'cache-control': 'no-cache', ...headers, 'content-length': data.length });
  res.end(data);
};

const APP_TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.txt': 'text/plain', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.wasm': 'application/wasm', '.bin': 'application/octet-stream' };
function serveApp(res, pathname) {
  const name = pathname === '/' ? '/index.html' : pathname;
  // Only the app itself: never this folder, where the keys and everyone's data are.
  if (!/^\/(index\.html|manifest\.webmanifest|(css|icons|js|samples)\/[\w./-]+)$/.test(name) || name.includes('..')) return reply(res, 404, { error: 'Not found' });
  if (name === '/js/config.js') {
    const address = addresses[0] ? `https://${addresses[0]}:${port}/` : '';
    return reply(res, 200, `export const SUPABASE_URL = '';\nexport const SUPABASE_KEY = '';\nexport const WIFI = true;\nexport const WIFI_URL = ${JSON.stringify(address)};\n`, { 'content-type': APP_TYPES['.js'] });
  }
  fs.readFile(path.join(root, name), (err, data) => {
    if (err) return reply(res, 404, { error: 'Not found' });
    reply(res, 200, data, { 'content-type': APP_TYPES[path.extname(name)] || 'application/octet-stream' });
  });
}

async function handle(req, res) {
  // A web page elsewhere must not reach this server through a name that points here.
  if (!/^(localhost|[\w-]+\.local|\d{1,3}(\.\d{1,3}){3})(:\d+)?$/i.test(req.headers.host || '')) return reply(res, 403, { error: 'Use the address the server printed.' });
  const url = new URL(req.url, 'http://server');
  const { pathname } = url;
  const user = db.userOf(req.headers.authorization?.replace(/^Bearer /, '') || url.searchParams.get('token'));
  const json = async () => JSON.parse((await body(req, 12 * 1024 * 1024)).toString() || '{}');
  const signedIn = () => { if (!user) throw new Refused('Sign in first'); };
  try {
    if (pathname.startsWith('/files/')) {
      const [, , bucket, ...rest] = pathname.split('/');
      const name = rest.join('/');
      const file = filePath(bucket, name);
      const type = FILE_TYPES[path.extname(file)];
      if (!type) throw new Refused('Only WAV, MP3 and JPG files can be shared.', '22023');
      if (req.method === 'POST') {
        signedIn();
        allow(bucket, 'write', name, user);
        const data = await body(req, MAX_FILE);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        try { fs.writeFileSync(file, data, { flag: 'wx' }); } catch (err) {
          if (err.code === 'EEXIST') return reply(res, 409, { error: { message: 'The resource already exists', statusCode: '409' } });
          throw err;
        }
        return reply(res, 200, { data: { path: name } });
      }
      if (bucket !== 'posts') { signedIn(); allow(bucket, 'read', name, user); }
      if (!fs.existsSync(file)) return reply(res, 404, { error: { message: 'Object not found', statusCode: '404' } });
      // Audio players ask for parts of a file.
      const size = fs.statSync(file).size;
      const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
      const from = range ? Number(range[1]) : 0;
      const to = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (from > to) { res.writeHead(416, { 'content-range': `bytes */${size}` }); return res.end(); }
      res.writeHead(range ? 206 : 200, {
        'content-type': type, 'content-length': to - from + 1, 'accept-ranges': 'bytes', 'x-content-type-options': 'nosniff',
        ...(range ? { 'content-range': `bytes ${from}-${to}/${size}` } : {})
      });
      return fs.createReadStream(file, { start: from, end: to }).on('error', () => res.destroy()).pipe(res);
    }
    if (pathname === '/api/live') {
      signedIn();
      const channel = url.searchParams.get('channel') || '';
      const song = channel.match(/^song:(.+)$/)?.[1];
      if (song && !db.isMember(song, user)) throw new Refused('You are not a member of this song');
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', 'x-accel-buffering': 'no' });
      const connection = { res, user, channel, key: url.searchParams.get('key') || crypto.randomUUID(), meta: null };
      connections.add(connection);
      send(connection, { event: 'ready' });
      presence(channel);
      req.on('close', () => { connections.delete(connection); presence(channel); });
      return;
    }
    if (pathname.startsWith('/api/')) {
      if (req.method !== 'POST') return reply(res, 405, { error: { message: 'Use POST.' } });
      if (pathname === '/api/signin') return reply(res, 200, { data: db.signIn() });
      signedIn();
      const input = await json();
      if (pathname === '/api/me') return reply(res, 200, { data: { id: user } });
      if (pathname === '/api/query') {
        const { rows, count } = db.query(user, input);
        return reply(res, 200, { data: rows, count });
      }
      if (pathname.startsWith('/api/rpc/')) return reply(res, 200, { data: db.rpc(user, pathname.slice('/api/rpc/'.length), input) });
      if (pathname === '/api/track') {
        for (const c of connections) {
          if (c.user === user && c.channel === input.channel && c.key === input.key) c.meta = { ...input.meta, user_id: user };
        }
        presence(input.channel);
        return reply(res, 200, { data: null });
      }
      // A word from one open page to another, such as an invitation.
      if (pathname === '/api/send') {
        const [from, to] = [input.from, input.to].map((key) => [...connections].find((c) => c.channel === 'nearby' && c.key === key));
        if (from?.user !== user || !to) throw new Refused('That device is no longer here.', '22023');
        if (JSON.stringify(input.message ?? null).length > 4000) throw new Refused('That is too long.', '22023');
        send(to, { event: 'message', from: from.key, message: input.message });
        return reply(res, 200, { data: null });
      }
      if (pathname === '/api/list') {
        allow(input.bucket, 'read', input.prefix, user);
        const dir = filePath(input.bucket, input.prefix);
        const names = fs.existsSync(dir) ? fs.readdirSync(dir).slice(0, input.limit || 100) : [];
        return reply(res, 200, { data: names.map((name) => ({ name })) });
      }
      if (pathname === '/api/remove') {
        const removed = [];
        for (const name of input.paths || []) {
          allow(input.bucket, 'remove', name, user);
          const file = filePath(input.bucket, name);
          if (fs.existsSync(file)) { fs.unlinkSync(file); removed.push({ name }); }
        }
        return reply(res, 200, { data: removed });
      }
      return reply(res, 404, { error: { message: 'Unknown request.' } });
    }
    return serveApp(res, pathname);
  } catch (err) {
    if (res.headersSent) return res.end();
    if (err instanceof Refused) return reply(res, err.code === '42501' ? 403 : 400, { error: { message: err.message, code: err.code } });
    if (err.status === 413) return reply(res, 413, { error: { message: err.message, statusCode: '413' } });
    console.error(err);
    return reply(res, 500, { error: { message: 'The Tapeloft computer had a problem with that.' } });
  }
}

// A request that cannot even be read must not stop the server.
const serve = (req, res) => handle(req, res).catch((err) => { console.error(err.message); res.destroy(); });
const servers = [
  https.createServer(certificate(), serve).listen(port, '0.0.0.0'),
  // Plain http only for this computer, which browsers trust without a certificate.
  http.createServer(serve).listen(localPort, '127.0.0.1')
];
for (const server of servers) {
  server.on('error', (err) => {
    console.error(err.code === 'EADDRINUSE' ? `Port ${err.port} is already in use. Is Tapeloft running in another window?` : err);
    process.exit(1);
  });
}
// Keeps live connections from being dropped by the network.
setInterval(() => { for (const c of connections) c.res.write(': still here\n\n'); }, 20000);
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => { db.flush(); process.exit(0); });

console.log(`
Tapeloft is running.

  On this computer:            http://localhost:${localPort}/
  Others on the same Wi-Fi:    ${addresses.length ? addresses.map((a) => `https://${a}:${port}/`).join('\n                               ') : 'no network found. Connect to Wi-Fi and start again.'}

The first time, their browser warns about the certificate (this computer made it itself).
Choose "Advanced" or "Show details", then continue to the site.
If nothing loads for them, let Node.js through this computer's firewall.

Keep this window open. Press Ctrl+C to stop.
`);
