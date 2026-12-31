// Shared songs: through Supabase on the internet, through a Tapeloft computer on the same Wi-Fi, or straight
// from the browser of whoever shares it to people nearby (nearsong.js), which then stands in for the server.
//
// The server keeps one ordered log of changes per song. Each browser holds `base` (the song as far as the
// log has been read), `pending` (its own changes not yet in the log) and the song on screen, which is
// always base + pending. When someone else's change arrives it goes into base and the screen is brought
// back to base + pending, so everyone converges on the log's order.
import * as config from './config.js';
import { app, engine, buffers, hooks, refresh, onChange, scheduleSave, flushSave, storeAudio, openProject } from './app.js';
import { setBar, uid } from './model.js';
import { diff, apply } from './diff.js';
import * as storage from './storage.js';
import { encodeWav, isHosted } from './files.js';
import { toast } from './dom.js';
import { displayName } from './names.js';
import { myId, myName, directAvailable } from './nearby.js';

const LIBRARY = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
const PEER_COLORS = ['#ff5d73', '#ffb014', '#1fc16b', '#22d3e0', '#2f95ff', '#b46bff', '#ff8a3d', '#8ddc4a'];

// Settings that stay with each person: playback switches, the loop region and which automation lane shows.
const personal = (path, key) => (!path.length && ['id', 'cloud', 'metronome', 'countIn', 'loop'].includes(key)) || key === 'autoParam';

// wifi/server.mjs serves its own config.js, which says so.
export const onWifi = () => Boolean(config.WIFI);
export const configured = () => onWifi() || Boolean(config.SUPABASE_URL && config.SUPABASE_KEY);
export const available = () => configured() && !isHosted();

const blank = () => ({ status: 'off', songId: null, role: null, near: false, userId: null, code: null, members: [], online: [], messages: [], unread: 0, error: '' });
export const collab = blank();
export const tabId = myId;

const listeners = new Set();
export const onCollab = (fn) => listeners.add(fn);
const emit = () => listeners.forEach((fn) => fn());

export const colorFor = (id) => PEER_COLORS[[...String(id)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 0) % PEER_COLORS.length];
export const peers = () => collab.online.filter((p) => p.key !== tabId);
// On Wi-Fi the link names the computer's network address, even if the owner opened it as localhost.
export const inviteLink = () => (collab.code && !collab.near ? `${config.WIFI_URL || `${location.origin}${location.pathname}`}?join=${collab.code}` : '');
export const wifiAddress = () => config.WIFI_URL || `${location.origin}/`;

export { displayName };

// ---- Client ----
let clientPromise;
function loadLibrary() {
  if (window.supabase) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = LIBRARY;
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(new Error('Could not load Supabase. Check your connection.')); };
    document.head.append(script);
  });
}
function client() {
  clientPromise ??= (onWifi()
    ? import('./wifi.js').then((m) => m.wifiClient())
    : loadLibrary().then(() => window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_KEY)))
    .catch((err) => { clientPromise = null; throw err; });
  return clientPromise;
}

// Throws the server's own message for a failed request.
const must = ({ data, error }) => {
  if (error) throw Object.assign(new Error(error.message), { code: error.code });
  return data;
};

export async function signIn(using) {
  const db = await (using || client());
  const { data } = await db.auth.getSession();
  if (data.session) return { db, user: data.session.user };
  const result = await db.auth.signInAnonymously();
  if (result.error) {
    throw new Error(/anonymous/i.test(result.error.message)
      ? 'Turn on “Allow anonymous sign-ins” in your Supabase project (Authentication, Sign In / Providers).'
      : result.error.message);
  }
  return { db, user: result.data.user };
}

// ---- Local bookkeeping ----
const pendingKey = (songId) => `tapeloft.pending.${songId}`;
function loadPending(songId) {
  try {
    return (JSON.parse(localStorage.getItem(pendingKey(songId))) || []).filter((b) => !b.sent);
  } catch { return []; }
}
function savePending(s) {
  try {
    if (s.pending.length) localStorage.setItem(pendingKey(s.songId), JSON.stringify(s.pending));
    else localStorage.removeItem(pendingKey(s.songId));
  } catch { /* storage blocked or full: unsent changes then live only in this tab */ }
}

function setStatus(s, status, error = '') {
  if (s !== session || (collab.status === status && collab.error === error)) return;
  collab.status = status;
  collab.error = error;
  emit();
}

// ---- Gesture tracking: never change the song under someone's finger ----
let pressedAt = 0;
addEventListener('pointerdown', () => { pressedAt = Date.now(); }, true);
for (const type of ['pointerup', 'pointercancel', 'change', 'blur']) addEventListener(type, () => { pressedAt = 0; }, true);
let pendingSince = 0;
function busy() {
  // Some native pickers swallow the release, so a press stops counting after a while.
  if (pressedAt && Date.now() - pressedAt < 15000) return true;
  if (!app.pending) { pendingSince = 0; return false; }
  pendingSince ||= Date.now();
  return Date.now() - pendingSince < 3000;
}

// ---- Audio ----
const AUDIO_KEYS = ['audioId', 'originalAudioId'];
const uploadable = (id) => typeof id === 'string' && /^[\w-]+$/.test(id) && !id.startsWith('kit-');
function audioIds(value, found = new Set()) {
  if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      if (AUDIO_KEYS.includes(key) && uploadable(v)) found.add(v);
      else if (key === 'takes' && Array.isArray(v)) v.filter(uploadable).forEach((id) => found.add(id));
      else audioIds(v, found);
    }
    if (AUDIO_KEYS.includes(value.key) && uploadable(value.value)) found.add(value.value);
    if (value.key === 'takes' && Array.isArray(value.value)) value.value.filter(uploadable).forEach((id) => found.add(id));
  }
  return found;
}

async function bufferFor(id) {
  if (buffers.has(id)) return buffers.get(id);
  const rec = await storage.get('audio', id);
  if (!rec) return null;
  const buffer = new AudioBuffer({ length: rec.channels[0].length, numberOfChannels: rec.channels.length, sampleRate: rec.sampleRate });
  rec.channels.forEach((data, i) => buffer.getChannelData(i).set(data));
  return buffer;
}

async function uploadAudio(s, ids) {
  for (const id of ids) {
    if (s.uploaded.has(id)) continue;
    const buffer = await bufferFor(id);
    if (!buffer) continue;
    const { error } = await s.db.storage.from('takes').upload(`${s.songId}/${id}.wav`, new Blob([encodeWav(buffer)], { type: 'audio/wav' }), { contentType: 'audio/wav' });
    if (error) {
      const status = String(error.statusCode || error.status);
      if (status === '413' || /maximum allowed size/i.test(error.message)) toast('A recording is too long to share, so others will not hear it.');
      else if (status !== '409' && !/already exists/i.test(error.message)) throw new Error(error.message);
    }
    s.uploaded.add(id);
  }
}

// Fetch recordings other people added.
async function fetchAudio(s) {
  if (s.fetching || s !== session) return;
  s.fetching = true;
  let added = false;
  try {
    for (const id of audioIds(app.project.tracks)) {
      if (buffers.has(id) || s !== session) continue;
      if (await storage.get('audio', id)) continue;
      const { data, error } = await s.db.storage.from('takes').download(`${s.songId}/${id}.wav`);
      if (error) continue; // Not uploaded yet: the next check tries again.
      const bytes = await data.arrayBuffer();
      const rate = new DataView(bytes).getUint32(24, true);
      await storeAudio(id, await new OfflineAudioContext(1, 1, rate).decodeAudioData(bytes));
      s.uploaded.add(id);
      added = true;
    }
  } catch (err) {
    console.warn('Recording not fetched', err);
  } finally {
    s.fetching = false;
  }
  if (added && s === session) {
    if (!app.recording) engine.resync();
    refresh();
  }
}

// ---- Applying changes to the song on screen ----
const TIMING = new Set(['bpm', 'sig', 'swing', 'start', 'offset', 'dur', 'length', 'pattern', 'audioId', 'gain', 'fadeIn', 'fadeOut', 'arp', 'on', 'rate', 'octaves']);
function applyToScreen(ops) {
  if (!ops.length) return;
  apply(app.project, ops);
  setBar(app.project.sig);
  const track = app.project.tracks.find((t) => t.id === app.trackId);
  if (!track) app.trackId = app.project.tracks[0]?.id ?? null;
  if (!track?.clips.some((c) => c.id === app.clipId)) app.clipId = null;
  engine.sync();
  const moved = ops.some((op) => TIMING.has(op.key) || op.key === 'autotune' || ['autotune', 'key'].includes(op.path.at(-1)) || op.o === 'ins' || op.o === 'del');
  if (moved && !app.recording) engine.resync();
  refresh();
}

// Puts local edits made since the last look into the queue to send.
function capture(s, force = false) {
  if (app.pending && !force) return; // Mid-gesture: the end of the gesture calls back.
  const ops = diff(s.shadow, app.project, personal);
  if (!ops.length) return;
  apply(s.shadow, ops);
  s.pending.push({ id: `${uid()}${uid()}`, ops });
  savePending(s);
  pump(s);
}

// Brings the screen to base + pending.
function reconcile(s) {
  if (s !== session || !s.ready) return;
  clearTimeout(s.retry);
  if (busy()) { s.retry = setTimeout(() => reconcile(s), 150); return; }
  // A gesture left open for seconds is treated as finished, so its edit is not undone below.
  capture(s, true);
  const target = structuredClone(s.base);
  for (const batch of s.pending) apply(target, batch.ops);
  applyToScreen(diff(app.project, target, personal));
  s.shadow = structuredClone(app.project);
  scheduleSave();
  fetchAudio(s);
}

// ---- Sending ----
async function pump(s) {
  if (s.sending || !s.ready || s.lost) return;
  s.sending = true;
  clearTimeout(s.again);
  try {
    let batch;
    while ((batch = s.pending.find((b) => !b.sent))) {
      await uploadAudio(s, audioIds(batch.ops));
      let seq;
      try {
        seq = must(await s.db.rpc('push_ops', { p_song: s.songId, p_batch: batch.id, p_ops: batch.ops }));
      } catch (err) {
        if (err.code === '42501') { lostAccess(s); return; }
        if (err.code !== '22023') throw err;
        toast(err.message);
        s.pending.splice(s.pending.indexOf(batch), 1);
        savePending(s);
        continue;
      }
      batch.sent = true;
      savePending(s);
      await catchUp(s);
      // A retry of a change that was already in the log and already read.
      if (seq <= s.seq && s.pending.includes(batch)) {
        s.pending.splice(s.pending.indexOf(batch), 1);
        savePending(s);
        reconcile(s);
      }
    }
    setStatus(s, 'live');
  } catch (err) {
    console.warn('Not sent yet', err);
    setStatus(s, 'offline');
    s.again = setTimeout(() => pump(s), 3000);
  } finally {
    s.sending = false;
  }
}

// ---- Receiving ----
function take(s, row) {
  if (row.seq !== s.seq + 1) return false;
  apply(s.base, row.ops);
  s.seq = row.seq;
  const own = s.pending.findIndex((b) => b.id === row.batch_id);
  if (own >= 0) { s.pending.splice(own, 1); savePending(s); }
  return true;
}

async function readLog(db, songId, after) {
  const rows = [];
  for (;;) {
    const page = must(await db.from('song_ops').select('seq,batch_id,ops').eq('song_id', songId)
      .gt('seq', rows.at(-1)?.seq ?? after).order('seq').limit(500));
    rows.push(...page);
    if (page.length < 500) return rows;
  }
}

// One read of the log at a time, in order.
function catchUp(s) {
  s.reading = s.reading.then(async () => {
    if (!s.ready || s.lost) return;
    let changed = false;
    for (const row of await readLog(s.db, s.songId, s.seq)) changed = take(s, row) || changed;
    if (changed) { reconcile(s); compact(s); }
  }).catch((err) => { console.warn('Could not read changes', err); setStatus(s, 'offline'); });
  return s.reading;
}

function onRow(s, row) {
  if (!s.ready || row.seq <= s.seq) return;
  // Large rows arrive without their contents; read those from the table.
  if (row.ops && take(s, row)) { reconcile(s); compact(s); } else catchUp(s);
}

// Now and then, store the song so far, so that late joiners have less to replay.
function compact(s) {
  if (s.seq - s.snapshotSeq < 50) return;
  s.snapshotSeq = s.seq;
  s.db.rpc('save_snapshot', { p_song: s.songId, p_seq: s.seq, p_snapshot: s.base }).then(({ error }) => { if (error) console.warn(error.message); });
}

// ---- People and chat ----
async function loadMembers(s) {
  const members = must(await s.db.from('song_members').select('user_id,name,role').eq('song_id', s.songId).order('joined_at'));
  if (s !== session) return;
  collab.members = members;
  const me = members.find((m) => m.user_id === s.userId);
  if (!me) return lostAccess(s);
  collab.role = me.role;
  emit();
}

function addMessage(s, message) {
  if (s !== session || collab.messages.some((m) => m.id === message.id)) return;
  collab.messages.push(message);
  collab.messages.sort((a, b) => a.id - b.id);
  if (message.user_id !== s.userId && app.panel !== 'collab') {
    collab.unread++;
    toast(`${message.name}: ${message.body.slice(0, 80)}`);
  }
  emit();
}

async function loadMessages(s) {
  const messages = must(await s.db.from('song_messages').select('id,user_id,name,body').eq('song_id', s.songId).order('id', { ascending: false }).limit(100));
  if (s !== session) return;
  const known = new Set(messages.map((m) => m.id));
  collab.messages = [...messages.reverse(), ...collab.messages.filter((m) => !known.has(m.id))].sort((a, b) => a.id - b.id);
  emit();
}

export async function sendMessage(text) {
  const s = session;
  const body = text.trim().slice(0, 1000);
  if (!s?.db || !body) return false;
  const message = must(await s.db.from('song_messages').insert({ song_id: s.songId, body }).select('id,user_id,name,body').single());
  addMessage(s, message);
  return true;
}

function announce(s) {
  if (!s.channel || !s.joined) return;
  s.announced = app.trackId;
  s.channel.track({ user_id: s.userId, name: myName(), track: app.trackId });
}

function listen(s) {
  const filter = `song_id=eq.${s.songId}`;
  const channel = s.db.channel(`song:${s.songId}`, { config: { private: true, presence: { key: tabId } } });
  s.channel = channel;
  channel
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'song_ops', filter }, ({ new: row }) => onRow(s, row))
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'song_messages', filter }, ({ new: row }) => addMessage(s, row))
    .on('presence', { event: 'sync' }, () => {
      if (s !== session) return;
      collab.online = Object.entries(channel.presenceState()).map(([key, metas]) => ({ key, ...metas.at(-1) }));
      if (collab.online.some((p) => !collab.members.some((m) => m.user_id === p.user_id))) loadMembers(s).catch(console.warn);
      else emit();
    })
    .subscribe((status) => {
      if (s !== session) return;
      s.joined = status === 'SUBSCRIBED';
      if (s.joined) {
        announce(s);
        // Anything sent while the connection was being set up.
        catchUp(s).then(() => { setStatus(s, 'live'); pump(s); });
        loadMessages(s).catch(console.warn);
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') setStatus(s, 'offline');
    });
}

// ---- Session ----
let session = null;

// `shadow` is the song as the server and the pending changes already have it.
async function connect(songId, shadow = structuredClone(app.project), near = !!app.project.cloud?.near) {
  disconnect();
  const s = session = {
    songId, shadow, near, pending: loadPending(songId), base: null, seq: 0, snapshotSeq: 0,
    ready: false, sending: false, reading: Promise.resolve(), uploaded: new Set()
  };
  Object.assign(collab, blank(), { status: 'connecting', songId, near });
  emit();
  await start(s);
}

async function start(s) {
  try {
    const { db, user } = await signIn(s.near && (await import('./nearsong.js')).clientOf(s.songId));
    if (s !== session) return;
    s.db = db;
    s.userId = collab.userId = user.id;
    await db.realtime.setAuth();
    const song = must(await db.from('songs').select('snapshot,snapshot_seq').eq('id', s.songId).maybeSingle());
    if (s !== session) return;
    if (!song) return lostAccess(s);
    const base = song.snapshot;
    let seq = song.snapshot_seq;
    for (const row of await readLog(db, s.songId, seq)) { apply(base, row.ops); seq = row.seq; }
    collab.code = must(await db.from('song_invites').select('code').eq('song_id', s.songId).maybeSingle())?.code ?? null;
    if (s !== session) return;
    s.base = base;
    s.seq = seq;
    s.snapshotSeq = song.snapshot_seq;
    s.ready = true;
    await loadMembers(s);
    if (s !== session) return;
    reconcile(s);
    listen(s);
    s.timer = setInterval(() => tick(s), 10000);
    pump(s);
  } catch (err) {
    console.warn('Could not connect', err);
    if (s !== session) return;
    setStatus(s, 'offline', err.message);
    s.again = setTimeout(() => start(s), 5000);
  }
}

// A safety net for anything the live connection missed.
function tick(s) {
  if (s !== session) return;
  catchUp(s);
  pump(s);
  fetchAudio(s);
  loadMembers(s).then(() => {
    if (s === session) return s.db.from('song_invites').select('code').eq('song_id', s.songId).maybeSingle()
      .then(({ data }) => { if (data && s === session && data.code !== collab.code) { collab.code = data.code; emit(); } });
  }).catch(console.warn);
}

function disconnect() {
  const s = session;
  if (!s) return;
  session = null;
  clearInterval(s.timer);
  clearTimeout(s.retry);
  if (!s.ready) clearTimeout(s.again);
  if (s.channel) s.db.removeChannel(s.channel);
  Object.assign(collab, blank());
  emit();
}

// The song stays in this browser as an ordinary song.
async function unlink(s, message) {
  if (s !== session) return;
  s.lost = true;
  try { localStorage.removeItem(pendingKey(s.songId)); } catch { /* storage blocked */ }
  disconnect();
  if (s.near) import('./nearsong.js').then((m) => m.forget(s.songId));
  delete app.project.cloud;
  await flushSave();
  refresh();
  toast(message);
}
const lostAccess = (s) => { unlink(s, 'You no longer have access to this shared song. Your copy stays in this browser.'); };

// ---- Actions ----
// near: straight from this browser to people nearby, with no server.
export async function shareSong(name, { near = false } = {}) {
  if (!near) displayName(name);
  const { db } = await signIn(near && (await import('./nearsong.js')).newHostClient());
  const project = app.project;
  const snapshot = structuredClone(project);
  delete snapshot.id;
  delete snapshot.cloud;
  const [made] = must(await db.rpc('create_song', { p_snapshot: snapshot, p_name: name }));
  // Upload recordings before anyone can have the link.
  await uploadAudio({ db, songId: made.song_id, uploaded: new Set() }, audioIds(snapshot.tracks));
  project.cloud = near ? { id: made.song_id, near } : { id: made.song_id };
  if (app.project !== project) return;
  await flushSave();
  // Edits made while this was uploading are the difference from the snapshot.
  await connect(made.song_id, { ...structuredClone(snapshot), id: project.id, cloud: project.cloud });
  if (session) capture(session);
}

// near: { song, device }, for a song that someone nearby shares from their browser.
export async function joinSong(code, name, { near = null } = {}) {
  if (!near) displayName(name);
  const { db } = await signIn(near && (await import('./nearsong.js')).guestOf(near.song, near.device));
  const songId = must(await db.rpc('join_song', { p_code: code, p_name: name }));
  const song = must(await db.from('songs').select('snapshot,snapshot_seq').eq('id', songId).single());
  const project = song.snapshot;
  for (const row of await readLog(db, songId, song.snapshot_seq)) apply(project, row.ops);
  // A copy kept from an earlier visit stays: it may have changes of its own.
  let id = `shared-${songId}`;
  const kept = await storage.get('projects', id);
  if (kept && !kept.cloud) id += `-${uid()}`;
  Object.assign(project, { id, cloud: near ? { id: songId, near: true } : { id: songId }, metronome: false, countIn: false });
  await openProject(project);
}

export async function removeMember(userId) {
  const s = session;
  must(await s.db.from('song_members').delete().eq('song_id', s.songId).eq('user_id', userId));
  await loadMembers(s);
}

export async function resetInvite() {
  const s = session;
  collab.code = must(await s.db.rpc('new_invite', { p_song: s.songId }));
  emit();
}

export async function leaveSong() {
  const s = session;
  try {
    must(await s.db.from('song_members').delete().eq('song_id', s.songId).eq('user_id', s.userId));
  } catch (err) { if (!s.near) throw err; } // The device it is shared from may be gone for good.
  await unlink(s, 'You left this song. Your copy stays in this browser.');
}

export async function stopSharing() {
  const s = session;
  s.lost = true; // Stop sending while the song is being removed.
  try {
    for (;;) {
      const files = must(await s.db.storage.from('takes').list(s.songId, { limit: 100 }));
      if (!files.length) break;
      const removed = must(await s.db.storage.from('takes').remove(files.map((f) => `${s.songId}/${f.name}`)));
      if (!removed.length) break;
    }
    must(await s.db.from('songs').delete().eq('id', s.songId));
  } catch (err) {
    s.lost = false;
    throw err;
  }
  await unlink(s, 'Sharing stopped. The song stays in this browser.');
}

export function markRead() {
  if (!collab.unread) return;
  collab.unread = 0;
  emit();
}

// ---- Following the app ----
let timer;
hooks.changed = () => {
  if (!session) return;
  clearTimeout(timer);
  timer = setTimeout(() => session && capture(session), 100);
};
hooks.closing = () => {
  if (!session) return;
  clearTimeout(timer);
  capture(session);
  disconnect();
};
hooks.opened = () => {
  const id = app.project.cloud?.id;
  if (id && (app.project.cloud.near ? directAvailable() : available())) connect(id);
};
onChange(() => { if (session && session.announced !== app.trackId) announce(session); });
addEventListener('pagehide', () => { if (session) capture(session); });
addEventListener('online', () => { if (session?.ready) { catchUp(session); pump(session); } });
