/**
 * Tells IndexNow search engines (Bing, Yandex, Seznam, Naver; Bing powers ChatGPT search and
 * Copilot) about every URL in the live sitemap, so new and changed pages are crawled quickly.
 * Run after publishing: node scripts/indexnow.mjs
 */
import { fetchSitemapXml } from "./sitemap-xml.mjs";

const HOST = "manvantaessentials.com";
const KEY = "022b8f9a741ed5d0f2e41c15b8f6abd0";

const xml = await fetchSitemapXml(`https://${HOST}`);
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error("No URLs found in the live sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs submitted, HTTP ${res.status} ${await res.text()}`);
