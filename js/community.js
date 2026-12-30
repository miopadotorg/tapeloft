// Community, on a Tapeloft computer on your Wi-Fi or on your own Supabase project: feed, publishing,
// profiles, messages, an opportunities board and private cloud songs.
import { app, buffers, hooks, openProject, flushSave, storeAudio } from './app.js';
import { signIn, configured, available, displayName, onWifi } from './collab.js';
import { renderMix } from './engine.js';
import { encodeWav, encodeMp3 } from './files.js';
import { details, coverCanvas, canvasBlob } from './publish.js';
import { screen } from './screens.js';
import { uid } from './model.js';
import { h, $, toast } from './dom.js';
import { icon } from './icons.js';

const must = ({ data, error }) => {
  if (error) throw Object.assign(new Error(error.message), { code: error.code });
  return data;
};
const when = (iso) => new Date(iso).toLocaleDateString([], { day: 'numeric', month: 'short' });

let db = null;
let me = null;
let profile = null;

const publicUrl = (path) => db.storage.from('posts').getPublicUrl(path).data.publicUrl;

async function connect() {
  const signed = await signIn();
  db = signed.db;
  me = signed.user;
  profile = must(await db.from('profiles').select('*').eq('id', me.id).maybeSingle());
}

// Every button that talks to the server: disabled while working, errors shown as a message.
function action(label, work, props = {}) {
  return h('button', {
    class: 'pill', ...props, onclick: async (e) => {
      const button = e.currentTarget;
      button.disabled = true;
      try { await work(button); } catch (err) { console.warn(err); toast(err.message); }
      button.disabled = false;
    }
  }, label);
}
const input = (id, placeholder, props = {}) => h('input', { class: 'field-input', id, placeholder, 'aria-label': placeholder, ...props });
const area = (id, placeholder, value = '', max = 500) => h('textarea', { class: 'field-input', id, placeholder, 'aria-label': placeholder, maxlength: max, rows: 3, value });
const empty = (text) => h('p', { class: 'meta' }, text);

export async function communityScreen(start = 'feed') {
  const body = h('div', { class: 'community' });
  let channel = null;
  let player = null;
  let tab = typeof start === 'string' ? start : 'feed';
  let poll = null;
  let newest = 0;
  let open = [];
  screen('wide', 'Community', () => {
    clearInterval(poll);
    player?.pause();
    if (channel) db.removeChannel(channel);
    channel = null;
  }, body);

  if (!available()) {
    body.replaceChildren(empty(configured()
      ? 'The community cannot run inside this hosted preview. Open Tapeloft from your own computer.'
      : 'To use the community on your Wi-Fi, start Tapeloft on a computer with: node wifi/server.mjs. To use it over the internet instead, add a Supabase project to js/config.js.'));
    return;
  }
  body.replaceChildren(empty('Connecting…'));
  try { await connect(); } catch (err) {
    body.replaceChildren(h('p', { class: 'meta', role: 'alert' }, err.message));
    return;
  }

  const view = h('div', { class: 'community-view' });
  const tabs = h('div', { class: 'chips' });
  const TABS = { feed: 'Feed', publish: 'Post', messages: 'Messages', opportunities: 'Opportunities', profile: 'Profile' };
  let turn = 0;
  const show = async (next, ...args) => {
    tab = next;
    const mine = ++turn;
    player?.pause();
    tabs.replaceChildren(...Object.entries(TABS).map(([id, label]) => h('button', { class: `chip${id === tab ? ' on' : ''}`, 'data-tab': id, onclick: () => show(id) }, label)));
    view.replaceChildren(empty('Loading…'));
    try {
      // Anything public carries your name, so ask for one first.
      const content = !profile && tab !== 'feed' ? await VIEWS.profile() : await VIEWS[tab](...args);
      if (mine === turn) view.replaceChildren(...content.filter(Boolean));
    } catch (err) {
      console.warn(err);
      if (mine === turn) view.replaceChildren(h('p', { class: 'meta', role: 'alert' }, /relation|schema cache|does not exist/i.test(err.message)
        ? 'The community tables are missing. Run supabase/migrations in your Supabase project.' : err.message));
    }
  };

  // ---- Feed ----
  let filter = 'new';
  function postCard(post, liked, following) {
    const audio = h('audio', { controls: true, preload: 'none', src: publicUrl(post.audio_path) });
    let counted = false;
    audio.addEventListener('play', () => {
      if (player && player !== audio) player.pause();
      player = audio;
      if (!counted) { counted = true; db.rpc('add_play', { p_post: post.id }).then(() => {}); }
    });
    let likes = post.likes[0]?.count ?? 0;
    let mine = liked.has(post.id);
    const likeButton = action('', async (button) => {
      if (!profile) return show('profile');
      must(mine ? await db.from('likes').delete().eq('post_id', post.id).eq('user_id', me.id) : await db.from('likes').insert({ post_id: post.id }));
      mine = !mine;
      likes += mine ? 1 : -1;
      paintLike(button);
    }, { class: 'pill small like' });
    const paintLike = (button) => { button.textContent = `${mine ? '♥' : '♡'} ${likes}`; button.setAttribute('aria-pressed', String(mine)); };
    paintLike(likeButton);

    const thread = h('div', { class: 'thread', hidden: true });
    const loadComments = async () => {
      const rows = must(await db.from('comments').select('id,body,user_id,profiles(name)').eq('post_id', post.id).order('id').limit(100));
      const text = input(`comment-${post.id}`, 'Write a comment', { maxlength: 500 });
      thread.replaceChildren(...rows.map((c) => h('p', {}, h('b', {}, c.profiles.name), ' ', c.body,
        (c.user_id === me.id || post.user_id === me.id) && action('×', async () => { must(await db.from('comments').delete().eq('id', c.id)); await loadComments(); }, { class: 'bare', 'aria-label': 'Delete comment' }))),
      h('div', { class: 'row' }, text, action('Send', async () => {
        if (!profile) return show('profile');
        if (!text.value.trim()) return;
        must(await db.from('comments').insert({ post_id: post.id, body: text.value.trim() }));
        await loadComments();
      }, { class: 'pill small', 'data-send': post.id })));
    };

    const own = post.user_id === me.id;
    return h('article', { class: 'post', 'data-post': post.title },
      h('div', { class: 'post-head' },
        post.cover_path ? h('img', { src: publicUrl(post.cover_path), alt: '', width: 72, height: 72, loading: 'lazy' }) : icon('note', 32),
        h('div', {}, h('strong', {}, post.title, post.explicit && h('small', {}, ' explicit')),
          h('span', {}, `${post.profiles.name} · ${post.genre} · ${when(post.created_at)} · ${post.plays} plays`),
          post.caption && h('p', {}, post.caption))),
      audio,
      post.lyrics && h('details', {}, h('summary', {}, 'Lyrics'), h('pre', {}, post.lyrics)),
      h('div', { class: 'row wrap' },
        likeButton,
        h('button', {
          class: 'pill small', 'data-comments': post.title, onclick: async () => {
            thread.hidden = !thread.hidden;
            if (!thread.hidden) await loadComments().catch((err) => toast(err.message));
          }
        }, `Comments ${post.comments[0]?.count ?? 0}`),
        post.project && action('Remix', () => remix(post), { class: 'pill small' }),
        !own && action(following.has(post.user_id) ? 'Following' : 'Follow', async () => {
          if (!profile) return show('profile');
          must(following.has(post.user_id)
            ? await db.from('follows').delete().eq('follower', me.id).eq('followee', post.user_id)
            : await db.from('follows').insert({ followee: post.user_id }));
          await show('feed');
        }, { class: 'pill small' }),
        !own && action('Message', () => show('messages', post.user_id, post.profiles.name), { class: 'pill small' }),
        !own && action('Report', async () => {
          if (!profile) return show('profile');
          const { error } = await db.from('reports').insert({ post_id: post.id });
          if (error && error.code !== '23505') throw new Error(error.message);
          toast('Reported. The owner of this Tapeloft server can review it.');
        }, { class: 'pill small' }),
        !own && action('Block', async () => {
          if (!profile) return show('profile');
          const { error } = await db.from('blocks').insert({ blocked: post.user_id });
          if (error && error.code !== '23505') throw new Error(error.message);
          await show('feed');
        }, { class: 'pill small' }),
        own && action('Delete', async (button) => {
          if (button.textContent !== 'Delete for good?') { button.textContent = 'Delete for good?'; return; }
          must(await db.from('posts').delete().eq('id', post.id));
          await db.storage.from('posts').remove([post.audio_path, post.cover_path].filter(Boolean));
          await show('feed');
        }, { class: 'pill small' })),
      thread);
  }

  // Open a copy of a published song, for authors who allow it.
  async function remix(post) {
    await hooks.stop();
    await flushSave();
    const project = structuredClone(post.project);
    Object.assign(project, { id: uid(), name: `${post.title} (remix)`.slice(0, 60), cloud: undefined });
    $('#modal').close();
    await openProject(project);
    toast(`Remixing “${post.title}” by ${post.profiles.name}. Recordings are not copied, only the notes, patterns and sounds.`);
  }

  async function feed() {
    const following = new Set(profile ? must(await db.from('follows').select('followee').eq('follower', me.id)).map((r) => r.followee) : []);
    const blocked = new Set(profile ? must(await db.from('blocks').select('blocked').eq('blocker', me.id)).map((r) => r.blocked) : []);
    let query = db.from('posts').select('*, profiles!posts_user_id_fkey(name), likes(count), comments(count)').order('created_at', { ascending: false }).limit(30);
    if (filter === 'following') query = query.in('user_id', [...following]);
    if (filter === 'mine') query = query.eq('user_id', me.id);
    const posts = must(await query).filter((p) => !blocked.has(p.user_id));
    const liked = new Set(posts.length ? must(await db.from('likes').select('post_id').eq('user_id', me.id).in('post_id', posts.map((p) => p.id))).map((r) => r.post_id) : []);
    return [
      h('div', { class: 'chips' }, ...[['new', 'New'], ['following', 'Following'], ['mine', 'My tracks']].map(([id, label]) => h('button', {
        class: `chip${filter === id ? ' on' : ''}`, 'data-filter': id, onclick: () => { filter = id; show('feed'); }
      }, label))),
      ...(posts.length ? posts.map((p) => postCard(p, liked, following)) : [empty(filter === 'new' ? 'Nothing published yet. Post the first track.' : 'Nothing here yet.')])
    ];
  }

  // ---- Posting ----
  async function publish() {
    const info = details();
    const status = h('p', { class: 'meta', role: 'status' });
    const title = input('post-title', 'Track title', { maxlength: 80, value: app.project.name });
    const caption = area('post-caption', 'Say something about it', info.caption);
    const forks = h('input', { type: 'checkbox', id: 'post-forks' });
    return [
      empty('Posts the open song as an MP3 with its cover art and lyrics. Everyone using this Tapeloft server can hear it.'),
      title, caption,
      h('label', { class: 'check' }, forks, 'Let others remix it (shares the tracks and notes, not your recordings)'),
      action('Publish now', async () => {
        const name = title.value.trim();
        if (!name) throw new Error('Give the track a title.');
        status.textContent = 'Mixing and uploading…';
        try {
          const mix = await renderMix(app.project, buffers);
          const base = `${me.id}/${uid()}${uid()}`;
          let audio;
          try { audio = { blob: await encodeMp3(mix), path: `${base}.mp3`, type: 'audio/mpeg' }; }
          catch { audio = { blob: new Blob([encodeWav(mix)], { type: 'audio/wav' }), path: `${base}.wav`, type: 'audio/wav' }; }
          must(await db.storage.from('posts').upload(audio.path, audio.blob, { contentType: audio.type }));
          const cover = await canvasBlob(await coverCanvas(800));
          must(await db.storage.from('posts').upload(`${base}.jpg`, cover, { contentType: 'image/jpeg' }));
          let project = null;
          if (forks.checked) {
            project = structuredClone(app.project);
            delete project.cloud;
            delete project.release;
            // Recordings stay with their author.
            for (const t of project.tracks) t.clips = t.clips.filter((c) => c.type !== 'audio');
          }
          must(await db.from('posts').insert({
            title: name, genre: info.genre, caption: caption.value.trim(), lyrics: (app.project.notes || '').slice(0, 5000),
            explicit: info.explicit, audio_path: audio.path, cover_path: `${base}.jpg`, project
          }));
          filter = 'new';
          await show('feed');
        } catch (err) {
          status.textContent = err.message;
        }
      }, { class: 'pill white', id: 'post-publish' }),
      status
    ];
  }

  // ---- Messages ----
  async function messages(other, otherName) {
    const rows = must(await db.from('direct_messages').select('*').order('id', { ascending: false }).limit(300));
    newest = rows[0]?.id || 0;
    watchMessages();
    open = other ? [other, otherName] : [];
    const ids = [...new Set(rows.map((m) => (m.sender === me.id ? m.recipient : m.sender)))];
    const names = new Map((ids.length ? must(await db.from('profiles').select('id,name').in('id', ids)) : []).map((p) => [p.id, p.name]));
    if (!other) {
      return ids.length ? [h('div', { class: 'choices' }, ...ids.map((id) => {
        const last = rows.find((m) => m.sender === id || m.recipient === id);
        return h('button', { class: 'choice', 'data-chat': names.get(id), onclick: () => show('messages', id, names.get(id)) }, h('strong', {}, names.get(id) || 'Someone'), h('span', {}, last.body));
      }))] : [empty('No messages yet. Use “Message” on a track in the feed to start a conversation.')];
    }
    const text = input('dm-text', `Message ${otherName}`, { maxlength: 1000 });
    const send = action('Send', async () => {
      if (!text.value.trim()) return;
      must(await db.from('direct_messages').insert({ recipient: other, body: text.value.trim() }));
      text.value = '';
      await show('messages', other, otherName);
      view.querySelector('#dm-text')?.focus();
    }, { class: 'pill', id: 'dm-send' });
    text.addEventListener('keydown', (e) => { if (e.key === 'Enter') send.click(); });
    return [
      h('h3', {}, otherName),
      h('div', { class: 'dm' }, ...rows.filter((m) => m.sender === other || m.recipient === other).reverse().map((m) => h('p', { class: m.sender === me.id ? 'mine' : '' }, m.body))),
      h('div', { class: 'row' }, text, send)
    ];
  }
  // New messages arrive over a live channel. A slow check covers the moments before it is ready,
  // and dropped connections.
  function watchMessages() {
    if (channel) return;
    const refreshChat = () => {
      const typing = view.querySelector('#dm-text');
      if (tab !== 'messages' || typing?.value) return;
      const focused = typing && document.activeElement === typing;
      show('messages', ...open).then(() => focused && view.querySelector('#dm-text')?.focus());
    };
    channel = db.channel(`dm-${me.id}-${uid()}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'direct_messages' }, refreshChat)
      .subscribe();
    poll = setInterval(async () => {
      if (tab !== 'messages' || document.hidden) return;
      const { data } = await db.from('direct_messages').select('id').order('id', { ascending: false }).limit(1);
      if (data?.[0]?.id > newest) refreshChat();
    }, 5000);
  }

  // ---- Opportunities ----
  async function opportunities() {
    const list = must(await db.from('opportunities').select('*, profiles(name)').order('created_at', { ascending: false }).limit(50));
    const tracks = must(await db.from('posts').select('id,title,audio_path').eq('user_id', me.id).order('created_at', { ascending: false }));
    const subs = must(await db.from('submissions').select('opportunity_id,note,posts(title,audio_path),profiles(name)'));
    const title = input('opp-title', 'Title, e.g. Looking for a singer', { maxlength: 80 });
    const text = area('opp-body', 'What you need, what you offer, how you will choose', '', 1000);
    const deadline = input('opp-deadline', 'Deadline', { type: 'date' });
    return [
      empty('Calls posted by people on this server: collaborations, contests, songs wanted. Check who you are dealing with before sharing anything private.'),
      h('details', { class: 'new-opp' }, h('summary', {}, 'Post an opportunity'), title, text, deadline,
        action('Post', async () => {
          if (!title.value.trim() || !text.value.trim()) throw new Error('Add a title and a description.');
          must(await db.from('opportunities').insert({ title: title.value.trim(), body: text.value.trim(), deadline: deadline.value || null }));
          await show('opportunities');
        }, { class: 'pill white', id: 'opp-post' })),
      ...(list.length ? list.map((o) => {
        const own = o.user_id === me.id;
        const mine = subs.filter((s) => s.opportunity_id === o.id);
        const select = h('select', { 'aria-label': 'Track to submit' }, ...tracks.map((t) => h('option', { value: t.id }, t.title)));
        return h('article', { class: 'post', 'data-opp': o.title },
          h('strong', {}, o.title),
          h('span', { class: 'meta' }, `${o.profiles.name}${o.deadline ? ` · until ${when(o.deadline)}` : ''}`),
          h('p', {}, o.body),
          own ? h('div', {},
            h('p', { class: 'meta' }, `${mine.length} submission${mine.length === 1 ? '' : 's'}`),
            ...mine.map((s) => h('div', { class: 'row wrap' }, h('span', {}, `${s.profiles.name}: ${s.posts.title}`), h('audio', { controls: true, preload: 'none', src: publicUrl(s.posts.audio_path) }))),
            action('Remove', async () => { must(await db.from('opportunities').delete().eq('id', o.id)); await show('opportunities'); }, { class: 'pill small' }))
            : mine.length ? h('p', { class: 'meta' }, 'You submitted a track.')
              : tracks.length ? h('div', { class: 'row' }, select, action('Submit', async () => {
                must(await db.from('submissions').insert({ opportunity_id: o.id, post_id: select.value }));
                await show('opportunities');
              }, { class: 'pill small', 'data-submit': o.title }))
                : h('p', { class: 'meta' }, 'Post a track first, then you can submit it.'));
      }) : [empty('No opportunities posted yet.')])
    ];
  }

  // ---- Profile and cloud songs ----
  async function profileView() {
    const name = input('profile-name', 'Your name', { maxlength: 40, value: profile?.name || displayName() });
    const bio = area('profile-bio', 'About you', profile?.bio || '', 300);
    const save = action('Save profile', async () => {
      const label = name.value.trim();
      if (!label) throw new Error('Type your name.');
      must(profile ? await db.from('profiles').update({ name: label, bio: bio.value.trim() }).eq('id', me.id)
        : await db.from('profiles').insert({ id: me.id, name: label, bio: bio.value.trim() }));
      displayName(label);
      profile = { id: me.id, name: label, bio: bio.value.trim() };
      toast('Profile saved.');
      await show(tab);
    }, { class: 'pill white', id: 'profile-save' });
    if (!profile) return [empty('Choose the name others will see. You can change it later.'), name, bio, save];
    const count = async (column) => (await db.from('follows').select('*', { count: 'exact', head: true }).eq(column, me.id)).count || 0;
    const [followers, following] = await Promise.all([count('followee'), count('follower')]);
    const songs = must(await db.from('cloud_songs').select('id,name,updated_at').order('updated_at', { ascending: false }));
    const email = input('account-email', 'Email address', { type: 'email', autocomplete: 'email' });
    const code = input('account-code', 'Code from the email', { inputmode: 'numeric', autocomplete: 'one-time-code' });
    return [
      name, bio, save,
      h('p', { class: 'meta' }, `${followers} follower${followers === 1 ? '' : 's'} · following ${following}`),
      h('h3', {}, onWifi() ? 'Songs kept on the Wi-Fi computer' : 'Cloud songs'),
      empty(onWifi() ? 'Private copies, in case this browser loses its songs.' : 'Private copies you can open on another device signed in to the same account.'),
      action('Upload the open song', async () => { await uploadSong(); await show('profile'); toast('Saved to the cloud.'); }, { id: 'cloud-upload' }),
      ...songs.map((s) => h('div', { class: 'row wrap', 'data-cloud': s.name }, h('span', { class: 'grow' }, `${s.name} · ${when(s.updated_at)}`),
        action('Open', () => downloadSong(s.id), { class: 'pill small' }),
        action('Delete', async (button) => {
          if (button.textContent !== 'Sure?') { button.textContent = 'Sure?'; return; }
          must(await db.from('cloud_songs').delete().eq('id', s.id));
          await show('profile');
        }, { class: 'pill small' }))),
      !onWifi() && h('h3', {}, 'Account'),
      !onWifi() && empty(me.email ? `Signed in as ${me.email}.` : 'This is a guest account that lives only in this browser. Add an email to keep it, or sign in to one you already have.'),
      !onWifi() && !me.email && h('div', { class: 'row wrap' }, email,
        action('Keep this account', async () => {
          must(await db.auth.updateUser({ email: email.value.trim() }));
          toast('Check your email and confirm the address.');
        }, { class: 'pill small' }),
        action('Email me a sign-in code', async () => {
          must(await db.auth.signInWithOtp({ email: email.value.trim(), options: { shouldCreateUser: false } }));
          toast('Check your email for the code.');
        }, { class: 'pill small' })),
      !onWifi() && !me.email && h('div', { class: 'row' }, code, action('Sign in', async () => {
        must(await db.auth.verifyOtp({ email: email.value.trim(), token: code.value.trim(), type: 'email' }));
        await connect();
        await show('profile');
      }, { class: 'pill small' }))
    ];
  }

  const audioIdsOf = (project) => [...new Set(project.tracks.flatMap((t) => [...t.clips, ...(t.pads || [])]
    .flatMap((c) => [c.audioId, c.originalAudioId, ...(c.takes || [])])).filter((id) => id && !id.startsWith('kit-')))];

  async function uploadSong() {
    const project = structuredClone(app.project);
    delete project.cloud;
    for (const id of audioIdsOf(project)) {
      const buffer = buffers.get(id);
      if (!buffer) continue;
      const { error } = await db.storage.from('cloud').upload(`${me.id}/${id}.wav`, new Blob([encodeWav(buffer)], { type: 'audio/wav' }), { contentType: 'audio/wav' });
      // A recording never changes under the same id, so one already there is fine.
      if (error && !/exists|duplicate/i.test(error.message)) throw new Error(`A recording could not be uploaded: ${error.message}`);
    }
    must(await db.from('cloud_songs').upsert({ id: project.id, name: project.name.slice(0, 80), data: project, updated_at: new Date().toISOString() }, { onConflict: 'user_id,id' }));
  }

  async function downloadSong(id) {
    const { data: project } = must(await db.from('cloud_songs').select('data').eq('id', id).single());
    await hooks.stop();
    await flushSave();
    for (const audioId of audioIdsOf(project)) {
      if (buffers.has(audioId)) continue;
      const file = must(await db.storage.from('cloud').download(`${me.id}/${audioId}.wav`));
      await storeAudio(audioId, await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await file.arrayBuffer()));
    }
    $('#modal').close();
    await openProject(project);
    toast(`Opened “${project.name}” from the cloud.`);
  }

  const VIEWS = { feed, publish, messages, opportunities, profile: profileView };
  body.replaceChildren(tabs, view);
  show(tab);
}
