// src/data/compatibility.js
//
// 8개 유형 사이의 28쌍 취향 궁합 데이터.
// - score: 0-100 (취향 호환도)
// - mood: 라벨 (베스트 매치 / 잘 어울려요 / 흥미로운 균형 / 콘트라스트)
// - note: 두 사람을 한 줄로 묘사 (호환 이유 또는 매력 포인트)
//
// 키는 항상 "작은ID|큰ID" 형식 (예: "type1|type3"). 조회는 getCompatibility() 사용.

import { types } from "./types.js";

export const compatibilityMatrix = {
  // 콰이어트 럭셔리(1) ↔
  "type1|type2": {
    score: 92,
    mood: "베스트 매치",
    note: "둘 다 ‘목소리 큰 옷’을 안 좋아함. 옷장 색은 비슷한데 한 쪽은 모던, 한 쪽은 헤리티지로 결이 갈리는 정도. 같이 살아도 옷장 공유 가능한 사이.",
    shared: ["무채색·뉴트럴 톤", "오래 가는 완성도", "절제된 실루엣"],
  },
  "type1|type3": {
    score: 90,
    mood: "베스트 매치",
    note: "둘 다 미니멀 모던. 한 쪽이 소재의 럭셔리에 몰입한다면 한 쪽은 기능성에 몰입. 같은 카페에서 마주 앉아 있어도 잘 어울리는 룩.",
    shared: ["모노톤", "직선적 실루엣", "디테일 페티시"],
  },
  "type1|type4": {
    score: 72,
    mood: "흥미로운 균형",
    note: "한 쪽은 캐시미어, 한 쪽은 셀비지 데님. 정반대 같지만 ‘좋은 소재 알아보는 눈’이라는 핵심이 같음. 의외로 대화 길어지는 조합.",
    shared: ["소재 디테일에 진심", "타이밍 좋은 무채색"],
  },
  "type1|type5": {
    score: 88,
    mood: "베스트 매치",
    note: "둘 다 ‘옷이 사람을 가린다’를 싫어함. 차이는 형태의 과감함뿐. 같이 다니면 한 쪽이 캔버스, 한 쪽이 조각상 같은 그림.",
    shared: ["블랙 위주 팔레트", "실루엣 중심 사고", "트렌드 무관"],
  },
  "type1|type6": {
    score: 68,
    mood: "콘트라스트",
    note: "한 쪽은 자른 듯한 직선, 한 쪽은 흩날리는 곡선. 룩북에 같이 세우면 의외로 잘 받는 정통-로맨틱 콘트라스트.",
    shared: ["완성도에 대한 집착"],
  },
  "type1|type7": {
    score: 62,
    mood: "콘트라스트",
    note: "한 쪽은 ‘아는 사람은 안다’, 한 쪽은 ‘모두가 알아야 한다’. 가치관은 정반대지만 둘 다 옷에 진심이라 대화는 의외로 통함.",
    shared: ["브랜드 깊이"],
  },
  "type1|type8": {
    score: 52,
    mood: "다른 우주",
    note: "다림질에 인생을 거는 쪽 vs 다림질을 일부러 안 하는 쪽. 같이 옷장 쓰면 큰일 나는 조합. 그래서 오히려 재밌음.",
    shared: ["옷에 진심"],
  },

  // 올드머니 클래식(2) ↔
  "type2|type3": {
    score: 70,
    mood: "흥미로운 균형",
    note: "한 쪽은 트위드, 한 쪽은 고어텍스. 둘 다 ‘쓸데없는 장식’을 싫어해서 결국 같은 결론으로 도착함.",
    shared: ["미니멀 베이스", "기능에 대한 존중"],
  },
  "type2|type4": {
    score: 88,
    mood: "베스트 매치",
    note: "헤리티지를 사랑하는 두 사람. 한 쪽은 클럽 재킷, 한 쪽은 워크 재킷일 뿐 둘 다 ‘오래 입을 옷’ 신봉자. 함께 빈티지숍 사냥 갈 절친 조합.",
    shared: ["빈티지 무드", "이야기 있는 옷", "내구성"],
  },
  "type2|type5": {
    score: 74,
    mood: "흥미로운 균형",
    note: "정통의 정수 vs 정통의 해체. 본질은 같은 클래시컬 코드를 다루는데, 한 쪽은 보존하고 한 쪽은 부숨. 미술관에 함께 다니기 좋음.",
    shared: ["클래식한 기반", "테일러링 감수성"],
  },
  "type2|type6": {
    score: 85,
    mood: "잘 어울려요",
    note: "트위드 자켓 + 플로럴 원피스. 영국 시골 별장 무드의 두 사람. 빈티지·아카이브에 둘 다 약해서 주말 일정이 비슷할 확률 높음.",
    shared: ["빈티지 사랑", "클래식 코드", "낭만"],
  },
  "type2|type7": {
    score: 55,
    mood: "다른 우주",
    note: "200년 묵은 헤리티지 vs 다음 주 드롭. 시간 감각이 완전히 다른 두 사람. 그래도 ‘진짜’를 알아보는 눈은 비슷함.",
    shared: ["브랜드 정통성"],
  },
  "type2|type8": {
    score: 64,
    mood: "콘트라스트",
    note: "양복 단추 끝까지 잠그는 쪽 vs 셔츠 끝자락 안 넣는 쪽. 같은 빈티지 옷도 정반대로 입음. 그래서 같이 사진 찍으면 그림이 됨.",
    shared: ["빈티지 무드"],
  },

  // 테크 미니멀(3) ↔
  "type3|type4": {
    score: 92,
    mood: "베스트 매치",
    note: "둘 다 미니멀·스트릿. 한 쪽은 도시의 미래, 한 쪽은 작업장의 과거에서 영감을 가져옴. 카고팬츠와 멀티포켓의 형제 같은 사이.",
    shared: ["기능 미학", "스트릿 베이스", "내구성"],
  },
  "type3|type5": {
    score: 70,
    mood: "흥미로운 균형",
    note: "한 쪽은 사이버펑크, 한 쪽은 가르송 스타일. 미래주의라는 공통 키워드. 동선이 비슷한데 한 쪽은 옷이 무기, 한 쪽은 옷이 조각.",
    shared: ["모던 코드", "블랙 베이스"],
  },
  "type3|type6": {
    score: 55,
    mood: "다른 우주",
    note: "고어텍스 vs 레이스. 키워드 완전히 반대. 같이 데이트룩 짜라고 하면 가장 곤란해할 조합.",
    shared: ["옷에 대한 애정"],
  },
  "type3|type7": {
    score: 90,
    mood: "베스트 매치",
    note: "둘 다 스트릿·모던. 한 쪽이 절제로 다듬는다면 한 쪽은 과감하게 부풀림. 같은 편집숍 단골일 가능성 높음.",
    shared: ["스트릿 컬처", "모던 무드", "스니커 컬렉션"],
  },
  "type3|type8": {
    score: 73,
    mood: "흥미로운 균형",
    note: "한 쪽은 깔끔한 도시, 한 쪽은 거친 시골. 스트릿이라는 같은 출발점에서 정반대로 진화한 케이스.",
    shared: ["스트릿 베이스", "레이어드 감각"],
  },

  // 워크웨어 헤리티지(4) ↔
  "type4|type5": {
    score: 58,
    mood: "다른 우주",
    note: "닳은 데님 vs 비대칭 드레이프. 영감의 원천이 완전히 다름. 그래도 ‘완성도 무관한 가짜’를 둘 다 싫어함.",
    shared: ["진짜에 대한 본능"],
  },
  "type4|type6": {
    score: 70,
    mood: "흥미로운 균형",
    note: "농부의 작업복 vs 시골 별장의 드레스. 둘 다 ‘과거에서 가져온 옷’을 사랑하지만 분위기가 정반대.",
    shared: ["빈티지 사랑", "스토리텔링"],
  },
  "type4|type7": {
    score: 75,
    mood: "흥미로운 균형",
    note: "Carhartt를 진짜 일하는 사람처럼 입는 쪽 vs Carhartt를 룩북처럼 입는 쪽. 같은 브랜드 다른 해석.",
    shared: ["스트릿 베이스", "오버사이즈 핏"],
  },
  "type4|type8": {
    score: 93,
    mood: "베스트 매치",
    note: "둘 다 워싱된 옷, 닳은 디테일, 레이어드의 신봉자. 한 쪽은 정통 헤리티지, 한 쪽은 그런지 믹스라는 차이뿐. 같이 빈티지 마켓 가면 5시간은 기본.",
    shared: ["빈티지·구제", "레이어드", "내구성"],
  },

  // 모던 아방가르드(5) ↔
  "type5|type6": {
    score: 90,
    mood: "베스트 매치",
    note: "맥시멀·클래식의 두 갈래. 한 쪽은 검은 조각, 한 쪽은 분홍 드레이프. 같이 다니면 패션위크 게스트 같음.",
    shared: ["조형적 실루엣", "디자이너 감수성", "비-트렌드"],
  },
  "type5|type7": {
    score: 88,
    mood: "베스트 매치",
    note: "둘 다 ‘옷이 시끄러워야 한다’는 신념. 한 쪽은 형태로, 한 쪽은 로고로 외침. 미술관과 클럽 어디든 둘 다 어울림.",
    shared: ["맥시멀리즘", "모던 코드", "존재감"],
  },
  "type5|type8": {
    score: 75,
    mood: "흥미로운 균형",
    note: "건축처럼 정돈된 해체 vs 마구잡이로 흐트러진 해체. 둘 다 ‘정형’을 거부한다는 점에서 친척.",
    shared: ["맥시멀 무드", "안티-컨벤션"],
  },

  // 로맨틱 레트로(6) ↔
  "type6|type7": {
    score: 68,
    mood: "콘트라스트",
    note: "꽃 무늬 vs 그래픽 로고. 무드는 정반대지만 둘 다 ‘옷으로 기분을 표현’하는 점은 같음. 컬러풀한 쪽끼리.",
    shared: ["맥시멀 컬러", "표현 욕구"],
  },
  "type6|type8": {
    score: 85,
    mood: "잘 어울려요",
    note: "빈티지 원피스 + 가죽 재킷의 조합. 70s-90s 록 뮤지션 커플 같은 그림. 둘 다 ‘완벽함’보다 ‘분위기’를 중시.",
    shared: ["빈티지 무드", "레이어드", "스토리"],
  },

  // 하이프 스트릿(7) ↔
  "type7|type8": {
    score: 92,
    mood: "베스트 매치",
    note: "둘 다 맥시멀·스트릿. 한 쪽은 새 드롭으로, 한 쪽은 구제 믹스로 임팩트를 만듦. 패션 인스타에서 가장 많이 마주칠 조합.",
    shared: ["스트릿 컬처", "오버사이즈", "레이어드"],
  },
};

/**
 * Look up compatibility between two type IDs (any order).
 * Returns null if same type or invalid input.
 */
export function getCompatibility(idA, idB) {
  if (!idA || !idB || idA === idB) return null;
  const key = [idA, idB].sort().join("|");
  const entry = compatibilityMatrix[key];
  if (!entry) return null;
  return {
    ...entry,
    a: types[axisKeyOf(idA)] ? idA : null,
    b: types[axisKeyOf(idB)] ? idB : null,
  };
}

/**
 * For a given type ID, return all 7 other types ranked by compatibility score (desc).
 */
export function getRankedCompatibility(typeId) {
  if (!typeId) return [];
  const others = Object.values(types)
    .map((t) => t.id)
    .filter((id) => id !== typeId);

  return others
    .map((otherId) => {
      const key = [typeId, otherId].sort().join("|");
      const entry = compatibilityMatrix[key];
      return entry
        ? { otherId, ...entry }
        : { otherId, score: 0, mood: "데이터 없음", note: "", shared: [] };
    })
    .sort((x, y) => y.score - x.score);
}

/**
 * Compute the shared brands between two types (using their "high" lists by default).
 */
export function getSharedBrands(idA, idB, tier = "brandsHigh") {
  const a = Object.values(types).find((t) => t.id === idA);
  const b = Object.values(types).find((t) => t.id === idB);
  if (!a || !b) return [];
  const setA = new Set(a[tier] ?? []);
  return (b[tier] ?? []).filter((brand) => setA.has(brand));
}

// Helper: reverse-lookup the axis-key for a typeId (used only internally above).
function axisKeyOf(typeId) {
  for (const [k, v] of Object.entries(types)) {
    if (v.id === typeId) return k;
  }
  return null;
}
