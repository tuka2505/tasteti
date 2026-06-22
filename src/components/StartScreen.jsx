// src/components/StartScreen.jsx
import React, { useEffect, useState } from "react";
import PillButton from "./PillButton.jsx";
import "./StartScreen.css";

const MARQUEE_KEYWORDS = [
  "QUIET LUXURY",
  "OLD MONEY",
  "TECH MINIMAL",
  "WORKWEAR",
  "AVANT-GARDE",
  "ROMANTIC RETRO",
  "HYPE STREET",
  "GRUNGE VINTAGE",
];

// 3-step service flow, illustrated. Images live in /public/illust.
const FLOW_STEPS = [
  { src: "/illust/flow-1-answer.png", label: "질문에 답하기" },
  { src: "/illust/flow-2-analyze.png", label: "취향 분석" },
  { src: "/illust/flow-3-result.png", label: "결과 확인" },
];

export default function StartScreen({ onStart }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMouse({ x, y });
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="start-screen">
      {/* Floating gradient blobs */}
      <div className="start-blobs" aria-hidden="true">
        <div
          className="start-blob start-blob--coral"
          style={{ transform: `translate(${mouse.x}px, ${mouse.y}px)` }}
        />
        <div
          className="start-blob start-blob--blue"
          style={{ transform: `translate(${-mouse.x}px, ${-mouse.y}px)` }}
        />
        <div
          className="start-blob start-blob--purple"
          style={{ transform: `translate(${mouse.x * 0.6}px, ${-mouse.y * 0.6}px)` }}
        />
      </div>

      {/* Subtle grid texture */}
      <div className="start-grid" aria-hidden="true" />

      {/* Top nav row */}
      <header className="start-top fade-in">
        <span className="start-logo">
          <span className="start-logo__dot" />
          TasteTI
        </span>
        <span className="badge-new">BETA · 2026</span>
      </header>

      <main className="start-main">
        <div className="container start-container">
          <span
            className="t-caption start-eyebrow fade-in-up"
            style={{ animationDelay: "60ms" }}
          >
            FASHION × DESIGN TASTE DIAGNOSIS
          </span>

          <h1 className="start-hero fade-in-up" style={{ animationDelay: "180ms" }}>
            <span className="start-hero__line1 wordmark-shimmer">TasteTI</span>
            <span className="start-hero__line2 t-hero">
              <span className="start-hero__phrase">나도 몰랐던 나의 숨은 취향,</span>
              <span className="start-hero__phrase">
                <em className="start-hero__em">단 10문항.</em>
              </span>
            </span>
          </h1>

          <p
            className="t-subtitle start-sub fade-in-up"
            style={{ animationDelay: "320ms" }}
          >
            나만의 패션 취향이 궁금하다면? 10개의 질문에 답하면
            나에게 꼭 맞는 취향 유형과 추천 브랜드를 알려드릴게요.
          </p>

          {/* Stats strip — adds substance & sets expectation */}
          <ul
            className="start-stats fade-in-up"
            style={{ animationDelay: "380ms" }}
            aria-label="TasteTI 한눈에 보기"
          >
            <li className="start-stats__item">
              <span className="start-stats__num">8</span>
              <span className="start-stats__label">취향 유형</span>
            </li>
            <li className="start-stats__sep" aria-hidden="true" />
            <li className="start-stats__item">
              <span className="start-stats__num">30<small>+</small></span>
              <span className="start-stats__label">큐레이션 브랜드</span>
            </li>
            <li className="start-stats__sep" aria-hidden="true" />
            <li className="start-stats__item">
              <span className="start-stats__num">90<small>초</small></span>
              <span className="start-stats__label">진단 소요</span>
            </li>
          </ul>

          {/* Service flow — 3 illustrated steps */}
          <ol
            className="start-flow fade-in-up"
            style={{ animationDelay: "410ms" }}
            aria-label="이용 방법 3단계"
          >
            {FLOW_STEPS.map((step, i) => (
              <li key={step.src} className="start-flow__step">
                <span className="start-flow__media">
                  <img
                    src={step.src}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.visibility = "hidden";
                    }}
                  />
                  <span className="start-flow__num" aria-hidden="true">
                    {i + 1}
                  </span>
                </span>
                <span className="start-flow__label">{step.label}</span>
              </li>
            ))}
          </ol>

          <div
            className="start-cta-wrap fade-in-up"
            style={{ animationDelay: "440ms" }}
          >
            <PillButton variant="primary" onClick={onStart}>
              <span className="start-cta-text">테스트 시작하기</span>
              <span className="start-cta-arrow" aria-hidden="true">→</span>
            </PillButton>
            <span className="t-caption start-cta-meta">무료 · 회원가입 없음 · 결과 공유 가능</span>
          </div>

          {/* Scroll hint indicator */}
          <div className="start-scroll-hint fade-in" style={{ animationDelay: "800ms" }} aria-hidden="true">
            <span className="start-scroll-hint__line" />
            <span className="start-scroll-hint__label">SCROLL ↓</span>
          </div>
        </div>
      </main>

      {/* Marquee strip */}
      <div className="start-marquee" aria-hidden="true">
        <div className="start-marquee__track">
          {[...MARQUEE_KEYWORDS, ...MARQUEE_KEYWORDS].map((kw, i) => (
            <span key={i} className="start-marquee__item">
              <span className="start-marquee__star">✦</span>
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
