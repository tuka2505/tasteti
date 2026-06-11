// scripts/prerenderOg.js
// Vite plugin: after build, write per-type static HTML files so SNS crawlers
// (Kakao, Facebook, X) see the correct Open Graph tags for each route.
//
// Generates:
//   dist/r/type1.html ... dist/r/type8.html
//   dist/match.html
// Each is a copy of dist/index.html with the OG/Twitter meta tags swapped.

import fs from "node:fs/promises";
import path from "node:path";

// We intentionally inline the type metadata needed for OG here so this plugin
// has zero runtime deps on the React side and is safe to run in any context.
const TYPES = [
  { id: "type1", name: "콰이어트 럭셔리", tag: "로고는 없지만, 아는 사람은 압니다." },
  { id: "type2", name: "올드머니 클래식", tag: "시대를 타지 않는 정통의 격조." },
  { id: "type3", name: "테크 미니멀", tag: "기능이 곧 미학. 도시를 위한 미래적 절제." },
  { id: "type4", name: "워크웨어 헤리티지", tag: "오래 입을수록 먋이 살아나는 작업복 감성." },
  { id: "type5", name: "모던 아방가르드", tag: "옷을 예술처럼. 독특한 형태가 곧 메시지." },
  { id: "type6", name: "로맨틱 레트로", tag: "지난 시대의 낭만을 오늘 입는다." },
  { id: "type7", name: "하이프 스트릿", tag: "지금 이 순간 가장 뜨거운." },
  { id: "type8", name: "그런지 빈티지", tag: "정돈되지 않은 멋. 흐트러짐에서 찾는 자유." },
];

const SITE_URL = "https://lena-tasteti.vercel.app";
const FALLBACK_OG = `${SITE_URL}/og/og-cover.png`;

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Replace OG/Twitter/canonical/title meta in the given HTML string.
 */
function rewriteMeta(html, { title, description, url, image, imageAlt }) {
  // <title>
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);

  // description
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );

  // canonical
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(url)}" />`
  );

  // og:title
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  // og:description
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  // og:url
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(url)}" />`
  );
  // og:image (both forms)
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(image)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:secure_url" content="${escapeHtml(image)}" />`
  );
  // og:image:alt
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`
  );

  // twitter
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`
  );

  return html;
}

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/**
 * @returns {import('vite').Plugin}
 */
export default function prerenderOgPlugin() {
  return {
    name: "tasteti-prerender-og",
    apply: "build",
    async closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const indexPath = path.join(distDir, "index.html");
      const base = await fs.readFile(indexPath, "utf8");

      const generated = [];

      // -- per-type result pages --
      const rDir = path.join(distDir, "r");
      await fs.mkdir(rDir, { recursive: true });

      for (const t of TYPES) {
        const title = `${t.name} · TasteTI`;
        const desc = `${t.tag} — 10문항으로 발견하는 나의 패션·디자인 취향 유형. 큐레이션 브랜드 추천까지.`;
        const url = `${SITE_URL}/r/${t.id}`;
        // Per-type image preferred; if user hasn't created it yet the file
        // simply won't exist and crawlers will fall back gracefully (and the
        // main og-cover.png is still listed in the og:image of /index.html).
        const typeImg = `${SITE_URL}/og/types/${t.id}.png`;
        const typeImgFile = path.join(distDir, "og", "types", `${t.id}.png`);
        const image = (await fileExists(typeImgFile)) ? typeImg : FALLBACK_OG;
        const imageAlt = `TasteTI 결과 — ${t.name}`;

        const html = rewriteMeta(base, { title, description: desc, url, image, imageAlt });
        const outPath = path.join(rDir, `${t.id}.html`);
        await fs.writeFile(outPath, html, "utf8");
        generated.push(path.relative(distDir, outPath));
      }

      // -- match page --
      {
        const title = "취향 궁합 — TasteTI";
        const desc = "두 사람의 취향 유형을 합쳐 호환도와 공통 브랜드를 확인하는 TasteTI 매치.";
        const url = `${SITE_URL}/match`;
        const image = FALLBACK_OG;
        const imageAlt = "TasteTI 취향 궁합";
        const html = rewriteMeta(base, { title, description: desc, url, image, imageAlt });
        const outPath = path.join(distDir, "match.html");
        await fs.writeFile(outPath, html, "utf8");
        generated.push(path.relative(distDir, outPath));
      }

      // Brief log
      // eslint-disable-next-line no-console
      console.log(
        `\n[tasteti-prerender-og] generated ${generated.length} static HTML files:\n  - ` +
          generated.join("\n  - ") +
          "\n"
      );
    },
  };
}
