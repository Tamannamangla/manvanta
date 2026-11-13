/**
 * Remembers how a visitor first arrived in this visit (landing page, referring site, campaign tags),
 * so each enquiry shows its source in the admin panel. Stored in this browser tab only.
 */
const KEY = "mv-source";

export interface VisitSource {
  landing: string;
  referrer: string;
  utm: Record<string, string>;
}

export function rememberSource() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(location.search);
    const utm: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"]) {
      const v = q.get(k);
      if (v) utm[k] = v.slice(0, 120);
    }
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
    const src: VisitSource = { landing: location.pathname + location.search, referrer: ref.slice(0, 300), utm };
    sessionStorage.setItem(KEY, JSON.stringify(src));
  } catch {
    // Storage blocked: enquiries still send, without the source.
  }
}

export function visitSource(): VisitSource | null {
  try {
    const s = sessionStorage.getItem(KEY);
    return s ? (JSON.parse(s) as VisitSource) : null;
  } catch {
    return null;
  }
}
