/**
 * One-off (2026-11-13): moved the confidential product → supplier mapping out of the public
 * catalogue and into the private enquiry server (web-manvanta-enquiry-api/suppliers.ts).
 * It ran once while src/data/products.ts still carried `principal`; after that the website
 * holds no supplier names. To add or change a supplier now, edit
 * web-manvanta-enquiry-api/suppliers.ts directly and redeploy that server.
 *
 * Usage (only on an old copy of products.ts that still has principals):
 *   bun web-manvanta-essentials/scripts/extract-suppliers.ts
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ALL_ITEMS } from "../src/data/products";

type WithPrincipal = { id: string; principal?: string };
const rows = (ALL_ITEMS as WithPrincipal[]).filter((i) => i.principal);
if (!rows.length) throw new Error("products.ts no longer has principals; edit the server's suppliers.ts instead");

const body = rows.map((i) => `  ${JSON.stringify(i.id)}: ${JSON.stringify(i.principal)},`).join("\n");
const out = `// PRIVATE: product id -> manufacturer / principal. Server-only; never import this from the website.
// Generated on 2026-11-13 by web-manvanta-essentials/scripts/extract-suppliers.ts, now edited by hand.
export const SUPPLIERS: Record<string, string> = {
${body}
};
`;
const target = fileURLToPath(new URL("../../web-manvanta-enquiry-api/suppliers.ts", import.meta.url));
writeFileSync(target, out);
console.log(`Wrote ${rows.length} suppliers to ${target}`);
