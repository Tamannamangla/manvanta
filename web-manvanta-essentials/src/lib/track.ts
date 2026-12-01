/** The visit's channel, worked out once per visit by the inline tag snippet (see channel.ts). */
function visitChannel(): Record<string, string> {
  try {
    const c = JSON.parse(sessionStorage.getItem("mv-ch") || "null") as { ch?: string; src?: string } | null;
    if (c?.ch) return { session_channel: c.ch, session_source_detail: c.src || "(none)" };
  } catch {
    /* storage blocked */
  }
  return {};
}

/** Sends a GA4 event when the tag is installed (public pages only), labelled with the visit's channel. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  gtag?.("event", event, { page_path: location.pathname, ...visitChannel(), ...params });
}
