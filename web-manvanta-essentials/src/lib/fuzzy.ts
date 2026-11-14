/**
 * Typo-tolerant matching for the product finder, so "zanthan gum", "maltodextrine" or
 * "cocoa powdr" still find the right grades. Every word typed must match a word in the text,
 * either as a part of it or within a small spelling distance.
 */
const words = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** Edit distance with an early exit once it exceeds `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      cur.push(v);
      if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

const allowed = (w: string) => (w.length >= 7 ? 2 : w.length >= 4 ? 1 : 0);

function wordMatches(q: string, hay: string[]): boolean {
  const max = allowed(q);
  return hay.some(
    (h) =>
      h.includes(q) ||
      (max > 0 && (distance(q, h, max) <= max || (h.length > q.length && distance(q, h.slice(0, q.length), max) <= max))),
  );
}

/** True when every word of `query` is found (exactly or nearly) in `text`. */
export function fuzzyMatch(query: string, text: string): boolean {
  const qs = words(query);
  if (!qs.length) return true;
  const hay = words(text);
  return qs.every((q) => wordMatches(q, hay));
}
