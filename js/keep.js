// Screens for keeping songs safe: backups, earlier versions and the bin.
import { app, BIN_DAYS, bringBack, deleteSong, flushSave, hooks, openProject, unbinSong } from './app.js';
import * as storage from './storage.js';
import { keepVersion, removeVersion, versionsOf } from './history.js';
import { askToKeep, backUp, backupState, canUseFolder, chooseFolder, folder, inWords, keptByBrowser, leaveFolder, openBackup, wakeFolder, watchFolder } from './backup.js';
import { uid } from './model.js';
import { copiedClip } from './timeline.js';
import { screen, songsDialog } from './screens.js';
import { $, h, toast } from './dom.js';

const when = (at) => new Date(at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
const many = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
const failed = (err) => { console.warn(err); return err.code === 'declined' ? 'Download cancelled.' : err.message; };

// ---- Backup ----
export function backupScreen() {
  const status = h('p', { role: 'status', id: 'backup-status' });
  const state = h('p', { id: 'backup-state' }, ' ');
  const auto = h('div', { class: 'keep-part', id: 'auto-backup' });
  const room = h('div', { class: 'keep-part' });
  const busy = (button, work) => async () => {
    button.disabled = true;
    try { await work(); } catch (err) { if (err.name !== 'AbortError') status.textContent = failed(err); }
    button.disabled = false;
    draw();
  };
  const button = (id, label, work, white) => {
    const b = h('button', { class: `pill${white ? ' white' : ''}`, id }, label);
    b.addEventListener('click', busy(b, work));
    return b;
  };
  const file = h('input', {
    type: 'file', id: 'backup-file', hidden: true, accept: '.zip,application/zip',
    onchange: async () => {
      const chosen = file.files[0];
      file.value = '';
      if (!chosen) return;
      try {
        status.textContent = 'Opening the backup…';
        const result = await openBackup(chosen, (part) => { status.textContent = `Opening the backup… ${Math.round(part * 100)}%`; });
        status.textContent = `${inWords(result)} ${result.added.length + result.copies.length > 1 ? 'Find them under Songs.' : ''}`;
      } catch (err) { status.textContent = failed(err); }
      draw();
    }
  });
  const draw = async () => {
    const { at, loose } = await backupState();
    state.textContent = loose ? (at ? `${many(loose, 'song')} changed since the last backup, ${when(at)}.` : `${many(loose, 'song')} ${loose > 1 ? 'have' : 'has'} no backup yet.`)
      : at || folder.at ? `Everything is backed up. Last time: ${when(Math.max(at, folder.at))}.` : 'Nothing to back up yet.';
    auto.replaceChildren(h('h3', {}, 'By itself'),
      ...(!canUseFolder() ? [h('p', {}, 'This browser cannot write backups by itself. Tapeloft reminds you once a week when there is something new.')]
        : folder.state === 'off' ? [h('p', {}, 'Choose a folder, and Tapeloft writes every song there as you work. Pick one that Google Drive, Dropbox or OneDrive keeps online, and you have a copy there too.'),
          button('folder-choose', 'Choose a folder', chooseFolder)]
          : folder.state === 'asleep' ? [h('p', {}, `Paused: the browser asks again before Tapeloft may write to “${folder.handle.name}”.`),
            h('div', { class: 'toolbar' }, button('folder-wake', 'Resume', async () => { if (!await wakeFolder()) status.textContent = 'The browser did not allow it.'; }, true), button('folder-stop', 'Stop', leaveFolder))]
            : [h('p', {}, folder.error || `On. Songs go to “${folder.handle.name}”${folder.at ? `, last checked ${when(folder.at)}` : ''}.`),
              h('div', { class: 'toolbar' }, button('folder-choose', 'Another folder', chooseFolder), button('folder-stop', 'Stop', leaveFolder))]));
    const kept = await keptByBrowser();
    const used = (await navigator.storage?.estimate?.().catch(() => null))?.usage;
    room.replaceChildren(h('h3', {}, 'In this browser'),
      h('p', {}, kept ? 'The browser will not clear your songs by itself. Clearing the site’s data by hand still deletes them.'
        : 'The browser may clear your songs when space runs low, and Safari can do so after a week without a visit. A backup is the safe copy.'),
      used ? h('p', { class: 'meta' }, `Tapeloft uses ${Math.max(1, Math.round(used / 1e6))} MB here.`) : '',
      !kept && navigator.storage?.persist ? button('ask-keep', 'Ask the browser to keep them', async () => { status.textContent = await askToKeep() ? 'The browser will keep them.' : 'The browser said no. It often says yes once Tapeloft is installed.'; }) : '');
  };
  const all = button('backup-all', 'Back up all songs', async () => {
    status.textContent = 'Packing your songs…';
    const count = await backUp({ onProgress: (part) => { status.textContent = `Packing your songs… ${Math.round(part * 100)}%`; } });
    status.textContent = `Backed up ${many(count, 'song')}. Keep the file somewhere else too, such as a cloud drive.`;
  }, true);
  const one = button('backup-one', 'Only the open song', async () => {
    status.textContent = 'Packing the song…';
    await backUp({ onlyOpen: true });
    status.textContent = `Backed up “${app.project.name}”.`;
  });
  watchFolder(draw);
  screen('', 'Backup', () => watchFolder(() => {}),
    state,
    h('div', { class: 'toolbar' }, all, one, h('button', { class: 'pill', id: 'backup-open', onclick: () => file.click() }, 'Open a backup')),
    status, file,
    h('p', { class: 'meta' }, 'A backup holds your songs, recordings and effect presets. Opening one never replaces a song you have here.'),
    auto, room);
  draw();
}

// ---- Earlier versions of the open song ----
const contents = (p) => {
  const clips = p.tracks.flatMap((t) => t.clips);
  const takes = clips.filter((c) => c.type === 'audio').length;
  return [many(p.tracks.length, 'track'), takes && many(takes, 'recording'), many(clips.reduce((n, c) => n + (c.notes?.length || 0), 0), 'note'), `${p.bpm} bpm`].filter(Boolean).join(' · ');
};
export function historyScreen() {
  const list = h('div', { id: 'versions' });
  const name = h('input', { class: 'field-input', id: 'version-name', maxlength: 40, placeholder: 'Name, such as “Before the new chorus”', 'aria-label': 'Name of this version' });
  const draw = async () => {
    const versions = await versionsOf(app.project.id);
    list.replaceChildren(...(versions.length ? versions.map((v) => h('div', { class: 'song', 'data-version': v.id },
      h('div', {}, h('strong', {}, v.label || when(v.at)), h('span', {}, `${v.label ? `${when(v.at)} · ` : ''}${contents(v.data)}`)),
      h('button', {
        class: 'pill', onclick: async () => {
          close();
          await bringBack(v);
          toast(`The song is as it was on ${when(v.at)}. Undo takes you back.`);
        }
      }, 'Go back to this'),
      h('button', {
        class: 'pill', onclick: async () => {
          close();
          await hooks.stop();
          await flushSave();
          await openProject({ ...structuredClone(v.data), id: uid(), name: `${v.name} (${v.label || when(v.at)})`.slice(0, 80), cloud: undefined });
        }
      }, 'Open as a copy'),
      v.label && h('button', { class: 'pill', onclick: async () => { await removeVersion(v.id); draw(); } }, 'Remove')))
      : [h('p', {}, 'No versions yet. This needs browser storage, which may be blocked here.')]));
  };
  const close = screen('', `History of “${app.project.name}”`, null,
    h('p', { class: 'meta' }, 'Tapeloft keeps a version when you open a song and every ten minutes while you work: all of the last day, then one a day, then one a week. Ones you name stay until you remove them.'),
    h('div', { class: 'keep-name' }, name, h('button', {
      class: 'pill white', id: 'version-keep', onclick: async () => {
        await keepVersion(app.project, { label: name.value.trim() || 'Kept by you' });
        name.value = '';
        draw();
      }
    }, 'Keep this version')),
    list);
  flushSave().then(draw);
}

// ---- The bin ----
export async function binScreen(beforeOpen, bring) {
  const gone = (await storage.all('projects')).filter((rec) => rec.deleted).sort((a, b) => b.deleted - a.deleted);
  screen('', 'Deleted songs', null,
    h('p', { class: 'meta' }, `Songs stay here for ${BIN_DAYS} days.`),
    ...(gone.length ? gone.map((rec) => {
      let armed = false;
      return h('div', { class: 'song' },
        h('div', {}, h('strong', {}, rec.name), h('span', {}, `Deleted ${when(rec.deleted)}`)),
        h('button', { class: 'pill', onclick: async (e) => { const row = e.currentTarget.closest('.song'); await unbinSong(rec.id); row.remove(); toast(`“${rec.name}” is back under Songs.`); } }, 'Put back'),
        h('button', {
          class: 'pill', onclick: async (e) => {
            if (!armed) { armed = true; e.currentTarget.textContent = 'Really delete?'; return; }
            const row = e.currentTarget.closest('.song');
            await deleteSong(rec.data, copiedClip());
            row.remove();
          }
        }, 'Delete for good'));
    }) : [h('p', {}, 'Nothing here.')]),
    h('div', { class: 'toolbar' }, h('button', { class: 'pill', onclick: () => songsDialog(beforeOpen, bring) }, 'Back to Songs')));
  $('#modal').scrollTop = 0;
}
