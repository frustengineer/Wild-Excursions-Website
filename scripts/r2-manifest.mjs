#!/usr/bin/env node
// Reads the real pixel dimensions of objects in the public R2 bucket and rewrites the
// DIMENSIONS block in src/data/r2Images.ts.
//
// Astro refuses to optimize a remote image without an explicit width and height (it
// throws, to prevent layout shift), so every R2 photo the site uses needs its intrinsic
// size on record. This script is how that size gets there — never by hand.
//
//   node scripts/r2-manifest.mjs                        # probe the keys already on record
//   node scripts/r2-manifest.mjs "Tiger/a.webp" ...     # add keys, then probe everything
//   node scripts/r2-manifest.mjs --prune                # drop keys the bucket no longer serves
//
// Without --prune a single unreachable key leaves the manifest untouched, so a bucket
// outage can never quietly delete photographs the site is using.
//
// Only the image header is downloaded, not the whole file.

import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const MANIFEST = 'src/data/r2Images.ts';
const BASE = 'https://pub-3691e13341db4699b838a3352db4389c.r2.dev';
const START = '/* --- R2_DIMENSIONS:START --- */';
const END = '/* --- R2_DIMENSIONS:END --- */';

const args = process.argv.slice(2);
const prune = args.includes('--prune');

const source = await readFile(MANIFEST, 'utf8');
const existing = [...source.matchAll(/^\s*'([^']+)': \{ w: \d+, h: \d+ \},$/gm)].map((m) => m[1]);
const keys = [...new Set([...existing, ...args.filter((arg) => !arg.startsWith('--'))])].sort((a, b) =>
  a.localeCompare(b)
);

if (!keys.length) {
  console.error('No object keys on record and none given. Pass keys as arguments.');
  process.exit(1);
}

// Enough bytes for a JPEG/PNG/WebP header; sharp only needs the leading metadata.
const HEAD_BYTES = 262_144;

const results = [];
for (const key of keys) {
  // Slashes are folder prefixes, so each segment is escaped on its own.
  const url = `${BASE}/${key.split('/').map(encodeURIComponent).join('/')}`;
  // Try the header first; some formats (lossy WebP especially) need more of the file
  // than a fixed window, so fall back to the whole object rather than report a failure.
  const read = async (range) => {
    const res = await fetch(url, range ? { headers: { Range: `bytes=0-${HEAD_BYTES - 1}` } } : undefined);
    if (!res.ok && res.status !== 206) throw new Error(`HTTP ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  };
  try {
    let meta;
    let whole = false;
    try {
      meta = await sharp(await read(true)).metadata();
      if (!meta.width || !meta.height) throw new Error('no dimensions in header');
    } catch {
      meta = await sharp(await read(false)).metadata();
      whole = true;
    }
    const { width, height, format } = meta;
    if (!width || !height) throw new Error('no dimensions');
    results.push({ key, width, height });
    console.log(`  ok   ${key.padEnd(44)} ${width}x${height} ${format}${whole ? ' (full file)' : ''}`);
  } catch (error) {
    console.error(`  FAIL ${key.padEnd(44)} ${error.message}`);
  }
}

const failed = keys.length - results.length;
if (failed && !prune) {
  console.error(
    `\n${failed} of ${keys.length} unreachable; manifest left unchanged.` +
      `\nIf those objects are really gone, re-run with --prune to drop them.`
  );
  process.exit(1);
}
if (failed) console.error(`\nPruning ${failed} unreachable key(s).`);

const block = [
  START,
  ...results.map(({ key, width, height }) => `  '${key}': { w: ${width}, h: ${height} },`),
  END,
].join('\n');

const start = source.indexOf(START);
const end = source.indexOf(END);
if (start < 0 || end < 0) {
  console.error(`Could not find the ${START} / ${END} markers in ${MANIFEST}.`);
  process.exit(1);
}

await writeFile(MANIFEST, source.slice(0, start) + block + source.slice(end + END.length));
console.log(`\nWrote ${results.length} entries to ${MANIFEST}.`);
