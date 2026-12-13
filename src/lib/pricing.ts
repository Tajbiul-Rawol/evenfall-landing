// All money is kept in whole cents, so totals never pick up floating-point rounding errors.

export type Purchase = "subscribe" | "once";
export type Pack = 1 | 2 | 3;
export type Frequency = 30 | 60;
export type Selection = { purchase: Purchase; pack: Pack; every: Frequency };

export const JAR_PRICE_CENTS = 5900;
export const SERVINGS_PER_JAR = 30;
export const SUBSCRIBE_DISCOUNT = 0.2;
export const PACK_DISCOUNT: Record<Pack, number> = { 1: 0, 2: 0.05, 3: 0.1 };
export const FREE_SHIPPING_CENTS = 12000;
export const PACKS: Pack[] = [1, 2, 3];

/** Price before any discount. */
export function fullPriceCents(pack: Pack): number {
  return JAR_PRICE_CENTS * pack;
}

/** Price after the pack discount and, for subscriptions, the subscription discount. */
export function priceCents({ purchase, pack }: Pick<Selection, "purchase" | "pack">): number {
  const subscription = purchase === "subscribe" ? 1 - SUBSCRIBE_DISCOUNT : 1;
  return Math.round(fullPriceCents(pack) * (1 - PACK_DISCOUNT[pack]) * subscription);
}

export function perServingCents(selection: Pick<Selection, "purchase" | "pack">): number {
  return Math.round(priceCents(selection) / (SERVINGS_PER_JAR * selection.pack));
}

/** How much more the customer needs to spend for free shipping (0 once they qualify). */
export function freeShippingGapCents(subtotalCents: number): number {
  return Math.max(0, FREE_SHIPPING_CENTS - subtotalCents);
}

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" });

export function formatAud(cents: number): string {
  return aud.format(cents / 100);
}

export function describeSelection({ purchase, pack, every }: Selection): string {
  const jars = `${pack} ${pack === 1 ? "jar" : "jars"}`;
  return purchase === "subscribe" ? `${jars} · every ${every} days` : `${jars} · one-time purchase`;
}
