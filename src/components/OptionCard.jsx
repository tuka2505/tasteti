// src/components/OptionCard.jsx
import React from "react";
import "./OptionCard.css";

export default function OptionCard({ option, isSelected, onClick, name, letter }) {
  return (
    <label className={`option-card${isSelected ? " option-card--selected" : ""}`}>
      <input
        type="radio"
        name={name}
        value={option.id}
        checked={isSelected}
        onChange={onClick}
        className="option-card__input"
      />
      <span className="option-card__letter" aria-hidden="true">{letter}</span>
      <span className="option-card__label">{option.label}</span>
      <span className="option-card__arrow" aria-hidden="true">→</span>
    </label>
  );
}
