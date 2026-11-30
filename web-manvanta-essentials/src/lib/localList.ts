import { useSyncExternalStore } from "react";

/**
 * A small list kept in the visitor's browser (localStorage), shared by every component
 * through a window event. The server always sees an empty list, so nothing about it is
 * rendered into the page HTML or creates new addresses.
 */
export function createLocalList<T>(key: string, max = 50) {
  const EVENT = `${key}:change`;
  const EMPTY: T[] = [];
  let cacheRaw: string | null = null;
  let cache: T[] = EMPTY;

  const read = (): T[] => {
    if (typeof window === "undefined") return EMPTY;
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(key);
    } catch {
      return cache;
    }
    if (raw === cacheRaw) return cache;
    cacheRaw = raw;
    try {
      const v = raw ? (JSON.parse(raw) as unknown) : [];
      cache = Array.isArray(v) ? (v as T[]).slice(0, max) : EMPTY;
    } catch {
      cache = EMPTY;
    }
    return cache;
  };

  const write = (list: T[]) => {
    const next = list.slice(0, max);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Private mode or full storage: keep the list for this page view only.
      cacheRaw = JSON.stringify(next);
      cache = next;
    }
    window.dispatchEvent(new Event(EVENT));
  };

  const subscribe = (cb: () => void) => {
    const onStorage = (e: StorageEvent) => e.key === key && cb();
    window.addEventListener(EVENT, cb);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT, cb);
      window.removeEventListener("storage", onStorage);
    };
  };

  const useList = () => useSyncExternalStore(subscribe, read, () => EMPTY);

  return { read, write, useList, max };
}
