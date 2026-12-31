// Talks to the Tapeloft computer on this Wi-Fi (wifi/server.mjs). It offers the parts of the Supabase
// client that collaboration and the community use, so those work the same either way.
const STORE = 'tapeloft.wifi';
const UNREACHABLE = 'Cannot reach the Tapeloft computer. Check that it is running and that you are on the same Wi-Fi.';

// The client over any way of reaching what is shared. `way` has:
//   call(path, input), put(bucket, path, blob), get(bucket, path) -> { data, error }, url(bucket, path)
//   live({ channel, key }, onMessage, onLost) -> close, load() and save(session) for who this browser is
export function sharedClient(way) {
  let session = way.load();
  const api = (path, input = {}) => way.call(path, input, session?.token);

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
      way.save(session);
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

  const storage = {
    from: (bucket) => ({
      upload: (path, blob) => way.put(bucket, path, blob, session?.token),
      download: (path) => way.get(bucket, path, session?.token),
      list: (prefix, { limit } = {}) => api('list', { bucket, prefix, limit }),
      remove: (paths) => api('remove', { bucket, paths }),
      getPublicUrl: (path) => ({ data: { publicUrl: way.url(bucket, path) } })
    })
  };

  // A live channel: new rows and who is online, over one event stream.
  function channel(name, options = {}) {
    const key = options.config?.presence?.key || Math.random().toString(36).slice(2);
    const listeners = [];
    let stop = null;
    let state = {};
    const self = {
      on(type, filter, callback) { listeners.push({ type, filter, callback }); return self; },
      subscribe(callback = () => {}) {
        stop = way.live({ channel: name, key }, session.token, (message) => {
          if (message.event === 'ready') return callback('SUBSCRIBED');
          if (message.event === 'presence') state = message.state;
          for (const l of listeners) {
            if (message.event === l.type && l.type !== 'postgres_changes') l.callback(message);
            if (message.event !== 'insert' || l.type !== 'postgres_changes' || l.filter.table !== message.table) continue;
            const [column, value] = l.filter.filter?.split('=eq.') || [];
            if (!column || message.row[column] === value) l.callback({ new: message.row });
          }
        }, () => callback('CHANNEL_ERROR'));
        return self;
      },
      track: (meta) => api('track', { channel: name, key, meta }),
      presenceState: () => state,
      close() { stop?.(); stop = null; }
    };
    return self;
  }

  return { call: api, auth, from, storage, channel, removeChannel: (c) => c.close(), realtime: { setAuth: async () => {} }, rpc: (name, args) => api(`rpc/${name}`, args) };
}

export function wifiClient({ persist = true } = {}) {
  const headers = (token) => (token ? { authorization: `Bearer ${token}` } : {});
  async function request(url, init) {
    try {
      const res = await fetch(url, init);
      const out = await res.json();
      return { data: out.data ?? null, error: out.error || null, count: out.count ?? null };
    } catch {
      return { data: null, error: { message: UNREACHABLE }, count: null };
    }
  }
  const fileUrl = (bucket, path) => `/files/${bucket}/${path}`;
  return sharedClient({
    call: (path, input, token) => request(`/api/${path}`, { method: 'POST', headers: { 'content-type': 'application/json', ...headers(token) }, body: JSON.stringify(input) }),
    put: (bucket, path, blob, token) => request(fileUrl(bucket, path), { method: 'POST', headers: headers(token), body: blob }),
    async get(bucket, path, token) {
      try {
        const res = await fetch(fileUrl(bucket, path), { headers: headers(token) });
        return res.ok ? { data: await res.blob(), error: null } : { data: null, error: { message: 'Not found', statusCode: String(res.status) } };
      } catch {
        return { data: null, error: { message: UNREACHABLE } };
      }
    },
    url: (bucket, path) => new URL(fileUrl(bucket, path), location.origin).href,
    live({ channel, key }, token, onMessage, onLost) {
      const source = new EventSource(`/api/live?${new URLSearchParams({ token, channel, key })}`);
      source.onmessage = ({ data }) => onMessage(JSON.parse(data));
      source.onerror = onLost; // It reconnects by itself.
      return () => source.close();
    },
    load() { if (persist) try { return JSON.parse(localStorage.getItem(STORE)); } catch { /* storage blocked */ } return null; },
    save(session) { if (persist) try { localStorage.setItem(STORE, JSON.stringify(session)); } catch { /* storage blocked */ } }
  });
}
