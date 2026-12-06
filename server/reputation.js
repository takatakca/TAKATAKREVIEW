// Pure reputation calculations; provider completeness must be verified server-side.
export function analyzeRatings(
  reviews,
  { complete = false, total = null, rating = null } = {},
) {
  if (
    !Array.isArray(reviews) ||
    reviews.some(
      (r) => !Number.isInteger(r.rating) || r.rating < 1 || r.rating > 5,
    )
  )
    throw new TypeError("Invalid ratings");
  if (
    complete &&
    (!Number.isInteger(total) ||
      total !== reviews.length ||
      new Set(reviews.map((r) => r.externalId)).size !== total ||
      reviews.some((r) => !r.externalId))
  )
    throw new Error("Incomplete or duplicate review data");
  const negative = reviews.filter((r) => r.rating <= 2);
  const retained = reviews.filter((r) => r.rating > 2);
  const mean = (rows) =>
    rows.length
      ? rows.reduce((sum, r) => sum + r.rating, 0) / rows.length
      : null;
  return {
    coverage: complete ? "complete" : "sample",
    total,
    rating: complete ? mean(reviews) : rating,
    observedNegativeCount: negative.length,
    negativeCount: complete ? negative.length : null,
    adjustedRating: complete ? mean(retained) : null,
    negative,
  };
}
export function revenueSimulation({
  views,
  deterredPercent,
  conversionPercent,
  customerValue,
}) {
  if (
    ![views, deterredPercent, conversionPercent, customerValue].every(
      Number.isFinite,
    ) ||
    views < 0 ||
    customerValue < 0 ||
    deterredPercent < 0 ||
    deterredPercent > 100 ||
    conversionPercent < 0 ||
    conversionPercent > 100
  )
    throw new RangeError("Invalid simulation inputs");
  const monthly =
    ((views * deterredPercent) / 100) *
    (conversionPercent / 100) *
    customerValue;
  if (!Number.isFinite(monthly * 12))
    throw new RangeError("Simulation overflow");
  return { monthly, annual: monthly * 12, label: "Simulation indicative" };
}
