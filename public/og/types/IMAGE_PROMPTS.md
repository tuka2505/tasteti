# 유형별 OG 썸네일 — GPT 이미지 제작 프롬프트 (8장)

이 폴더는 결과 페이지(`/r/typeN`) 카톡·페북·X 공유 시 표시되는 **유형별 썸네일**을 보관합니다.
파일이 있으면 빌드 스크립트가 자동으로 해당 유형 OG에 박아주고, 없으면 메인 `/og/og-cover.png`로 폴백합니다.

---

## 📐 모든 이미지 공통 스펙

- **사이즈**: 정확히 `1200 × 630 px` (Open Graph 표준, 1.91 : 1)
- **포맷**: PNG (배경 불투명)
- **세이프존**: 가장자리 60px 안쪽에 핵심 요소 배치 (잘림 방지)
- **저장 경로**: `public/og/types/typeN.png` — 파일명 정확히 지킬 것
- **용량**: 1MB 이하 권장 (TinyPNG 등으로 압축)

---

## 🧭 GPT에게 던지는 공통 컨텍스트 (모든 프롬프트 앞에 자동 들어가 있음)

GPT는 우리 서비스를 모릅니다. 그래서 각 프롬프트 안에 다음 컨텍스트를
**매번 반복해서** 넣어 두었습니다. 그대로 복사해서 사용하면 됩니다.

> 우리는 “TasteTI”라는 한국어 웹 서비스를 만들고 있다.
> 사용자가 10문항에 답하면 패션·디자인 취향을 8가지 유형 중 하나로 진단해 준다.
> 결과를 공유했을 때 카카오톡·페이스북·트위터에서 보이는 **유형별 썸네일 이미지** 한 장을 만들어 달라.
> 매거진 표지나 갤러리 포스터 같은 **고급스럽고 절제된 에디토리얼 무드**를 유지하고,
> 사람·얼굴·실제 상품 사진·진짜 브랜드 로고는 절대 넣지 말 것.

---

## ✅ 검수 체크리스트 (받은 이미지마다)

- [ ] 사이즈가 정확히 1200 × 630
- [ ] "TasteTI" 철자가 맞는지 (T·a·s·t·e·T·I) — DALL·E는 종종 변형시킴
- [ ] 한국어 유형명이 깨지지 않았는지 (깨졌다면 영문/형태만 받고 Figma로 한글 얹기)
- [ ] 텍스트가 가장자리 60px 안쪽에 있는지
- [ ] 파일명을 정확히 `typeN.png` 로 저장
- [ ] `public/og/types/` 폴더에 배치

---

## 💡 한글 깨짐 대응 워크플로우 (강력 권장)

DALL·E/GPT-Image는 한글이 거의 항상 깨집니다. 권장 흐름:

1. 각 프롬프트의 **영문 부분만** 생성 (배경 그라데이션 + 영문 워드마크 "TasteTI" + 영문 키워드들)
2. 한국어 유형명("콰이어트 럭셔리" 등)은 **Figma/Canva에서 직접 타이핑해서 얹기**
3. PNG로 export → `public/og/types/typeN.png`

8장 모두 동일한 레이아웃 골격을 쓰므로 Figma 템플릿 한 번 만들어 두면 8개 빠르게 찍을 수 있어요.

---
---

# 🎨 8가지 유형별 프롬프트

각 프롬프트는 자체 완결형(self-contained)입니다. ChatGPT의 이미지 생성에 그대로 붙여넣으세요.

---

## TYPE 01 — 콰이어트 럭셔리 (Quiet Luxury)

**파일명**: `type1.png`
**무드 키워드**: 미니멀 럭셔리 · 톤온톤 · 정제된 실루엣 · 캐시미어 · 차콜
**팔레트**: 차콜 그라데이션 `#181E25` → `#2E3742`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels (Open Graph standard, 1.91:1).
- PNG, opaque background.
- Keep all key elements (typography, badges) inside a 60px safe margin from every edge.

TYPE BEING REPRESENTED:
- Result Type 01 — "Quiet Luxury"
- Korean name: "콰이어트 럭셔리"
- Mood: silent wealth. The clothes themselves don't shout, but anyone who knows fabric and tailoring recognizes the quality immediately. Think cashmere, monochrome tonal layering, perfect shoulder lines.

VISUAL TREATMENT:
- Background: a deep charcoal gradient from #181E25 (top-left) to #2E3742 (bottom-right). Add a faint paper grain or microscopic noise texture at very low opacity (3–5%) so the dark surface feels matte and tactile, not flat.
- Atmosphere: one soft, very blurred gradient blob in the top-right corner — warm ivory #F0EAD8 fading to transparent, gaussian blur ~140px, 30% opacity. It should feel like a single ray of museum light on a dark wall.
- A thin 1px vertical hairline rule, #FFFFFF at 16% opacity, sitting about 90px from the right edge, running the full height. Editorial detail.

TYPOGRAPHY (left side, vertically centered):
- Eyebrow line at top: "TASTE TYPE · 01" — uppercase, geometric sans-serif, 14px, letter-spacing 0.28em, color #FFFFFF at 60% opacity.
- Main wordmark (largest element): "TasteTI" — DM Sans or geometric sans-serif, Bold, italic, cap-height ~120px, color #FFFFFF, slightly tightened tracking. This is the brand mark.
- Korean type name directly below the wordmark: "콰이어트 럭셔리" — Pretendard or any Korean sans-serif, Medium, ~44px, color #FFFFFF at 88% opacity. (If Korean rendering is unstable, leave a clear blank reserved space of about 50px tall for this line — I will add it manually in Figma.)
- English tagline at the bottom-left: "QUIET LUXURY · SUBTLE · TONAL" — uppercase, 14px, letter-spacing 0.24em, color #FFFFFF at 50% opacity.

DECORATIVE:
- A small rounded-capsule badge at the bottom-right corner with the text "01 / 08" — 1px border #FFFFFF at 35% opacity, no fill, padding 6px 14px, font 12px letter-spacing 0.18em.
- Two tiny '✦' star marks in warm ivory #F0EAD8 floating near the upper-right blob, one larger (12px), one smaller (8px), ~30% opacity. Subtle, not festive.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed above. No invented words, no extra letters.
- Absolutely no human figures, faces, body parts, or photographs.
- No invented brand logos. "TasteTI" wordmark is the only mark.
- Text legibility comes before decoration. The dark background must still feel premium and quiet.

Output exactly one 1200×630 PNG.
```

---

## TYPE 02 — 올드머니 클래식 (Old Money Classic)

**파일명**: `type2.png`
**무드 키워드**: 프레피 · 헤리티지 · 테일러드 · 트위드 · 보라
**팔레트**: 퍼플 그라데이션 `#6B4DE6` → `#8A6CFF`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels (Open Graph standard, 1.91:1).
- PNG, opaque background.
- Keep all key elements inside a 60px safe margin from every edge.

TYPE BEING REPRESENTED:
- Result Type 02 — "Old Money Classic"
- Korean name: "올드머니 클래식"
- Mood: timeless heritage. Tweed jackets, oxford shirts, penny loafers. The person buys clothes that will still look right in 10 years. Preppy, tailored, never trendy.

VISUAL TREATMENT:
- Background: a rich purple gradient from #6B4DE6 (top-left) to #8A6CFF (bottom-right), with a faint paper-grain noise overlay at 4% opacity for tactility.
- Add a single soft, very blurred radial bloom in warm gold #E8C892 in the bottom-left corner (gaussian blur 130px, 25% opacity) to evoke library lamplight against velvet.
- Overlay a barely-visible diagonal pinstripe pattern (1px lines, 24px spacing, #FFFFFF at 5% opacity) across the full canvas — classic suiting reference.

TYPOGRAPHY (centered horizontally, balanced top/bottom):
- Eyebrow line at top: "TASTE TYPE · 02" — uppercase geometric sans-serif, 14px, letter-spacing 0.28em, color #FFFFFF at 65% opacity.
- Main wordmark: "TasteTI" — Bold italic geometric sans-serif (DM Sans), cap-height ~130px, color #FFFFFF. Slightly tightened tracking.
- Korean type name directly below: "올드머니 클래식" — Korean sans-serif Medium, ~44px, color #FFFFFF at 90% opacity. (If Korean is unstable, leave a clean ~50px tall blank for manual overlay.)
- Lower caption: "OLD MONEY · HERITAGE · TAILORED" — uppercase, 14px, letter-spacing 0.24em, color #FFFFFF at 55% opacity.

DECORATIVE:
- Bottom-right corner: small rounded-capsule badge "02 / 08", 1px border #FFFFFF at 40% opacity, no fill.
- Optional flourish: a thin horizontal hairline rule, 60px long, #FFFFFF at 30% opacity, sitting just above the eyebrow line. Classic editorial ornament.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed.
- No people, no faces, no photographs, no real brand logos.
- Keep the overall feel quietly sophisticated, not garish — even though the color is rich.

Output exactly one 1200×630 PNG.
```

---

## TYPE 03 — 테크 미니멀 (Tech Minimal)

**파일명**: `type3.png`
**무드 키워드**: 어반 테크웨어 · 모노톤 · 기능성 · Arc'teryx · ACRONYM
**팔레트**: 블루 그라데이션 `#2B6CF6` → `#3FC6F0`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels.
- PNG, opaque background.
- All key elements inside a 60px safe margin.

TYPE BEING REPRESENTED:
- Result Type 03 — "Tech Minimal"
- Korean name: "테크 미니멀"
- Mood: urban techwear. Function as aesthetic. A monochrome palette with one piece that screams engineering — Gore-Tex, multi-pocket carriers, sealed seams.

VISUAL TREATMENT:
- Background: a vivid blue→cyan gradient from #2B6CF6 (top-left) to #3FC6F0 (bottom-right), with a fine technical grid overlay (1px lines, 32px spacing) in #FFFFFF at 6% opacity.
- Add subtle scan-line / data-grid feel: a few short bracket-like marks in the corners (5px L-shaped corners in #FFFFFF at 30% opacity) — like the rangefinder marks on a Leica viewfinder.
- One sharp diagonal highlight band crossing the canvas: a thin gradient bar (~12px tall, #FFFFFF fading to transparent, opacity 14%) at a 18° angle, evoking optical light reflection on a nylon panel.

TYPOGRAPHY (left-aligned column):
- Eyebrow at top: "TASTE TYPE · 03" — uppercase, monospaced or geometric sans-serif, 14px, letter-spacing 0.30em, color #FFFFFF at 70% opacity.
- Main wordmark: "TasteTI" — DM Sans Bold italic, cap-height ~120px, color #FFFFFF. Tracking slightly tight.
- Korean type name: "테크 미니멀" — Korean sans-serif Medium, ~44px, #FFFFFF at 90% opacity. (If Korean is unstable, leave reserved blank space.)
- Lower caption: "TECH · MONOCHROME · FUNCTION" — uppercase, 14px, letter-spacing 0.24em, color #FFFFFF at 55% opacity.

DECORATIVE:
- Bottom-right rounded-capsule badge: "03 / 08", 1px border #FFFFFF at 40%, no fill.
- A small data-tag pill at the top-right: "GORE-TEX · NYLON · SEAM-SEALED" in 10px monospaced font, #FFFFFF at 50%, inside a 1px outline rectangle (rounded 2px corners). Pure decoration, technical-spec vibe.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed.
- No people, no faces, no photographs, no real brand logos.
- Avoid making it look like a generic blue tech gradient — the grid + bracket marks + data tag should give it a clear "technical garment" mood.

Output exactly one 1200×630 PNG.
```

---

## TYPE 04 — 워크웨어 헤리티지 (Workwear Heritage)

**파일명**: `type4.png`
**무드 키워드**: 워크웨어 · 아메카지 · 러기드 · 셀비지 · 인디고
**팔레트**: 짙은 인디고 그라데이션 `#1640A8` → `#2B6CF6`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels.
- PNG, opaque background.
- All key elements inside a 60px safe margin.

TYPE BEING REPRESENTED:
- Result Type 04 — "Workwear Heritage"
- Korean name: "워크웨어 헤리티지"
- Mood: rugged honesty. Faded selvedge denim, military cargo, oiled leather boots. The person values gear that gets better with age. American workwear meets Japanese ametora.

VISUAL TREATMENT:
- Background: a deep indigo gradient from #1640A8 (top-left) to #2B6CF6 (bottom-right). Apply a noticeable woven-canvas texture overlay (think raw denim weave) at 10% opacity — small repeating diagonal threads.
- Add a faded ring stamp in the top-right corner: a 180px diameter circle outline (3px stroke, #F4E4C5 ecru at 35% opacity) with a single short horizontal mark inside, like a vintage utility brand stamp. No actual readable text inside.
- Bottom-left: subtle wear/patina — irregular lighter blue patches blurred at 60% opacity to suggest fading.

TYPOGRAPHY (left-aligned):
- Eyebrow at top: "TASTE TYPE · 04" — uppercase slab-ish or condensed sans-serif, 14px, letter-spacing 0.26em, #F4E4C5 (ecru) at 80% opacity.
- Main wordmark: "TasteTI" — DM Sans Bold italic, cap-height ~120px, color #FFFFFF.
- Korean type name: "워크웨어 헤리티지" — Korean sans-serif Medium, ~42px, color #F4E4C5 (ecru) at 95% opacity. (Reserve blank if Korean unstable.)
- Lower caption: "WORKWEAR · AMETORA · RUGGED" — uppercase, 14px, letter-spacing 0.24em, color #F4E4C5 at 60% opacity.

DECORATIVE:
- Bottom-right badge: "04 / 08", 1px ecru border at 50%, rounded capsule, no fill.
- Optional: a single small "✦" mark near the brand wordmark, in ecru, 10px, 50% opacity.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed.
- No people, no faces, no photographs, no real brand logos.
- The ecru accent is important — it warms the cold indigo and gives the heritage feel.

Output exactly one 1200×630 PNG.
```

---

## TYPE 05 — 모던 아방가르드 (Modern Avant-garde)

**파일명**: `type5.png`
**무드 키워드**: 해체주의 · 조형적 실루엣 · 아트웨어 · Margiela · Rick Owens
**팔레트**: 블랙→딥퍼플 그라데이션 `#000000` → `#6B4DE6`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels.
- PNG, opaque background.
- All key elements inside a 60px safe margin.

TYPE BEING REPRESENTED:
- Result Type 05 — "Modern Avant-garde"
- Korean name: "모던 아방가르드"
- Mood: clothing as sculpture. Asymmetric tailoring, exaggerated silhouettes, deconstruction. Belgian and Japanese designer references. The person wears black because shape alone is loud enough.

VISUAL TREATMENT:
- Background: a moody black-to-deep-purple gradient from #000000 (top-left) to #6B4DE6 (bottom-right, very subtle — purple only emerges in the lower-right quadrant). The dominant feeling is black.
- Add a single large, geometric, abstract shape overlapping the canvas: an off-center asymmetric quadrilateral (like a tilted, irregular four-sided polygon) filled with a #2A1E4F→transparent gradient at 60% opacity. It should look architectural, sculptural — not playful.
- Inside or beside the shape, place a thin 1px stroke outline of a second, mirrored polygon in #FFFFFF at 15% opacity, suggesting a pattern-cut blueprint.
- Add a small cluster of three white stitching marks (tiny dashes, each 4px) in the bottom-right corner, like the four-stitch corner detail from Maison Margiela — reference only, do not make it look like the actual logo. Just abstract white dashes.

TYPOGRAPHY (centered or slightly left, intentionally floating in negative space):
- Eyebrow at top: "TASTE TYPE · 05" — uppercase, 14px, letter-spacing 0.30em, color #FFFFFF at 60% opacity.
- Main wordmark: "TasteTI" — DM Sans Bold italic, cap-height ~130px, color #FFFFFF.
- Korean type name: "모던 아방가르드" — Korean sans-serif Medium, ~44px, #FFFFFF at 88% opacity. (Reserve blank if Korean unstable.)
- Lower caption: "DECONSTRUCTION · SCULPTURAL · ART-WEAR" — uppercase, 13px, letter-spacing 0.26em, color #FFFFFF at 50% opacity.

DECORATIVE:
- Bottom-right badge: "05 / 08", 1px white border at 40%, no fill.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed.
- No people, no faces, no photographs, no real brand logos (the stitching dashes are abstract, not a logo).
- This image should feel cold, controlled, and a little severe — high-fashion gallery energy.

Output exactly one 1200×630 PNG.
```

---

## TYPE 06 — 로맨틱 레트로 (Romantic Retro)

**파일명**: `type6.png`
**무드 키워드**: 프렌치 감성 · 레이스 · 플로럴 · 로맨틱 빈티지 · 70s
**팔레트**: 핑크→피치 그라데이션 `#FF3C8E` → `#FF7A5F`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels.
- PNG, opaque background.
- All key elements inside a 60px safe margin.

TYPE BEING REPRESENTED:
- Result Type 06 — "Romantic Retro"
- Korean name: "로맨틱 레트로"
- Mood: soft, dreamy, slightly nostalgic. Lace, small florals, puff sleeves, hand-knit cardigans. 1970s Paris meets 1990s Korean cinema. Vintage market afternoons.

VISUAL TREATMENT:
- Background: a warm pink-to-peach gradient from #FF3C8E (top-left) to #FF7A5F (bottom-right). Add a faint cream-paper texture (very mild grain) at 5% opacity to evoke a 1970s magazine page.
- Add 4–6 abstract, very soft floral shapes scattered asymmetrically — NOT realistic flowers, just rounded petal-like silhouettes in cream #FFF5E8 at 40% opacity, gaussian-blurred (radius 10px) so they feel painted, not drawn.
- One slightly larger shape in the top-right (~180px), the rest smaller (40–80px), drifting downward-left like falling petals.
- Add a thin, hand-drawn-looking serpentine line (1.5px, #FFF5E8 at 50% opacity) curving softly along the bottom-left edge — like a ribbon trail.

TYPOGRAPHY (left-aligned, ample breathing room):
- Eyebrow at top: "TASTE TYPE · 06" — uppercase, 14px, letter-spacing 0.28em, color #FFFFFF at 75% opacity.
- Main wordmark: "TasteTI" — DM Sans Bold italic, cap-height ~120px, color #FFFFFF.
- Korean type name: "로맨틱 레트로" — Korean sans-serif Medium, ~44px, color #FFFFFF at 92% opacity. (Reserve blank if Korean unstable.)
- Lower caption: "ROMANTIC · RETRO · FRENCH" — uppercase, 14px, letter-spacing 0.24em, color #FFFFFF at 60% opacity.

DECORATIVE:
- Bottom-right badge: "06 / 08", 1px white border at 50%, no fill.
- Optional: a tiny serif "♡" or "✿" mark beside the eyebrow line, in cream #FFF5E8, 14px, 70% opacity. Subtle, not cute.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed.
- No people, no faces, no photographs, no real brand logos.
- Despite the warm pink, the overall composition must still feel editorial and grown-up — NOT girly, NOT cartoonish.

Output exactly one 1200×630 PNG.
```

---

## TYPE 07 — 하이프 스트릿 (Hype Street)

**파일명**: `type7.png`
**무드 키워드**: 하입비스트 · 로고플레이 · 오버사이즈 · 드롭 · 협업
**팔레트**: 코랄→마젠타 그라데이션 `#FF5A3C` → `#FF3C8E`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels.
- PNG, opaque background.
- All key elements inside a 60px safe margin.

TYPE BEING REPRESENTED:
- Result Type 07 — "Hype Street"
- Korean name: "하이프 스트릿"
- Mood: loud, current, in-the-now. Limited drops, oversized graphic tees, bold logo plays. The person checks release calendars like an appointment book. Streetwear at maximum volume.

VISUAL TREATMENT:
- Background: a hot coral-to-magenta gradient from #FF5A3C (top-left) to #FF3C8E (bottom-right). Energetic, but composed.
- Add a strong diagonal grid of repeating chevron arrows ">" stamped lightly across the canvas (each ~24px tall, 60px spacing, #FFFFFF at 7% opacity), like a wholesale crate stamp. Conveys movement and drop-culture.
- One bold typographic stamp in the top-right: the word "LIMITED" — uppercase, condensed sans-serif, 22px, letter-spacing 0.30em, #FFFFFF at 80% opacity, sitting inside a 2px white outlined rectangle (rounded 2px) like a hand-stamp.
- A second smaller stamp under it: "DROP / 07" in 12px monospace, same outlined-rectangle treatment.

TYPOGRAPHY (left-aligned, bold and confident):
- Eyebrow at top: "TASTE TYPE · 07" — uppercase, 14px, letter-spacing 0.28em, color #FFFFFF at 80% opacity.
- Main wordmark: "TasteTI" — DM Sans Bold italic, cap-height ~130px, color #FFFFFF (let the brand feel big here, hype energy).
- Korean type name: "하이프 스트릿" — Korean sans-serif Bold (heavier than other types), ~46px, color #FFFFFF. (Reserve blank if Korean unstable.)
- Lower caption: "HYPE · STREET · OVERSIZED" — uppercase, 14px, letter-spacing 0.24em, color #FFFFFF at 65% opacity.

DECORATIVE:
- Bottom-right badge: "07 / 08", 1px white border at 60%, no fill.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed.
- No people, no faces, no photographs, no real brand logos.
- The energy is loud and confident but the composition must still feel deliberate — not noisy or cluttered.

Output exactly one 1200×630 PNG.
```

---

## TYPE 08 — 그런지 빈티지 (Grunge Vintage)

**파일명**: `type8.png`
**무드 키워드**: 그런지 · 레이어드 · 구제 믹스 · 90s 록 · 워싱
**팔레트**: 차콜→코랄 그라데이션 `#2E3742` → `#FF5A3C`

```
You are designing a single Open Graph thumbnail image for a Korean web service called "TasteTI".

CONTEXT:
TasteTI is a Korean web app that diagnoses a user's fashion & design taste through a 10-question quiz. After finishing, the user gets one of 8 taste-type results. This image is the social-share thumbnail for one specific result type. The visual should feel like a refined magazine cover or gallery poster — editorial, premium, restrained. No people, no faces, no photos of real products, no fake brand logos.

OUTPUT:
- Exactly 1200 × 630 pixels.
- PNG, opaque background.
- All key elements inside a 60px safe margin.

TYPE BEING REPRESENTED:
- Result Type 08 — "Grunge Vintage"
- Korean name: "그런지 빈티지"
- Mood: 1990s rock club, layered second-hand pieces, washed-out leather, deliberate disorder. The person looks like they got dressed in 10 seconds, but spent 30 minutes arranging the layers.

VISUAL TREATMENT:
- Background: a moody gradient from charcoal #2E3742 (top-left) to coral #FF5A3C (bottom-right), with the coral only blooming in the lower-right corner. Dominant feel: smoky and dark.
- Heavy, irregular paper-grain / film-grain texture across the entire canvas at 12% opacity. The image should look like it was photocopied or printed on rough paper.
- Add 2–3 torn-paper-edge horizontal stripes drifting across the canvas at random vertical positions: thin (8–14px tall) strips of slightly lighter charcoal #3A434F with ragged top/bottom edges, like layered zine cut-outs. Each strip at 60% opacity, gently rotated 1–3 degrees off horizontal.
- A halftone dot pattern (very small dots, ~3px, irregular spacing) overlaid in the top-right region at 8% opacity — print-shop punk reference.

TYPOGRAPHY (left-aligned, slightly tilted/rotated 1–2 degrees for an off-kilter look — but still fully readable):
- Eyebrow at top: "TASTE TYPE · 08" — uppercase, 14px, letter-spacing 0.26em, color #FFFFFF at 70% opacity.
- Main wordmark: "TasteTI" — DM Sans Bold italic, cap-height ~120px, color #FFFFFF. Tracking slightly loose to feel less polished.
- Korean type name: "그런지 빈티지" — Korean sans-serif Medium, ~44px, color #FFFFFF at 90% opacity. (Reserve blank if Korean unstable.)
- Lower caption: "GRUNGE · LAYERED · WASHED" — uppercase, 14px, letter-spacing 0.24em, color #FFFFFF at 55% opacity.

DECORATIVE:
- Bottom-right badge: "08 / 08", 1px white border at 45%, no fill, slightly rotated 1 degree for character.

CRITICAL CONSTRAINTS:
- Use ONLY the exact text strings listed.
- No people, no faces, no photographs, no real brand logos.
- The "off-kilter" rotations must be subtle (1–3°) — too much rotation hurts readability and the editorial feel.

Output exactly one 1200×630 PNG.
```

---

## 📦 정리

- 8장 모두 같은 그리드(좌측 텍스트 / 우측 데코·뱃지)를 공유합니다 → Figma에서 한 번 만들어 두면 색·텍스처만 갈아끼우면 됨
- 한글 깨짐 가능성 매우 높음 → **영문/배경만 생성받고 한국어는 Figma에서 직접 얹는 흐름**을 강력 권장
- 빌드 시 [scripts/prerenderOg.js](../../../scripts/prerenderOg.js)가 각 `typeN.png` 존재 여부를 확인해서, 있으면 그 유형 URL OG에 박고 없으면 메인 `og-cover.png`로 폴백합니다
