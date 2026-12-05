import { getImage } from 'astro:assets';
import { isR2, type Photo } from '../data/r2Images';

/**
 * One way to size a photograph, whether it is a local `import` or an object on R2.
 *
 * Astro infers a local image's intrinsic size from the file, but throws on a remote one
 * unless both dimensions are passed. Both kinds carry a width and a height here, so the
 * height is always computed and handed over explicitly — which makes the two paths
 * identical and keeps R2 photos on the same WebP + srcset pipeline as local ones.
 */
interface PhotoOptions {
  width: number;
  /** Omit to keep the photograph's own aspect ratio. */
  height?: number;
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
  position?: string;
  format?: 'webp' | 'avif' | 'jpeg' | 'png';
  quality?: number;
}

const resolve = (photo: Photo, width: number, height?: number) => ({
  src: isR2(photo) ? photo.url : photo,
  width,
  height: height ?? Math.max(Math.round(width * (photo.height / photo.width)), 1),
});

/** A single rendition. */
export const photoImage = (photo: Photo, options: PhotoOptions) =>
  getImage({
    ...resolve(photo, options.width, options.height),
    fit: options.fit,
    position: options.position,
    format: options.format ?? 'webp',
    quality: options.quality ?? 80,
  });

/**
 * A rendition per width, returned as the largest `src` plus the `srcset` string and the
 * width and height to put on the tag, so the browser reserves the right box.
 */
export async function photoSet(photo: Photo, widths: number[], options: Omit<PhotoOptions, 'width'> = {}) {
  const sorted = [...widths].sort((a, b) => a - b);
  const images = await Promise.all(
    sorted.map((width) =>
      photoImage(photo, {
        ...options,
        width,
        // A fixed height is a crop ratio, so it scales with the width it was given for.
        height: options.height ? Math.round(options.height * (width / sorted.at(-1)!)) : undefined,
      })
    )
  );
  const largest = images.at(-1)!;
  return {
    src: largest.src,
    srcset: images.map((image) => `${image.src} ${image.attributes.width}w`).join(', '),
    width: largest.attributes.width as number,
    height: largest.attributes.height as number,
  };
}
