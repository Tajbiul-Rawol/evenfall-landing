import { test } from "node:test";
import assert from "node:assert/strict";
import { cartReducer, itemCount, parseCart, subtotalCents, type CartLine } from "../src/lib/cart.ts";
import type { Selection } from "../src/lib/pricing.ts";

const twoJarSubscription: Selection = { purchase: "subscribe", pack: 2, every: 30 };
const oneJarOnce: Selection = { purchase: "once", pack: 1, every: 30 };

function addAll(selections: Selection[]): CartLine[] {
  return selections.reduce<CartLine[]>((lines, selection) => cartReducer(lines, { type: "add", selection }), []);
}

test("adding the same option twice increases its quantity", () => {
  const cart = addAll([twoJarSubscription, twoJarSubscription]);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);
});

test("different options become separate lines", () => {
  const cart = addAll([twoJarSubscription, oneJarOnce]);
  assert.equal(cart.length, 2);
  assert.equal(itemCount(cart), 2);
});

test("a different delivery frequency is a separate line", () => {
  const cart = addAll([twoJarSubscription, { ...twoJarSubscription, every: 60 }]);
  assert.equal(cart.length, 2);
});

test("setting quantity to 0 removes the line", () => {
  const cart = addAll([oneJarOnce]);
  assert.deepEqual(cartReducer(cart, { type: "setQuantity", key: cart[0].key, quantity: 0 }), []);
});

test("quantity is capped at 10", () => {
  const cart = addAll([oneJarOnce]);
  const updated = cartReducer(cart, { type: "setQuantity", key: cart[0].key, quantity: 25 });
  assert.equal(updated[0].quantity, 10);
});

test("subtotal adds up every line", () => {
  const cart = addAll([twoJarSubscription, oneJarOnce, oneJarOnce]);
  assert.equal(subtotalCents(cart), 8968 + 5900 * 2);
});

test("clear empties the cart", () => {
  assert.deepEqual(cartReducer(addAll([oneJarOnce, twoJarSubscription]), { type: "clear" }), []);
});

test("a saved cart reads back the same", () => {
  const cart = addAll([twoJarSubscription, oneJarOnce, oneJarOnce]);
  assert.deepEqual(parseCart(JSON.stringify(cart)), cart);
});

test("a missing or broken saved cart reads as empty", () => {
  assert.deepEqual(parseCart(null), []);
  assert.deepEqual(parseCart("not json"), []);
  assert.deepEqual(parseCart('{"pack":1}'), []);
});

test("invalid saved lines are dropped and quantities are capped", () => {
  const saved = [
    { purchase: "once", pack: 1, every: 30, quantity: 50 },
    { purchase: "once", pack: 4, every: 30, quantity: 1 },
    { purchase: "subscribe", pack: 2, every: 45, quantity: 1 },
    { purchase: "once", pack: 2, every: 30, quantity: 0 },
    { purchase: "once", pack: 3, every: 30, quantity: 1.5 },
    null,
  ];
  assert.deepEqual(parseCart(JSON.stringify(saved)), [
    { purchase: "once", pack: 1, every: 30, key: "1-once", quantity: 10 },
  ]);
});
