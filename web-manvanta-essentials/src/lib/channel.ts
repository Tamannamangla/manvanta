/**
 * One set of rules for "where did this visitor come from", used in three places so they always agree:
 * - the GA4 tag (src/data/seoPages.ts gaSnippet) sends it as `traffic_channel` on every event,
 * - the enquiry admin shows it on each enquiry,
 * - the LinkedIn content pack builds its links to match (scripts/social-pack.ts).
 * Follows GA4's default channel rules, plus an "AI Assistant" channel GA4 does not have.
 * Relative imports only and no browser globals at module scope: the server-side tag builder loads it.
 */

export type Channel =
  | "AI Assistant"
  | "Paid Search"
  | "Paid Social"
  | "Paid Other"
  | "Email"
  | "Organic Social"
  | "Organic Search"
  | "Referral"
  | "Direct";

/** [pattern on utm_source or the referring host, display name]. Checked before search engines (Gemini is on google.com). */
export const AI_SOURCES: [string, string][] = [
  ["chatgpt\\.com|chat\\.openai\\.com|openai", "ChatGPT"],
  ["perplexity", "Perplexity"],
  ["gemini\\.google|bard\\.google|gemini", "Gemini"],
  ["copilot\\.microsoft|copilot\\.cloud\\.microsoft|copilot", "Microsoft Copilot"],
  ["claude\\.ai|anthropic|claude", "Claude"],
  ["you\\.com", "You.com"],
  ["meta\\.ai", "Meta AI"],
  ["deepseek", "DeepSeek"],
  ["grok\\.com|x\\.ai", "Grok"],
  ["phind\\.com", "Phind"],
];
export const SOCIAL_RE =
  "linkedin|lnkd\\.in|facebook|fb\\.com|fb\\.me|instagram|t\\.co$|twitter|^x\\.com|youtube|youtu\\.be|reddit|quora|pinterest|threads\\.net|whatsapp|telegram|slideshare|medium\\.com";
export const SEARCH_RE = "google|bing|duckduckgo|yahoo|yandex|ecosia|baidu|naver|brave\\.com|startpage|qwant";
export const OWN_HOSTS_RE = "manvantaessentials\\.com|manvanta-essentials\\.rork\\.app|\\.rork\\.live";
/** Ad-click ids added by Google Ads, Microsoft Ads, Meta, LinkedIn and TikTok ads. */
export const PAID_CLICK_IDS = ["gclid", "gbraid", "wbraid", "dclid", "msclkid", "fbclid", "li_fat_id", "ttclid"];
const PAID_MEDIUM = /^(.*cp.*|ppc|retargeting|paid.*|display|banner|cpm)$/;
const SOCIAL_MEDIUM = /^(social|social-network|social-media|sm|social network|social media|organic-social|organic_social)$/;

export interface ChannelInput {
  /** Full referrer URL or bare host; "" when none. */
  referrer: string;
  utm: Record<string, string>;
}

export interface ChannelResult {
  channel: Channel;
  /** utm_source, AI assistant or referring host, for "which site/post sent it". */
  source: string;
}

const host = (ref: string) => {
  if (!ref) return "";
  try {
    return new URL(ref.includes("://") ? ref : `https://${ref}`).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return ref.toLowerCase();
  }
};

export const aiName = (s: string) => AI_SOURCES.find(([re]) => new RegExp(re).test(s.toLowerCase()))?.[1];

export function classifyChannel({ referrer, utm }: ChannelInput): ChannelResult {
  const src = (utm.utm_source ?? "").toLowerCase();
  const med = (utm.utm_medium ?? "").toLowerCase();
  const h = host(referrer);
  const external = h && !new RegExp(OWN_HOSTS_RE).test(h) ? h : "";
  const isSocial = (s: string) => !!s && new RegExp(SOCIAL_RE).test(s);
  const isSearch = (s: string) => !!s && new RegExp(SEARCH_RE).test(s);

  // Paid first: a tagged ad click is paid even when it comes from a search engine or social site.
  const clickId = PAID_CLICK_IDS.find((k) => utm[k] && k !== "fbclid" && k !== "li_fat_id");
  if (PAID_MEDIUM.test(med) || clickId) {
    const s = src || external;
    if (clickId === "gclid" || clickId === "gbraid" || clickId === "wbraid" || clickId === "msclkid" || isSearch(s)) return { channel: "Paid Search", source: s };
    if (isSocial(s) || clickId === "ttclid") return { channel: "Paid Social", source: s };
    return { channel: "Paid Other", source: s };
  }
  const ai = aiName(`${src} ${external}`);
  if (ai) return { channel: "AI Assistant", source: ai };
  if (/^(e-?mail|newsletter)$/.test(med) || /^(e-?mail|newsletter)$/.test(src)) return { channel: "Email", source: src || "email" };
  if (SOCIAL_MEDIUM.test(med) || isSocial(src) || isSocial(external)) return { channel: "Organic Social", source: src || external };
  if (med === "organic" || isSearch(src) || isSearch(external)) return { channel: "Organic Search", source: src || external };
  if (src || external) return { channel: "Referral", source: src || external };
  return { channel: "Direct", source: "" };
}

/**
 * The same rules as a small browser script for the GA4 tag, which runs before the app loads.
 * Defines `__mvChannel()` returning {ch, src}, remembered for the browser tab's visit.
 */
export function channelScript(): string {
  const ai = JSON.stringify(AI_SOURCES);
  return `function __mvChannel(){var k="mv-ch";try{var c=JSON.parse(sessionStorage.getItem(k)||"null");if(c&&c.ch)return c}catch(e){}
var q=new URLSearchParams(location.search),g=function(n){return(q.get(n)||"").toLowerCase()},src=g("utm_source"),med=g("utm_medium"),h="";
try{h=document.referrer?new URL(document.referrer).hostname.replace(/^www\\./,"").toLowerCase():""}catch(e){}
if(new RegExp(${JSON.stringify(OWN_HOSTS_RE)}).test(h))h="";
var soc=function(s){return!!s&&new RegExp(${JSON.stringify(SOCIAL_RE)}).test(s)},sea=function(s){return!!s&&new RegExp(${JSON.stringify(SEARCH_RE)}).test(s)},r;
var paidS=q.get("gclid")||q.get("gbraid")||q.get("wbraid")||q.get("msclkid"),paid=${PAID_MEDIUM.toString()}.test(med)||paidS||q.get("dclid")||q.get("ttclid");
if(paid){var s=src||h;r={ch:paidS||sea(s)?"Paid Search":soc(s)||q.get("ttclid")?"Paid Social":"Paid Other",src:s}}
else{var A=${ai},a=null;for(var i=0;i<A.length;i++)if(new RegExp(A[i][0]).test(src+" "+h)){a=A[i][1];break}
if(a)r={ch:"AI Assistant",src:a};else if(/^(e-?mail|newsletter)$/.test(med)||/^(e-?mail|newsletter)$/.test(src))r={ch:"Email",src:src||"email"};
else if(${SOCIAL_MEDIUM.toString()}.test(med)||soc(src)||soc(h))r={ch:"Organic Social",src:src||h};
else if(med==="organic"||sea(src)||sea(h))r={ch:"Organic Search",src:src||h};
else if(src||h)r={ch:"Referral",src:src||h};else r={ch:"Direct",src:""}}
try{sessionStorage.setItem(k,JSON.stringify(r))}catch(e){}return r}`;
}
