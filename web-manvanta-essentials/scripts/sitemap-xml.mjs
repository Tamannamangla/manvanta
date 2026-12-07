/**
 * The live sitemap as one XML string. /sitemap.xml is a sitemap index (locations, pages...), so
 * this follows each child sitemap and joins their <url> entries; a plain urlset is returned as is.
 * Scripts keep reading <loc> (and <priority>) from the result exactly as before.
 */
export async function fetchSitemapXml(base = "https://manvantaessentials.com") {
  const origin = base.replace(/\/$/, "");
  const get = async (url) => {
    const res = await fetch(url, { headers: { "user-agent": "ManvantaSitemapCheck/1.0" } });
    if (!res.ok) throw new Error(`${url} answers ${res.status}`);
    return res.text();
  };
  const root = await get(`${origin}/sitemap.xml`);
  if (!/<sitemapindex/.test(root)) return root;
  // Child sitemaps are listed under the production address; read them from the address being checked.
  const children = [...root.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => origin + new URL(m[1]).pathname);
  const parts = await Promise.all(children.map(get));
  return parts.map((x) => x.match(/<urlset[^>]*>([\s\S]*)<\/urlset>/)?.[1] ?? "").join("\n");
}
