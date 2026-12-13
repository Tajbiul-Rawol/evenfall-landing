"use client";

import { BagIcon } from "@/components/icons";
import { useShop } from "./ShopProvider";

export function CartButton() {
  const { count, open } = useShop();

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
    >
      <BagIcon className="size-5" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-moon text-[11px] font-semibold text-night-950 tabular-nums">
          {count}
        </span>
      )}
    </button>
  );
}
