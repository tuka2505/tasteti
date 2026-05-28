// src/data/types.js
export const types = {
  // 1. 콰이어트 럭셔리 (미니멀·클래식·모던)
  "-,-,+": {
    id: "type1",
    name: "콰이어트 럭셔리",
    tagline: "조용한 고급. 로고는 없지만 아는 사람은 안다.",
    description:
      "소재와 핏으로만 말하는 절제된 럭셔리. 유행을 좇지 않고 완성도로 승부하는 취향입니다.",
    gradient: "linear-gradient(135deg, #181E25 0%, #2E3742 100%)",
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
      "헤리티지와 테일러링에 끌리는 취향. 빠른 트렌드보다 오래도록 유효한 클래식을 입습니다.",
    gradient: "linear-gradient(135deg, #6B4DE6 0%, #8A6CFF 100%)",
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
      "군더더기 없는 기능성과 모노톤에 끌리는 취향. 미니멀하지만 거리의 감각을 잃지 않습니다.",
    gradient: "linear-gradient(135deg, #2B6CF6 0%, #3FC6F0 100%)",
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
    tagline: "작업복에서 온 진짜배기. 입을수록 멋이 든다.",
    description:
      "실용과 내구성에서 멋을 찾는 취향. 빈티지 워크웨어와 아메카지의 러기드한 무드를 좋아합니다.",
    gradient: "linear-gradient(135deg, #1640A8 0%, #2B6CF6 100%)",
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
    tagline: "옷을 예술처럼. 실루엣이 곧 메시지다.",
    description:
      "해체주의와 조형적 실루엣에 끌리는 실험주의자. 남들과 같은 옷은 흥미롭지 않습니다.",
    gradient: "linear-gradient(135deg, #000000 0%, #6B4DE6 100%)",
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
    tagline: "지난 시대의 낭만을 입는다.",
    description:
      "부드럽고 서정적인 무드, 프렌치 감성과 레트로 디테일에 끌리는 취향입니다.",
    gradient: "linear-gradient(135deg, #FF3C8E 0%, #FF7A5F 100%)",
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
      "드롭과 협업의 최전선. 대담한 로고플레이와 오버사이즈 실루엣으로 존재감을 드러냅니다.",
    gradient: "linear-gradient(135deg, #FF5A3C 0%, #FF3C8E 100%)",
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
    tagline: "정돈되지 않은 멋. 낡고 거친 것에서 찾는 자유.",
    description:
      "레이어드와 구제 믹스, 그런지의 거친 무드를 즐기는 취향. 완벽하게 정돈된 옷보다 멋스럽게 흐트러진 룩을 선호합니다.",
    gradient: "linear-gradient(135deg, #2E3742 0%, #FF5A3C 100%)",
    keywords: ["그런지", "레이어드", "구제 믹스"],
    music: ["그런지 록", "얼터너티브", "펑크"],
    brandsHigh: ["Undercover", "Raf Simons", "Guess USA Vintage", "Enfants Riches Déprimés", "앤더슨벨(Andersson Bell)", "Bode"],
    brandsDaily: ["앤더슨벨(Andersson Bell)", "Carhartt WIP", "디스이즈네버댓(thisisneverthat)", "빈티지플러스", "빈집(Vinzip)", "마르디 메크르디"],
    colorful: ["Guess USA Vintage", "Bode"],
    neutral: ["Undercover", "Raf Simons"],
  },
};
