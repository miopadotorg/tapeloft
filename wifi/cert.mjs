// A self-signed certificate, so that other devices on the Wi-Fi get an https address: browsers only
// give a page the microphone and camera over https. Written by hand to need nothing but Node.
import crypto from 'node:crypto';

const length = (n) => {
  if (n < 128) return [n];
  const bytes = [];
  for (; n; n >>= 8) bytes.unshift(n & 255);
  return [128 | bytes.length, ...bytes];
};
const der = (tag, ...parts) => {
  const body = Buffer.concat(parts.map((p) => Buffer.from(p)));
  return Buffer.concat([Buffer.from([tag, ...length(body.length)]), body]);
};
const sequence = (...parts) => der(0x30, ...parts);
const oid = (text) => {
  const [a, b, ...rest] = text.split('.').map(Number);
  const bytes = [a * 40 + b];
  for (let n of rest) {
    const group = [n & 127];
    for (n >>= 7; n; n >>= 7) group.unshift(128 | (n & 127));
    bytes.push(...group);
  }
  return der(0x06, bytes);
};
const time = (date) => der(0x17, Buffer.from(`${date.toISOString().replace(/[-:T]/g, '').slice(2, 14)}Z`));
const extension = (id, value, critical) => sequence(oid(id), ...(critical ? [der(0x01, [255])] : []), der(0x04, value));
const pem = (label, bytes) => `-----BEGIN ${label}-----\n${bytes.toString('base64').match(/.{1,64}/g).join('\n')}\n-----END ${label}-----\n`;

// `addresses` are the IPv4 addresses the server answers on.
export function makeCertificate(addresses) {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const signing = sequence(oid('1.2.840.10045.4.3.2')); // ECDSA with SHA-256
  const name = sequence(der(0x31, sequence(oid('2.5.4.3'), der(0x0c, Buffer.from('Tapeloft on this Wi-Fi')))));
  const day = 86400000;
  const names = [der(0x82, Buffer.from('localhost')), ...['127.0.0.1', ...addresses].map((a) => der(0x87, a.split('.').map(Number)))];
  const serial = crypto.randomBytes(8);
  serial[0] = (serial[0] & 127) | 1;
  const body = sequence(
    der(0xa0, der(0x02, [2])), der(0x02, serial), signing, name,
    // Apple devices refuse certificates that last much longer than two years.
    sequence(time(new Date(Date.now() - day)), time(new Date(Date.now() + 800 * day))),
    name, publicKey.export({ type: 'spki', format: 'der' }),
    der(0xa3, sequence(
      extension('2.5.29.19', sequence(), true),
      extension('2.5.29.15', der(0x03, [7, 128]), true),
      extension('2.5.29.37', sequence(oid('1.3.6.1.5.5.7.3.1'))),
      extension('2.5.29.17', sequence(...names))
    ))
  );
  const signature = crypto.sign('sha256', body, privateKey);
  return {
    cert: pem('CERTIFICATE', sequence(body, signing, der(0x03, [0], signature))),
    key: privateKey.export({ type: 'pkcs8', format: 'pem' })
  };
}
