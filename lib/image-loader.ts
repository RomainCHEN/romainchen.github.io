import variants from './image-variants.json';

/**
 * The address of an image at a requested width, for next/image's custom loader.
 *
 * A static export has no server to resize an image, so the large images in
 * `public/` carry smaller copies beside them, listed in `image-variants.json`.
 * A request is served the smallest copy that is at least as wide as asked
 * for, so a phone downloads a phone-sized file; a request wider than every
 * copy, or an image with no copies, is the original.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const copies = (variants as Record<string, number[]>)[src];
  if (!copies) return src;
  const copy = copies.find((candidate) => candidate >= width);
  return copy === undefined ? src : src.replace(/(\.[^./]+)$/, `-${copy}$1`);
}
