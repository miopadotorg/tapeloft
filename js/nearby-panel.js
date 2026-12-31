// The people on this Wi-Fi: see them, tap one to share the open song, and answer someone who does.
import { app, refresh } from './app.js';
import { collab, configured, colorFor, shareSong, joinSong, onCollab } from './collab.js';
import { nearby, onNearby, onGone, nearbyAvailable, setNearby, send, trust, handlers, myName, deviceName, renamed } from './nearby.js';
import { displayName } from './names.js';
import { $, h, modal, toast } from './dom.js';
import { icon } from './icons.js';

const asked = new Map(); // device -> { song, answer: '' | 'no' | 'busy' }
const changed = new Set();
const update = () => changed.forEach((fn) => fn());
onNearby(update);
onCollab(update);
onGone((id) => { asked.delete(id); update(); });

// In a song, the same colour as everywhere else in it.
const initial = (p) => h('i', { class: 'avatar big', style: `--c:${colorFor(collab.online.find((o) => o.key === p.id)?.user_id || p.id)}` }, p.name.charAt(0).toUpperCase());
const siteAddress = () => (location.host + location.pathname).replace(/\/(index\.html)?$/, '');

async function invite(p) {
  if (!collab.songId) await shareSong(myName(), { near: !configured() });
  if (!collab.code) throw new Error(collab.error || 'The song is not shared yet. Try again in a moment.');
  asked.set(p.id, { song: collab.songId, answer: '' });
  update();
  try {
    trust(p.id);
    await send(p.id, { kind: 'invite', song: collab.songId, near: collab.near, code: collab.code, title: app.project.name, name: myName() });
  } catch (err) {
    asked.delete(p.id);
    throw err;
  }
}

const EMPTY = {
  off: ['You are hidden', 'Turn this on to see who is on your Wi-Fi, and to be seen by them.'],
  looking: ['Looking around…', ''],
  ready: ['No one here yet', `On another phone or computer on this Wi-Fi, just open ${siteAddress()}. It shows up here by itself.`],
  'no-network': ['Could not look around', 'Check that you are connected to Wi-Fi. A VPN or a strict browser setting can also block this.'],
  'no-meeting': ['Could not look around', 'The meeting point does not answer. Check your internet connection. It tries again by itself.']
};

// The card with everyone nearby. `el` stays, `stop` when it is taken away.
let current = null;
export function nearbyCard() {
  if (!nearbyAvailable()) return null;
  if (current) return current;
  const list = h('div', { class: 'near-list', 'aria-live': 'polite' });
  const name = h('input', {
    class: 'field-input', id: 'near-name', maxlength: 40, placeholder: deviceName(), 'aria-label': 'Your name', value: displayName(), autocomplete: 'nickname',
    onchange: () => { displayName(name.value.trim()); renamed(); }
  });
  const visible = h('input', { type: 'checkbox', id: 'near-on', onchange: () => setNearby(visible.checked) });
  let drawn = '';
  const draw = () => {
    visible.checked = nearby.on;
    if (document.activeElement !== name) name.value = displayName();
    const inSong = new Set(collab.online.map((o) => o.key));
    const rows = nearby.people.map((p) => {
      const a = asked.get(p.id);
      const here = collab.songId && inSong.has(p.id);
      const state = here ? 'here' : a?.song === collab.songId && a ? a.answer || 'waiting' : '';
      return { p, state };
    });
    const now = JSON.stringify([nearby.state, nearby.unreachable, rows]);
    if (now === drawn) return;
    drawn = now;
    const TEXT = { here: 'In this song', waiting: 'Waiting for an answer…', no: 'Said not now', busy: 'Is recording. Try again soon.' };
    const [title, more] = EMPTY[nearby.state];
    list.replaceChildren(...(rows.length ? rows.map(({ p, state }) => h('button', {
      class: `near-person ${state}`, 'data-near': p.id, disabled: state === 'here', onclick: async (e) => {
        const button = e.currentTarget;
        button.disabled = true;
        try { await invite(p); } catch (err) { console.warn(err); toast(err.message); }
        button.disabled = false;
      }
    }, initial(p), h('span', {}, h('strong', {}, p.name), h('small', {}, TEXT[state] || p.device)), h('b', {}, state === 'here' ? '✓' : state === 'waiting' ? 'Ask again' : 'Share')))
      : [h('div', { class: `near-none ${nearby.state}` }, icon('people', 22), h('div', {}, h('strong', {}, title), h('p', { class: 'meta' }, more)))]),
    ...(nearby.unreachable && !rows.length ? [h('p', { class: 'meta' }, 'Another device was found but could not be reached. Guest, school and office Wi-Fi often keep devices apart. A phone hotspot works.')] : []));
  };
  changed.add(draw);
  draw();
  current = h('section', { class: 'card near-card' },
    h('h3', {}, 'People on this Wi-Fi'),
    h('p', { class: 'meta' }, 'Tap someone to work on this song together.'),
    list,
    h('label', { class: 'near-me' }, h('span', {}, 'Your name'), name),
    h('label', { class: 'check' }, visible, 'Show me to people on this Wi-Fi'));
  return current;
}

// How many people could be shared with, on the Invite button.
function count() {
  const el = $('#near-count');
  const n = nearby.people.length;
  el.hidden = !n || !!collab.songId || !$('#unread').hidden;
  el.textContent = String(Math.min(n, 9));
  el.title = `${n} on this Wi-Fi`;
}
changed.add(count);

// ---- Someone shares with this device ----
const offers = [];
let open = false;
handlers.invite = (from, { song, near, code, title, name }) => {
  if (![song, code].every((v) => typeof v === 'string' && v.length < 80)) return;
  if (collab.songId === song) return;
  if (app.recording) return send(from, { kind: 'answer', song, answer: 'busy' }).catch(() => {});
  const known = nearby.people.find((p) => p.id === from);
  if (!known || offers.some((o) => o.from === from && o.song === song)) return;
  offers.push({ from, song, near: near === true, code, title: String(title || 'a song').slice(0, 80), name: String(name || known.name).slice(0, 40) });
  ask();
};
handlers.answer = (from, { song, answer }) => {
  const a = asked.get(from);
  if (a?.song !== song) return;
  if (['no', 'busy'].includes(answer)) a.answer = answer; else asked.delete(from);
  const who = nearby.people.find((p) => p.id === from)?.name;
  if (answer === 'no') toast(`${who} said not now.`);
  update();
};
onGone((id) => { for (const o of [...offers]) if (o.from === id) offers.splice(offers.indexOf(o), 1); });

function ask() {
  const dialog = $('#modal');
  // Not over something else that is open: it waits its turn.
  if (open || !offers.length) return;
  if (dialog.open || app.recording) { setTimeout(ask, 500); return; }
  const offer = offers[0];
  open = true;
  let answered = false;
  const reply = (answer) => { answered = true; send(offer.from, { kind: 'answer', song: offer.song, answer }).catch(() => {}); };
  const status = h('p', { class: 'meta', role: 'status' }, 'Your own song is saved and stays in Songs.');
  dialog.className = '';
  const close = modal(`${offer.name} wants to share a song`,
    h('div', { class: 'near-offer' }, initial({ id: offer.from, name: offer.name || '?' }), h('strong', {}, offer.title)),
    h('p', {}, 'Open it to listen, edit and chat together.'),
    status,
    h('div', { class: 'toolbar' },
      h('button', {
        class: 'pill white', id: 'near-join', onclick: async (e) => {
          const button = e.currentTarget;
          button.disabled = true;
          status.textContent = 'Opening…';
          try {
            await joinSong(offer.code, myName(), { near: offer.near ? { song: offer.song, device: offer.from } : null });
            reply('yes');
            close();
            app.panel = 'collab';
            refresh();
          } catch (err) {
            console.warn(err);
            status.textContent = err.message;
            button.disabled = false;
          }
        }
      }, 'Open'),
      h('button', { class: 'pill', id: 'near-later', onclick: () => close() }, 'Not now')));
  $('#near-join').focus();
  dialog.addEventListener('close', () => {
    open = false;
    if (!answered) reply('no');
    offers.shift();
    ask();
  }, { once: true });
}
