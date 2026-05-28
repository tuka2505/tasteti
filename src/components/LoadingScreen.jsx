// src/components/LoadingScreen.jsx
import React from "react";
import "./LoadingScreen.css";

export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-bg" aria-hidden="true">
        <div className="loading-bg__blob loading-bg__blob--1" />
        <div className="loading-bg__blob loading-bg__blob--2" />
        <div className="loading-bg__blob loading-bg__blob--3" />
      </div>

      <div className="loading-content">
        <div className="loading-orb" aria-hidden="true">
          <span className="loading-orb__ring" />
          <span className="loading-orb__ring loading-orb__ring--2" />
          <span className="loading-orb__core" />
        </div>

        <h2 className="loading-title">
          <span className="wordmark-shimmer">취향을 큐레이션 중</span>
        </h2>
        <p className="t-body loading-sub">
          당신의 숨은 취향을 찾아드릴게요.
        </p>

        <div className="loading-dots" aria-hidden="true">
          <span className="loading-dot loading-dot--1" />
          <span className="loading-dot loading-dot--2" />
          <span className="loading-dot loading-dot--3" />
        </div>
      </div>
    </div>
  );
}
