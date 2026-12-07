#!/usr/bin/env node
// Downloads objects from the public R2 bucket, compresses them, and writes
// web-ready files to scripts/r2-compressed/ for re-upload to R2.
//
//   node scripts/compress-r2.mjs
//   node scripts/compress-r2.mjs --width 2400 --quality 85 --format jpeg

import { mkdir, writeFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const BASE = 'https://pub-3691e13341db4699b838a3352db4389c.r2.dev';
const OUT = 'scripts/r2-compressed';

// Object keys as they exist in the bucket, with the web-safe name to write out.
const OBJECTS = [
  ['_DSC1068.jpg', 'sunset-wine-table'],
  ['safari breakfast.jpg', 'safari-breakfast'],
  ['Kanha Jungle Camp (138).png', 'kanha-jungle-camp'],
  ['5. Luxury-Cottage-Exterior.jpg', 'luxury-cottage-exterior'],
  ['Firefly6.jpg.jpeg', 'firefly-6'],
  ['images.jpg', 'images'],
];

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};

const WIDTH = Number(arg('width', 1920));
const QUALITY = Number(arg('quality', 80));
const FORMAT = arg('format', 'webp');

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
const mb = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
const size = (n) => (n > 1024 * 1024 ? mb(n) : kb(n));

await mkdir(OUT, { recursive: true });

let totalBefore = 0;
let totalAfter = 0;

for (const [key, name] of OBJECTS) {
  const url = `${BASE}/${encodeURIComponent(key)}`;
  process.stdout.write(`${key} ... `);

  const res = await fetch(url);
  if (!res.ok) {
    console.log(`SKIP (HTTP ${res.status})`);
    continue;
  }

  const input = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(input).metadata();

  const pipeline = sharp(input).rotate().resize({
    width: WIDTH,
    withoutEnlargement: true,
  });

  const output =
    FORMAT === 'jpeg'
      ? await pipeline.jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer()
      : await pipeline.webp({ quality: QUALITY }).toBuffer();

  const ext = FORMAT === 'jpeg' ? 'jpg' : 'webp';
  const outName = `${name}.${ext}`;
  await writeFile(join(OUT, outName), output);

  totalBefore += input.length;
  totalAfter += output.length;

  const saved = (100 - (output.length / input.length) * 100).toFixed(0);
  console.log(
    `${meta.width}x${meta.height} ${size(input.length)} -> ${outName} ${size(output.length)} (-${saved}%)`
  );
}

console.log(
  `\nTotal: ${size(totalBefore)} -> ${size(totalAfter)} ` +
    `(-${(100 - (totalAfter / totalBefore) * 100).toFixed(0)}%)`
);
console.log(`Files written to ${OUT}/`);
console.log('Upload them to R2, then point the site at the new filenames.');
