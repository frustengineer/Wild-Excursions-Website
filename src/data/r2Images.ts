import type { ImageMetadata } from 'astro';

/**
 * Photographs served from the public Cloudflare R2 bucket.
 *
 * Astro will only optimize a remote image whose host is authorized in
 * `image.remotePatterns` (see astro.config.mjs), and it refuses to process one without
 * an explicit width and height — it throws rather than risk layout shift. So every R2
 * object the site uses has its intrinsic size on record below.
 *
 * Do not edit the dimensions by hand. Run:
 *
 *   node scripts/r2-manifest.mjs                      # re-probe what is on record
 *   node scripts/r2-manifest.mjs "new photo.jpg"      # add an object, then probe
 *
 * Given its real size, an R2 photo goes through exactly the same pipeline as a local
 * import: WebP conversion, quality, entropy cropping and a seven-entry srcset.
 */
export const R2_BASE = 'https://pub-3691e13341db4699b838a3352db4389c.r2.dev';

/** Intrinsic pixel size of each object, keyed by its key in the bucket. */
const DIMENSIONS: Record<string, { w: number; h: number }> = {
/* --- R2_DIMENSIONS:START --- */
  'Tiger/tiger-in-green-woodland.webp': { w: 2733, h: 1824 },
  'Tiger/tiger-portrait-in-indian-forest.webp': { w: 2926, h: 1645 },
/* --- R2_DIMENSIONS:END --- */
};

/** A photograph on R2: a URL plus the intrinsic size Astro needs to optimize it. */
export interface R2Photo {
  url: string;
  width: number;
  height: number;
}

/** Either kind of photograph a page can be given. */
export type Photo = ImageMetadata | R2Photo;

/** True for an R2 photo, false for a local `import` of an image. */
export const isR2 = (photo: Photo): photo is R2Photo => 'url' in photo;

/**
 * Encodes a key for a URL without touching its slashes: objects live under folder
 * prefixes like `Tiger/`, so each segment is escaped on its own. Encoding the whole
 * key at once would turn `Tiger/a.webp` into `Tiger%2Fa.webp` and 404.
 */
export const r2Url = (key: string) =>
  `${R2_BASE}/${key.split('/').map(encodeURIComponent).join('/')}`;

/**
 * Refers to an object in the bucket by its real key, folder prefix, spaces and
 * brackets included — the key is URL-encoded here so call sites never carry %20.
 *
 * Throws if the key is not on record, because the alternative is Astro silently
 * serving the original multi-megabyte file with no srcset.
 */
export function r2(key: string): R2Photo {
  const size = DIMENSIONS[key];
  if (!size || !size.w || !size.h) {
    throw new Error(
      `R2 object "${key}" has no dimensions on record. Run: node scripts/r2-manifest.mjs "${key}"`
    );
  }
  return { url: r2Url(key), width: size.w, height: size.h };
}

/** The keys currently on record, for a quick check of what the bucket holds. */
export const r2Keys = () => Object.keys(DIMENSIONS);
