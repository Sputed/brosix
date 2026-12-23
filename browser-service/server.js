import { createHash, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
import { WebSocketServer, WebSocket } from 'ws';

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3000);
const token = process.env.BROWSER_TOKEN || '';
const allowedOrigins = new Set(
  (process.env.BROWSER_ALLOWED_ORIGINS ||
    'https://sputed.github.io,http://localhost:8000,http://127.0.0.1:8000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);
const maxSessions = 2;
const viewport = { width: 1280, height: 800 };

if (token.length < 32) {
  throw new Error('Set BROWSER_TOKEN to a random secret with at least 32 characters.');
}
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid TCP port.');
}

function validToken(candidate) {
  if (typeof candidate !== 'string' || candidate.length > 512) return false;
  const expectedHash = createHash('sha256').update(token).digest();
  const candidateHash = createHash('sha256').update(candidate).digest();
  return timingSafeEqual(expectedHash, candidateHash);
}

function sendJson(socket, message) {
  if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
}

function validWebAddress(value) {
  if (typeof value !== 'string' || value.length > 2048) return null;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const server = createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    response.writeHead(200, {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    });
    response.end(JSON.stringify({ status: 'ok' }));
    return;
  }
  response.writeHead(404, { 'cache-control': 'no-store' });
  response.end('Not found');
});

const webSockets = new WebSocketServer({
  noServer: true,
  maxPayload: 16 * 1024,
  perMessageDeflate: false
});
let activeSessions = 0;
let pendingSessions = 0;

server.on('upgrade', (request, socket, head) => {
  const requestUrl = new URL(request.url || '/', 'http://localhost');
  const origin = request.headers.origin;
  if (requestUrl.pathname !== '/session' || !origin || !allowedOrigins.has(origin)) {
    socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
    socket.destroy();
    return;
  }
  if (activeSessions + pendingSessions >= maxSessions) {
    socket.write('HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n');
    socket.destroy();
    return;
  }

  pendingSessions += 1;
  webSockets.handleUpgrade(request, socket, head, (webSocket) => {
    webSockets.emit('connection', webSocket, request);
  });
});

webSockets.on('connection', (socket) => {
  let authenticated = false;
  let cleanedUp = false;
  let browser;
  let page;
  const authTimeout = setTimeout(() => socket.close(1008, 'Authentication required'), 5000);

  const cleanup = async () => {
    if (cleanedUp) return;
    cleanedUp = true;
    clearTimeout(authTimeout);
    if (authenticated) {
      authenticated = false;
      activeSessions -= 1;
    } else {
      pendingSessions -= 1;
    }
    await browser?.close().catch(() => {});
  };

  socket.once('message', async (rawMessage) => {
    let message;
    try {
      message = JSON.parse(rawMessage.toString());
    } catch {
      socket.close(1008, 'Invalid authentication message');
      return;
    }
    if (message?.type !== 'auth' || !validToken(message.token)) {
      socket.close(1008, 'Invalid token');
      return;
    }

    clearTimeout(authTimeout);
    authenticated = true;
    pendingSessions -= 1;
    activeSessions += 1;

    try {
      browser = await chromium.launch({ headless: true });
      if (socket.readyState !== WebSocket.OPEN) {
        await browser.close();
        return;
      }
      const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
      page = await context.newPage();
      sendJson(socket, { type: 'authenticated', url: page.url() });

      page.on('framenavigated', (frame) => {
        if (frame === page.mainFrame()) sendJson(socket, { type: 'url', url: page.url() });
      });

      socket.on('message', async (rawCommand) => {
        let command;
        try {
          command = JSON.parse(rawCommand.toString());
        } catch {
          sendJson(socket, { type: 'error', message: 'Invalid browser command.' });
          return;
        }
        if (!command || typeof command !== 'object' || Array.isArray(command)) return;

        try {
          switch (command.type) {
            case 'navigate': {
              const url = validWebAddress(command.url);
              if (!url) {
                sendJson(socket, { type: 'error', message: 'Only valid http and https addresses are supported.' });
                return;
              }
              await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
              break;
            }
            case 'back':
              await page.goBack({ waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => {});
              break;
            case 'forward':
              await page.goForward({ waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => {});
              break;
            case 'reload':
              await page.reload({ waitUntil: 'domcontentloaded', timeout: 20000 });
              break;
            case 'pointer': {
              if (!['down', 'up', 'move'].includes(command.action)) return;
              const x = Number(command.x);
              const y = Number(command.y);
              if (!Number.isFinite(x) || !Number.isFinite(y)) return;
              const point = {
                x: Math.max(0, Math.min(viewport.width, x)),
                y: Math.max(0, Math.min(viewport.height, y))
              };
              if (command.action === 'move') {
                await page.mouse.move(point.x, point.y);
              } else {
                const button = { 0: 'left', 1: 'middle', 2: 'right' }[command.button];
                if (!button) return;
                await page.mouse.move(point.x, point.y);
                await page.mouse[command.action]({ button });
              }
              break;
            }
            case 'wheel': {
              const deltaX = Number(command.deltaX);
              const deltaY = Number(command.deltaY);
              if (!Number.isFinite(deltaX) || !Number.isFinite(deltaY)) return;
              await page.mouse.wheel(
                Math.max(-1200, Math.min(1200, deltaX)),
                Math.max(-1200, Math.min(1200, deltaY))
              );
              break;
            }
            case 'key': {
              const aliases = { ' ': 'Space', Esc: 'Escape' };
              const key = aliases[command.key] || command.key;
              if (typeof key !== 'string' || key.length > 32 || !['down', 'up'].includes(command.action)) return;
              await page.keyboard[command.action](key);
              break;
            }
            case 'text':
              if (typeof command.text === 'string') {
                await page.keyboard.insertText(command.text.slice(0, 4096));
              }
              break;
            default:
              sendJson(socket, { type: 'error', message: 'Unsupported browser command.' });
          }
        } catch (error) {
          sendJson(socket, { type: 'error', message: `Browser action failed: ${error.message}` });
        }
      });

      while (socket.readyState === WebSocket.OPEN && !page.isClosed()) {
        try {
          const image = await page.screenshot({
            type: 'jpeg',
            quality: 60,
            animations: 'disabled',
            timeout: 5000
          });
          if (socket.bufferedAmount < 1024 * 1024) socket.send(image, { binary: true });
        } catch (error) {
          if (socket.readyState === WebSocket.OPEN) {
            sendJson(socket, { type: 'error', message: `Screen capture failed: ${error.message}` });
          }
        }
        await sleep(500);
      }
    } catch (error) {
      sendJson(socket, { type: 'error', message: `Could not start the browser: ${error.message}` });
      socket.close(1011, 'Browser startup failed');
    }
  });

  socket.once('close', cleanup);
  socket.once('error', cleanup);
});

server.listen(port, host, () => {
  console.log(`Brosix browser service listening on ${host}:${port}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close();
    webSockets.clients.forEach((socket) => socket.close(1001, 'Service shutting down'));
  });
}
