import QRCode from "qrcode";
import { CONTACT } from "@/data/products";

/** The office address, or null while it is still a placeholder. */
export const cardAddress = (): string | null =>
  CONTACT.address.toLowerCase().includes("coming soon") ? null : CONTACT.address;

/** vCard that phones offer to save as a contact when the QR code is scanned. */
export function buildVCard(siteUrl: string): string {
  const [first, ...rest] = CONTACT.name.split(" ");
  const last = rest.join(" ");
  const address = cardAddress();
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${last};${first};;;`,
    `FN:${CONTACT.name}`,
    `ORG:${CONTACT.brand}`,
    `EMAIL;TYPE=INTERNET,WORK:${CONTACT.email}`,
    `TEL;TYPE=CELL,WORK:${CONTACT.phoneHref.replace("tel:", "")}`,
    address
      ? `ADR;TYPE=WORK:;;${[CONTACT.addressParts.street, CONTACT.addressParts.city, CONTACT.addressParts.region, CONTACT.addressParts.postcode, "India"]
          .map((s) => s.replace(/,/g, "\\,"))
          .join(";")}`
      : "",
    `URL:${siteUrl}`,
    "END:VCARD",
  ];
  return lines.filter(Boolean).join("\r\n");
}

export const SLATE = "#384959";
export const STEEL = "#6A89A7";
export const SKY = "#88BDF2";
export const MIST = "#BDDDFC";

export function qrDataUrl(text: string, size = 720): Promise<string> {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel: "M",
    margin: 0,
    width: size,
    color: { dark: SLATE, light: "#FFFFFF" },
  });
}

async function imageDataUrl(src: string): Promise<string> {
  const blob = await (await fetch(src)).blob();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

const rgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

/** Builds a 2-page (front + back) PDF at standard business-card size, 88.9 x 50.8 mm. */
export async function downloadCardPdf(siteUrl: string) {
  const { jsPDF } = await import("jspdf");
  const W = 88.9;
  const H = 50.8;
  const [logo, seal, qr] = await Promise.all([
    imageDataUrl("/images/manvanta-logo.png"),
    imageDataUrl("/images/manvanta-seal.png"),
    qrDataUrl(buildVCard(siteUrl)),
  ]);

  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: [W, H] });
  // jsPDF's align: "center" ignores letter spacing, so centre spaced text manually.
  const centered = (text: string, cx: number, y: number, charSpace: number) => {
    const w = doc.getTextWidth(text) + charSpace * (text.length - 1);
    doc.text(text, cx - w / 2, y, { charSpace });
  };
  doc.setProperties({ title: `${CONTACT.name} - ${CONTACT.brand}`, author: CONTACT.brand });

  // ---- Front ----
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, W, H, "F");
  doc.setFillColor(...rgb(SLATE));
  doc.rect(0, 0, 1.6, H, "F");
  doc.setFillColor(...rgb(SKY));
  doc.rect(1.6, 0, 0.8, H, "F");

  doc.addImage(logo, "PNG", 6.5, 5.5, 40, 40 * (420 / 1280));

  doc.setFont("helvetica", "bold");
  doc.setTextColor(...rgb(SLATE));
  doc.setFontSize(12.5);
  doc.text(CONTACT.name, 7.5, 24);

  doc.setFontSize(6.2);
  doc.setTextColor(...rgb(STEEL));
  doc.text(CONTACT.brand.toUpperCase(), 7.5, 28, { charSpace: 0.45 });

  doc.setDrawColor(...rgb(SKY));
  doc.setLineWidth(0.35);
  doc.line(7.5, 30.6, 30, 30.6);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...rgb(SLATE));
  doc.setFontSize(7.4);
  doc.text(CONTACT.email, 7.5, 34.4);
  doc.text(CONTACT.phone, 7.5, 37.8);
  doc.link(7.5, 35.2, 30, 3.4, { url: CONTACT.phoneHref });
  doc.text(CONTACT.website, 7.5, 41.2);
  doc.link(7.5, 38.6, 40, 3.4, { url: CONTACT.websiteHref });
  const address = cardAddress();
  if (address) {
    doc.setFontSize(6.1);
    doc.setTextColor(...rgb("#4A5E70"));
    doc.text([...CONTACT.addressLines], 7.5, 44.8, { lineHeightFactor: 1.3 });
    doc.link(7.5, 42.6, 46, 5.6, { url: CONTACT.mapsHref });
  }

  doc.setFillColor(...rgb("#E6F2FE"));
  doc.roundedRect(58.5, 7.5, 25, 35.8, 2.5, 2.5, "F");
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(60, 9, 22, 22, 1.5, 1.5, "F");
  doc.addImage(qr, "PNG", 61.25, 10.25, 19.5, 19.5);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(5.4);
  doc.setTextColor(...rgb(SLATE));
  centered("SCAN TO SAVE", 71, 36, 0.3);
  centered("CONTACT", 71, 39, 0.3);

  // ---- Back ----
  doc.addPage([W, H], "landscape");
  doc.setFillColor(...rgb(SLATE));
  doc.rect(0, 0, W, H, "F");
  doc.setFillColor(...rgb(STEEL));
  doc.circle(W / 2, 19, 12.6, "F");
  doc.setFillColor(255, 255, 255);
  doc.circle(W / 2, 19, 11.4, "F");
  doc.addImage(seal, "PNG", W / 2 - 8.6, 19 - 8.5, 17.2, 17);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(255, 255, 255);
  doc.text("Trusted ingredients. Reliable partners.", W / 2, 39, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(5.6);
  doc.setTextColor(...rgb(MIST));
  centered("FOOD INGREDIENTS FOR BUSINESSES ACROSS INDIA", W / 2, 44, 0.25);

  doc.save(`${CONTACT.name.replace(/\s+/g, "-")}-Manvanta-Visiting-Card.pdf`);
}

export function downloadVCard(siteUrl: string) {
  const blob = new Blob([buildVCard(siteUrl)], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${CONTACT.name.replace(/\s+/g, "-")}.vcf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
