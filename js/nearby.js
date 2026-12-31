// Finds the other devices on this Wi-Fi that have Tapeloft open, with nothing to install.
//
// A web page cannot search the network, so devices meet first: each asks a STUN server which internet
// address it comes from, turns that into the name and key of a room, and leaves an encrypted hello there, at
// public meeting points. Devices that find each other in a room then connect directly. Only addresses inside
// the local network are given out and accepted, so a connection means being on the same network. From then on
// everything goes from device to device.
//
// On a copy served by wifi/server.mjs, that computer says who is here, and nothing goes to the internet.
import * as config from './config.js';
import { displayName } from './names.js';
import { isHosted } from './files.js';

const hex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
export const myId = hex(crypto.getRandomValues(new Uint8Array(12))); // this tab
const SWITCH = 'tapeloft.nearby';
const HELLO = 30000;
const MOST_PEOPLE = 16;
const PART = 16000; // bytes per message on a data channel
const SMALL = 256 * 1024;
const LARGE = 64 * 1024 * 1024;

export const nearbyAvailable = () => !isHosted() && Boolean(config.WIFI || (config.NEARBY_MEETING_POINTS?.length && window.isSecureContext && window.RTCPeerConnection && crypto.subtle));
// Whether songs can be shared from this browser itself.
export const directAvailable = () => nearbyAvailable() && !config.WIFI;

export const nearby = {
  on: true, // whether this device shows itself and looks for others
  state: 'off', // off, looking, ready, no-network, no-meeting
  people: [], // { id, name, device }
  unreachable: false // someone is on this internet connection, but could not be reached directly
};
try { nearby.on = localStorage.getItem(SWITCH) !== '0'; } catch { /* storage blocked */ }

const listeners = new Set();
export const onNearby = (fn) => listeners.add(fn);
const emit = () => listeners.forEach((fn) => fn());
const setState = (state) => { if (nearby.state !== state) { nearby.state = state; emit(); } };

// What to do with each kind of message: handlers.kind = (from, message, blob) => …
export const handlers = {};
const gone = new Set();
export const onGone = (fn) => gone.add(fn);

export function deviceName() {
  const ua = navigator.userAgent;
  if (/iPhone/.test(ua)) return 'iPhone';
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
  if (/Android/.test(ua)) return /Mobile/.test(ua) ? 'Android phone' : 'Android tablet';
  if (/CrOS/.test(ua)) return 'Chromebook';
  return /Macintosh/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows computer' : 'Computer';
}
export const myName = () => displayName() || deviceName();
const card = () => ({ name: myName(), device: deviceName() });
const clean = (value, most) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, most);
const person = (id, { name, device } = {}) => ({ id, name: clean(name, 40) || 'Someone', device: clean(device, 30) });
const setPeople = (people) => { nearby.people = people.sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id)); emit(); };

let finder = null;
export const send = (id, message, blob) => (finder ? finder.send(id, message, blob) : Promise.reject(new Error('That device is no longer here.')));
export const trust = (id) => finder?.trust?.(id); // Lets a device send recordings.

function start() {
  if (finder || !nearby.on || !nearbyAvailable()) return;
  setState('looking');
  finder = config.WIFI ? serverFinder() : directFinder();
}
function stop() {
  finder?.close();
  finder = null;
  nearby.unreachable = false;
  setPeople([]);
  setState('off');
}
export function setNearby(on) {
  nearby.on = on;
  try { localStorage.setItem(SWITCH, on ? '1' : '0'); } catch { /* storage blocked */ }
  if (on) start(); else stop();
}
// After a new name was typed.
export const renamed = () => finder?.renamed();

export function startNearby() {
  start();
  addEventListener('pagehide', () => { finder?.close(); finder = null; });
  addEventListener('pageshow', (e) => { if (e.persisted) { stop(); start(); } });
}

// ---- On a copy served by the Tapeloft computer ----
function serverFinder() {
  let channel = null;
  let api = null;
  let closed = false;
  const work = (async () => {
    const { wifiClient } = await import('./wifi.js');
    const db = wifiClient();
    const { data } = await db.auth.getSession();
    if (!data.session) await db.auth.signInAnonymously();
    if (closed) return;
    api = db.call;
    channel = db.channel('nearby', { config: { presence: { key: myId } } });
    channel
      .on('presence', {}, () => setPeople(Object.entries(channel.presenceState()).filter(([id]) => id !== myId).map(([id, metas]) => person(id, metas.at(-1)))))
      .on('message', {}, ({ from, message }) => { if (Object.hasOwn(handlers, message?.kind)) handlers[message.kind](from, message); })
      .subscribe((status) => {
        if (closed) return;
        if (status === 'SUBSCRIBED') { channel.track(card()); setState('ready'); } else { setPeople([]); setState('no-meeting'); }
      });
  })().catch((err) => { console.warn('Nobody nearby', err); setState('no-meeting'); });
  return {
    async send(id, message) {
      await work;
      const { error } = await api('send', { to: id, from: myId, message });
      if (error) throw new Error(error.message);
    },
    renamed: () => channel?.track(card()),
    close() { closed = true; channel?.close(); }
  };
}

// ---- Anywhere else: from device to device ----

// The internet address this network comes from, or null.
async function internetAddress() {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: config.NEARBY_STUN }] });
  try {
    pc.createDataChannel('x');
    return await new Promise((resolve) => {
      setTimeout(() => resolve(null), 6000);
      pc.onicecandidate = ({ candidate }) => {
        if (!candidate) return;
        const [, , , , address, , , type] = candidate.candidate.split(' ');
        if (type === 'srflx' && /^\d+(\.\d+){3}$/.test(address)) resolve(address);
      };
      pc.createOffer().then((o) => pc.setLocalDescription(o)).catch(() => resolve(null));
    });
  } finally { pc.close(); }
}

// Slow on purpose: nobody should be able to try out every address to find a room.
async function roomFor(address) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(address), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('tapeloft nearby 1'), iterations: 400000 }, base, 384));
  return { name: hex(bits.slice(0, 16)), key: await crypto.subtle.importKey('raw', bits.slice(16), 'AES-GCM', false, ['encrypt', 'decrypt']) };
}

// Hidden (.local) names and private addresses only, so nobody outside the network can be connected to.
export const localAddress = (a) => /^[\w-]+\.local$/i.test(a) || /^(10|127|169\.254|192\.168|172\.(1[6-9]|2\d|3[01]))\.[\d.]+$/.test(a) || /^(f[cd][0-9a-f]{2}|fe[89ab][0-9a-f]):/i.test(a);
export const onlyLocal = (sdp) => sdp.split(/\r?\n/).filter((line) => {
  if (!line.startsWith('a=candidate:')) return true;
  const parts = line.split(' ');
  return localAddress(parts[4]) && parts[7] === 'host';
}).join('\r\n');

function directFinder() {
  let closed = false;
  let points = [];
  let room = null;
  let address = null;
  let timer = null;
  let checkedAt = 0;
  const peers = new Map(); // id -> { id, pc, channel, open, card, limit, parts, … }
  const tried = new Map(); // id -> { times, until }: devices that could not be reached
  const seen = new Set();
  const trusted = new Set();

  const show = () => setPeople([...peers.values()].filter((p) => p.card).map((p) => person(p.id, p.card)));

  // -- At the meeting point --
  async function post(to, message) {
    if (!room) return;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const { name, key } = room;
    const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ ...message, from: myId, no: hex(iv) }))));
    const bytes = new Uint8Array(12 + sealed.length);
    bytes.set(iv);
    bytes.set(sealed, 12);
    for (const p of points) p.publish(`tapeloft/1/${name}/${to}`, bytes);
  }
  const hello = () => post('all', { kind: 'hello' });

  async function arrived(bytes) {
    let message;
    try {
      message = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, room.key, bytes.slice(12))));
    } catch { return; } // not from a Tapeloft in this room
    const { from, no, kind } = message;
    // The same message comes through every meeting point.
    if (closed || from === myId || !/^[0-9a-f]{24}$/.test(from) || seen.has(no)) return;
    seen.add(no);
    if (seen.size > 500) seen.delete(seen.values().next().value);
    try {
      if (kind === 'hello') await greeted(from);
      else if (kind === 'offer') await offered(from, message);
      else if (kind === 'answer') await answered(from, message);
    } catch (err) { console.warn('Could not connect to a device nearby', err); drop(from); }
  }

  // -- Connecting. Of two devices, the one with the smaller id makes the offer. --
  async function greeted(id) {
    if (peers.has(id) || peers.size >= MOST_PEOPLE) return;
    if (id < myId) return post(id, { kind: 'hello' });
    if (tried.get(id)?.until > Date.now()) return;
    const p = connection(id);
    use(p, p.pc.createDataChannel('tapeloft'));
    await p.pc.setLocalDescription(await p.pc.createOffer());
    await gathered(p.pc);
    if (peers.get(id) === p) await post(id, { kind: 'offer', sdp: onlyLocal(p.pc.localDescription.sdp), attempt: p.attempt });
  }

  async function offered(id, { sdp, attempt }) {
    if (id > myId || typeof sdp !== 'string' || (!peers.has(id) && peers.size >= MOST_PEOPLE)) return;
    // The other side has started again, so what is there now is dead.
    drop(id);
    const p = connection(id);
    p.pc.ondatachannel = ({ channel }) => use(p, channel);
    await p.pc.setRemoteDescription({ type: 'offer', sdp: onlyLocal(sdp) });
    await p.pc.setLocalDescription(await p.pc.createAnswer());
    await gathered(p.pc);
    if (peers.get(id) === p) await post(id, { kind: 'answer', sdp: onlyLocal(p.pc.localDescription.sdp), attempt });
  }

  async function answered(id, { sdp, attempt }) {
    const p = peers.get(id);
    if (!p || p.attempt !== attempt || p.pc.signalingState !== 'have-local-offer' || typeof sdp !== 'string') return;
    await p.pc.setRemoteDescription({ type: 'answer', sdp: onlyLocal(sdp) });
  }

  const gathered = (pc) => new Promise((resolve) => {
    if (pc.iceGatheringState === 'complete') return resolve();
    setTimeout(resolve, 2000);
    pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') resolve(); });
  });

  function connection(id) {
    // No STUN here: only the local network can carry this.
    const pc = new RTCPeerConnection({ iceServers: [] });
    const p = { id, pc, channel: null, card: null, attempt: hex(crypto.getRandomValues(new Uint8Array(4))), limit: trusted.has(id) ? LARGE : SMALL, parts: new Map(), next: 0, lost: null };
    peers.set(id, p);
    p.giveUp = setTimeout(() => {
      const times = (tried.get(id)?.times || 0) + 1;
      tried.set(id, { times, until: Date.now() + Math.min(20000 * 2 ** times, 600000) });
      drop(id);
      if (times > 1 && !nearby.unreachable) { nearby.unreachable = true; emit(); }
    }, 15000);
    pc.onconnectionstatechange = () => {
      clearTimeout(p.lost);
      if (['failed', 'closed'].includes(pc.connectionState)) drop(id, p);
      // A short gap is normal on Wi-Fi.
      if (pc.connectionState === 'disconnected') p.lost = setTimeout(() => drop(id, p), 6000);
    };
    return p;
  }

  function drop(id, only) {
    const p = peers.get(id);
    if (!p || (only && p !== only)) return;
    peers.delete(id);
    clearTimeout(p.giveUp);
    clearTimeout(p.lost);
    p.channel?.close();
    p.pc.close();
    if (!p.card) return;
    show();
    for (const fn of gone) fn(id);
    if (!closed) setTimeout(hello, 500 + Math.random() * 1000);
  }

  // -- Talking, once connected --
  function use(p, channel) {
    p.channel = channel;
    channel.binaryType = 'arraybuffer';
    channel.bufferedAmountLowThreshold = 256 * 1024;
    channel.onopen = () => {
      clearTimeout(p.giveUp);
      tried.delete(p.id);
      if (nearby.unreachable) { nearby.unreachable = false; emit(); }
      say(p, { kind: 'card', ...card() }).catch(() => {});
    };
    channel.onclose = () => drop(p.id, p);
    channel.onmessage = ({ data }) => {
      try { part(p, new Uint8Array(data)); } catch (err) { console.warn('Odd message from a device nearby', err); drop(p.id, p); }
    };
  }

  // A message is JSON, with a file after it if there is one, cut into numbered parts so that a long
  // recording does not hold up the rest.
  async function say(p, message, blob) {
    const json = new TextEncoder().encode(JSON.stringify(message));
    const file = blob ? new Uint8Array(await blob.arrayBuffer()) : new Uint8Array(0);
    const all = new Uint8Array(4 + json.length + file.length);
    new DataView(all.buffer).setUint32(0, json.length);
    all.set(json, 4);
    all.set(file, 4 + json.length);
    const no = p.next++;
    for (let at = 0; at < all.length; at += PART) {
      while (p.channel?.readyState === 'open' && p.channel.bufferedAmount > 1024 * 1024) {
        await new Promise((resolve) => { setTimeout(resolve, 200); p.channel.addEventListener('bufferedamountlow', resolve, { once: true }); });
      }
      if (p.channel?.readyState !== 'open') throw new Error('That device is no longer here.');
      const piece = all.subarray(at, at + PART);
      const out = new Uint8Array(5 + piece.length);
      new DataView(out.buffer).setUint32(0, no);
      out[4] = at + PART >= all.length ? 1 : 0;
      out.set(piece, 5);
      p.channel.send(out);
    }
  }

  function part(p, data) {
    const no = new DataView(data.buffer).getUint32(0);
    const whole = p.parts.get(no) || { size: 0, pieces: [] };
    p.parts.set(no, whole);
    whole.pieces.push(data.subarray(5));
    whole.size += data.length - 5;
    if (whole.size > p.limit || p.parts.size > 200) throw new Error('Too large');
    if (!data[4]) return;
    p.parts.delete(no);
    const all = new Uint8Array(whole.size);
    let at = 0;
    for (const piece of whole.pieces) { all.set(piece, at); at += piece.length; }
    const length = new DataView(all.buffer).getUint32(0);
    const message = JSON.parse(new TextDecoder().decode(all.subarray(4, 4 + length)));
    if (message.kind === 'card') { p.card = message; show(); return; }
    if (p.card && Object.hasOwn(handlers, message.kind)) handlers[message.kind](p.id, message, all.length > 4 + length ? new Blob([all.subarray(4 + length)]) : null);
  }

  // -- Which network this is --
  async function settle() {
    if (closed) return;
    checkedAt = Date.now();
    const found = await internetAddress().catch(() => null);
    if (closed || (found && found === address)) return hello();
    leave();
    address = found;
    if (!found) { setState('no-network'); return; }
    const next = await roomFor(found);
    if (closed || address !== found) return;
    room = next;
    const topic = (to) => `tapeloft/1/${room.name}/${to}`;
    let up = 0;
    points = config.NEARBY_MEETING_POINTS.map((url) => meet(url, [topic('all'), topic(myId)], (now) => {
      up += now ? 1 : -1;
      if (closed) return;
      if (now) hello();
      setState(up ? 'ready' : 'no-meeting');
    }));
    // Until one of them answers.
    setTimeout(() => { if (!closed && !up) setState('no-meeting'); }, 15000);
  }
  function leave() {
    for (const p of points) p.close();
    points = [];
    room = null;
  }
  let meet;
  import('./mqtt.js').then((m) => {
    meet = (url, topics, onState) => m.meetingPoint(url, topics, { onState, onMessage: (topic, bytes) => arrived(bytes) });
    return settle();
  }).catch((err) => { console.warn('Nobody nearby', err); setState('no-network'); });

  // Says hello again now and then, and looks again after a change of network or a pause.
  timer = setInterval(() => {
    if (document.hidden) return;
    if (!room && Date.now() - checkedAt > 20000) settle(); else hello();
  }, HELLO);
  const back = () => { if (!document.hidden && Date.now() - checkedAt > 5000) settle(); };
  document.addEventListener('visibilitychange', back);
  addEventListener('online', back);

  return {
    async send(id, message, blob) {
      const p = peers.get(id);
      if (!p?.card) throw new Error('That device is no longer here.');
      await say(p, message, blob);
    },
    trust(id) { trusted.add(id); if (peers.has(id)) peers.get(id).limit = LARGE; },
    renamed() { for (const p of peers.values()) say(p, { kind: 'card', ...card() }).catch(() => {}); },
    close() {
      closed = true;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', back);
      removeEventListener('online', back);
      for (const id of [...peers.keys()]) drop(id);
      leave();
    }
  };
}
