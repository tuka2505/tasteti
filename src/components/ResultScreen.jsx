// src/components/ResultScreen.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import html2canvas from "html2canvas";
import BrandCard from "./BrandCard.jsx";
import PillButton from "./PillButton.jsx";
import { types } from "../data/types.js";
import "./ResultScreen.css";

// All 8 taste types, used by the "다른 유형도 궁금하다면" accordion.
const ALL_TYPES = Object.values(types);

export default function ResultScreen({ result, onRestart }) {
  const { type, displayBrands } = result;
  const captureRef = useRef(null);
  const [copyState, setCopyState] = useState("idle"); // "idle" | "copied" | "error"
  const [othersOpen, setOthersOpen] = useState(false);
  const [openOtherId, setOpenOtherId] = useState(null);

  // Reflect this type on the document <title> so browser tabs / shared link
  // previews (in apps that read the title at runtime) show the right value.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const prev = document.title;
    document.title = `${type.name} · TasteTI`;
    return () => {
      document.title = prev;
    };
  }, [type.name]);

  async function handleSaveImage() {
    if (!captureRef.current) return;
    try {
      const canvas = await html2canvas(captureRef.current, {
        useCORS: true,
        backgroundColor: "#FAFBFC",
        scale: 2,
        // Entrance animations use `animation-fill-mode: both`, so they hold the
        // keyframe start state (opacity:0). html2canvas clones the node and
        // restarts those animations at time 0, capturing a blank frame. Force
        // the final, fully-visible state on the clone before rendering. Also
        // neutralize CSS features html2canvas can't render (mask-image,
        // mix-blend-mode, backdrop-filter) — they can yield a blank/garbled
        // export on some browsers (notably mobile Safari).
        onclone: (clonedDoc) => {
          clonedDoc
            .querySelectorAll(".fade-in-up, .fade-in")
            .forEach((el) => {
              el.style.animation = "none";
              el.style.opacity = "1";
              el.style.transform = "none";
            });
          clonedDoc.querySelectorAll("*").forEach((el) => {
            const s = el.style;
            s.maskImage = "none";
            s.webkitMaskImage = "none";
            s.mixBlendMode = "normal";
            s.backdropFilter = "none";
            s.webkitBackdropFilter = "none";
          });
        },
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

  async function handleCopyLink() {
    // Build a per-type shareable URL: e.g. https://lena-tasteti.vercel.app/r/type3
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const shareUrl = `${origin}/r/${type.id}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const ta = document.createElement("textarea");
        ta.value = shareUrl;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 1800);
    } catch (err) {
      console.error("clipboard error:", err);
      setCopyState("error");
      setTimeout(() => setCopyState("idle"), 2000);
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
        {/* Share-nudge banner — encourages spreading the result */}
        <div className="result-share-banner fade-in-up">
          <span className="result-share-banner__icon" aria-hidden="true">↗</span>
          <p className="result-share-banner__text">
            친구는 무슨 유형일까? <strong>결과를 공유</strong>해보세요.
          </p>
        </div>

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
              {/* Per-type glyph watermark — visual placeholder until the
                  real per-type imagery (public/og/types/typeN.png) is added.
                  Stays as a subtle background even after images arrive. */}
              {type.glyph && (
                <span className="result-hero-deco__glyph">{type.glyph}</span>
              )}
            </div>

            <div className="result-hero-overlay" />

            {/* Per-type illustration — visually reinforces the type.
                Square art on a soft frame so the light-bg illustration
                reads cleanly over the gradient card. Hidden gracefully
                if the asset is missing. */}
            {type.illust && (
              <figure className="result-hero-illust" aria-hidden="true">
                <img
                  src={type.illust}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.parentElement.style.display = "none";
                  }}
                />
              </figure>
            )}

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

              {/* Rarity — scarcity cue to spark "how rare am I?" sharing */}
              {typeof type.rarity === "number" && (
                <p
                  className="result-hero-rarity fade-in-up"
                  style={{ animationDelay: "420ms" }}
                >
                  이 유형은 전체 사용자의{" "}
                  <strong className="result-hero-rarity__num">{type.rarity}%</strong>
                </p>
              )}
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
          className="result-cta-wrap result-cta-wrap--share fade-in-up"
          style={{ animationDelay: "440ms" }}
        >
          <PillButton variant="primary" onClick={handleCopyLink}>
            <span>
              {copyState === "copied"
                ? "복사 완료 ✓"
                : copyState === "error"
                ? "복사 실패"
                : "링크 복사하고 공유하기"}
            </span>
            {copyState === "idle" && (
              <span style={{ marginLeft: 8 }} aria-hidden="true">⎘</span>
            )}
          </PillButton>
          <PillButton variant="secondary" onClick={handleSaveImage}>
            <span>결과 이미지 저장</span>
            <span style={{ marginLeft: 8 }} aria-hidden="true">↓</span>
          </PillButton>
          <PillButton variant="tertiary" onClick={onRestart}>
            다시 테스트하기
          </PillButton>
        </div>

        {/* Compatibility CTA — separate row, fashion-magazine style */}
        <div
          className="result-match-cta fade-in-up"
          style={{ animationDelay: "520ms" }}
        >
          <div className="result-match-cta__copy">
            <span className="result-match-cta__eyebrow">NEXT</span>
            <h4 className="result-match-cta__title">
              이 사람과 우린 얼마나 잘 맞을까?
            </h4>
            <p className="result-match-cta__desc">
              친구·연인의 결과 유형 ID를 입력해 둘의 취향 궁합도를 확인해 보세요.
            </p>
          </div>
          <Link
            to={`/match?a=${type.id}`}
            className="pill-btn pill-btn--primary result-match-cta__btn"
          >
            취향 궁합 보기
            <span style={{ marginLeft: 8 }} aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Other types — collapsible accordion */}
        <section className="result-others fade-in-up" style={{ animationDelay: "600ms" }}>
          <button
            type="button"
            className="result-others__toggle"
            onClick={() => setOthersOpen((v) => !v)}
            aria-expanded={othersOpen}
          >
            <span className="result-others__toggle-text">다른 유형도 궁금하다면</span>
            <span className="result-others__chevron" aria-hidden="true">
              {othersOpen ? "−" : "+"}
            </span>
          </button>

          {othersOpen && (
            <div className="result-others__body">
              <div className="result-others__chips">
                {ALL_TYPES.map((t) => {
                  const isMine = t.id === type.id;
                  const isOpen = openOtherId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={
                        "result-others__chip" +
                        (isOpen ? " is-open" : "") +
                        (isMine ? " is-mine" : "")
                      }
                      onClick={() =>
                        setOpenOtherId((cur) => (cur === t.id ? null : t.id))
                      }
                      aria-expanded={isOpen}
                    >
                      {t.name}
                      {isMine && <span className="result-others__mine-tag">내 유형</span>}
                    </button>
                  );
                })}
              </div>

              {openOtherId &&
                (() => {
                  const t = ALL_TYPES.find((x) => x.id === openOtherId);
                  if (!t) return null;
                  return (
                    <div className="result-others__detail">
                      <h5 className="result-others__detail-name">{t.name}</h5>
                      <p className="result-others__detail-tagline">{t.tagline}</p>
                    </div>
                  );
                })()}
            </div>
          )}
        </section>

        {/* Live region for copy state */}
        <span className="result-sr-live" role="status" aria-live="polite">
          {copyState === "copied" && "링크가 복사되었습니다."}
          {copyState === "error" && "링크 복사에 실패했습니다."}
        </span>
      </div>
    </div>
  );
}
