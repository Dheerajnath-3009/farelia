// Lists every app file in sw.js and gives the set a version, so phones notice an update.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url), files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'fonts', 'icons'].flatMap(d => readdirSync(new URL(d, root)).sort().filter(f => !f.endsWith('.txt')).map(f => `${d}/${f}`))];
const hash = createHash('sha256');
files.forEach(f => hash.update(f).update(readFileSync(new URL(f, root))));
const at = new URL('sw.js', root), v = hash.digest('hex').slice(0, 10);
writeFileSync(at, readFileSync(at, 'utf8').replace(/const VERSION = .*/, `const VERSION = '${v}';`).replace(/const FILES = .*/, `const FILES = ${JSON.stringify(['./', ...files])};`));
console.log(v, files.length + ' files');
