// src/App.jsx
import React, { useState, useEffect } from "react";
import { questions } from "./data/questions.js";
import { computeResult } from "./logic/scoring.js";
import StartScreen from "./components/StartScreen.jsx";
import QuizScreen from "./components/QuizScreen.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";

const TOTAL = questions.length; // 10

function makeEmptyAnswers() {
  return Array(TOTAL).fill(null);
}

function App() {
  const [step, setStep] = useState("start"); // "start" | "quiz" | "loading" | "result"
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(makeEmptyAnswers);
  const [result, setResult] = useState(null);

  // ---- Start → Quiz ----
  function handleStart() {
    setAnswers(makeEmptyAnswers());
    setCurrentIndex(0);
    setStep("quiz");
  }

  // ---- Quiz: select option ----
  function handleSelect(option) {
    const next = [...answers];
    next[currentIndex] = option;
    setAnswers(next);

    if (currentIndex === TOTAL - 1) {
      // Validate: all answered (guard)
      const allAnswered = next.every((a) => a !== null);
      if (!allAnswered) return;
      setStep("loading");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  // ---- Quiz: go back ----
  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  }

  // ---- Loading → Result (timer with cleanup) ----
  useEffect(() => {
    if (step !== "loading") return;
    let cancelled = false;
    const tid = setTimeout(() => {
      if (cancelled) return;
      const computed = computeResult(answers);
      setResult(computed);
      setStep("result");
    }, 1400);
    return () => {
      cancelled = true;
      clearTimeout(tid);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // ---- Result → Start (reset) ----
  function handleRestart() {
    setResult(null);
    setAnswers(makeEmptyAnswers());
    setCurrentIndex(0);
    setStep("start");
  }

  // ---- Render ----
  if (step === "start") {
    return <StartScreen onStart={handleStart} />;
  }

  if (step === "quiz") {
    const question = questions[currentIndex];
    return (
      <QuizScreen
        question={question}
        currentIndex={currentIndex}
        total={TOTAL}
        currentAnswer={answers[currentIndex]}
        onSelect={handleSelect}
        onPrev={handlePrev}
      />
    );
  }

  if (step === "loading") {
    return <LoadingScreen />;
  }

  if (step === "result" && result) {
    return <ResultScreen result={result} onRestart={handleRestart} />;
  }

  // Fallback
  return <StartScreen onStart={handleStart} />;
}

export default App;
