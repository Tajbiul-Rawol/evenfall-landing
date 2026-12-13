"use client";

import { createContext, use, useMemo, useState, useSyncExternalStore } from "react";
import { itemCount, subtotalCents, type CartLine } from "@/lib/cart";
import type { Selection } from "@/lib/pricing";
import { cartStore } from "./cartStore";

const { dispatch } = cartStore;

type Shop = {
  /** The option currently picked in the offer section (shared with the phone buy bar). */
  selection: Selection;
  setSelection: (selection: Selection) => void;
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  add: (selection: Selection) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const ShopContext = createContext<Shop | null>(null);

export function useShop(): Shop {
  const shop = use(ShopContext);
  if (!shop) throw new Error("useShop must be used inside <ShopProvider>");
  return shop;
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [selection, setSelection] = useState<Selection>({ purchase: "subscribe", pack: 2, every: 30 });
  const lines = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const shop = useMemo<Shop>(
    () => ({
      selection,
      setSelection,
      lines,
      count: itemCount(lines),
      subtotalCents: subtotalCents(lines),
      add: (picked) => {
        dispatch({ type: "add", selection: picked });
        setIsOpen(true);
      },
      setQuantity: (key, quantity) => dispatch({ type: "setQuantity", key, quantity }),
      remove: (key) => dispatch({ type: "remove", key }),
      clear: () => dispatch({ type: "clear" }),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    [selection, lines, isOpen],
  );

  return <ShopContext value={shop}>{children}</ShopContext>;
}
