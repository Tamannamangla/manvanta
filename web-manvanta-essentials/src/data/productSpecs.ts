/**
 * "Specifications and ordering" table on every product page, built only from the catalogue entry,
 * the product note and the owner's ordering terms. Shared by the page and the prerendered HTML.
 * Relative imports only (used by vite.config.ts).
 */
import { ORDER_TERMS, itemLabel, type Category, type Item } from "./products";
import type { ProductDetail } from "./productDetails";
import { insOf } from "./keywords";
import { getProductNote } from "./productNotes";

export function specTableRows(item: Item & { category: Category }, detail: ProductDetail | undefined): [string, string][] {
  const note = getProductNote(item.id);
  const ins = insOf(item);
  const rows: [string, string][] = [
    ["Product", itemLabel(item)],
    ["Product family", item.group ? `${item.category.name} · ${item.group}` : item.category.name],
  ];
  if (ins) rows.push(["INS number", `INS ${ins}`]);
  if (note?.hsn) rows.push(["HSN code", note.hsn]);
  rows.push(["Grade", item.grade ?? "Food grade"]);
  if (item.form) rows.push(["Form", item.form]);
  if (item.purity) rows.push(["Purity", item.purity]);
  rows.push(["Origin", item.origin ?? "Confirmed with your quotation"]);
  rows.push(["Pack size", item.pack ?? "Confirmed with your quotation"]);
  rows.push(...(note?.specRows ?? []));
  rows.push([
    "Specifications",
    detail?.specs?.length
      ? "Typical values listed on this page; COA provided with quotation"
      : "Specifications on request – COA provided with quotation",
  ]);
  rows.push(["Documents", item.documents?.length ? `${item.documents.join(", ")} on request` : "COA, TDS and MSDS on request"]);
  rows.push(["Order quantity", ORDER_TERMS.quantity]);
  rows.push(["Dispatch", ORDER_TERMS.dispatch]);
  rows.push(["Delivery", ORDER_TERMS.delivery]);
  return rows;
}
