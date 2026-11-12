/**
 * Renders the product catalogue PDF outside the browser, for visual checks.
 * Usage: bun --tsconfig-override=tsconfig.app.json scripts/render-catalog.ts <out.pdf>
 * Needs ImageMagick (`magick`) to downsize images like the browser does.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import QRCode from "qrcode";
import { CATEGORIES, CONTACT } from "../src/data/products";
import { buildCatalog, type PdfImage } from "../src/lib/catalogPdf";

const out = process.argv[2] ?? join(tmpdir(), "catalog.pdf");
const work = mkdtempSync(join(process.env.TMPDIR ?? tmpdir(), "catalog-"));
const pub = join(import.meta.dir, "..", "public");

function img(src: string, maxW: number, jpeg: boolean): PdfImage {
  const dest = join(work, `${src.replace(/\W+/g, "_")}.${jpeg ? "jpg" : "png"}`);
  const args = [join(pub, src), "-resize", `${maxW}x>`];
  if (jpeg) args.push("-background", "white", "-flatten", "-quality", "86");
  execFileSync("magick", [...args, dest]);
  const [w, h] = execFileSync("magick", ["identify", "-format", "%w %h", dest]).toString().split(" ").map(Number);
  return { data: `data:image/${jpeg ? "jpeg" : "png"};base64,${readFileSync(dest).toString("base64")}`, w, h, format: jpeg ? "JPEG" : "PNG" };
}

const site = CONTACT.websiteHref;
const doc = buildCatalog(
  jsPDF,
  autoTable,
  {
    logo: img("/images/manvanta-logo.png", 1000, false),
    seal: img("/images/manvanta-seal.png", 400, false),
    about: img("/images/about_bowls.png", 1400, true),
    qr: await QRCode.toDataURL(site, { margin: 0, width: 600, color: { dark: "#384959", light: "#EEF6FE" } }),
    families: Object.fromEntries(CATEGORIES.map((c) => [c.slug, img(c.image, 520, true)])),
  },
  site,
);
writeFileSync(out, Buffer.from(doc.output("arraybuffer")));
console.log(`Wrote ${out} (${doc.getNumberOfPages()} pages)`);
