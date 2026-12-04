import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import http from 'node:http';

const [port, token, address = '127.0.0.2'] = [Number(process.argv[2]), process.argv[3], process.argv[4]];
assert.ok(port > 0 && /^[0-9a-f]{64}$/.test(token ?? ''), 'usage: audio.mjs PORT OWNER_TOKEN [ADDRESS]');
const host = `127.0.0.1:${port}`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Builds the 20-byte NSL1 ACK for a frame, wrapped in a masked WebSocket binary frame. */
function ack(generation, sequence) {
  const message = Buffer.alloc(20);
  message.write('NSL1', 0, 'ascii');
  message[4] = 1;
  message[5] = 2;
  message.writeUInt32BE(generation, 8);
  message.writeUInt32BE(sequence, 12);
  const mask = randomBytes(4);
  for (let index = 0; index < message.length; index++) message[index] ^= mask[index % 4];
  return Buffer.concat([Buffer.from([0x82, 0x80 | message.length]), mask, message]);
}

/**
 * Opens a WebSocket with the owner token and resolves with its NSL1 messages, or null when the engine refuses it.
 * Video frames are acknowledged so only the engine's own decision can close the connection.
 */
function connect(path) {
  return new Promise((resolve) => {
    const req = http.request({ path, host: address, port, headers: {
      Host: host, Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Version': '13',
      'Sec-WebSocket-Key': randomBytes(16).toString('base64'), 'Sec-WebSocket-Protocol': `nsl1, bearer.${token}`,
    } });
    req.on('upgrade', (response, socket, head) => {
      if (response.statusCode !== 101 || response.headers['sec-websocket-protocol'] !== 'nsl1') { socket.destroy(); resolve(null); return; }
      const received = [];
      let notify = () => {};
      const connection = {
        received,
        next: (ms) => new Promise((done) => {
          const timer = setTimeout(() => { notify = () => {}; done(null); }, ms);
          notify = () => {
            if (!received.length) return;
            clearTimeout(timer);
            notify = () => {};
            done(received.shift());
          };
          notify();
        }),
        close: () => socket.destroy(),
      };
      let buffer = Buffer.alloc(0);
      const read = (chunk) => {
        buffer = Buffer.concat([buffer, chunk]);
        while (buffer.length >= 2) {
          let length = buffer[1] & 127, offset = 2;
          if (length === 126) { if (buffer.length < 4) return; length = buffer.readUInt16BE(2); offset = 4; }
          else if (length === 127) { if (buffer.length < 10) return; length = Number(buffer.readBigUInt64BE(2)); offset = 10; }
          if (buffer.length < offset + length) return;
          const opcode = buffer[0] & 15, payload = buffer.subarray(offset, offset + length);
          if (opcode === 8) { socket.destroy(); return; }
          if (opcode === 2 && payload.length >= 20 && payload.toString('ascii', 0, 4) === 'NSL1') {
            if (payload[5] === 1) socket.write(ack(payload.readUInt32BE(8), payload.readUInt32BE(12)));
            received.push(payload);
            notify();
          }
          buffer = buffer.subarray(offset + length);
        }
      };
      socket.on('data', read);
      socket.on('error', () => {});
      read(head);
      resolve(connection);
    });
    req.on('response', (response) => { response.resume(); resolve(null); });
    req.on('error', () => resolve(null));
    req.end();
  });
}

/** Returns the NSL1 header fields of one received message. */
function header(message) {
  return {
    magic: message.toString('ascii', 0, 4),
    version: message[4],
    type: message[5],
    flags: message.readUInt16BE(6),
    generation: message.readUInt32BE(8),
    sequence: message.readUInt32BE(12),
    length: message.readUInt32BE(16),
  };
}

/** Opens an audio stream, asserts its first message is the initial type 10 state, closes it, and lets the engine free the slot. */
async function expectAudioState() {
  const connection = await connect('/stream?view=1&audio=pcm&video=0');
  assert.ok(connection, 'the audio stream did not open');
  const message = await connection.next(2000);
  assert.ok(message, 'no message arrived on an audio stream');
  const fields = header(message);
  assert.equal(fields.magic, 'NSL1');
  assert.equal(fields.version, 1);
  assert.equal(fields.type, 10);
  assert.equal(fields.flags, 0);
  assert.notEqual(fields.generation, 0);
  assert.equal(fields.sequence, 0);
  assert.equal(fields.length, 3);
  connection.close();
  await sleep(400);
}

await expectAudioState();
await expectAudioState();

const legacy = await connect('/stream?view=1');
assert.ok(legacy, 'the legacy stream did not open');
await sleep(1000);
assert.ok(!legacy.received.some((message) => [8, 9, 10, 11].includes(message[5])), 'the legacy stream received an audio message');
legacy.close();
console.log('Audio: every audio stream starts with type 10, legacy streams receive none');
process.exit(0);
