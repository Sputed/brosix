const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const ROOT = __dirname;
const MAX_MESSAGES = 100;
const MAX_BODY_BYTES = 2048;
const MAX_NAME_LENGTH = 24;
const MAX_MESSAGE_LENGTH = 500;
const RATE_LIMIT_MS = 1000;
const STATIC_FILES = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
  ['/script.js', ['script.js', 'text/javascript; charset=utf-8']],
  ['/chat.js', ['chat.js', 'text/javascript; charset=utf-8']],
  ['/channels.json', ['channels.json', 'application/json; charset=utf-8']],
  ['/subdomains.json', ['subdomains.json', 'application/json; charset=utf-8']],
  ['/assets/brosix-logo.jpg', ['assets/brosix-logo.jpg', 'image/jpeg']]
]);

function sendJson(response, statusCode, value) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(value));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    let tooLarge = false;
    request.setEncoding('utf8');
    request.on('data', (chunk) => {
      if (tooLarge) return;
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY_BYTES) {
        tooLarge = true;
        body = '';
      }
    });
    request.on('end', () => {
      if (tooLarge) {
        reject(Object.assign(new Error('Request body is too large.'), { statusCode: 413 }));
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(Object.assign(new Error('Request body must be valid JSON.'), { statusCode: 400 }));
      }
    });
    request.on('error', reject);
  });
}

async function loadMessages(dataFile) {
  try {
    const content = await fs.promises.readFile(dataFile, 'utf8');
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed)) throw new Error('Chat history must contain a JSON array.');
    return parsed.slice(-MAX_MESSAGES);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

function createServer({ dataFile = path.join(ROOT, 'data', 'chat-messages.json') } = {}) {
  let messages = [];
  let persistenceQueue = Promise.resolve();
  const clients = new Set();
  const lastMessageAt = new Map();

  async function persistMessages() {
    const snapshot = JSON.stringify(messages);
    persistenceQueue = persistenceQueue.catch(() => {}).then(async () => {
      await fs.promises.mkdir(path.dirname(dataFile), { recursive: true });
      await fs.promises.writeFile(dataFile, snapshot, 'utf8');
    });
    await persistenceQueue;
  }

  const server = http.createServer(async (request, response) => {
    let pathname;
    try {
      pathname = new URL(request.url, 'http://localhost').pathname;
    } catch {
      sendJson(response, 400, { error: 'Invalid request URL.' });
      return;
    }

    if (pathname === '/api/messages' && request.method === 'GET') {
      sendJson(response, 200, { messages });
      return;
    }

    if (pathname === '/api/messages' && request.method === 'POST') {
      let payload;
      try {
        payload = await readJson(request);
      } catch (error) {
        if (!response.destroyed && !response.headersSent) {
          sendJson(response, error.statusCode || 400, { error: error.message });
        }
        return;
      }

      const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
      const message = typeof payload?.message === 'string' ? payload.message.trim() : '';
      if (!name || name.length > MAX_NAME_LENGTH) {
        sendJson(response, 400, { error: `Name must be 1-${MAX_NAME_LENGTH} characters.` });
        return;
      }
      if (!message || message.length > MAX_MESSAGE_LENGTH) {
        sendJson(response, 400, { error: `Message must be 1-${MAX_MESSAGE_LENGTH} characters.` });
        return;
      }

      const clientAddress = request.socket.remoteAddress || 'unknown';
      const now = Date.now();
      if (now - (lastMessageAt.get(clientAddress) || 0) < RATE_LIMIT_MS) {
        sendJson(response, 429, { error: 'Please wait a moment before sending another message.' });
        return;
      }

      lastMessageAt.set(clientAddress, now);
      const item = { id: randomUUID(), name, message, createdAt: new Date(now).toISOString() };
      messages = [...messages, item].slice(-MAX_MESSAGES);
      try {
        await persistMessages();
      } catch (error) {
        console.error('Unable to persist chat message:', error);
        sendJson(response, 500, { error: 'Unable to save message. Please try again.' });
        return;
      }

      const event = `event: message\ndata: ${JSON.stringify(item)}\n\n`;
      for (const client of clients) client.write(event);
      sendJson(response, 201, { message: item });
      return;
    }

    if (pathname === '/api/events' && request.method === 'GET') {
      response.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no'
      });
      response.write(`event: snapshot\ndata: ${JSON.stringify(messages)}\n\n`);
      clients.add(response);
      const heartbeat = setInterval(() => response.write(': keep-alive\n\n'), 25000);
      request.on('close', () => {
        clearInterval(heartbeat);
        clients.delete(response);
      });
      return;
    }

    const staticFile = STATIC_FILES.get(pathname);
    if (staticFile && (request.method === 'GET' || request.method === 'HEAD')) {
      try {
        const content = await fs.promises.readFile(path.join(ROOT, staticFile[0]));
        response.writeHead(200, {
          'Content-Type': staticFile[1],
          'Content-Length': content.length,
          'X-Content-Type-Options': 'nosniff'
        });
        response.end(request.method === 'HEAD' ? undefined : content);
      } catch (error) {
        console.error('Unable to serve static file:', error);
        sendJson(response, 500, { error: 'Unable to serve requested file.' });
      }
      return;
    }

    sendJson(response, 404, { error: 'Not found.' });
  });

  return {
    server,
    async start() {
      messages = await loadMessages(dataFile);
    }
  };
}

if (require.main === module) {
  const { server, start } = createServer();
  const port = Number(process.env.PORT || 3000);
  start().then(() => {
    server.listen(port, '0.0.0.0', () => {
      console.log(`brosix is listening on http://localhost:${port}`);
    });
  }).catch((error) => {
    console.error('Unable to start chat server:', error);
    process.exitCode = 1;
  });
}

module.exports = { createServer };
