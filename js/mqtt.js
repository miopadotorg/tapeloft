// A small MQTT 3.1.1 client over a WebSocket: enough to leave and receive short messages at a public
// meeting point. Delivery is not guaranteed, so whoever uses it says things again now and then.
const encode = (s) => new TextEncoder().encode(s);
const text = (s) => { const b = encode(s); return [b.length >> 8, b.length & 255, ...b]; };
function packet(type, body) {
  const size = [];
  let n = body.length;
  do { size.push((n % 128) | (n > 127 ? 128 : 0)); n = Math.floor(n / 128); } while (n);
  const out = new Uint8Array(1 + size.length + body.length);
  out[0] = type;
  out.set(size, 1);
  out.set(body, 1 + size.length);
  return out;
}
const LARGEST = 200000;

// Stays connected to `url` until closed. onMessage gets (topic, bytes); onState gets true and false.
export function meetingPoint(url, topics, { onMessage, onState = () => {} }) {
  let socket = null;
  let ready = false;
  let closed = false;
  let retry = null;
  let wait = 2000;
  let ping = null;
  let quiet = 0;

  const state = (now) => { if (ready !== now) { ready = now; onState(now); } };
  const write = (bytes) => { if (socket?.readyState === 1) socket.send(bytes); };

  function open() {
    clearTimeout(retry);
    const ws = socket = new WebSocket(url, 'mqtt');
    ws.binaryType = 'arraybuffer';
    let held = new Uint8Array(0);
    const failed = setTimeout(() => ws.close(), 12000);
    ws.onopen = () => {
      const id = `tl${[...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
      write(packet(0x10, Uint8Array.from([...text('MQTT'), 4, 2, 0, 60, ...text(id)])));
    };
    ws.onmessage = ({ data }) => {
      quiet = 0;
      const more = new Uint8Array(data);
      const all = new Uint8Array(held.length + more.length);
      all.set(held);
      all.set(more, held.length);
      held = all;
      for (;;) {
        // The length of a packet is one to four bytes, seven bits each.
        let size = 0;
        let at = 1;
        for (let shift = 0; ; shift += 7) {
          if (at >= held.length) return;
          const b = held[at++];
          size += (b & 127) * 2 ** shift;
          if (b < 128) break;
          if (shift === 21) return ws.close();
        }
        if (size > LARGEST) return ws.close();
        if (held.length < at + size) return;
        receive(held[0], held.slice(at, at + size));
        held = held.slice(at + size);
      }
    };
    const receive = (type, body) => {
      const kind = type >> 4;
      if (kind === 2) { // welcome, or not
        if (body[1]) return ws.close();
        write(packet(0x82, Uint8Array.from([0, 1, ...topics.flatMap((t) => [...text(t), 0])])));
      } else if (kind === 9) { // subscribed
        clearTimeout(failed);
        wait = 2000;
        clearInterval(ping);
        ping = setInterval(() => { if (++quiet > 2) ws.close(); else write(packet(0xc0, [])); }, 25000);
        state(true);
      } else if (kind === 3) {
        const end = 2 + (body[0] << 8) + body[1];
        onMessage(new TextDecoder().decode(body.subarray(2, end)), body.slice(end + ((type >> 1) & 3 ? 2 : 0)));
      }
    };
    ws.onclose = () => {
      clearTimeout(failed);
      if (ws !== socket) return;
      clearInterval(ping);
      state(false);
      if (closed) return;
      retry = setTimeout(open, wait * (0.8 + Math.random() * 0.4));
      wait = Math.min(wait * 2, 60000);
    };
  }
  open();

  return {
    publish(topic, bytes) { if (ready) write(packet(0x30, Uint8Array.from([...text(topic), ...bytes]))); },
    close() { closed = true; clearTimeout(retry); clearInterval(ping); state(false); socket?.close(); }
  };
}
