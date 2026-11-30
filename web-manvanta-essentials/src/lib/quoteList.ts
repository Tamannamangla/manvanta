import { getItem } from "@/data/products";
import { createLocalList } from "./localList";
import { track } from "./track";

export interface QuoteListLine {
  id: string;
  grade: string;
  qty: string;
}

const store = createLocalList<QuoteListLine>("manvanta.quoteList.v1", 30);
const OPEN = "manvanta.quoteList:open";

export const useQuoteList = store.useList;

export function inQuoteList(id: string) {
  return store.read().some((l) => l.id === id);
}

export function addToQuoteList(id: string, from = "button") {
  const it = getItem(id);
  if (!it || inQuoteList(id)) return false;
  store.write([...store.read(), { id: it.id, grade: "", qty: "" }]);
  track("add_to_quote", { item_id: it.id, item_name: it.name, item_category: it.category.name, from });
  return true;
}

export function removeFromQuoteList(id: string) {
  store.write(store.read().filter((l) => l.id !== id));
}

export function updateQuoteLine(id: string, patch: Partial<Omit<QuoteListLine, "id">>) {
  store.write(store.read().map((l) => (l.id === id ? { ...l, ...patch } : l)));
}

export function clearQuoteList() {
  store.write([]);
}

export function openQuoteList() {
  window.dispatchEvent(new Event(OPEN));
}

export function onOpenQuoteList(cb: () => void) {
  window.addEventListener(OPEN, cb);
  return () => window.removeEventListener(OPEN, cb);
}
