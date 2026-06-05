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
  answers,
  currentAnswer,
  onSelect,
  onPrev,
  onJumpTo,
  onGoHome,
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

  function handleHomeClick() {
    if (!onGoHome) return;
    // Only confirm if user has actually started answering
    const hasAnswered = Array.isArray(answers) && answers.some((a) => a !== null);
    if (hasAnswered) {
      const ok = window.confirm("처음으로 돌아가면 지금까지의 답변이 사라져요. 계속할까요?");
      if (!ok) return;
    }
    onGoHome();
  }

  return (
    <div className="quiz-screen">
      {/* Ambient corner blob */}
      <div className="quiz-ambient" aria-hidden="true">
        <div className="quiz-ambient__blob" />
      </div>

      {/* Top brand bar */}
      <header className="quiz-top">
        <button
          type="button"
          className="quiz-logo quiz-logo--btn"
          onClick={handleHomeClick}
          aria-label="처음 화면으로 돌아가기"
        >
          <span className="quiz-logo__dot" />
          TasteTI
        </button>

        <div className="quiz-top-right">
          <span className="quiz-step-pill">
            Q{String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="quiz-home-btn"
            onClick={handleHomeClick}
            aria-label="처음 화면으로 돌아가기"
            title="처음으로"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 11.5L12 4l9 7.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.5 10v9.5h4v-6h5v6h4V10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main className="quiz-main">
        <div className="container quiz-container" key={animKey}>
          <ProgressBar
            current={currentIndex + 1}
            total={total}
            answers={answers}
            onJumpTo={onJumpTo}
          />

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
              {currentAnswer
                ? "다른 보기를 누르면 답변이 바뀝니다"
                : "선택하면 자동으로 다음 질문으로"}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
