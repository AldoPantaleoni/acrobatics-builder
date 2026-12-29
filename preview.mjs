import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), 'dist');
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/sw.js', ['sw.js', 'text/javascript; charset=utf-8']],
  ['/manifest.webmanifest', ['manifest.webmanifest', 'application/manifest+json']],
  ...[180, 192, 512].map(size => [`/icons/icon-${size}.png`, [`icons/icon-${size}.png`, 'image/png']])
]);

createServer(async (request, response) => {
  const [path, type] = files.get(new URL(request.url, 'http://localhost').pathname) || [];
  if (!path) { response.writeHead(404); response.end('Not found'); return; }
  try {
    const body = await readFile(join(root, path));
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    response.end(body);
  } catch {
    response.writeHead(500); response.end('Esegui prima npm run build');
  }
}).listen(4173, '127.0.0.1', () => console.log('Apri http://localhost:4173/'));
