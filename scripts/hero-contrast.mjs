#!/usr/bin/env node
// Checks the hero copy on every circuit page for WCAG AA contrast over its own
// photograph, with the scrim composited the way a browser composites it.
//
//   node scripts/hero-contrast.mjs                 # all circuits, desktop + tablet + phone
//   node scripts/hero-contrast.mjs --box 390x460   # one viewport
//   node scripts/hero-contrast.mjs --img path.webp # one photograph, not the circuit set
//
// Why this exists: the hero scrim was once tuned against a single near-black photograph
// and then reused. Over a bright frame the dek fell to about 3:1, below the 4.5:1 floor,
// on sixteen of the eighteen pages — invisible unless it is measured. Run this after
// changing a hero photograph or the scrim.
//
// A remote (R2) hero is downloaded to a temp file and measured like any other.

import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

/* ---------- the scrim, kept in step with .ls-hero::after in CircuitPage.astro ------- */
// Wide: a side fade plus the bottom fade. Narrow (<900px): one stronger bottom fade,
// because the copy spans the full width and a side fade cannot reach it.
// WIDE_Y / WIDE_X / NARROW_Y env vars override these, for tuning a new scrim.
const WIDE = {
  y: JSON.parse(process.env.WIDE_Y || '[[0,0.58],[0.45,0.54],[0.74,0.40],[0.95,0]]'),
  x: JSON.parse(process.env.WIDE_X || '[[0,0.66],[0.44,0.60],[0.70,0.22],[0.88,0]]'),
};
const NARROW = {
  y: JSON.parse(process.env.NARROW_Y || '[[0,0.9],[0.5,0.82],[0.8,0.58],[1,0.4]]'),
  x: [],
};
const SCRIM_RGB = [8, 10, 7];

/* ---------- colour maths ----------------------------------------------------------- */
const srgb = (c) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const lum = (r, g, b) => 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const alphaAt = (stops, t) => {
  if (!stops.length) return 0;
  if (t <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [p0, a0] = stops[i - 1];
    const [p1, a1] = stops[i];
    if (t <= p1) return a0 + ((a1 - a0) * (t - p0)) / (p1 - p0);
  }
  return stops.at(-1)[1];
};

/* ---------- one photograph in one viewport ----------------------------------------- */
// The two pieces of copy, as CircuitPage.astro styles them. The h1 is large text, so AA
// asks 3:1 of it; the dek is body size and needs 4.5:1.
const TARGETS = [
  { label: 'h1', rgba: [255, 255, 255, 1], floor: 3 },
  { label: 'dek', rgba: [255, 255, 255, 0.88], floor: 4.5 },
];

export async function measure(src, boxW, boxH) {
  const scrim = boxW >= 900 ? WIDE : NARROW;
  const meta = await sharp(src).metadata();
  const scale = Math.max(boxW / meta.width, boxH / meta.height);
  const cw = Math.round(boxW / scale);
  const ch = Math.round(boxH / scale);
  // object-position: center center
  const left = Math.max(0, Math.min(Math.round((meta.width - cw) / 2), meta.width - cw));
  const top = Math.max(0, Math.min(Math.round((meta.height - ch) / 2), meta.height - ch));

  const { data, info } = await sharp(src)
    .extract({ left, top, width: cw, height: ch })
    .resize(boxW, boxH)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // .ls-hero-inner: max-width 1180, centred, 1rem inline padding, vertically centred.
  const PAD = 16;
  const boxLeft = Math.max(0, Math.round((boxW - 1180) / 2)) + PAD;
  const contentWidth = Math.min(boxW, 1180) - PAD * 2;
  const boxRight = Math.min(boxW, boxLeft + (boxW >= 900 ? Math.round(contentWidth * 0.62) : contentWidth));
  const bandTop = Math.round(boxH * 0.3);
  const bandBottom = Math.round(boxH * 0.78);

  return TARGETS.map(({ label, rgba: [tr, tg, tb, ta], floor }) => {
    let worst = Infinity;
    let failing = 0;
    let total = 0;
    for (let y = bandTop; y < bandBottom; y++) {
      const ay = alphaAt(scrim.y, 1 - y / boxH);
      for (let x = boxLeft; x < boxRight; x++) {
        const a = 1 - (1 - ay) * (1 - alphaAt(scrim.x, x / boxW));
        const i = (y * info.width + x) * 3;
        const br = data[i] * (1 - a) + SCRIM_RGB[0] * a;
        const bg = data[i + 1] * (1 - a) + SCRIM_RGB[1] * a;
        const bb = data[i + 2] * (1 - a) + SCRIM_RGB[2] * a;
        const fr = tr * ta + br * (1 - ta);
        const fg = tg * ta + bg * (1 - ta);
        const fb = tb * ta + bb * (1 - ta);
        const r = contrast(lum(fr, fg, fb), lum(br, bg, bb));
        total++;
        if (r < floor) failing++;
        if (r < worst) worst = r;
      }
    }
    return { label, floor, worst, failing, total };
  });
}

/* ---------- resolving each circuit's hero ------------------------------------------ */
function heroSources() {
  const circuits = readFileSync('src/data/circuits.ts', 'utf8');
  const content = readFileSync('src/data/circuitContent.ts', 'utf8');
  const imports = (text) =>
    Object.fromEntries(
      [...text.matchAll(/^import (\w+) from '([^']+)';$/gm)].map(([, n, p]) => [n, p.replace(/^\.\.\/\.\.\//, '')])
    );
  const circuitImports = imports(circuits);
  const copyImports = imports(content);

  const rows = [...circuits.matchAll(/\{ name: (?:'[^']*'|"[^"]*"), slug: '([a-z0-9-]+)', photo: (\w+)/g)].map(
    ([, slug, photo]) => ({ slug, file: circuitImports[photo], remote: null })
  );

  for (const match of content.matchAll(/'([a-z0-9-]+)': \{[\s\S]*?\n  \},/g)) {
    const row = rows.find((r) => r.slug === match[1]);
    if (!row) continue;
    const hero = match[0].match(/\n {4}hero: (\w+)\(?'([^')]*)'?\)?,/);
    if (!hero) continue;
    if (hero[1] === 'r2') row.remote = hero[2];
    else row.file = copyImports[hero[1]] ?? row.file;
  }
  return rows;
}

/* ---------- run -------------------------------------------------------------------- */
const argv = process.argv.slice(2);
const argOf = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i !== -1 ? argv[i + 1] : null;
};

const boxes = argOf('box')
  ? [argOf('box').split('x').map(Number)]
  : [[1920, 684], [820, 560], [390, 460]];

const R2_BASE = (readFileSync('src/data/r2Images.ts', 'utf8').match(/R2_BASE = '([^']+)'/) || [])[1];
const tmp = mkdtempSync(join(tmpdir(), 'hero-'));

async function localCopyOf(key) {
  const url = `${R2_BASE}/${key.split('/').map(encodeURIComponent).join('/')}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`R2 ${res.status} for ${key}`);
  const file = join(tmp, key.replace(/[^\w.]/g, '_'));
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

const only = argOf('img');
const rows = only ? [{ slug: only, file: only, remote: null }] : heroSources();

let failures = 0;
for (const row of rows) {
  let file = row.file;
  try {
    if (row.remote) file = await localCopyOf(row.remote);
  } catch (error) {
    console.log(`ERR  ${row.slug.padEnd(46)} ${error.message}`);
    failures++;
    continue;
  }
  const parts = [];
  let bad = false;
  for (const [bw, bh] of boxes) {
    const results = await measure(file, bw, bh);
    for (const r of results) {
      if (r.failing) bad = true;
      parts.push(`${bw}px ${r.label} ${r.worst.toFixed(2)}${r.failing ? `✗${r.failing}` : ''}`);
    }
  }
  if (bad) failures++;
  console.log(`${bad ? 'FAIL' : ' ok '} ${row.slug.padEnd(46)} ${parts.join('  ')}`);
}

console.log(`\n${failures ? `${failures} hero(es) below AA` : 'all heroes clear AA'}`);
process.exit(failures ? 1 : 0);
