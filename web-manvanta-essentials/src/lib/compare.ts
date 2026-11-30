import { getItem } from "@/data/products";
import { createLocalList } from "./localList";

export const COMPARE_MAX = 3;
const store = createLocalList<string>("manvanta.compare.v1", COMPARE_MAX);
const OPEN = "manvanta.compare:open";

export const useCompare = store.useList;

/** Adds or removes a grade. Returns false when the list is already full. */
export function toggleCompare(id: string) {
  const list = store.read();
  if (list.includes(id)) {
    store.write(list.filter((x) => x !== id));
    return true;
  }
  if (!getItem(id)) return true;
  if (list.length >= COMPARE_MAX) return false;
  store.write([...list, id]);
  return true;
}

export function removeFromCompare(id: string) {
  store.write(store.read().filter((x) => x !== id));
}

export function clearCompare() {
  store.write([]);
}

export function openCompare() {
  window.dispatchEvent(new Event(OPEN));
}

export function onOpenCompare(cb: () => void) {
  window.addEventListener(OPEN, cb);
  return () => window.removeEventListener(OPEN, cb);
}
