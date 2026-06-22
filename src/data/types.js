// src/data/types.js
export const types = {
  // 1. 콰이어트 럭셔리 (미니멀·클래식·모던)
  "-,-,+": {
    id: "type1",
    name: "콰이어트 럭셔리",
    tagline: "로고는 없지만, 아는 사람은 압니다.",
    description:
      "캐시미어 한 장의 텍스처, 어깨 라인 1cm 차이로 옷의 가치를 판단합니다. 화려한 장식 대신 소재·재단·핏의 완성도로 승부하는 스타일. 옷장은 무채색 위주지만 같은 검정도 자세히 보면 다 다른 톤이에요.",    glyph: "◯",    gradient: "linear-gradient(135deg, #181E25 0%, #2E3742 100%)",
    rarity: 8,
    illust: "/illust/type1.png",
    keywords: ["미니멀 럭셔리", "톤온톤", "정제된 실루엣"],
    music: ["앰비언트", "모던 클래식", "미니멀 재즈"],
    brandsHigh: ["The Row", "Lemaire", "Jil Sander", "Studio Nicholson", "Toteme", "준지(JUUN.J)"],
    brandsDaily: ["Toteme", "Studio Nicholson", "포터리(POTTERY)", "오디너리피플", "COS", "유니폼브릿지"],
    colorful: [],
    neutral: ["Jil Sander", "The Row", "COS"],
  },
  // 2. 올드머니 클래식 (미니멀·클래식·빈티지)
  "-,-,-": {
    id: "type2",
    name: "올드머니 클래식",
    tagline: "시대를 타지 않는 정통의 격조.",
    description:
      "10년 전 산 캐시미어 코트를 지금도 똑같이 입을 수 있는 옷장을 원합니다. 빠른 트렌드는 흘려 보내고 옥스퍼드 셔츠, 트위드 재킷, 페니로퍼처럼 검증된 클래식만 모아요. 누군가는 ‘재미없다’ 하지만 본인은 가장 안정적인 자기다움을 입고 있다 느낍니다.",    glyph: "✦",    gradient: "linear-gradient(135deg, #6B4DE6 0%, #8A6CFF 100%)",
    rarity: 11,
    illust: "/illust/type2.png",
    keywords: ["프레피", "헤리티지", "테일러드"],
    music: ["재즈 스탠다드", "보사노바", "클래식"],
    brandsHigh: ["Brunello Cucinelli", "Ralph Lauren Purple Label", "Drake's", "우영미(WOOYOUNGMI)", "Lemaire", "Aspesi"],
    brandsDaily: ["Ralph Lauren", "Drake's", "Our Legacy", "비이커(BEAKER)", "라이프워크", "Polo Ralph Lauren"],
    colorful: [],
    neutral: ["Brunello Cucinelli", "Aspesi"],
  },
  // 3. 테크 미니멀 (미니멀·스트릿·모던)
  "-,+,+": {
    id: "type3",
    name: "테크 미니멀",
    tagline: "기능이 곧 미학. 도시를 위한 미래적 절제.",
    description:
      "옷 한 벌에 방수·방풍·통기·수납이 다 들어 있길 바라는 사람. 무채색에 직선적인 실루엣, 거기에 ‘이거 뭐야?’ 싶은 한 끗 디테일을 더해서 차갑고 깔끔한 무드를 완성합니다. 출근, 출장, 등산 한 가방에 다 담아도 어색하지 않은 룩이 이상형.",    glyph: "◆",    gradient: "linear-gradient(135deg, #2B6CF6 0%, #3FC6F0 100%)",
    rarity: 13,
    illust: "/illust/type3.png",
    keywords: ["어반 테크웨어", "모노톤", "기능성"],
    music: ["미니멀 테크노", "앰비언트 일렉트로닉"],
    brandsHigh: ["Acne Studios", "Arc'teryx Veilance", "ACRONYM", "A-COLD-WALL*", "1017 ALYX 9SM", "포스트아카이브팩션(PAF)"],
    brandsDaily: ["Acne Studios", "Arc'teryx", "Nike ACG", "포스트아카이브팩션(PAF)", "코드그라피", "어콜드월"],
    colorful: ["A-COLD-WALL*"],
    neutral: ["Arc'teryx Veilance", "ACRONYM"],
  },
  // 4. 워크웨어 헤리티지 (미니멀·스트릿·빈티지)
  "-,+,-": {
    id: "type4",
    name: "워크웨어 헤리티지",
    tagline: "오래 입을수록 멋이 살아나는 작업복 감성.",
    description:
      "새 옷보다 5년 입어서 페이딩이 자연스러워진 데님이 더 좋습니다. 군용 카고, 셀비지 데님, 잘 길든 워크부츠처럼 ‘만들어진 목적이 분명한 옷’에 끌려요. 트렌드는 신경 안 쓰지만 결과적으로 가장 오래 멋있게 남는 옷장을 갖고 있죠.",    glyph: "▲",    gradient: "linear-gradient(135deg, #1640A8 0%, #2B6CF6 100%)",
    rarity: 12,
    illust: "/illust/type4.png",
    keywords: ["워크웨어", "아메카지", "러기드"],
    music: ["올드스쿨 힙합", "컨트리 블루스", "포크"],
    brandsHigh: ["visvim", "KAPITAL", "Needles", "Engineered Garments", "Nigel Cabourn", "오어슬로우(orSlow)"],
    brandsDaily: ["Carhartt WIP", "Dickies", "KAPITAL", "인사일런스", "유니폼브릿지", "디키즈"],
    colorful: ["KAPITAL", "Needles"],
    neutral: ["Carhartt WIP", "Engineered Garments"],
  },
  // 5. 모던 아방가르드 (맥시멀·클래식·모던)
  "+,-,+": {
    id: "type5",
    name: "모던 아방가르드",
    tagline: "옷을 예술처럼. 독특한 형태가 곧 메시지.",
    description:
      "지나가는 사람이 한 번 더 돌아보게 만드는 ‘이상한 실루엣’이 좋습니다. 비대칭 재단, 길게 떨어지는 라인, 비정상적으로 큰 어깨 — 옷이 옷 이상의 무언가가 되는 순간을 즐깁니다. 컬러는 보통 블랙. 형태만으로 충분히 시끄럽기 때문이에요.",    glyph: "◬",    gradient: "linear-gradient(135deg, #000000 0%, #6B4DE6 100%)",
    rarity: 9,
    illust: "/illust/type5.png",
    keywords: ["해체주의", "조형적 실루엣", "아트웨어"],
    music: ["익스페리멘탈", "아방가르드 클래식", "다크 앰비언트"],
    brandsHigh: ["Maison Margiela", "Yohji Yamamoto", "Comme des Garçons", "Rick Owens", "준지(JUUN.J)", "르917(LE17SEPTEMBRE)"],
    brandsDaily: ["Y's by Yohji Yamamoto", "MM6 Maison Margiela", "Rick Owens DRKSHDW", "아워레가시(Our Legacy)", "준지(JUUN.J)", "Ground Y"],
    colorful: ["Comme des Garçons"],
    neutral: ["Yohji Yamamoto", "Rick Owens"],
  },
  // 6. 로맨틱 레트로 (맥시멀·클래식·빈티지)
  "+,-,-": {
    id: "type6",
    name: "로맨틱 레트로",
    tagline: "지난 시대의 낭만을 오늘 입는다.",
    description:
      "퍼프 슬리브, 작은 플로럴, 손뜨개 카디건 — 손때 묻은 디테일이 잔뜩 들어간 옷에 마음이 갑니다. 70s 파리지엔이나 90s 한국 영화 속 한 장면처럼, ‘어디서 본 듯한데 어디서도 못 본’ 무드가 본인 스타일. 빈티지 마켓에서 두 시간은 거뜬히 보내요.",    glyph: "❀",    gradient: "linear-gradient(135deg, #FF3C8E 0%, #FF7A5F 100%)",
    rarity: 16,
    illust: "/illust/type6.png",
    keywords: ["프렌치 감성", "레이스·플로럴", "로맨틱 빈티지"],
    music: ["시티팝", "샹송", "드림팝"],
    brandsHigh: ["Cecilie Bahnsen", "Jacquemus", "Simone Rocha", "Molly Goddard", "시엔느(SIENNE)", "르917(LE17SEPTEMBRE)"],
    brandsDaily: ["Ganni", "Jacquemus", "시엔느(SIENNE)", "마뗑킴(MATIN KIM)", "르쥬르(LE JOUR)", "어널씽(unaffected)"],
    colorful: ["Ganni", "Molly Goddard", "Jacquemus"],
    neutral: ["Cecilie Bahnsen"],
  },
  // 7. 하이프 스트릿 (맥시멀·스트릿·모던)
  "+,+,+": {
    id: "type7",
    name: "하이프 스트릿",
    tagline: "지금 이 순간 가장 뜨거운.",
    description:
      "릴리즈 캘린더가 곧 본인 스케줄러. 협업·드롭·리셀까지 흐름을 꿰고 있고, 옷 한 벌이 ‘얼마나 일찍 입었는지’가 중요합니다. 큰 로고, 굵은 폰트, 오버사이즈 핏으로 존재감을 드러내고 이걸 어느 정도 즐기는 자기 자신을 잘 알고 있죠.",    glyph: "★",    gradient: "linear-gradient(135deg, #FF5A3C 0%, #FF3C8E 100%)",
    rarity: 17,
    illust: "/illust/type7.png",
    keywords: ["하입비스트", "로고플레이", "오버사이즈"],
    music: ["트랩", "드릴", "하이퍼팝"],
    brandsHigh: ["Fear of God", "Amiri", "Rhude", "Palm Angels", "아더에러(ADER error)", "Supreme"],
    brandsDaily: ["Stüssy", "Supreme", "Fear of God ESSENTIALS", "아더에러(ADER error)", "마르디 메크르디(Mardi Mercredi)", "디스이즈네버댓(thisisneverthat)"],
    colorful: ["Palm Angels", "마르디 메크르디(Mardi Mercredi)"],
    neutral: ["Fear of God", "Stüssy"],
  },
  // 8. 그런지 빈티지 (맥시멀·스트릿·빈티지)
  "+,+,-": {
    id: "type8",
    name: "그런지 빈티지",
    tagline: "정돈되지 않은 멋. 흐트러짐에서 찾는 자유.",
    description:
      "다림질 잘 된 옷보다 일부러 구긴 듯한 룩이 더 매력적이라 느낍니다. 90s 록스타처럼 워싱된 티에 가죽 재킷, 망가진 부츠를 겹쳐 입고 ‘아 오늘 대충 입었어’ 하면서 사실 30분 동안 레이어를 고친 사람. 자유로워 보이는 게 진짜 본인이라고 믿어요.",
    glyph: "✺",
    gradient: "linear-gradient(135deg, #2E3742 0%, #FF5A3C 100%)",
    rarity: 14,
    illust: "/illust/type8.png",
    keywords: ["그런지", "레이어드", "구제 믹스"],
    music: ["그런지 록", "얼터너티브", "펑크"],
    brandsHigh: ["Undercover", "Raf Simons", "Guess USA Vintage", "Enfants Riches Déprimés", "앤더슨벨(Andersson Bell)", "Bode"],
    brandsDaily: ["앤더슨벨(Andersson Bell)", "Carhartt WIP", "디스이즈네버댓(thisisneverthat)", "빈티지플러스", "빈집(Vinzip)", "마르디 메크르디"],
    colorful: ["Guess USA Vintage", "Bode"],
    neutral: ["Undercover", "Raf Simons"],
  },
};
