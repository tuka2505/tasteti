# TasteTI — 2차 프로토타입 변경 정리

> 1차 프로토타입(`first commit`) → **2차 프로토타입** 변경 내역.
> 기획서 PPT 작성용 레퍼런스. 각 항목마다 **무엇이 바뀌었는지 / 왜 / PPT에 어떤 화면을 캡처해 넣을지** 명시.

---

## 0. 요약 한 장

| 구분 | 1차 (Before) | 2차 (After) |
| --- | --- | --- |
| **공유성** | 단일 URL SPA. 카톡에 링크 붙이면 미리보기 없음 | 메인 OG 썸네일 + 유형별 정적 OG 메타. 결과마다 고유 URL `/r/typeN` |
| **인터랙션** | 퀴즈 일방향, 처음으로 돌아가려면 새로고침 | 퀴즈 중 홈 버튼 + 확인 모달, 진행바 클릭으로 답변 점프 |
| **결과 활용** | 결과 → 이미지 저장만 | 이미지 저장 + **링크 복사** + **취향 궁합 페이지(`/match`)** |
| **콘텐츠 깊이** | 8개 유형 설명이 추상적·짧음 | 8개 유형 전면 리라이팅 (구체적 행동·상황·브랜드까지) |
| **궁합 데이터** | 없음 | 28쌍 호환도 매트릭스 (점수·무드·공통 브랜드) |
| **시각 자리표시** | 결과 카드에 그라데이션만 | 유형별 **유니코드 글리프** 자리표시 (PNG 도착 전까지) |
| **시작/결과 디자인** | 기본 구성 | 통계 스트립, 워드마크 헤일로, 광택 스윕, 마퀴 페이드 |

---

## 1. 카톡 링크 공유 썸네일 (Goal #1)

### 1-1. Open Graph 메타 태그 + 폴더 구조

**변경**
- [index.html](../index.html) `<head>`에 OG / Twitter / canonical 풀세트 추가
  - `og:image` → `https://lena-tasteti.vercel.app/og/og-cover.png` (1200×630)
  - `og:title`, `og:description`, `og:locale=ko_KR`, `og:image:alt` 등
- `public/og/` 폴더 신설
  - [public/og/og-cover.png](../public/og/og-cover.png) — 메인 썸네일 (실제 이미지 배포 완료, 453KB)
  - [public/og/README.md](../public/og/README.md) — 운영 가이드(스펙·체크리스트)
  - [public/og/IMAGE_PROMPT.md](../public/og/IMAGE_PROMPT.md) — 메인 이미지 GPT 프롬프트 (KO/EN)

**왜**
- SPA는 봇이 JS를 실행 안 해서 동적 OG가 불가능 → 정적 메타 + 빌드 시 정적 HTML로 우회
- 모든 카톡/페북/X에서 동일 썸네일 노출

**🖼 PPT 캡처**
- [A] 카톡 채팅창에 `https://lena-tasteti.vercel.app/` 붙여넣은 후 미리보기 카드 (썸네일+제목+설명) 스크린샷
- [B] 이전(1차) 상태: 미리보기 없이 URL만 나오는 카톡 화면 (재현 어려우면 "기존: 미리보기 없음"이라고 텍스트만)
- [C] [public/og/og-cover.png](../public/og/og-cover.png) 자체

---

### 1-2. 유형별 정적 OG 메타 (per-type)

**변경**
- [scripts/prerenderOg.js](../scripts/prerenderOg.js) — Vite 플러그인 신설
  - `vite build` 직후 [dist/r/type1.html](../dist/r/type1.html) ~ `type8.html` 생성
  - `dist/match.html` 생성
  - 각 파일은 `index.html`을 복사 후 OG 메타만 유형별로 치환
- [vite.config.js](../vite.config.js) 플러그인 등록
- [vercel.json](../vercel.json) `cleanUrls: true` — `/r/type1` URL이 `/r/type1.html`로 자동 매칭
- [public/og/types/IMAGE_PROMPTS.md](../public/og/types/IMAGE_PROMPTS.md) — 8개 유형 self-contained 영문 프롬프트 + 한글 깨짐 대응 워크플로우
- 유형별 PNG는 미생성 → 폴더만 준비, 도착하면 그대로 떨궈서 자동 반영

**왜**
- 결과 URL이 `/r/type3`처럼 유형별로 갈리므로 공유 시 "콰이어트 럭셔리에 가까운 친구" 같은 큐레이션이 가능해짐
- 봇이 실제로 보는 건 정적 HTML이므로 빌드 시점에 메타를 박아야 작동

**🖼 PPT 캡처**
- [A] [scripts/prerenderOg.js](../scripts/prerenderOg.js) 코드 상단 20줄(설명 주석 + TYPES 배열)
- [B] [public/og/types/IMAGE_PROMPTS.md](../public/og/types/IMAGE_PROMPTS.md) 의 "TYPE 01 — 콰이어트 럭셔리" 프롬프트 한 블록 (8개 중 하나만)
- [C] 폴더 구조: `public/og/` 와 `public/og/types/` (VS Code 사이드바)

---

## 2. 기능 고도화 (Goal #2)

### 2-1. 결과 페이지 고유 URL — React Router 도입

**변경**
- `react-router-dom@7` 설치
- [src/App.jsx](../src/App.jsx) 전면 재구성
  - `<BrowserRouter>` + 라우트 4개: `/` `/r/:typeId` `/match` `*`
  - `QuizFlow` — 퀴즈 끝나면 `navigate('/r/{typeId}', { state: { result } })`로 이동
  - `ResultRoute` — `useLocation().state`로 퀴즈 결과 수신, 없으면 (공유 링크 진입) 기본 브랜드 세트로 폴백
  - `MatchRoute` — `?a=&b=` 쿼리 파싱
- [src/logic/resolveType.js](../src/logic/resolveType.js) — 공유 링크 진입 시 기본 디스플레이 브랜드 산출

**왜**
- 1차에서는 결과를 누가 받든 메인 URL만 공유됨 → 받는 사람이 무슨 유형인지 모름
- 이제 유형별 URL로 박제 → 공유받은 사람이 바로 그 유형 페이지 진입

**🖼 PPT 캡처**
- [A] 결과 페이지 우측 상단 URL 바: `lena-tasteti.vercel.app/r/type3` 가시
- [B] [src/App.jsx](../src/App.jsx) `<Routes>` 부분 (10줄 정도)
- [C] 결과 페이지에서 "링크 복사" 버튼 클릭 후 "복사 완료 ✓" 상태

---

### 2-2. 취향 궁합 페이지 (`/match`) — 신규 기능

**변경**
- [src/data/compatibility.js](../src/data/compatibility.js) — 신규
  - **28쌍 호환도 매트릭스** (8C2). 각 쌍에 `{ score 0-100, mood, note, shared[] }`
  - `getCompatibility(a, b)` `getRankedCompatibility(typeId)` `getSharedBrands(a, b, tier)`
- [src/components/MatchScreen.jsx](../src/components/MatchScreen.jsx) — 신규 (약 300줄)
  - **피커 모드** (params 없음): A/B 두 컬럼, 각 컬럼에 8유형 라디오 + 그라데이션 프리뷰
  - **결과 모드** (`?a=&b=` 있음):
    - 히어로 점수 카드 (호환도 + 무드 라벨, 점수대별 5단계 색상 적용)
    - 공통 키워드 섹션
    - 함께 좋아할 브랜드 그리드 (하이엔드/데일리 구분 뱃지)
    - 두 사람의 무드 (좌우 카드)
- [src/components/MatchScreen.css](../src/components/MatchScreen.css) — 신규 (약 600줄)
- 결과 페이지 하단에 매치 CTA 카드 추가 → 자기 유형이 미리 들어간 상태로 `/match?a=type{N}` 진입

**왜**
- 1차에는 결과 받고 끝 → 재방문 동인이 약함
- 궁합은 친구·연인 사이 자연 발생하는 공유 동기. 결과 페이지의 매치 CTA가 트리거

**🖼 PPT 캡처**
- [A] **피커 모드** 첫 진입 (`/match` 직접 접속): A/B 양쪽 빈 상태
- [B] **피커 모드** 양쪽 선택 후 (A=콰이어트 럭셔리, B=하이프 스트릿 등 대비 강한 조합)
- [C] **결과 모드 베스트 매치** 화면 (`/match?a=type4&b=type8` — 점수 93 / "베스트 매치")
- [D] **결과 모드 콘트라스트** 화면 (`/match?a=type1&b=type7` — 점수 62 / "콘트라스트")
- [E] 결과 페이지 하단 매치 CTA 카드 (코랄→블루 그라데이션 배경, "이 사람과 우린 얼마나 잘 맞을까?")

---

### 2-3. 결과 링크 복사 버튼

**변경**
- [src/components/ResultScreen.jsx](../src/components/ResultScreen.jsx) `handleCopyLink`
  - Clipboard API (보안 컨텍스트) + `execCommand('copy')` 폴백
  - 복사 상태 머신: `idle → copied → idle` (1.8s 후 복귀), 실패 시 `error`
  - ARIA `role="status" aria-live="polite"` 라이브 리전으로 스크린리더 안내

**왜**
- 1차에는 이미지 저장만 가능 → 카톡에서 이미지 vs 링크는 동기가 다름
- 링크는 한 번 더 클릭 유도되므로 도달률·전환에 유리

**🖼 PPT 캡처**
- [A] 결과 페이지 CTA 3개 (이미지 저장 / 링크 복사 / 다시 테스트)
- [B] "링크 복사" 클릭 직후 "복사 완료 ✓" 상태

---

### 2-4. 퀴즈 중 홈 버튼 + 확인 모달

**변경**
- [src/components/QuizScreen.jsx](../src/components/QuizScreen.jsx)
  - 좌상단 로고가 홈 버튼으로 동작 (기존엔 정적 텍스트)
  - 우상단 클러스터에 별도 홈 아이콘 버튼 (집 모양 SVG) 추가
  - 답변이 하나라도 있으면 `window.confirm("처음으로 돌아가면 지금까지의 답변이 사라져요...")` 확인

**왜**
- 1차에는 퀴즈 중 빠져나갈 길이 없어서 새로고침이 유일한 탈출구 → 실수 방지 + 강제 종료 → 답변 보존
- 모달 확인 없이 답변 날아가는 사고 방지

**🖼 PPT 캡처**
- [A] 퀴즈 화면 상단 (로고 + 우상단 step pill + 홈 아이콘)
- [B] 답변 진행 중 홈 버튼 클릭 시 띄워지는 confirm 다이얼로그

---

### 2-5. 진행바 클릭 점프 (이전 답변 수정 UX)

**변경**
- [src/components/ProgressBar.jsx](../src/components/ProgressBar.jsx) — 동그란 step dot을 트랙 위에 오버레이
  - 답변한 문항(`is-done`), 현재 문항(`is-current`), 클릭 가능(`is-clickable`) 상태별 CSS
  - 미답변 문항으로는 점프 불가 (`maxReachable` cap)
  - 키보드 접근성: `role="tab"` + `aria-selected` + `tabIndex`
- [src/App.jsx](../src/App.jsx) `handleJumpTo` — cap 검증 후 `setCurrentIndex`

**왜**
- 1차에는 "이전" 버튼으로 한 칸씩만 이동 → 10문항 중 3번 답을 바꾸려면 3번 클릭
- 한 번에 점프하면 UX 비용 ↓

**🖼 PPT 캡처**
- [A] 진행바 확대 — Q5 진행 중일 때 1~4 점이 채워짐(done), 5는 현재(current), 6~10은 미답(disabled)
- [B] 점 마우스오버 / 클릭 시 해당 문항으로 이동한 직후

---

### 2-6. 8개 유형 설명 전면 리라이팅

**변경**
- [src/data/types.js](../src/data/types.js) — 모든 `description` 교체
- 1차: 추상적 형용사 위주 ("미니멀하고 절제된 스타일을 선호하는...")
- 2차: **구체적 행동·디테일·브랜드 언급** ("캐시미어 한 장의 텍스처, 어깨 라인 1cm 차이로 옷의 가치를 판단합니다...")
- `id`, `gradient`, `keywords`, `music`, `brands*`, `colorful`, `neutral` 키는 보존 → 로직 비파괴

**왜**
- 1차 설명으론 자기와 매칭됐다는 확신이 약함 → 공유 동기 ↓
- 2차는 "어, 진짜 나 같은데?" 반응 끌어내는 구체성 확보

**🖼 PPT 캡처**
- [A] 결과 페이지에서 같은 유형(예: type3 테크 미니멀) **1차 vs 2차 설명** 좌우 비교
  - 1차는 첫 커밋 시점의 [src/data/types.js](../src/data/types.js) 같은 키에서 추출
  - git에서 `git show e839ad0:src/data/types.js` 로 1차 원문 추출 가능

---

### 2-7. 유형별 시각 글리프 자리표시

**변경**
- [src/data/types.js](../src/data/types.js) 각 유형에 `glyph` 필드 추가
  - type1 ◯ (콰이어트 럭셔리)
  - type2 ✦ (올드머니)
  - type3 ◆ (테크 미니멀)
  - type4 ▲ (워크웨어)
  - type5 ◬ (아방가르드)
  - type6 ❀ (로맨틱 레트로)
  - type7 ★ (하이프 스트릿)
  - type8 ✺ (그런지 빈티지)
- 적용 위치 4곳:
  1. **결과 히어로 카드** — 220–360px 거대 워터마크 (흰색 13% 투명도)
  2. **매치 피커 프리뷰** — 110px 워터마크
  3. **매치 피커 목록** — 14px 글리프
  4. **매치 결과 TypeBadge / 요약 chip** — 28px / 20px 글리프 (그라데이션 원 안)

**왜**
- 유형별 OG PNG는 아직 미생성 → 사이트 안에서도 유형별 시각 차별화가 부족했음
- 글리프는 폰트 렌더만 있으면 100% 호환, 실제 이미지 도착 시에도 폴백으로 남길 수 있음

**🖼 PPT 캡처**
- [A] 8개 유형 글리프 한 표 (이 문서 §2-7 표 자체를 그대로 활용 가능)
- [B] 결과 히어로 카드 — 글리프 워터마크가 보이는 상태 (예: type6 로맨틱 레트로의 ❀)
- [C] 매치 결과 페이지 — TypeBadge 두 개 안에 각자 글리프 들어간 모습

---

## 3. 디자인 보완 (Goal #3)

### 3-1. Start 화면 히어로 강화

**변경** ([src/components/StartScreen.jsx](../src/components/StartScreen.jsx), [src/components/StartScreen.css](../src/components/StartScreen.css))
- **워드마크 헤일로** — "TasteTI" 글자 뒤에 코랄·퍼플 라디얼 그라데이션 잔향(블러 28px, 라이트 톤)
- **통계 스트립** — 글래스모피즘 캡슐. 3칸: "8 취향 유형 · 30+ 큐레이션 브랜드 · 90초 진단 소요"
- **CTA 메타 카피** 변경: "약 90초 소요 · 8가지 유형" → "무료 · 회원가입 없음 · 결과 공유 가능"
- 기존 요소(블롭, 그리드, 마퀴, scroll hint)는 유지

**왜**
- 통계는 첫 인상에서 "가벼운 진단이구나" 신뢰감 + 기대치 세팅
- 메타 카피는 진입 장벽(가입·비용) 해소 메시지로 전환율 ↑

**🖼 PPT 캡처**
- [A] Start 화면 풀 스크린샷 (워드마크 헤일로 + 통계 스트립 + CTA 모두 보이게)
- [B] 통계 스트립만 확대
- [C] 워드마크 클로즈업 — 헤일로 잔향 가시

---

### 3-2. Result 히어로 카드 비주얼 강화

**변경** ([src/components/ResultScreen.css](../src/components/ResultScreen.css))
- **대각선 광택 스윕** — 9초 주기로 카드 표면을 횡단하는 미세한 반사광 (`mix-blend-mode: overlay`)
- **마퀴 양쪽 페이드 마스크** — 카드 하단 마퀴 텍스트가 카드 가장자리에 자연스럽게 녹아드는 `mask-image` 그라데이션
- **글리프 워터마크** — §2-7 참조

**왜**
- 1차 히어로는 단색 그라데이션만 → 정적
- 광택 + 페이드 + 글리프 추가로 "프리미엄 매거진 표지" 결을 강화. html2canvas 저장 이미지 품질도 동반 상승

**🖼 PPT 캡처**
- [A] 결과 히어로 카드 풀샷 (광택이 카드 중앙쯤 지나가는 타이밍 캡처)
- [B] 카드 하단 마퀴 좌우 끝 페이드 클로즈업
- [C] 글리프 워터마크가 들어간 카드 (type5 ◬ 또는 type8 ✺ 처럼 글리프가 잘 보이는 다크 그라데이션 유형 추천)

---

### 3-3. 모바일 반응형 폴리시

**변경**
- 전역
  - `min-height: 100vh` → `100dvh` (모바일 브라우저 주소창 토글 시 점프 방지)
- [src/components/OptionCard.css](../src/components/OptionCard.css) — 모바일 패딩·폰트 사이즈 미세 조정
- [src/components/QuizScreen.css](../src/components/QuizScreen.css) — 상단 padding 축소
- [src/components/ProgressBar.css](../src/components/ProgressBar.css) — 점 클릭 영역 최소 28px 유지
- [src/components/StartScreen.css](../src/components/StartScreen.css), [src/components/ResultScreen.css](../src/components/ResultScreen.css), [src/components/MatchScreen.css](../src/components/MatchScreen.css) — 600px / 720px 브레이크포인트 추가
- 매치 CTA / 매치 피커 그리드 — 720px 이하 단일 컬럼, 600px 이하 세로 정렬

**왜**
- 1차에서는 데스크탑 중심. 카톡 공유 트래픽은 90% 모바일이므로 필수
- iOS Safari `dvh`로 주소창·키패드 등장 시 레이아웃 점프 제거

**🖼 PPT 캡처**
- [A] 모바일(375×667 또는 393×852) Start / Quiz / Result / Match 4컷
- [B] 매치 결과 페이지 모바일 — 단일 컬럼 + TypeBadge 축소된 상태

---

## 4. 인프라 · 빌드 (보이지 않는 변경)

### 4-1. 빌드 후처리

**변경**
- [scripts/prerenderOg.js](../scripts/prerenderOg.js) — §1-2 참조 (Vite 플러그인)
- [vite.config.js](../vite.config.js) — 플러그인 등록

### 4-2. Vercel 라우팅

**변경** ([vercel.json](../vercel.json))
- `cleanUrls: true` — 정적 HTML(.html) 자동 매칭
- `trailingSlash: false`
- catch-all `/(.*) → /index.html` — 알 수 없는 URL은 SPA 폴백 → React Router `<Navigate to="/">`

### 4-3. 버그 수정 (2차 안에서 발견·해결)

- **잘못된 `/r/typeXX` URL이 404 빠짐** → vercel.json rewrites 룰 재배치, cleanUrls가 자동 처리
- **`window.history.state?.usr` 직접 접근** (react-router 내부 키 의존) → 표준 `useLocation().state`
- **결과 페이지 첫 진입 시 LoadingScreen 깜빡임** → `useEffect`에서 `useMemo`로 동기 계산 전환

**🖼 PPT 캡처** (인프라 섹션은 보통 텍스트로만 처리, 필요 시)
- [A] [vercel.json](../vercel.json) 전체 (10줄)
- [B] [scripts/prerenderOg.js](../scripts/prerenderOg.js) `closeBundle` 함수 시그니처 부분

---

## 5. 변경 통계

```
Files changed   : 28+ (수정 18, 신규 10+)
Lines added     : ~2800
신규 핵심 파일  :
  - src/components/MatchScreen.jsx        (~300 lines)
  - src/components/MatchScreen.css        (~600 lines)
  - src/data/compatibility.js             (~200 lines, 28쌍 매트릭스)
  - src/logic/resolveType.js              (~20 lines)
  - scripts/prerenderOg.js                (~180 lines)
  - public/og/og-cover.png                (453KB)
  - public/og/IMAGE_PROMPT.md
  - public/og/types/IMAGE_PROMPTS.md      (8개 유형 self-contained 프롬프트)
  - public/og/README.md
  - vercel.json
신규 의존성     : react-router-dom@7
```

---

## 6. PPT 슬라이드 구성 추천 (12장 안)

| # | 슬라이드 | 캡처 / 자료 |
| --- | --- | --- |
| 1 | Title — TasteTI 2차 프로토타입 | 라이브 사이트 메인 스크린샷 |
| 2 | 1차 vs 2차 요약 표 | §0의 표 그대로 |
| 3 | Goal 1: 카톡 공유 썸네일 | §1-1 [A][C] |
| 4 | Goal 1: 유형별 정적 OG | §1-2 [A][B] |
| 5 | Goal 2-a: 결과 URL & 링크 복사 | §2-1 [A][C] / §2-3 [B] |
| 6 | Goal 2-b: 취향 궁합 페이지 — 피커 | §2-2 [A][B] |
| 7 | Goal 2-b: 취향 궁합 페이지 — 결과 | §2-2 [C][D] |
| 8 | Goal 2-c: 퀴즈 UX 보강 | §2-4 [A][B], §2-5 [A] |
| 9 | Goal 2-d: 유형 콘텐츠 강화 | §2-6 [A] 1차 vs 2차, §2-7 글리프 표 |
| 10 | Goal 3: Start 디자인 보완 | §3-1 [A][B] |
| 11 | Goal 3: Result 디자인 보완 | §3-2 [A][C] |
| 12 | 인프라·향후 계획 | §4 + 유형별 PNG 8장 미생성 안내 |

---

## 7. 캡처 일괄 가이드 — 한 번에 찍기 좋은 순서

브라우저(데스크탑 1440px) + DevTools 모바일 에뮬레이션(393×852) 두 환경에서 진행.

### 데스크탑 캡처
1. `/` 진입 → Start 풀샷 (§3-1 [A])
2. Start 통계 스트립 확대 캡처 (§3-1 [B])
3. 워드마크 클로즈업 (§3-1 [C])
4. "테스트 시작" → 5번 정도 답변하다 진행바 점 캡처 (§2-5 [A])
5. 좌상단 로고 클릭 → confirm 모달 캡처 (§2-4 [B])
6. 끝까지 답변 → 결과 페이지 진입 → URL바 캡처 (§2-1 [A])
7. 결과 히어로 카드 풀샷, 광택 타이밍 노려서 (§3-2 [A])
8. 카드 하단 마퀴 좌우 페이드 클로즈업 (§3-2 [B])
9. 글리프 잘 보이는 유형(type8 가서 다시 진단)으로 글리프 워터마크 캡처 (§3-2 [C])
10. CTA 3개 캡처 (§2-3 [A]), 링크 복사 클릭 후 (§2-3 [B])
11. 결과 페이지 하단 매치 CTA (§2-2 [E])
12. `/match` 직접 접속 → 피커 빈 상태 (§2-2 [A])
13. 양쪽 선택 (§2-2 [B])
14. `/match?a=type4&b=type8` 접속 → 베스트 매치 결과 (§2-2 [C])
15. `/match?a=type1&b=type7` 접속 → 콘트라스트 결과 (§2-2 [D])

### 모바일 캡처
16. Start / Quiz / Result / Match 풀샷 4컷 (§3-3 [A])
17. Match 결과 단일 컬럼 (§3-3 [B])

### 외부 환경
18. 카톡 본인 채팅방에 사이트 URL 붙여넣기 → 미리보기 카드 캡처 (§1-1 [A])

### 1차 ↔ 2차 비교 자료
19. 터미널에서 `git show e839ad0:src/data/types.js | Select-String 'description' -Context 0,1` 로 1차 설명 텍스트 추출 → §2-6 [A] 비교용

---

## 부록 — 유형별 글리프 한 표

| # | 유형 | 글리프 | 매칭 의도 |
| --- | --- | --- | --- |
| 1 | 콰이어트 럭셔리 | ◯ | 비움 · 절제된 여백 |
| 2 | 올드머니 클래식 | ✦ | 정통의 격조 (4지 별) |
| 3 | 테크 미니멀 | ◆ | 기능적 모듈 |
| 4 | 워크웨어 헤리티지 | ▲ | 견고한 작업·산 |
| 5 | 모던 아방가르드 | ◬ | 해체된 구조 |
| 6 | 로맨틱 레트로 | ❀ | 꽃 · 낭만 |
| 7 | 하이프 스트릿 | ★ | 강한 존재감 |
| 8 | 그런지 빈티지 | ✺ | 흩어진 별 · 흐트러짐 |
