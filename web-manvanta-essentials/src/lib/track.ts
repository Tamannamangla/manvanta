/** Sends a GA4 event when the tag is installed (public pages only). */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  gtag?.("event", event, { page_path: location.pathname, ...params });
}
