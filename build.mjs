import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, 'dist');
const assets = ['index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const html = await readFile(join(root, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!script) throw new Error('JavaScript incorporato non trovato.');
new Function(script);
if (/<(?:script|link)[^>]+(?:src|href)=["']https?:\/\//i.test(html)) {
  throw new Error('La beta non deve caricare script o stili esterni.');
}
const manifest = JSON.parse(await readFile(join(root, 'manifest.webmanifest'), 'utf8'));
if (manifest.start_url !== './' || manifest.scope !== './') {
  throw new Error('I percorsi PWA devono restare relativi per GitHub Pages.');
}

await rm(output, { recursive: true, force: true });
for (const asset of assets) {
  const destination = join(output, asset);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(join(root, asset), destination);
}
const worker = await readFile(join(root, 'sw.js'), 'utf8');
const digest = createHash('sha256').update(worker);
for (const asset of assets) digest.update(await readFile(join(root, asset)));
const hash = digest.digest('hex').slice(0, 12);
await writeFile(join(output, 'sw.js'), worker.replaceAll('__BUILD_HASH__', hash));
console.log(`Beta pronta in dist/ (cache ${hash}). Percorsi relativi compatibili con GitHub Pages.`);
