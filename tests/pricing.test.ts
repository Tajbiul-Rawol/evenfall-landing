import { test } from "node:test";
import assert from "node:assert/strict";
import {
  describeSelection,
  formatAud,
  freeShippingGapCents,
  perServingCents,
  priceCents,
} from "../src/lib/pricing.ts";

test("one jar bought once is full price", () => {
  assert.equal(priceCents({ purchase: "once", pack: 1 }), 5900);
});

test("a subscription takes 20% off", () => {
  assert.equal(priceCents({ purchase: "subscribe", pack: 1 }), 4720);
});

test("pack and subscription discounts stack", () => {
  assert.equal(priceCents({ purchase: "once", pack: 2 }), 11210);
  assert.equal(priceCents({ purchase: "once", pack: 3 }), 15930);
  assert.equal(priceCents({ purchase: "subscribe", pack: 3 }), 12744);
});

test("price per serving is rounded to the nearest cent", () => {
  assert.equal(perServingCents({ purchase: "subscribe", pack: 2 }), 149);
  assert.equal(perServingCents({ purchase: "once", pack: 1 }), 197);
});

test("free shipping gap never goes below zero", () => {
  assert.equal(freeShippingGapCents(11210), 790);
  assert.equal(freeShippingGapCents(12744), 0);
});

test("formats Australian dollars", () => {
  assert.equal(formatAud(8968), "$89.68");
});

test("describes a selection in plain words", () => {
  assert.equal(describeSelection({ purchase: "subscribe", pack: 2, every: 60 }), "2 jars · every 60 days");
  assert.equal(describeSelection({ purchase: "once", pack: 1, every: 30 }), "1 jar · one-time purchase");
});
