// src/components/ProgressBar.jsx
import React from "react";
import "./ProgressBar.css";

export default function ProgressBar({ current, total }) {
  const pct = (current / total) * 100;
  return (
    <div className="progress-bar-wrap">
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-bar-label t-caption">{current} / {total}</span>
    </div>
  );
}
