// src/components/QuizScreen.jsx
import React, { useEffect, useRef, useState } from "react";
import ProgressBar from "./ProgressBar.jsx";
import OptionCard from "./OptionCard.jsx";
import PillButton from "./PillButton.jsx";
import "./QuizScreen.css";

export default function QuizScreen({
  question,
  currentIndex,
  total,
  currentAnswer,
  onSelect,
  onPrev,
}) {
  const questionRef = useRef(null);
  const [transitioning, setTransitioning] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (questionRef.current) questionRef.current.focus();
    setTransitioning(false);
    setAnimKey((k) => k + 1);
  }, [currentIndex]);

  function handleSelect(option) {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => onSelect(option), 220);
  }

  return (
    <div className="quiz-screen">
      {/* Ambient corner blob */}
      <div className="quiz-ambient" aria-hidden="true">
        <div className="quiz-ambient__blob" />
      </div>

      {/* Top brand bar */}
      <header className="quiz-top">
        <span className="quiz-logo">
          <span className="quiz-logo__dot" />
          TasteTI
        </span>
        <span className="quiz-step-pill">
          Q{String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </header>

      <main className="quiz-main">
        <div className="container quiz-container" key={animKey}>
          <ProgressBar current={currentIndex + 1} total={total} />

          <div className="quiz-q-block">
            <span className="quiz-q-index" aria-hidden="true">
              {String(currentIndex + 1).padStart(2, "0")}
            </span>
            <h2
              ref={questionRef}
              tabIndex={-1}
              className="quiz-question fade-in-up"
            >
              {question.text}
            </h2>
          </div>

          <div
            className="quiz-options"
            role="group"
            aria-label={question.text}
          >
            {question.options.map((option, i) => (
              <div
                key={option.id}
                className="quiz-option-wrap fade-in-up"
                style={{ animationDelay: `${120 + i * 80}ms` }}
              >
                <OptionCard
                  option={option}
                  letter={String.fromCharCode(65 + i)}
                  isSelected={currentAnswer?.id === option.id}
                  onClick={() => handleSelect(option)}
                  name={`question-${question.id}`}
                />
              </div>
            ))}
          </div>

          <div className="quiz-nav">
            {currentIndex > 0 ? (
              <PillButton variant="tertiary" onClick={onPrev}>
                ← 이전
              </PillButton>
            ) : (
              <span />
            )}
            <span className="t-caption quiz-hint">
              선택하면 자동으로 다음 질문으로
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
