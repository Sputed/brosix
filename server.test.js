const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { createServer } = require('./server');

test('chat API validates and persists messages, then broadcasts them to connected clients', async (t) => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'brosix-chat-'));
  const { server, start } = createServer({ dataFile: path.join(directory, 'messages.json') });
  await start();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await fs.rm(directory, { recursive: true, force: true });
  });

  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const eventResponse = await fetch(`${baseUrl}/api/events`);
  const reader = eventResponse.body.getReader();
  const decoder = new TextDecoder();
  let streamData = '';

  async function readUntil(match) {
    while (!streamData.includes(match)) {
      const { value, done } = await reader.read();
      assert.equal(done, false, 'event stream closed unexpectedly');
      streamData += decoder.decode(value, { stream: true });
    }
  }

  await readUntil('event: snapshot');
  const invalidResponse = await fetch(`${baseUrl}/api/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Viewer', message: '  ' })
  });
  assert.equal(invalidResponse.status, 400);

  const sentResponse = await fetch(`${baseUrl}/api/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Viewer', message: 'Hello everyone' })
  });
  assert.equal(sentResponse.status, 201);
  const sent = await sentResponse.json();
  assert.equal(sent.message.message, 'Hello everyone');

  await readUntil('"message":"Hello everyone"');
  const historyResponse = await fetch(`${baseUrl}/api/messages`);
  const history = await historyResponse.json();
  assert.equal(history.messages.length, 1);
  assert.equal(history.messages[0].name, 'Viewer');
  reader.cancel();
});
