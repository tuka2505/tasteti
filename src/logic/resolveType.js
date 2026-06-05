// src/logic/resolveType.js
// Helper used when arriving at /r/:typeId without quiz answers.
// We can't infer the L/C axes, so we pick the "high-tier" list and the
// curated colorful/neutral set as a sensible default presentation.

export function getTypeBrandsForResult(type, max = 6) {
  if (!type) return [];
  const high = Array.isArray(type.brandsHigh) ? type.brandsHigh : [];
  // Slightly prefer neutral picks for the default (visiting a shared link)
  // because they're the safest representation of each type.
  const neutral = Array.isArray(type.neutral) ? type.neutral : [];
  const promoted = neutral.filter((b) => high.includes(b));
  const rest = high.filter((b) => !promoted.includes(b));
  return [...promoted, ...rest]
    .filter((b, i, a) => a.indexOf(b) === i)
    .slice(0, max);
}
