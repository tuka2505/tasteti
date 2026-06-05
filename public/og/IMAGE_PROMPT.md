# GPT (DALL·E / GPT-Image) 이미지 제작 프롬프트

> 카카오톡·페이스북·트위터 링크 공유 시 표시되는 메인 썸네일(`/public/og/og-cover.png`)을 만들기 위한 프롬프트입니다.
> ChatGPT의 이미지 생성에 그대로 붙여넣으세요. 한국어 버전과 영어 버전 둘 다 제공 — 영어가 보통 결과 품질이 더 좋습니다.

---

## 📐 필수 출력 스펙 (꼭 확인)

- **사이즈**: `1200 × 630 px` (1.91 : 1, Open Graph 표준)
- **포맷**: PNG (배경 불투명)
- **세이프존**: 가장자리 60px 안쪽에 핵심 요소(로고/문구) 배치
- **파일명**: `og-cover.png` → `public/og/` 폴더에 저장
- **용량**: 1MB 이하 권장 (필요 시 TinyPNG 등으로 압축)

---

## 🇰🇷 한국어 프롬프트 (ChatGPT용)

```
가로 1200픽셀, 세로 630픽셀의 모던하고 미니멀한 SNS 공유용 썸네일 이미지 한 장을 만들어줘.

[브랜드/주제]
- 서비스명: TasteTI (테이스트티아이)
- 컨셉: 패션과 디자인 취향을 진단해주는 한국 웹앱. 8가지 무드 유형 (콰이어트 럭셔리 · 올드머니 · 테크 미니멀 · 워크웨어 · 아방가르드 · 로맨틱 레트로 · 하이프 스트릿 · 그런지 빈티지).
- 무드: 갤러리·매거진 같은 큐레이션 감성. 차분하면서도 트렌디.

[배경 & 컬러]
- 배경: 오프화이트 #FAFBFC ~ 미세한 따뜻한 베이지 그라데이션
- 부드러운 블러 그라데이션 블롭(blob) 3개를 비대칭 배치:
  · 좌상단: 코랄 #FF5A3C → 핑크 #FF3C8E
  · 우상단: 블루 #2B6CF6 → 시안 #3FC6F0
  · 하단 가운데: 퍼플 #6B4DE6
- 블롭은 가우시안 블러 80~120px, 투명도 60~70%, 색이 종이에 번지듯 부드럽게.
- 아주 옅은 그리드 텍스처(투명도 4% 정도) 오버레이.

[중앙 타이포그래피]
- 메인 워드마크: "TasteTI"
  · 폰트: DM Sans 또는 비슷한 지오메트릭 산세리프, Bold
  · 크기: 시각적으로 가장 크게 (높이 ≈ 180px)
  · 컬러: 차콜 #181E25
  · 'T'와 'I' 사이 자간을 살짝 좁혀 워드마크 느낌
- 메인 카피 (워드마크 아래):
  · "10문항으로 발견하는 나의 취향 유형"
  · 폰트: Pretendard 또는 한국어 산세리프 Medium, 38~44px
  · 컬러: #2E3742
- 서브 캡션 (메인 카피 아래):
  · "FASHION × DESIGN TASTE CURATOR"
  · 영문 대문자, 자간 0.25em, 18px, 컬러 #6B7280

[장식 요소]
- 우상단 또는 좌하단에 작은 별 마크 '✦' 2~3개 (액센트 컬러)
- 좌측 또는 우측 끝에 얇은 수직선(1px, #181E25, 투명도 30%) 한 줄
- 우하단 모서리에 작은 배지: "BETA · 2026" (둥근 모서리 캡슐, 1px 보더)

[전체 느낌]
- 매거진 표지처럼 절제되고 고급스럽게
- 그래픽이 텍스트를 압도하지 않게 (텍스트 가독성 최우선)
- 사람·얼굴·실제 사진 절대 넣지 말 것
- 로고 같은 가짜 브랜드 마크 넣지 말 것
- 텍스트는 정확히 위에 적은 문구만 사용. 다른 문자/오타 금지.

결과는 1200x630 PNG 한 장으로 출력해줘.
```

---

## 🇺🇸 English Prompt (recommended for better text rendering)

```
Create a single modern, minimal social-share thumbnail image, exactly 1200 × 630 pixels.

BRAND / SUBJECT
- Product name: "TasteTI"
- Concept: a Korean web app that diagnoses your fashion & design taste type. Curation magazine vibe.
- Mood: refined, gallery-like, soft yet contemporary.

BACKGROUND & COLOR
- Base: off-white #FAFBFC with a very subtle warm beige gradient.
- Three soft blurred gradient blobs placed asymmetrically:
  • Top-left: coral #FF5A3C blending into pink #FF3C8E
  • Top-right: blue #2B6CF6 blending into cyan #3FC6F0
  • Bottom-center: purple #6B4DE6
- Apply heavy gaussian blur (80–120px) and 60–70% opacity so they look like ink bleeding into paper.
- A faint grid texture overlay at ~4% opacity.

CENTER TYPOGRAPHY
- Wordmark: "TasteTI"
  · Font: DM Sans (or geometric sans-serif), Bold
  · Largest visual element, cap-height around 180px
  · Color: charcoal #181E25
  · Slightly tightened tracking
- Korean tagline directly below wordmark:
  · Text: "10문항으로 발견하는 나의 취향 유형"
  · Font: Pretendard or any Korean sans-serif, Medium, ~40px
  · Color: #2E3742
- Lower caption:
  · Text: "FASHION × DESIGN TASTE CURATOR"
  · All-caps, letter-spacing 0.25em, 18px, color #6B7280

DECORATIVE
- Two or three small '✦' star marks in an accent color.
- One thin vertical line (1px, #181E25 at 30% opacity) near the left or right edge.
- A small rounded-capsule badge in the bottom-right corner with text "BETA · 2026" (1px border, no fill).

OVERALL
- Editorial magazine cover feeling. Refined and high-end.
- Strong text legibility — graphics must not overpower the type.
- No people, no faces, no photos of products.
- No fake logos or invented brand marks.
- Use ONLY the exact text strings above. No misspellings, no extra letters.

Output exactly one 1200×630 PNG.
```

---

## 🎨 컬러 팔레트 빠른 참고

| 역할 | HEX |
| --- | --- |
| 배경 | `#FAFBFC` |
| 메인 텍스트 | `#181E25` |
| 보조 텍스트 | `#2E3742` |
| 캡션 | `#6B7280` |
| 액센트 코랄 | `#FF5A3C` |
| 액센트 핑크 | `#FF3C8E` |
| 액센트 블루 | `#2B6CF6` |
| 액센트 시안 | `#3FC6F0` |
| 액센트 퍼플 | `#6B4DE6` |

---

## ✅ 받은 이미지 검수 체크리스트

- [ ] 사이즈가 정확히 1200×630 인지 (다르면 Canva/Figma로 리사이즈)
- [ ] "TasteTI" 철자 정확 (T·a·s·t·e·T·I)
- [ ] 한국어 문구 깨짐 없음 (GPT가 한글을 종종 변형시키면 한글 부분만 Figma로 직접 입혀도 됨)
- [ ] 가장자리 60px 안에 핵심 요소가 들어와 있는지
- [ ] 파일명을 정확히 `og-cover.png` 로 저장
- [ ] `public/og/` 폴더에 배치

---

## 💡 한국어 텍스트가 깨질 때 (가능성 매우 높음)

DALL·E/GPT-Image는 한글 렌더링이 불안정합니다. 권장 워크플로우:

1. 위 영문 프롬프트로 **배경 + 영문 워드마크 "TasteTI" + 캡션 "FASHION × DESIGN TASTE CURATOR"** 까지만 생성
2. 한국어 카피("10문항으로 발견하는 나의 취향 유형")는 **Figma/Canva에서 직접 타이핑해서 얹기**
3. PNG로 export → `public/og/og-cover.png`

Figma 무료, Canva도 OG 템플릿 1200×630 프리셋이 있어요.
