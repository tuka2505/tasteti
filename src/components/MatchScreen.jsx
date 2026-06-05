// src/components/MatchScreen.jsx
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { types } from "../data/types.js";
import {
  getCompatibility,
  getSharedBrands,
} from "../data/compatibility.js";
import PillButton from "./PillButton.jsx";
import "./MatchScreen.css";

const TYPE_LIST = Object.values(types);

/**
 * MatchScreen
 * - With aId & bId props: shows compatibility result for the pair.
 * - Without props: shows the picker UI so the user can construct a pair.
 */
export default function MatchScreen({ aId, bId }) {
  const navigate = useNavigate();
  const [pickA, setPickA] = useState(aId || "");
  const [pickB, setPickB] = useState(bId || "");

  const hasPair = aId && bId;

  function handleSubmit(e) {
    e?.preventDefault?.();
    if (!pickA || !pickB || pickA === pickB) return;
    navigate(`/match?a=${pickA}&b=${pickB}`);
  }

  return (
    <div className="match-screen">
      <header className="match-top">
        <Link to="/" className="match-logo" aria-label="홈으로">
          <span className="match-logo__dot" />
          TasteTI
        </Link>
        <span className="match-meta-pill">TASTE MATCH</span>
      </header>

      <div className="container match-container">
        {hasPair ? (
          <MatchResultView aId={aId} bId={bId} />
        ) : (
          <MatchPickerView
            pickA={pickA}
            pickB={pickB}
            setPickA={setPickA}
            setPickB={setPickB}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}

/* ---------------- Picker ---------------- */
function MatchPickerView({ pickA, pickB, setPickA, setPickB, onSubmit }) {
  const canSubmit = pickA && pickB && pickA !== pickB;

  return (
    <form className="match-picker fade-in-up" onSubmit={onSubmit}>
      <span className="t-caption match-picker__eyebrow">
        STEP — CHOOSE TWO TYPES
      </span>
      <h1 className="match-picker__title">
        두 사람의 <em>취향 궁합</em>을 확인해 보세요
      </h1>
      <p className="match-picker__desc">
        나와 친구·연인의 결과 유형을 골라 호환도와 공통 브랜드를 확인합니다.
        결과 페이지 하단의 <strong>‘취향 궁합 보기’</strong> 버튼으로
        한쪽 유형을 미리 채울 수도 있어요.
      </p>

      <div className="match-picker__grid">
        <TypePicker
          label="당신의 유형"
          letter="A"
          selectedId={pickA}
          onChange={setPickA}
          disabledId={pickB}
        />
        <TypePicker
          label="상대의 유형"
          letter="B"
          selectedId={pickB}
          onChange={setPickB}
          disabledId={pickA}
        />
      </div>

      <div className="match-picker__cta">
        <PillButton variant="primary" type="submit" disabled={!canSubmit}>
          궁합 확인하기 →
        </PillButton>
        {!canSubmit && pickA && pickB && (
          <span className="t-caption match-picker__hint">
            같은 유형은 선택할 수 없어요.
          </span>
        )}
      </div>
    </form>
  );
}

function TypePicker({ label, letter, selectedId, onChange, disabledId }) {
  const selected = TYPE_LIST.find((t) => t.id === selectedId);
  return (
    <div className="type-picker">
      <div className="type-picker__head">
        <span className="type-picker__letter">{letter}</span>
        <span className="type-picker__label">{label}</span>
      </div>

      <div
        className="type-picker__preview"
        style={{
          background: selected
            ? selected.gradient
            : "linear-gradient(135deg, #EDEFF2 0%, #E3E6EA 100%)",
        }}
      >
        {selected ? (
          <>
            {selected.glyph && (
              <span className="type-picker__preview-glyph" aria-hidden="true">
                {selected.glyph}
              </span>
            )}
            <span className="type-picker__preview-num">
              {selected.id.replace("type", "").padStart(2, "0")}
            </span>
            <span className="type-picker__preview-name">{selected.name}</span>
          </>
        ) : (
          <span className="type-picker__preview-placeholder">
            아래에서 유형을 선택해주세요
          </span>
        )}
      </div>

      <div className="type-picker__list" role="radiogroup" aria-label={label}>
        {TYPE_LIST.map((t) => {
          const isSelected = t.id === selectedId;
          const isDisabled = t.id === disabledId;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isDisabled}
              className={[
                "type-picker__option",
                isSelected && "is-selected",
                isDisabled && "is-disabled",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => onChange(t.id)}
              title={isDisabled ? "다른 칸에서 선택한 유형입니다" : t.tagline}
            >
              <span
                className="type-picker__option-swatch"
                style={{ background: t.gradient }}
                aria-hidden="true"
              />
              {t.glyph && (
                <span className="type-picker__option-glyph" aria-hidden="true">
                  {t.glyph}
                </span>
              )}
              <span className="type-picker__option-name">{t.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Result ---------------- */
function MatchResultView({ aId, bId }) {
  const a = TYPE_LIST.find((t) => t.id === aId);
  const b = TYPE_LIST.find((t) => t.id === bId);
  const compat = getCompatibility(aId, bId);
  const sharedHigh = useMemo(() => getSharedBrands(aId, bId, "brandsHigh"), [aId, bId]);
  const sharedDaily = useMemo(() => getSharedBrands(aId, bId, "brandsDaily"), [aId, bId]);
  const sharedAll = useMemo(() => {
    const set = new Set([...sharedHigh, ...sharedDaily]);
    return Array.from(set);
  }, [sharedHigh, sharedDaily]);

  if (!a || !b || !compat) {
    return (
      <div className="match-empty">
        <p>해당 조합의 데이터를 찾을 수 없어요.</p>
        <Link to="/match" className="pill-btn pill-btn--secondary">
          다시 선택하기
        </Link>
      </div>
    );
  }

  const scoreClass =
    compat.score >= 90
      ? "is-tier-best"
      : compat.score >= 80
      ? "is-tier-great"
      : compat.score >= 70
      ? "is-tier-good"
      : compat.score >= 60
      ? "is-tier-balance"
      : "is-tier-contrast";

  return (
    <div className="match-result fade-in-up">
      {/* Hero score card */}
      <div className={`match-hero ${scoreClass}`}>
        <div className="match-hero__pair">
          <TypeBadge type={a} side="left" />
          <div className="match-hero__cross" aria-hidden="true">
            ×
          </div>
          <TypeBadge type={b} side="right" />
        </div>

        <div className="match-hero__score">
          <span className="match-hero__score-label">취향 호환도</span>
          <span className="match-hero__score-value">
            {compat.score}
            <span className="match-hero__score-unit">/ 100</span>
          </span>
          <span className="match-hero__score-mood">{compat.mood}</span>
        </div>

        <p className="match-hero__note">{compat.note}</p>
      </div>

      {/* Shared keywords */}
      {compat.shared?.length > 0 && (
        <section className="match-section">
          <div className="match-section__head">
            <span className="match-section__num">01</span>
            <h3 className="match-section__title">공통 키워드</h3>
          </div>
          <div className="match-pills">
            {compat.shared.map((kw) => (
              <span key={kw} className="match-pill">
                {kw}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Shared brands */}
      <section className="match-section">
        <div className="match-section__head">
          <span className="match-section__num">02</span>
          <h3 className="match-section__title">함께 좋아할 브랜드</h3>
          <span className="match-section__meta">
            {sharedAll.length > 0 ? `${sharedAll.length}개 발견` : "겹치는 브랜드 없음"}
          </span>
        </div>

        {sharedAll.length > 0 ? (
          <div className="match-brands-grid">
            {sharedAll.map((brand) => (
              <div key={brand} className="match-brand-card">
                <span className="match-brand-card__name">{brand}</span>
                <span className="match-brand-card__hint">
                  {sharedHigh.includes(brand) ? "하이엔드" : "데일리"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="match-empty-note">
            서로 다른 브랜드 풀을 갖고 있어요. 그래서 오히려 함께 다니면
            새로운 브랜드를 발견할 가능성이 큰 조합이에요.
          </p>
        )}
      </section>

      {/* Both descriptions, side-by-side */}
      <section className="match-section">
        <div className="match-section__head">
          <span className="match-section__num">03</span>
          <h3 className="match-section__title">두 사람의 무드</h3>
        </div>
        <div className="match-summary">
          <article className="match-summary__card">
            <header className="match-summary__head">
              <span
                className="match-summary__chip"
                style={{ background: a.gradient }}
                aria-hidden="true"
              >
                {a.glyph && (
                  <span className="match-summary__chip-glyph">{a.glyph}</span>
                )}
              </span>
              <div>
                <span className="match-summary__eyebrow">A · {a.id.toUpperCase()}</span>
                <h4 className="match-summary__name">{a.name}</h4>
              </div>
            </header>
            <p className="match-summary__tagline">{a.tagline}</p>
            <div className="match-summary__keywords">
              {a.keywords.map((kw) => (
                <span key={kw} className="match-summary__kw">
                  {kw}
                </span>
              ))}
            </div>
          </article>

          <article className="match-summary__card">
            <header className="match-summary__head">
              <span
                className="match-summary__chip"
                style={{ background: b.gradient }}
                aria-hidden="true"
              >
                {b.glyph && (
                  <span className="match-summary__chip-glyph">{b.glyph}</span>
                )}
              </span>
              <div>
                <span className="match-summary__eyebrow">B · {b.id.toUpperCase()}</span>
                <h4 className="match-summary__name">{b.name}</h4>
              </div>
            </header>
            <p className="match-summary__tagline">{b.tagline}</p>
            <div className="match-summary__keywords">
              {b.keywords.map((kw) => (
                <span key={kw} className="match-summary__kw">
                  {kw}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* CTAs */}
      <div className="match-cta-wrap">
        <Link to="/match" className="pill-btn pill-btn--secondary">
          다른 조합 보기
        </Link>
        <Link to="/" className="pill-btn pill-btn--tertiary">
          홈으로
        </Link>
      </div>
    </div>
  );
}

function TypeBadge({ type, side }) {
  const num = type.id.replace("type", "").padStart(2, "0");
  return (
    <div className={`match-typebadge match-typebadge--${side}`}>
      <span className="match-typebadge__num">{num}</span>
      <span
        className="match-typebadge__chip"
        style={{ background: type.gradient }}
        aria-hidden="true"
      >
        {type.glyph && (
          <span className="match-typebadge__glyph">{type.glyph}</span>
        )}
      </span>
      <span className="match-typebadge__name">{type.name}</span>
    </div>
  );
}
