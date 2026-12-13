"use client";

import { useEffect, useState } from "react";
import { describeSelection, formatAud, priceCents } from "@/lib/pricing";
import { useShop } from "./ShopProvider";

// On phones, keep an Add to cart button within reach whenever the main ones are off screen.
export function MobileBuyBar() {
  const { selection, add } = useShop();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["hero-cta", "add-to-cart"].flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="region"
      aria-label="Quick add to cart"
      inert={!visible}
      className={`fixed inset-x-3 bottom-3 z-30 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-night-900/90 p-3 pl-4 shadow-2xl shadow-black/60 backdrop-blur-xl transition duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
      }`}
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-white">{describeSelection(selection)}</p>
        <p className="text-sm text-zinc-400 tabular-nums">{formatAud(priceCents(selection))}</p>
      </div>
      <button
        type="button"
        onClick={() => add(selection)}
        className="shrink-0 rounded-full bg-white px-5 py-3 text-sm font-semibold text-night-950 transition hover:bg-violet-100"
      >
        Add to cart
      </button>
    </div>
  );
}
