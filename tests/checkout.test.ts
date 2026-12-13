import { test } from "node:test";
import assert from "node:assert/strict";
import { EMPTY_FIELDS, gstIncludedCents, shippingCents, validateCheckout } from "../src/lib/checkout.ts";

const valid = {
  ...EMPTY_FIELDS,
  email: "sam@example.com",
  firstName: "Sam",
  lastName: "Lee",
  address: "12 Moon St",
  suburb: "Fitzroy",
  state: "VIC",
  postcode: "3065",
};

test("standard shipping is charged under the free-shipping threshold", () => {
  assert.equal(shippingCents("standard", 11999), 995);
});

test("standard shipping is free from the threshold up", () => {
  assert.equal(shippingCents("standard", 12000), 0);
});

test("express shipping is always charged", () => {
  assert.equal(shippingCents("express", 50000), 1495);
});

test("GST is one eleventh of a GST-inclusive total", () => {
  assert.equal(gstIncludedCents(11000), 1000);
  assert.equal(gstIncludedCents(8968), 815);
});

test("a complete form has no errors", () => {
  assert.deepEqual(validateCheckout(valid), {});
});

test("an empty form flags every required field", () => {
  assert.deepEqual(Object.keys(validateCheckout(EMPTY_FIELDS)).sort(), [
    "address",
    "email",
    "firstName",
    "lastName",
    "postcode",
    "state",
    "suburb",
  ]);
});

test("email, postcode, state and phone formats are checked", () => {
  const errors = validateCheckout({ ...valid, email: "sam@", postcode: "306", state: "XX", phone: "12" });
  assert.deepEqual(Object.keys(errors).sort(), ["email", "phone", "postcode", "state"]);
});

test("a formatted Australian phone number is accepted", () => {
  assert.deepEqual(validateCheckout({ ...valid, phone: "+61 (0)412 345-678" }), {});
});
