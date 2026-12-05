import assert from 'node:assert/strict';
import { createWebSocketClient } from './ws.mjs';

const [port, token, address = '127.0.0.2'] = [Number(process.argv[2]), process.argv[3], process.argv[4]];
assert.ok(port > 0 && /^[0-9a-f]{64}$/.test(token ?? ''), 'usage: audio.mjs PORT OWNER_TOKEN [ADDRESS]');
const connect = createWebSocketClient(address, port);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
  const connection = await connect('/stream?view=1&audio=pcm&video=0', token);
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

const legacy = await connect('/stream?view=1', token);
assert.ok(legacy, 'the legacy stream did not open');
await sleep(1000);
assert.ok(!legacy.received.some((message) => [8, 9, 10, 11].includes(message[5])), 'the legacy stream received an audio message');
legacy.close();
console.log('Audio: every audio stream starts with type 10, legacy streams receive none');
process.exit(0);
