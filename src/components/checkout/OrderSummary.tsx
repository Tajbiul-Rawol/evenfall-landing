import Link from "next/link";
import { Crescent } from "@/components/Logo";
import type { CartLine } from "@/lib/cart";
import { gstIncludedCents } from "@/lib/checkout";
import { describeSelection, formatAud, fullPriceCents, priceCents } from "@/lib/pricing";

type OrderSummaryProps = {
  lines: CartLine[];
  shippingCents: number;
  shippingLabel: string;
  /** Show an "Edit" link back to the shop (hidden once the order is placed). */
  editable?: boolean;
};

export function OrderSummary({ lines, shippingCents, shippingLabel, editable = false }: OrderSummaryProps) {
  const subtotal = lines.reduce((sum, line) => sum + priceCents(line) * line.quantity, 0);
  const savings = lines.reduce((sum, line) => sum + (fullPriceCents(line.pack) - priceCents(line)) * line.quantity, 0);
  const total = subtotal + shippingCents;
  const hasSubscription = lines.some((line) => line.purchase === "subscribe");

  return (
    <section
      aria-labelledby="summary-title"
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-b from-night-800 to-night-950 p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(closest-side,rgba(139,124,255,0.22),transparent)]"
      />
      <div className="relative">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="summary-title" className="font-display text-3xl text-white">
            Order summary
          </h2>
          {editable && (
            <Link
              href="/#shop"
              className="text-sm text-violet-200 underline-offset-4 hover:text-white hover:underline"
            >
              Edit
            </Link>
          )}
        </div>

        <ul className="mt-6 divide-y divide-white/10">
          {lines.map((line) => (
            <li key={line.key} className="flex items-center gap-4 py-4">
              <div className="relative grid size-16 shrink-0 place-items-center rounded-2xl border border-white/10 bg-night-800 bg-[radial-gradient(circle_at_50%_35%,rgba(139,124,255,0.35),transparent_70%)]">
                <Crescent className="size-7 text-moon" />
                <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-moon text-xs font-semibold text-night-950 tabular-nums">
                  <span className="sr-only">Quantity </span>
                  {line.quantity}
                </span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">Evenfall Night Recovery</p>
                <p className="mt-0.5 text-sm text-zinc-400">{describeSelection(line)}</p>
              </div>
              <p className="font-medium text-white tabular-nums">{formatAud(priceCents(line) * line.quantity)}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-2 space-y-3 border-t border-white/10 pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-zinc-400">Subtotal</dt>
            <dd className="text-white tabular-nums">{formatAud(subtotal)}</dd>
          </div>
          {savings > 0 && (
            <div className="flex justify-between">
              <dt className="text-zinc-400">You save</dt>
              <dd className="text-violet-200 tabular-nums">{formatAud(savings)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-zinc-400">Shipping · {shippingLabel}</dt>
            <dd className="text-white tabular-nums">{shippingCents === 0 ? "Free" : formatAud(shippingCents)}</dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-white/10 pt-4">
            <dt className="font-medium text-white">Total</dt>
            <dd className="font-display text-4xl text-white tabular-nums">{formatAud(total)}</dd>
          </div>
          <p className="text-right text-xs text-zinc-400">Includes {formatAud(gstIncludedCents(total))} GST</p>
        </dl>

        {hasSubscription && (
          <p className="mt-5 rounded-2xl border border-violet-300/20 bg-violet-300/[0.06] px-4 py-3 text-sm leading-relaxed text-violet-100">
            Subscription jars arrive on the schedule you picked. Skip, change or cancel any time.
          </p>
        )}
      </div>
    </section>
  );
}
