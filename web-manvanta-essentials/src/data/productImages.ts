import { BACKEND_URL } from "@/lib/backend";
import type { Category, Item } from "./products";

/** Full address for a stored image or file ("/media/..." paths come from the admin's media library). */
export const mediaUrl = (src: string) => (src.startsWith("/media/") ? `${BACKEND_URL}${src}` : src);

/** Main photo for a grade, set in the admin; falls back to the family image. */
export function getProductImage(item: Item, category: Category): string {
  return mediaUrl(item.image || category.image);
}

/**
 * Small copy of a site image for thumbnails in long lists (made by scripts/optimize-images.sh):
 * product photos at 240 px, family images at 160 px. Admin uploads are served as they are.
 */
export function thumbUrl(src: string): string {
  const m = src.match(/^\/images\/(products\/)?([\w-]+\.webp)$/);
  if (!m) return mediaUrl(src);
  return m[1] ? `/images/products-240/${m[2]}` : `/images/thumbs/${m[2]}`;
}

/**
 * The 800 px copy of a site photo (made by scripts/optimize-images.sh), for phones on product pages.
 * Undefined for admin uploads and other images that have no copy: those are served as they are.
 */
export function phoneUrl(src: string): string | undefined {
  const m = src.match(/^\/images\/(products\/)?([\w-]+\.webp)$/);
  if (!m || /^(manvanta-|why_|about_)/.test(m[2])) return undefined;
  return m[1] ? `/images/products-800/${m[2]}` : `/images/family-800/${m[2]}`;
}
