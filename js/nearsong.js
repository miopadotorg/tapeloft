// A song shared with people nearby, with no server: the browser of whoever shares it keeps the shared copy
// and answers the others, by the same rules as the Wi-Fi computer. Collaboration uses it like any other way
// of sharing. The copy is saved in that browser, so sharing goes on after a reload.
import { sharedClient } from './wifi.js';
import { openRules, Refused } from './shared-rules.js';
import { nearby, handlers, onGone, send, trust } from './nearby.js';
import * as storage from './storage.js';
import { encodeWav } from './files.js';

const GONE = 'The device this song is shared from is not here. Your changes are sent when it is back.';
const TABLES = ['songs', 'song_invites', 'song_members', 'song_ops', 'song_messages'];
const MAX_FILE = 50 * 1024 * 1024;
const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
const digest = async (text) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
const secret = () => hex(crypto.getRandomValues(new Uint8Array(16)));

// Who this browser is in each song.
const sessionStore = (songId) => {
  const key = `tapeloft.near.${songId}`;
  return {
    load() { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
    save(session) { try { localStorage.setItem(key, JSON.stringify(session)); } catch { /* storage blocked: known until this tab closes */ } }
  };
};

// ---- Saved copies: a database of their own, so that the one with the songs stays as it is ----
let opening = null;
function saved(mode, action) {
  opening ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('tapeloft-near', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('songs', { keyPath: 'id' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return opening.then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction('songs', mode);
    const req = action(tx.objectStore('songs'));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  })).catch((err) => { console.warn('The shared copy is not saved', err); return null; });
}

// ---- The device that shares ----
const hosts = new Map(); // song id -> host

async function openHost(data = {}) {
  const lives = new Set(); // { user, channel, key, meta, push, peer }
  const files = new Map();
  let songId = data.songs?.[0]?.id ?? null;
  let timer = null;
  const save = () => {
    clearTimeout(timer);
    timer = null;
    if (!songId) return;
    if (data.songs.length) saved('readwrite', (s) => s.put({ id: songId, data: structuredClone(data) }));
    else saved('readwrite', (s) => s.delete(songId));
  };
  const rules = openRules(data, {
    random: { uuid: () => crypto.randomUUID(), secret },
    onInsert(table, row) { for (const l of lives) if (rules.canRead(table, row, l.user)) l.push({ event: 'insert', table, row }); },
    onChange() { timer ??= setTimeout(save, 300); }
  });
  addEventListener('pagehide', () => { if (timer) save(); });

  const presence = (channel) => {
    const here = [...lives].filter((l) => l.channel === channel);
    const state = Object.fromEntries(here.filter((l) => l.meta).map((l) => [l.key, [l.meta]]));
    for (const l of here) l.push({ event: 'presence', state });
  };
  const mayUse = (action, path, user) => {
    if (!/^[\w-]+\/[\w-]+\.wav$/.test(path)) throw new Refused('No such file.', '22023');
    const owner = path.split('/')[0];
    if (!(action === 'remove' ? rules.isSongOwner(owner, user) : rules.isMember(owner, user))) throw new Refused('You may not do that.');
  };

  const host = {
    lives,
    get songId() { return songId; },
    drop(peer) { for (const l of [...lives]) if (l.peer === peer) { lives.delete(l); presence(l.channel); } },
    listen(live) {
      const song = live.channel.match(/^song:(.+)$/)?.[1];
      if (!song || !rules.isMember(song, live.user)) throw new Refused('You are not a member of this song');
      lives.add(live);
      live.push({ event: 'ready' });
      presence(live.channel);
      return () => { if (lives.delete(live)) presence(live.channel); };
    },
    // One request. peer is null for this device itself.
    async answer(peer, path, input, token, blob) {
      if (path === 'signin') return { data: rules.signIn() };
      const user = rules.userOf(token);
      if (!user) throw new Refused('Sign in first');
      if (path === 'me') return { data: { id: user } };
      if (path === 'query') {
        if (!TABLES.includes(input.table)) throw new Refused('No such table.', '22023');
        const { rows, count } = rules.query(user, input);
        return { data: rows, count };
      }
      if (path.startsWith('rpc/')) {
        const name = path.slice(4);
        if (!['join_song', 'push_ops', 'save_snapshot', 'new_invite'].includes(name) && (peer || name !== 'create_song')) throw new Refused('Unknown request.', '22023');
        const out = rules.rpc(user, name, input);
        if (name === 'create_song') { songId = out[0].song_id; hosts.set(songId, host); }
        return { data: out };
      }
      if (path === 'track') {
        for (const l of lives) if (l.user === user && l.channel === input.channel && l.key === input.key) l.meta = { ...input.meta, user_id: user };
        presence(input.channel);
        return { data: null };
      }
      if (path === 'put') {
        mayUse('write', input.path, user);
        if (!blob || blob.size > MAX_FILE) return { error: { message: 'The object exceeded the maximum allowed size', statusCode: '413' } };
        if (files.has(input.path)) return { error: { message: 'The resource already exists', statusCode: '409' } };
        files.set(input.path, blob);
        return { data: { path: input.path } };
      }
      if (path === 'get') {
        mayUse('read', input.path, user);
        // After a reload, recordings come from the ones this browser keeps with its songs.
        if (!files.has(input.path)) {
          const kept = await storage.get('audio', input.path.split('/')[1].slice(0, -4));
          if (!kept) return { error: { message: 'Not found', statusCode: '404' } };
          const buffer = new AudioBuffer({ length: kept.channels[0].length, numberOfChannels: kept.channels.length, sampleRate: kept.sampleRate });
          kept.channels.forEach((d, i) => buffer.copyToChannel(d, i));
          files.set(input.path, new Blob([encodeWav(buffer)], { type: 'audio/wav' }));
        }
        return { data: null, blob: files.get(input.path) };
      }
      if (path === 'list') {
        if (!rules.isMember(input.prefix, user)) throw new Refused('You may not do that.');
        return { data: [...files.keys()].filter((f) => f.startsWith(`${input.prefix}/`)).slice(0, input.limit || 100).map((f) => ({ name: f.split('/')[1] })) };
      }
      if (path === 'remove') {
        const removed = [];
        for (const f of input.paths || []) { mayUse('remove', f, user); if (files.delete(f)) removed.push({ name: f }); }
        return { data: removed };
      }
      throw new Refused('Unknown request.', '22023');
    }
  };
  if (songId) hosts.set(songId, host);
  return host;
}

const failed = (err) => {
  if (!(err instanceof Refused)) console.warn(err);
  return { error: { message: err instanceof Refused ? err.message : 'That did not work.', code: err.code } };
};

function hostClient(host) {
  let mine = host.songId ? sessionStore(host.songId).load() : null;
  // Copied on the way in and out, as if it had travelled.
  const ask = async (path, input, token, blob) => {
    try {
      const { data = null, error = null, count = null, blob: file } = await host.answer(null, path, structuredClone(input), token, blob);
      return { data: file ?? structuredClone(data), error, count };
    } catch (err) { return { data: null, count: null, ...failed(err) }; }
  };
  return sharedClient({
    async call(path, input, token) {
      const out = await ask(path, input, token);
      if (path === 'rpc/create_song' && out.data) { sessionStore(host.songId).save(mine); holds(host.songId); }
      return out;
    },
    put: (bucket, path, blob, token) => ask('put', { path }, token, blob),
    get: (bucket, path, token) => ask('get', { path }, token),
    url: () => '',
    live({ channel, key }, token, onMessage, onLost) {
      let stop = () => {};
      let over = false;
      // Not before the caller has finished setting up.
      ask('me', {}, token).then(({ data }) => {
        if (over) return;
        try { stop = host.listen({ user: data?.id, channel, key, meta: null, peer: null, push: (m) => { m = structuredClone(m); queueMicrotask(() => { if (!over) onMessage(m); }); } }); } catch { onLost(); }
      });
      return () => { over = true; stop(); };
    },
    load: () => mine,
    save(session) { mine = session; if (host.songId) sessionStore(host.songId).save(session); }
  });
}

// ---- Answering the others ----
// Whether this device has the song someone in it is looking for. The question does not say which song it is,
// and the answer proves that this device knows.
handlers.find = async (from, { song, nonce }) => {
  if (typeof nonce !== 'string' || nonce.length > 64) return;
  for (const id of hosts.keys()) {
    if (await digest(`song ${id}`) !== song) continue;
    trust(from);
    send(from, { kind: 'found', song, proof: await digest(`${nonce} ${id}`) }).catch(() => {});
  }
};
handlers.ask = async (from, { no, song, path, input, token }, blob) => {
  let out;
  try {
    const host = hosts.get(song);
    if (!host) throw new Refused('That song is not shared from here.');
    out = await host.answer(from, String(path), input || {}, token, blob);
  } catch (err) { out = failed(err); }
  const { blob: file, ...rest } = out;
  send(from, { kind: 'reply', no, ...rest }, file).catch(() => {});
};
handlers.live = async (from, { song, token, channel, key }) => {
  const host = hosts.get(song);
  try {
    const { data } = await host.answer(from, 'me', {}, token);
    for (const l of [...host.lives]) if (l.peer === from && l.key === key) host.lives.delete(l);
    host.listen({ user: data.id, channel: String(channel), key: String(key), meta: null, peer: from, push: (message) => { send(from, { kind: 'news', key, message }).catch(() => {}); } });
  } catch { /* asked again, or told when it next asks for something */ }
};
handlers.unlive = (from, { song, key }) => { hosts.get(song)?.lives.forEach((l) => { if (l.peer === from && l.key === key) hosts.get(song).drop(from); }); };

// ---- The devices that join ----
const waiting = new Map(); // number -> { from, resolve }
let count = 0;
handlers.reply = (from, { no, data = null, error = null, count: total = null }, blob) => {
  const w = waiting.get(no);
  if (w?.from !== from) return;
  waiting.delete(no);
  w.resolve({ data: blob ?? data, error, count: total });
};
const news = new Map(); // key -> { from, onMessage }
handlers.news = (from, { key, message }) => { const n = news.get(key); if (n?.from === from) n.onMessage(message); };
const unreachable = () => ({ data: null, error: { message: GONE }, count: null });
onGone((id) => {
  for (const [no, w] of waiting) if (w.from === id) { waiting.delete(no); w.resolve(unreachable()); }
  for (const n of news.values()) if (n.from === id) n.onLost();
  for (const host of hosts.values()) host.drop(id);
});

const searches = new Set();
handlers.found = (from, message) => { for (const s of searches) s(from, message); };
const known = new Map(); // song id -> the device it is on
const looking = new Map();
// The device a song is shared from, or null when it is not here.
async function whereIs(songId) {
  if (nearby.people.some((p) => p.id === known.get(songId))) return known.get(songId);
  if (!nearby.people.length) return null;
  if (!looking.has(songId)) {
    looking.set(songId, (async () => {
      const nonce = secret();
      const [song, proof] = [await digest(`song ${songId}`), await digest(`${nonce} ${songId}`)];
      const found = await new Promise((resolve) => {
        const heard = (from, m) => { if (m.song === song && m.proof === proof) { searches.delete(heard); resolve(from); } };
        searches.add(heard);
        setTimeout(() => { searches.delete(heard); resolve(null); }, 2500);
        for (const p of nearby.people) send(p.id, { kind: 'find', song, nonce }).catch(() => {});
      });
      if (found) { known.set(songId, found); trust(found); }
      looking.delete(songId);
      return found;
    })());
  }
  return looking.get(songId);
}

function guestClient(songId) {
  const ask = async (path, input, token, blob) => {
    const to = await whereIs(songId);
    if (!to) return unreachable();
    const no = ++count;
    return new Promise((resolve) => {
      waiting.set(no, { from: to, resolve });
      send(to, { kind: 'ask', no, song: songId, path, input, token }, blob).catch(() => { if (waiting.delete(no)) resolve(unreachable()); });
    });
  };
  return sharedClient({
    call: ask,
    put: (bucket, path, blob, token) => ask('put', { path }, token, blob),
    get: (bucket, path, token) => ask('get', { path }, token),
    url: () => '',
    live({ channel, key }, token, onMessage, onLost) {
      let over = false;
      let on = false;
      const n = { from: null, onMessage: (m) => { if (m.event === 'ready') on = true; onMessage(m); }, onLost: () => { on = false; onLost(); } };
      news.set(key, n);
      // Asks until it is listening, and again after the device was away.
      const look = async () => {
        if (over || on) return;
        const to = await whereIs(songId);
        if (over || on || !to) return;
        n.from = to;
        send(to, { kind: 'live', song: songId, token, channel, key }).catch(() => {});
      };
      look();
      const timer = setInterval(look, 2000);
      return () => {
        over = true;
        clearInterval(timer);
        news.delete(key);
        if (n.from) send(n.from, { kind: 'unlive', song: songId, key }).catch(() => {});
      };
    },
    ...sessionStore(songId)
  });
}

// ---- For collaboration ----
export const newHostClient = async () => hostClient(await openHost());
export function guestOf(songId, device) {
  known.set(songId, device);
  trust(device);
  return guestClient(songId);
}
// The client for a song shared or joined earlier: this device's own copy if it has one and no other tab is
// using it, or else the device that does.
export async function clientOf(songId) {
  if (hosts.has(songId)) return hostClient(hosts.get(songId));
  const record = await saved('readonly', (s) => s.get(songId));
  if (record && await holds(songId)) return hostClient(hosts.get(songId) || await openHost(record.data));
  return guestClient(songId);
}
// One tab at a time answers for a song.
const holds = (songId) => new Promise((resolve) => {
  if (!navigator.locks) return resolve(true);
  navigator.locks.request(`tapeloft-near-${songId}`, { ifAvailable: true }, (lock) => {
    resolve(!!lock);
    return lock ? new Promise(() => {}) : undefined;
  });
});
export const forget = (songId) => { try { localStorage.removeItem(`tapeloft.near.${songId}`); } catch { /* storage blocked */ } };
