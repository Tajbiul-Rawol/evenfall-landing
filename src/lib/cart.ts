import { PACKS, priceCents, type Selection } from "./pricing.ts";

export type CartLine = Selection & { key: string; quantity: number };

export type CartAction =
  | { type: "add"; selection: Selection }
  | { type: "setQuantity"; key: string; quantity: number }
  | { type: "remove"; key: string }
  | { type: "clear" };

export const MAX_QUANTITY = 10;

/** Lines with the same pack, purchase type and delivery frequency are merged into one. */
export function lineKey({ purchase, pack, every }: Selection): string {
  return purchase === "subscribe" ? `${pack}-subscribe-${every}` : `${pack}-once`;
}

export function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "add": {
      const key = lineKey(action.selection);
      const existing = lines.find((line) => line.key === key);
      if (existing) {
        return lines.map((line) =>
          line.key === key ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) } : line,
        );
      }
      return [...lines, { ...action.selection, key, quantity: 1 }];
    }
    case "setQuantity":
      if (action.quantity < 1) return lines.filter((line) => line.key !== action.key);
      return lines.map((line) =>
        line.key === action.key ? { ...line, quantity: Math.min(action.quantity, MAX_QUANTITY) } : line,
      );
    case "remove":
      return lines.filter((line) => line.key !== action.key);
    case "clear":
      return [];
  }
}

export function subtotalCents(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + priceCents(line) * line.quantity, 0);
}

export function itemCount(lines: CartLine[]): number {
  return lines.reduce((count, line) => count + line.quantity, 0);
}

/**
 * Reads a cart saved as JSON (for example in sessionStorage). Anything that is not a valid line is
 * dropped, so a stale or edited value can never put a wrong price or quantity in the cart.
 */
export function parseCart(raw: string | null): CartLine[] {
  if (!raw) return [];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];

  return data.reduce<CartLine[]>((lines, item) => {
    const { purchase, pack, every, quantity } = (item ?? {}) as Record<string, unknown>;
    const valid =
      (purchase === "subscribe" || purchase === "once") &&
      PACKS.includes(pack as Selection["pack"]) &&
      (every === 30 || every === 60) &&
      Number.isInteger(quantity) &&
      (quantity as number) >= 1;
    if (!valid) return lines;
    const selection = { purchase, pack, every } as Selection;
    const key = lineKey(selection);
    if (lines.some((line) => line.key === key)) return lines;
    return [...lines, { ...selection, key, quantity: Math.min(quantity as number, MAX_QUANTITY) }];
  }, []);
}
