import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeRatings, revenueSimulation } from "../server/reputation.js";
const reviews = [
  { externalId: "a", rating: 1 },
  { externalId: "b", rating: 2 },
  { externalId: "c", rating: 5 },
];
test("sample never claims complete negative count", () => {
  const a = analyzeRatings(reviews, { total: 100, rating: 4.2 });
  assert.equal(a.negativeCount, null);
  assert.equal(a.adjustedRating, null);
  assert.equal(a.observedNegativeCount, 2);
});
test("complete ratings use exact individual stars", () => {
  const a = analyzeRatings(reviews, { complete: true, total: 3 });
  assert.equal(a.negativeCount, 2);
  assert.equal(a.adjustedRating, 5);
});
test("incomplete or duplicate data rejected", () => {
  assert.throws(() => analyzeRatings(reviews, { complete: true, total: 4 }));
  assert.throws(() =>
    analyzeRatings([reviews[0], reviews[0]], { complete: true, total: 2 }),
  );
});
test("simulation and validation", () => {
  assert.equal(
    revenueSimulation({
      views: 3000,
      deterredPercent: 5,
      conversionPercent: 10,
      customerValue: 75,
    }).annual,
    13500,
  );
  assert.throws(() =>
    revenueSimulation({
      views: 3000,
      deterredPercent: 101,
      conversionPercent: 10,
      customerValue: 75,
    }),
  );
});
