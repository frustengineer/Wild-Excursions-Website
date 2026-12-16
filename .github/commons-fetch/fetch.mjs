// One-time helper: downloads the Wikimedia Commons photos listed in list.json the same way
// scripts/image-picker.mjs saves them (1920px WebP, quality 78, credit in stockCredits.json).
// Usage: node fetch.mjs <repo-root>
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(process.argv[2] ?? '.');
const OUT_DIR = path.join(root, 'src/assets/stock');
const CREDITS = path.join(root, 'src/data/stockCredits.json');
const UA = { 'User-Agent': 'WildExcursionsImagePicker/1.0 (local site-admin tool)' };
const FREE_LICENCE = /^(CC0|CC BY(-SA)? [\d.]+|Public domain|PD)/i;
const strip = (s = '') => s.replace(/<[^>]*>/g, '').trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  let res;
  for (let attempt = 0; attempt < 6; attempt++) {
    res = await fetch(url, { headers: UA });
    if (res.status !== 429 && res.status < 500) break;
    await sleep((Number(res.headers.get('retry-after')) || 2 ** attempt * 3) * 1000);
  }
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res;
}

const list = JSON.parse(await fs.readFile(new URL('./list.json', import.meta.url), 'utf8'));
const credits = JSON.parse(await fs.readFile(CREDITS, 'utf8'));
await fs.mkdir(OUT_DIR, { recursive: true });
const report = [];
for (const item of list) {
  try {
    const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(item.file)}&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1920`;
    const { query } = await (await get(api)).json();
    const page = Object.values(query.pages)[0];
    const info = page.imageinfo?.[0];
    if (!info) throw new Error('not found');
    const m = info.extmetadata ?? {};
    const license = m.LicenseShortName?.value ?? '';
    if (!FREE_LICENCE.test(license)) throw new Error(`licence not free: ${license}`);
    const url = info.width > 1920 ? info.thumburl : info.url;
    const buf = Buffer.from(await (await get(url)).arrayBuffer());
    await sharp(buf).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 78 })
      .toFile(path.join(OUT_DIR, `${item.slug}.webp`));
    credits[item.slug] = {
      alt: item.alt,
      provider: 'commons',
      credit: { author: strip(m.Artist?.value) || 'Unknown', license, licenseUrl: m.LicenseUrl?.value ?? '', source: info.descriptionurl },
      savedAt: new Date().toISOString().slice(0, 10),
    };
    report.push(`ok ${item.slug} | ${license} | ${strip(m.Artist?.value)}`);
  } catch (e) {
    report.push(`FAILED ${item.slug}: ${e.message}`);
  }
  await sleep(1500);
}
await fs.writeFile(CREDITS, JSON.stringify(credits, null, 2) + '\n');
await fs.writeFile(path.join(root, '.github/commons-fetch/report.txt'), report.join('\n') + '\n');
console.log(report.join('\n'));
