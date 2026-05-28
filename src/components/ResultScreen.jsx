// src/components/ResultScreen.jsx
import React, { useRef } from "react";
import html2canvas from "html2canvas";
import BrandCard from "./BrandCard.jsx";
import PillButton from "./PillButton.jsx";
import "./ResultScreen.css";

export default function ResultScreen({ result, onRestart }) {
  const { type, displayBrands } = result;
  const captureRef = useRef(null);

  async function handleSaveImage() {
    if (!captureRef.current) return;
    try {
      const canvas = await html2canvas(captureRef.current, {
        useCORS: true,
        backgroundColor: "#FAFBFC",
        scale: 2,
      });
      const link = document.createElement("a");
      link.download = `tasteti-${type.id}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("html2canvas error:", err);
      alert("저장에 실패했어요. 스크린샷을 이용해 주세요.");
    }
  }

  const typeNumber = type.id.replace("type", "");

  // Build a meaningful, varied marquee instead of repeating the type name.
  const marqueeItems = [
    type.name,
    ...type.keywords,
    `TYPE ${typeNumber.padStart(2, "0")}`,
    "TasteTI",
    ...type.music.slice(0, 2),
  ];

  return (
    <div className="result-screen">
      {/* Top bar */}
      <header className="result-top">
        <span className="result-logo">
          <span className="result-logo__dot" />
          TasteTI
        </span>
        <span className="result-meta-pill">RESULT · {type.id.toUpperCase()}</span>
      </header>

      <div className="container result-container">
        {/* ===== Capture area ===== */}
        <div className="result-capture" ref={captureRef}>
          {/* Hero card */}
          <div
            className="result-hero-card fade-in-up"
            style={{ background: type.gradient }}
          >
            {/* Decorative floating shapes */}
            <div className="result-hero-deco" aria-hidden="true">
              <span className="result-hero-deco__ring" />
              <span className="result-hero-deco__dot result-hero-deco__dot--1" />
              <span className="result-hero-deco__dot result-hero-deco__dot--2" />
              <span className="result-hero-deco__star">✦</span>
            </div>

            <div className="result-hero-overlay" />

            <div className="result-hero-body">
              <div className="result-hero-meta">
                <span className="result-hero-number">{typeNumber.padStart(2, "0")}</span>
                <span className="result-hero-eyebrow">YOUR TASTE TYPE</span>
              </div>

              <h2 className="result-hero-name fade-in-up" style={{ animationDelay: "120ms" }}>
                {type.name}
              </h2>

              <p className="result-hero-tagline fade-in-up" style={{ animationDelay: "200ms" }}>
                {type.tagline}
              </p>

              <p className="result-hero-desc fade-in-up" style={{ animationDelay: "280ms" }}>
                {type.description}
              </p>

              {/* Keywords */}
              <div className="result-keywords fade-in-up" style={{ animationDelay: "360ms" }}>
                {type.keywords.map((kw) => (
                  <span key={kw} className="result-keyword-pill">
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom varied marquee inside the card */}
            <div className="result-hero-marquee" aria-hidden="true">
              <div className="result-hero-marquee__track">
                {Array.from({ length: 3 }).flatMap((_, loop) =>
                  marqueeItems.map((item, i) => (
                    <span key={`${loop}-${i}`} className="result-hero-marquee__item">
                      {item}
                      <span className="result-hero-marquee__sep">✦</span>
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Mood music */}
          <section className="result-section fade-in-up" style={{ animationDelay: "220ms" }}>
            <div className="result-section-head">
              <span className="result-section-num">01</span>
              <h3 className="result-section-title">무드 사운드</h3>
            </div>
            <div className="result-music-list">
              {type.music.map((m) => (
                <span key={m} className="result-music-pill">
                  <span className="result-music-pill__icon" aria-hidden="true">♪</span>
                  {m}
                </span>
              ))}
            </div>
          </section>

          {/* Brands */}
          <section className="result-section fade-in-up" style={{ animationDelay: "320ms" }}>
            <div className="result-section-head">
              <span className="result-section-num">02</span>
              <h3 className="result-section-title">큐레이션 브랜드</h3>
              <span className="result-section-meta">{displayBrands.length}개</span>
            </div>
            <div className="result-brands-grid">
              {displayBrands.map((brand, i) => (
                <BrandCard key={brand} name={brand} index={i} />
              ))}
            </div>
          </section>

          {/* Footer credit */}
          <div className="result-credit">
            <span className="result-credit__brand">
              <span className="result-credit__dot" />
              TasteTI
            </span>
            <span className="result-credit__url">tasteti — fashion taste curator</span>
          </div>
        </div>

        {/* CTAs — outside capture */}
        <div
          className="result-cta-wrap fade-in-up"
          style={{ animationDelay: "440ms" }}
        >
          <PillButton variant="primary" onClick={handleSaveImage}>
            <span>결과 이미지 저장</span>
            <span style={{ marginLeft: 8 }} aria-hidden="true">↓</span>
          </PillButton>
          <PillButton variant="secondary" onClick={onRestart}>
            다시 테스트하기
          </PillButton>
        </div>
      </div>
    </div>
  );
}
