import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import sharp from 'sharp';

/* global console */

const root = process.cwd();
const imagesRoot = path.join(root, 'public', 'images');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const f = path.join(dir, e.name);
    return e.isDirectory() ? walk(f) : [f];
  });
}

const files = walk(imagesRoot).filter((f) => /\.(jpe?g|png)$/i.test(f));
let converted = 0;
let failed = 0;
let saved = 0;

for (const file of files) {
  const out = file.replace(/\.(jpe?g|png)$/i, '.webp');
  try {
    const before = fs.statSync(file).size;
    await sharp(file).webp({ quality: 82 }).toFile(out);
    const after = fs.statSync(out).size;
    saved += before - after;
    fs.unlinkSync(file);
    converted++;
  } catch (err) {
    console.error(`FAILED ${path.relative(root, file)}: ${err.message}`);
    failed++;
  }
}

console.log(`converted=${converted}`);
console.log(`failed=${failed}`);
console.log(`savedBytes=${saved}`);
