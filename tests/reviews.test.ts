import { test } from "node:test";
import assert from "node:assert/strict";
import { averageRating, ratingBreakdown, reviews, type Review } from "../src/lib/reviews.ts";

const sample = (rating: Review["rating"]): Review => ({
  name: "Test",
  rating,
  title: "",
  text: "",
  topic: "Taste",
  pack: "",
});

test("average rating is rounded to one decimal place", () => {
  assert.equal(averageRating([sample(5), sample(4), sample(4)]), 4.3);
});

test("breakdown lists every star level from 5 down to 1", () => {
  assert.deepEqual(
    ratingBreakdown([sample(5), sample(5), sample(4), sample(1)]).map((row) => row.percent),
    [50, 25, 0, 0, 25],
  );
});

test("the page's sample reviews add up to roughly 100%", () => {
  const total = ratingBreakdown(reviews).reduce((sum, row) => sum + row.percent, 0);
  assert.ok(Math.abs(total - 100) <= 1);
});
