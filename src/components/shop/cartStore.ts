import { useSyncExternalStore } from "react";
import { cartReducer, parseCart, type CartAction, type CartLine } from "@/lib/cart";

// The cart lives outside React and is saved to sessionStorage, so it survives moving between
// the landing page and checkout, and a page refresh, but is forgotten when the tab is closed.
// Components read it with useSyncExternalStore: the server and first render see an empty cart,
// then React swaps in the saved one without a hydration mismatch.

const STORAGE_KEY = "evenfall-cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let lines: CartLine[] | null = null;

function read(): CartLine[] {
  if (lines === null) {
    try {
      lines = parseCart(sessionStorage.getItem(STORAGE_KEY));
    } catch {
      lines = EMPTY; // Storage can be blocked, for example in some private browsing modes.
    }
  }
  return lines;
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot: read,
  getServerSnapshot: () => EMPTY,
  dispatch(action: CartAction) {
    lines = cartReducer(read(), action);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Keep working in memory if storage is unavailable.
    }
    listeners.forEach((listener) => listener());
  },
};

const noop = () => () => {};

/** False during the server render and hydration, true once the saved cart can be read. */
export function useHasLoaded(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}
