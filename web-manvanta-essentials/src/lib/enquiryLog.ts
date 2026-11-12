import { getItem, itemLabel } from "@/data/products";

/**
 * Google Sheets web app (Apps Script, see scripts/google-sheet-enquiries.gs) that adds each
 * enquiry as a row in Manthan's spreadsheet. Leave empty to skip logging.
 */
export const ENQUIRY_LOG_URL = "";

export interface LogLine {
  slug: string;
  qty: string;
}

/**
 * Sends the enquiry to the spreadsheet. Never throws and never blocks the customer:
 * the email is the primary channel, the sheet is the record.
 */
export async function logEnquiry(fields: Record<string, string>, lines: LogLine[], unit: string) {
  if (!ENQUIRY_LOG_URL) return;
  const body = {
    type: fields.type || fields.subject || "Quote request",
    company: fields.company ?? "",
    name: fields.name ?? "",
    phone: fields.phone ?? "",
    email: fields.email ?? "",
    city: fields.city ?? "",
    interests: fields.interests ?? "",
    notes: fields.message ?? fields.notes ?? "",
    attachments: fields.attachments ?? "",
    page: window.location.href,
    lines: lines
      .filter((l) => l.slug)
      .map((l) => {
        const it = getItem(l.slug);
        return {
          family: it?.category.name ?? "",
          product: it ? itemLabel(it) : l.slug,
          quantity: l.qty,
          unit,
          supplier: it?.principal ?? "",
        };
      }),
  };
  try {
    // text/plain keeps this a "simple" request, which Apps Script accepts without a CORS preflight.
    await fetch(ENQUIRY_LOG_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(body),
      keepalive: true,
    });
  } catch {
    // Logging must never stop an enquiry from going through.
  }
}
