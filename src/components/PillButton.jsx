// src/components/PillButton.jsx
import React from "react";
import "./PillButton.css";

export default function PillButton({ variant = "primary", onClick, children, disabled = false, type = "button" }) {
  return (
    <button
      type={type}
      className={`pill-btn pill-btn--${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
