// Builds the 6 x 3 ft brand flex banner as a print-ready PDF.
// Usage (from the app folder): bun scripts/make-flex.mjs
// Output: public/downloads/manvanta-flex-6x3ft.pdf
import fs from "node:fs";
import path from "node:path";
import { jsPDF } from "jspdf";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/downloads/manvanta-flex-6x3ft.pdf");

// Brand values (DESIGN.md)
const SLATE = "#384959";
const STEEL = "#6A89A7";
const SKY = "#88BDF2";
const MIST = "#BDDDFC";
const PAPER = "#F5F8FB";

const NAME = "MANTHAN MANGLA";
const PHONE = "+91 79883 57585";
const TAGLINE = "Trusted ingredients. Reliable partners.";
const LINE = "DEALS IN ALL FOOD INGREDIENTS, CHEMICALS AND POWDERS FOR BUSINESSES ACROSS INDIA";
const WEBSITE = "manvantaessentials.com";
const ADDRESS = ["Kh. No. 152/1, Ground Floor,", "Budhpur, Bijapur, Delhi 110036"];

// 6 ft x 3 ft
const W = 1828.8;
const H = 914.4;
const M = 80; // safe margin from the trimmed edge

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const png = (f) => "data:image/png;base64," + fs.readFileSync(path.join(ROOT, "public/images", f)).toString("base64");

const doc = new jsPDF({ unit: "mm", format: [W, H], orientation: "landscape", compress: true });
doc.setProperties({ title: "Manvanta Essentials - Flex 6 x 3 ft", author: "Manvanta Essentials" });

const fill = (c) => doc.setFillColor(...hex(c));
const ink = (c) => doc.setTextColor(...hex(c));
const PT = 0.3528; // mm per point

/** Largest font size (pt) <= max that keeps text within maxW mm. */
const fit = (text, max, maxW, cs = 0) => {
  let s = max;
  for (;;) {
    doc.setFontSize(s);
    const w = doc.getTextWidth(text) + cs * (text.length - 1);
    if (w <= maxW || s < 10) return { size: s, w };
    s -= 2;
  }
};

// ---- Background ----
fill("#FFFFFF");
doc.rect(0, 0, W, H, "F");

// ---- Top band: name + phone ----
const bandH = 168;
fill(SLATE);
doc.rect(0, 0, W, bandH, "F");
fill(SKY);
doc.rect(0, bandH, W, 9, "F");

doc.setFont("helvetica", "bold");
const nameCS = 6;
const nm = fit(NAME, 200, W / 2 - M - 40, nameCS);
ink("#FFFFFF");
const capH = nm.size * PT * 0.72;
const baseY = bandH / 2 + capH / 2;
doc.setFontSize(nm.size);
doc.text(NAME, M, baseY, { charSpace: nameCS });

// phone, right aligned, with a sky label
const ph = fit(PHONE, nm.size, W / 2 - M - 40, 2);
doc.setFontSize(ph.size);
doc.text(PHONE, W - M - ph.w, baseY, { charSpace: 2 });
doc.setFontSize(64);
ink(SKY);
const lbl = "CALL";
const lblW = doc.getTextWidth(lbl) + 5 * (lbl.length - 1);
doc.text(lbl, W - M - ph.w - 40 - lblW, baseY - capH / 2 + (64 * PT * 0.72) / 2, { charSpace: 5 });

// ---- Logo (user's artwork, never redrawn) ----
const logoW = 900;
const logoH = logoW * (420 / 1280);
const logoY = bandH + 60;
doc.addImage(png("manvanta-logo.png"), "PNG", (W - logoW) / 2, logoY, logoW, logoH, undefined, "SLOW");

// ---- Tagline ----
doc.setFont("helvetica", "bold");
ink(SLATE);
const tg = fit(TAGLINE, 170, W - 2 * M - 200);
const tagY = logoY + logoH + 78;
doc.setFontSize(tg.size);
doc.text(TAGLINE, W / 2, tagY, { align: "center" });

// mono-style line with flanking rules
doc.setFont("courier", "bold");
ink(STEEL);
const lineCS = 4;
const lineW = fit(LINE, 56, W - 2 * M - 2 * (40 + 60), lineCS).w;
const lineY = tagY + 52;
doc.text(LINE, W / 2 - lineW / 2, lineY, { charSpace: lineCS });
doc.setDrawColor(...hex(MIST));
doc.setLineWidth(1.6);
const ruleLen = Math.min(150, (W - 2 * M - lineW) / 2 - 40);
doc.line(W / 2 - lineW / 2 - 40 - ruleLen, lineY - 7, W / 2 - lineW / 2 - 40, lineY - 7);
doc.line(W / 2 + lineW / 2 + 40, lineY - 7, W / 2 + lineW / 2 + 40 + ruleLen, lineY - 7);

// website
doc.setFont("helvetica", "bold");
doc.setFontSize(112);
ink(SLATE);
const webY = lineY + 74;
doc.text(WEBSITE, W / 2, webY, { align: "center" });

// ---- Bottom strip: address + GST space ----
const stripY = H - 160;
fill(PAPER);
doc.rect(0, stripY, W, H - stripY, "F");
doc.setDrawColor(...hex(SLATE));
doc.setLineWidth(2.4);
doc.line(0, stripY, W, stripY);
fill(SLATE);
doc.rect(0, H - 14, W, 14, "F");

const midY = stripY + (H - 14 - stripY) / 2;

// address
doc.setFont("courier", "bold");
doc.setFontSize(58);
ink(STEEL);
doc.text("OFFICE", M, midY - 22, { charSpace: 6 });
doc.setFont("helvetica", "bold");
doc.setFontSize(100);
ink(SLATE);
doc.text(ADDRESS.join(" "), M, midY + 34);

// GST: labelled empty box to fill in later
const boxW = 540;
const boxH = 96;
const boxX = W - M - boxW;
const boxY = midY - boxH / 2 + 16;
fill("#FFFFFF");
doc.setDrawColor(...hex(SLATE));
doc.setLineWidth(2);
doc.rect(boxX, boxY, boxW, boxH, "FD");
doc.setFont("courier", "bold");
doc.setFontSize(58);
ink(STEEL);
doc.text("GSTIN", boxX, boxY - 14, { charSpace: 6 });

// address must not run into the GST box
doc.setFont("helvetica", "bold");
doc.setFontSize(100);
const addrW = doc.getTextWidth(ADDRESS.join(" "));
if (M + addrW > boxX - 40) throw new Error(`Address too wide: ${M + addrW} > ${boxX - 40}`);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, Buffer.from(doc.output("arraybuffer")));
console.log("wrote", OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + " KB");
