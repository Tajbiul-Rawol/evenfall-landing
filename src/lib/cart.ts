import { priceCents, type Selection } from "./pricing.ts";

export type CartLine = Selection & { key: string; quantity: number };

export type CartAction =
  | { type: "add"; selection: Selection }
  | { type: "setQuantity"; key: string; quantity: number }
  | { type: "remove"; key: string };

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
  }
}

export function subtotalCents(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + priceCents(line) * line.quantity, 0);
}

export function itemCount(lines: CartLine[]): number {
  return lines.reduce((count, line) => count + line.quantity, 0);
}
