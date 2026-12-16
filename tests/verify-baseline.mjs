import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const manifest = JSON.parse(await readFile('baseline/MANIFEST.json', 'utf8'));
for (const [file, hash] of Object.entries(manifest)) {
 const actual = createHash('sha256').update(await readFile('baseline/' + file)).digest('hex');
 if (actual !== hash) throw new Error('Baseline changed: ' + file);
}
console.log('PASS: ' + Object.keys(manifest).length + ' baseline files match their SHA-256 hashes.');
