// The shared data of one Wi-Fi server, kept in memory and saved to db.json. The rules of who may read
// and change what follow the ones in supabase/migrations.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export class Refused extends Error {
  constructor(message, code = '42501') {
    super(message);
    this.code = code;
  }
}
const invalid = (message) => new Refused(message, '22023');
const now = () => new Date().toISOString();
const uuid = () => crypto.randomUUID();
const secret = () => crypto.randomBytes(16).toString('hex');

const TABLES = ['users', 'songs', 'song_invites', 'song_members', 'song_ops', 'song_messages', 'profiles', 'posts', 'likes', 'comments',
  'follows', 'blocks', 'reports', 'direct_messages', 'opportunities', 'submissions', 'cloud_songs'];

export function openDatabase(folder, onInsert = () => {}) {
  const file = path.join(folder, 'db.json');
  let data = {};
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (err) { if (err.code !== 'ENOENT') throw err; }
  for (const t of TABLES) data[t] ??= [];
  data.counter ??= 0;

  let timer = null;
  const flush = () => {
    clearTimeout(timer);
    timer = null;
    fs.writeFileSync(`${file}.new`, JSON.stringify(data), { mode: 0o600 });
    fs.renameSync(`${file}.new`, file);
  };
  const changed = () => { timer ??= setTimeout(flush, 300); };

  const find = (table, test) => data[table].find(test);
  const member = (song, user) => find('song_members', (m) => m.song_id === song && m.user_id === user);
  const songOwner = (song, user) => !!find('songs', (s) => s.id === song && s.owner === user);
  const profile = (user) => find('profiles', (p) => p.id === user);
  const post = (id) => find('posts', (p) => p.id === id);
  const needProfile = (user) => { if (!profile(user)) throw new Refused('Make your profile first.'); };
  const text = (value, min, max, label) => {
    const s = String(value ?? '');
    if (s.length < min || s.length > max) throw invalid(`${label} needs ${min ? `${min} to ` : 'at most '}${max} characters.`);
    return s;
  };

  // Who may see a row.
  const READ = {
    songs: (r, u) => r.owner === u || !!member(r.id, u),
    song_invites: (r, u) => !!member(r.song_id, u),
    song_members: (r, u) => !!member(r.song_id, u),
    song_ops: (r, u) => !!member(r.song_id, u),
    song_messages: (r, u) => !!member(r.song_id, u),
    profiles: () => true, posts: () => true, likes: () => true, comments: () => true, follows: () => true, opportunities: () => true,
    blocks: (r, u) => r.blocker === u,
    reports: () => false,
    direct_messages: (r, u) => r.sender === u || r.recipient === u,
    submissions: (r, u) => r.user_id === u || !!find('opportunities', (o) => o.id === r.opportunity_id && o.user_id === u),
    cloud_songs: (r, u) => r.user_id === u
  };

  // What may be added, and what the server fills in itself.
  const INSERT = {
    song_messages(row, u) {
      const m = member(row.song_id, u);
      if (!m) throw new Refused('You are not a member of this song');
      return { id: ++data.counter, song_id: row.song_id, user_id: u, name: m.name, body: text(row.body, 1, 1000, 'A message'), created_at: now() };
    },
    profiles(row, u) {
      if (row.id !== u) throw new Refused('That is not your profile.');
      if (profile(u)) throw new Refused('You already have a profile.', '23505');
      return { id: u, name: text(row.name, 1, 40, 'A name'), bio: text(row.bio, 0, 300, 'About you'), created_at: now() };
    },
    posts(row, u) {
      needProfile(u);
      const own = (p) => typeof p === 'string' && p.startsWith(`${u}/`);
      if (!own(row.audio_path) || (row.cover_path && !own(row.cover_path))) throw new Refused('A post can only use your own files.');
      if (data.posts.filter((p) => p.user_id === u && Date.parse(p.created_at) > Date.now() - 86400000).length >= 20) throw invalid('That is 20 posts today. Try again tomorrow.');
      return {
        id: uuid(), user_id: u, title: text(row.title, 1, 80, 'A title'), genre: text(row.genre, 0, 30, 'A genre'), caption: text(row.caption, 0, 500, 'A caption'),
        lyrics: text(row.lyrics, 0, 5000, 'Lyrics'), explicit: !!row.explicit, audio_path: row.audio_path, cover_path: row.cover_path || null,
        project: row.project || null, plays: 0, created_at: now()
      };
    },
    likes(row, u) {
      needProfile(u);
      if (!post(row.post_id)) throw invalid('That track is gone.');
      if (find('likes', (l) => l.post_id === row.post_id && l.user_id === u)) throw new Refused('Already liked.', '23505');
      return { post_id: row.post_id, user_id: u };
    },
    comments(row, u) {
      needProfile(u);
      const p = post(row.post_id);
      if (!p) throw invalid('That track is gone.');
      if (find('blocks', (b) => b.blocker === p.user_id && b.blocked === u)) throw new Refused('You cannot comment on this track.');
      return { id: ++data.counter, post_id: p.id, user_id: u, body: text(row.body, 1, 500, 'A comment'), created_at: now() };
    },
    follows(row, u) {
      needProfile(u);
      if (row.followee === u || !profile(row.followee)) throw invalid('You cannot follow that account.');
      if (find('follows', (f) => f.follower === u && f.followee === row.followee)) throw new Refused('Already following.', '23505');
      return { follower: u, followee: row.followee };
    },
    blocks(row, u) {
      needProfile(u);
      if (find('blocks', (b) => b.blocker === u && b.blocked === row.blocked)) throw new Refused('Already blocked.', '23505');
      return { blocker: u, blocked: row.blocked };
    },
    reports(row, u) {
      needProfile(u);
      if (find('reports', (r) => r.post_id === row.post_id && r.user_id === u)) throw new Refused('Already reported.', '23505');
      return { post_id: row.post_id, user_id: u, reason: text(row.reason, 0, 300, 'A reason'), created_at: now() };
    },
    direct_messages(row, u) {
      needProfile(u);
      if (row.recipient === u || !profile(row.recipient)) throw invalid('You cannot message that account.');
      if (find('blocks', (b) => b.blocker === row.recipient && b.blocked === u)) throw new Refused('You cannot message this person.');
      return { id: ++data.counter, sender: u, recipient: row.recipient, body: text(row.body, 1, 1000, 'A message'), created_at: now() };
    },
    opportunities(row, u) {
      needProfile(u);
      return { id: uuid(), user_id: u, title: text(row.title, 1, 80, 'A title'), body: text(row.body, 1, 1000, 'A description'), deadline: row.deadline || null, created_at: now() };
    },
    submissions(row, u) {
      if (post(row.post_id)?.user_id !== u) throw new Refused('You can only send your own track.');
      if (!find('opportunities', (o) => o.id === row.opportunity_id)) throw invalid('That opportunity is gone.');
      if (find('submissions', (s) => s.opportunity_id === row.opportunity_id && s.post_id === row.post_id)) throw new Refused('Already sent.', '23505');
      return { opportunity_id: row.opportunity_id, post_id: row.post_id, user_id: u, note: text(row.note, 0, 500, 'A note'), created_at: now() };
    },
    cloud_songs(row, u) {
      return { user_id: u, id: text(row.id, 1, 80, 'An id'), name: text(row.name, 0, 80, 'A name'), data: row.data, updated_at: now() };
    }
  };

  const DELETE = {
    songs: (r, u) => r.owner === u,
    song_members: (r, u) => (r.user_id === u && r.role !== 'owner') || (songOwner(r.song_id, u) && r.user_id !== u),
    likes: (r, u) => r.user_id === u,
    comments: (r, u) => r.user_id === u || post(r.post_id)?.user_id === u,
    follows: (r, u) => r.follower === u,
    blocks: (r, u) => r.blocker === u,
    posts: (r, u) => r.user_id === u,
    opportunities: (r, u) => r.user_id === u,
    submissions: (r, u) => r.user_id === u,
    cloud_songs: (r, u) => r.user_id === u
  };
  // Rows that go with a deleted one.
  const CASCADE = {
    songs: [['song_members', 'song_id'], ['song_invites', 'song_id'], ['song_ops', 'song_id'], ['song_messages', 'song_id']],
    posts: [['likes', 'post_id'], ['comments', 'post_id'], ['reports', 'post_id'], ['submissions', 'post_id']],
    opportunities: [['submissions', 'opportunity_id']]
  };

  // Rows of other tables asked for along with a row, such as `profiles(name)` or `likes(count)`.
  const RELATED = {
    profiles: (table, r) => profile(table === 'direct_messages' ? r.sender : r.user_id),
    posts: (table, r) => post(r.post_id),
    likes: (table, r) => data.likes.filter((l) => l.post_id === r.id),
    comments: (table, r) => data.comments.filter((c) => c.post_id === r.id)
  };

  const split = (columns) => {
    const parts = [];
    let depth = 0;
    let part = '';
    for (const c of columns) {
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (c === ',' && !depth) { parts.push(part.trim()); part = ''; } else part += c;
    }
    parts.push(part.trim());
    return parts.filter(Boolean);
  };
  const shape = (table, row, columns = '*') => {
    const out = {};
    for (const part of split(columns)) {
      const related = part.match(/^(\w+)(?:!\w+)?\((.*)\)$/);
      if (part === '*') Object.assign(out, row);
      else if (related) {
        const [, name, inner] = related;
        const found = RELATED[name]?.(table, row);
        if (inner === 'count') out[name] = [{ count: found?.length || 0 }];
        else out[name] = found ? shape(name, found, inner) : null;
      } else out[part] = row[part];
    }
    return structuredClone(out);
  };

  const matches = (filters) => (row) => filters.every(([op, column, value]) => (op === 'eq' ? row[column] === value : op === 'gt' ? row[column] > value : value.includes(row[column])));

  const insert = (table, row, user) => {
    if (!INSERT[table]) throw new Refused('That cannot be added.');
    const made = INSERT[table](row, user);
    data[table].push(made);
    changed();
    onInsert(table, made);
    return made;
  };

  const database = {
    flush,
    // Who may see a row that was just added.
    canRead: (table, row, user) => READ[table](row, user),
    isMember: (song, user) => !!member(song, user),
    isSongOwner: songOwner,

    signIn() {
      const user = { id: uuid(), token: secret() };
      data.users.push(user);
      changed();
      return user;
    },
    userOf: (token) => (token ? find('users', (u) => u.token === token)?.id : undefined),

    query(user, { table, op = 'select', columns = '*', filters = [], order, limit = 1000, row, rows, count, head }) {
      if (!READ[table]) throw invalid('No such table.');
      const visible = () => data[table].filter((r) => READ[table](r, user) && matches(filters)(r));
      if (op === 'select') {
        let found = visible();
        if (order) {
          const [column, ascending] = order;
          found.sort((a, b) => (a[column] > b[column] ? 1 : a[column] < b[column] ? -1 : 0) * (ascending ? 1 : -1));
        }
        const total = count ? found.length : null;
        if (head) return { rows: null, count: total };
        return { rows: found.slice(0, Math.min(limit, 1000)).map((r) => shape(table, r, columns)), count: total };
      }
      if (op === 'insert') return { rows: [insert(table, row, user)].map((r) => shape(table, r, columns)) };
      if (op === 'upsert') {
        if (table !== 'cloud_songs') throw new Refused('That cannot be changed.');
        const made = INSERT.cloud_songs(row, user);
        data.cloud_songs = data.cloud_songs.filter((s) => !(s.user_id === user && s.id === made.id));
        data.cloud_songs.push(made);
        changed();
        return { rows: [] };
      }
      if (op === 'update') {
        if (table !== 'profiles') throw new Refused('That cannot be changed.');
        for (const r of visible().filter((p) => p.id === user)) {
          if ('name' in rows) r.name = text(rows.name, 1, 40, 'A name');
          if ('bio' in rows) r.bio = text(rows.bio, 0, 300, 'About you');
        }
        changed();
        return { rows: [] };
      }
      if (op === 'delete') {
        const allowed = DELETE[table];
        if (!allowed || !filters.length) throw new Refused('That cannot be removed.');
        const gone = new Set(visible().filter((r) => allowed(r, user)));
        data[table] = data[table].filter((r) => !gone.has(r));
        for (const [child, column] of CASCADE[table] || []) {
          const ids = new Set([...gone].map((r) => r.id));
          data[child] = data[child].filter((r) => !ids.has(r[column]));
        }
        if (gone.size) changed();
        return { rows: [] };
      }
      throw invalid('Unknown request.');
    },

    rpc(user, name, args) {
      if (name === 'create_song') {
        const song = { id: uuid(), owner: user, head: 0, snapshot: args.p_snapshot, snapshot_seq: 0, created_at: now() };
        data.songs.push(song);
        data.song_members.push({ song_id: song.id, user_id: user, role: 'owner', name: text(args.p_name, 1, 40, 'A name'), joined_at: now() });
        const invite = { song_id: song.id, code: secret() };
        data.song_invites.push(invite);
        changed();
        return [structuredClone(invite)];
      }
      if (name === 'join_song') {
        const invite = find('song_invites', (i) => i.code === args.p_code);
        if (!invite) throw invalid('That invite link no longer works');
        const who = text(args.p_name, 1, 40, 'A name');
        const existing = member(invite.song_id, user);
        if (existing) existing.name = who;
        else data.song_members.push({ song_id: invite.song_id, user_id: user, role: 'editor', name: who, joined_at: now() });
        changed();
        return invite.song_id;
      }
      if (name === 'push_ops') {
        if (!member(args.p_song, user)) throw new Refused('You are not a member of this song');
        if (!Array.isArray(args.p_ops) || JSON.stringify(args.p_ops).length > 800000) throw invalid('That change is too large to share');
        const before = find('song_ops', (o) => o.song_id === args.p_song && o.batch_id === args.p_batch);
        if (before) return before.seq;
        const song = find('songs', (s) => s.id === args.p_song);
        const row = { song_id: song.id, seq: ++song.head, batch_id: args.p_batch, user_id: user, ops: args.p_ops, created_at: now() };
        data.song_ops.push(row);
        changed();
        onInsert('song_ops', row);
        return row.seq;
      }
      if (name === 'save_snapshot') {
        if (!member(args.p_song, user)) throw new Refused('You are not a member of this song');
        const song = find('songs', (s) => s.id === args.p_song);
        if (args.p_seq > song.snapshot_seq && args.p_seq <= song.head) {
          song.snapshot = args.p_snapshot;
          song.snapshot_seq = args.p_seq;
          changed();
        }
        return null;
      }
      if (name === 'new_invite') {
        if (!songOwner(args.p_song, user)) throw new Refused('Only the owner can do that');
        const invite = find('song_invites', (i) => i.song_id === args.p_song);
        invite.code = secret();
        changed();
        return invite.code;
      }
      if (name === 'add_play') {
        const p = post(args.p_post);
        if (p) { p.plays++; changed(); }
        return null;
      }
      throw invalid('Unknown request.');
    }
  };
  return database;
}
