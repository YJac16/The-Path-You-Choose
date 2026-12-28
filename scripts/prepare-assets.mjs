import fs from 'node:fs';
import path from 'node:path';

const map = [
  ['assets-b64/calm-ambient.mp3.b64', 'public/audio/calm-ambient.mp3'],
  ['assets-b64/adhan.mp3.b64', 'public/audio/adhan.mp3'],
];

for (const [src, dst] of map) {
  const srcPath = path.resolve(src);
  if (!fs.existsSync(srcPath)) continue;
  const b64 = fs.readFileSync(srcPath, 'utf8').trim();
  fs.mkdirSync(path.dirname(path.resolve(dst)), { recursive: true });
  fs.writeFileSync(path.resolve(dst), Buffer.from(b64, 'base64'));
}
console.log('Prepared optimized Path audio assets.');
