/* =========================================================================
   사이트 공통 데이터 (문구·연락처·메뉴·메인 화면 구성)
   - 메인 화면 문구, 전화번호, 메뉴, 배너, 후기, 고지문, 푸터는 이 파일만 고치면 됩니다.
   - 실버타운(시설) 정보는 js/facilities.js 에서 관리합니다.
   - 이미지: 실제 사진 경로(예: "images/hero.jpg")를 넣으면 그 사진이 나오고,
     비워 두거나 "1920x1080" 처럼 크기만 적으면 회색 임시 이미지가 나옵니다.
   ========================================================================= */
window.SITE = {
  brand: {
    name: "실버타운연구소", // 사이트 이름 (브라우저 제목·푸터)
    logoSmall: "",                      // 로고 위 작은 글자
    logoMain: "실버타운연구소",         // 로고 큰 글자
    logoTag: "수도권·부산",                  // 로고 옆 작은 표시 (비우면 없음)
    logo: "",                               // 로고 이미지 경로. 비우면 글자 로고
    tagline: "부모님께 맞는 실버타운, 함께 찾아드립니다"
  },

  showHexagon: false,   // 육각형 그래프 표시 여부 (true 로 바꾸면 다시 표시)
  staticDetail: true,   // 시설 상세를 검색용 정적 페이지(st-시설ID.html)로 연결 (tools/build_seo.py 로 생성)

  /* 페이지 주소 — 아임웹에 올릴 때는 아임웹 페이지 주소로 바꿉니다 (예: list: "/list")
     index=메인, list=실버타운 찾기, detail=상세, apply=상담 신청, guide=보증금 가이드, privacy=개인정보처리방침 */
  routes: {
    index: "index.html", list: "list.html", detail: "detail.html",
    apply: "apply.html", guide: "guide.html", privacy: "privacy.html", qna: "qna.html", local: "local.html", join: "join.html"
  },

  /* 회원가입 (100문 100답·Q&A 도우미는 가입 후 이용. 상담 신청은 가입 없이 가능)
     - endpoint: 가입 정보를 받을 구글 Apps Script 웹 앱 주소 (신청 폼·챗봇과 같은 주소 사용 가능)
       비워 두면 "연습 모드": 가입은 진행되지만 정보가 저장·전송되지 않습니다.
     - 가입 정보 메일 수신 주소는 apps-script/Code.gs 의 SIGNUP_EMAIL 에서 정합니다 (현재 doha00@naver.com) */
  /* 간편 로그인 (카카오·네이버)
     - 카카오 디벨로퍼스 / 네이버 개발자센터에 앱을 등록하고 아래 공개 키(클라이언트 ID)만 넣습니다.
     - 비밀 키(카카오 Client Secret·네이버 Client Secret)는 절대 여기 넣지 말고 Apps Script "스크립트 속성"에만 넣습니다.
     - 로그인 후 돌아오는 주소(Redirect URI)는 join.endpoint(Apps Script 웹 앱 주소) 하나로 등록합니다.
     - 키가 비어 있으면 버튼을 누를 때 "준비 중" 안내가 나오고 휴대폰 번호 가입·로그인으로 안내합니다. */
  login: {
    kakaoRestKey: "",      // 카카오 REST API 키 (공개 키)
    googleClientId: "8094868503-sf8c4svqknhedp9bj9do00kspah0gdu7.apps.googleusercontent.com",   // 구글 로그인 클라이언트 ID (공개 값, Google Cloud 프로젝트 silvertown-lab-login)
    naverClientId: "b2mgpWLqCSTIuc451ee2",     // 네이버 Client ID (공개 키, 지금 로그인 화면에서는 사용 안 함)
    // 비밀번호 로그인(임시): 값이 있으면 로그인 화면은 비밀번호 한 칸만, 맞아야 들어감. "" 로 비우면 원래(이름·휴대폰) 로그인으로 돌아감.
    // 비밀번호 자체가 아닌 SHA-256 값만 저장 (지금 비밀번호: 관리자에게 문의)
    passHash: ""
  },

  join: {
    required: false,                             // 로그인 없음 (2027-01-01 대표님 지시로 로그인·회원가입 화면 삭제). true 로 바꾸지 말 것
    endpoint: "https://script.google.com/macros/s/AKfycbyHVCSRHlSx9-Hzk-iGX9P0Bl9viIdFVWCtJlkmunHZ5XwWyDklFpnDTW6fTo_vuOfi/exec",
    benefits: ["『실버타운 100문 100답』 답변 전체 보기", "Q&A 도우미에게 무엇이든 묻기", "부모님 조건에 맞는 실버타운 맞춤 안내", "오픈 예정 실버타운 소식 먼저 받기"],
    residences: ["서울", "경기", "인천", "부산", "대구", "대전", "광주", "울산", "세종", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주", "해외"],
    wishRegions: ["서울", "경기", "인천", "부산", "아직 모름"]
  },

  /* Q&A 도우미 (챗봇)
     - endpoint 를 비워 두면: 100문100답·실버타운 자료에서 찾아 답하는 "자료 검색 모드" (무료, 바로 동작)
     - endpoint 에 구글 Apps Script 웹 앱 주소를 넣으면: AI(Claude)가 같은 자료를 바탕으로 문장으로 답하는 "AI 모드"
       (apps-script/Code.gs 설명대로 API 키를 넣어야 함. 신청 폼 ENDPOINT 와 같은 주소를 써도 됩니다) */
  chat: {
    enabled: true,
    endpoint: "",
    title: "실버타운 Q&A 도우미",
    greeting: "안녕하세요, 실버타운연구소입니다.\n실버타운에 대해 궁금한 것을 편하게 물어보세요. 『실버타운 100문 100답』 자료와 실버타운 정보를 바탕으로 알려 드립니다.",
    suggestions: ["의무식이 뭔가요?", "보증금은 안전하게 돌려받나요?", "90세도 입주할 수 있나요?", "건강이 나빠지면 나가야 하나요?", "반려동물 키울 수 있나요?", "VL르웨스트 알려주세요"],
    disclaimer: "참고용 안내이며, 비용·조건은 바뀔 수 있습니다. 정확한 내용은 상담으로 확인해 주세요."
  },

  contact: {
    phone: "1666-9389",                     // ★ 대표 상담 전화번호
    kakaoChannel: "",                       // ★ 실버타운연구소 카카오톡 채널 주소 (예: https://pf.kakao.com/_xxxxx). 넣으면 가입 환영 화면에 '채널 추가' 버튼이 나옵니다.
    applyUrl: "",   // ★ 비워 두면 모든 "상담 신청" 버튼이 홈페이지 자체 신청 폼(apply.html)으로 연결 (예전 네이버폼: https://naver.me/GB3C3xUA)
    recommendIds: ["seoul-005", "seoul-001", "gyeonggi-001", "seoul-004", "incheon-001", "seoul-102", "busan-002"],   // ★ 대표 사진에 '추천' 표시 (VL르웨스트·더 클래식 500·노블카운티·시그넘하우스 강남·청라·파크로쉬)
    newIds: ["seoul-005", "seoul-101"],   // ★ 대표 사진에 'NEW' 표시 (오픈 예정 시설과 문을 연 지 2년 미만 시설은 자동으로 NEW)
    kakaoMapKey: "",   // ★ 카카오 개발자 사이트의 JavaScript 키. 넣으면 상세 페이지에 실제 카카오 지도(주소로 위치 자동 표시)가 보입니다.
    hours: "평일 09:00~18:00 · 토요일 10:00~15:00",
    replyPromise: "영업일 기준 1일"         // 완료 화면 "○○ 안에 전화드리겠습니다"
  },

  /* 대표 프로필 (메인 화면 "누가 상담하나요" 영역)
     ★ {{ }} 부분을 실제 이력으로 바꿔 주세요. 사진은 배경이 투명한 PNG 권장 (세로형) */
  profile: {
    show: true,
    photo: "images/profile.webp",                // 아임웹: 사진을 올린 뒤 그 이미지 주소를 넣으세요
    channel: "김대한의 실버타운 이야기",
    name: "김대한",
    role: "실버타운연구소 대표",
    roleShort: "실버타운연구소 대표",
    headline: "직접 가 보고, 먹어 보고, 따져 본\n실버타운 이야기를 전해 드립니다",
    intro: "VL르웨스트, 파크로쉬 서울원, 부산 라우어·라티브 등 여러 실버타운의 상담과 입주를 도와 온 경험으로 보증금, 의무식, 의료·요양, 교통까지 꼼꼼히 확인합니다. 부모님께 꼭 맞는 실버타운을 가족의 마음으로 찾아드립니다.",
    directPhone: "010-8818-1562",                // 대표 직통 번호 (프로필에 표시)
    career: [
      "현) 유튜브 '김대한의 실버타운 이야기' 운영",
      "현) 실버타운 입주상담팀장",
      "VL르웨스트 · 파크로쉬 서울원 · 부산 라우어·라티브 등 다수 실버타운 상담 및 입주 지원",
      "부동산 컨설팅 · 은퇴설계 상담",
      "{{실버타운 방문·취재 ○○곳}}",
      "{{관련 자격·경력 2}}",
      "{{언론 출연·강연 등}}"
    ],
    youtube: "https://www.youtube.com/@SILVERTOWN00",
    cafe: "https://cafe.naver.com/silvertown100",   // 네이버 카페 (비우면 첫 화면 버튼이 숨습니다)
    links: [                                     // 프로필 아래 추가 버튼
      { label: "VL르웨스트 안내 홈페이지", url: "https://xn--vl-rc2iu0tyug3sbwqg18c16iby4a.com/" }
    ],
    stats: [                                     // 숫자 강조 (비워 두면 표시 안 함)
      { num: "{{000}}곳", label: "직접 방문한 실버타운" },
      { num: "{{0,000}}명", label: "상담한 가족" }
    ]
  },

  /* 유튜브 쇼츠 배너 — 쇼츠 주소와 제목을 넣으면 메인 화면에 세로 영상 카드로 나옵니다.
     예) { url: "https://www.youtube.com/shorts/영상ID", title: "의무식, 꼭 알아야 할 3가지" }
     비워 두면 "쇼츠 보러 가기" 배너가 채널 쇼츠 목록으로 연결됩니다. */
  shorts: [
    { url: "https://youtube.com/shorts/Vz25jbHCsdo?si=1-TgXmbQgE-UFAgA", title: "실버타운 식사선택 해결법 (VL르웨스트)", img: "images/short-Vz25jbHCsdo.jpg" },
    { url: "https://youtube.com/shorts/O5Ej-JEndBQ?si=3cELq1CT0V0Qz4LP", title: "VL르웨스트 계약기간과 위약금은?", img: "images/short-O5Ej-JEndBQ.jpg" }
  ],
  /* 쇼츠 배너 이미지 (위 shorts 가 비어 있을 때 표시). url 을 비우면 채널의 쇼츠 목록으로 연결 */
  shortsBanner: { img: "images/shorts-vl-lewest.jpg", url: "https://youtube.com/shorts/Vz25jbHCsdo?si=C-kMQP3iV0GXlLNQ", alt: "VL르웨스트 실버타운의 모든 정보 - 평형대와 보증금? 쇼츠 보기" },

  /* 상단 메뉴 (5개 권장) */
  /* 첫 화면 메뉴 아래 얇은 띠 배너. 끄려면 on을 false로 */
  band: { on: true, t: "여러 곳의 혜택 한 번에 받기", s: "실버타운별 혜택 자료를 받아보세요", icon: "won", href: "benefit.html#apply" },

  gnb: [
    { label: "실버타운 찾기", href: "list.html" },
    { label: "지역별 보기", href: "list.html", dropdown: "regions" },
    { label: "특별 혜택", href: "benefit.html", mark: true },
    { label: "새소식", href: "news.html" },
    { label: "소식 받기", href: "alarm.html" },
    { label: "보증금 안전 가이드", href: "guide.html" },
    { label: "100문 100답", href: "qna.html" },
    { label: "찜한 곳", href: "saved.html" },
    { label: "상담 신청", href: "apply.html", primary: true }
  ],

  /* 지역 묶음: 시설의 region 값이 match 안에 있으면 그 묶음으로 분류됩니다 */
  regions: [
    { key: "서울",      match: ["서울"] },
    { key: "경기·인천", match: ["경기", "인천"] },
    { key: "부산",      match: ["부산"] }   // 메인 사이트는 수도권 + 부산(라우어·라티브). 지방 시설은 facilities.js 에서 group: "local" → 지방 실버타운 페이지
  ],

  /* 가격대 필터 (단위: 만원) */
  depositBands: [
    { key: "d1", label: "1억 이하",   min: 0,     max: 10000 },
    { key: "d2", label: "1억~3억",    min: 10000, max: 30000 },
    { key: "d3", label: "3억~5억",    min: 30000, max: 50000 },
    { key: "d4", label: "5억 이상",   min: 50000, max: Infinity }
  ],
  monthlyBands: [
    { key: "m1", label: "월 150만원 이하",  min: 0,   max: 150 },
    { key: "m2", label: "월 150~250만원",  min: 150, max: 250 },
    { key: "m3", label: "월 250~350만원",  min: 250, max: 350 },
    { key: "m4", label: "월 350만원 이상", min: 350, max: Infinity }
  ],

  /* 메인 히어로 */
  hero: {
    img: { pc: "images/ai-hero.jpg", mo: "" },               // 사진 경로 (권장 1920x1080 / 720x1120)
    video: "images/hero-couple-30s.mp4",                                               // 움직이는 배경 영상(mp4). 비워 두면 사진만 나옵니다. 예: "images/hero-couple.mp4"
    eyebrow: "유튜브 「김대한의 실버타운 이야기」 운영자 직접 상담",
    title: "부모님께 *꼭 맞는*\n*실버타운*을 찾아드립니다",   // *별표* 사이 글자는 강조 색으로 표시
    sub: "서울·경기·인천·부산 실버타운을 직접 찾아가 확인하고\n비용·보증금 안전·의료 연계까지 꼼꼼히 비교해 드립니다.",
    subMobile: "수도권·부산 실버타운, 직접 가 보고\n비용·보증금·의료까지 비교해 드립니다.",
    trust: ["유튜브 「김대한의 실버타운 이야기」 운영", "VL르웨스트·파크로쉬 서울원·부산 라우어 등 상담·입주 지원", "수도권·부산 실버타운 {count}곳 비교 정보"]   // 신뢰 표시 ({count} = 실버타운 찾기 목록의 시설 수, 운영 예정 포함)
  },

  /* 입지 유형 (시설의 locationType 값) */
  locationTypes: [
    { key: "도심형",     icon: "🏙", desc: "지하철·병원·가족이 가까운 도시 안" },
    { key: "도심근교형", icon: "🏡", desc: "도시와 가깝고 정원·산책로가 넓은 곳" },
    { key: "전원형",     icon: "🌳", desc: "자연 속에서 조용하고 여유롭게" }
  ],

  /* 규모 (세대수 기준, 시설의 scale.households 값) */
  sizeBands: [
    { key: "s1", label: "소규모 (150세대 미만)", min: 0,   max: 149 },
    { key: "s2", label: "중규모 (150~400세대)",  min: 150, max: 400 },
    { key: "s3", label: "대규모 (400세대 이상)", min: 401, max: Infinity }
  ],

  /* 계약 유형 */
  contractTypes: ["임대형", "분양형", "회원권"],

  /* 메인: 배너 + 카드 묶음 (입지 유형 또는 지역별로 반복. filter에 locationType / regionGroup / category 사용) */
  sections: [
    { kv: { img: "images/ai-kv-urban.jpg", theme: "dark", title: "도심형 실버타운", desc: "지하철·대학병원이 가깝고 가족과 자주 만날 수 있어요." },
      filter: { locationType: "도심형" }, pin: ["seoul-005", "seoul-001", "gyeonggi-001", "seoul-004"], more: { label: "도심형 모두 보기", href: "list.html?loc=도심형" } },
    { kv: { img: "images/ai-kv-suburb.jpg", theme: "dark", title: "도심근교형 실버타운", desc: "도시와 가까우면서 넓은 정원과 산책로가 있어요." },
      filter: { locationType: "도심근교형" }, more: { label: "도심근교형 모두 보기", href: "list.html?loc=도심근교형" } },
    { kv: { img: "images/ai-kv-rural.jpg", theme: "dark", title: "공기 좋은\n전원형 실버타운", desc: "수도권 가까운 숲·호수 곁에서 여유로운 노후를 보내세요." },
      filter: { locationType: "전원형" }, more: { label: "전원형 모두 보기", href: "list.html?loc=전원형" } }
  ],

  recommendTitle: "실버타운 둘러보기",
  recommendBadge: false,   // 사진의 '★ 추천' 표시. true 로 바꾸면 다시 나옵니다 (2027-01-02 GPT 결정: 추천 기준을 공개하기 전까지 끔)
  recommendPick: ["seoul-005", "seoul-102", "busan-002", "gyeonggi-006", "seoul-001"],   // ★ '실버타운연구소 추천' 줄에 이 순서대로 표시 (VL르웨스트·파크로쉬 서울원·라우어 시니어타운·백운호수 푸르지오·더 클래식 500)

  /* 신청 유형 4칸 */
  applyTypes: [
    { type: "visit",   icon: "🏠", title: "방문 상담",       desc: "직접 둘러보고 상담받기" },
    { type: "trial",   icon: "🛏", title: "체험 입주",       desc: "며칠 살아 보고 결정하기" },
    { type: "meal",    icon: "🍚", title: "식사 체험",       desc: "점심·저녁 먼저 드셔 보기" },
    { type: "deposit", icon: "🛡", title: "보증금 안전 상담", desc: "계약 전 꼭 확인할 것" }
  ],

  /* 메인: 보증금 안전 요약 */
  depositSummary: {
    title: "계약 전에 꼭 확인하세요",
    points: [
      "보증금을 돌려받지 못할 때 대신 돌려주는 '반환 보증(보증보험)'에 가입되어 있나요?",
      "건물에 먼저 잡힌 대출(선순위 담보)이 많지 않은지 등기사항증명서로 확인했나요?",
      "퇴거·사망·장기 입원 때 언제, 얼마를 돌려받는지 계약서에 적혀 있나요?"
    ]
  },

  /* 입주 후기·칼럼 (스토리 캐러셀) */
  stories: {
    title: "입주 후기와 고르는 법",
    items: [
      { title: "\"어머니가 식사 체험 후 바로 마음을 정하셨어요\"", label: "입주 후기 · 자녀", img: "images/ai-story-meal.jpg", href: "#" },
      { title: "\"부부가 함께 들어가니 걱정이 줄었습니다\"", label: "입주 후기 · 본인", img: "images/ai-story-couple.jpg", href: "#" },
      { title: "실버타운 vs 요양원, 무엇이 다를까요?", label: "고르는 법", img: "images/ai-story-nurse.jpg", href: "#" },
      { title: "보증금 반환 조건, 계약서 어디를 봐야 할까요?", label: "고르는 법", img: "images/ai-story-contract.jpg", href: "guide.html" },
      { title: "도심형·근교형·전원형, 우리 부모님께 맞는 곳은?", label: "고르는 법", img: "images/ai-story-bench.jpg", href: "#" },
      { title: "\"체험 입주 3박으로 생활이 그려졌어요\"", label: "입주 후기 · 자녀", img: "images/ai-story-trial.jpg", href: "#" }
    ]
  },

  /* 부가 서비스 */
  /* 부가 서비스 카드 (img: 옆에 붙는 그림, fx: 움직임 — drive=차가 들어옴, float=둥실) */
  services: [
    { key: "move",  icon: "🚚", img: "images/svc-move.jpg",  fx: "drive", color: "green",
      title: "이사 서비스", desc: "짐 줄이기부터 입주 당일 정리까지 실버타운 입주에 필요한 이사 업체를 연결해 드립니다.",
      points: ["무료 견적 상담", "짐 줄이기·정리", "입주 당일 정돈"], cta: "이사 서비스 문의하기" },
    { key: "legal", icon: "⚖", img: "images/svc-legal.jpg", fx: "float", color: "gold",
      title: "상속·증여 상담 연계", desc: "주택 처분, 상속·증여 등 입주 전 정리할 법률·세무 문제를 전문가와 상담하실 수 있게 안내합니다.",
      points: ["주택 처분", "상속·증여", "세무 상담"], cta: "상속·증여 상담 문의하기" },
    { key: "life",  icon: "🚘", img: "images/svc-car.jpg",   fx: "drive", color: "teal", badge: "NEW",
      title: "생활 지원 서비스", desc: "병원 가는 날, 외출·장보는 날 기사님이 모시는 일일 기사와 필요한 날만 쓰는 차량 대여를 신청받아 연결해 드립니다.",
      points: ["일일 기사", "차량 대여", "병원·외출 동행"], cta: "생활 지원 서비스 신청하기" }
  ],


  /* 부가 서비스 제휴사 (신청 폼의 [선택] 제휴사 제공 동의에 표시) */
  partners: [
    { service: "이사",              name: "{{제휴 이사업체명}}",   purpose: "이사 견적 및 일정 상담", items: "이름, 휴대폰 번호, 이사 희망 시기, 입주 시설", retention: "상담 완료 후 1년" },
    { service: "상속·증여 상담 연계", name: "{{제휴 법률·세무 사무소명}}", purpose: "상속·증여 관련 상담 일정 안내", items: "이름, 휴대폰 번호, 문의 내용", retention: "상담 완료 후 1년" },
    { service: "생활 지원 서비스", name: "{{제휴 생활지원 업체명}}", purpose: "일일 기사·차량 대여 일정 안내", items: "이름, 휴대폰 번호, 이용 희망일, 문의 내용", retention: "이용 완료 후 1년" }
  ],

  /* 동의 문구 버전 (문구를 바꾸면 버전도 꼭 바꿔 주세요. 신청 DB에 함께 저장됩니다) */
  consentVersion: "v1.4-2027-01-02",

  /* 방문 분석(구글 애널리틱스). 측정 ID(G-로 시작)를 넣으면 켜지고, 비워 두면 아무것도 불러오지 않습니다 */
  analytics: { ga4: "" },

  /* 월 생활비를 전화로 다시 확인할 시설. 확인이 끝나면 여기서 id를 지웁니다 (2027-01-01) */
  costCheckIds: ["seoul-002","seoul-003","gyeonggi-001","gyeonggi-004","gyeonggi-005","incheon-002","seoul-101","seoul-007","seoul-008","seoul-009","gyeonggi-007","gyeonggi-008","gyeonggi-103","jeonbuk-001"],
  privacyRetention: "상담 종료 후 1년 (단, 관계 법령에 따라 보존이 필요한 경우 해당 기간)",

  /* 어려운 용어 풀이 ( (?) 버튼 ) */
  glossary: {
    "보증금": "입주할 때 맡기는 큰돈입니다. 나갈 때 계약서에 적힌 조건대로 돌려받습니다.",
    "월 생활비": "매달 내는 돈입니다. 관리비·청소·프로그램 등이 포함되며, 식비는 따로인 곳이 많습니다.",
    "식비": "식사 비용입니다. 하루 몇 끼가 기본인지, 안 먹으면 빼 주는지 시설마다 다릅니다.",
    "반환 보증": "운영사가 보증금을 돌려주지 못할 때 보증기관(보증보험 회사 등)이 대신 돌려주는 제도입니다.",
    "보증보험": "운영사가 보증금을 돌려주지 못할 때 보험회사가 대신 돌려주는 상품입니다. 보증서 원본으로 확인하세요.",
    "전세권": "등기부에 입주자의 권리를 올려 두는 방법입니다. 앞 순위에 다른 담보가 있으면 다 돌려받지 못할 수 있습니다.",
    "선순위 담보": "건물에 먼저 잡혀 있는 대출입니다. 많을수록 보증금 반환 위험이 커집니다.",
    "신탁·에스크로": "보증금을 운영사가 아닌 제3의 기관이 따로 보관하는 방식입니다.",
    "분양형": "호실을 사서 소유하는 방식입니다. 나올 때는 되팔아야 해서 시간이 걸릴 수 있습니다.",
    "임대형": "보증금을 맡기고 빌려 사는 방식입니다. 나올 때 보증금을 돌려받습니다.",
    "회원권": "이용 권리를 사는 방식입니다. 반환·양도 조건을 꼭 확인하세요.",
    "노인복지주택": "노인복지법에 따라 지자체에 설치 신고를 한 실버타운입니다. 신고 여부를 확인하세요.",
    "등기사항증명서": "건물의 주인과 대출(담보) 내역이 적힌 공식 서류입니다. 인터넷등기소에서 누구나 뗄 수 있습니다."
  },

  /* 보증금 안전 가이드 (guide.html) */
  guide: {
    title: "보증금 안전 가이드",
    intro: "실버타운 보증금은 수억 원에 이르는 큰돈입니다. 아래 순서대로 하나씩 확인하시면 위험을 크게 줄일 수 있습니다. 어려우시면 전화 주세요. 함께 확인해 드립니다.",
    steps: [
      { title: "계약 전", items: [
        "계약서 초안을 미리 받아 '보증금 반환 조건'(퇴거 후 며칠 안에, 얼마를)을 확인합니다.",
        "등기사항증명서를 떼어 건물에 먼저 잡힌 대출(선순위 담보)이 얼마인지 확인합니다.",
        "반환 보증(보증보험) 가입 여부를 묻고, 보증기관 이름과 보증 범위(보증금 전액인지)를 확인합니다.",
        "운영사의 감사보고서 등 재무 정보가 공개되어 있는지 확인합니다.",
        "노인복지주택 설치 신고가 되어 있는지 관할 시·군·구청에 확인합니다."
      ]},
      { title: "계약 당일", items: [
        "보증서·등기사항증명서는 사본이 아닌 원본(또는 발급일이 최근인 것)으로 다시 확인합니다.",
        "사망·장기 입원·요양시설 이동 때 해지 조건과 위약금을 계약서에서 다시 확인합니다.",
        "보증금은 계약서에 적힌 운영사 명의 계좌(또는 신탁·에스크로 계좌)로만 보냅니다.",
        "구두 약속은 반드시 계약서 특약으로 적어 달라고 요청합니다."
      ]},
      { title: "입주 후", items: [
        "계약서·보증서·영수증을 가족과 함께 보관합니다.",
        "보증보험은 기간이 정해져 있으니 갱신 여부를 해마다 확인합니다.",
        "운영사 변경, 건물 매각 소식이 있으면 바로 상담하세요."
      ]}
    ]
  },

  notice: [
    "* 비용·조건은 바뀔 수 있으니 계약 전 꼭 확인하세요.",
    "* 실버타운연구소는 케이디에이치컴퍼니가 운영하는 민간 실버타운 정보 서비스입니다.", "* 이 사이트는 실버타운의 안전성을 판정하거나 보증하지 않습니다. 보증금 관련 항목은 확인된 사실만 표시하며, 확인되지 않은 항목은 '확인 중'으로 표시합니다."
  ],

  footer: {
    columns: [
      { title: "실버타운 찾기", links: [
        { label: "전체 실버타운", href: "list.html" },
        { label: "서울 실버타운", href: "area-seoul.html" },
        { label: "경기 실버타운", href: "area-gyeonggi.html" },
        { label: "인천 실버타운", href: "area-incheon.html" },
        { label: "부산 실버타운", href: "area-busan.html" },
        { label: "개원 예정지", href: "list.html?x=planned" },
        { label: "지방 실버타운 (별도)", href: "local.html" } ] },
      { title: "신청하기", links: [
        { label: "상담 신청", href: "apply.html?type=consult" },
        { label: "방문 상담", href: "apply.html?type=visit" },
        { label: "체험 입주", href: "apply.html?type=trial" },
        { label: "식사 체험", href: "apply.html?type=meal" },
        { label: "입주 혜택 자료 받아보기", href: "benefit.html#apply" },
        { label: "관심 실버타운 소식 받기", href: "alarm.html" } ] },
      { title: "안내", links: [
        { label: "실버타운 특별 혜택", href: "benefit.html" },
        { label: "실버타운 새소식", href: "news.html" },
        { label: "보증금 안전 가이드", href: "guide.html" },
        { label: "100문 100답", href: "qna.html" },
        { label: "Q&A 도우미", href: "index.html#chat" },
        { label: "네이버 카페", href: "https://cafe.naver.com/silvertown100" },
        { label: "입주 후기", href: "index.html#stories" },
        { label: "부가 서비스", href: "index.html#services" } ] },
      { title: "회사", links: [
        { label: "개인정보처리방침", href: "privacy.html", strong: true },
        { label: "제휴 문의", href: "apply.html?type=service" },
        { label: "관리자", href: "admin.html" } ] }
    ],
    company: [
      "상호 케이디에이치컴퍼니 · 대표 김대한 · 사업자등록번호 714-24-01759",
      "주소 서울특별시 강서구 공항대로58가길 46-2, 204호(등촌동, 션밸리)",
      "대표전화 1666-9389 · 이메일 doha00@naver.com · 개인정보보호책임자 김대한"
    ],
    copyright: "Copyright © 실버타운연구소. All Rights Reserved."
  }
};
