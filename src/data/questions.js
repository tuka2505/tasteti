// src/data/questions.js
// 점수 표기: 각 선택지의 scores 객체는 { 축: 값 }.
// 축 코드: M(맥시멀/미니멀), E(스트릿/클래식), T(모던/빈티지), L(하이엔드/데일리), C(컬러풀/뉴트럴)
export const questions = [
  {
    id: 1,
    text: "주말 오후, 약속도 없는 상황. 무작정 혼자 외출한다면 어디부터 갈래?",
    options: [
      { id: "1a", label: "조용한 미술관에서 전시 하나 천천히 보기", scores: { M: -2, T: +1 } },
      { id: "1b", label: "오래된 골목의 구제·빈티지 가게 둘러보기", scores: { T: -2, E: +1 } },
      { id: "1c", label: "백화점·복합몰 큰 매장에서 신상 구경하기", scores: { L: -2, T: +1 } },
      { id: "1d", label: "성수·홍대 편집숍과 팝업스토어 돌기", scores: { E: +2, M: +1 } },
    ],
  },
  {
    id: 2,
    text: "옷장에서 가장 자주 손이 가는 스타일은?",
    options: [
      { id: "2a", label: "군더더기 없는 무채색 셔츠와 니트", scores: { M: -2, C: -1 } },
      { id: "2b", label: "빈티지 가죽 재킷이나 작업복 느낌 재킷", scores: { T: -2, E: +1 } },
      { id: "2c", label: "한눈에 봐도 개성 강한 디자이너 브랜드 옷", scores: { M: +2, L: +1 } },
      { id: "2d", label: "그래픽 후드티나 오버사이즈 티셔츠", scores: { E: +2, C: +1 } },
    ],
  },
  {
    id: 3,
    text: "길 가다가 나도 모르게 한 번 더 돌아보게 되는 스타일은?",
    options: [
      { id: "3a", label: "같은 색 계열로 깔끔하게 맞춘 차림", scores: { M: -2, E: -1 } },
      { id: "3b", label: "클래식한 정장과 코트", scores: { E: -2, T: -1 } },
      { id: "3c", label: "예술 작품처럼 과감하고 독특한 디자인의 옷", scores: { M: +2, T: +1 } },
      { id: "3d", label: "기능성 가득한 테크웨어 차림", scores: { T: +2, E: +1 } },
    ],
  },
  {
    id: 4,
    text: "가장 좋아하는 색감은?",
    options: [
      { id: "4a", label: "블랙·그레이·아이보리 무채색", scores: { C: -2, M: -1 } },
      { id: "4b", label: "카키·브라운·베이지 어스톤", scores: { T: -2, C: -1 } },
      { id: "4c", label: "선명한 레드·블루·옐로", scores: { C: +2, M: +1 } },
      { id: "4d", label: "메탈릭·네온 같은 인공적인 색", scores: { T: +2, C: +1 } },
    ],
  },
  {
    id: 5,
    text: "어떤 소재의 옷에 가장 손이 가?",
    options: [
      { id: "5a", label: "매끈하게 떨어지는 울과 실크", scores: { L: +2, M: -1 } },
      { id: "5b", label: "워싱된 데님과 길든 가죽", scores: { T: -2, E: +1 } },
      { id: "5c", label: "고어텍스나 나일론 같은 기능성", scores: { T: +2, E: +1 } },
      { id: "5d", label: "자수와 패치워크가 들어간 디테일한 소재", scores: { M: +2, C: +1 } },
    ],
  },
  {
    id: 6,
    text: "쇼핑할 때 가장 마음이 흔들리는 한마디는?",
    options: [
      { id: "6a", label: "한 벌로 10년 입는, 유행 안 타는 디자인", scores: { E: -2, L: +1 } },
      { id: "6b", label: "전 세계에 단 하나뿐인 빈티지", scores: { T: -2, M: +1 } },
      { id: "6c", label: "이번 시즌에만 나오는 한정판", scores: { E: +2, T: +1 } },
      { id: "6d", label: "부담 없이 매일 입는 기본 아이템", scores: { L: -2, M: -1 } },
    ],
  },
  {
    id: 7,
    text: "새 신발을 산다면 어떤 게 끌려?",
    options: [
      { id: "7a", label: "로고 없는 깔끔한 가죽 신발", scores: { M: -2, L: +1 } },
      { id: "7b", label: "빈티지 감성의 가죽 부츠", scores: { T: -2, E: +1 } },
      { id: "7c", label: "기능성 좋은 테크 스니커즈", scores: { T: +2, E: +1 } },
      { id: "7d", label: "색과 디자인이 강렬한 포인트 신발", scores: { C: +2, L: +1 } },
    ],
  },
  {
    id: 8,
    text: "오래 머물고 싶은 공간은 어떤 분위기?",
    options: [
      { id: "8a", label: "하얗고 군더더기 없는 깔끔한 갤러리", scores: { M: -2, T: +1 } },
      { id: "8b", label: "오래된 가구가 놓인 빈티지한 카페", scores: { T: -2, E: -1 } },
      { id: "8c", label: "콘크리트와 철제로 꾸민 차가운 공간", scores: { E: +2, T: +1 } },
      { id: "8d", label: "색과 소품이 가득한 화려한 공간", scores: { M: +2, C: +1 } },
    ],
  },
  {
    id: 9,
    text: "요즘 가장 자주 듣는 음악 스타일은?",
    options: [
      { id: "9a", label: "앰비언트·클래식·재즈", scores: { E: -2, M: -1 } },
      { id: "9b", label: "시티팝·소울·올드스쿨 힙합", scores: { T: -2, C: +1 } },
      { id: "9c", label: "하이퍼팝·일렉트로닉·드릴", scores: { T: +2, E: +1 } },
      { id: "9d", label: "펑크·록·얼터너티브", scores: { E: +2, M: +1 } },
    ],
  },
  {
    id: 10,
    text: "옷을 살 때 내가 가장 중요하게 여기는 포인트는?",
    options: [
      { id: "10a", label: "오래 입어도 질리지 않는 완성도", scores: { E: -2, M: -1 } },
      { id: "10b", label: "남들과 겹치지 않는 희소성", scores: { T: -2, M: +1 } },
      { id: "10c", label: "지금 가장 유행하는 스타일인지", scores: { E: +2, T: +1 } },
      { id: "10d", label: "내 개성을 강하게 드러내 주는지", scores: { M: +2, C: +1 } },
    ],
  },
];
