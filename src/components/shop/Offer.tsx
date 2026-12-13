"use client";

import { CheckIcon } from "@/components/icons";
import { ProductArt } from "@/components/ProductArt";
import {
  PACKS,
  PACK_DISCOUNT,
  SUBSCRIBE_DISCOUNT,
  formatAud,
  fullPriceCents,
  perServingCents,
  priceCents,
  type Frequency,
  type Purchase,
} from "@/lib/pricing";
import { useShop } from "./ShopProvider";

const purchaseOptions: { value: Purchase; title: string; note: string; badge?: string }[] = [
  {
    value: "subscribe",
    title: `Subscribe and save ${SUBSCRIBE_DISCOUNT * 100}%`,
    note: "Skip or cancel anytime",
    badge: "Most popular",
  },
  { value: "once", title: "One-time purchase", note: "No commitment" },
];

const stats = [
  ["30", "servings"],
  ["0 g", "added sugar"],
  ["100%", "plant-based"],
];

const perks = ["Free shipping over $120", "Skip or cancel anytime", "30-night promise"];

// Each option is a real radio input (hidden), so keyboards and screen readers work as normal.
export const optionCard =
  "group relative flex cursor-pointer rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25 has-checked:border-violet-300/70 has-checked:bg-violet-300/[0.08] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-violet-300";

export function RadioDot() {
  return (
    <span className="mt-0.5 mr-3 grid size-5 shrink-0 place-items-center rounded-full border border-white/25 transition group-has-checked:border-violet-300">
      <span className="size-2.5 rounded-full bg-violet-300 opacity-0 transition group-has-checked:opacity-100" />
    </span>
  );
}

export function Offer() {
  const { selection, setSelection, add } = useShop();
  const total = priceCents(selection);
  const full = fullPriceCents(selection.pack);
  const saving = full - total;

  return (
    <section id="shop" aria-labelledby="shop-title" className="relative">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-32">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-b from-night-800 to-night-950 p-8 sm:p-12 lg:sticky lg:top-24 lg:self-start">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(closest-side,rgba(139,124,255,0.35),transparent)]"
          />
          <ProductArt id="shop" className="relative mx-auto h-72 w-auto sm:h-96" />
          <dl className="relative mt-10 grid grid-cols-3 divide-x divide-white/10 text-center">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse px-2">
                <dt className="mt-1 text-xs text-zinc-400">{label}</dt>
                <dd className="font-display text-3xl text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">Launch offer</p>
          <h2 id="shop-title" className="mt-3 font-display text-5xl leading-none text-white sm:text-6xl">
            Evenfall Night Recovery
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-zinc-400">
            Wild berry flavour. Stir one scoop into warm water about 30 minutes before bed. Each jar holds 30
            servings.
          </p>

          <fieldset className="mt-10">
            <legend className="text-sm font-medium text-white">How would you like it?</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {purchaseOptions.map((option) => (
                <label key={option.value} className={optionCard}>
                  <input
                    type="radio"
                    name="purchase"
                    value={option.value}
                    checked={selection.purchase === option.value}
                    onChange={() => setSelection({ ...selection, purchase: option.value })}
                    className="sr-only"
                  />
                  <RadioDot />
                  <span>
                    <span className="block font-medium text-white">{option.title}</span>
                    <span className="mt-1 block text-sm text-zinc-400">{option.note}</span>
                  </span>
                  {option.badge && (
                    <span className="absolute -top-2.5 right-4 rounded-full bg-moon px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-night-950 uppercase">
                      {option.badge}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-sm font-medium text-white">Choose your pack</legend>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {PACKS.map((pack) => {
                const option = { ...selection, pack };
                return (
                  <label key={pack} className={`${optionCard} flex-col`}>
                    <input
                      type="radio"
                      name="pack"
                      value={pack}
                      checked={selection.pack === pack}
                      onChange={() => setSelection(option)}
                      className="sr-only"
                    />
                    <span className="font-display text-4xl leading-none text-white">{pack}</span>
                    <span className="mt-1 text-sm text-zinc-300">{pack === 1 ? "jar" : "jars"}</span>
                    <span className="mt-4 text-sm font-medium text-white tabular-nums">
                      {formatAud(perServingCents(option))}
                      <span className="font-normal text-zinc-400"> /serving</span>
                    </span>
                    {PACK_DISCOUNT[pack] > 0 && (
                      <span className="mt-1 text-xs text-violet-200">Extra {PACK_DISCOUNT[pack] * 100}% off</span>
                    )}
                    {pack === 3 && (
                      <span className="absolute -top-2.5 right-3 rounded-full bg-violet-300 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-night-950 uppercase">
                        Best value
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {selection.purchase === "subscribe" && (
            <div className="mt-8 flex items-center gap-3">
              <label htmlFor="every" className="text-sm font-medium text-white">
                Deliver every
              </label>
              <select
                id="every"
                value={selection.every}
                onChange={(event) => setSelection({ ...selection, every: Number(event.target.value) as Frequency })}
                className="rounded-full border border-white/15 bg-night-800 px-4 py-2 text-sm text-white"
              >
                <option value={30}>30 days</option>
                <option value={60}>60 days</option>
              </select>
            </div>
          )}

          <div className="mt-10" aria-live="polite">
            <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
              <p className="text-4xl font-semibold tracking-tight text-white tabular-nums">{formatAud(total)}</p>
              {saving > 0 && (
                <>
                  <p className="pb-1 text-lg text-zinc-400 tabular-nums">
                    <span className="sr-only">Was </span>
                    <s>{formatAud(full)}</s>
                  </p>
                  <p className="mb-1.5 rounded-full bg-violet-300/15 px-3 py-1 text-xs font-medium text-violet-200">
                    You save {formatAud(saving)}
                  </p>
                </>
              )}
            </div>
            <p className="mt-2 text-sm text-zinc-400">
              {formatAud(perServingCents(selection))} per serving
              {selection.purchase === "subscribe" ? `, delivered every ${selection.every} days` : ""}
            </p>
          </div>

          <button
            id="add-to-cart"
            type="button"
            onClick={() => add(selection)}
            className="mt-6 w-full rounded-full bg-white py-4 text-base font-semibold text-night-950 shadow-[0_0_48px_-8px_rgba(139,124,255,0.7)] transition hover:bg-violet-100 active:scale-[0.99]"
          >
            Add to cart · {formatAud(total)}
          </button>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <CheckIcon className="size-4 shrink-0 text-violet-300" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
