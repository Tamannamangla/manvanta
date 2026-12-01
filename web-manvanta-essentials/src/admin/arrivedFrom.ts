import { classifyChannel } from "@/lib/channel";

import type { Enquiry } from "./types";

/** The channel (same rules as GA4's `traffic_channel`) and its detail: campaign tags, AI assistant or site. */
export function arrivedFrom(e: Pick<Enquiry, "utm" | "referrer">): { channel: string; detail: string } {
  const utm = e.utm ?? {};
  const { channel, source } = classifyChannel({ referrer: e.referrer ?? "", utm });
  const tags = [utm.utm_source, utm.utm_medium, utm.utm_campaign, utm.utm_content].filter(Boolean).join(" / ");
  if (channel === "Direct") return { channel, detail: e.referrer ? "Within the website" : "Typed, bookmarked or an app that hides the link" };
  if (channel === "Organic Search" && /google\./.test(source)) return { channel, detail: tags || "Google" };
  return { channel, detail: tags || source };
}
