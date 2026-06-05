# Open Graph 썸네일 (카카오톡 / 페이스북 / 트위터 공유용)

이 폴더는 SNS 링크 공유 시 표시되는 **썸네일 이미지(Open Graph image)** 를 보관합니다.

## 파일 목록

| 파일명 | 용도 | 사이즈 | 비고 |
| --- | --- | --- | --- |
| `og-cover.png` | **메인 공유 썸네일** (모든 페이지 공통) | `1200 × 630 px` | 필수 — 카톡/페북/트위터 공통 |
| `og-cover-square.png` | (선택) 카톡 정사각 미리보기 보조 | `800 × 800 px` | 일부 카톡 환경에서 정사각으로 보이는 경우 대비 |
| `types/type1.png` ~ `types/type8.png` | 결과 유형별 썸네일 (`/r/typeN`) | `1200 × 630 px` | 있으면 빌드 시 자동으로 유형별 URL OG에 반영 |

> ✅ 유형별 결과 페이지(`/r/type1` 등)는 빌드 시 정적 HTML이 만들어집니다 ([scripts/prerenderOg.js](../../scripts/prerenderOg.js)).
> `public/og/types/typeN.png` 파일이 있으면 자동으로 해당 유형 OG에 박히고, 없으면 메인 `og-cover.png`로 폴백합니다.
>
> **현재 상태:** `types/typeN.png` 8장은 아직 미생성 → 전부 메인 `og-cover.png`로 폴백 중. 사이트 안에서는 각 유형의 **유니코드 글리프**(◯ ✦ ◆ ▲ ◬ ❀ ★ ✺)가 자리표시로 들어가 있어, 실제 이미지가 도착하면 그대로 교체하면 됩니다.

## 스펙 규칙 (Kakao 공식 권장)

- **권장 비율**: 1.91 : 1
- **권장 해상도**: 1200 × 630 px (최소 600 × 315 이상, 200 × 200 이상 필수)
- **포맷**: PNG 또는 JPG (PNG 권장 — 텍스트 선명도)
- **용량**: **5MB 이하** (1MB 이하 권장 — 카톡 캐싱 속도 ↑)
- **세이프 영역**: 가장자리 60px는 잘릴 수 있으니 텍스트/로고 피하기
- **색**: 어두운 배경엔 밝은 텍스트, 반드시 명도 대비 ≥ 4.5:1

## 적용 방법

1. 이 폴더에 `og-cover.png` 파일을 넣는다.
2. 별도 코드 수정 필요 없음. (`index.html`에 이미 메타 태그 세팅됨)
3. 배포(`vercel --prod`) 후 카카오 캐시 갱신 필요:
   - https://developers.kakao.com/tool/debugger/sharing 접속
   - 사이트 URL 입력 → **초기화** 버튼 클릭
4. 페이스북 캐시는 https://developers.facebook.com/tools/debug/ 에서 동일하게 초기화.

## 현재 배포 도메인

- **Production**: https://lena-tasteti.vercel.app/
- OG 이미지 절대경로: `https://lena-tasteti.vercel.app/og/og-cover.png`

도메인 변경 시 `index.html`의 `og:url`, `og:image`, `og:image:secure_url`, `twitter:image`, `<link rel="canonical">` 5곳을 함께 교체.
