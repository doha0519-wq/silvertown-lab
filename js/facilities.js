/* =========================================================================
   실버타운(시설) 데이터 — 시설 추가·수정은 이 파일만 고치면 됩니다.
   시설 1개를 추가하면 목록(list.html)·상세(detail.html)·신청 폼(apply.html)·메인에
   동시에 나타납니다.

   ▶ 시설 추가 방법: 아래 { ... } 블록 하나를 통째로 복사해 붙여넣고 값만 바꾸세요.
     (블록 사이에는 쉼표 , 가 있어야 합니다)
   ▶ 금액 단위: 만원 (예: 3억 5천만원 → 35000, 월 180만원 → 180). 모르면 0 → "문의"로 표시
   ▶ 상태값: "확인중" 이면 화면에 회색 "확인 중"으로 표시됩니다.
       guarantee  : 가입 | 미가입 | 확인중
       leaseRight : 설정가능 | 불가 | 확인중
       seniorLiens: 있음 | 없음 | 확인중
       trust      : 있음 | 없음 | 확인중
       registered : 신고 | 미신고 | 확인중
   ▶ locationType: 도심형 | 도심근교형 | 전원형   /  type: 분양형 | 임대형 | 회원권
   ▶ scale.households(세대수) → 소규모(150 미만)·중규모(150~400)·대규모(400 이상) 필터에 쓰입니다.
   ▶ meal(의무식·식사 대체), medical(입점 병원·종합병원), care(너싱홈·요양), transport(역·셔틀),
     green(녹지), community(커뮤니티 시설) 값으로 육각형 그래프가 자동 계산됩니다 (js/hexagon.js).
     모르는 값은 null 로 두면 "정보 부족"으로 표시됩니다.
   ▶ sample: true 인 시설은 "예시" 표시가 붙습니다. 실제 운영 전 삭제하거나 실제 정보로 바꾸세요.
   ========================================================================= */
/* 아래 데이터는 공개 자료(언론 보도·공식 누리집 등)를 바탕으로 2026-11-30에 정리했습니다.
   verified: false = 시설에 사실확인 전입니다. 시설 확인을 마치면 verified: true 로 바꾸세요.
   각 시설의 sources 에 출처가 있습니다. 예시 데이터는 research/facilities.sample.js 에 있습니다. */
window.FACILITIES = [
  {
    "id": "seoul-001",
    "name": "더 클래식 500",
    "region": "서울",
    "district": "광진구",
    "address": "서울특별시 광진구 능동로 90",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "02-2218-5526",
    "images": [],
    "summary": "건대입구역 인근 도심형 시니어 레지던스. 건국대병원 인접(약 300m로 소개).",
    "tags": [
      "임대형",
      "대학병원 인접"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 90000,
        "monthly": 400,
        "meal": 0,
        "includes": [],
        "note": "머니투데이 2024-01 보도 기준: 보증금 9억원, 월 관리비 400만~500만원(범위 하한 기재). 평형·인원별 구분 및 식비 포함 여부 확인 필요. 2021-01 한경머니 인터뷰에서는 5년 계약상품 보증금 8억원으로 소개됨."
      }
    ],
    "eligibility": {
      "minAge": null,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "입주 연령·건강 조건은 공개 자료로 확인 못함"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": "기사별 상이: 계약기간 3년·의무거주 없음(브라보마이라이프, 시점 확인 필요) / 5년 계약 입주 방식(2021 인터뷰)"
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "㈜더클래식500(운영 법인명은 시설 확인 필요)",
      "operatingSince": 2009,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 광진구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "건국대학교병원",
        "distance": "약 300m(언론 보도)"
      },
      "nurse": "",
      "programs": [],
      "list": [
        "전담 간호사 배정(투약 교육·외래진료 연계, 보도)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": true,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "건국대학교병원",
          "dist": "약 300m(언론 보도)"
        },
        {
          "label": "건대입구역",
          "dist": "인근(거리 확인 필요)"
        }
      ],
      "note": "입지 유형 판단 근거: 서울 광진구, 건대입구역 인근"
    },
    "sources": [
      {
        "label": "서울시 복지분야 누리집 - 노인주거복지시설 현황",
        "url": "https://news.seoul.go.kr/welfare/archives/436"
      },
      {
        "label": "머니투데이 '보증금 9억·월 500만원 그래도 빈방 없다'(2024-01-13)",
        "url": "https://www.mt.co.kr/estate/2024/01/13/2024011114311450535"
      },
      {
        "label": "한경머니 '신개념의 시니어타운 이끄는 강병직 더 클래식 500 대표'(2021-01)",
        "url": "https://magazine.hankyung.com/money/article/202101213566c"
      },
      {
        "label": "스포츠경향 '더 클래식 500, 현대건설과 업무협약'(2026-05)",
        "url": "https://sports.khan.co.kr/article/202605150955018"
      },
      {
        "label": "브라보마이라이프 더클래식500 관련 기사(의료·커뮤니티)",
        "url": "https://bravo.etoday.co.kr/view/atc_view/18506"
      },
      {
        "label": "브라보마이라이프 더클래식500 관련 기사(가구 구성·계약 조건, 원문 대조 필요)",
        "url": "https://bravo.etoday.co.kr/view/atc_view/18509"
      },
      {
        "label": "뉴스와이어 더클래식500 보도자료(총 380세대 입주회원 유치)",
        "url": "https://www.newswire.co.kr/newsRead.php?no=704271"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": null,
      "floors": "",
      "builtYear": null,
      "note": "전 세대 단일 평형(184㎡/38평형으로 보도). 세대수는 '380세대'(보도자료)와 '400여 가구'(언론)로 엇갈려 미기재 - 확인 필요"
    },
    "community": [
      "야외 수영장(지상 5층)",
      "피트니스",
      "스파",
      "실내 골프연습장",
      "도서관"
    ],
    "medical": {
      "inHouse": "더클래식500 전용 병원(24시간 운영으로 보도), 건국대병원 교수진 메디컬팀",
      "nurse24": null,
      "generalHospital": {
        "name": "건국대학교병원",
        "distance": "약 300m(보도)",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "건대입구역",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "seoul-002",
    "name": "서울시니어스 서울타워",
    "region": "서울",
    "district": "중구",
    "address": "서울특별시 중구 다산로 72",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [],
    "summary": "1998년 개관한 도심형 실버타운. 서울송도병원과 연결통로로 이어져 있음(언론 보도).",
    "tags": [
      "임대형",
      "약수역 도보 5분",
      "병원 연결통로"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "입소보증금 방식, 월 생활비=관리비+식비+시설이용료, 서울시 생활물가지수에 따라 매년 변동 가능(2025-08 기사). 금액 미확인."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "60세 이상(배우자는 60세 미만 가능), 건강진단상 독립생활 가능해야 함(2025-08 기사)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "서울시니어스타워㈜",
      "operatingSince": 1998,
      "otherSites": 5,
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 중구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "서울송도병원",
        "distance": "건물 연결통로(언론 보도)"
      },
      "nurse": "24시간 의료팀 상주(언론 보도)",
      "programs": [
        "건강요가",
        "국선도"
      ],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "약수역(3·6호선)",
          "dist": "도보 5분 이내(언론 보도)"
        },
        {
          "label": "서울송도병원",
          "dist": "연결통로"
        }
      ],
      "note": "입지 유형 판단 근거: 서울 중구 다산로, 약수역 도보 5분 이내(보도)"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 1. 서울시니어스 서울타워'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54596"
      },
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 23. 정원속궁전(분양형)' - 서울시니어스타워 지점·분양 관련 언급",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54647"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": 144,
      "floors": "지하1층~지상14층",
      "builtYear": 1998,
      "note": "2025-08 기사 기준"
    },
    "community": [
      "영화관람실",
      "헬스장",
      "사우나"
    ],
    "medical": {
      "inHouse": "",
      "nurse24": true,
      "generalHospital": {
        "name": "서울송도병원(연결통로로 연결, 정형외과·재활의학과 없음으로 보도)",
        "distance": "연결통로",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "약수역(3·6호선)",
        "walkMinutes": 5
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "seoul-003",
    "name": "노블레스타워",
    "region": "서울",
    "district": "성북구",
    "address": "서울특별시 성북구 종암로 90",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "확인중",
    "category": [],
    "phone": "02-910-6090",
    "images": [],
    "summary": "2008년 개원한 도심형 노인복지주택(서울시 노인복지주택 목록 등재).",
    "tags": [],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "공개 자료에서 실제 보증금·월 생활비 미확인. 언론에 인용된 LH토지주택연구원 '환산 월 생활비'는 실제 청구액이 아니므로 기재하지 않음."
      }
    ],
    "eligibility": {
      "minAge": null,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": ""
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "",
      "operatingSince": 2008,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 성북구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 서울 성북구 종암로 90(서울 시내)"
    },
    "sources": [
      {
        "label": "서울시 복지분야 누리집 - 노인주거복지시설 현황",
        "url": "https://news.seoul.go.kr/welfare/archives/436"
      },
      {
        "label": "브라보마이라이프 노블레스타워 관련 기사",
        "url": "https://bravo.etoday.co.kr/view/atc_view/18562"
      },
      {
        "label": "굿닥 '노블레스타워 부속의원'(성북구 종암로 90 1층)",
        "url": "https://www.goodoc.co.kr/hospitals/88000"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": null,
      "floors": "",
      "builtYear": null,
      "note": "서울시 목록상 이용(생활)인원 294명, 운영사 인터뷰상 '어르신 300명' - 세대수 아님, 확인 필요"
    },
    "community": [
      "온천사우나(인터뷰 기사 제목에 언급)"
    ],
    "medical": {
      "inHouse": "노블레스타워 부속의원(건물 1층)",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "seoul-004",
    "name": "더 시그넘하우스 강남",
    "region": "서울",
    "district": "강남구",
    "address": "서울특별시 강남구 자곡동(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "2017년 자곡동에 문을 연 시니어타운(약 170세대)과 너싱홈(60세대) 복합 시설(언론 보도).",
    "tags": [
      "임대형",
      "너싱홈 병설"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금·월 생활비 공개 자료 미확인"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "단독 취사 가능한 만 60세 이상, 배우자는 60세 미만 가능. 계약 4년 단위 갱신(2025-08 기사)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": 2017,
      "operator": "LTS그룹 계열 운영사(법인명 확인 필요)",
      "operatingSince": 2017,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 강남구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "삼성서울병원",
        "distance": "차로 약 10분(언론 보도)"
      },
      "nurse": "간호사 24시간 상주(언론 보도)",
      "programs": [],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "삼성서울병원",
          "dist": "차로 약 10분(언론 보도)"
        }
      ],
      "note": "입지 유형 판단 근거: 서울 강남구 자곡동(서울 시내). 가장 가까운 역·도보 시간 미확인"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 7. 더 시그넘하우스 강남'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54630"
      },
      {
        "label": "아시아경제 박세훈 LTS그룹 회장 인터뷰(2024-05)",
        "url": "https://view.asiae.co.kr/article/2024052914414120252"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": 170,
      "floors": "",
      "builtYear": 2017,
      "note": "시니어타운 약 170세대(다른 기사 169세대) + 너싱홈 60세대 = 230세대(2025-08 기사)"
    },
    "community": [
      "헬스장",
      "골프연습장",
      "당구장",
      "탁구장",
      "사우나",
      "지하 문화공간",
      "옥상 텃밭(약 40평)"
    ],
    "medical": {
      "inHouse": "",
      "nurse24": true,
      "generalHospital": {
        "name": "삼성서울병원",
        "distance": "차로 약 10분(보도)",
        "minutes": 10
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": true,
      "note": "옥상 텃밭 약 40평(보도). 수영장 없음(보도)"
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "같은 건물 내 너싱홈 60세대(치매·중풍 등 돌봄 필요자 대상, 2025-08 기사)",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "seoul-005",
    "name": "VL르웨스트",
    "region": "서울",
    "district": "강서구",
    "address": "서울특별시 강서구 마곡동(마곡중앙3로 일대, 상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/vl-lewest-1.jpg",
        "alt": "VL르웨스트 로비 라운지 (위에서 본 모습)"
      },
      {
        "src": "images/vl-lewest-2.jpg",
        "alt": "VL르웨스트 커뮤니티 살롱 드 VL과 당구장"
      },
      {
        "src": "images/vl-lewest-3.jpg",
        "alt": "VL르웨스트 지하 1층 영화관"
      },
      {
        "src": "images/vl-lewest-4.jpg",
        "alt": "VL르웨스트 지하 1층 다목적실"
      },
      {
        "src": "images/vl-lewest-5.jpg",
        "alt": "VL르웨스트 지하 1층 노래방"
      }
    ],
    "summary": "롯데건설 시공, 롯데호텔이 운영하는 시니어 레지던스. 총 810실 규모(언론 보도).",
    "tags": [
      "임대형",
      "방문·입주요양 가능",
      "반려견 동반 가능(언론 보도)"
    ],
    "prices": [
      {
        "area": "전용 51㎡",
        "deposit": 75800,
        "monthly": 170,
        "meal": 45,
        "includes": [],
        "note": "이코노미스트 2026-11 보도, 2026년 기준: 보증금 7억5,800만~7억8,300만원(하한 기재), 1인 월 이용료 170만원+식비 45만원. 2인 가구는 이용료+식비 합계 290만원."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": true,
      "note": "반려견 허용 정책 보도. 연령 기준은 노인복지주택 일반 기준(60세 이상) - 시설 확인 필요"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": "최소 의무 거주기간 2년, 이전 퇴소 시 위약금 발생 가능(언론 보도)"
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "롯데건설",
      "builtYear": null,
      "operator": "롯데호텔앤리조트(운영/운영 지원으로 보도, 계약 주체 확인 필요)",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 강서구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [
        "인문학",
        "외국어(일본어·영어)",
        "IT 활용 교육",
        "유화·수채화",
        "캘리그라피",
        "클래식 기타",
        "노래교실",
        "라인댄스"
      ],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": true,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 서울 강서구 마곡. 마곡역·마곡나루역 도보권, 지하 보행통로로 역과 연결(보도)"
    },
    "sources": [
      {
        "label": "이코노미스트 VL르웨스트 관련 기사(2026-11)",
        "url": "https://economist.co.kr/article/view/ecn202611160026"
      },
      {
        "label": "헤럴드경제 '하이엔드 시니어 레지던스 VL르웨스트에 사는 입주민의 하루'(2026-01)",
        "url": "https://www.heraldk.com/article/2026011117490404402"
      },
      {
        "label": "비즈워치 VL르웨스트 분양 보도(2023-02)",
        "url": "https://news.bizwatch.co.kr/article/real_estate/2023/02/28/0008"
      },
      {
        "label": "이코노미스트 노인복지주택 관련 기사(2023-05) - VL르웨스트·VL라우어 임대형, 최소 의무거주 2년 언급(원문 대조 필요)",
        "url": "https://economist.co.kr/article/view/ecn202305080064"
      },
      {
        "label": "이코노미스트 VL르웨스트 웰니스클럽·간호·응급대응 기사(2026-08)",
        "url": "https://economist.co.kr/article/view/ecn202608180018"
      },
      {
        "label": "스마트투데이 '예방부터 응급대응까지 VL르웨스트 맞춤형 케어'",
        "url": "https://www.smarttoday.co.kr/ko-kr/articles/98199"
      },
      {
        "label": "김대한의 실버타운연구소 김대한 대표 현장 확인(사진 사용 허락·요양 서비스, 2026-11)",
        "url": ""
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "지하 1층 레스토랑 사전 예약제·현장 주문제(보도). 의무식 횟수 미확인. 월 식비 45만원(이코노미스트 2026-11)"
    },
    "scale": {
      "households": 810,
      "floors": "지하6층~지상15층(4개동)",
      "builtYear": 2025,
      "note": "810실. 2025년 10월 준공으로 보도(2026-01 기사 '지난 10월 준공')"
    },
    "community": [
      "살롱 드 VL(지하 1·2층 커뮤니티)",
      "VL웰니스클럽 피트니스",
      "사우나",
      "골프연습장",
      "필라테스",
      "로비 라운지",
      "당구장",
      "영화관",
      "다목적실",
      "노래방"
    ],
    "medical": {
      "inHouse": "B동 1층 24시간 건강관리센터(보도)",
      "nurse24": true,
      "generalHospital": {
        "name": "이대서울병원(협약, 보도)",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "마곡역(5호선)·마곡나루역(9호선·공항철도)",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "건물 지하에 케어닥 등 요양 서비스가 있어 방문요양·입주요양 이용 가능 (김대한의 실버타운연구소 대표 확인, 2026-11)",
      "nearby": []
    },
    "homepage": {
      "label": "VL르웨스트 안내 홈페이지 (김대한 대표)",
      "url": "https://xn--vl-rc2iu0tyug3sbwqg18c16iby4a.com/"
    },
    "imagesNote": "사진 5장: 사용 허락 확인 (2026-11-30)",
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "seoul-006",
    "name": "KB골든라이프케어 평창카운티",
    "region": "서울",
    "district": "종로구",
    "address": "서울특별시 종로구 평창동(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "KB라이프 자회사 KB골든라이프케어가 운영. 평형 8개 타입, 반려동물 동반 입주 가능(언론 보도).",
    "tags": [
      "보증금 3천만원부터(보도)",
      "반려동물 가능(보도)"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 3000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "KB Think 2024-04 기준: 최소 입주보증금 3,000만원, 보증금·월 비용 탄력 조정 가능. 월 비용 미확인."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": null,
      "pet": true,
      "note": "독립생활 가능한 60세 이상, 연령 상한 없음(보도)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "KB골든라이프케어",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 종로구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [
        "간호사 2명 상주(08:00~19:00, 보도)",
        "보안팀 24시간 대기(보도)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 서울 종로구 평창동(서울 시내). 역 접근성 미확인 - 도심형/도심근교형 경계"
    },
    "sources": [
      {
        "label": "KB Think '서울 부촌 평창동 실버타운 입주 비용은 얼마일까요?'(2024-04)",
        "url": "https://kbthink.com/main/real-estate/basic-information/first-time-real-estate/2024/first-time-real-estate-240430.html"
      },
      {
        "label": "아시아경제(영문) KB평창카운티 입주자 모집 보도(2023-11)",
        "url": "https://www.asiae.co.kr/en/article/2023110811015339424"
      },
      {
        "label": "고령자주택신문 '대한민국 노인복지주택을 말하다 11. KB골든라이프케어 평창카운티'",
        "url": "https://www.elderlypress.co.kr/news/articleView.html?idxno=52922"
      },
      {
        "label": "브라보마이라이프 평창카운티 관련 기사(요양 연계·간호사 상주)",
        "url": "https://bravo.etoday.co.kr/view/atc_view/18531"
      },
      {
        "label": "시사저널e 평창카운티 르포(2025-03)",
        "url": "https://www.sidae.com/article/2025032413431314629"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": null,
      "floors": "",
      "builtYear": null,
      "note": "평형 8개 타입(보도), 세대수 미확인"
    },
    "community": [],
    "medical": {
      "inHouse": "",
      "nurse24": false,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "단지 내 요양원 여부 미확인. 운영사 KB골든라이프케어의 요양시설(위례·서초빌리지 등)과 주야간보호센터로 이어서 서비스를 받을 수 있다고 설명(보도) - 다른 부지",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "gyeonggi-001",
    "name": "삼성노블카운티",
    "region": "경기",
    "district": "용인시 기흥구",
    "address": "경기도 용인시 기흥구 덕영대로 1751",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [],
    "summary": "삼성생명공익재단 운영. 2개동 555세대, 요양센터 병설, 약 7만평 단지(언론 보도).",
    "tags": [
      "임대형",
      "요양센터 연계",
      "단지 내 의원"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 58000,
        "monthly": 0,
        "meal": 90,
        "includes": [],
        "note": "보증금: 헤럴드경제 2026-03 보도 5억8,000만~15억8,000만원(평형별, 하한 기재), 일부 월세 전환 가능. 식비: 헬스케어헤럴드 2025-08 기사(2025-01 기준 표기) 1인 90식 90만원 별도."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": true,
      "pet": null,
      "note": "입주 예정일 기준 만 60세 이상, 부부는 1인만 60세 이상이면 가능. 계약 3년 단위(2025-08 기사)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "삼성생명공익재단",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "경기도 용인시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": 3,
      "hospital": {
        "name": "단지 내 전용 의원",
        "distance": "단지 내"
      },
      "nurse": "24시간 간호 인력(언론 보도)",
      "programs": [],
      "list": [
        "하루 세 끼 식사",
        "주 2회 세대 청소",
        "대형 세탁 대행"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 용인시 기흥구, 약 7만평 단지"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 9. 삼성노블카운티'(2025-08)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54632"
      },
      {
        "label": "헤럴드경제 '노후 새 주거 옵션 실버타운, 부자들만의 선택일까'(2026-03-30)",
        "url": "https://heraldk.com/2026/03/30/%EB%85%B8%ED%9B%84-%EC%83%88-%EC%A3%BC%EA%B1%B0-%EC%98%B5%EC%85%98-%E2%80%98%EC%8B%A4%EB%B2%84%ED%83%80%EC%9A%B4%E2%80%99-%EB%B6%80%EC%9E%90%EB%93%A4%EB%A7%8C%EC%9D%98-%EC%84%A0%ED%83%9D%EC%9D%BC"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 90,
      "mandatoryUnit": "식/월",
      "perMeal": 10000,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "1인 90식 기준 90만원(헬스케어헤럴드, 2025-01 기준 표기)에서 1식 단가 환산"
    },
    "scale": {
      "households": 555,
      "floors": "지하3층~지상20층(2개동)",
      "builtYear": null,
      "note": "2025-08 기사 기준"
    },
    "community": [
      "수영장",
      "사우나",
      "골프연습장",
      "피트니스"
    ],
    "medical": {
      "inHouse": "단지 내 전용 의원",
      "nurse24": true,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "",
      "farm": null,
      "note": "숲길·힐링정원(보도)"
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "요양센터(노인요양시설) 함께 운영, 건강 악화 시 단지 내 생활보조거실로 이동 후 요양시설 연계(보도)",
      "inHouseCare": null,
      "inHouseCareNote": "생활보조거실 운영(보도) - 장기요양 재가급여 여부 미확인",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "gyeonggi-002",
    "name": "서울시니어스 분당타워",
    "region": "경기",
    "district": "성남시 분당구",
    "address": "경기도 성남시 분당구 구미동 297-2",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "분양형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "2003년 개소, 254세대 중 약 180세대 분양(분양·임대 혼재). 분당서울대병원 도보권(언론 보도).",
    "tags": [
      "분양·임대 혼재",
      "분당서울대병원 인접",
      "셔틀 운행"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 44,
        "includes": [],
        "note": "헬스케어헤럴드 2025-08 기사: 월 식비 자율선택식 기준 최소 44만원, 관리비 별도. 보증금·관리비 금액 미확인."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": null,
      "pet": null,
      "note": "60세 이상, 독립생활 가능(2025-08 기사)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "서울시니어스타워㈜",
      "operatingSince": 2003,
      "otherSites": 5,
      "registered": {
        "status": "확인중",
        "authority": "경기도 성남시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "분당서울대학교병원",
        "distance": "도보 5분 이내(언론 보도)"
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": true
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "분당서울대학교병원",
          "dist": "도보 5분 이내(언론 보도)"
        },
        {
          "label": "미금역",
          "dist": "버스 약 5분(언론 보도)"
        }
      ],
      "note": "입지 유형 판단 근거: 경기 성남 분당(수도권 신도시), 미금역 버스 약 5분"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 5. 서울시니어스 분당타워'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54600"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "자율선택식, 월 식비 최소 44만원(2025-08 기사)"
    },
    "scale": {
      "households": 254,
      "floors": "지하3층~지상8층",
      "builtYear": 2003,
      "note": "254세대 중 약 180세대 분양(2025-08 기사)"
    },
    "community": [],
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "분당서울대학교병원",
        "distance": "도보 5분 이내(보도)",
        "minutes": 5
      }
    },
    "transport": {
      "subway": {
        "name": "미금역(버스 약 5분)",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": true,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": "건물 안팎 녹지 공간(보도). 편의시설 접근성은 상대적으로 불편하다고 보도"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "gyeonggi-003",
    "name": "유당마을",
    "region": "경기",
    "district": "수원시",
    "address": "경기도 수원시(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "031-242-0079",
    "images": [],
    "summary": "수원시 안내상 유료(임대) 노인복지주택. 공급 평형 20~42평.",
    "tags": [
      "임대형"
    ],
    "prices": [
      {
        "area": "20~42평",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "수원시 누리집: 입주보증금·월 생활비는 시설에 문의하도록 안내. 금액 미확인."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상 노인 및 부부(수원시 안내)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "",
      "operatingSince": 1988,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "경기도 수원시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 수원시(광역시 아님) - 상세 주소 미확인"
    },
    "sources": [
      {
        "label": "수원시 누리집 노인주거복지시설 안내",
        "url": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare08/welfare08-03.jsp"
      },
      {
        "label": "이코노미스트 실버타운 관련 기사(2023-05) - 유당마을 1988년 설립 언급",
        "url": "https://economist.co.kr/article/view/ecn202305100043"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": null,
      "floors": "",
      "builtYear": null,
      "note": ""
    },
    "community": [],
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "gyeonggi-004",
    "name": "동백 스프링카운티자이",
    "region": "경기",
    "district": "용인시 기흥구",
    "address": "경기도 용인시 기흥구 중동(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "분양형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "GS건설이 2016년 공급한 분양형 노인복지주택, 11개동 1,345가구(언론 보도).",
    "tags": [
      "분양형",
      "대단지"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 27,
        "includes": [],
        "note": "이코노미스트 2023-05 보도: 운영사 측 제시 식대 27만원, 기본 관리비 공급면적 3.3㎡당 약 9,000원. 분양형이라 보증금 대신 매매/전월세 구조 - 확인 필요."
      }
    ],
    "eligibility": {
      "minAge": null,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": ""
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "GS건설",
      "builtYear": null,
      "operator": "확인중(분양 당시 GS건설 자회사 통합 관리로 소개, 2023년 보도에는 '에스씨'로 표기)",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "경기도 용인시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [
        {
          "text": "2023년 입주민과 운영사 간 서비스(식사 품질 등)를 둘러싼 소송이 보도됨. 당시 운영사는 항소 중이라고 밝힘. 이후 결과는 공개 자료로 확인 못함.",
          "source": "이코노미스트(2023-05)",
          "url": "https://economist.co.kr/article/view/ecn202305040008"
        }
      ],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 용인시 기흥구 중동"
    },
    "sources": [
      {
        "label": "이코노미스트 'GS건설 믿고 노후 맡겼는데…이게 9000원짜리 식사라니요'(2023-05)",
        "url": "https://economist.co.kr/article/view/ecn202305040008"
      },
      {
        "label": "아시아경제 '대단지면 돈 아껴 노인만 사는 브랜드 아파트'(2024-04)",
        "url": "https://view.asiae.co.kr/article/2024042316422134748"
      },
      {
        "label": "시사저널e 스프링카운티자이 분양 보도(2016-10)",
        "url": "https://www.sidae.com/article/2016102609298077326"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "운영사 제시 식대 월 27만원(이코노미스트 2023-05)"
    },
    "scale": {
      "households": 1345,
      "floors": "11개동",
      "builtYear": null,
      "note": "2016년 공급(GS건설), 2023년 기사 기준 거주 약 2,400명"
    },
    "community": [],
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "gyeonggi-005",
    "name": "청심빌리지",
    "region": "경기",
    "district": "가평군",
    "address": "경기도 가평군 설악면(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "가평 설악면의 전원형 실버타운, 155세대(22·34평형). 통일교 재단 설립, 입주 종교 제한 없음(언론 보도).",
    "tags": [
      "임대형",
      "전원형",
      "체험 입주 가능(보도)",
      "청평역 셔틀"
    ],
    "prices": [
      {
        "area": "22평형·34평형",
        "deposit": 0,
        "monthly": 0,
        "meal": 49.8,
        "includes": [],
        "note": "헬스케어헤럴드 2025-08 기사: 1식 8,300원, 의무식 월 60식 49만8천원, 부부 입주 시 1인 추가 생활비 월 20만원. 보증금·관리비 미확인."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "60세 이상, 독립생활 가능, 부부는 1인만 60세 이상이면 가능(2025-08 기사)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "통일교 재단 계열(운영 법인명 확인 필요)",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "경기도 가평군"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "HJ매그놀리아국제병원(협력병원)",
        "distance": "확인 필요"
      },
      "nurse": "24시간 간호사 상주(언론 보도)",
      "programs": [],
      "list": [],
      "shuttle": true
    },
    "trial": {
      "available": true,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "청평역",
          "dist": "셔틀버스 운행(거리 확인 필요)"
        }
      ],
      "note": "입지 유형 판단 근거: 경기 가평 설악면 전원형, 청평역 셔틀 운행, 서울에서 차로 약 40분(보도)"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 17. 청심빌리지'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54641"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "전원형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": 8300,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "의무식 월 60식 49만8천원(2025-08 기사)"
    },
    "scale": {
      "households": 155,
      "floors": "",
      "builtYear": null,
      "note": "22·34평형(2025-08 기사)"
    },
    "community": [],
    "medical": {
      "inHouse": "",
      "nurse24": true,
      "generalHospital": {
        "name": "HJ매그놀리아국제병원(협력병원)",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": true,
        "route": "청평역",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "gyeonggi-006",
    "name": "백운호수 푸르지오 숲속의아침 (시니어주택)",
    "region": "경기",
    "district": "의왕시",
    "address": "경기도 의왕시 학의동 661번지 일대(의왕백운밸리 업무복합시설용지 2-2블록)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "만 60세 이상 임대형 시니어주택 536가구(전용 61·84㎡). 2025년 11월 입주 시작(언론 보도).",
    "tags": [
      "임대형",
      "2025년 입주",
      "간호사 24시간(보도)"
    ],
    "prices": [
      {
        "area": "전용 61㎡",
        "deposit": 57000,
        "monthly": 190,
        "meal": 0,
        "includes": [],
        "note": "아시아경제 2026-05 보도: 보증금 5억7,000만~7억5,000만원(층·방향별, 하한 기재), 월 190만원(1인)·260만원(2인). 식비 포함 여부 확인 필요."
      },
      {
        "area": "전용 84㎡",
        "deposit": 75000,
        "monthly": 250,
        "meal": 0,
        "includes": [],
        "note": "아시아경제 2026-05 보도: 보증금 7억5,000만~9억원(하한 기재), 월 250만원(1인)·320만원(2인). 식비 포함 여부 확인 필요."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "만 60세 이상(보도)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "엠디엠(보도)",
      "builder": "",
      "builtYear": 2025,
      "operator": "엠포레(보도)",
      "operatingSince": 2025,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "경기도 의왕시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "단지 내 간호사 24시간 배치(언론 보도)",
      "programs": [
        "실내 수영장",
        "골프연습장",
        "피트니스",
        "사우나"
      ],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": true,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 의왕 백운호수변, 외곽순환도로·지하철 4호선 등 이용(보도)"
    },
    "sources": [
      {
        "label": "아시아경제 '경기 의왕시 백운호수 푸르지오 숲속의아침 가보니'(2026-05)",
        "url": "https://view.asiae.co.kr/article/2026052513155415624"
      },
      {
        "label": "헤럴드경제 '실버타운 새 지평 백운호수 푸르지오 숲속의 아침 이달 입주'(2025-11)",
        "url": "https://www.heraldk.com/article/2025111222532241330"
      },
      {
        "label": "한국경제 '의왕 백운호수 인근 고급 시니어주택 입주'(2025-11)",
        "url": "https://www.hankyung.com/article/2025111938361"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": 536,
      "floors": "",
      "builtYear": 2025,
      "note": "임대형 시니어주택 536가구(전용 61·84㎡). 같은 단지에 분양형 오피스텔 842실 별도"
    },
    "community": [
      "실내 수영장(25m 3레인)",
      "골프연습장",
      "피트니스",
      "사우나"
    ],
    "medical": {
      "inHouse": "",
      "nurse24": true,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "백운호수",
      "farm": null,
      "note": "백운호수변 입지(보도)"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "incheon-001",
    "name": "더 시그넘하우스 청라",
    "region": "인천",
    "district": "서구",
    "address": "인천광역시 서구 청라동 137-4",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "2024년 1월 개원, 131세대 노인복지주택(언론·미래에셋 자료). 더 시그넘하우스 강남과 같은 운영 계열.",
    "tags": [
      "임대형",
      "2024년 개원"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 32900,
        "monthly": 213,
        "meal": 0,
        "includes": [],
        "note": "브라보마이라이프 기사(게재 연월 원문 확인 필요): 입주보증금 3억2,900만~17억7,000만원(하한 기재), 1인 생활비(일반관리비+식비) 213만~750만원, 2인 315만~822만원. monthly에 식비 포함."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "60세 이상(보도)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "LTS그룹 계열 운영사(법인명 확인 필요)",
      "operatingSince": 2024,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "인천광역시 서구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [
        "매일 아침 안부 확인 '안녕 서비스'(보도)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": true,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 인천 서구 청라국제도시(신도시). 청라역 거리 미확인"
    },
    "sources": [
      {
        "label": "브라보마이라이프 더시그넘하우스 청라 관련 기사(가격 문구 원문 대조 필요)",
        "url": "https://bravo.etoday.co.kr/view/atc_view/18513"
      },
      {
        "label": "미래에셋투자와연금센터 '2026년 시니어 주거 시장 변화가 기대되는 3가지 이유'",
        "url": "https://investpension.miraeasset.com/contents/keyView.do?idx=25452"
      },
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 7. 더 시그넘하우스 강남'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54630"
      },
      {
        "label": "브라보마이라이프 더시그넘하우스 청라 식사 관련 기사",
        "url": "https://bravo.etoday.co.kr/view/atc_view/18520"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "의무식 1인 월 60식, 저염식 기본(브라보마이라이프)"
    },
    "scale": {
      "households": 131,
      "floors": "지하3층~지상9층",
      "builtYear": 2024,
      "note": "일반 104세대(독립생활형) + 프리미엄 27세대(생활보조 일부 제공)"
    },
    "community": [],
    "medical": {
      "inHouse": "한의원, 건강관리센터(보도)",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "용머리공원(건물 앞), 연희자연마당(도보권)",
      "farm": null,
      "note": "도보권 마트(보도)"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "프리미엄 27세대에 생활보조 일부 제공(보도) - 장기요양 재가급여 여부 미확인. 너싱홈 여부 미확인",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "phone": "",
    "images": [],
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": true,
    "updatedAt": "2026-11-30",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "id": "seoul-101",
    "name": "위례 심포니아",
    "region": "서울",
    "district": "송파구",
    "address": "서울특별시 송파구 장지동 891 (위례신도시, 지번 - 도로명 주소 확인 필요)",
    "status": "운영중",
    "openPlanned": "2025-04",
    "type": "임대형",
    "locationType": "도심형",
    "category": [
      "액티브시니어형"
    ],
    "summary": "한미글로벌디앤아이가 위례신도시(송파구 장지동)에 공급·운영하는 도심형 시니어 레지던스. 지하4층~지상9층 1개동, 102실(준공 기준). 2025년 4~5월 입주 시작 보도. 월 50식 식단(삼성웰스토리 협업)·주 2회 청소·주간 간호사 상주.",
    "tags": [
      "임대형",
      "도심형",
      "송파 위례",
      "2025 신규 입주"
    ],
    "prices": [
      {
        "area": "13평형",
        "deposit": 55500,
        "monthly": 170,
        "meal": 60,
        "includes": [
          "주 2회 세대 청소"
        ],
        "note": "헤럴드경제 2026-04~05 보도: 보증금 약 5억5,500만원(프로모션 시 일부 2년 유예해 4억5,000만원 입주 가능), 1인 월 생활비 평형별 170·200·275만원 중 하한 기재(당시 20만원 할인 중). 식대 1인 월 60만원(50식) - 생활비에 포함인지 별도인지 확인 필요."
      },
      {
        "area": "26평형",
        "deposit": 110000,
        "monthly": 0,
        "meal": 60,
        "includes": [
          "주 2회 세대 청소"
        ],
        "note": "헤럴드경제 2026 보도: 보증금 약 11억원(프로모션 시 8억8,000만원). 월 생활비는 평형별 170·200·275만원으로만 보도되어 26평형 금액 미기재(275만원일 가능성, 확인 필요). 2024-06 분양 당시 보도: 월세형 보증금 4억~5억7천만원, 전세형 5억6천만~7억7천만원. 다음 기사 제목 '보증금 7억7천·월세 440만원'(구성 미확인)."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "입주지정기간 만료일 기준 만 60세 이상, 독립 주거생활 가능자(2024 보도). 13평형은 주로 1인, 17평형 이상은 부부 입주가 많다고 시설 측 설명(2026 보도). 반려동물 미확인."
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": "보도: 4년 단위 계약 연장, 2년 의무거주 후 6개월 전 고지 시 위약금 없이 보증금 반환(대표 인터뷰). 2025 보도: 4년간 보증금 동결."
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "한미글로벌디앤아이(한미글로벌 자회사)",
      "builder": "",
      "builtYear": 2025,
      "operator": "한미글로벌디앤아이",
      "operatingSince": 2025,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 송파구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "주간 간호사 상주(건강상담·진료예약 지원), 야간 보안직원 상주(보도)",
      "programs": [],
      "list": [
        "월 50식 건강식(삼성웰스토리 협업)",
        "주 2회 세대 청소",
        "세대 내 모션센서(4시간 무감지 시 간호사실 알람)",
        "비상벨·미닫이문·낮은 단차 등 안전설계"
      ],
      "shuttle": null
    },
    "community": [
      "스크린골프",
      "사우나",
      "당구장",
      "탁구장"
    ],
    "scale": {
      "households": 102,
      "floors": "지하4층~지상9층(1개동)",
      "builtYear": 2025,
      "note": "2024년 분양 발표 시 115실, 2025 준공·입주 보도 102실로 엇갈림. 공급 평형 12·13·14·17·26평(전용 약 43~86㎡) 보도."
    },
    "meal": {
      "mandatory": 50,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "월 50식 제공·1인 식대 월 60만원 보도. 의무식 여부(미이용 시 공제 여부)는 확인 필요."
    },
    "medical": {
      "inHouse": "주간 간호사 상주(보도). 협약 병원은 공개 자료로 미확인",
      "nurse24": false,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "transport": {
      "subway": {
        "name": "장지역(8호선)·복정역·남위례역 - 차량 약 10분(보도)",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "남한산성 인접(보도)",
      "farm": null,
      "note": ""
    },
    "location": {
      "nearby": [
        {
          "label": "장지역·복정역·남위례역",
          "dist": "차량 약 10분(보도)"
        },
        {
          "label": "남한산성",
          "dist": "인접(보도)"
        }
      ],
      "note": "입지 유형 판단 근거: 서울 송파구 위례신도시"
    },
    "sources": [
      {
        "label": "파이낸셜뉴스 위례 심포니아 준공·입주 시작(2025-05)",
        "url": "https://www.fnnews.com/news/202505140801532848"
      },
      {
        "label": "스마트투데이 액티브 시니어 레지던스 위례 심포니아 공급(2024)",
        "url": "https://www.smarttoday.co.kr/ko-kr/articles/51270"
      },
      {
        "label": "비즈워치 위례 심포니아 기사(2024-06)",
        "url": "https://news.bizwatch.co.kr/article/real_estate/2024/06/04/0033"
      },
      {
        "label": "머니투데이 르포 비상벨·미닫이문 시니어 맞춤 주택(2024-06)",
        "url": "https://www.mt.co.kr/estate/2024/06/04/2024060411064227033"
      },
      {
        "label": "CEO스코어데일리 위례 심포니아 안전장치(2024-06)",
        "url": "https://ceoscoredaily.com/page/view/2024060415065223735"
      },
      {
        "label": "헤럴드경제 르포 송파 실버타운(2026-04)",
        "url": "https://www.heraldk.com/article/2026043014000056966"
      },
      {
        "label": "헤럴드경제 송파 도심형 시니어 레지던스 인기(2026-05)",
        "url": "https://www.heraldk.com/article/2026050718281259536"
      },
      {
        "label": "다음 '보증금 7억7천에 월세 440만원' 기사",
        "url": "https://v.daum.net/v/1bvs8471J0"
      },
      {
        "label": "한국경제 집코노미 강남권 근처 노인을 위한 집(2025-05)",
        "url": "https://www.hankyung.com/article/202505191849i"
      }
    ],
    "group": "main"
  },
  {
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "phone": "",
    "images": [],
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "id": "gyeonggi-101",
    "name": "남판교 더 힐 (고기동 노인복지주택)",
    "region": "경기",
    "district": "용인시 수지구",
    "address": "경기도 용인시 수지구 고기동 산20-12번지 일원(사업부지, 보도)",
    "status": "분양중",
    "openPlanned": "2030",
    "type": "분양형",
    "locationType": "도심근교형",
    "category": [
      "대단지",
      "분양형"
    ],
    "summary": "용인 수지구 고기동 18만4,176㎡ 부지에 조성되는 892세대 노인복지주택. 시행 ㈜시원, 시공 현대건설, 위탁운영 케어닥(케어오퍼레이션) MOU. 2015년 노인복지법 개정 전 인허가 물량으로 '국내 마지막 분양형 실버타운'으로 소개. 2030년 준공 목표, 2026-11 서초동 홍보관 설명회 진행 보도.",
    "tags": [
      "분양형",
      "노인복지주택",
      "대단지",
      "2030 준공 목표",
      "공사차량 갈등 이력"
    ],
    "prices": [
      {
        "area": "확인중(18~30평형, 전용 59~99㎡)",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "분양가·관리비는 공개 자료로 미확인. 분양형·임대형 혼합 구성(보도)."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "사업자 측: 만 60세 이상이면 청약통장·주택 보유 여부와 무관하게 신청 가능, 소유권 취득 가능(보도). 노인복지주택 입소 요건·배우자 조건은 확인 필요."
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": "분양형이므로 보증금 반환 구조 대신 소유권·전매·임대 제한(노인복지법상 60세 이상에게만 양도·임대 가능 여부) 확인 필요"
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "㈜시원",
      "builder": "현대건설",
      "builtYear": null,
      "operator": "케어닥 자회사 케어오퍼레이션(총괄 위탁운영 MOU 2026-04, 본계약 2026-05 예정으로 보도)",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "경기도 용인시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [
        "2019 실시계획 인가(보도)",
        "2023-08 용인시 공사차량 운행제한 통보(고기초 통학로 문제)",
        "2025 국민권익위 의견·용인시 재심의 요청, 경기도행심위 예비적 청구 일부 인용(2025-07 보도)",
        "2025-12 행심위 간접강제 신청 기각(보도)",
        "2026-03 조건부 정리 후 본PF 약 900억원 조달(2026-06 보도)",
        "2026-11-10 서초동 홍보관 설명회 시작(보도)"
      ],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [
        "생애주기 맞춤 건강관리 프로그램(계획, 보도)"
      ],
      "list": [
        "건강관리·응급대응·보호자 소통 중점(계획)",
        "필요 시 인근 병원 연계 진료(계획)",
        "식음 서비스 - 현대그린푸드 업무협약 기반(계획)"
      ],
      "shuttle": null
    },
    "community": [
      "8개 층 규모 커뮤니티 시설(분양 측 설명, 세부 구성 미확인)"
    ],
    "scale": {
      "households": 892,
      "floors": "지상 최고 15층, 16개동(지하 3층/8층 보도 엇갈림)",
      "builtYear": null,
      "note": "892세대는 여러 보도 일치. 지하층수는 '지하3층'(경기일보 등)과 '지하8층'(브라보마이라이프 등)로 엇갈림."
    },
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "현대그린푸드 협약 기반 식음 서비스 계획. 의무식 여부 미확인."
    },
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "케어닥(방문요양 등 시니어케어 기업)이 운영 예정이나 단지 내 요양서비스 구체 내용 미확인",
      "nearby": []
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": "분양 측: 녹지 약 3만6,000평 확보 계획(보도). 사업부지 18만4,176㎡(산지)."
    },
    "location": {
      "nearby": [],
      "note": "판교·강남 접근성 강조(분양 측). 최근접 역(신분당선 동천역 등) 거리 미확인. 입지 유형 판단 근거: 용인 수지구 고기동 산지 부지"
    },
    "sources": [
      {
        "label": "브라보마이라이프 케어닥 '마지막 분양형 실버타운' 남판교 더 힐 운영",
        "url": "https://bravo.etoday.co.kr/view/atc_view/19004"
      },
      {
        "label": "유니콘팩토리 케어닥, 분양형 실버타운 남판교 더 힐 위탁 운영(2026-04)",
        "url": "https://www.unicornfactory.co.kr/article/2026040712550782689"
      },
      {
        "label": "이코노미스트 남판교 더 힐 설명회 관련(2026-11)",
        "url": "https://economist.co.kr/article/view/ecn202611120019"
      },
      {
        "label": "Businesskorea 남판교 더힐 프라이빗 설명회",
        "url": "https://www.businesskorea.co.kr/news/articleView.html?idxno=280770"
      },
      {
        "label": "딜사이트 고기동 노인복지주택 PF·분양 준비",
        "url": "https://dealsite.co.kr/articles/146312"
      },
      {
        "label": "경기일보 고기동 노인복지주택 행정심판(2025-07)",
        "url": "https://www.kyeonggi.com/article/20250703580157"
      },
      {
        "label": "경기일보 용인시 권익위 재심의 요청(2025-02)",
        "url": "https://kyeonggi.com/article/20250210580204"
      },
      {
        "label": "데일리안 경기도행심위 ㈜시원 간접강제 신청 기각",
        "url": "https://www.dailian.co.kr/news/view/1582745/"
      },
      {
        "label": "이코노미스트 현대건설 고기동 시니어 레지던스 892가구(2025-01)",
        "url": "https://economist.co.kr/article/view/ecn202501070054"
      }
    ],
    "group": "main",
    "notice": "분양 조건과 일정은 공식 공고로 확정됩니다."
  },
  {
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "phone": "",
    "images": [],
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "id": "seoul-102",
    "name": "파크로쉬 서울원",
    "region": "서울",
    "district": "노원구",
    "address": "서울특별시 노원구 화랑로45길 145 일대(월계동 서울원 아이파크 내, 보도)",
    "status": "공사중",
    "openPlanned": "2028-07",
    "type": "임대형",
    "locationType": "도심형",
    "category": [
      "웰니스형",
      "민간임대"
    ],
    "summary": "HDC현대산업개발이 광운대역세권 복합개발 '서울원' 내에 공급하는 웰니스 민간임대주택(768세대, 전용 70~80㎡). 웰니스 리조트 브랜드 '파크로쉬'를 주거에 처음 적용. 호텔식 식사(고메드갤러리아)·컨시어지·서울아산병원/노원을지대병원 연계. 2026-06 청약 평균 5.8대1, 입주 2028년 7월 예정. 연령 제한 없는 민간임대로 보도되어 엄밀한 의미의 노인복지주택은 아님.",
    "tags": [
      "연령 제한 없음",
      "민간임대",
      "웰니스",
      "역세권",
      "연령제한 없음",
      "2028 입주 예정"
    ],
    "prices": [
      {
        "area": "전용 70㎡(192세대)",
        "deposit": 101000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "임대보증금 10억1,000만원부터(2026 보도). 2인 기준 월 생활비(임대료+멤버십+관리비) 300만원대로 보도 - 항목별 금액 미확인."
      },
      {
        "area": "전용 73㎡(192세대)",
        "deposit": 106000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "임대보증금 10억6,000만원부터(보도)."
      },
      {
        "area": "전용 80㎡(384세대)",
        "deposit": 119000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "임대보증금 11억9,000만원부터(보도)."
      }
    ],
    "eligibility": {
      "minAge": null,
      "independentLiving": null,
      "couple": true,
      "pet": null,
      "note": "연령 제한 없는 민간임대 768가구로 보도. 2025년 보도에서는 주요 대상을 고령층으로 소개."
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "주택도시보증공사(HUG) - 보도상 가입",
        "scope": "임대보증금 반환보증(보도, 공고문 대조 필요)"
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": "최대 10년 거주 가능(보도). 중도해지 조건 미확인."
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "HDC현대산업개발(IPARK현대산업개발)",
      "builder": "HDC현대산업개발",
      "builtYear": null,
      "operator": "HDC현대산업개발 직접 소유·운영(2025 보도). 식사 고메드갤러리아, 컨시어지는 HDC 호텔 운영 경험 기반(보도)",
      "operatingSince": null,
      "otherSites": "파크로쉬 리조트앤웰니스(정선)",
      "registered": {
        "status": "확인중",
        "authority": "서울특별시 노원구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [
        "2026-03 파크로쉬 서울원 공개 보도",
        "2026-06 갤러리 오픈·청약(6/29~30) 평균 5.8대1, 최고 20.5대1(전용 70㎡ 2군)",
        "2026-07-03 당첨자 발표(보도)"
      ],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "서울아산병원·노원을지대학교병원(업무협약, 보도)",
        "distance": ""
      },
      "nurse": "",
      "programs": [
        "피트니스 멤버십",
        "자산관리 컨설팅"
      ],
      "list": [
        "호텔식 식사(고메드갤러리아)",
        "하우스키핑",
        "호텔식 컨시어지",
        "서울아산병원·노원을지대병원 진료 연계·응급 대응(보도)"
      ],
      "shuttle": null
    },
    "community": [
      "카페테리아",
      "프라이빗 다이닝룸",
      "루프테라스",
      "웰니스 요가존",
      "스포츠라운지",
      "다목적실",
      "오픈 라이브러리"
    ],
    "scale": {
      "households": 768,
      "floors": "지하3~4층(보도 엇갈림)~지상 최고 49층, 2개동",
      "builtYear": null,
      "note": "전용 70㎡ 192·73㎡ 192·80㎡ 384세대."
    },
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "호텔식 식사 서비스 제공 예정. 의무식 여부 미확인(식사비 별도 생활비 발생 보도)."
    },
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "노원을지대학교병원 / 서울아산병원(협약)",
        "distance": "",
        "minutes": null
      }
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "transport": {
      "subway": {
        "name": "광운대역(1호선)·석계역(1·6호선) 인근(서울원 아이파크 기준 광운대역 도보 약 10분·석계역 약 3분으로 보도, 파크로쉬 동 기준 미확인)",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": "루프테라스 계획. 주변 녹지 미확인."
    },
    "location": {
      "nearby": [
        {
          "label": "광운대역",
          "dist": "확인 필요"
        },
        {
          "label": "석계역",
          "dist": "확인 필요"
        },
        {
          "label": "노원을지대학교병원",
          "dist": "확인 필요"
        }
      ],
      "note": "입지 유형 판단 근거: 서울 노원구 광운대역세권 복합개발"
    },
    "sources": [
      {
        "label": "아시아경제 HDC현대산업개발 파크로쉬 서울원 선보인다(2026-03)",
        "url": "https://view.asiae.co.kr/article/2026030914274139852"
      },
      {
        "label": "서울신문 서울원 유니버스 차기 주거시설(2026-03)",
        "url": "https://m.seoul.co.kr/news/2026/03/12/20260312500072"
      },
      {
        "label": "SBS Biz IPARK현산 노원 프리미엄 민간임대 파크로쉬 서울원 분양",
        "url": "https://biz.sbs.co.kr/amp/article/20000317719"
      },
      {
        "label": "뉴스1 파크로쉬 서울원 6월 분양",
        "url": "https://www.news1.kr/amp/realestate/general/6202357"
      },
      {
        "label": "더팩트 [TF현장] 호텔·병원 서비스 누리는 집",
        "url": "https://news.tf.co.kr/read/economy/2334638.htm"
      },
      {
        "label": "헤럴드경제 최고 20.5대1(2026-06)",
        "url": "https://www.heraldk.com/article/2026063017583882669"
      },
      {
        "label": "헤럴드경제 치솟는 서울 월세 파크로쉬 서울원(2026-08)",
        "url": "https://www.heraldk.com/article/2026081918002792080"
      },
      {
        "label": "이코노미스트 파크로쉬 서울원 관련(2026-06)",
        "url": "https://economist.co.kr/article/view/ecn202606180041"
      },
      {
        "label": "뉴시스 지하철 1·6호선 역세권 단지(2026-07)",
        "url": "https://mobile.newsis.com/view/NISX20260724_0003722080"
      }
    ],
    "group": "main",
    "notice": "연령 제한이 없는 웰니스 민간임대주택입니다(법적 실버타운은 아님)."
  },
  {
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "phone": "",
    "images": [],
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "id": "gyeonggi-102",
    "name": "화성동탄2 헬스케어 리츠 시니어타운 (가칭)",
    "region": "경기",
    "district": "화성시",
    "address": "경기도 화성시 동탄2택지개발지구 내 의료복지시설용지 약 18만㎡(블록·지번 미확인)",
    "status": "계획",
    "openPlanned": "2030",
    "type": "임대형",
    "locationType": "도심근교형",
    "category": [
      "대단지",
      "공공택지",
      "헬스케어 리츠"
    ],
    "summary": "LH 화성동탄2 헬스케어 리츠 사업으로 추진 중인 대규모 노인복지주택(보도 기준). 사업명·일정은 확정 전입니다.",
    "tags": [
      "계획",
      "헬스케어 리츠",
      "LH 공공택지",
      "이름 확인 필요"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "공개된 임대 조건 없음. 참고: 실버스테이 제도는 초기 임대료를 시세 약 95% 수준으로 정하고 서비스 이용료 별도(제도 일반, 본 사업 적용 여부 불명)."
      }
    ],
    "eligibility": {
      "minAge": null,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "입주 자격 미공개"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "엠디엠플러스(MDM그룹) 설립 리츠 / 토지공급 LH",
      "builder": "",
      "builtYear": null,
      "operator": "리츠가 노인복지주택·병원 직접 임대·운영(보도), 실제 운영사 미정/미확인",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "경기도 화성시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [
        "2023-12 국토부·LH 헬스케어 리츠 시범사업 공모(화성동탄2 의료복지시설용지)",
        "2024-04 엠디엠플러스 우선협상대상자 선정",
        "2024-07-05 LH-엠디엠플러스 사업협약",
        "2025-06 MDM 2조원 규모 시니어타운 개발 보도",
        "2025-12 노인복지주택 2,898가구·오피스텔 1,150가구·한방병원, 총사업비 2.2조원, 2030 준공 예정 보도"
      ],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "한방병원(단지 내 계획, 보도)",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": null
    },
    "community": [],
    "scale": {
      "households": 2898,
      "floors": "",
      "builtYear": null,
      "note": "가구수 엇갈림: 2024 계획 시니어주택 2,550가구(+오피스텔 874) vs 2025-12 보도 노인복지주택 2,898가구(+오피스텔 1,150). 최신 수치 기재, 확인 필요."
    },
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "medical": {
      "inHouse": "한방병원 계획(보도)",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "location": {
      "nearby": [],
      "note": "동탄2 내 별도 사업으로 700병상 상급종합병원(고려대의료원-우미건설 MOU, 2026-03 보도) 추진 중이나 본 사업과 다른 사업. 혼동 주의."
    },
    "sources": [
      {
        "label": "아시아경제 동탄 '고령화 대응'(2025-12)",
        "url": "https://view.asiae.co.kr/article/2025122219022760157"
      },
      {
        "label": "Asiae(EN) MDM Group to Develop 2 Trillion Won Senior Town in Dongtan(2025-06)",
        "url": "https://www.asiae.co.kr/en/article/2025061916244758941"
      },
      {
        "label": "아주경제 LH 헬스케어 리츠 협약 체결(2024-07)",
        "url": "https://www.ajunews.com/view/20240705161008681"
      },
      {
        "label": "스마트투데이 화성동탄 국내 최대 시니어타운 헬스케어 리츠 협약",
        "url": "https://www.smarttoday.co.kr/ko-kr/articles/54503"
      },
      {
        "label": "Asiae(EN) M.D.M Plus 우선협상대상자 선정(2024-04)",
        "url": "https://www.asiae.co.kr/en/article/2024041919001210040"
      },
      {
        "label": "MTN LH·SH·GH 시니어 레지던스 사업 본격화(2025-05)",
        "url": "https://news.mtn.co.kr/news-detail/2025050301112487749"
      },
      {
        "label": "한국경제 실버스테이 1기 구리갈매 우미건설 컨소시엄(2026-01)",
        "url": "https://www.hankyung.com/article/202601262735i"
      },
      {
        "label": "서울STV뉴스 국토부 실버스테이 공급 확대(2026-02)",
        "url": "https://www.stvnews.kr/news/articleView.html?idxno=14902"
      }
    ],
    "group": "main",
    "notice": "사업명·일정이 확정되지 않은 계획 단계 사업입니다."
  },
  {
    "id": "gangwon-001",
    "name": "동해약천온천실버타운",
    "region": "강원",
    "district": "동해시",
    "address": "강원특별자치도 동해시 석두골길 145 (망상동)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "033-534-6600",
    "images": [],
    "summary": "2004년 설립된 온천 입지 실버타운, 146세대. 2024년 기준 강원도 내 유일한 노인복지주택으로 보도됨.",
    "tags": [
      "온천"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "블로그 등에 가격이 돌지만 신뢰 가능한 출처 미확인 - 기재하지 않음"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "60세 이상~85세 이하, 장기입주 1~2년 단위 계약(고령자주택신문)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "대진복지재단(보도)",
      "operatingSince": 2004,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "강원특별자치도 동해시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": true
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 동해시 망상동, 도보권 편의시설 없음, 셔틀 하루 2회(보도)"
    },
    "sources": [
      {
        "label": "강원특별자치도 누리집 노인주거복지 시설 정보",
        "url": "https://state.gwd.go.kr/portal/partinfo/senior/information/abode"
      },
      {
        "label": "고령자주택신문 '대한민국 노인복지주택을 말하다 18. 동해약천온천실버타운'",
        "url": "https://www.elderlypress.co.kr/news/articleView.html?idxno=53026"
      },
      {
        "label": "고령자주택신문 '김덕기 박사의 실버이야기 76'(동해 온천·고창타워 요양원·병원 언급)",
        "url": "https://www.elderlypress.co.kr/news/articleView.html?idxno=53083"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "전원형",
    "meal": {
      "mandatory": 3,
      "mandatoryUnit": "식/일",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "지하 1층 식당, 하루 3식 의무식(고령자주택신문)"
    },
    "scale": {
      "households": 146,
      "floors": "",
      "builtYear": 2004,
      "note": ""
    },
    "community": [
      "지하 온천사우나(무료 이용)",
      "물리치료실",
      "여름 야외 온천 풀장(칼럼)"
    ],
    "medical": {
      "inHouse": "간호사실·물리치료실(보도)",
      "nurse24": null,
      "generalHospital": {
        "name": "동해동인병원 등(기사 언급, 거리 미확인)",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": true,
        "route": "묵호역 상권",
        "freq": "하루 2회(오전·오후 각 1회)"
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "망운산 자락(칼럼)",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "daejeon-001",
    "name": "사이언스빌리지",
    "region": "대전",
    "district": "유성구",
    "address": "대전광역시 유성구 대덕대로 522",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "과학기술인공제회가 설립·운영하는 과학기술인 특화형 실버타운. 2019년 7월 완공, 240세대(언론 보도).",
    "tags": [
      "임대형",
      "과학기술인 특화"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "헬스케어헤럴드 2025-08 기사: 보증금은 기본형/보증금 증액형으로 구분, 식사 1식 8,000원, 공과금 별도. 보증금 금액 미확인."
      }
    ],
    "eligibility": {
      "minAge": null,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": ""
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "과학기술인공제회",
      "builder": "",
      "builtYear": 2019,
      "operator": "과학기술인공제회",
      "operatingSince": 2019,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "대전광역시 유성구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "충남대학교병원",
        "distance": "차량 약 15분(언론 보도)"
      },
      "nurse": "간호사 상주 건강관리센터, 24시간 응급대응(언론 보도)",
      "programs": [
        "강연",
        "집필",
        "공동연구",
        "멘토링"
      ],
      "list": [
        "24시간 응급대응 체계",
        "전 세대 비상벨·무동작 감지센서"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "충남대학교병원",
          "dist": "차량 약 15분(언론 보도)"
        }
      ],
      "note": "입지 유형 판단 근거: 대전광역시 유성구 대덕대로 522(광역시 시내)"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 15. 사이언스빌리지'(2025-08)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54648"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": 8000,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "1식 8,000원, 공과금 별도(2025-08 기사). 의무식 횟수 미확인"
    },
    "scale": {
      "households": 240,
      "floors": "지하2층~지상10층",
      "builtYear": 2019,
      "note": ""
    },
    "community": [],
    "medical": {
      "inHouse": "간호사 상주 건강관리센터(보도)",
      "nurse24": null,
      "generalHospital": {
        "name": "충남대학교병원",
        "distance": "차량 약 15분(보도)",
        "minutes": 15
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "chungbuk-001",
    "name": "청주 아침햇살 실버빌리지",
    "region": "충북",
    "district": "청주시",
    "address": "충청북도 청주시(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "5층 복합건물(1층 주야간보호, 2층 요양원, 3~5층 실버타운), 임대형 29세대(언론 보도).",
    "tags": [
      "임대형",
      "요양원 병설",
      "소규모"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 3000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "헬스케어헤럴드 2025-08 기사: 보증금 3,000만~1억3,000만원(하한 기재), 월 생활비 식사·공과금 포함 100만원대. 정확한 월 금액 미확인."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "60세 이상(보도)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "충청북도 청주시"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "청주성모병원",
        "distance": "주변(거리 확인 필요)"
      },
      "nurse": "",
      "programs": [
        "작업치료사 1:1 재활운동",
        "혈압·혈당 체크",
        "투약관리",
        "주 2회 세대 청소"
      ],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 청주 도심권, 교통 편리(보도). 광역시가 아닌 지방 도시 도심"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 19. 아침햇살빌리지'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54650"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "별도 식당 없이 층별 식사 공간 이용, 월 생활비에 식사 포함(100만원대, 보도)"
    },
    "scale": {
      "households": 29,
      "floors": "5층(3~5층 실버타운)",
      "builtYear": null,
      "note": "1층 주야간보호센터, 2층 요양원(2025-08 기사)"
    },
    "community": [],
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "사천근린공원(건물 앞, 2024년 조성)",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "같은 건물 2층 요양원(2025-08 기사)",
      "inHouseCare": null,
      "inHouseCareNote": "같은 건물 1층 주야간보호센터 운영(보도)",
      "nearby": []
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "busan-001",
    "name": "흰돌실버타운",
    "region": "부산",
    "district": "수영구",
    "address": "부산광역시 수영구 망미동 수영로680번길 일대(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "사회복지법인 로사사회봉사회 운영, 291세대(17·20·25·34평형). 단지 내 복지관·요양센터·의원(언론 보도).",
    "tags": [
      "임대형",
      "배산역 도보 5분(보도)"
    ],
    "prices": [
      {
        "area": "17·20·25·34평형",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "헬스케어헤럴드 2025-08 기사: 식사 1식 5,500원, 목욕 1회 5,000원 별도. 보증금 금액 미확인."
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": null,
      "pet": null,
      "note": "60세 이상, 단독취사 가능(보도)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "기사상 '퇴소 시 보증금 전액 반환' - 계약서 확인 필요",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "사회복지법인 로사사회봉사회(보도)",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "부산광역시 수영구"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "배산역(부산 3호선)",
          "dist": "도보 5분 이내(언론 보도)"
        }
      ],
      "note": "입지 유형 판단 근거: 부산 수영구, 배산역 도보 5분 이내(보도)"
    },
    "sources": [
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 13. 흰돌실버타운'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54636"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": 5500,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "1식 5,500원(2025-08 기사). 의무식 횟수 미확인"
    },
    "scale": {
      "households": 291,
      "floors": "",
      "builtYear": null,
      "note": "기존관·신관, 17·20·25·34평형(2025-08 기사)"
    },
    "community": [
      "종합사회복지관",
      "문화센터"
    ],
    "medical": {
      "inHouse": "단지 내 의원(보도)",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "배산역(부산 3호선)",
        "walkMinutes": 5
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": "인근 망미국민체육센터 2027년 완공 예정(보도)"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "단지 내 '요양센터'가 있다고 보도 - 노인요양시설(요양원) 여부 확인 필요",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "busan-002",
    "name": "라우어 라티브 (LHOUR 시니어타운)",
    "region": "부산",
    "district": "기장군",
    "address": "부산광역시 기장군 오시리아관광단지 내(상세 주소 확인 필요)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [],
    "summary": "지하4층~지상18층, 7개동 944세대 시니어 복합단지. 2025년 6월 오픈식, 2026년 노인복지주택으로 시설 종류 변경 보도. 단지 안 헬스케어 레지던스 '라티브'(408실, 보도 기준) 포함.",
    "tags": [
      "임대형",
      "대단지",
      "한방병원·메디컬센터 단지 내(보도)",
      "라티브"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "공개 자료로 보증금·월 생활비 미확인"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "양로시설 시절 블로그: 부부 중 1인 만 60세 이상(오래된 정보). 노인복지주택 전환 후 기준 확인 필요."
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": "최소 의무 거주기간 2년, 이전 퇴소 시 위약금 발생 가능(언론 보도, 원문 대조 필요)"
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "㈜썬시티(라우어 시니어타운 시행으로 추정 - 확인 필요)",
      "builder": "한화건설(현 한화 건설부문)",
      "builtYear": 2025,
      "operator": "확인중(롯데호텔 운영 컨설팅 574세대, ㈜썬시티 관리 408세대로 2022년 보도)",
      "operatingSince": 2025,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": "부산광역시 기장군"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [
        "2021 한화건설 수주(412실 계획, 보도)",
        "2025-02 라우어 단지 준공 보도",
        "2025-06 라우어 오픈식 보도",
        "2026-11 라티브 시설 종류 양로시설→노인복지주택 변경 보도"
      ],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "라우어 한방병원(무이재한방병원으로 2026 보도, 249~250병상)·라우어 르메디 센터",
        "distance": "단지 내"
      },
      "nurse": "라티브 건강관리센터 전담 간호인력 24시간 상주(예정, 보도)",
      "programs": [],
      "list": [
        "건강 상태별 1~2인실 케어 서비스(보도)",
        "24시간 의료케어 콜센터(간호사 상담)",
        "응급·거동불편 입주민 이송 서비스",
        "컨시어지(예약대행·우편물·방문객 안내)",
        "하우스키핑"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 부산 기장군 오시리아관광단지(부산 외곽)"
    },
    "sources": [
      {
        "label": "파이낸셜뉴스 라우어 시니어타운 노인복지주택 시설종류 변경 보도(2026-11)",
        "url": "https://www.fnnews.com/news/202611112003085623"
      },
      {
        "label": "파이낸셜뉴스 라우어 오픈식 보도(2025-06)",
        "url": "https://www.fnnews.com/news/202506121517468846"
      },
      {
        "label": "한국경제 VL 라우어 관련 기사(2025-06)",
        "url": "https://www.hankyung.com/article/202506170299i"
      },
      {
        "label": "아시아경제 롯데호텔 VL 브랜드 론칭·기장 단지 구성 보도(2022-04)",
        "url": "https://view.asiae.co.kr/article/2022042008350070349"
      },
      {
        "label": "이코노미스트 노인복지주택 관련 기사(2023-05) - VL르웨스트·VL라우어 임대형, 최소 의무거주 2년 언급(원문 대조 필요)",
        "url": "https://economist.co.kr/article/view/ecn202305080064"
      },
      {
        "label": "문화일보 라티브 기사(408실, 한화건설 시공·자이S&D 운영지원)",
        "url": "https://www.munhwa.com/article/11399569"
      },
      {
        "label": "문화일보 국내 최초 의료시설 포함 헬스케어 복합단지",
        "url": "https://www.munhwa.com/article/11246204"
      },
      {
        "label": "파이낸셜뉴스 라우어 시니어타운 노인복지주택 변경(2026-11)",
        "url": "https://www.fnnews.com/news/202611112003085623"
      },
      {
        "label": "아시아경제 롯데호텔 VL 브랜드·기장 단지 구성(2022-04)",
        "url": "https://view.asiae.co.kr/article/2022042008350070349"
      },
      {
        "label": "케어닥 라우어 시니어타운 시설 페이지(가격 참고)",
        "url": "https://www.caredoc.kr/facility/vl%EB%9D%BC%EC%9A%B0%EC%96%B4%EC%98%A4%EC%8B%9C%EB%A6%AC%EC%95%84-SVT-07976ff9de"
      },
      {
        "label": "COCONEWS 기장 라티브 라우어 계약·입주 정리(2025-08, 비공식)",
        "url": "https://coconews.co.kr/2025/08/16/%EA%B8%B0%EC%9E%A5-%EB%9D%BC%ED%8B%B0%EB%B8%8C-%EB%9D%BC%EC%9A%B0%EC%96%B4-%EC%8B%9C%EB%8B%88%EC%96%B4%ED%95%98%EC%9A%B0%EC%8A%A4-%EA%B3%84%EC%95%BD-%EB%B0%8F-%EC%9E%85%EC%A3%BC-%EC%B4%9D%EC%A0%95/"
      },
      {
        "label": "한국경제 관련 기사(2026-09)",
        "url": "https://www.hankyung.com/article/2026090327851"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": 944,
      "floors": "지하4층~지상18층(7개동)",
      "builtYear": 2025,
      "note": "2025년 2월 준공 보도. 2022년 보도상 시니어 레지던스 574세대 + 헬스케어 레지던스(라티브) 408세대 구성"
    },
    "community": [
      "16층 루프톱 가든",
      "천연잔디 골프장(단지, 보도)"
    ],
    "medical": {
      "inHouse": "라우어 한방병원, 종합 메디컬센터(라우어 르메디 센터) - 단지 내(2022년 보도)",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": "루프톱 가든·천연잔디 골프장 보도"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "헬스케어 레지던스(라티브)의 시설 종류를 양로시설에서 노인복지주택으로 변경(2026-11 보도). 요양원 여부 미확인",
      "inHouseCare": true,
      "inHouseCareNote": "건강 상태에 따른 1~2인실 케어 서비스 보도(2021~22). 노인복지주택 전환 후 유지 여부 확인 필요",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": ""
  },
  {
    "id": "jeonbuk-001",
    "name": "서울시니어스 고창타워",
    "region": "전북",
    "district": "고창군",
    "address": "전북특별자치도 고창군 고창읍 석정2로 140",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "분양형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [],
    "summary": "서울시니어스타워㈜가 지방에 처음 세운 리조트형 실버타운(2017년). 웰파크시티 내 석정웰파크병원 인접(언론 보도).",
    "tags": [
      "리조트형 단지",
      "체험 입주(2025년 보도)"
    ],
    "prices": [
      {
        "area": "확인중",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금·월 생활비 신뢰 가능한 최신 출처 미확인. 분양형 허가 시설로 보도(분양·임대 혼재 여부 확인 필요)."
      }
    ],
    "eligibility": {
      "minAge": null,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": ""
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "확인중",
        "rank": ""
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "확인중",
        "agency": ""
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도) - 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "서울시니어스타워㈜",
      "operatingSince": 2017,
      "otherSites": 5,
      "registered": {
        "status": "확인중",
        "authority": "전북특별자치도 고창군"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-11-30"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "석정웰파크병원",
        "distance": "인접(언론 보도)"
      },
      "nurse": "",
      "programs": [],
      "list": [],
      "shuttle": null
    },
    "trial": {
      "available": true,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": null,
      "lunch": null,
      "dinner": null,
      "days": "",
      "price": ""
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-11-30",
    "location": {
      "nearby": [
        {
          "label": "석정웰파크병원",
          "dist": "인접(언론 보도)"
        }
      ],
      "note": "입지 유형 판단 근거: 고창군 웰파크시티 내 리조트형(보도)"
    },
    "sources": [
      {
        "label": "전북일보 '[고창 웰파크시티] 100세 시대, 대한민국 최대 최초 은퇴자 마을'(2025-02)",
        "url": "https://www.jjan.kr/article/20250227580004"
      },
      {
        "label": "코리아데일리 고창 관련 기사(2025-08) - 체험 입주 모집 언급",
        "url": "https://www.koreadaily.com/article/20250805182911880"
      },
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 23. 정원속궁전(분양형)' - 서울시니어스타워 지점·분양 관련 언급",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54647"
      },
      {
        "label": "고령자주택신문 '김덕기 박사의 실버이야기 76'(동해 온천·고창타워 요양원·병원 언급)",
        "url": "https://www.elderlypress.co.kr/news/articleView.html?idxno=53083"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-11-30",
    "locationType": "전원형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": ""
    },
    "scale": {
      "households": null,
      "floors": "",
      "builtYear": 2017,
      "note": "부동산 정보 사이트에 539세대로 표기되나 공식 출처 아님 - 확인 필요"
    },
    "community": [
      "(웰파크시티 내) 골프장",
      "파크골프장",
      "탁구장",
      "당구장",
      "요가명상센터"
    ],
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "석정웰파크병원",
        "distance": "인접(보도)",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": null,
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "요양원과 병원을 단지 내 함께 갖춘 사례로 칼럼에 소개(고령자주택신문, 원문 확인 필요)",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": ""
  }
];
