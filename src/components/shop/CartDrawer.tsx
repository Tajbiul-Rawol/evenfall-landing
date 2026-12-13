"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { Crescent } from "@/components/Logo";
import { MAX_QUANTITY } from "@/lib/cart";
import {
  FREE_SHIPPING_CENTS,
  describeSelection,
  formatAud,
  freeShippingGapCents,
  fullPriceCents,
  priceCents,
} from "@/lib/pricing";
import { useShop } from "./ShopProvider";

// Built on the native <dialog> element: it traps focus, closes with Esc
// and makes the rest of the page inert while open.
export function CartDrawer() {
  const { lines, isOpen, close, setQuantity, remove, subtotalCents } = useShop();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [triedCheckout, setTriedCheckout] = useState(false);

  // Keep the dialog in step with the cart's open state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const gap = freeShippingGapCents(subtotalCents);
  const progress = Math.min(100, Math.round((subtotalCents / FREE_SHIPPING_CENTS) * 100));
  const savings = lines.reduce((sum, line) => sum + (fullPriceCents(line.pack) - priceCents(line)) * line.quantity, 0);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onClose={() => {
        setTriedCheckout(false);
        close();
      }}
      // A click on the dimmed backdrop lands on the dialog itself, so close the cart.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="drawer my-0 mr-0 ml-auto h-dvh max-h-none w-full max-w-md border-l border-white/10 bg-night-900 p-0 text-zinc-100 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 id="cart-title" className="font-display text-3xl text-white">
            Your cart
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="grid size-9 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        {lines.length > 0 && (
          <div className="border-b border-white/10 px-6 py-4">
            <p className="text-sm text-zinc-300" aria-live="polite">
              {gap > 0 ? (
                <>
                  You&apos;re <span className="font-semibold text-white">{formatAud(gap)}</span> away from free
                  shipping
                </>
              ) : (
                <>
                  You&apos;ve unlocked <span className="font-semibold text-moon">free shipping</span>
                </>
              )}
            </p>
            <div
              role="progressbar"
              aria-label="Progress towards free shipping"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-linear-to-r from-violet-400 to-moon transition-[width] duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Crescent className="size-10 text-zinc-600" />
              <p className="mt-4 text-white">Your cart is empty.</p>
              <a
                href="#shop"
                onClick={close}
                className="mt-5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Shop the launch
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {lines.map((line) => {
                const label = describeSelection(line);
                return (
                  <li key={line.key} className="flex gap-4 py-5">
                    <div className="grid size-20 shrink-0 place-items-center rounded-2xl border border-white/10 bg-night-800 bg-[radial-gradient(circle_at_50%_35%,rgba(139,124,255,0.35),transparent_70%)]">
                      <Crescent className="size-8 text-moon" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <div>
                          <p className="font-medium text-white">Evenfall Night Recovery</p>
                          <p className="mt-0.5 text-sm text-zinc-400">{label}</p>
                        </div>
                        <p className="font-medium text-white tabular-nums">
                          {formatAud(priceCents(line) * line.quantity)}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center rounded-full border border-white/10">
                          <button
                            type="button"
                            onClick={() => setQuantity(line.key, line.quantity - 1)}
                            aria-label={`Decrease quantity of ${label}`}
                            className="grid size-8 place-items-center rounded-full text-zinc-300 hover:text-white"
                          >
                            <MinusIcon className="size-4" />
                          </button>
                          <span className="w-6 text-center text-sm tabular-nums" aria-label="Quantity">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity(line.key, line.quantity + 1)}
                            disabled={line.quantity >= MAX_QUANTITY}
                            aria-label={`Increase quantity of ${label}`}
                            className="grid size-8 place-items-center rounded-full text-zinc-300 hover:text-white disabled:opacity-30"
                          >
                            <PlusIcon className="size-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(line.key)}
                          className="text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-white/10 px-6 py-6">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-zinc-400">Subtotal</dt>
                <dd className="font-semibold text-white tabular-nums">{formatAud(subtotalCents)}</dd>
              </div>
              {savings > 0 && (
                <div className="flex justify-between">
                  <dt className="text-zinc-400">You save</dt>
                  <dd className="text-violet-200 tabular-nums">{formatAud(savings)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-zinc-400">Shipping</dt>
                <dd className="text-white">{gap > 0 ? "Calculated at checkout" : "Free"}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => setTriedCheckout(true)}
              className="mt-5 w-full rounded-full bg-white py-4 font-semibold text-night-950 transition hover:bg-violet-100"
            >
              Checkout
            </button>
            <p className="mt-3 min-h-5 text-center text-sm text-zinc-400" aria-live="polite">
              {triedCheckout ? "Checkout is switched off in this demo." : ""}
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}
