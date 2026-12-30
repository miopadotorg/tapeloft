// Talks to the Tapeloft computer on this Wi-Fi (wifi/server.mjs). It offers the parts of the Supabase
// client that collaboration and the community use, so those work the same either way.
const STORE = 'tapeloft.wifi';
const UNREACHABLE = 'Cannot reach the Tapeloft computer. Check that it is running and that you are on the same Wi-Fi.';

export function wifiClient({ persist = true } = {}) {
  let session = null;
  if (persist) try { session = JSON.parse(localStorage.getItem(STORE)); } catch { /* storage blocked */ }
  const channels = new Set();

  const headers = () => (session ? { authorization: `Bearer ${session.token}` } : {});
  async function request(url, init) {
    try {
      const res = await fetch(url, init);
      const out = await res.json();
      return { data: out.data ?? null, error: out.error || null, count: out.count ?? null };
    } catch {
      return { data: null, error: { message: UNREACHABLE }, count: null };
    }
  }
  const api = (path, input = {}) => request(`/api/${path}`, { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify(input) });

  const user = () => ({ id: session.id });
  const noEmail = async () => ({ error: { message: 'Email accounts are not used on Wi-Fi.' } });
  const auth = {
    async getSession() {
      if (!session) return { data: { session: null } };
      const { error } = await api('me');
      if (!error) return { data: { session: { user: user() } } };
      if (error.code !== '42501') throw new Error(error.message);
      session = null; // The computer no longer knows this browser: it starts afresh.
      return { data: { session: null } };
    },
    async signInAnonymously() {
      const { data, error } = await api('signin');
      if (error) return { error };
      session = data;
      if (persist) try { localStorage.setItem(STORE, JSON.stringify(session)); } catch { /* storage blocked */ }
      return { data: { user: user() }, error: null };
    },
    updateUser: noEmail, signInWithOtp: noEmail, verifyOtp: noEmail
  };

  // db.from('table').select().eq().order()…, run when awaited.
  function from(table) {
    const q = { table, op: 'select', filters: [] };
    let single = '';
    const run = async () => {
      const result = await api('query', q);
      if (result.error || !single) return result;
      const rows = result.data || [];
      if (rows.length > 1 || (single === 'single' && !rows.length)) return { data: null, error: { message: 'That is no longer there.' } };
      return { data: rows[0] ?? null, error: null };
    };
    const builder = {
      select(columns = '*', options = {}) { Object.assign(q, { columns, ...options }); return builder; },
      eq(column, value) { q.filters.push(['eq', column, value]); return builder; },
      gt(column, value) { q.filters.push(['gt', column, value]); return builder; },
      in(column, values) { q.filters.push(['in', column, values]); return builder; },
      order(column, { ascending = true } = {}) { q.order = [column, ascending]; return builder; },
      limit(n) { q.limit = n; return builder; },
      insert(row) { Object.assign(q, { op: 'insert', row }); return builder; },
      upsert(row) { Object.assign(q, { op: 'upsert', row }); return builder; },
      update(rows) { Object.assign(q, { op: 'update', rows }); return builder; },
      delete() { q.op = 'delete'; return builder; },
      single() { single = 'single'; return builder; },
      maybeSingle() { single = 'maybe'; return builder; },
      then: (resolve, reject) => run().then(resolve, reject)
    };
    return builder;
  }

  const fileUrl = (bucket, path) => `/files/${bucket}/${path}`;
  const storage = {
    from: (bucket) => ({
      upload: (path, blob) => request(fileUrl(bucket, path), { method: 'POST', headers: headers(), body: blob }),
      async download(path) {
        try {
          const res = await fetch(fileUrl(bucket, path), { headers: headers() });
          return res.ok ? { data: await res.blob(), error: null } : { data: null, error: { message: 'Not found', statusCode: String(res.status) } };
        } catch {
          return { data: null, error: { message: UNREACHABLE } };
        }
      },
      list: (prefix, { limit } = {}) => api('list', { bucket, prefix, limit }),
      remove: (paths) => api('remove', { bucket, paths }),
      getPublicUrl: (path) => ({ data: { publicUrl: new URL(fileUrl(bucket, path), location.origin).href } })
    })
  };

  // A live channel: new rows and who is online, over one event stream.
  function channel(name, options = {}) {
    const key = options.config?.presence?.key || Math.random().toString(36).slice(2);
    const listeners = [];
    let source = null;
    let state = {};
    const self = {
      on(type, filter, callback) { listeners.push({ type, filter, callback }); return self; },
      subscribe(callback = () => {}) {
        source = new EventSource(`/api/live?${new URLSearchParams({ token: session.token, channel: name, key })}`);
        source.onmessage = ({ data }) => {
          const message = JSON.parse(data);
          if (message.event === 'ready') return callback('SUBSCRIBED');
          if (message.event === 'presence') state = message.state;
          for (const l of listeners) {
            if (message.event === 'presence' && l.type === 'presence') l.callback();
            if (message.event !== 'insert' || l.type !== 'postgres_changes' || l.filter.table !== message.table) continue;
            const [column, value] = l.filter.filter?.split('=eq.') || [];
            if (!column || message.row[column] === value) l.callback({ new: message.row });
          }
        };
        source.onerror = () => callback('CHANNEL_ERROR'); // It reconnects by itself.
        channels.add(self);
        return self;
      },
      track: (meta) => api('track', { channel: name, key, meta }),
      presenceState: () => state,
      close() { source?.close(); channels.delete(self); }
    };
    return self;
  }

  return { auth, from, storage, channel, removeChannel: (c) => c.close(), realtime: { setAuth: async () => {} }, rpc: (name, args) => api(`rpc/${name}`, args) };
}
