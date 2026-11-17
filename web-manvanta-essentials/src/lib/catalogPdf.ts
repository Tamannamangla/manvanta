import type { jsPDF as JsPDF } from "jspdf";
import type { autoTable as AutoTable, CellHookData } from "jspdf-autotable";
import QRCode from "qrcode";
import { ALL_ITEMS, CATEGORIES, CONTACT, USES, type Category, type Item } from "@/data/products";
import { PROMISES } from "@/data/promises";

/* ------------------------------------------------------------------ */
/*  Brand                                                               */
/* ------------------------------------------------------------------ */

const SLATE = "#384959";
const STEEL = "#6A89A7";
const SKY = "#88BDF2";
const MIST = "#BDDDFC";
const PALE = "#EEF6FE";
const MUTED = "#557290"; // readable small text on white
const ZEBRA = "#F7FBFF";

const W = 210;
const H = 297;
const M = 14; // page margin
const CW = W - M * 2; // content width
const TOP = 31; // content top on inner pages

const YEAR = new Date().getFullYear();

export const ABOUT = [
  "Manvanta Essentials is a B2B food ingredients supplier for businesses across India. We make it easy for food brands to get the right ingredients with assured quality, clear and honest dealings, timely supply and good service, at reliable prices.",
  "From dairy and plant proteins to cocoa, flavours, gums, starches, sweeteners, emulsifiers, bakery ingredients and food additives, we keep your production moving with a single, dependable point of contact.",
];

export const MISSION =
  "To make ingredient sourcing simple and dependable for food businesses across India, supplying food-grade ingredients from trusted sources with honest dealings, timely supply and reliable prices.";

export const VISION =
  "To be the ingredient partner India's food makers trust first, known for consistent quality, transparency and service that keeps every production line moving.";

/** The seven commitments from the Why Manvanta page. */
export const STRENGTHS = PROMISES.map(({ title, text, feature }) => ({ title, text, feature: !!feature }));

const USE_SHORT: Record<string, string> = {
  Bakery: "Bakery",
  Beverages: "Bev.",
  Confectionery: "Confect.",
  Dairy: "Dairy",
  Savoury: "Savoury",
  Spreads: "Spreads",
  Pharma: "Pharma",
};

/* ------------------------------------------------------------------ */
/*  Assets                                                              */
/* ------------------------------------------------------------------ */

export interface PdfImage {
  data: string;
  w: number;
  h: number;
  format: "PNG" | "JPEG";
}

export interface CatalogAssets {
  logo: PdfImage;
  seal: PdfImage;
  about: PdfImage;
  /** keyed by family slug */
  families: Record<string, PdfImage>;
  qr: string;
}

const rgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

/* ------------------------------------------------------------------ */
/*  Builder (pure: works in the browser and in scripts)                  */
/* ------------------------------------------------------------------ */

export function buildCatalog(
  JsPDFCtor: typeof JsPDF,
  autoTable: typeof AutoTable,
  assets: CatalogAssets,
  siteUrl: string,
): JsPDF {
  const doc = new JsPDFCtor({ unit: "mm", format: "a4", compress: true });
  const site = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const originCount = new Set(ALL_ITEMS.flatMap((i) => (i.origin ? i.origin.split(/,\s*/) : []))).size;

  doc.setProperties({
    title: `${CONTACT.brand} - Product Catalogue ${YEAR}`,
    author: CONTACT.brand,
    subject: "Food ingredients for businesses across India",
  });

  /* ---------- helpers ---------- */
  const fill = (hex: string) => doc.setFillColor(...rgb(hex));
  const color = (hex: string) => doc.setTextColor(...rgb(hex));
  const draw = (hex: string) => doc.setDrawColor(...rgb(hex));
  const font = (style: "normal" | "bold", size: number) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
  };
  const opacity = (o: number) => doc.setGState(doc.GState({ opacity: o }));
  const spaced = (text: string, x: number, y: number, cs: number, align: "left" | "center" | "right" = "left") => {
    const w = doc.getTextWidth(text) + cs * (text.length - 1);
    const sx = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
    doc.text(text, sx, y, { charSpace: cs });
    return w;
  };
  /** Image cropped to fill a (rounded) box, like CSS object-fit: cover. */
  const coverImage = (img: PdfImage, x: number, y: number, w: number, h: number, r = 0) => {
    const scale = Math.max(w / img.w, h / img.h);
    const dw = img.w * scale;
    const dh = img.h * scale;
    doc.saveGraphicsState();
    if (r > 0) doc.roundedRect(x, y, w, h, r, r, null);
    else doc.rect(x, y, w, h, null);
    doc.clip();
    doc.discardPath();
    doc.addImage(img.data, img.format, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh, undefined, "FAST");
    doc.restoreGraphicsState();
  };
  const paragraph = (text: string, x: number, y: number, width: number, lh: number) => {
    const lines = doc.splitTextToSize(text, width) as string[];
    lines.forEach((l, i) => doc.text(l, x, y + i * lh));
    return y + lines.length * lh;
  };
  const logoH = (w: number) => (w * assets.logo.h) / assets.logo.w;

  /* ================================================================ */
  /*  PAGE 1 — COVER                                                   */
  /* ================================================================ */
  fill("#FFFFFF");
  doc.rect(0, 0, W, H, "F");

  // soft atmosphere
  opacity(0.55);
  fill(PALE);
  doc.circle(W + 10, -6, 92, "F");
  fill(MIST);
  opacity(0.28);
  doc.circle(-26, 150, 58, "F");
  opacity(1);
  draw(SKY);
  doc.setLineWidth(0.5);
  doc.circle(W - 24, 30, 30, "S");

  // label
  font("bold", 8);
  color(STEEL);
  spaced(`PRODUCT CATALOGUE  ·  ${YEAR}`, W / 2, 34, 1.4, "center");

  // logo (the user's exact artwork)
  const coverLogoW = 150;
  doc.addImage(assets.logo.data, "PNG", (W - coverLogoW) / 2, 44, coverLogoW, logoH(coverLogoW), undefined, "FAST");

  // title
  const ty = 44 + logoH(coverLogoW) + 18;
  fill(SKY);
  doc.rect(W / 2 - 14, ty - 9, 28, 1.2, "F");
  font("bold", 30);
  color(SLATE);
  doc.text("Food Ingredients", W / 2, ty + 6, { align: "center" });
  font("normal", 13);
  color(MUTED);
  doc.text("Trusted ingredients. Reliable partners.", W / 2, ty + 15, { align: "center" });

  // short about
  font("normal", 10.5);
  color(SLATE);
  const coverAbout =
    "A B2B food ingredients supplier for businesses across India. Dairy and plant proteins, cocoa, flavours, gums, starches, sweeteners and more, from trusted sources, with assured quality, honest dealings, timely supply and reliable prices.";
  const aboutLines = doc.splitTextToSize(coverAbout, 140) as string[];
  aboutLines.forEach((l, i) => doc.text(l, W / 2, ty + 28 + i * 5.4, { align: "center" }));

  // band + image strip
  const bandY = 222;
  fill(SLATE);
  doc.rect(0, bandY, W, H - bandY, "F");
  fill(STEEL);
  doc.rect(0, bandY, W, 1.6, "F");

  const strip = ["dairy-ingredients", "cocoa-powder", "gums", "flavours", "sweeteners"];
  const tile = 31;
  const gap = 5;
  const sx = (W - (tile * strip.length + gap * (strip.length - 1))) / 2;
  strip.forEach((slug, i) => {
    const x = sx + i * (tile + gap);
    const y = bandY - tile / 2 - 2;
    fill("#FFFFFF");
    doc.roundedRect(x - 1.2, y - 1.2, tile + 2.4, tile + 2.4, 5, 5, "F");
    const img = assets.families[slug];
    if (img) coverImage(img, x, y, tile, tile, 4);
  });

  // stats (counted from the catalogue, not invented)
  const stats = [
    [String(CATEGORIES.length), "Product families"],
    [String(ALL_ITEMS.length), "Ingredient grades"],
    [String(originCount), "Countries of origin"],
    [String(USES.length), "Applications"],
  ];
  const colW = CW / stats.length;
  stats.forEach(([n, label], i) => {
    const cx = M + colW * i + colW / 2;
    font("bold", 24);
    color("#FFFFFF");
    doc.text(n, cx, bandY + 36, { align: "center" });
    font("normal", 8.5);
    color(MIST);
    doc.text(label, cx, bandY + 42.5, { align: "center" });
    if (i > 0) {
      draw(STEEL);
      doc.setLineWidth(0.3);
      doc.line(M + colW * i, bandY + 28, M + colW * i, bandY + 45);
    }
  });

  draw(STEEL);
  doc.setLineWidth(0.3);
  doc.line(M, bandY + 54, W - M, bandY + 54);
  font("normal", 9);
  color("#FFFFFF");
  doc.text(CONTACT.email, M, bandY + 62);
  doc.text(CONTACT.phone, M, bandY + 68);
  doc.link(M, bandY + 64, 34, 5, { url: CONTACT.phoneHref });
  doc.text(site, W - M, bandY + 62, { align: "right" });
  font("bold", 7);
  color(MIST);
  spaced("FOOD INGREDIENTS, CHEMICALS & POWDERS ACROSS INDIA", W / 2, bandY + 65, 0.6, "center");

  /* ================================================================ */
  /*  PAGE 2 — ABOUT, MISSION, VISION, STRENGTHS                       */
  /* ================================================================ */
  doc.addPage();
  let y = TOP + 3;

  font("bold", 8);
  color(STEEL);
  spaced("WHO WE ARE", M, y, 1.2);
  font("bold", 20);
  color(SLATE);
  doc.text("About Manvanta Essentials", M, y + 9);

  // about text beside the image
  const imgW = 70;
  const textW = CW - imgW - 7;
  const aboutTop = y + 17;
  font("normal", 9.5);
  color(SLATE);
  let ay = paragraph(ABOUT[0], M, aboutTop, textW, 4.6);
  ay = paragraph(ABOUT[1], M, ay + 2, textW, 4.6);
  const imgH = Math.max(30, ay - aboutTop + 1);
  coverImage(assets.about, M + textW + 7, aboutTop - 3.6, imgW, imgH, 4);
  y = Math.max(ay, aboutTop - 3.6 + imgH) + 5;

  // mission & vision
  const cardW = (CW - 5) / 2;
  font("normal", 9);
  const mvLines = Math.max(
    (doc.splitTextToSize(MISSION, cardW - 14) as string[]).length,
    (doc.splitTextToSize(VISION, cardW - 14) as string[]).length,
  );
  const cardH = 17 + mvLines * 4.3;
  fill(PALE);
  doc.roundedRect(M, y, cardW, cardH, 4, 4, "F");
  fill(SLATE);
  doc.roundedRect(M + cardW + 5, y, cardW, cardH, 4, 4, "F");

  const cardText = (x: number, label: string, text: string, dark: boolean) => {
    fill(dark ? SKY : STEEL);
    doc.circle(x + 9, y + 8, 2.8, "F");
    fill(dark ? SLATE : PALE);
    doc.circle(x + 9, y + 8, 1.1, "F");
    font("bold", 7.5);
    color(dark ? MIST : STEEL);
    spaced(label, x + 14.5, y + 9.4, 1.1);
    font("normal", 9);
    color(dark ? "#FFFFFF" : SLATE);
    paragraph(text, x + 7, y + 16.5, cardW - 14, 4.3);
  };
  cardText(M, "OUR MISSION", MISSION, false);
  cardText(M + cardW + 5, "OUR VISION", VISION, true);
  y += cardH + 7;

  // promises
  font("bold", 8);
  color(STEEL);
  spaced("WHY MANVANTA", M, y, 1.2);
  font("bold", 15);
  color(SLATE);
  doc.text("Our strengths: seven commitments behind every order", M, y + 7.5);
  y += 12.5;

  const gapX = 4;
  const gapY = 3;
  const sw = (CW - gapX) / 2;
  const TXT = 8;
  const TLH = 3.55;
  const rowsN = Math.ceil(STRENGTHS.length / 2);
  // fit the grid into the space left above the footer
  const avail = H - 20 - y;
  const lineCount = (t: string) => {
    font("normal", TXT);
    return (doc.splitTextToSize(t, sw - 12) as string[]).length;
  };
  const rowH = Array.from({ length: rowsN }, (_, r) =>
    Math.max(...[0, 1].map((c) => (STRENGTHS[r * 2 + c] ? lineCount(STRENGTHS[r * 2 + c].text) : 0))) * TLH + 15,
  );
  const extra = Math.max(0, (avail - rowH.reduce((a, b) => a + b, 0) - gapY * (rowsN - 1)) / rowsN);
  STRENGTHS.forEach((s, i) => {
    const r = Math.floor(i / 2);
    const x = M + (i % 2) * (sw + gapX);
    const yy = y + rowH.slice(0, r).reduce((a, b) => a + b + extra + gapY, 0);
    const h = rowH[r] + extra;
    const dark = s.feature;
    if (dark) {
      fill(SLATE);
      doc.roundedRect(x, yy, sw, h, 3, 3, "F");
    } else {
      draw(MIST);
      doc.setLineWidth(0.35);
      doc.roundedRect(x, yy, sw, h, 3, 3, "S");
    }
    // faint big number
    font("bold", 30);
    color(dark ? "#4A5D70" : PALE);
    doc.text(String(i + 1).padStart(2, "0"), x + sw - 4, yy + 12, { align: "right" });
    fill(dark ? SKY : i % 2 ? MIST : SKY);
    doc.roundedRect(x + 5, yy + 4.5, 7.5, 7.5, 2, 2, "F");
    font("bold", 7.5);
    color(SLATE);
    doc.text(String(i + 1).padStart(2, "0"), x + 8.75, yy + 9.4, { align: "center" });
    font("bold", 10);
    color(dark ? "#FFFFFF" : SLATE);
    doc.text(s.title, x + 15.5, yy + 9.6);
    font("normal", TXT);
    color(dark ? MIST : MUTED);
    paragraph(s.text, x + 5, yy + 16.5, sw - 12, TLH);
  });

  /* ================================================================ */
  /*  PAGE 3+ — PRODUCTS                                                */
  /* ================================================================ */
  doc.addPage();
  const productsStart = doc.getNumberOfPages();
  y = TOP + 3;

  font("bold", 8);
  color(STEEL);
  spaced("PRODUCT RANGE", M, y, 1.2);
  font("bold", 20);
  color(SLATE);
  doc.text("Our Products", M, y + 9);
  font("normal", 9.5);
  color(SLATE);
  y = paragraph(
    `${ALL_ITEMS.length} ingredient grades across ${CATEGORIES.length} product families. Every grade lists its origin and the applications it is used in. Detailed specifications and documentation are available on request.`,
    M,
    y + 17,
    CW,
    4.6,
  );

  // family index (page numbers filled in once the tables are laid out)
  y += 3;
  const rows = Math.ceil(CATEGORIES.length / 2);
  const IDX_ROW = 6.8;
  const idxH = rows * IDX_ROW + 7;
  fill(PALE);
  doc.roundedRect(M, y, CW, idxH, 4, 4, "F");
  const idxY = y + 7.6;
  const idxColW = (CW - 12) / 2;
  y += idxH + 8;

  // legend
  font("normal", 8);
  color(MUTED);
  const legendY = y - 4;
  fill(STEEL);
  doc.circle(M + 1.8, legendY - 1, 1.8, "F");
  drawCheck(M + 1.8, legendY - 1, 1.8);
  doc.text("Used in this application", M + 5.5, legendY);
  fill(SKY);
  doc.roundedRect(M + 47, legendY - 3, 9, 3.8, 1.9, 1.9, "F");
  font("bold", 5.6);
  color(SLATE);
  doc.text("NEW", M + 51.5, legendY - 0.4, { align: "center" });
  font("normal", 8);
  color(MUTED);
  doc.text("New in our range", M + 58.5, legendY);
  y += 2;

  const familyPage: Record<string, number> = {};

  function drawCheck(cx: number, cy: number, r: number) {
    draw("#FFFFFF");
    doc.setLineWidth(r * 0.3);
    doc.setLineCap("round");
    doc.setLineJoin("round");
    doc.lines(
      [
        [r * 0.38, r * 0.38],
        [r * 0.7, -r * 0.78],
      ],
      cx - r * 0.5,
      cy + 0.02,
      [1, 1],
      "S",
      false,
    );
    doc.setLineCap("butt");
  }

  const familyHeader = (c: Category) => {
    const blockH = 18;
    if (y + blockH + 22 > H - 20) {
      doc.addPage();
      y = TOP;
    }
    familyPage[c.slug] = doc.getNumberOfPages();
    const img = assets.families[c.slug];
    if (img) coverImage(img, M, y, 18, 18, 3);
    const tx = M + 22;
    font("bold", 13);
    color(SLATE);
    doc.text(c.name, tx, y + 4.8);
    const nameW = doc.getTextWidth(c.name);
    // grade count chip
    font("bold", 6.8);
    const chip = `${c.items.length} GRADE${c.items.length === 1 ? "" : "S"}`;
    const chipW = doc.getTextWidth(chip) + 5 + 0.4 * (chip.length - 1);
    fill(MIST);
    doc.roundedRect(tx + nameW + 3, y + 0.9, chipW, 5, 2.5, 2.5, "F");
    color(SLATE);
    doc.text(chip, tx + nameW + 5.5, y + 4.4, { charSpace: 0.4 });

    font("normal", 8);
    color(MUTED);
    const summary = doc.splitTextToSize(c.summary, CW - 22) as string[];
    summary.slice(0, 2).forEach((l, i) => doc.text(l, tx, y + 9.6 + i * 3.6));
    const os = [...new Set(c.items.flatMap((i) => (i.origin ? i.origin.split(/,\s*/) : [])))];
    font("bold", 6.8);
    color(STEEL);
    const pText = `ORIGINS: ${(os.join(", ") || "On request").toUpperCase()}`;
    doc.text((doc.splitTextToSize(pText, CW - 22) as string[])[0], tx, y + 9.6 + Math.min(summary.length, 2) * 3.6 + 0.9, {
      charSpace: 0.2,
    });
    y += blockH + 2;
  };

  const COL = { product: 80, origin: 28, use: (CW - 80 - 28) / USES.length };
  const PAD = { top: 1.35, bottom: 1.35, left: 2.4, right: 2 };
  const NAME_SIZE = 8;
  const PURPOSE_SIZE = 6.8;

  for (const c of CATEGORIES) {
    familyHeader(c);

    type Meta = { item: Item; name: string[]; purpose: string[]; group?: string };
    const meta = new Map<number, Meta>();
    const body: string[][] = [];
    let last: string | undefined;

    for (const it of c.items) {
      const group = it.group && it.group !== last ? it.group.toUpperCase() : undefined;
      last = it.group;
      font("bold", NAME_SIZE);
      const name = doc.splitTextToSize(it.name, COL.product - PAD.left - PAD.right - (it.isNew ? 10 : 0)) as string[];
      font("normal", PURPOSE_SIZE);
      const purpose = it.purpose
        ? (doc.splitTextToSize(it.purpose, COL.product - PAD.left - PAD.right) as string[])
        : [];
      meta.set(body.length, { item: it, name, purpose, group });
      body.push([
        [...(group ? [" "] : []), ...name, ...purpose].join("\n"),
        it.origin ?? "-",
        ...USES.map(() => ""),
      ]);
    }

    autoTable(doc, {
      startY: y,
      margin: { top: TOP, bottom: 20, left: M, right: M },
      theme: "plain",
      head: [["Product", "Origin", ...USES.map((u) => USE_SHORT[u])]],
      body,
      rowPageBreak: "avoid",
      styles: {
        font: "helvetica",
        fontSize: NAME_SIZE,
        textColor: rgb(SLATE),
        cellPadding: PAD,
        valign: "middle",
        lineColor: rgb("#DCE9F6"),
        lineWidth: { bottom: 0.2 },
        overflow: "linebreak",
      },
      headStyles: {
        fillColor: rgb(SLATE),
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 7,
        cellPadding: { top: 2, bottom: 2, left: PAD.left, right: 1 },
        lineWidth: 0,
      },
      columnStyles: {
        0: { cellWidth: COL.product },
        1: { cellWidth: COL.origin, fontSize: 8, fontStyle: "bold" },
        ...Object.fromEntries(USES.map((_, i) => [i + 2, { cellWidth: COL.use, halign: "center" as const }])),
      },
      didParseCell: (d: CellHookData) => {
        if (d.section === "head" && d.column.index >= 2) {
          d.cell.styles.halign = "center";
          d.cell.styles.cellPadding = { top: 2, bottom: 2, left: 0.3, right: 0.3 };
          d.cell.styles.fontSize = 6.6;
        }
        if (d.section === "body" && meta.has(d.row.index)) {
          const m = meta.get(d.row.index)!;
          const zebra = [...meta.keys()].indexOf(d.row.index) % 2 === 1;
          d.cell.styles.fillColor = zebra ? rgb(ZEBRA) : [255, 255, 255];
          if (d.column.index === 0) {
            // keep the height, draw the mixed styles ourselves
            d.cell.text = [...(m.group ? [" "] : []), ...m.name, ...m.purpose].map(() => " ");
          }
          if (m.group) {
            d.cell.styles.cellPadding = { ...PAD, top: PAD.top + 1 };
          }
        }
      },
      didDrawCell: (d: CellHookData) => {
        if (d.section !== "body" || !meta.has(d.row.index)) return;
        const m = meta.get(d.row.index)!;
        const { x, y: cy, width, height } = d.cell;
        if (m.group && d.row.index > 0) {
          draw(MIST);
          doc.setLineWidth(0.5);
          doc.line(x, cy, x + width, cy);
        }
        if (d.column.index === 0) {
          const lh = NAME_SIZE * 0.3528 * 1.15;
          const gh = m.group ? lh + 0.6 : 0;
          const total = gh + m.name.length * lh + m.purpose.length * PURPOSE_SIZE * 0.3528 * 1.2;
          let ty2 = cy + (height - total) / 2 + NAME_SIZE * 0.3528 * 0.82;
          if (m.group) {
            font("bold", 6.2);
            color(STEEL);
            doc.text(m.group, x + PAD.left, ty2 - 0.4, { charSpace: 0.35 });
            ty2 += gh;
          }
          font("bold", NAME_SIZE);
          color(SLATE);
          m.name.forEach((l, i) => {
            doc.text(l, x + PAD.left, ty2);
            if (m.item.isNew && i === m.name.length - 1) {
              const bx = x + PAD.left + doc.getTextWidth(l) + 1.8;
              fill(SKY);
              doc.roundedRect(bx, ty2 - 2.9, 8.6, 3.6, 1.8, 1.8, "F");
              font("bold", 5.4);
              doc.text("NEW", bx + 4.3, ty2 - 0.45, { align: "center" });
              font("bold", NAME_SIZE);
            }
            ty2 += lh;
          });
          font("normal", PURPOSE_SIZE);
          color(MUTED);
          m.purpose.forEach((l) => {
            ty2 += 0.2;
            doc.text(l, x + PAD.left, ty2);
            ty2 += PURPOSE_SIZE * 0.3528 * 1.2;
          });
        }
        if (d.column.index >= 2) {
          const use = USES[d.column.index - 2];
          const ccx = x + width / 2;
          const ccy = cy + height / 2;
          if (m.item.uses.includes(use)) {
            fill(STEEL);
            doc.circle(ccx, ccy, 1.65, "F");
            drawCheck(ccx, ccy, 1.65);
          } else {
            fill(MIST);
            doc.circle(ccx, ccy, 0.45, "F");
          }
        }
      },
    });

    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 7;
  }

  // fill the family index now that page numbers are known
  doc.setPage(productsStart);
  CATEGORIES.forEach((c, i) => {
    const col = i < rows ? 0 : 1;
    const row = i % rows;
    const x = M + 6 + col * idxColW;
    const yy = idxY + row * IDX_ROW;
    const right = x + idxColW - 6;
    font("bold", 9);
    color(SLATE);
    doc.text(c.name, x, yy);
    const nameEnd = x + doc.getTextWidth(c.name) + 2;
    font("normal", 8);
    color(MUTED);
    const meta = `${c.items.length} grade${c.items.length === 1 ? "" : "s"}  ·  p. ${familyPage[c.slug]}`;
    doc.text(meta, right, yy, { align: "right" });
    const metaStart = right - doc.getTextWidth(meta) - 2;
    draw(MIST);
    doc.setLineWidth(0.3);
    doc.setLineDashPattern([0.4, 1], 0);
    doc.line(nameEnd, yy - 0.6, metaStart, yy - 0.6);
    doc.setLineDashPattern([], 0);
    doc.link(x, yy - 4.5, idxColW - 6, 6.5, { pageNumber: familyPage[c.slug] });
  });

  /* ================================================================ */
  /*  LAST PAGE — CONTACT                                              */
  /* ================================================================ */
  doc.addPage();
  const lastPage = doc.getNumberOfPages();
  fill(SLATE);
  doc.rect(0, 0, W, H, "F");
  opacity(0.18);
  fill(STEEL);
  doc.circle(W - 10, 20, 70, "F");
  doc.circle(10, H - 10, 50, "F");
  opacity(1);
  draw(STEEL);
  doc.setLineWidth(0.5);
  doc.circle(W / 2, 74, 36, "S");

  fill("#FFFFFF");
  doc.circle(W / 2, 74, 29, "F");
  const sealW = 40;
  doc.addImage(
    assets.seal.data,
    "PNG",
    W / 2 - sealW / 2,
    74 - (sealW * assets.seal.h) / assets.seal.w / 2,
    sealW,
    (sealW * assets.seal.h) / assets.seal.w,
    undefined,
    "FAST",
  );

  font("bold", 25);
  color("#FFFFFF");
  doc.text("Let's work together", W / 2, 132, { align: "center" });
  font("normal", 11);
  color(MIST);
  doc.text("Tell us what you are making and we will help you find the right ingredient.", W / 2, 141, {
    align: "center",
  });

  // contact card
  const cy0 = 156;
  const cardHt = 77;
  fill("#FFFFFF");
  doc.roundedRect(M + 8, cy0, CW - 16, cardHt, 5, 5, "F");
  const cx0 = M + 18;
  font("bold", 8);
  color(STEEL);
  spaced("REQUEST A QUOTE", cx0, cy0 + 13, 1.2);
  font("bold", 17);
  color(SLATE);
  doc.text(CONTACT.name, cx0, cy0 + 23);
  font("normal", 9.5);
  color(MUTED);
  doc.text(CONTACT.brand, cx0, cy0 + 29);

  const lines: [string, string[]][] = [
    ["Email", [CONTACT.email]],
    ["Phone", [CONTACT.phone]],
    ["Website", [site]],
    ["Office", [...CONTACT.addressLines]],
  ];
  lines.forEach(([k, v], i) => {
    const ly = cy0 + 41 + i * 8;
    font("bold", 7.5);
    color(STEEL);
    spaced(k.toUpperCase(), cx0, ly, 0.6);
    font("normal", 10);
    color(SLATE);
    v.forEach((t, j) => doc.text((doc.splitTextToSize(t, 74) as string[])[0], cx0 + 20, ly + j * 4.6));
  });
  doc.link(cx0 + 20, cy0 + 61, 70, 10, { url: CONTACT.mapsHref });
  doc.link(cx0 + 20, cy0 + 37, 70, 6, { url: `mailto:${CONTACT.email}` });
  doc.link(cx0 + 20, cy0 + 45, 70, 6, { url: CONTACT.phoneHref });
  doc.link(cx0 + 20, cy0 + 53, 70, 6, { url: siteUrl });

  // QR to the website
  const qs = 38;
  const qx = W - M - 18 - qs;
  fill(PALE);
  doc.roundedRect(qx - 4, cy0 + 9, qs + 8, qs + 16, 4, 4, "F");
  doc.addImage(assets.qr, "PNG", qx, cy0 + 13, qs, qs);
  font("bold", 6.8);
  color(SLATE);
  spaced("SCAN TO VISIT", qx + qs / 2, cy0 + qs + 20, 0.6, "center");

  font("bold", 12);
  color("#FFFFFF");
  doc.text("Trusted ingredients. Reliable partners.", W / 2, 250, { align: "center" });
  font("bold", 7);
  color(MIST);
  spaced("FOOD INGREDIENTS, CHEMICALS & POWDERS ACROSS INDIA", W / 2, 258, 0.8, "center");
  const footLogoW = 46;
  // logo needs a light surface to stay true to the artwork
  fill("#FFFFFF");
  doc.roundedRect(W / 2 - footLogoW / 2 - 5, 266, footLogoW + 10, logoH(footLogoW) + 6, 3, 3, "F");
  doc.addImage(assets.logo.data, "PNG", W / 2 - footLogoW / 2, 269, footLogoW, logoH(footLogoW), undefined, "FAST");

  /* ================================================================ */
  /*  Running header + footer on inner pages                           */
  /* ================================================================ */
  for (let p = 2; p < lastPage; p++) {
    doc.setPage(p);
    const hw = 36;
    doc.addImage(assets.logo.data, "PNG", M, 10, hw, logoH(hw), undefined, "FAST");
    font("bold", 7);
    color(STEEL);
    spaced(p < productsStart ? "ABOUT US" : "PRODUCTS", W - M, 18.5, 1.1, "right");
    draw(MIST);
    doc.setLineWidth(0.3);
    doc.line(M, 25, W - M, 25);

    doc.line(M, H - 15, W - M, H - 15);
    font("normal", 7.5);
    color(MUTED);
    doc.text(`${CONTACT.brand}  ·  Product Catalogue ${YEAR}`, M, H - 9.5);
    doc.text(`${CONTACT.email}  ·  ${CONTACT.phone}  ·  ${site}`, W - M - 10, H - 9.5, { align: "right" });
    font("bold", 8);
    color(SLATE);
    doc.text(String(p).padStart(2, "0"), W - M, H - 9.5, { align: "right" });
  }

  return doc;
}

/* ------------------------------------------------------------------ */
/*  Browser download                                                     */
/* ------------------------------------------------------------------ */

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Loads an image, optionally downsized and re-encoded as JPEG to keep the PDF small. */
async function pdfImage(src: string, opts: { maxW?: number; jpeg?: boolean } = {}): Promise<PdfImage> {
  const img = await loadImage(src);
  const scale = Math.min(1, (opts.maxW ?? img.naturalWidth) / img.naturalWidth);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  if (opts.jpeg) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);
  return {
    data: canvas.toDataURL(opts.jpeg ? "image/jpeg" : "image/png", 0.86),
    w,
    h,
    format: opts.jpeg ? "JPEG" : "PNG",
  };
}

export async function downloadCatalogPdf(siteUrl: string) {
  const [{ jsPDF }, { autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
  const [logo, seal, about, qr, ...fams] = await Promise.all([
    pdfImage("/images/manvanta-logo.png", { maxW: 1000 }),
    pdfImage("/images/manvanta-seal.png", { maxW: 400 }),
    pdfImage("/images/about_bowls.png", { maxW: 1400, jpeg: true }),
    QRCode.toDataURL(siteUrl, { errorCorrectionLevel: "M", margin: 0, width: 600, color: { dark: SLATE, light: PALE } }),
    ...CATEGORIES.map((c) => pdfImage(c.image, { maxW: 520, jpeg: true })),
  ]);
  const families = Object.fromEntries(CATEGORIES.map((c, i) => [c.slug, fams[i]]));
  const doc = buildCatalog(jsPDF, autoTable, { logo, seal, about, qr, families }, siteUrl);
  doc.save(`Manvanta-Essentials-Product-Catalogue-${YEAR}.pdf`);
}
