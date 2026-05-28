// src/components/BrandCard.jsx
import React from "react";
import { brandInitials, brandGradient } from "../logic/brandLogo.js";
import { resolveBrand } from "../data/brandNames.js";
import "./BrandCard.css";

export default function BrandCard({ name, index = 0 }) {
  const { en, ko } = resolveBrand(name);
  // Primary line: English when available (anchors international branding),
  // Secondary: Korean reading. If only one exists, show only that.
  const primary = en || ko;
  const secondary = en && ko && en !== ko ? ko : "";

  const initials = brandInitials(en || ko || name);
  const gradient = brandGradient(en || ko || name);

  return (
    <div className="brand-card" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="brand-card__logo" style={{ background: gradient }}>
        <span className="brand-card__initials">{initials}</span>
      </div>
      <div className="brand-card__meta">
        <span className="brand-card__rank">#{String(index + 1).padStart(2, "0")}</span>
        <span className="brand-card__name">{primary}</span>
        {secondary && <span className="brand-card__name-ko">{secondary}</span>}
      </div>
      <span className="brand-card__arrow" aria-hidden="true">↗</span>
    </div>
  );
}
