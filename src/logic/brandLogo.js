// src/logic/brandLogo.js
// Generate deterministic monogram + gradient per brand name.
// (Avoids copyrighted brand marks while giving each card a distinct visual identity.)

const PALETTE = [
  ["#181E25", "#2E3742"],
  ["#6B4DE6", "#8A6CFF"],
  ["#2B6CF6", "#3FC6F0"],
  ["#1640A8", "#2B6CF6"],
  ["#000000", "#6B4DE6"],
  ["#FF3C8E", "#FF7A5F"],
  ["#FF5A3C", "#FF3C8E"],
  ["#2E3742", "#FF5A3C"],
  ["#1B4FD0", "#3FC6F0"],
  ["#FF7A5F", "#FFB36B"],
  ["#56606C", "#9AA3AD"],
  ["#1B8A4B", "#3FC6F0"],
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

// Strip parenthetical Korean translations: "Andersson Bell(앤더슨벨)" -> "Andersson Bell"
// Then pick up to 2 leading characters across word boundaries.
export function brandInitials(name) {
  const cleaned = name.replace(/[()（）]/g, " ").trim();
  // Prefer the English/Latin portion if present.
  const latinMatch = cleaned.match(/[A-Za-z][A-Za-z0-9'.\-\s*]+/);
  const source = (latinMatch ? latinMatch[0] : cleaned).trim();
  const words = source.split(/[\s\-_/]+/).filter(Boolean);
  if (words.length === 0) return name.slice(0, 2).toUpperCase();
  if (words.length === 1) {
    const w = words[0];
    return (w[0] + (w[1] ?? "")).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function brandGradient(name) {
  const idx = hash(name) % PALETTE.length;
  const [a, b] = PALETTE[idx];
  return `linear-gradient(135deg, ${a} 0%, ${b} 100%)`;
}
