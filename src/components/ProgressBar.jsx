// src/components/ProgressBar.jsx
import React from "react";
import "./ProgressBar.css";

/**
 * ProgressBar with clickable step dots.
 * A step is clickable when it's at or before the last answered question.
 */
export default function ProgressBar({ current, total, answers, onJumpTo }) {
  const pct = (current / total) * 100;

  let maxReachable = current - 1;
  if (Array.isArray(answers)) {
    const firstUnanswered = answers.findIndex((a) => a === null);
    const lastAnswered = firstUnanswered === -1 ? total - 1 : firstUnanswered - 1;
    maxReachable = Math.max(current - 1, lastAnswered);
  }

  function handleDotClick(i) {
    if (!onJumpTo) return;
    if (i > maxReachable) return;
    onJumpTo(i);
  }

  return (
    <div className="progress-bar-wrap">
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
        <div className="progress-bar-dots" role="tablist" aria-label="질문 단계 이동">
          {Array.from({ length: total }).map((_, i) => {
            const stepNum = i + 1;
            const isCurrent = stepNum === current;
            const isDone = Array.isArray(answers) ? answers[i] !== null : stepNum < current;
            const isClickable = i <= maxReachable && !!onJumpTo;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`질문 ${stepNum}${isDone ? " (답변 완료)" : ""}`}
                disabled={!isClickable}
                tabIndex={isClickable ? 0 : -1}
                className={[
                  "progress-bar-dot",
                  isCurrent && "is-current",
                  isDone && "is-done",
                  isClickable && "is-clickable",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => handleDotClick(i)}
              >
                <span className="progress-bar-dot__inner" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
      <span className="progress-bar-label t-caption">{current} / {total}</span>
    </div>
  );
}
