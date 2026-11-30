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
    }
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
    }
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
    }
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
    }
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
    "imagesNote": "사진 5장: 사용 허락 확인 (2026-11-30)"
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  {
    "id": "busan-002",
    "name": "라우어(VL 라우어) 시니어타운",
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
    "summary": "지하4층~지상18층, 7개동 944세대 시니어 복합단지. 2025년 6월 오픈식, 2026년 노인복지주택으로 시설 종류 변경 보도.",
    "tags": [
      "임대형",
      "대단지",
      "한방병원·메디컬센터 단지 내(보도)"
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
        "penalty": "최소 의무 거주기간 2년, 이전 퇴소 시 위약금 발생 가능(언론 보도, 원문 대조 필요)"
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
    "community": [],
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
      "garden": null,
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "헬스케어 레지던스(라티브)의 시설 종류를 양로시설에서 노인복지주택으로 변경(2026-11 보도). 요양원 여부 미확인",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    }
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
    }
  }
];
