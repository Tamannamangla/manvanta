/**
 * Keeps the public site in step with the admin panel between publishes. Each page is ready-made at
 * build time from the last published snapshot; after it loads, this asks the admin server for the
 * current content version (a tiny, cached request) and, only when it changed, fetches the new
 * content and redraws the page with it. If the admin server can't be reached, nothing changes.
 */
import { applyLive, SITE, type LiveSnapshot } from "@/data/cms";
import { ALL_ITEMS } from "@/data/products";
import { BACKEND_URL } from "@/lib/backend";

let version = 0;
const listeners = new Set<() => void>();

export const subscribeCms = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const getCmsVersion = () => version;
const bump = () => {
  version++;
  listeners.forEach((l) => l());
};

let started = false;

/** `urgent`: this address has no ready-made page (e.g. a product added since the last publish). */
export function startCmsLive(urgent: boolean) {
  if (started || typeof window === "undefined") return;
  started = true;
  const run = async () => {
    try {
      const r = await fetch(`${BACKEND_URL}/cms/version`);
      if (!r.ok) return;
      const { version: v } = (await r.json()) as { version?: string };
      if (!v || v === SITE.version) {
        // Preview builds point uploaded photos at the preview server; redraw once so they load.
        if (location.hostname.endsWith(".rork.live") && JSON.stringify(ALL_ITEMS).includes('"/media/')) bump();
        return;
      }
      const p = await fetch(`${BACKEND_URL}/cms/public`);
      if (!p.ok) return;
      const live = (await p.json()) as LiveSnapshot;
      if (!live.catalogue?.items?.length) return;
      applyLive(live);
      bump();
    } catch {
      // Admin server unreachable: keep the published content.
    }
  };
  if (urgent) void run();
  else if ("requestIdleCallback" in window) window.requestIdleCallback(() => void run(), { timeout: 4000 });
  else setTimeout(() => void run(), 1500);
}
