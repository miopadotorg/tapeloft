// The Collaborate panel: share a song, invite people, see who is here and chat.
import { app, onChange, refresh } from './app.js';
import {
  collab, onCollab, configured, peers, colorFor, inviteLink, displayName, shareSong, joinSong,
  sendMessage, removeMember, resetInvite, leaveSong, stopSharing, markRead, onWifi, wifiAddress
} from './collab.js';
import { nearbyAvailable } from './nearby.js';
import { nearbyCard } from './nearby-panel.js';
import { isHosted } from './files.js';
import { $, h, modal, toast } from './dom.js';

const avatar = (id, name, extra = '') => h('i', { class: `avatar ${extra}`, style: `--c:${colorFor(id)}`, title: name }, (name || '?').trim().charAt(0).toUpperCase());

// Small markers on a track for the people who have it selected.
export const peerDots = (trackId) => h('div', { class: 'peers' }, ...peers().filter((p) => p.track === trackId).slice(0, 3).map((p) => avatar(p.user_id, p.name)));

// Runs `work` with the button disabled and shows any failure in `status`.
function action(label, work, props = {}) {
  return h('button', {
    class: 'pill', ...props, onclick: async (e) => {
      const button = e.currentTarget;
      button.disabled = true;
      try { await work(); } catch (err) { console.warn(err); toast(err.message); }
      button.disabled = false;
    }
  }, label);
}

// A button that has to be pressed twice.
function confirmed(label, sure, work, props) {
  let armed = false;
  const button = action(label, async () => {
    if (!armed) {
      armed = true;
      button.textContent = sure;
      setTimeout(() => { armed = false; button.textContent = label; }, 4000);
      return;
    }
    await work();
  }, props);
  return button;
}

const nameField = () => h('input', { class: 'field-input', id: 'collab-name', maxlength: 40, placeholder: 'Your name', 'aria-label': 'Your name', value: displayName(), autocomplete: 'nickname' });
function needName(input) {
  const name = input.value.trim();
  if (name) return name;
  input.focus();
  throw new Error('Type your name first, so others know who you are.');
}
const inviteCode = (text) => text.match(/[?&]join=([0-9a-f]{32})\b/i)?.[1] || text.trim().match(/^[0-9a-f]{32}$/i)?.[0];

function notice(title, text) {
  return { el: h('div', { class: 'pane center collab-note' }, h('strong', {}, title), h('p', { class: 'meta' }, text)) };
}

function startView() {
  if (!configured()) {
    return {
      el: h('div', { class: 'pane collab-start' }, nearbyCard(),
        h('section', { class: 'card' },
          h('h3', {}, 'How it works'),
          h('ol', { class: 'steps' },
            h('li', {}, 'Open Tapeloft on both devices, on the same Wi-Fi.'),
            h('li', {}, 'Tap the other person. They press Open.'),
            h('li', {}, 'You both edit, record and chat in one song.')),
          h('p', { class: 'meta' }, 'The song goes straight from your device to theirs. Keep Tapeloft open on yours while you work together: it keeps the shared copy.')))
    };
  }
  const name = nameField();
  const link = h('input', { class: 'field-input', id: 'collab-code', placeholder: 'Paste an invite link', 'aria-label': 'Invite link' });
  return {
    el: h('div', { class: 'pane collab-start' }, nearbyCard(),
      h('section', { class: 'card' },
        h('h3', {}, 'Work on this song together'),
        h('p', { class: 'meta' }, 'Share it to get an invite link. Anyone with the link can edit the song, hear its recordings and chat.'),
        onWifi() && h('p', { class: 'meta', id: 'wifi-note' }, `Sharing stays on this Wi-Fi. Others on it open ${wifiAddress()}`),
        name,
        action('Share this song', async () => { await shareSong(needName(name)); }, { class: 'pill white', id: 'collab-share' })),
      h('section', { class: 'card' },
        h('h3', {}, 'Join a shared song'),
        h('p', { class: 'meta' }, 'Opens a song someone invited you to. Your own songs stay as they are.'),
        link,
        action('Join', async () => {
          const code = inviteCode(link.value);
          if (!code) throw new Error('That is not an invite link.');
          await joinSong(code, needName(name));
        }, { id: 'collab-join' })))
  };
}

const STATUS = { connecting: 'Connecting…', live: 'Live', offline: 'Offline. Your changes will be sent when the connection returns.' };

function liveView() {
  const status = h('p', { class: 'collab-status', role: 'status' });
  const link = h('input', { class: 'field-input', id: 'invite-link', readonly: true, 'aria-label': 'Invite link', onfocus: (e) => e.target.select() });
  const people = h('div', { class: 'people' });
  const manage = h('div', { class: 'toolbar collab-manage' });
  const log = h('div', { class: 'chat-log', 'aria-live': 'polite' });
  const text = h('input', { class: 'field-input', id: 'chat-text', maxlength: 1000, placeholder: 'Message everyone', 'aria-label': 'Message', autocomplete: 'off' });
  const send = async (e) => {
    e.preventDefault();
    const body = text.value;
    text.value = '';
    try { await sendMessage(body); } catch (err) { console.warn(err); text.value = body; toast('Message not sent. Check your connection.'); }
  };
  let managing = '';
  let drawn = '';
  const update = () => {
    status.textContent = collab.error || STATUS[collab.status] || '';
    status.dataset.status = collab.status;
    if (collab.near && collab.role !== 'owner' && collab.status === 'offline') status.textContent = `${collab.members.find((m) => m.role === 'owner')?.name || 'The device this song is shared from'} is out of reach. Keep working: your changes are sent when it is back.`;
    link.value = inviteLink();
    invite.hidden = !link.value;
    const online = new Set(peers().map((p) => p.user_id).concat(collab.userId));
    const owner = collab.role === 'owner';
    people.replaceChildren(...collab.members.map((m) => h('div', { class: `person${online.has(m.user_id) ? ' online' : ''}` },
      avatar(m.user_id, m.name),
      h('span', {}, m.name, m.user_id === collab.userId ? ' (you)' : ''),
      h('small', {}, `${m.role === 'owner' ? 'Owner' : 'Editor'}${online.has(m.user_id) ? ', online' : ''}`),
      owner && m.role !== 'owner' && confirmed('Remove', 'Confirm', () => removeMember(m.user_id), { class: 'btn' }))));
    // Rebuild these only when the role changes, so a half-pressed confirm button survives.
    // Without an answer from the device it is on, a song can still be left.
    const role = collab.role || (collab.near && collab.status === 'offline' ? 'editor' : null);
    if (role && role !== managing) {
      managing = role;
      manage.replaceChildren(...(owner
        ? [confirmed('New invite link', 'Old link will stop working', resetInvite, { class: 'btn' }),
          confirmed('Stop sharing', 'Delete the shared copy', stopSharing, { class: 'btn', id: 'collab-stop' })]
        : [confirmed('Leave song', 'Confirm leaving', leaveSong, { class: 'btn', id: 'collab-leave' })]));
    }
    const last = `${collab.messages.length}:${collab.messages.at(-1)?.id}`;
    if (last !== drawn) {
      drawn = last;
      log.replaceChildren(...(collab.messages.length
        ? collab.messages.map((m) => h('p', {}, h('b', { style: `color:${colorFor(m.user_id)}` }, m.name), ' ', m.body))
        : [h('p', { class: 'meta' }, 'No messages yet.')]));
      log.scrollTop = log.scrollHeight;
    }
  };
  const invite = h('div', { class: 'invite' }, link, action('Copy link', async () => {
        try {
          await navigator.clipboard.writeText(link.value);
          toast('Invite link copied.');
        } catch { link.select(); toast('Press Ctrl+C to copy the link.'); }
      }));
  const el = h('div', { class: 'pane collab-live' },
    h('section', {}, status, invite, people, nearbyCard(), manage),
    h('section', { class: 'chat' }, log,
      h('form', { onsubmit: send }, text, h('button', { class: 'pill white', id: 'chat-send' }, 'Send'))));
  // The log can only be scrolled once it is on screen.
  requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; });
  return { el, update };
}

const kind = () => (isHosted() ? 'hosted' : collab.songId ? 'live' : configured() || nearbyAvailable() ? 'start' : 'setup');
const VIEWS = {
  hosted: () => notice('Sharing needs your own copy', 'The copy of Tapeloft inside Claude cannot share. Open the Tapeloft website instead: people on your Wi-Fi who have it open show up there.'),
  setup: () => notice('Sharing is not started', 'Seeing people on your Wi-Fi needs a secure (https) address. Or start Tapeloft on a computer with: node wifi/server.mjs. To share over the internet, add a Supabase project to js/config.js.'),
  start: startView,
  live: liveView
};

let view = null;
export function collabPanel() {
  const next = `${kind()}:${collab.songId || ''}`;
  if (view?.key !== next) view = { key: next, ...VIEWS[kind()]() };
  view.update?.();
  return view.el;
}

function paint() {
  const others = peers();
  $('#peer-stack').replaceChildren(...others.slice(0, 3).map((p) => avatar(p.user_id, p.name)));
  const badge = $('#unread');
  badge.hidden = !collab.unread;
  badge.textContent = String(Math.min(collab.unread, 9));
  $('#collab').classList.toggle('live', collab.status === 'live');
  for (const head of document.querySelectorAll('[data-head]')) head.querySelector('.peers')?.replaceWith(peerDots(head.dataset.head));
}

onCollab(() => {
  paint();
  if (app.panel !== 'collab') return;
  if (view?.key !== `${kind()}:${collab.songId || ''}`) refresh();
  else view.update?.();
});
onChange(() => {
  paint();
  if (app.panel === 'collab') markRead();
});

// Opened from an invite link.
export function joinDialog(code, done) {
  const name = nameField();
  const status = h('p', { class: 'meta', role: 'status' });
  $('#modal').className = '';
  const close = modal('Join a shared song',
    h('p', {}, 'You were invited to work on a song together.'),
    name,
    h('button', {
      class: 'pill white', id: 'join-confirm', onclick: async (e) => {
        const button = e.currentTarget;
        button.disabled = true;
        status.textContent = 'Joining…';
        try {
          await joinSong(code, needName(name));
          close();
          done();
        } catch (err) {
          console.warn(err);
          status.textContent = err.message;
          button.disabled = false;
        }
      }
    }, 'Join'),
    status);
}
