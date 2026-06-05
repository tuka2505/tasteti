// src/App.jsx
import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useParams,
  useSearchParams,
  Navigate,
} from "react-router-dom";

import { questions } from "./data/questions.js";
import { computeResult } from "./logic/scoring.js";
import { types } from "./data/types.js";
import { getTypeBrandsForResult } from "./logic/resolveType.js";

import StartScreen from "./components/StartScreen.jsx";
import QuizScreen from "./components/QuizScreen.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";
import MatchScreen from "./components/MatchScreen.jsx";

const TOTAL = questions.length; // 10

function makeEmptyAnswers() {
  return Array(TOTAL).fill(null);
}

/**
 * QuizFlow — owns the start/quiz/loading state machine.
 * On completion it navigates to /r/:typeId so the result has a shareable URL.
 */
function QuizFlow() {
  const navigate = useNavigate();

  const [step, setStep] = useState("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(makeEmptyAnswers);

  function handleStart() {
    setAnswers(makeEmptyAnswers());
    setCurrentIndex(0);
    setStep("quiz");
  }

  function handleSelect(option) {
    const next = [...answers];
    next[currentIndex] = option;
    setAnswers(next);

    if (currentIndex === TOTAL - 1) {
      const allAnswered = next.every((a) => a !== null);
      if (!allAnswered) return;
      setStep("loading");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  function handlePrev() {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  }

  function handleJumpTo(index) {
    if (index < 0 || index >= TOTAL) return;
    const lastAnsweredIdx = answers.findIndex((a) => a === null);
    const cap = lastAnsweredIdx === -1 ? TOTAL - 1 : lastAnsweredIdx;
    if (index > cap) return;
    setCurrentIndex(index);
  }

  function handleGoHome() {
    setAnswers(makeEmptyAnswers());
    setCurrentIndex(0);
    setStep("start");
  }

  useEffect(() => {
    if (step !== "loading") return;
    let cancelled = false;
    const tid = setTimeout(() => {
      if (cancelled) return;
      const computed = computeResult(answers);
      setStep("start");
      setAnswers(makeEmptyAnswers());
      setCurrentIndex(0);
      navigate(`/r/${computed.type.id}`, {
        state: { result: computed, fromQuiz: true },
      });
    }, 1400);
    return () => {
      cancelled = true;
      clearTimeout(tid);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  if (step === "start") return <StartScreen onStart={handleStart} />;
  if (step === "quiz") {
    const question = questions[currentIndex];
    return (
      <QuizScreen
        question={question}
        currentIndex={currentIndex}
        total={TOTAL}
        answers={answers}
        currentAnswer={answers[currentIndex]}
        onSelect={handleSelect}
        onPrev={handlePrev}
        onJumpTo={handleJumpTo}
        onGoHome={handleGoHome}
      />
    );
  }
  if (step === "loading") return <LoadingScreen />;
  return <StartScreen onStart={handleStart} />;
}

/**
 * ResultRoute — entry from /r/:typeId.
 * Uses location.state.result if arriving from quiz; otherwise builds a
 * default result from the type definition (shared link scenario).
 */
function ResultRoute() {
  const { typeId } = useParams();
  const navigate = useNavigate();

  const [resultState, setResultState] = useState(null);

  useEffect(() => {
    const state = window.history.state?.usr;
    if (state?.result && state.result.type?.id === typeId) {
      setResultState(state.result);
      return;
    }
    const type = Object.values(types).find((t) => t.id === typeId);
    if (!type) return;
    setResultState({
      type,
      displayBrands: getTypeBrandsForResult(type),
      axisScores: null,
      key: null,
    });
  }, [typeId]);

  const type = Object.values(types).find((t) => t.id === typeId);
  if (!type) return <Navigate to="/" replace />;
  if (!resultState) return <LoadingScreen />;

  return (
    <ResultScreen
      result={resultState}
      onRestart={() => navigate("/", { replace: true })}
    />
  );
}

/**
 * MatchRoute — /match?a=type1&b=type3
 */
function MatchRoute() {
  const [searchParams] = useSearchParams();
  const a = searchParams.get("a");
  const b = searchParams.get("b");

  const aValid = Object.values(types).some((t) => t.id === a);
  const bValid = Object.values(types).some((t) => t.id === b);

  if (!aValid || !bValid) return <MatchScreen />;
  return <MatchScreen aId={a} bId={b} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QuizFlow />} />
        <Route path="/r/:typeId" element={<ResultRoute />} />
        <Route path="/match" element={<MatchRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
