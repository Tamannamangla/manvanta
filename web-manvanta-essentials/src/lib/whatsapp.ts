/**
 * WhatsApp enquiries: visitors pick products, and WhatsApp opens with the list ready to send to the
 * business number. The pick is also logged to the admin panel as a "WhatsApp" enquiry (with how the
 * visitor arrived), so these leads show next to form enquiries.
 */
import { CONTACT, getItem, itemLabel } from "@/data/products";
import { BACKEND_URL } from "@/lib/backend";
import { visitSource } from "@/lib/source";
import { track } from "@/lib/track";

export interface WaLine {
  slug: string;
  qty: string;
}

/** The business WhatsApp number in international format without "+", e.g. 917988357585. */
export const waNumber = () => CONTACT.phone.replace(/\D/g, "");

export function waMessage(lines: WaLine[], note: string, page: string): string {
  const items = lines
    .map((l) => {
      const it = getItem(l.slug);
      const name = it ? `${it.category.name}: ${itemLabel(it)}` : l.slug;
      return `• ${name}${l.qty ? ` – ${l.qty} kg` : ""}`;
    })
    .join("\n");
  return [
    `Hello ${CONTACT.brand}, I'd like a quote for:`,
    items,
    note.trim() ? `\nNote: ${note.trim()}` : "",
    `\n(From ${page})`,
  ]
    .filter(Boolean)
    .join("\n");
}

/** Opens WhatsApp with the message. Must run inside the tap handler so browsers allow the new tab. */
export function openWhatsApp(lines: WaLine[], note = "", phone = "") {
  const page = location.origin + location.pathname;
  const text = waMessage(lines, note, page);
  const url = `https://wa.me/${waNumber()}?text=${encodeURIComponent(text)}`;
  logWhatsApp(lines, note, phone);
  const win = window.open(url, "_blank", "noopener");
  if (!win) location.href = url;
}

function logWhatsApp(lines: WaLine[], note: string, phone: string) {
  try {
    const src = visitSource();
    const body = {
      lines: lines.map((l) => {
        const it = getItem(l.slug);
        return { id: it?.id ?? l.slug, label: it ? `${it.category.name}: ${itemLabel(it)}` : l.slug, origin: it?.origin ?? "", qty: l.qty };
      }),
      notes: note.trim(),
      phone: phone.trim(),
      page: location.href,
      unit: "kg",
      landing: src?.landing ?? "",
      referrer: src?.referrer ?? "",
      utm: src && Object.keys(src.utm).length ? JSON.stringify(src.utm) : "",
    };
    // text/plain keeps this a simple request (no preflight); keepalive lets it finish as WhatsApp opens.
    void fetch(`${BACKEND_URL}/whatsapp`, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => undefined);
    track("generate_lead", { form: "WhatsApp", lead_type: "whatsapp", items: lines.length });
  } catch {
    // Logging is best effort; WhatsApp still opens.
  }
}

// A tiny bus so any button (product page, contact form) can open the shared picker.
type Listener = (preselect: string[]) => void;
const listeners = new Set<Listener>();
export const onOpenWhatsAppPicker = (fn: Listener) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
export const openWhatsAppPicker = (preselect: string[] = []) => {
  // Intent, not a lead: the lead is the WhatsApp message they then send (generate_lead).
  track("whatsapp_click", { preselected: preselect.length });
  listeners.forEach((fn) => fn(preselect));
};
