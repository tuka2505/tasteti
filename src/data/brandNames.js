// src/data/brandNames.js
// Mapping of brand identifier (as stored in types.js) → display pair.
// `primary` is the headline (Korean if Korean-original, English otherwise);
// `secondary` is the complementary reading.
// Brands stored as "EnglishName(한국어)" in types.js are parsed automatically,
// but we also keep an explicit map here for clarity / fallback.

export const BRAND_NAMES = {
  // ===== type1 / type2 — quiet luxury & old money =====
  "The Row":                          { en: "The Row",                          ko: "더 로우" },
  "Lemaire":                          { en: "Lemaire",                          ko: "르메르" },
  "Jil Sander":                       { en: "Jil Sander",                       ko: "질 샌더" },
  "Studio Nicholson":                 { en: "Studio Nicholson",                 ko: "스튜디오 니콜슨" },
  "Toteme":                           { en: "Toteme",                           ko: "토템" },
  "COS":                              { en: "COS",                              ko: "코스" },
  "Brunello Cucinelli":               { en: "Brunello Cucinelli",               ko: "브루넬로 쿠치넬리" },
  "Ralph Lauren Purple Label":        { en: "Ralph Lauren Purple Label",        ko: "랄프로렌 퍼플 라벨" },
  "Drake's":                          { en: "Drake's",                          ko: "드레익스" },
  "Aspesi":                           { en: "Aspesi",                           ko: "아스페시" },
  "Ralph Lauren":                     { en: "Ralph Lauren",                     ko: "랄프로렌" },
  "Polo Ralph Lauren":                { en: "Polo Ralph Lauren",                ko: "폴로 랄프로렌" },
  "Our Legacy":                       { en: "Our Legacy",                       ko: "아워레가시" },

  // ===== type3 — tech minimal =====
  "Acne Studios":                     { en: "Acne Studios",                     ko: "아크네 스튜디오" },
  "Arc'teryx Veilance":               { en: "Arc'teryx Veilance",               ko: "아크테릭스 베일런스" },
  "Arc'teryx":                        { en: "Arc'teryx",                        ko: "아크테릭스" },
  "ACRONYM":                          { en: "ACRONYM",                          ko: "아크로님" },
  "A-COLD-WALL*":                     { en: "A-COLD-WALL*",                     ko: "어 콜드 월" },
  "1017 ALYX 9SM":                    { en: "1017 ALYX 9SM",                    ko: "알릭스" },
  "Nike ACG":                         { en: "Nike ACG",                         ko: "나이키 ACG" },

  // ===== type4 — workwear heritage =====
  "visvim":                           { en: "visvim",                           ko: "비즈빔" },
  "KAPITAL":                          { en: "KAPITAL",                          ko: "캐피탈" },
  "Needles":                          { en: "Needles",                          ko: "니들스" },
  "Engineered Garments":              { en: "Engineered Garments",              ko: "엔지니어드 가먼츠" },
  "Nigel Cabourn":                    { en: "Nigel Cabourn",                    ko: "나이젤 카본" },
  "Carhartt WIP":                     { en: "Carhartt WIP",                     ko: "칼하트 WIP" },
  "Dickies":                          { en: "Dickies",                          ko: "디키즈" },

  // ===== type5 — modern avant-garde =====
  "Maison Margiela":                  { en: "Maison Margiela",                  ko: "메종 마르지엘라" },
  "Yohji Yamamoto":                   { en: "Yohji Yamamoto",                   ko: "요지 야마모토" },
  "Comme des Garçons":                { en: "Comme des Garçons",                ko: "꼼데가르송" },
  "Rick Owens":                       { en: "Rick Owens",                       ko: "릭 오웬스" },
  "Y's by Yohji Yamamoto":            { en: "Y's by Yohji Yamamoto",            ko: "와이즈 바이 요지 야마모토" },
  "MM6 Maison Margiela":              { en: "MM6 Maison Margiela",              ko: "MM6 메종 마르지엘라" },
  "Rick Owens DRKSHDW":               { en: "Rick Owens DRKSHDW",               ko: "릭 오웬스 다크쉐도우" },
  "Ground Y":                         { en: "Ground Y",                         ko: "그라운드 와이" },

  // ===== type6 — romantic retro =====
  "Cecilie Bahnsen":                  { en: "Cecilie Bahnsen",                  ko: "세실리에 반센" },
  "Jacquemus":                        { en: "Jacquemus",                        ko: "자크뮈스" },
  "Simone Rocha":                     { en: "Simone Rocha",                     ko: "시몬 로샤" },
  "Molly Goddard":                    { en: "Molly Goddard",                    ko: "몰리 고다드" },
  "Ganni":                            { en: "Ganni",                            ko: "가니" },

  // ===== type7 — hype street =====
  "Fear of God":                      { en: "Fear of God",                      ko: "피어 오브 갓" },
  "Amiri":                            { en: "Amiri",                            ko: "아미리" },
  "Rhude":                            { en: "Rhude",                            ko: "루드" },
  "Palm Angels":                      { en: "Palm Angels",                      ko: "팜 엔젤스" },
  "Supreme":                          { en: "Supreme",                          ko: "슈프림" },
  "Stüssy":                           { en: "Stüssy",                           ko: "스투시" },
  "Fear of God ESSENTIALS":           { en: "Fear of God ESSENTIALS",           ko: "피어 오브 갓 에센셜" },

  // ===== type8 — grunge vintage =====
  "Undercover":                       { en: "Undercover",                       ko: "언더커버" },
  "Raf Simons":                       { en: "Raf Simons",                       ko: "라프 시몬스" },
  "Guess USA Vintage":                { en: "Guess USA Vintage",                ko: "게스 USA 빈티지" },
  "Enfants Riches Déprimés":          { en: "Enfants Riches Déprimés",          ko: "앙팡 리쉬 데프리메" },
  "Bode":                             { en: "Bode",                             ko: "보드" },
  "빈티지플러스":                       { en: "Vintage Plus",                      ko: "빈티지플러스" },
  "마르디 메크르디":                    { en: "Mardi Mercredi",                    ko: "마르디 메크르디" },

  // ===== Korean brands stored in types.js =====
  "포터리(POTTERY)":                   { en: "POTTERY",                          ko: "포터리" },
  "오디너리피플":                       { en: "Ordinary People",                  ko: "오디너리피플" },
  "유니폼브릿지":                       { en: "Uniform Bridge",                   ko: "유니폼브릿지" },
  "준지(JUUN.J)":                      { en: "JUUN.J",                           ko: "준지" },
  "우영미(WOOYOUNGMI)":                { en: "WOOYOUNGMI",                       ko: "우영미" },
  "비이커(BEAKER)":                    { en: "BEAKER",                           ko: "비이커" },
  "라이프워크":                         { en: "Life Work",                        ko: "라이프워크" },
  "포스트아카이브팩션(PAF)":             { en: "Post Archive Faction (PAF)",       ko: "포스트아카이브팩션" },
  "코드그라피":                         { en: "Codegraphy",                       ko: "코드그라피" },
  "어콜드월":                           { en: "A-Cold-Wall (KR)",                 ko: "어콜드월" },
  "오어슬로우(orSlow)":                 { en: "orSlow",                           ko: "오어슬로우" },
  "인사일런스":                         { en: "Insilence",                        ko: "인사일런스" },
  "디키즈":                             { en: "Dickies",                          ko: "디키즈" },
  "르917(LE17SEPTEMBRE)":              { en: "LE17SEPTEMBRE",                    ko: "르917" },
  "아워레가시(Our Legacy)":             { en: "Our Legacy",                       ko: "아워레가시" },
  "시엔느(SIENNE)":                    { en: "SIENNE",                           ko: "시엔느" },
  "마뗑킴(MATIN KIM)":                 { en: "MATIN KIM",                        ko: "마뗑킴" },
  "르쥬르(LE JOUR)":                   { en: "LE JOUR",                          ko: "르쥬르" },
  "어널씽(unaffected)":                { en: "unaffected",                       ko: "어널씽" },
  "아더에러(ADER error)":              { en: "ADER error",                       ko: "아더에러" },
  "마르디 메크르디(Mardi Mercredi)":    { en: "Mardi Mercredi",                   ko: "마르디 메크르디" },
  "디스이즈네버댓(thisisneverthat)":    { en: "thisisneverthat",                  ko: "디스이즈네버댓" },
  "앤더슨벨(Andersson Bell)":          { en: "Andersson Bell",                   ko: "앤더슨벨" },
  "빈집(Vinzip)":                     { en: "Vinzip",                           ko: "빈집" },
};

// Fallback parser: extract "Foo(한글)" pattern.
function parseParens(raw) {
  const m = raw.match(/^([^()（）]+)[（(]([^()（）]+)[)）]$/);
  if (!m) return null;
  const a = m[1].trim();
  const b = m[2].trim();
  // If first part contains Hangul, treat as ko + en, else en + ko.
  const hasHangul = (s) => /[\uAC00-\uD7AF]/.test(s);
  if (hasHangul(a) && !hasHangul(b)) return { ko: a, en: b };
  if (!hasHangul(a) && hasHangul(b)) return { en: a, ko: b };
  return { en: a, ko: b };
}

export function resolveBrand(raw) {
  if (BRAND_NAMES[raw]) return BRAND_NAMES[raw];
  const parsed = parseParens(raw);
  if (parsed) return parsed;
  // No translation known — show original on both lines (secondary hidden by component).
  const hasHangul = /[\uAC00-\uD7AF]/.test(raw);
  return hasHangul ? { ko: raw, en: "" } : { en: raw, ko: "" };
}
