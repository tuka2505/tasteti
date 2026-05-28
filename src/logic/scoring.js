// src/logic/scoring.js
import { types } from "../data/types.js";

const AXES = ["M", "E", "T", "L", "C"];
const FALLBACK = { M: "-", E: "-", T: "+" }; // tiebreaker final defaults

export function computeResult(selectedOptions) {
  // selectedOptions: array of option objects (length 10), each may be null — skip nulls
  const axisScores = { M: 0, E: 0, T: 0, L: 0, C: 0 };

  for (const opt of selectedOptions) {
    if (!opt || !opt.scores) continue;
    for (const axis of AXES) {
      if (typeof opt.scores[axis] === "number") {
        axisScores[axis] += opt.scores[axis];
      }
    }
  }

  const sign = (axis) => {
    const v = axisScores[axis];
    if (v > 0) return "+";
    if (v < 0) return "-";
    // Tiebreaker: traverse answers in reverse, use first non-zero for this axis
    for (let i = selectedOptions.length - 1; i >= 0; i--) {
      const s = selectedOptions[i]?.scores?.[axis];
      if (typeof s === "number" && s !== 0) return s > 0 ? "+" : "-";
    }
    return FALLBACK[axis] ?? "-";
  };

  const key = `${sign("M")},${sign("E")},${sign("T")}`;
  let type = types[key];

  // Defensive guard: if key not found, use FALLBACK combination
  if (!type) {
    const fallbackKey = `${FALLBACK.M ?? "-"},${FALLBACK.E ?? "-"},${FALLBACK.T ?? "+"}`;
    type = types[fallbackKey] ?? Object.values(types)[0];
  }

  // L axis: choose brand list
  let base =
    axisScores.L >= 0 ? [...(type.brandsHigh ?? [])] : [...(type.brandsDaily ?? [])];

  // C axis: weighted reorder
  const weight =
    axisScores.C > 0
      ? type.colorful ?? []
      : axisScores.C < 0
      ? type.neutral ?? []
      : [];

  const promoted = weight.filter((b) => base.includes(b));
  const rest = base.filter((b) => !promoted.includes(b));

  // Deduplicate and limit to 6
  const displayBrands = [...promoted, ...rest]
    .filter((b, i, a) => a.indexOf(b) === i)
    .slice(0, 6);

  return { type, displayBrands, axisScores, key };
}
