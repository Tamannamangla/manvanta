import type { Category, Item } from "./products";

/** Admin-uploaded files live on the private admin server; everything else ships with the site. */
const PREVIEW_API = "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-enquiry-api.rork.live";
const PUBLISHED_API = "https://manvanta-enquiry-api.rork.app";
const host = (globalThis as { location?: { hostname: string } }).location?.hostname ?? "";
const localApi = (() => {
  if (!/^(localhost|127\.0\.0\.1)$/.test(host)) return "";
  try {
    return (globalThis as { localStorage?: Storage }).localStorage?.getItem("mv-api") || "";
  } catch {
    return "";
  }
})();
const API = localApi || (host.endsWith(".rork.live") ? PREVIEW_API : PUBLISHED_API);

/** Full address for a stored image or file ("/media/..." paths come from the admin's media library). */
export const mediaUrl = (src: string) => (src.startsWith("/media/") ? `${API}${src}` : src);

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
