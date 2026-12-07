/**
 * Meta length audit: lists every page whose meta description is under 120 or over 160
 * characters, and every title over 65 characters. Run: bun scripts/check-meta-lengths.ts
 */
import { prerenderPages } from "../src/data/seoPages";

type Row = { path: string; title: string; description: string };

const rows: Row[] = prerenderPages().map((p) => ({
  path: p.meta.path,
  title: p.meta.title,
  description: p.meta.description,
}));

const shortDesc = rows.filter((r) => r.description.length < 120);
const longDesc = rows.filter((r) => r.description.length > 160);
const longTitle = rows.filter((r) => r.title.length > 65);

console.log(`pages: ${rows.length}`);
console.log(`\n== descriptions under 120 chars (${shortDesc.length}) ==`);
for (const r of shortDesc) console.log(`${r.description.length}\t${r.path}\t${r.description}`);
console.log(`\n== descriptions over 160 chars (${longDesc.length}) ==`);
for (const r of longDesc) console.log(`${r.description.length}\t${r.path}\t${r.description}`);
console.log(`\n== titles over 65 chars (${longTitle.length}) ==`);
for (const r of longTitle) console.log(`${r.title.length}\t${r.path}\t${r.title}`);
