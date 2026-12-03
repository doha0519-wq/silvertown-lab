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
/* 아래 데이터는 공개 자료(언론 보도·공식 누리집 등)를 바탕으로 2026-11-30에 정리했고, 2026-12-02에 공식 홈페이지 자료로 일부 시설을 갱신했습니다.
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
      "lat": 37.538387,
      "lng": 127.070933
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "02-2218-5526",
    "images": [
      {
        "src": "images/fac/seoul-001-1.jpg",
        "alt": "세대 거실 (커튼월 조망)"
      },
      {
        "src": "images/fac/seoul-001-2.jpg",
        "alt": "세대 주방"
      },
      {
        "src": "images/fac/seoul-001-3.jpg",
        "alt": "피트니스 클럽"
      },
      {
        "src": "images/fac/seoul-001-4.jpg",
        "alt": "도서실 북앤트리"
      },
      {
        "src": "images/fac/seoul-001-5.jpg",
        "alt": "세대에서 본 한강 야경"
      }
    ],
    "summary": "학교법인 건국대학교가 직접 운영하는 도심형 프리미엄 시니어 레지던스(2009년 6월 개관, 380세대, 공급 약 184㎡ 단일 평형). 건대입구역 2·7호선 도보 2~3분, 건국대학교병원 도보 2~3분. 보증금 10억원, 1인 월 약 470만~610만원대(의무식 포함).",
    "tags": [
      "건국대학교 직영",
      "건국대병원 도보 2~3분",
      "건대입구역 초역세권 (2·7호선)",
      "보증금 10억원 · 3년 계약",
      "의무 거주기간 없음",
      "24시간 간호사",
      "호텔식 서비스",
      "롯데백화점·이마트 도보"
    ],
    "prices": [
      {
        "area": "1인 거주 (층·식수 선택별)",
        "deposit": 100000,
        "monthly": 470,
        "meal": 0,
        "includes": [
          "주 2회 하우스키핑",
          "피트니스·스파·커뮤니티",
          "응급콜·메디컬 케어",
          "컨시어지",
          "의무식 식대 (1인 20식 / 2인 40식)"
        ],
        "note": "1인 월 약 470만~610만원대 (임대료+공동관리비+세대관리비+의무식 포함) · 보증금 10억원",
        "mon1": 470
      },
      {
        "area": "부부 거주 (2인 기준, 층·식수 선택별)",
        "deposit": 100000,
        "monthly": 750,
        "meal": 0,
        "includes": [
          "주 2회 하우스키핑",
          "피트니스·스파·커뮤니티",
          "응급콜·메디컬 케어",
          "컨시어지",
          "의무식 식대 (1인 20식 / 2인 40식)"
        ],
        "note": "2인 최대 750만원 · 월 약 510만~750만원대 (의무식 포함) · 보증금 10억원",
        "monthly2": 750,
        "mon2": 750
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "입주 예정일 기준 독립생활이 가능한 만 60세 이상 (부부는 한 분만 60세 이상이면 가능) · 입주 전 건강 심사(독립생활 가능 여부) · 운영 시점에 따라 신규 입주 상한 연령(만 75~80세 내부 기준 변동 이력)과 입주 대기(통상 1~2년 이상)가 있을 수 있어 상담 시 최신 기준 확인 · 절차: 상담 → 시설 투어 → 청약(입주 대기) → 건강평가 → 계약 → 입주"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "불가",
        "rank": "유료양로시설(일반건축물, 세대별 구분등기 없음)로 개별 세대 전세권 설정이 원칙적으로 불가 · 임대인(학교법인 건국대학교) 동의 필요"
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
        "penalty": "계약 3년·의무 거주기간 없음 · 만기 전 퇴거 시 납입 보증금의 3%를 잔여기간 일할 계산해 공제 후 반환"
      },
      "checkedAt": "2026-12-03",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "학교법인 건국대학교",
      "builder": "포스코건설 (현 포스코이앤씨)",
      "builtYear": 2009,
      "operator": "학교법인 건국대학교 (수익사업체 더클래식500 직접 운영)",
      "operatingSince": 2009,
      "otherSites": null,
      "registered": {
        "status": "있음",
        "authority": "노인복지시설 (서울 광진구) — 공식 안내상 유료양로시설(임대형)"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-03",
      "landlord": "학교법인 건국대학교"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "건국대학교병원",
        "distance": "약 300m(언론 보도)"
      },
      "nurse": "",
      "programs": [
        "생신 이벤트",
        "패밀리파티(연 2회)",
        "정기 클래식 연주회",
        "문화데이 명사 강연",
        "계절별 여행"
      ],
      "list": [
        "24시간 컨시어지·보안 · ONE-STOP 콜센터",
        "프론트 데스크",
        "하우스키핑 주 2회 (딥클리닝)",
        "발렛파킹 (지정 세대)",
        "택배·우편 보관",
        "건국대병원 연계 연 1회 종합검진",
        "건국대병원 전용 차량·전용 창구",
        "응급케어 (건국대병원 연계)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "같은 건물에 펜타즈 호텔이 있어 숙박은 가능. 체험 입주 조건은 상담 시 확인"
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
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [
        {
          "label": "건국대학교병원",
          "dist": "도보 2~3분"
        },
        {
          "label": "건대입구역 (2·7호선)",
          "dist": "도보 2~3분"
        },
        {
          "label": "롯데백화점 건대스타시티점·스타시티몰·롯데시네마",
          "dist": "도보 1~5분"
        },
        {
          "label": "이마트 자양점",
          "dist": "도보권"
        },
        {
          "label": "천주교 자양동 성당·자양2동 성당",
          "dist": "생활권"
        },
        {
          "label": "교회·사찰 다수",
          "dist": "도보·짧은 차량 이동권"
        }
      ],
      "note": "스타시티 복합단지 — 백화점·대형마트·영화관·금융기관·대형 서점·식당가가 도보 1~5분 안에 밀집한 도심 핵심 입지"
    },
    "sources": [
      {
        "label": "더클래식500 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "더클래식500(펜타즈 이그제큐티브 레지던스) 2026년 입주·비용 안내 정리 자료 (2026-12 제공)",
        "url": ""
      },
      {
        "label": "더클래식500 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "더 클래식 500 공식 홈페이지 (theclassic500.com, 2026-12-01 확인)",
        "url": "https://www.theclassic500.com/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 20,
      "mandatoryUnit": "식/월",
      "perMeal": 17500,
      "kitchenInUnit": true,
      "alternatives": [
        "B동 3층 직영 뷔페 레스토랑 '라구뜨(La Goutte)' · 회원 전용 다이닝",
        "개별식 신청 · 월 60식(하루 2식)·월 90식(하루 3식) 선택",
        "세대 내 풀옵션 주방 (인덕션·아일랜드 식탁·전자레인지)",
        "롯데백화점 건대스타시티점·스타시티몰 식당가",
        "이마트 자양점",
        "건대입구역 상권 (도보)"
      ],
      "note": "호텔 셰프·영양사의 건강식·맞춤 식단 · 의무식 1인 월 20식 / 2인 월 40식 · 1식 1만 7,500원 (2026년, 매년 물가 반영) — 1인 35만원 / 2인 70만원 · 쓰지 못한 의무식은 다음 달로 이월되지 않고 소멸"
    },
    "scale": {
      "households": 380,
      "floors": "지하 6층 ~ 지상 50층 (A동 50층 · B동 40층, 2개 동)",
      "builtYear": 2009,
      "note": "시니어 레지던스 380세대 · 전 세대 공급면적 약 184㎡ (구 56평형) 단일 대형 평형 · 건물 일부 호실은 레지던스 호텔 '펜타즈 호텔'로 병행 운영"
    },
    "community": [
      "스파 (사우나·노천탕, 지하 830m 천연 암반수)",
      "피트니스 1,800㎡ (Technogym ARTIS)",
      "GX·필라테스·요가룸",
      "실내 골프 18타석 (스크린골프)·퍼팅장",
      "야외 스카이풀 (하절기)",
      "테니스클럽",
      "AV룸 엔포에버 (영화감상실)",
      "북카페·도서실 1만여 권",
      "게임룸 (당구·바둑)",
      "와인바",
      "연회장 3곳",
      "메디컬센터",
      "게스트하우스 (펜타즈 호텔 객실 입주민 특가)"
    ],
    "medical": {
      "inHouse": "단지 내 독립 개원 병원 없음 · 3층 메디컬센터(건강관리실): 전담 간호사 24시간 상주 — 건강 체크·복약 관리·응급 대응 · 건국대병원 교수진 자문",
      "nurse24": true,
      "generalHospital": {
        "name": "건국대학교병원 (같은 재단 상급종합병원, 길 하나 건너 — 입주민 전용 주치의·창구·전용 차량·건강검진) · 서울아산병원 (차량)",
        "distance": "도보 2~3분",
        "minutes": 3
      }
    },
    "transport": {
      "subway": {
        "name": "건대입구역 2·7호선 환승역 초역세권 (롯데백화점 연결통로)",
        "walkMinutes": 3
      },
      "busStop": "건물 앞 능동로(건대입구역·건국대병원 앞)·아차산로 — 간선 102·240·721, 지선 2222·2224·2016 등, 공항버스 6013 · 강남·잠실·강북 도심 이동 편리",
      "shuttle": {
        "available": true,
        "route": "건국대병원 전용 차량 (정기 외부 순환 셔틀은 없음 — 역·병원·백화점·마트 모두 도보권)",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": true,
      "parkNearby": "어린이대공원 · 뚝섬한강공원 · 아차산 · 건국대 캠퍼스(일감호)",
      "farm": null,
      "note": "고층 세대 한강·도심 조망"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "단지 내 입소형 너싱홈(요양원) 없음 — 자립형 도심 실버타운",
      "inHouseCare": true,
      "inHouseCareNote": "입소회원 전용 시니어 건강생활센터(SALC) 특별 케어(간호) · 일상 보조가 필요하면 외부 재가장기요양기관 방문요양이나 개인 간병인을 세대에서 이용 가능 · 중증 와상·전염성 질환 등 24시간 집중 요양 단계는 외부 요양시설·요양병원으로 이동",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "월 생활비 구성 (2026년 안내 기준)",
        "head": [
          "항목",
          "월 금액"
        ],
        "rows": [
          [
            "월 이용료(임대료)",
            "136.5만 ~ 220만원"
          ],
          [
            "공동관리비",
            "267만 6,000원"
          ],
          [
            "세대관리비 (예상)",
            "약 30만원"
          ],
          [
            "의무식 식대",
            "1인 35만 · 2인 70만원"
          ],
          [
            "월 총 생활비 (의무식 포함)",
            "1인 약 470만~610만 · 2인 약 510만~750만원"
          ]
        ],
        "notes": [
          "월 이용료는 층·세대 구분별 차등: 저층(6~11층) 136.5만 / 기준층 B 156만 / 기준층 A 175만 / 특A층 193만 / 프리미엄 220만원",
          "공동관리비 포함: 주 2회 하우스키핑, 피트니스·스파·커뮤니티, 응급콜·메디컬 케어, 컨시어지 등",
          "세대관리비는 수도광열비·인터넷·케이블방송 등 실사용량에 따라 변동",
          "의무식 1식 1만 7,500원 · 1인 월 20식 / 2인 월 40식",
          "층수·식수 선택에 따라 1인 약 470만~610만원, 2인 약 510만~750만원대 (의무식 식대 포함 금액)",
          "예시 (보증금 10억원·1인·기준층 A): 월 이용료 175만 + 공동관리비 267.6만 + 의무식 35만 (20식 × 17,500원) + 세대관리비 약 30만 = 월 약 507만원대 · 2인은 의무식 40식(70만원)과 추가 이용료가 더해집니다.",
          "보증금을 낮추고 월 이용료를 높이는 저보증금 계약도 선택할 수 있습니다 (조건은 상담 시 확인)."
        ]
      },
      {
        "title": "보증금 · 계약 조건",
        "head": [
          "항목",
          "내용"
        ],
        "rows": [
          [
            "입주보증금",
            "10억원 (1인·2인 동일)"
          ],
          [
            "계약기간",
            "3년 (의무 거주기간 없음)"
          ],
          [
            "청약 신청금",
            "3,000만원 (청약 취소 시 위약금 없음)"
          ],
          [
            "중도 해지",
            "납입 보증금의 3%를 계약 잔여기간에 따라 일할 계산해 공제 후 반환 (재계약 시 조건 변동 가능)"
          ],
          [
            "전세권 설정",
            "개별 세대 전세권 설정 원칙적으로 불가 (유료양로시설·세대별 구분등기 없음, 임대인 동의 필요)"
          ]
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/seoul-001.jpg",
      "note": ""
    },
    "typeNote": "노인복지법상 유료양로시설(임대형)",
    "built": {
      "when": "2009년",
      "kind": "개원"
    }
  },
  {
    "id": "seoul-002",
    "name": "서울시니어스 서울타워",
    "region": "서울",
    "district": "중구",
    "address": "서울특별시 중구 다산로 72",
    "geo": {
      "lat": 37.551309,
      "lng": 127.008287
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-002-1.jpg",
        "alt": "서울시니어스 서울타워 외관"
      }
    ],
    "summary": "1998년 문을 연 국내 첫 도심형 실버타운(144세대). 모기업 서울송도병원과 붙어 있고 약수역·버티고개역 사이에 있습니다.",
    "tags": [
      "임대형(전 세대)",
      "약수역 도보 5분",
      "서울송도병원 연결",
      "의무식 월 90식"
    ],
    "prices": [
      {
        "area": "49.60㎡",
        "deposit": 23000,
        "monthly": 156,
        "meal": 72,
        "includes": [
          "주 2회 청소",
          "난방비",
          "수도세",
          "부대시설 이용료"
        ],
        "note": "1인만 입주 가능",
        "mon1": 228
      },
      {
        "area": "76.03㎡ A·B",
        "deposit": 32000,
        "monthly": 210,
        "meal": 72,
        "includes": [],
        "note": "2인 월 생활비 242만 7,030원 (식비 별도 144만원)",
        "monthly2": 243,
        "mon1": 282,
        "mon2": 387
      },
      {
        "area": "99.20㎡",
        "deposit": 39000,
        "monthly": 255,
        "meal": 72,
        "includes": [],
        "note": "2인 월 생활비 282만 3,930원 (식비 별도 144만원)",
        "monthly2": 282,
        "mon1": 327,
        "mon2": 426
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상, 건강 진단상 독립생활 가능(부부 중 1명이 60세 이상이면 배우자는 60세 미만도 가능). 계약 전 문진으로 확인"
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
        "penalty": "최소 의무 거주 3년 · 3년 안에 개인 사유로 해지하면 총 보증금의 5% 위약금"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
      "list": [
        "24시간 의료팀 상주·방문 건강체크",
        "서울송도병원 연계 진료·응급처치·입원",
        "3차 병원 전문의 연계·예약",
        "운동처방(연 4회 운동부하검사)",
        "영양사 식단·치료식(개인 처방)",
        "프론트 컨시어지(방문자 안내·우편물)",
        "비상호출·너스콜 시스템",
        "시간제 가사도우미(유료)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "한 달 살기 체험 문의가 접수되고 있음(상담 게시판). 운영 여부·비용은 상담 시 확인"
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
    "updatedAt": "2026-12-02",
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
        "label": "서울시니어스타워 공식 홈페이지 (m.sst.co.kr, 2026-12-02 확인)",
        "url": "https://m.sst.co.kr"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 90,
      "mandatoryUnit": "식/월",
      "perMeal": 8000,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "월 90식 의무식 · 1식 8,000원 (1인 월 72만원, 2인 월 144만원) 별도 부과"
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
      "inHouse": "타워 내 24시간 의료팀 상주",
      "nurse24": true,
      "generalHospital": {
        "name": "서울송도병원 (모기업, 바로 옆)",
        "distance": "약 3분",
        "minutes": 3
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
      "inHouseCareNote": "장기요양이 필요해지면 같은 회사가 운영하는 서울시니어스 너싱홈 이용 가능",
      "nearby": [
        {
          "name": "서울시니어스 너싱홈 (같은 회사 운영 노인장기요양시설)",
          "type": "요양원",
          "distance": "위치·입소는 상담 시 안내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입주 보증금·월 생활비 (식비 별도)",
        "head": [
          "면적",
          "입주 보증금",
          "월 생활비 1인",
          "월 생활비 2인"
        ],
        "rows": [
          [
            "49.60㎡",
            "2억 3,000만원",
            "155만 9,630원",
            "1인만 가능"
          ],
          [
            "76.03㎡ A",
            "3억 2,000만원",
            "209만 9,580원",
            "242만 7,030원"
          ],
          [
            "76.03㎡ B",
            "3억 2,000만원",
            "209만 9,580원",
            "242만 7,030원"
          ],
          [
            "99.20㎡",
            "3억 9,000만원",
            "255만 2,380원",
            "282만 3,930원"
          ]
        ],
        "notes": [
          "전 세대 임대 보증금 방식",
          "월 생활비 포함: 주 2회 청소, 난방비, 수도세, 부대시설 이용료",
          "별도: 월 식비, 전기세, TV 수신료·케이블, 소모품 교체",
          "유료: 세탁 서비스 주 2회 월 10만원",
          "월 생활비는 서울시 생활물가지수·인건비에 따라 매년 바뀔 수 있음"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/seoul-002.jpg",
      "note": "서울송도병원 옆"
    },
    "built": {
      "when": "1998년",
      "kind": "개원"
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
    "type": "임대형",
    "category": [],
    "phone": "02-910-6090",
    "images": [
      {
        "src": "images/fac/seoul-003-1.jpg",
        "alt": "레스토랑"
      },
      {
        "src": "images/fac/seoul-003-2.jpg",
        "alt": "레스토랑 식사"
      },
      {
        "src": "images/fac/seoul-003-3.jpg",
        "alt": "노블레스 부속의원"
      },
      {
        "src": "images/fac/seoul-003-4.jpg",
        "alt": "피트니스 센터"
      },
      {
        "src": "images/fac/seoul-003-5.jpg",
        "alt": "햇살 라운지"
      },
      {
        "src": "images/fac/seoul-003-6.jpg",
        "alt": "그랜드홀"
      },
      {
        "src": "images/fac/seoul-003-7.jpg",
        "alt": "골프연습장"
      },
      {
        "src": "images/fac/seoul-003-8.jpg",
        "alt": "탁구장"
      },
      {
        "src": "images/fac/seoul-003-9.jpg",
        "alt": "노블레스 카페"
      },
      {
        "src": "images/fac/seoul-003-10.jpg",
        "alt": "카페 라운지"
      }
    ],
    "summary": "고려대역 앞 도심형 노인복지주택(본관 205세대 + 신관 34세대). 1층 부속의원·물리치료실, 온천사우나·수영장 같은 대형 부대시설을 관리비만으로 이용합니다. 세대별 개별등기라 전세권 설정이 가능합니다.",
    "tags": [
      "전세권 설정 가능 (개별등기)",
      "의무식 월 45식 (1식 9,500원)",
      "단지 내 부속의원",
      "고려대역 도보",
      "노블레스 요양원 (그룹)"
    ],
    "prices": [
      {
        "area": "18평 (실사용 12평)",
        "deposit": 33000,
        "monthly": 139,
        "meal": 43,
        "includes": [
          "부대시설 무료 이용",
          "부속의원·물리치료실"
        ],
        "note": "1인 합계 181만 2,500원",
        "mon1": 182
      },
      {
        "area": "22평 (실사용 15평)",
        "deposit": 42000,
        "monthly": 154,
        "meal": 43,
        "includes": [],
        "note": "1인 196만 8,500원 / 2인 285만 6,000원",
        "monthly2": 286,
        "mon1": 197,
        "mon2": 286
      },
      {
        "area": "33평 (실사용 21평)",
        "deposit": 55000,
        "monthly": 188,
        "meal": 43,
        "includes": [],
        "note": "1인 230만 4,500원 / 2인 319만 2,000원",
        "monthly2": 319,
        "mon1": 231,
        "mon2": 319
      },
      {
        "area": "45평 (실사용 30평)",
        "deposit": 70000,
        "monthly": 220,
        "meal": 43,
        "includes": [],
        "note": "1인 262만 5,500원 / 2인 351만 3,000원",
        "monthly2": 351,
        "mon1": 263,
        "mon2": 351
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": false,
      "note": "만 60세 이상, 독립생활 가능 (부부는 한 분만 60세 이상) · 24세 미만 자녀·손자녀 동반 가능 · 반려동물 불가 (수족관 가능)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "설정가능",
        "rank": "세대별 개별등기 · 전입신고·확정일자 가능"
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
        "penalty": "임대기간 종료 시 보증금 100% 반환"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "노블레스타워 공식 홈페이지 (n-tower.co.kr, 2026-12-02 확인)"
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
      "programs": [
        "운동 프로그램",
        "음악 프로그램",
        "문화·여가 프로그램",
        "여행 (백마국제여행사)"
      ],
      "list": [
        "하루 3식 레스토랑",
        "부속의원·물리치료·재활운동",
        "질병예방 운동 (스포츠검진·맞춤운동)",
        "문화·여가 프로그램·전문 상담",
        "프런트·생활편의 서비스"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "체험 숙박은 공식 홈페이지에 안내가 없어 상담 시 확인 · 입주 대기는 청약금 100만원 (대기 2~6개월)"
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 서울 성북구 종암로 90(서울 시내)"
    },
    "sources": [
      {
        "label": "노블레스타워 공식 홈페이지 (n-tower.co.kr, 2026-12-02 확인)",
        "url": "https://www.n-tower.co.kr/"
      },
      {
        "label": "서울시 복지분야 누리집, 노인주거복지시설 현황",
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
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 45,
      "mandatoryUnit": "식/월",
      "perMeal": 9500,
      "kitchenInUnit": true,
      "alternatives": [
        "저염식·식이요법식",
        "명절·계절 특별식",
        "VIP식당·연회 (호텔식)"
      ],
      "note": "전문 영양사 식단 · 하루 3식 운영 · 기본 의무식 월 45식"
    },
    "scale": {
      "households": 239,
      "floors": "본관 지하 2층~지상 14층 · 신관 지하 1층~지상 7층",
      "builtYear": null,
      "note": "18·19·21·22·33·37·39·45평형 · 실사용 전용률 약 63~76%"
    },
    "community": [
      "온천사우나",
      "온천수영장",
      "찜질방",
      "피트니스 센터",
      "골프연습장",
      "영화관",
      "그랜드홀",
      "탁구장",
      "당구장",
      "노래방",
      "서예실",
      "종교실 (기독교·천주교·불교)",
      "노블레스 카페",
      "1층 마트",
      "VIP식당·연회장"
    ],
    "medical": {
      "inHouse": "1층 노블레스 부속의원 (의사·간호사 상주, 진료·건강 상담·응급) · 물리치료실·노인 재활운동센터",
      "nurse24": null,
      "generalHospital": {
        "name": "고려대안암병원 · 경희대병원 (협력)",
        "distance": "차로 약 5~10분",
        "minutes": 10
      }
    },
    "transport": {
      "subway": {
        "name": "6호선 고려대역",
        "walkMinutes": 3
      },
      "busStop": "종암로 버스 정류장",
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": null,
      "parkNearby": "홍릉수목원, 개운산공원, 북서울꿈의숲, 정릉천",
      "farm": null,
      "note": "썬큰정원(폭포·대나무숲), 햇살공원"
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "같은 그룹의 노블레스 요양원(종암동 백마요양원) 연계",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": [
        {
          "name": "노블레스 요양원",
          "type": "요양원",
          "distance": "종암동 (같은 그룹)"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "평형별 보증금",
        "head": [
          "계약 평형",
          "실사용",
          "세대",
          "보증금"
        ],
        "rows": [
          [
            "18평 (60.01㎡)",
            "12평",
            "28",
            "3억 3,000만원"
          ],
          [
            "19평 (63.08㎡)",
            "13평",
            "7",
            "3억 5,000만원"
          ],
          [
            "19/S평",
            "14평",
            "13",
            "3억 6,000만원"
          ],
          [
            "21평 (69.90㎡)",
            "16평",
            "6",
            "4억원"
          ],
          [
            "22평 (72.99㎡)",
            "15평",
            "32",
            "4억 2,000만원"
          ],
          [
            "22/S평",
            "16평",
            "26",
            "4억 3,000만원"
          ],
          [
            "33평 (108.72㎡)",
            "21평",
            "52",
            "5억 5,000만원"
          ],
          [
            "37평 (120.40㎡)",
            "23평",
            "52",
            "5억 8,000만원"
          ],
          [
            "39평 (127.03㎡)",
            "27평",
            "13",
            "6억 3,000만원"
          ],
          [
            "45평 (146.85㎡)",
            "30평",
            "10",
            "7억원"
          ]
        ],
        "notes": [
          "보증금은 임대기간 종료 시 전액(100%) 반환",
          "세대별 개별등기 → 전입신고·확정일자·전세권 설정 가능",
          "저보증금식(보증금+월세)은 별도 문의",
          "계약 시 보증금 10%, 입주 시 잔금 · 대기 청약금 100만원 (취소 시 전액 반환)"
        ]
      },
      {
        "title": "월 관리비·식사비",
        "head": [
          "평형",
          "관리비 1인",
          "관리비 2인",
          "월 합계 1인",
          "월 합계 2인"
        ],
        "rows": [
          [
            "18평",
            "138만 5,000원",
            "-",
            "181만 2,500원",
            "-"
          ],
          [
            "19평",
            "142만 4,000원",
            "-",
            "185만 1,500원",
            "-"
          ],
          [
            "21평",
            "149만 9,000원",
            "195만 9,000원",
            "192만 6,500원",
            "281만 4,000원"
          ],
          [
            "22평",
            "154만 1,000원",
            "200만 1,000원",
            "196만 8,500원",
            "285만 6,000원"
          ],
          [
            "33평",
            "187만 7,000원",
            "233만 7,000원",
            "230만 4,500원",
            "319만 2,000원"
          ],
          [
            "37평",
            "194만 1,000원",
            "240만 1,000원",
            "236만 8,500원",
            "325만 6,000원"
          ],
          [
            "39평",
            "200만원",
            "246만원",
            "242만 7,500원",
            "331만 5,000원"
          ],
          [
            "45평",
            "219만 8,000원",
            "265만 8,000원",
            "262만 5,500원",
            "351만 3,000원"
          ]
        ],
        "notes": [
          "식사비 1인 월 45식 42만 7,500원 (1식 9,500원, 부가세 포함) · 45식이 기본 의무식",
          "부대시설(온천사우나·온천수영장·찜질방·피트니스·영화관·탁구장·노래방·골프연습장·당구장·서예실·종교실·그랜드홀) 이용료는 관리비에 포함",
          "난방비·상하수도·전기·TV시청료 별도"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2008년 4월",
      "kind": "입주 시작"
    }
  },
  {
    "id": "seoul-004",
    "name": "더 시그넘하우스 강남",
    "region": "서울",
    "district": "강남구",
    "address": "서울특별시 강남구 자곡로 204-25",
    "geo": {
      "lat": 37.472679,
      "lng": 127.10376
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-004-1.jpg",
        "alt": "더 시그넘하우스 강남 외관"
      },
      {
        "src": "images/fac/seoul-004-2.jpg",
        "alt": "옥상정원과 단지 전경"
      },
      {
        "src": "images/fac/seoul-004-3.jpg",
        "alt": "150석 레스토랑"
      },
      {
        "src": "images/fac/seoul-004-4.jpg",
        "alt": "북카페·라운지"
      },
      {
        "src": "images/fac/seoul-004-5.jpg",
        "alt": "피트니스"
      }
    ],
    "summary": "2017년 문을 연 강남 도심형 실버타운. 독립생활 웰빙동 170세대와 24시간 돌봄 너싱홈 64세대가 한 단지에 있고 대모산 숲과 붙어 있습니다.",
    "tags": [
      "임대형(4년 재계약)",
      "1순위 전세권 설정",
      "너싱홈 64세대(단지 내)",
      "24시간 간호사",
      "의무식 월 60식"
    ],
    "prices": [
      {
        "area": "B·C·D~L 11개 타입 (전용 11.79~25.57평)",
        "deposit": 0,
        "monthly": 0,
        "meal": 0,
        "includes": [
          "직원 인건비",
          "공용시설 유지비",
          "소모품비",
          "화재보험료",
          "세대 청소비"
        ],
        "note": "보증금·월 생활비 표는 상담 시 안내(공식 홈페이지 2026년 8월 기준표는 이미지로만 공개). 저 보증금 방식 선택 가능"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "단독취사 등 독립생활이 가능한 만 60세 이상(배우자는 60세 미만 가능). 상담 → 시설투어 → 청약(입주대기) → 건강심사 → 계약 → 입주"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "설정가능",
        "rank": "1순위"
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
        "penalty": "최소 거주 2년 · 2년 이후 이주 시 보증금 전액 반환"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": 2017,
      "operator": "LTS그룹 계열 운영사(법인명 확인 중)",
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
      "list": [
        "주 2회 세대 청소",
        "택배·우편·심부름·세탁 대행",
        "24시간 보안경비",
        "셔틀버스 운행",
        "게스트룸 대여",
        "하나로의료재단 연계 프리미엄 건강검진·진료비 할인"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "체험입소 안내 공지 이력 있음(2018). 현재 운영 여부는 상담 시 확인"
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
    "updatedAt": "2026-12-02",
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
        "label": "더 시그넘하우스 공식 홈페이지 (signumhaus.com, 2026-12-02 확인)",
        "url": "https://www.signumhaus.com/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "1인 월 60식 의무식 · 150석 레스토랑(카페테리아식·일부 뷔페), 조식 7:10·중식 11:50·석식 16:50"
    },
    "scale": {
      "households": 170,
      "floors": "",
      "builtYear": 2017,
      "note": "웰빙동 170세대 + 너싱홈 64세대"
    },
    "community": [
      "150석 레스토랑·연회실·선큰가든",
      "휘트니스",
      "사우나",
      "골프연습장",
      "당구·탁구",
      "아트홀",
      "음악실",
      "노래방",
      "아뜰리에",
      "옥상정원"
    ],
    "medical": {
      "inHouse": "클리닉 존(진료실·간호사실·물리치료실·재활센터) · 간호사 24시간 상주",
      "nurse24": true,
      "generalHospital": {
        "name": "삼성서울병원·강남세브란스·서울아산병원 (인근 대형병원 연계 후송)",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "수서역(3호선·분당선·SRT)",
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
      "trail": true,
      "parkNearby": "대모산, 세곡근린공원, 탄천수변공원",
      "farm": null,
      "note": "단지 옆 상수리나무 숲"
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "같은 단지 병설 너싱홈 64세대 (1·2인실, 간호·간병·재활) · 데이케어센터 운영",
      "inHouseCare": true,
      "inHouseCareNote": "건강 악화 시 단지 내 너싱홈으로 이동 가능",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "주거형 유닛 (웰빙동)",
        "head": [
          "타입",
          "전용면적",
          "계약면적",
          "세대"
        ],
        "rows": [
          [
            "B (원룸·스튜디오)",
            "11.79평",
            "22.88평",
            "25"
          ],
          [
            "C (가변형 1~2인)",
            "15.86평",
            "30.73평",
            "75"
          ],
          [
            "D (방1+거실)",
            "17.07평",
            "33.07평",
            "5"
          ],
          [
            "E (방1+거실)",
            "18.38평",
            "35.61평",
            "15"
          ],
          [
            "F (방1+거실)",
            "18.63평",
            "36.10평",
            "5"
          ],
          [
            "G (방2+거실)",
            "21.88평",
            "42.38평",
            "10"
          ],
          [
            "H (아파트형)",
            "24.88평",
            "48.20평",
            "10"
          ],
          [
            "I (아파트형)",
            "24.84평",
            "48.13평",
            "5"
          ],
          [
            "J (아파트형)",
            "24.85평",
            "48.14평",
            "10"
          ],
          [
            "K (아파트형)",
            "25.26평",
            "48.93평",
            "5"
          ],
          [
            "L (아파트형)",
            "25.57평",
            "49.54평",
            "4"
          ]
        ],
        "notes": [
          "입주 방식: 4년 단위 재계약 (전세 보증금 + 월 생활비), 전 세대 임대",
          "보증금은 최소 거주 2년 후 이주 시 전액 반환 · 세대별 1순위 전세권 설정",
          "월 생활비 = 일반관리비 + 식비 (1인 월 60식 의무식)",
          "별도: 세대 난방비, 상하수도비, 전기세, 전화료, TV 수신료, 룸서비스",
          "저 보증금 방식: 당사 전환율(한국은행 기준금리 + 연 1.0%p) 적용"
        ]
      },
      {
        "title": "너싱홈 (병설 요양센터) 입소 비용",
        "head": [
          "구분",
          "금액",
          "포함 내역"
        ],
        "rows": [
          [
            "보증금",
            "5,000만원 (퇴소 시 전액 반환)",
            "-"
          ],
          [
            "월 입소비 (1인실)",
            "740만원",
            "병실·시설 이용, 간호처치, 프로그램, 물리치료, 생필품, 의료소모품, 종합검진, 이미용, 목욕, 차량, 요양서비스"
          ]
        ],
        "notes": [
          "실비 별도: 경관식이, 기저귀, 진료·치료·전문재활치료비, 케어등급에 따른 추가비용",
          "개인간병 이용 시 비용 별도"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/seoul-004.jpg",
      "note": "단지 앞 기준"
    },
    "built": {
      "when": "2017년",
      "kind": "준공"
    }
  },
  {
    "id": "seoul-005",
    "name": "VL르웨스트",
    "region": "서울",
    "district": "강서구",
    "address": "서울특별시 강서구 마곡중앙3로 16",
    "geo": {
      "lat": 37.562971,
      "lng": 126.824553
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/vl-lewest-01.jpg",
        "alt": "VL르웨스트 중정 정원 (야경)"
      },
      {
        "src": "images/vl-lewest-02.jpg",
        "alt": "VL르웨스트 로비 커뮤니티 라운지 '살롱 드 VL'"
      },
      {
        "src": "images/vl-lewest-1.jpg",
        "alt": "VL르웨스트 로비 라운지 (위에서 본 모습)"
      },
      {
        "src": "images/vl-lewest-03.jpg",
        "alt": "VL르웨스트 지하 1층 VL 레스토랑"
      },
      {
        "src": "images/vl-lewest-04.jpg",
        "alt": "VL르웨스트 피트니스센터 (테크노짐 장비)"
      },
      {
        "src": "images/vl-lewest-05.jpg",
        "alt": "VL르웨스트 스파 대욕장"
      },
      {
        "src": "images/vl-lewest-06.jpg",
        "alt": "VL르웨스트 스크린 골프 연습장"
      },
      {
        "src": "images/vl-lewest-07.jpg",
        "alt": "VL르웨스트 운동·재활 케어센터"
      },
      {
        "src": "images/vl-lewest-08.jpg",
        "alt": "VL르웨스트 GX룸 (요가·그룹운동실)"
      },
      {
        "src": "images/vl-lewest-09.jpg",
        "alt": "VL르웨스트 라이브러리 라운지"
      },
      {
        "src": "images/vl-lewest-10.jpg",
        "alt": "VL르웨스트 영화관"
      },
      {
        "src": "images/vl-lewest-11.jpg",
        "alt": "VL르웨스트 다목적실 (강의·행사)"
      },
      {
        "src": "images/vl-lewest-12.jpg",
        "alt": "VL르웨스트 노래방"
      },
      {
        "src": "images/vl-lewest-13.jpg",
        "alt": "VL르웨스트 키친 라운지"
      },
      {
        "src": "images/vl-lewest-14.jpg",
        "alt": "VL르웨스트 커뮤니티 라운지"
      },
      {
        "src": "images/vl-lewest-15.jpg",
        "alt": "VL르웨스트 휴게 라운지 (정원 연결)"
      },
      {
        "src": "images/vl-lewest-16.jpg",
        "alt": "VL르웨스트 좌식 휴게 라운지"
      },
      {
        "src": "images/vl-lewest-17.jpg",
        "alt": "VL르웨스트 휴식실 (안마 베드)"
      },
      {
        "src": "images/vl-lewest-18.jpg",
        "alt": "VL르웨스트 피트니스센터 유산소존"
      },
      {
        "src": "images/vl-lewest-19.jpg",
        "alt": "VL르웨스트 라운지 (투시도)"
      },
      {
        "src": "images/vl-lewest-20.jpg",
        "alt": "VL르웨스트 지하 연결 통로 (투시도)"
      }
    ],
    "summary": "롯데건설이 짓고 롯데호텔앤리조트가 운영을 지원하는 810세대 어반 시니어 레지던스. 마곡역·마곡나루역과 지하로 바로 연결되고 서울식물원이 앞마당입니다.",
    "tags": [
      "임대형(전환형 보증금)",
      "의무식 월 30식 (1식 15,000원)",
      "샐러드바·1인 한상차림",
      "보바스의원 입점 (롯데의료재단)",
      "트리플 역세권 (5·9호선·공항철도) 지하 연결",
      "롯데호텔앤리조트 운영 지원",
      "체험숙박 운영",
      "방문·입주요양 가능",
      "퇴식·샌드위치 픽업 서비스",
      "요양서비스 케어닥·돌봄인 입점",
      "전세권 1순위 설정"
    ],
    "prices": [
      {
        "area": "51타입 · 룸1+드레스룸1 (전용 15.67평 / 실사용 18.77평)",
        "deposit": 75800,
        "monthly": 215,
        "meal": 0,
        "includes": [
          "식대 30식 (1인)",
          "의료케어",
          "부대시설 이용료",
          "하우스키핑"
        ],
        "note": "보증금 7억 5,800만~7억 8,300만원 · 1인 215만원 / 2인 290만원 · 월 이용료는 기본 의무식(1인 30식) 포함 · 446실 · 견적 예시: C동 7층 7억 7,600만원(2026-11-29)",
        "monthly2": 290,
        "mon1": 215,
        "mon2": 290
      },
      {
        "area": "79타입 · 룸2 (전용 23.95평 / 실사용 28.61평)",
        "deposit": 117200,
        "monthly": 315,
        "meal": 0,
        "includes": [
          "식대 30식 (1인)",
          "의료케어",
          "부대시설 이용료",
          "하우스키핑"
        ],
        "note": "보증금 11억 7,200만~11억 9,900만원 · 1인 315만원 / 2인 390만원 · 월 이용료는 기본 의무식(1인 30식) 포함",
        "monthly2": 390,
        "mon1": 315,
        "mon2": 390
      },
      {
        "area": "81타입",
        "deposit": 121000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금 12억 1,000만~12억 2,200만원 · 월 이용료 상담 문의"
      },
      {
        "area": "97타입 · 룸2+알파룸1 (실사용 33.38~35.26평)",
        "deposit": 145100,
        "monthly": 350,
        "meal": 0,
        "includes": [
          "식대 30식 (1인)",
          "의료케어",
          "부대시설 이용료",
          "하우스키핑"
        ],
        "note": "보증금 14억 5,100만~14억 9,500만원 · 1인 350만원 / 2인 425만원 · 월 이용료는 기본 의무식(1인 30식) 포함",
        "monthly2": 425,
        "mon1": 350,
        "mon2": 425
      },
      {
        "area": "103타입 · 룸2+알파룸1+드레스룸1 (실사용 36.70평)",
        "deposit": 155500,
        "monthly": 360,
        "meal": 0,
        "includes": [
          "식대 30식 (1인)",
          "의료케어",
          "부대시설 이용료",
          "하우스키핑"
        ],
        "note": "보증금 15억 5,500만~15억 7,200만원 · 1인 360만원 / 2인 435만원 · 월 이용료는 기본 의무식(1인 30식) 포함",
        "monthly2": 435,
        "mon1": 360,
        "mon2": 435
      },
      {
        "area": "149타입 · 룸2+알파룸1+드레스룸1 (실사용 56.25평)",
        "deposit": 225300,
        "monthly": 425,
        "meal": 0,
        "includes": [
          "식대 30식 (1인)",
          "의료케어",
          "부대시설 이용료",
          "하우스키핑"
        ],
        "note": "보증금 22억 5,300만~22억 8,700만원 · 1인 425만원 / 2인 500만원 · 월 이용료는 기본 의무식(1인 30식) 포함",
        "monthly2": 500,
        "mon1": 425,
        "mon2": 500
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": true,
      "note": "반려견 허용 정책 보도. 연령 기준은 노인복지주택 일반 기준(60세 이상), 시설 확인 중",
      "healthNote": "자립 생활 기준 · 건강이 나빠져도 방문요양 이용 가능 (건물 내 케어닥·돌봄인)"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "가능 (1순위)",
        "rank": "전세권 설정등기 1순위 설정 (시행사 (주)마곡마이스PFV · 롯데건설 29.9% 최대 주주)"
      },
      "seniorLiens": {
        "status": "확인중",
        "note": ""
      },
      "trust": {
        "status": "있음",
        "agency": "㈜코람코자산신탁 (보증금 납부 계좌 예금주)"
      },
      "refundTerms": {
        "days": null,
        "deductions": "",
        "deathOrHospital": "",
        "penalty": "최소 의무 거주기간 2년, 이전 퇴소 시 위약금 발생 가능(언론 보도)"
      },
      "checkedAt": "2026-12-03",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "(주)마곡마이스PFV — 롯데건설 지분 29.9% 보유 최대 주주",
      "builder": "롯데건설",
      "builtYear": null,
      "operator": "롯데호텔앤리조트 (운영 지원)",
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
      "list": [
        "컨시어지(생활정보·물품보관·각종 예약)",
        "하우스키핑(침실·거실·주방 청소, 쓰레기 수거)",
        "장기부재 시 안전관리",
        "24시간 응급대응·의료기관 이송 지원",
        "게스트룸·공유창고·방문주차",
        "24시간 보안관리"
      ],
      "shuttle": null
    },
    "trial": {
      "available": true,
      "options": [
        "프리미엄 객실 체험숙박"
      ],
      "price": "상담 시 안내",
      "note": "2026년 6월부터 프리미엄 객실 체험숙박 진행 중(공식 공지)"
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
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [
        {
          "label": "서울식물원·보타닉공원",
          "dist": "바로 인근"
        },
        {
          "label": "마곡역 (5호선)·마곡나루역 (9호선·공항철도)",
          "dist": "지하 연결"
        },
        {
          "label": "코엑스 마곡·르웨스트 시티 (마곡 MICE 복합단지)",
          "dist": "지하 보행통로 연결"
        },
        {
          "label": "김포공항",
          "dist": "가까움"
        }
      ],
      "note": "마곡 MICE 복합단지와 지하 보행통로로 연결 — 쇼핑몰·대형마트·영화관·문화·전시 시설·금융기관을 날씨와 상관없이 걸어서 이용"
    },
    "sources": [
      {
        "label": "VL르웨스트 타입별 가격표·평면 안내 (2026-12 시설 자료)",
        "url": ""
      },
      {
        "label": "VL르웨스트 견적서 (2026-11-29 발행, 시설 제공 자료)",
        "url": ""
      },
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
        "label": "이코노미스트 노인복지주택 관련 기사(2023-05), VL르웨스트·VL라우어 임대형, 최소 의무거주 2년 언급",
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
      },
      {
        "label": "VL르웨스트 공식 홈페이지 (vllewest.com, 2026-12-01 확인)",
        "url": "https://vllewest.com/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 30,
      "mandatoryUnit": "식/월",
      "perMeal": 15000,
      "kitchenInUnit": true,
      "alternatives": [
        "샐러드바 운영",
        "1인 한상차림",
        "식사 후 커피&티 제공",
        "퇴식 서비스",
        "샌드위치 픽업 서비스 가능"
      ],
      "note": "지하 1층 VL 레스토랑 · 의무식 월 30식 (1식 15,000원) — 월 이용료에 포함 · 샐러드바 운영 · 1인 한상차림 제공 · 식사 후 커피&티 제공 · 퇴식 서비스 · 샌드위치 픽업 서비스 가능",
      "perMealNote": "한상차림·샐러드바·식사 후 커피&티 제공",
      "menu": {
        "img": "images/menu-vl-20261116.jpg",
        "w": 2800,
        "h": 2193,
        "label": "주간 식단표",
        "period": "2026. 11. 16 (월) ~ 11. 22 (일)"
      }
    },
    "scale": {
      "households": 810,
      "floors": "지하 6층~지상 15층 (4개동)",
      "builtYear": 2025,
      "note": "2025년 10월 입소 개시"
    },
    "community": [
      "VL 레스토랑(B1)",
      "취향서원·북라운지",
      "시네마",
      "노래연습실",
      "VL 다목적홀",
      "아뜰리에·IT스튜디오",
      "VL 웰니스클럽(피트니스·GX·사우나·골프연습장·퍼팅라운지·스트레칭·필라테스·스파, B2)",
      "살롱 드 VL",
      "그린하우스·오픈가든(2F)",
      "당구장",
      "피톤치드룸·프라이빗 라운지",
      "게스트룸·키친라운지·오픈테라스"
    ],
    "medical": {
      "inHouse": "보바스의원 (롯데의료재단) 입점 · 1층 건강관리센터(건강·영양·운동 상담, 검진·외래 예약 관리) · 지하 2층 멀티케어센터(신체기능평가·두뇌훈련)",
      "nurse24": true,
      "generalHospital": {
        "name": "이대서울병원 (협약, 보도)",
        "distance": "",
        "minutes": null
      },
      "clinic": "보바스의원 (롯데의료재단)"
    },
    "transport": {
      "subway": {
        "name": "트리플 역세권 — 5호선 마곡역 · 9호선·공항철도 마곡나루역 (지하 연결 통로)",
        "walkMinutes": 1
      },
      "busStop": "마곡역·마곡나루역 일대 버스정류장 · 김포공항 가까워 국내외 이동 편리",
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "서울식물원 (약 50만㎡)·보타닉공원 — 단지 바로 인근",
      "farm": null,
      "note": "2층 그린하우스·오픈가든 · 도심 속 산책"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "요양서비스 케어닥 · 돌봄인 입점 — 건물 내에서 방문요양·입주요양 이용 가능 (김대한의 실버타운연구소 대표 확인, 2026-12)",
      "nearby": []
    },
    "imagesNote": "사진 21장: 시설 제공 사진 (2026-12-03 업로드, 투시도 2장 포함)",
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "타입별 보증금 · 월 이용료 (의무식 1인 30식 포함)",
        "groupFirst": true,
        "head": [
          "타입",
          "보증금",
          "월 이용료 (1인 · 2인)"
        ],
        "rows": [
          [
            "51타입 18.77평 (룸1·드레스룸1)",
            "7억 5,800만 ~ 7억 8,300만원",
            "215만 · 290만원"
          ],
          [
            "79타입 28.61평 (룸2)",
            "11억 7,200만 ~ 11억 9,900만원",
            "315만 · 390만원"
          ],
          [
            "97타입 33.38~35.26평 (룸2·알파룸1)",
            "14억 5,100만 ~ 14억 9,500만원",
            "350만 · 425만원"
          ],
          [
            "103타입 36.70평 (룸2·알파룸1·드레스룸1)",
            "15억 5,500만 ~ 15억 7,200만원",
            "360만 · 435만원"
          ],
          [
            "149타입 56.25평 (룸2·알파룸1·드레스룸1)",
            "22억 5,300만 ~ 22억 8,700만원",
            "425만 · 500만원"
          ]
        ]
      },
      {
        "title": "대표 타입 면적 · 기본 제공 품목",
        "groupFirst": true,
        "head": [
          "항목",
          "51타입 (446실)",
          "79A타입 (84실)"
        ],
        "rows": [
          [
            "전용 / 공급 면적",
            "51.80㎡(15.67평) / 78.27㎡(23.68평)",
            "79.17㎡(23.95평) / 119.62㎡(36.19평)"
          ],
          [
            "계약 면적",
            "126.17㎡(38.17평)",
            "192.68㎡(58.29평)"
          ],
          [
            "발코니 포함 실사용",
            "18.77평",
            "28.61평 (전용률 79%)"
          ],
          [
            "구조",
            "2Bay 순환형 · 분리형 1룸 · 1~2인 맞춤",
            "3Bay · 침실 2 · 욕실 2 · 아일랜드 식탁"
          ],
          [
            "기본 가전",
            "렌지후드·인덕션 2구·빌트인 냉장/냉동고·드럼세탁기·전기오븐·붙박이장",
            "렌지후드·인덕션 3구·빌트인 냉장/냉동고·드럼세탁기·전기오븐·금고"
          ]
        ]
      },
      {
        "title": "실제 견적 예시 — 51타입 C동 7층 (2026-11-29 견적서)",
        "head": [
          "항목",
          "금액 (1인 기준)"
        ],
        "rows": [
          [
            "전용 / 계약 면적",
            "51.80㎡(15.67평) / 126.17㎡(38.17평)"
          ],
          [
            "보증금 총액",
            "7억 7,600만원"
          ],
          [
            "월 이용료",
            "170만원"
          ],
          [
            "기본 식비",
            "45만원"
          ],
          [
            "월 합계 (1인)",
            "215만원"
          ]
        ]
      },
      {
        "title": "보증금 납부 조건 (견적서 기준)",
        "head": [
          "구분",
          "시기",
          "금액 · 비율"
        ],
        "rows": [
          [
            "계약금 1차",
            "계약일",
            "1,000만원 (정액)"
          ],
          [
            "계약금 2차",
            "약 1개월 후",
            "누계 10% (예시 6,760만원)"
          ],
          [
            "잔금",
            "약 3개월 후 (입주 시)",
            "90% (예시 6억 9,840만원)"
          ]
        ]
      }
    ],
    "map": {
      "img": "images/map/seoul-005.jpg",
      "note": ""
    },
    "videos": [
      {
        "url": "https://youtube.com/shorts/Vz25jbHCsdo",
        "title": "VL르웨스트 평형대와 보증금 총정리",
        "img": "images/shorts-vl-lewest.jpg"
      },
      {
        "url": "https://youtube.com/shorts/MyfG4CNzn6w",
        "title": "VL르웨스트 계약금과 잔금 준비 방법",
        "img": "images/short-MyfG4CNzn6w.jpg"
      },
      {
        "url": "https://youtube.com/shorts/eqBZkxAp3Q0",
        "title": "VL르웨스트 부부 입주 비용은?",
        "img": "images/short-eqBZkxAp3Q0.jpg"
      }
    ],
    "contractDocs": "계약 시 구비서류: 인감증명서·주민등록등본·신분증·입금증 (대리인 계약 시 위임장·대리인 신분증·대리인 도장·계약자 인감증명서 추가). 납부는 신탁사 지정계좌로만 가능, 현금 납부 불가.",
    "built": {
      "when": "2025년 10월",
      "kind": "준공"
    }
  },
  {
    "id": "seoul-006",
    "name": "KB골든라이프케어 종로평창카운티",
    "region": "서울",
    "district": "종로구",
    "address": "서울특별시 종로구 평창문화로 87 (평창동)",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-006-1.jpg?v=20261203c",
        "alt": "KB골든라이프케어 종로평창카운티 외관 (북한산 자락)"
      },
      {
        "src": "images/fac/seoul-006-2.jpg?v=20261203c",
        "alt": "옥상정원 (잔디·퍼걸러)"
      },
      {
        "src": "images/fac/seoul-006-3.jpg?v=20261203c",
        "alt": "대형 타입 복도와 거실"
      },
      {
        "src": "images/fac/seoul-006-4.jpg?v=20261203c",
        "alt": "침실 (발코니 연결)"
      },
      {
        "src": "images/fac/seoul-006-5.jpg?v=20261203c",
        "alt": "라운지 (서가)"
      },
      {
        "src": "images/fac/seoul-006-6.jpg?v=20261203c",
        "alt": "사우나 대욕장"
      },
      {
        "src": "images/fac/seoul-006-7.jpg?v=20261203c",
        "alt": "영화관 (리클라이너 좌석)"
      },
      {
        "src": "images/fac/seoul-006-8.jpg?v=20261203c",
        "alt": "로비·안내데스크"
      },
      {
        "src": "images/fac/seoul-006-9.jpg?v=20261203c",
        "alt": "원룸형 거실 (슬라이딩 도어 너머 침실)"
      },
      {
        "src": "images/fac/seoul-006-10.jpg?v=20261203c",
        "alt": "거실 (발코니 창)"
      },
      {
        "src": "images/fac/seoul-006-11.jpg?v=20261203c",
        "alt": "주방과 아일랜드 식탁"
      },
      {
        "src": "images/fac/seoul-006-12.jpg?v=20261203c",
        "alt": "침실"
      },
      {
        "src": "images/fac/seoul-006-13.jpg?v=20261203c",
        "alt": "침실 (원목 벽 마감)"
      },
      {
        "src": "images/fac/seoul-006-14.jpg?v=20261203c",
        "alt": "침실과 붙박이장"
      },
      {
        "src": "images/fac/seoul-006-15.jpg?v=20261203c",
        "alt": "거실과 주방 (세탁기 빌트인)"
      },
      {
        "src": "images/fac/seoul-006-16.jpg?v=20261203c",
        "alt": "주방·식탁과 현관"
      },
      {
        "src": "images/fac/seoul-006-17.jpg?v=20261203c",
        "alt": "거실·주방"
      },
      {
        "src": "images/fac/seoul-006-18.jpg?v=20261203c",
        "alt": "발코니 (숲 조망)"
      },
      {
        "src": "images/fac/seoul-006-19.jpg?v=20261203c",
        "alt": "발코니 (가로수 조망)"
      },
      {
        "src": "images/fac/seoul-006-20.jpg?v=20261203c",
        "alt": "욕실 (욕조)"
      },
      {
        "src": "images/fac/seoul-006-21.jpg?v=20261203c",
        "alt": "대형 욕실"
      },
      {
        "src": "images/fac/seoul-006-22.jpg?v=20261203c",
        "alt": "라운지 (피아노)"
      },
      {
        "src": "images/fac/seoul-006-23.jpg?v=20261203c",
        "alt": "라운지"
      },
      {
        "src": "images/fac/seoul-006-24.jpg?v=20261203c",
        "alt": "영화관"
      },
      {
        "src": "images/fac/seoul-006-25.jpg?v=20261203c",
        "alt": "영화관 상영 모습"
      }
    ],
    "summary": "KB라이프생명 자회사 KB골든라이프케어가 운영하는 평창동 도심형 노인복지주택(164세대, 2023년 말 리모델링 개관). 보증금 3,000만원부터, 1인 월 350만원대(의무식 60식 포함)·보증금을 높이면 190만원대부터. 의무거주·연령 상한 없음, 1층 방문요양센터 연계.",
    "tags": [
      "보증금 3,000만원부터",
      "입주 프로모션 진행 중",
      "의무거주 없음",
      "연령 상한 없음",
      "즉시 입주·입주체험",
      "KB골든라이프케어 직영",
      "1층 방문요양센터",
      "의무식 월 60식 (1식 10,000원)",
      "북한산 자락·옥상정원"
    ],
    "prices": [
      {
        "area": "보증금 3,000만원형 (1인)",
        "deposit": 3000,
        "monthly": 350,
        "meal": 0,
        "includes": [
          "월세",
          "공동관리비 (커뮤니티·기본 서비스)",
          "의무식 60식"
        ],
        "note": "월 생활비 1인 350만원대 (월세 + 공동관리비 + 의무식 60식 포함) · 부가세·세대별 실비(공과금·유료 선택 서비스) 별도",
        "mon1": 350
      },
      {
        "area": "보증금 상향형 (2억 3,000만원·3억 3,000만원 선택)",
        "deposit": 23000,
        "monthly": 190,
        "meal": 0,
        "includes": [
          "월세",
          "공동관리비 (커뮤니티·기본 서비스)",
          "의무식 60식"
        ],
        "note": "보증금을 높이면 월세가 낮아짐 — 보증금 구간·평형에 따라 월 190만원대부터 · 부가세·세대별 실비 별도",
        "mon1": 190
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": true,
      "note": "단독 취사 등 독립생활 가능한 만 60세 이상 (부부는 1인이 60세 이상이면 가능) · 입주 연령 상한 없음 · 의무거주 기간 부담 낮춘 유연 계약 (즉시 입주·살아보기 체험) · 반려동물 동반은 상담 시 확인"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "불가(제한적)",
        "rank": "자산운용사 펀드 소유·기업 임대 운영 구조라 세대별 전세권 설정은 일반적으로 제한 — 고액 보증금 선택 시 전입신고·확정일자, 보증금 반환 보증(신탁·보증보험) 적용 여부를 상담 때 꼭 확인"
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
      "checkedAt": "2026-12-03",
      "sources": [
        "공식 홈페이지·사용자 정리 자료 (2026-12)"
      ]
    },
    "entities": {
      "developer": "이지스자산운용 (펀드 소유) · 시행 (주)KB골든라이프케어 종로평창카운티",
      "builder": "신성건설 (2006 준공) → 2023 전면 리모델링",
      "builtYear": 2006,
      "operator": "KB골든라이프케어 (KB라이프생명 자회사)",
      "operatingSince": 2023,
      "otherSites": "KB골든라이프케어 운영 요양시설 (전문 케어 필요 시 이용 가능)",
      "registered": {
        "status": "있음",
        "authority": "노인복지주택 (서울 종로구)"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [
        "2006 신성건설 준공 (신성 아너스밸리)",
        "이지스자산운용 매입 후 전면 리모델링",
        "2023년 말 KB골든라이프케어 종로평창카운티 개관"
      ],
      "checkedAt": "2026-12-03"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [
        "활력·즐거움을 주는 문화여가 프로그램",
        "지역사회 연계 사회활동",
        "평창동 문화예술 인프라 (도보권)"
      ],
      "list": [
        "세대 내 동작감지·건강모니터링 센서·응급호출 장치",
        "24시간 컨시어지 (전담 사회복지사)",
        "24시간 응급 대응",
        "병원 동행 서비스",
        "요양등급 신청 안내·돌봄 상담",
        "방문요양 연계 (1층 방문요양센터)",
        "가정의학과 전문의 주 1회 건강 상담",
        "전문간호사 방문 복약·간호 처치",
        "디지털 헬스케어 건강 모니터링",
        "전문운동지도사 운동 코칭",
        "건강검진 서비스",
        "주 1회 하우스키핑",
        "이불 세탁",
        "입주민 셔틀버스"
      ],
      "shuttle": true,
      "note": "서비스 내용은 운영 상황에 따라 달라질 수 있으며, 운영에 따라 유료로 제공될 수 있습니다 (공식 홈페이지)."
    },
    "trial": {
      "available": true,
      "options": [
        "입주체험 가능 (공빠TV 부부가 몇 달 거주하며 소개)"
      ],
      "price": "상담 시 안내",
      "note": "공빠TV 영상(2024): 보증금 3천만원부터, 입주체험·반려동물 가능으로 소개"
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
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [
        {
          "label": "평창동 미술관·갤러리",
          "dist": "도보권"
        },
        {
          "label": "인근 병의원",
          "dist": "(도보 5분)"
        }
      ],
      "note": "조용한 고급 주거지 — 대형마트·쇼핑몰은 버스·셔틀·차량으로 도심 이동"
    },
    "sources": [
      {
        "label": "KB골든라이프케어 종로평창카운티 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "KB골든라이프케어 종로평창카운티 공식 홈페이지·리플릿 (pyeongchang-county.com, 2026-12-02 수집)",
        "url": "https://pyeongchang-county.com/assets/pdf/KB골든라이프케어_종로평창카운티_리플릿_260907.pdf"
      },
      {
        "label": "KB골든라이프케어 종로평창카운티 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "공빠TV 「보증금 3천만원?! 입주체험, 반려동물까지 가능한 서울 평창동 실버타운」 (2024 영상)",
        "url": "https://www.youtube.com/watch?v=hOhC_n9YCgY"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": 10000,
      "kitchenInUnit": true,
      "alternatives": [
        "당뇨식·고혈압식·암환자식 등 맞춤 치료식",
        "세대 내 취사 (인덕션·후드)",
        "평창문화로 인근 식당·카페·동네 마트 (대형 상권은 아님)"
      ],
      "note": "KB골든라이프케어 직영 KB 레스토랑 — 냉동·반제품 지양, 2,000여 가지 메뉴 · 의무식 1인 월 60식 (1식 10,000원, 월 60만원 — 월 생활비에 포함, 호실·시점별 변동 가능)"
    },
    "scale": {
      "households": 164,
      "floors": "지하 2층 · 지상 5층",
      "builtYear": 2006,
      "note": "164세대 · 8개 타입 (전용 34.3~66.4㎡) · 2006년 신성건설 준공 '신성 아너스밸리'를 이지스자산운용이 매입해 전면 리모델링, 2023년 말 개관"
    },
    "community": [
      "고급 스파 (사우나)",
      "피트니스센터",
      "GX룸",
      "마사지실 (힐링룸)",
      "건강관리실 (헬스케어실)",
      "문화·여가 프로그램실",
      "영화관",
      "KB 레스토랑 (직영)",
      "옥상정원 (북악산·북한산 조망)"
    ],
    "medical": {
      "inHouse": "직영 병원 입점 없음 · 전문간호사 상주(방문 복약 관리·간호 처치) · 가정의학과 전문의 주 1회 건강 상담 · 1층 상가 코숨한의원 (운영 현황은 방문 전 확인)",
      "nurse24": null,
      "generalHospital": {
        "name": "서울대학교병원 · 강북삼성병원 (반경 약 5km) · 평창동 인근 내과·치과 (도보 5분)",
        "distance": "약 5km",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "도보권 역 없음 — 버스로 3호선 경복궁역·광화문 연결",
        "walkMinutes": null
      },
      "busStop": "건물 바로 앞 정류장: 경복궁역·광화문 방면 시내버스, 평창동 마을버스",
      "shuttle": {
        "available": true,
        "route": "입주민 셔틀 (지하철역 연결)",
        "freq": "노선·시간표는 상담 시 확인"
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "북한산국립공원 자락 숲세권 · 평창동 미술관·박물관·갤러리",
      "farm": null,
      "note": "옥상정원에서 산 조망 · 산책 가능"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "건물 내 입소형 너싱홈(요양원) 없음",
      "inHouseCare": true,
      "inHouseCareNote": "건물 1층 KB종로평창카운티 방문요양센터 — 장기요양등급·일상 돌봄이 필요하면 객실에서 방문요양 이용. 평창마루 생활지원센터: 병원 동행, 요양등급 신청 안내. 중증 단계는 KB골든라이프케어 직영 요양시설(빌리지)·주야간보호(케어센터)로 연계되는 연속 돌봄 구조",
      "nearby": [
        {
          "name": "KB골든라이프케어 빌리지 (요양원)·케어센터 (주야간보호)",
          "type": "직영 연계 시설",
          "distance": "상담 시 안내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "보증금·월 생활비 (보증금 선택형)",
        "head": [
          "보증금 선택",
          "월 생활비 (1인)",
          "구성"
        ],
        "rows": [
          [
            "3,000만원",
            "350만원대",
            "월세 + 공동관리비 + 의무식 60식"
          ],
          [
            "2억 3,000만원",
            "보증금·평형별 상이 (상담 안내)",
            "보증금을 높일수록 월세 감소"
          ],
          [
            "3억 3,000만원",
            "190만원대부터 (보증금 구간·평형별)",
            "보증금을 높일수록 월세 감소"
          ]
        ],
        "notes": [
          "부가가치세와 세대별 실비(일부 공과금·유료 선택 서비스)는 별도입니다.",
          "의무식: 1인 월 60식, 1식 10,000원 (월 60만원) — 호실·운영 시점에 따라 변동 가능.",
          "주거 타입 8개 (전용 34.3~66.4㎡) — 공식 비용표는 이미지로만 공개되어 정확한 타입별 금액은 상담으로 확인하세요.",
          "입주 상담 안내문(2026-12): 월 이용료 1인 230만원부터 (식비 포함) — 보증금 선택·호실에 따라 달라지니 상담 시 확인하세요."
        ]
      }
    ],
    "built": {
      "when": "2023년 12월",
      "kind": "개원"
    },
    "videos": [
      {
        "url": "https://www.youtube.com/watch?v=MXv28OJRXlA",
        "title": "KB골든라이프케어 종로평창카운티 브랜드 필름 (공식)",
        "img": "images/short-MXv28OJRXlA.jpg"
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "promo": {
      "label": "입주 프로모션",
      "period": "공식 안내문 기준 · 2026-12-03 확인",
      "lead": "즉시 입주 가능 · 마감 임박 혜택",
      "groups": [
        {
          "title": "잔여세대 특별 혜택",
          "items": [
            [
              "월 이용료 할인",
              "일부 세대 적용"
            ],
            [
              "보증금 면제",
              "1+1 계약 (부부·가족 동반 입주) 시"
            ],
            [
              "한샘 가구 제공",
              "5세대 한정 — 남은 수량은 상담 시 확인"
            ],
            [
              "살아보기 프로그램",
              "유료 운영 — 입주 전에 직접 살아보기"
            ]
          ]
        },
        {
          "title": "스페셜 프로모션",
          "items": [
            [
              "언제든 퇴소 가능",
              "의무계약 기간 없음 · 희망 퇴거일 3개월 전 신청"
            ],
            [
              "한 달 식비 부담 없이",
              "입주일부터 1개월간 의무식 60식 제공"
            ],
            [
              "입주 축하 비치품",
              "세탁기·현관 의자 비치"
            ]
          ]
        }
      ],
      "facts": [
        "입주 보증금 3,000만원부터 선택",
        "월 이용료 1인 230만원부터 (식비 포함, 안내문 기준 — 보증금·호실별 상이)",
        "MBC 〈구해줘! 홈즈〉 288편에 소개된 평창동 실버타운"
      ],
      "note": "프로모션은 잔여세대·시점에 따라 조기 종료되거나 바뀔 수 있습니다. 우리 집에 적용되는지 상담 때 바로 확인해 드립니다.",
      "adminImgs": [
        {
          "src": "images/promo/seoul-006-1.jpg",
          "w": 767,
          "h": 1205,
          "cap": "잔여세대 특별 혜택 (4가지)"
        },
        {
          "src": "images/promo/seoul-006-2.jpg",
          "w": 767,
          "h": 1205,
          "cap": "잔여세대 특별 혜택 (3가지)"
        },
        {
          "src": "images/promo/seoul-006-3.jpg",
          "w": 450,
          "h": 706,
          "cap": "잔여세대 특별 혜택 (동반 입주 보증금 면제)"
        },
        {
          "src": "images/promo/seoul-006-4.jpg",
          "w": 450,
          "h": 706,
          "cap": "종로 평창 카운티 스페셜 프로모션"
        },
        {
          "src": "images/promo/seoul-006-5.jpg",
          "w": 450,
          "h": 706,
          "cap": "평창 카운티 스페셜 프로모션"
        },
        {
          "src": "images/promo/seoul-006-6.jpg",
          "w": 767,
          "h": 1205,
          "cap": "입주 상담 안내 (월 이용료 230만원부터)"
        },
        {
          "src": "images/promo/seoul-006-7.jpg",
          "w": 767,
          "h": 1205,
          "cap": "입주 상담 안내 (대표번호)"
        },
        {
          "src": "images/promo/seoul-006-8.jpg",
          "w": 767,
          "h": 1205,
          "cap": "4·5월 한정 일주일 살아보기 50% (지난 행사)"
        },
        {
          "src": "images/promo/seoul-006-9.jpg",
          "w": 450,
          "h": 706,
          "cap": "MBC 구해줘! 홈즈 288편 소개"
        },
        {
          "src": "images/promo/seoul-006-10.jpg",
          "w": 1245,
          "h": 1800,
          "cap": "제5회 송년 미니 콘서트 (2025-12-18, 지난 행사)"
        }
      ]
    }
  },
  {
    "id": "gyeonggi-001",
    "name": "삼성노블카운티",
    "region": "경기",
    "district": "용인시 기흥구",
    "address": "경기도 용인시 기흥구 덕영대로 1751",
    "geo": {
      "lat": 37.249144,
      "lng": 127.083393
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [
      {
        "src": "images/fac/gyeonggi-001-1.jpg",
        "alt": "삼성노블카운티 타워 A·B동 전경"
      },
      {
        "src": "images/fac/gyeonggi-001-2.jpg",
        "alt": "봄 벚꽃과 타워동"
      },
      {
        "src": "images/fac/gyeonggi-001-3.jpg",
        "alt": "단지 항공 전경 (스포츠센터)"
      },
      {
        "src": "images/fac/gyeonggi-001-4.jpg",
        "alt": "가을 단지 축제"
      },
      {
        "src": "images/fac/gyeonggi-001-5.jpg",
        "alt": "청명산 기슭 산책로"
      },
      {
        "src": "images/fac/gyeonggi-001-6.jpg",
        "alt": "웰니스홀 로비"
      },
      {
        "src": "images/fac/gyeonggi-001-7.jpg",
        "alt": "세대 거실"
      },
      {
        "src": "images/fac/gyeonggi-001-8.jpg",
        "alt": "스포츠센터 수영장"
      },
      {
        "src": "images/fac/gyeonggi-001-9.jpg",
        "alt": "겨울 설경"
      },
      {
        "src": "images/fac/gyeonggi-001-10.jpg",
        "alt": "가을 단지 전경"
      }
    ],
    "summary": "청명산 기슭 6만 8천 평에 시니어타운·너싱홈·의료센터·스포츠센터를 함께 갖춘 국내 대표 CCRC(2001년 개원). 건강 단계에 따라 일반세대 → 프리미엄세대 → 너싱홈으로 옮겨 살 수 있습니다.",
    "tags": [
      "CCRC (단지 내 너싱홈)",
      "단지 내 의료센터 (전문의 상주)",
      "식비 별도 (1인 90식 95만원)",
      "보증금식·보증금반환식",
      "3년 계약",
      "양재역·삼성서울병원 셔틀",
      "청명역 도보 12~13분",
      "6만 8천 평 숲·주말농장"
    ],
    "prices": [
      {
        "area": "15평 (전용 50㎡)",
        "deposit": 58000,
        "monthly": 212,
        "meal": 95,
        "includes": [
          "가사 서비스(주 2회 청소)",
          "정기 건강검진",
          "스포츠·문화센터 이용"
        ],
        "note": "보증금식 5.8~6.3억 · 보증금반환식 4.3~4.8억 + 월세 41만원 · 부부 326만원",
        "mon1": 307
      },
      {
        "area": "20평 (전용 66㎡)",
        "deposit": 70000,
        "monthly": 254,
        "meal": 95,
        "includes": [],
        "note": "보증금반환식 5.5억 + 월세 41만원 · 부부 368만원",
        "mon1": 349
      },
      {
        "area": "28평 (전용 93㎡)",
        "deposit": 99000,
        "monthly": 309,
        "meal": 95,
        "includes": [],
        "note": "보증금식 9.9~11.3억 · 부부 423만원",
        "mon1": 404
      },
      {
        "area": "36평 (전용 119㎡)",
        "deposit": 106000,
        "monthly": 360,
        "meal": 95,
        "includes": [],
        "note": "보증금식 10.6~15.8억 · 부부 474만원",
        "mon1": 455
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "시니어타운(타워동): 입주 예정일 기준 독립생활 가능한 만 60세 이상 (부부는 한 분만 60세 이상이면 가능), 입주 전 건강검진으로 입주 가능 여부 확인 · 요양센터(너싱홈): 치매·중풍 등으로 일상생활 보조가 필요한 만 60세 이상, 의사소견서·의무기록사본 등 건강 서류 심사"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "불가(제한적)",
        "rank": "삼성생명공익재단이 소유·직접 임대 운영하는 구조라 개별 세대 전세권 설정은 원칙적으로 지원되지 않음 — 계약 전 전입신고·확정일자 가능 여부와 보증금 반환 약관(보증금반환식 vs 전환식)을 확인"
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
        "penalty": "계약기간 입주 후 3년 · 재계약 때 보증금 변동 가능 · 보증금반환식은 퇴거 시 보증금 반환"
      },
      "checkedAt": "2026-12-03",
      "sources": [
        "삼성노블카운티 공식 홈페이지 (samsungnc.com, 2026-12-02 확인)"
      ]
    },
    "entities": {
      "developer": "삼성생명공익재단 (시행·소유)",
      "builder": "삼성물산",
      "builtYear": 2001,
      "operator": "삼성생명공익재단 (직접 운영)",
      "operatingSince": 2001,
      "otherSites": null,
      "registered": {
        "status": "있음",
        "authority": "노인복지주택(노인주거복지시설) + 노인요양시설(너싱홈) (경기도 용인시)"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-03"
    },
    "services": {
      "mealsPerDay": 3,
      "hospital": {
        "name": "단지 내 전용 의원",
        "distance": "단지 내"
      },
      "nurse": "24시간 간호 인력(언론 보도)",
      "programs": [
        "입주자 전용 강좌 무료 · 강습료 최대 50% 할인",
        "동호회·이벤트",
        "원예·음악·미술 (프리미엄세대)",
        "스포츠·문화센터 지역 주민 일부 개방 (세대공존)"
      ],
      "list": [
        "전담 사회복지사 컨시어지",
        "주 2회 청소·주 1회 이불 세탁",
        "24시간 프론트·응급대응·구급차 후송",
        "간호 상담(진료 의뢰·투약 지도)",
        "정기 무료 건강검진",
        "셔틀버스 (양재역·삼성서울병원·영통역)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "체험 숙박은 공식 홈페이지에 안내가 없어 상담 시 확인 · 입주 대기자를 위한 노블클럽 예약 멤버십(예약금 500만원) 운영"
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
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [
        {
          "label": "노블카운티 정류소",
          "dist": "도보 6~7분 (454m)"
        },
        {
          "label": "수인분당선 청명역",
          "dist": "도보 12~13분 (760~800m)"
        },
        {
          "label": "수인분당선 영통역·영통신도시 상권 (대형마트·영화관·병의원)",
          "dist": "셔틀·차량 약 5분"
        },
        {
          "label": "아주대병원·성빈센트병원",
          "dist": "차량 약 15분"
        }
      ],
      "note": "단지 안에 은행·약국·편의점·미용실·식당 등 기본 인프라 완비"
    },
    "sources": [
      {
        "label": "삼성노블카운티 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "삼성노블카운티 공식 홈페이지 (samsungnc.com, 2026-12-02 확인)",
        "url": "https://samsungnc.com/"
      },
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
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 90,
      "mandatoryUnit": "식/월",
      "perMeal": 10556,
      "kitchenInUnit": true,
      "alternatives": [
        "저염·저당·저지방 건강식 · 무염식",
        "생신상·선택식사·이벤트식",
        "팔도 밥상·테마 밥상 · 직접 담근 장아찌·김치",
        "세대 내 기본 주방 간단 조리",
        "단지 내 식당·카페·편의점",
        "영통신도시 상권 (셔틀·차량 5분)"
      ],
      "note": "1인 월 90식(1일 3식) 약 95만원 별도 부과 (요양센터는 90식 약 67만원) · 각 동 7층 식당, 영양사 설계 건강식·테이블 서비스 · 입주회원 식사위원회가 매월 메뉴 평가"
    },
    "scale": {
      "households": 555,
      "floors": "지하 3층 ~ 지상 20층 타워 2개 동",
      "builtYear": 2001,
      "note": "대지 약 6만 8,000평(약 23만㎡) · 일반세대(타워 A·B동) + 프리미엄세대(웰빙센터) + 요양센터(너싱홈) · 의료센터 · 스포츠·문화센터"
    },
    "community": [
      "스포츠센터 3,800평 (실내 수영장·피트니스·골프연습장·워킹트랙·사우나)",
      "문화센터 강좌실·강당",
      "도서관",
      "리빙프라자 (은행·약국·편의점·미용실)",
      "브레인피트니스센터 (신경과·신경심리사 연계)",
      "웰빙센터",
      "어린이집 (유아체능단)",
      "노래방",
      "당구장",
      "게이트볼장",
      "바둑실",
      "공예실",
      "게임룸",
      "층별 휴게공간"
    ],
    "medical": {
      "inHouse": "단지 내 삼성노블카운티 의료센터 직영 — 가정의학과·신경과·내과·재활의학과 전문의 (평일 09~17시) · 물리치료 · 브레인피트니스(치매 예방) · 검사·건강검진·예방접종",
      "nurse24": true,
      "generalHospital": {
        "name": "아주대학교병원·가톨릭대 성빈센트병원 (차량 약 15분) · 삼성서울병원 (셔틀 연계, 약 30분) · 분당서울대·용인세브란스",
        "distance": "차량 약 15분",
        "minutes": 15
      }
    },
    "transport": {
      "subway": {
        "name": "수인분당선 청명역 (약 760~800m) · 영통역 (셔틀·차량 약 5분)",
        "walkMinutes": 13
      },
      "busStop": "노블카운티 정류소 도보 약 6~7분 (약 454m) · 하나은행연수원 정류소 도보 약 9분 (약 572m) · 광역 강남역 1550-1·5100, 잠실역 1112, 사당역 7000, 서울역 M5107",
      "shuttle": {
        "available": true,
        "route": "서울 노선(양재역·삼성서울병원) · 영통역 노선",
        "freq": "서울 평일 4회·토 2회·일 1회 / 영통역 월~토 8회"
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "청명산 (단지 뒤편) · 기흥호수",
      "farm": true,
      "note": "6만 8,000평 단지 내 공원 — 야생화길·플라워가든·치유의 숲길·주말농장, 사계절 정원과 산책로"
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "같은 단지 요양센터(너싱홈) 1·2·4인실 운영 · 의료센터와 연결통로",
      "inHouseCare": true,
      "inHouseCareNote": "단계별 연속 돌봄(CCRC): 일반세대 → 프리미엄세대(웰빙센터, 전담 간호사·24시간 공동 간병, 생활보조비 108만원 포함) → 요양센터(너싱홈·융합치료센터, 치매·중풍 전문 간병·재활) · 요양센터는 케어등급비·소모품비·의료비 별도",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "일반세대 보증금·월 생활비 (2026년 기준, 식비 별도)",
        "head": [
          "평형 (전용)",
          "보증금식",
          "보증금반환식*",
          "생활비 1인",
          "생활비 부부"
        ],
        "rows": [
          [
            "15평 (계약 30평)",
            "5.8~6.3억",
            "4.3~4.8억",
            "212만",
            "326만"
          ],
          [
            "16평 (계약 32평)",
            "7.0~7.3억",
            "5.5~5.8억",
            "223만",
            "337만"
          ],
          [
            "18평 (계약 36평)",
            "7.1~8.2억",
            "5.6~6.7억",
            "235만",
            "349만"
          ],
          [
            "20평 (계약 40평)",
            "7.0억",
            "5.5억",
            "254만",
            "368만"
          ],
          [
            "23평 (계약 46평)",
            "8.8~9.7억",
            "7.3~8.2억",
            "280만",
            "394만"
          ],
          [
            "25평 (계약 50평)",
            "9.3억",
            "7.8억",
            "293만",
            "407만"
          ],
          [
            "26평 (계약 52평)",
            "9.3~9.9억",
            "7.8~8.4억",
            "296만",
            "411만"
          ],
          [
            "28평 (계약 56평)",
            "9.9~11.3억",
            "8.4~9.8억",
            "309만",
            "423만"
          ],
          [
            "35평 (계약 70평)",
            "11.9~12.8억",
            "10.4~11.3억",
            "355만",
            "469만"
          ],
          [
            "36평 (계약 72평)",
            "10.6~15.8억",
            "9.1~14.3억",
            "360만",
            "474만"
          ]
        ],
        "notes": [
          "* 보증금반환식은 보증금 + 월세 41만원, 퇴거 시 보증금 반환 · 재계약 때 보증금 변동 가능",
          "월 생활비 포함: 가사 서비스(주 2회 청소·주 1회 이불 세탁), 정기 건강검진, 스포츠·문화센터 이용(강습료 최대 50% 할인)",
          "식비 별도: 1인 90식 95만원 (사용량·물가에 따라 변동)",
          "계약기간 입주 후 3년 · 보증금 생활비 전환 방식도 있음"
        ]
      },
      {
        "title": "프리미엄세대 (생활 도움 필요, 생활보조비 포함)",
        "head": [
          "평형 (전용)",
          "보증금식",
          "보증금반환식*",
          "생활비 1인",
          "생활비 부부"
        ],
        "rows": [
          [
            "16평 (계약 32평)",
            "6.8~7.0억",
            "5.3~5.5억",
            "331만",
            "450만"
          ],
          [
            "18평 (계약 36평)",
            "7.7~8.0억",
            "6.2~6.5억",
            "343만",
            "463만"
          ],
          [
            "20평 (계약 40평)",
            "6.8~7.0억",
            "5.3~5.5억",
            "362만",
            "482만"
          ],
          [
            "26평 (계약 52평)",
            "9.3~9.9억",
            "7.8~8.4억",
            "404만",
            "524만"
          ],
          [
            "28평 (계약 56평)",
            "10~10.3억",
            "8.5~8.8억",
            "417만",
            "537만"
          ]
        ],
        "notes": [
          "월 생활비에 1인분 생활보조비 108만원 포함 (두 분 모두 받으면 108만원 추가)",
          "추가 서비스: 전담 간호사·24시간 공동 간병, 이동·목욕 보조, 식사 배달, 세탁·가사 도움, 매일 안부 확인",
          "전용 식당·휴게실·목욕실"
        ]
      },
      {
        "title": "너싱홈 (요양센터, 2026년 1월 기준)",
        "head": [
          "입주실",
          "입주보증금",
          "월 생활비"
        ],
        "rows": [
          [
            "1인실",
            "1억 5,000만원",
            "726~917만원"
          ],
          [
            "2인실",
            "1억원",
            "552~635만원"
          ],
          [
            "4인실",
            "7,000만원",
            "513~554만원"
          ]
        ],
        "notes": [
          "치매·중풍 등으로 일상생활 보조가 필요한 만 60세 이상",
          "월 생활비는 케어등급에 따라 다름 · 식비(1인 90식 67만원)·케어등급비·소모품비·의료비 별도",
          "보증금은 거주 중 인상 없음, 퇴소 시 전액 반환 · 계약금 1,000만원",
          "24시간 간호사 상주, 촉탁의 회진(가정의학과·신경과), 재활(보행훈련·물리·작업·인지치료), 보호자 앱 '노블노트'"
        ]
      },
      {
        "title": "서울 셔틀버스 (입주회원 전용)",
        "head": [
          "요일",
          "운행 경로"
        ],
        "groupFirst": true,
        "rows": [
          [
            "평일",
            "08:00 출발 → 양재역 08:40 → 삼성서울병원 09:00"
          ],
          [
            "평일",
            "10:20 출발 → 양재역 11:00 → 삼성서울병원 11:20"
          ],
          [
            "평일",
            "13:30 출발 → 삼성서울병원 14:20 → 양재역 14:45"
          ],
          [
            "평일",
            "16:00 출발 → 양재역 16:50"
          ],
          [
            "토요일",
            "09:30 출발 → 양재역 10:10 → 삼성서울병원 10:30"
          ],
          [
            "토요일",
            "14:20 출발 → 양재역 15:00"
          ],
          [
            "일·공휴일",
            "09:30 출발 → 양재역 10:10"
          ]
        ],
        "notes": [
          "탑승: 양재역 9번 출구 130m 서초문화예술회관 앞 · 삼성서울병원 본관 정문 앞",
          "영통역 셔틀: 월~토 09:40~17:00 매시 (하루 8회), 일·공휴일 13:00·14:00·15:00",
          "운행 시간은 바뀔 수 있어 동별 프런트에서 확인"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/gyeonggi-001.jpg",
      "note": "노블카운티 정류장 기준"
    },
    "built": {
      "when": "2001년",
      "kind": "개원"
    }
  },
  {
    "id": "gyeonggi-002",
    "name": "서울시니어스 분당타워",
    "region": "경기",
    "district": "성남시 분당구",
    "address": "경기도 성남시 분당구 구미로173번길 47",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "분양형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/gyeonggi-002-1.jpg",
        "alt": "서울시니어스 분당타워 외관"
      }
    ],
    "summary": "2003년 문을 연 254세대 실버타운. 분당서울대병원 바로 앞, 불곡산이 가까워 도시 속 자연을 누립니다.",
    "tags": [
      "분당서울대병원 앞",
      "자율선택식(월 최소 47만원)",
      "수영장·골프연습장",
      "주간보호센터(건물 내)"
    ],
    "prices": [
      {
        "area": "83.06㎡",
        "deposit": 32500,
        "monthly": 161,
        "meal": 47,
        "includes": [],
        "note": "2인 210만 6,440원",
        "monthly2": 211,
        "mon1": 161,
        "mon2": 211
      },
      {
        "area": "141.78㎡",
        "deposit": 54600,
        "monthly": 196,
        "meal": 47,
        "includes": [],
        "note": "2인 246만 4,090원",
        "monthly2": 246,
        "mon1": 196,
        "mon2": 246
      },
      {
        "area": "150.16㎡",
        "deposit": 53500,
        "monthly": 206,
        "meal": 47,
        "includes": [],
        "note": "2인 256만 2,920원",
        "monthly2": 256,
        "mon1": 206,
        "mon2": 256
      },
      {
        "area": "150.88㎡",
        "deposit": 58500,
        "monthly": 202,
        "meal": 47,
        "includes": [],
        "note": "2인 252만 3,500원",
        "monthly2": 252,
        "mon1": 202,
        "mon2": 252
      },
      {
        "area": "159.98㎡",
        "deposit": 64300,
        "monthly": 208,
        "meal": 47,
        "includes": [],
        "note": "2인 258만 940원",
        "monthly2": 258,
        "mon1": 208,
        "mon2": 258
      },
      {
        "area": "164.82㎡",
        "deposit": 63700,
        "monthly": 211,
        "meal": 47,
        "includes": [],
        "note": "2인 260만 5,840원",
        "monthly2": 261,
        "mon1": 211,
        "mon2": 261
      },
      {
        "area": "218.22㎡",
        "deposit": 99000,
        "monthly": 245,
        "meal": 47,
        "includes": [],
        "note": "2인 294만 5,320원",
        "monthly2": 295,
        "mon1": 245,
        "mon2": 295
      },
      {
        "area": "264.36㎡",
        "deposit": 118500,
        "monthly": 273,
        "meal": 47,
        "includes": [],
        "note": "2인 322만 7,880원",
        "monthly2": 323,
        "mon1": 273,
        "mon2": 323
      },
      {
        "area": "311.40㎡",
        "deposit": 141000,
        "monthly": 303,
        "meal": 47,
        "includes": [],
        "note": "2인 352만 6,300원",
        "monthly2": 353,
        "mon1": 303,
        "mon2": 353
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "노인복지주택으로 단독생활이 가능해야 입주 가능. 보행이 어렵거나 인지기능 저하 시 입주 제한(계약 전 문진)"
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
      "list": [
        "24시간 의료팀 상주·방문 건강체크",
        "서울송도병원 연계 진료·응급처치·입원",
        "3차 병원 전문의 연계·예약",
        "운동처방(연 4회 운동부하검사)",
        "영양사 식단·치료식(개인 처방)",
        "프론트 컨시어지(방문자 안내·우편물)",
        "비상호출·너스콜 시스템",
        "시간제 가사도우미(유료)"
      ],
      "shuttle": true
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "운영 여부는 상담 시 확인"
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
    "updatedAt": "2026-12-02",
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
        "label": "서울시니어스타워 공식 홈페이지 (m.sst.co.kr, 2026-12-02 확인)",
        "url": "https://m.sst.co.kr"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 0,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "자율선택식(월 최소 47만원) 기준. 월 60식(64만 8,000원) 또는 월 90식(86만 6,880원)으로 바꿀 수 있음"
    },
    "scale": {
      "households": 254,
      "floors": "지하3층~지상8층",
      "builtYear": 2003,
      "note": "254세대 중 약 180세대 분양(2025-08 기사)"
    },
    "community": [
      "헬스장",
      "사우나",
      "수영장",
      "탁구장",
      "의원",
      "물리치료실",
      "골프연습장",
      "게이트볼장",
      "포켓볼장",
      "바둑실"
    ],
    "medical": {
      "inHouse": "단지 내 의원·물리치료실",
      "nurse24": true,
      "generalHospital": {
        "name": "분당서울대학교병원 (바로 앞)",
        "distance": "도보 5분 이내",
        "minutes": 5
      }
    },
    "transport": {
      "subway": {
        "name": "미금역(분당선) 3번 출구 → 마을버스 2번",
        "walkMinutes": 15
      },
      "busStop": "직행 9607",
      "shuttle": {
        "available": true,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": true,
      "parkNearby": "불곡산",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "건물 내 서울시니어스 주간보호센터 분당(장기요양 주야간보호) 운영",
      "nearby": [
        {
          "name": "서울시니어스 너싱홈 (같은 회사 운영 노인장기요양시설)",
          "type": "요양원",
          "distance": "위치·입소는 상담 시 안내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입주 보증금·월 생활비 (식비 별도)",
        "head": [
          "면적",
          "입주 보증금",
          "월 생활비 1인",
          "월 생활비 2인"
        ],
        "rows": [
          [
            "83.06㎡",
            "3억 2,500만원",
            "160만 6,440원",
            "210만 6,440원"
          ],
          [
            "141.78㎡",
            "5억 4,600만원",
            "196만 4,090원",
            "246만 4,090원"
          ],
          [
            "150.16㎡",
            "5억 3,500만원",
            "206만 2,920원",
            "256만 2,920원"
          ],
          [
            "150.88㎡",
            "5억 8,500만원",
            "202만 3,500원",
            "252만 3,500원"
          ],
          [
            "159.98㎡",
            "6억 4,300만원",
            "208만 940원",
            "258만 940원"
          ],
          [
            "164.82㎡",
            "6억 3,700만원",
            "210만 5,840원",
            "260만 5,840원"
          ],
          [
            "218.22㎡",
            "9억 9,000만원",
            "244만 5,320원",
            "294만 5,320원"
          ],
          [
            "264.36㎡",
            "11억 8,500만원",
            "272만 7,880원",
            "322만 7,880원"
          ],
          [
            "311.40㎡",
            "14억 1,000만원",
            "302만 6,300원",
            "352만 6,300원"
          ]
        ],
        "notes": [
          "월 생활비 포함: 세대 난방비, 주 2회 세대 청소, 부대시설 이용비",
          "별도: 식비, 전기료, 케이블 TV, 인터넷, 상하수도비, 급탕비, 세대 소모품 교체",
          "월 생활비는 매년 물가지수·인건비에 따라 바뀔 수 있음"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2003년",
      "kind": "개원"
    }
  },
  {
    "id": "gyeonggi-003",
    "name": "유당마을",
    "region": "경기",
    "district": "수원시",
    "address": "경기도 수원시 장안구 수일로191번길 26",
    "geo": {
      "lat": 37.307497,
      "lng": 127.011404
    },
    "type": "임대형",
    "category": [],
    "phone": "031-242-0079",
    "images": [
      {
        "src": "images/fac/gyeonggi-003-1.jpg",
        "alt": "유당마을 전경 (광교산 기슭)"
      },
      {
        "src": "images/fac/gyeonggi-003-2.jpg",
        "alt": "유당마을 본관 입구"
      },
      {
        "src": "images/fac/gyeonggi-003-3.jpg",
        "alt": "라운지"
      },
      {
        "src": "images/fac/gyeonggi-003-4.jpg",
        "alt": "유당부속의원"
      },
      {
        "src": "images/fac/gyeonggi-003-5.jpg",
        "alt": "유당케어홈"
      }
    ],
    "summary": "1988년 사회복지법인이 세운 국내 첫 실버타운. 광교산 기슭에 신관 157세대·본관 72세대·케어홈 49세대가 함께 있습니다.",
    "tags": [
      "사회복지법인 운영",
      "월 생활비에 식사 90식 포함",
      "케어홈(24시간 돌봄) 운영",
      "부속의원·한의원",
      "셔틀 평일 6회"
    ],
    "prices": [
      {
        "area": "신관 20평",
        "deposit": 22000,
        "monthly": 244,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 2억 2,000만원 ~ 2억 4,800만원 · 2인 378만원",
        "monthly2": 378,
        "mon1": 244,
        "mon2": 378
      },
      {
        "area": "신관 25평",
        "deposit": 26000,
        "monthly": 250,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 2억 6,000만원 · 2인 387만원",
        "monthly2": 387,
        "mon1": 250,
        "mon2": 387
      },
      {
        "area": "신관 27평",
        "deposit": 31800,
        "monthly": 252,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 1,800만원 ~ 3억 3,000만원 · 2인 391만원",
        "monthly2": 391,
        "mon1": 252,
        "mon2": 391
      },
      {
        "area": "신관 30평",
        "deposit": 35500,
        "monthly": 405,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 5,500만원 ~ 3억 6,500만원 · 2인 기준",
        "mon2": 405
      },
      {
        "area": "신관 42평",
        "deposit": 43000,
        "monthly": 424,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 4억 3,000만원 ~ 4억 8,300만원 · 2인 기준",
        "mon2": 424
      },
      {
        "area": "본관 15평",
        "deposit": 16500,
        "monthly": 235,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 1억 6,500만원 ~ 1억 7,500만원",
        "mon1": 235
      },
      {
        "area": "본관 24평",
        "deposit": 25000,
        "monthly": 249,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 2억 5,000만원 ~ 2억 8,000만원 · 2인 385만원",
        "monthly2": 385,
        "mon1": 249,
        "mon2": 385
      },
      {
        "area": "본관 30평",
        "deposit": 33000,
        "monthly": 403,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 3,000만원 · 2인 기준",
        "mon2": 403
      },
      {
        "area": "본관 35평",
        "deposit": 37000,
        "monthly": 411,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 7,000만원 · 2인 기준",
        "mon2": 411
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상, 신체·정신적으로 독립생활 가능한 분. 상담·건강 상태에 따라 입주 승인"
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
        "penalty": "1년 안에 퇴소 시 보증금의 2%, 1~3년 안에 5%"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
      "programs": [
        "서예",
        "당구",
        "바둑",
        "골프",
        "도예",
        "노래",
        "난타",
        "쿠킹클래스",
        "절기행사",
        "외부 공연 관람"
      ],
      "list": [
        "청소·가사대행",
        "은행·공공기관 행정대행",
        "셔틀버스 평일 6회·주말 2회",
        "프런트(방문자 안내·우편물)",
        "정서지원·민원·세무·법률 상담",
        "안면인식 출입·응급호출·무동작 감지"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "운영 여부는 상담 시 확인"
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 수원시(광역시 아님), 상세 주소 미확인"
    },
    "sources": [
      {
        "label": "유당마을 공식 홈페이지 (yudang.co.kr, 2026-12-02 확인)",
        "url": "https://www.yudang.co.kr/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 90,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": true,
      "alternatives": [],
      "note": "월 90식이 월 생활비에 포함 · 영양사 웰빙 식단, 서빙로봇 도입"
    },
    "scale": {
      "households": 278,
      "floors": "",
      "builtYear": 1988,
      "note": "신관 157세대 + 본관 72세대 + 케어홈 49세대"
    },
    "community": [
      "스크린골프연습장",
      "스마트체험실(VR·인지훈련)",
      "코인셀프빨래방",
      "빛과소금교회",
      "단지 내 산책로"
    ],
    "medical": {
      "inHouse": "유당부속의원 · 유당한의원 · 24시간 간호사 상주",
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
      "busStop": "홈플러스·구청·은행·병원 1km 이내",
      "shuttle": {
        "available": true,
        "route": "주요 생활 거점",
        "freq": "평일 6회 · 주말 2회"
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "광교산 등산로·약수터, 만석공원, 조원공원",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "단지 내 유당케어홈 49세대(24시간 케어, 장기요양등급이 없어도 입주 가능)",
      "inHouseCare": true,
      "inHouseCareNote": "2026년 유당케어홈 신축·주간보호센터 설치 예정(연혁)",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입주 보증금·월 생활비 (식사 90식 포함)",
        "head": [
          "구분",
          "입주 보증금",
          "월 생활비 1인",
          "월 생활비 2인"
        ],
        "rows": [
          [
            "신관 20평",
            "2억 2,000만원 ~ 2억 4,800만원",
            "244만원",
            "378만원"
          ],
          [
            "신관 25평",
            "2억 6,000만원",
            "249만 5,000원",
            "387만원"
          ],
          [
            "신관 27평",
            "3억 1,800만원 ~ 3억 3,000만원",
            "252만원",
            "391만원"
          ],
          [
            "신관 30평",
            "3억 5,500만원 ~ 3억 6,500만원",
            "-",
            "405만원"
          ],
          [
            "신관 42평",
            "4억 3,000만원 ~ 4억 8,300만원",
            "-",
            "424만원"
          ],
          [
            "본관 15평",
            "1억 6,500만원 ~ 1억 7,500만원",
            "235만원",
            "-"
          ],
          [
            "본관 24평",
            "2억 5,000만원 ~ 2억 8,000만원",
            "249만원",
            "385만원"
          ],
          [
            "본관 30평",
            "3억 3,000만원",
            "-",
            "403만원"
          ],
          [
            "본관 35평",
            "3억 7,000만원",
            "-",
            "411만원"
          ]
        ],
        "notes": [
          "월 생활비에 식사비용(월 90식)이 포함되어 있습니다",
          "계약기간 3년(이후 자동 연장) · 계약 후 2개월 안에 잔금 납부·입주",
          "위약금: 1년 안에 퇴소 시 보증금의 2%, 1~3년 안에 퇴소 시 5%"
        ]
      },
      {
        "title": "유당케어홈 (24시간 돌봄)",
        "head": [
          "구분",
          "입주 보증금",
          "월 생활비"
        ],
        "rows": [
          [
            "1인실",
            "6,000만원",
            "441만 ~ 471만원"
          ],
          [
            "2인실",
            "5,000만원",
            "388만 ~ 418만원"
          ],
          [
            "3인실",
            "4,000만원",
            "367만 ~ 397만원"
          ]
        ],
        "notes": [
          "월 생활비에 식사(90식)·세탁·목욕·케어비 포함, 의료비·이미용비 별도",
          "계약기간 2년(위약금 없음)",
          "휠체어로만 이동·와상·투석·비위관 영양 어르신은 입주가 제한될 수 있음"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/gyeonggi-003.jpg",
      "note": "유당마을 정류장 기준"
    },
    "built": {
      "when": "1988년",
      "kind": "개원"
    }
  },
  {
    "id": "gyeonggi-004",
    "name": "스프링카운티자이",
    "region": "경기",
    "district": "용인시 기흥구",
    "address": "경기도 용인시 기흥구 동백죽전대로 333 (중동 1147)",
    "geo": {
      "lat": 37.269676,
      "lng": 127.149444
    },
    "type": "분양형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "국내 최대 1,345세대 100% 분양형 노인복지주택(GS건설 시공, ㈜에스씨 시행·운영, 2019년 10월 입주). 매매·전세·월세로 입주하고, 매매·전세면 관리비 + 의무식(월 30식) 1인 월 80~100만원 내외. 용인세브란스병원이 약 280m, 경전철 동백역이 정문 앞입니다.",
    "tags": [
      "분양형 (매매·전세·월세)",
      "국내 최대 1,345세대",
      "용인세브란스병원 약 280m",
      "경전철 동백역 앞",
      "의무식 월 30식",
      "단지 내 재가복지센터 (방문요양)",
      "연령 상한 없음",
      "원형보존녹지 산책로"
    ],
    "prices": [
      {
        "area": "매매·전세 입주 (전용 47~74㎡)",
        "deposit": 40000,
        "monthly": 53,
        "meal": 27,
        "includes": [
          "공동관리비 (커뮤니티·생활지원)",
          "의무식 월 30식"
        ],
        "note": "분양형 — 매매가·전세 보증금 대략 4억~6억원대 (평형·동·층·시점별 시세) · 월 임대료 없음 · 공동관리비 + 의무식비 합계 1인 월 80~100만원 내외 · 세대별 전기·수도·난방 공과금, 추가 식사, 유료 서비스 별도",
        "mon1": 80
      },
      {
        "area": "월세 입주 (보증금 1억~2억원)",
        "deposit": 10000,
        "monthly": 183,
        "meal": 27,
        "includes": [
          "월세 130~150만원 (시세)",
          "공동관리비 (커뮤니티·생활지원)",
          "의무식 월 30식"
        ],
        "note": "월세 시세 보증금 1억~2억원 · 월 130~150만원 선 + 공동관리비·의무식비 (1인 약 80~100만원) — 매물별로 크게 다르니 상담 시 확인 · 공과금 별도",
        "mon1": 210
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "독립생활 가능한 만 60세 이상 (부부는 1인이 60세 이상) · 분양·임차 모두 자격 필요 · 입주 연령 상한 없음"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "설정가능",
        "rank": "개별 등기된 분양형 아파트 구조 — 임대차 시 전입신고·확정일자 가능, 임대인 동의 시 전세권 설정 (일반 아파트와 동일). 계약 전 등기부등본으로 선순위 근저당 확인"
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
      "checkedAt": "2026-12-03",
      "sources": [
        "스프링카운티자이 단지 공개 페이지 (yiscxi.aptner.com, 2026-12-01 확인)"
      ]
    },
    "entities": {
      "developer": "㈜에스씨 (시행·설치·운영사)",
      "builder": "GS건설",
      "builtYear": 2019,
      "operator": "㈜에스씨 (설치·운영사) · 단지 위탁관리·컨시어지 자이S&D · 식당 엘리시안FS (GS계열 ㈜지씨에스)",
      "operatingSince": 2019,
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
      "checkedAt": "2026-12-03"
    },
    "services": {
      "mealsPerDay": 3,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "건강관리센터 간호사 상주",
      "programs": [],
      "list": [
        "하루 3식 입주자 식당 (일반식·건강식)",
        "건강관리센터 간호사 상주·응급 대응",
        "컨시어지·생활지원센터",
        "복지지원센터 문화·여가 프로그램",
        "입주민 셔틀버스 (병원·마트·용인 시내)",
        "게스트하우스 (방문 가족)",
        "무인택배"
      ],
      "shuttle": true
    },
    "trial": {
      "available": false,
      "options": [],
      "price": "",
      "note": "분양형 단지로 체험 숙박 안내 없음 · 게스트하우스는 방문 가족용"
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
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [
        {
          "label": "용인세브란스병원",
          "dist": "약 280m"
        },
        {
          "label": "경전철 동백역",
          "dist": "정문 앞 (도보 약 3~5분)"
        },
        {
          "label": "이마트 동백점·CGV",
          "dist": "인접"
        },
        {
          "label": "동백호수공원",
          "dist": "인근"
        }
      ],
      "note": "동백지구 생활권 — 은행·관공서·상권 고루 · 광교·판교·강남 접근"
    },
    "sources": [
      {
        "label": "스프링카운티자이 자료집 (yiscxi.aptner.com 공개 페이지, 2026-12-01 수집) · 항목별 정리 (사용자 제공, 2026-12)",
        "url": "https://yiscxi.aptner.com/v2"
      },
      {
        "label": "스프링카운티자이 단지 공개 페이지 (yiscxi.aptner.com, 2026-12-01 확인)",
        "url": "https://yiscxi.aptner.com/v2"
      },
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
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 30,
      "mandatoryUnit": "식/월",
      "perMeal": 9000,
      "kitchenInUnit": true,
      "alternatives": [
        "센터 1·2 입주자 식당 조·중·석식 (일반식·건강식 선택)",
        "세대 내 취사 (3구 전기쿡탑·전 세대 주방)",
        "단지 내 편의점(GS25)·카페/베이커리",
        "동백지구 식당·배달·이마트 동백점"
      ],
      "note": "엘리시안FS 운영 입주자 식당 (센터 1·2) · 의무식 1인 월 30식 (1일 1식), 1식 약 9,000원 — 월 약 27만원 (운영 시점에 따라 단가 변동)"
    },
    "scale": {
      "households": 1345,
      "floors": "지하 5층 · 지상 10~25층, 11개 동 (Center 1: 101A~D동 · Center 2: 201~207동)",
      "builtYear": 2019,
      "note": "9개 타입 전용 47~74㎡ · 2019년 10월 입주"
    },
    "community": [
      "자이안센터 입주자 식당 (센터 1·2)",
      "사우나 (대욕장)",
      "피트니스 센터",
      "GX룸",
      "실내골프연습장",
      "연회장",
      "가족실",
      "다목적실·프로그램실",
      "서예실",
      "취미오락실",
      "영화감상실",
      "당구장",
      "탁구장",
      "도서관 (북카페)",
      "동호회실",
      "건강관리센터",
      "카페·베이커리",
      "편의점 (GS25)",
      "게스트하우스",
      "무인택배 (Center 1·2)"
    ],
    "medical": {
      "inHouse": "단지 내 입점 병·의원 없음 · 건강관리센터 간호사 상주 (기본 건강 체크·상담·응급 대응) · 복지지원센터·생활지원센터",
      "nurse24": null,
      "generalHospital": {
        "name": "연세대 용인세브란스병원 (단지 바로 옆, 도보권)",
        "distance": "약 280m",
        "minutes": 5
      }
    },
    "transport": {
      "subway": {
        "name": "용인경전철(에버라인) 동백역 (정문 앞) · 기흥역 환승 수인분당선",
        "walkMinutes": 3
      },
      "busStop": "단지 정문 앞 버스정류장 · 강남·분당 방면 광역버스 · 영동·경부고속도로, 동백죽전대로",
      "shuttle": {
        "available": true,
        "route": "단지 순환 · 병원·마트·용인 시내 등 주요 거점",
        "freq": "노선·시간표는 운영 상황에 따라 조정 — 상담 시 확인"
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "석성산 자락 · 동백호수공원 · 입주자 소유 원형보존녹지 등산 산책로",
      "farm": null,
      "note": "단지 남측 원형보존녹지와 연결된 산책로 · 단지 내 테마정원·힐링 조경"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "단지 내 입소형 너싱홈(요양원) 없음",
      "inHouseCare": true,
      "inHouseCareNote": "단지 내(101동) 더스프링재가복지센터 등 재가장기요양기관 — 장기요양등급을 받으면 세대에서 방문요양·방문목욕 이용. 중증 와상·24시간 집중 돌봄 단계는 외부 요양원·요양병원으로 이동",
      "nearby": [
        {
          "name": "더스프링재가복지센터",
          "type": "재가장기요양 (방문요양·방문목욕)",
          "distance": "단지 내 101동"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입주 방식·시세 (분양형 노인복지주택)",
        "head": [
          "입주 방식",
          "보증금·매매가 (시세)",
          "월 부담"
        ],
        "rows": [
          [
            "매매",
            "약 4억~6억원대",
            "관리비 + 의무식비 (1인 월 80~100만원 내외)"
          ],
          [
            "전세",
            "약 4억~6억원대",
            "관리비 + 의무식비 (1인 월 80~100만원 내외)"
          ],
          [
            "월세",
            "보증금 1억~2억원",
            "월세 130~150만원 + 관리비·의무식비"
          ]
        ],
        "notes": [
          "2015년 법 개정 전 승인받은 분양형 노인복지주택이라 일반 아파트처럼 매매·전세·월세 거래가 모두 가능합니다.",
          "시세는 평형·동·층·시점에 따라 달라집니다 — 현재 매물은 상담 시 안내해 드립니다.",
          "세대별 전기·수도·난방 공과금, 추가 식사, 유료 서비스는 별도이며 평형·거주 인원에 따라 달라집니다.",
          "기본 관리비 참고: 공급면적 3.3㎡당 약 9,000원 (2023 보도)."
        ]
      },
      {
        "title": "타입별 면적·세대수 (㎡, 단지 평형정보)",
        "head": [
          "타입",
          "구역",
          "세대",
          "전용",
          "주거공용",
          "공급",
          "기타공용",
          "지하주차장",
          "계약"
        ],
        "rows": [
          [
            "47㎡",
            "Center 1",
            "53",
            "47.67",
            "30.86",
            "78.53",
            "11.64",
            "19.84",
            "110.01"
          ],
          [
            "59㎡ A",
            "Center 2",
            "151",
            "60.00",
            "22.30",
            "82.30",
            "8.69",
            "24.97",
            "115.97"
          ],
          [
            "59㎡ B",
            "Center 2",
            "88",
            "60.00",
            "22.30",
            "82.30",
            "8.69",
            "24.97",
            "115.97"
          ],
          [
            "59㎡ C",
            "Center 2",
            "280",
            "59.86",
            "23.19",
            "83.06",
            "8.67",
            "24.91",
            "116.64"
          ],
          [
            "59㎡ D",
            "Center 1",
            "298",
            "59.85",
            "38.24",
            "98.09",
            "14.62",
            "24.91",
            "137.62"
          ],
          [
            "73㎡",
            "Center 1",
            "90",
            "73.47",
            "47.10",
            "120.56",
            "10.67",
            "30.58",
            "161.79"
          ],
          [
            "74㎡ A",
            "Center 2",
            "341",
            "74.32",
            "26.57",
            "100.90",
            "10.77",
            "30.93",
            "142.60"
          ],
          [
            "74㎡ B (테라스)",
            "Center 2",
            "30",
            "74.32",
            "26.57",
            "100.90",
            "10.77",
            "30.93",
            "142.60"
          ],
          [
            "74㎡ C",
            "Center 1",
            "14",
            "74.32",
            "47.65",
            "121.97",
            "10.77",
            "30.93",
            "163.68"
          ],
          [
            "합계",
            "",
            "1,345",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "notes": [
          "Center 1 = 101A·B·C·D동, Center 2 = 201~207동."
        ]
      },
      {
        "title": "타입별 평면 특징",
        "head": [
          "타입",
          "구성",
          "옵션·비고"
        ],
        "rows": [
          [
            "47㎡",
            "침실 1, 거실, 주방/식당, 공용욕실, 다용도실, 발코니",
            "확장형"
          ],
          [
            "59㎡ A·B",
            "침실 3, 부부욕실·공용욕실",
            "유상: 대형 드레스룸 · 선택: 침실3+팬트리 · 바닥 폴리싱타일 유상"
          ],
          [
            "59㎡ C",
            "침실 3, 부부욕실·공용욕실, 다용도실",
            "확장형"
          ],
          [
            "59㎡ D",
            "침실 2, 드레스룸, 부부욕실·공용욕실",
            "유상: 주방 간이식탁 · 선택: Walk-in Closet"
          ],
          [
            "73㎡",
            "침실 3, 드레스룸, 부부욕실·공용욕실, 다용도실",
            "확장형"
          ],
          [
            "74㎡ A·C",
            "침실 3, 드레스룸, Walk-in Closet, 부부욕실·공용욕실",
            "선택: 알파룸+팬트리"
          ],
          [
            "74㎡ B (테라스)",
            "74A 평면 + 전용 테라스 (대피공간 포함)",
            "201동 1905 · 202동 1802·2205 · 203동 2202 · 204동 1202 · 205동 1202·1606 · 206동 2006호"
          ]
        ],
        "notes": [
          "공통 제공: 디지털도어록, 강마루·우물천장, 붙박이장, 각 침실 비상콜, 3구 전기쿡탑·렌지후드·음식물 탈수기·주방 TV(10인치), 반신욕조·비데·샤워부스, 욕실 비상폰, 전동 빨래건조대 (47㎡는 공용욕실만)."
        ]
      }
    ],
    "map": {
      "img": "images/map/gyeonggi-004.jpg",
      "note": ""
    },
    "built": {
      "when": "2019년 10월",
      "kind": "입주 시작"
    }
  },
  {
    "id": "gyeonggi-005",
    "name": "청심빌리지",
    "region": "경기",
    "district": "가평군",
    "address": "경기도 가평군 설악면 미사리로 191-16",
    "geo": {
      "lat": 37.687946,
      "lng": 127.514072
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/gyeonggi-005-1.jpg",
        "alt": "청심빌리지 전경 (청평호반 조망)"
      },
      {
        "src": "images/fac/gyeonggi-005-2.jpg",
        "alt": "코스모스 정원과 본관"
      },
      {
        "src": "images/fac/gyeonggi-005-3.jpg",
        "alt": "식당 (1일 3식)"
      },
      {
        "src": "images/fac/gyeonggi-005-4.jpg",
        "alt": "카페 Noblesse·로비 라운지"
      },
      {
        "src": "images/fac/gyeonggi-005-5.jpg",
        "alt": "헬스장"
      },
      {
        "src": "images/fac/gyeonggi-005-6.jpg",
        "alt": "사우나"
      },
      {
        "src": "images/fac/gyeonggi-005-7.jpg",
        "alt": "탁구장 (로봇 탁구)"
      },
      {
        "src": "images/fac/gyeonggi-005-8.jpg",
        "alt": "건강쉼터 (자동 안마기)"
      },
      {
        "src": "images/fac/gyeonggi-005-9.jpg",
        "alt": "효정루"
      },
      {
        "src": "images/fac/gyeonggi-005-10.jpg",
        "alt": "신선봉 데크 둘레길"
      },
      {
        "src": "images/fac/gyeonggi-005-11.jpg",
        "alt": "황토 맨발청춘로드"
      }
    ],
    "summary": "청평호반과 신선봉을 마주한 가평 설악면의 전원형 실버타운(155세대). 보증금 없이 1개월 단위로도 살아볼 수 있고, 옆 HJ매그놀리아국제병원(양·한방 협진, 24시간 응급실)과 연계됩니다.",
    "tags": [
      "보증금 없는 1개월 계약",
      "의무식 월 60식 (1식 9,000원)",
      "1개월 힐링라이프 체험",
      "HJ매그놀리아국제병원 연계",
      "맨발청춘로드·파크골프"
    ],
    "prices": [
      {
        "area": "22평형 (실 10평) 1개월",
        "deposit": 0,
        "monthly": 145,
        "meal": 81,
        "includes": [
          "1일 3식 운영",
          "월 2회 청소",
          "건강관리",
          "문화 프로그램"
        ],
        "note": "보증금 없음 · 공과금 10만원 · 1인 합계 236만원 / 2인 337만원",
        "monthly2": 337,
        "mon1": 236,
        "mon2": 337
      },
      {
        "area": "22평형 (실 10평) 1~3년",
        "deposit": 10000,
        "monthly": 121,
        "meal": 81,
        "includes": [],
        "note": "보증금 1억원 · 1인 합계 212만원 / 2인 313만원",
        "monthly2": 313,
        "mon1": 212,
        "mon2": 313
      },
      {
        "area": "34평형 (실 15평) 1개월",
        "deposit": 0,
        "monthly": 200,
        "meal": 162,
        "includes": [],
        "note": "2인 기준 생활비 · 공과금 15만원 · 2인 합계 377만원",
        "monthly2": 377,
        "mon2": 377
      },
      {
        "area": "34평형 (실 15평) 1~3년",
        "deposit": 20000,
        "monthly": 178,
        "meal": 162,
        "includes": [],
        "note": "보증금 2억원 · 2인 합계 355만원",
        "monthly2": 355,
        "mon2": 355
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": false,
      "note": "60세 이상, 건강진단 결과 독립생활 가능 (스스로 식당·프로그램실 이동) · 부부는 한 분만 60세 이상이면 가능 · 반려동물 불가 (수족관 가능)"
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
        "deathOrHospital": "사망 등 불가피한 사정 시 거주 1년 이내라도 보증금 전액 반환",
        "penalty": "개인 사유 중도 퇴소 시 1~4년 차등 위약금, 생활비는 일할 계산 후 반환"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "청심빌리지 공식 홈페이지 (csvillage.com, 2026-12-02 확인)"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "통일교 재단 계열(운영 법인명 확인 중)",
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
        "distance": "확인 중"
      },
      "nurse": "24시간 간호사 상주(언론 보도)",
      "programs": [
        "아침명상·실버요가·라인댄스·국선도",
        "노래·가곡·서예교실",
        "파크골프·탁구·당구 동호회",
        "정기 나들이·여행",
        "텃밭 가꾸기"
      ],
      "list": [
        "1일 3식 (전문 영양사)",
        "청소 서비스 (월 2회)",
        "이불 세탁 대행 (실비)",
        "쇼핑·행정업무 대행",
        "생활·세무·법률 상담",
        "생활 차량 하루 4회"
      ],
      "shuttle": true
    },
    "trial": {
      "available": true,
      "options": [
        "1개월 힐링라이프 체험 (보증금 없는 1개월 계약)",
        "입주체험 이벤트 (정기)"
      ],
      "price": "22평 1인 월 236만원 (1개월 계약 기준)",
      "note": "보증금 없이 한 달 단위로 살아보고 결정할 수 있음 · 일정은 상담으로 확인"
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [
        {
          "label": "청평역",
          "dist": "셔틀버스 운행(거리 확인 중)"
        }
      ],
      "note": "입지 유형 판단 근거: 경기 가평 설악면 전원형, 청평역 셔틀 운행, 서울에서 차로 약 40분(보도)"
    },
    "sources": [
      {
        "label": "청심빌리지 공식 홈페이지 (csvillage.com, 2026-12-02 확인)",
        "url": "http://www.csvillage.com/"
      },
      {
        "label": "헬스케어헤럴드 '전호재의 노인복지주택 이야기 17. 청심빌리지'(2025-08-13)",
        "url": "https://www.healthcareherald.co.kr/news/articleView.html?idxno=54641"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "전원형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": 9000,
      "kitchenInUnit": true,
      "alternatives": [
        "매주 1회 스페셜 메뉴",
        "장수건강식단"
      ],
      "note": "1일 3식 · 의무식 월 60식 54만원, 나머지는 실제 식수 · 전문 영양사 식단"
    },
    "scale": {
      "households": 155,
      "floors": "",
      "builtYear": null,
      "note": "22평형(실 10평) 113실 · 34평형(실 15평) 40실"
    },
    "community": [
      "카페 (Noblesse)",
      "헬스장",
      "사우나 (온탕·냉탕·한증막)",
      "탁구장 (로봇 탁구)",
      "당구장",
      "대강당 (그랜드홀)",
      "건강쉼터 (자동 안마기)",
      "파크골프장",
      "미네랄 찜질방",
      "서예실",
      "게스트룸 (유료)",
      "우리은행 지점·ATM"
    ],
    "medical": {
      "inHouse": "간호사 상주(주간) · 의료진 방문 1:1 건강상담 · 400여 평 재활센터 (HJ매그놀리아국제병원)",
      "nurse24": true,
      "generalHospital": {
        "name": "HJ매그놀리아국제병원 (양·한방 협진, 24시간 응급실)",
        "distance": "단지 인접",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "",
        "walkMinutes": null
      },
      "busStop": "7000·7001·7002 버스 (잠실 ↔ 설악·청심빌리지), 서울 강남에서 차로 약 40분",
      "shuttle": {
        "available": true,
        "route": "생활 차량 (쇼핑 등)",
        "freq": "하루 4회"
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "청평호반, 신선봉 데크 둘레길, 덩굴장미공원",
      "farm": true,
      "note": "효정루·청풍미화정원·황토 맨발청춘로드, 봄~가을 텃밭"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "단지 내 요양시설은 없음 · HJ매그놀리아국제병원 응급대응·재활 연계",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입주비용 (식비 90식 기준)",
        "head": [
          "평형·계약",
          "보증금",
          "월 생활비",
          "식비",
          "공과금",
          "월 합계"
        ],
        "rows": [
          [
            "22평 · 1개월",
            "없음",
            "145만",
            "81만",
            "10만",
            "1인 236만 / 2인 337만"
          ],
          [
            "22평 · 1~3년",
            "1억원",
            "121만",
            "81만",
            "10만",
            "1인 212만 / 2인 313만"
          ],
          [
            "34평 · 1개월",
            "없음",
            "200만 (2인)",
            "162만 (2인)",
            "15만",
            "2인 377만"
          ],
          [
            "34평 · 1~3년",
            "2억원",
            "178만 (2인)",
            "162만 (2인)",
            "15만",
            "2인 355만"
          ]
        ],
        "notes": [
          "식사 1식 9,000원 · 의무식 월 60식(54만원), 나머지는 실제 먹은 만큼 (표는 1인 90식 81만원 기준)",
          "부부 입주 시 생활비 1인 추가 월 20만원",
          "계약기간 중 입주금 인상 없음 · 관리비는 물가에 따라 조정",
          "보증금은 계약 해지·사망 시 전액 환불 (개인 사유 중도 퇴소는 1~4년 차등 위약금)",
          "계약금 입주금의 10%, 입주 시 잔금 90%",
          "객실 비치: TV·에어컨·냉장고·세탁기·인덕션(1구)·와이파이 / 침대·이불 렌탈 각 월 2만원"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/gyeonggi-005.jpg",
      "note": "청심빌리지 정류장 기준"
    },
    "built": {
      "when": "",
      "kind": "확인 중"
    }
  },
  {
    "id": "gyeonggi-006",
    "name": "백운호수 푸르지오 숲속의 아침",
    "region": "경기",
    "district": "의왕시",
    "address": "경기도 의왕시 백운중앙로1길 10",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/gyeonggi-006-1.jpg",
        "alt": "실내수영장 (25m)"
      },
      {
        "src": "images/fac/gyeonggi-006-2.jpg",
        "alt": "아워홈 수라간 식당"
      },
      {
        "src": "images/fac/gyeonggi-006-3.jpg",
        "alt": "스위트 세대 거실"
      },
      {
        "src": "images/fac/gyeonggi-006-4.jpg",
        "alt": "달빛서가 (도서관)"
      },
      {
        "src": "images/fac/gyeonggi-006-5.jpg",
        "alt": "골프클럽 (스크린 타석)"
      }
    ],
    "summary": "백운호수·바라산 자락 리조트급 임대형 노인복지주택(스위트 536세대, 2025년 11월 말 입주 시작). 대우건설 시공·엠디엠 시행·엠포레 운영. 1만 1,000㎡ '클럽 포시즌' 커뮤니티, 아워홈 식사(월 30식), 24시간 건강관리센터가 생활비에 포함됩니다.",
    "tags": [
      "임대형 노인복지주택 (2년)",
      "생활비에 월 30식 포함",
      "1만 1,000㎡ 클럽 포시즌",
      "실내·실외 수영장",
      "24시간 건강관리센터",
      "인덕원역·판교역 셔틀",
      "전세권 설정",
      "연령 상한 없음"
    ],
    "prices": [
      {
        "area": "61타입 (공급 25평)",
        "deposit": 54500,
        "monthly": 190,
        "meal": 0,
        "includes": [
          "식사 월 30식",
          "하우스키핑·런드리",
          "컨시어지",
          "셔틀버스",
          "24시간 간호사",
          "연 1회 대학병원 검진",
          "커뮤니티 이용"
        ],
        "note": "2인 월 260만원",
        "monthly2": 260,
        "mon1": 190,
        "mon2": 260
      },
      {
        "area": "84타입 (공급 34평)",
        "deposit": 68300,
        "monthly": 250,
        "meal": 0,
        "includes": [],
        "note": "2인 월 320만원",
        "monthly2": 320,
        "mon1": 250,
        "mon2": 320
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "입주지정기간 만료일 기준 만 60세 이상, 단독 취사 등 독립생활 가능 (부부는 한 분만 60세 이상이면 가능) · 법률혼 배우자·부양 중인 자녀·손자녀 동반 가능 (나이 기준은 모집공고 확인) · 신규 입주 연령 상한 없음 · 건강 평가 후 입주 · 같은 단지 오피스텔 842실은 연령 제한 없음"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "설정가능",
        "rank": "공식 안내: 보증금은 전세권 설정으로 보호 — 다만 기업 소유 임대형이라 설정 조건(순위·비용 부담)과 전입신고·확정일자, 보증금 반환 보증(신탁·보증보험) 적용 여부를 계약 전 꼭 확인"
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
        "penalty": "계약기간 2년 · 의무거주 2년"
      },
      "checkedAt": "2026-12-03",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "엠디엠(MDM)그룹",
      "builder": "대우건설 (푸르지오)",
      "builtYear": 2025,
      "operator": "엠포레(M-Foret, 엠디엠그룹 자회사)",
      "operatingSince": 2025,
      "otherSites": null,
      "registered": {
        "status": "있음",
        "authority": "임대형 노인복지주택 '스위트' (경기도 의왕시)"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-03"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "24시간 건강관리센터 (간호사 상주)",
      "programs": [
        "50여 개 문화 프로그램",
        "동호회 활동 지원",
        "시즌별 행사"
      ],
      "list": [
        "컨시어지·24시간 보안 (택배·택시 호출·시설 안내)",
        "하우스키핑 주 2회 (요일 선택)",
        "런드리 (화·금 수거·배송)",
        "룸서비스",
        "입주민 전용 셔틀 (인덕원역·판교역)",
        "24시간 응급 대응·심리상담",
        "연 1회 대학병원 연계 건강검진",
        "문화·트레킹 프로그램"
      ],
      "shuttle": true
    },
    "trial": {
      "available": true,
      "options": [
        "가계약 시 무료 체험숙박"
      ],
      "price": "무료 (가계약 시)",
      "note": "가계약 시 무료로 체험 숙박 가능 (공식 Q&A). 예약·일정은 상담으로 안내"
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
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [
        {
          "label": "롯데프리미엄아울렛 타임빌라스 의왕",
          "dist": "인접"
        },
        {
          "label": "이마트·CGV",
          "dist": "인근"
        },
        {
          "label": "백운호수 생태탐방로·카페거리",
          "dist": "인접"
        },
        {
          "label": "천주교 청계성당·포일성당",
          "dist": "차량 이동권"
        },
        {
          "label": "지역 교회 (등대교회 등)·사찰",
          "dist": "차량 이동권"
        }
      ],
      "note": "전원형 호숫가 환경과 아울렛·대형마트·영화관 등 도심 편의를 함께 누리는 입지"
    },
    "sources": [
      {
        "label": "백운호수 푸르지오 숲속의 아침 스위트 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "백운호수 푸르지오 숲속의 아침 스위트 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "백운호수 푸르지오 숲속의 아침 공식 홈페이지 (baekwoonlakeprugio.co.kr, 2026-12-02 확인)",
        "url": "https://baekwoonlakeprugio.co.kr/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 30,
      "mandatoryUnit": "식/월",
      "perMeal": 13000,
      "kitchenInUnit": true,
      "alternatives": [
        "247 OURFIT 저속노화 식단 · 저염 건강식",
        "세대 내 주방 직접 취사 (인덕션·전기오븐)",
        "인더박스 간편식 · 폴바셋 카페",
        "백운호수 카페거리·음식점",
        "롯데프리미엄아울렛 타임빌라스 의왕 F&B",
        "프라이빗 파티룸"
      ],
      "note": "아워홈 운영 수라간(1·2단지) · 전담 영양사 저염 건강식단 · 의무식 1인 월 30식(1일 1식)이 생활비에 포함, 1식 약 12,000~13,000원 (시점·호실별 변동) · 2단지는 저당·저염 맞춤 건강식"
    },
    "scale": {
      "households": 536,
      "floors": "지하 6층 ~ 지상 16층, 13개 동 (단지 전체 1,378가구)",
      "builtYear": 2025,
      "note": "스위트(노인복지주택) 1단지 325세대 + 2단지 211세대 · 전용 61㎡·84㎡ · 같은 단지 연령 제한 없는 주거형 오피스텔 842실 별도 (세대공존형) · 2025년 11월 말부터 순차 입주"
    },
    "community": [
      "클럽 포시즌 (입주민 전용 약 1만 1,000㎡)",
      "실내수영장 (25m)",
      "실외 썬큰 수영장",
      "아쿠아 키즈존",
      "호텔식 스파·사우나",
      "피트니스·GX·스피닝·기구 필라테스",
      "골프클럽 (스크린·파크골프룸)",
      "시네마룸",
      "당구·탁구·바둑",
      "강의실·아카데미룸·올데이클래스",
      "음악실",
      "달빛서가 (북카페·도서관)",
      "쿠킹룸",
      "누리마당 (체육관)",
      "폴바셋 카페",
      "바디케어센터",
      "게스트룸"
    ],
    "medical": {
      "inHouse": "단지 내 입점 병원 없음 · 24시간 건강관리센터(의료센터): 건강검진, 24시간 응급 대응, 건강증진 프로그램, 심리상담, 생활습관질환 관리",
      "nurse24": true,
      "generalHospital": {
        "name": "한림대학교성심병원 (셔틀 정차) · 안양샘병원 (차량) · 백운밸리 250병상 의왕종합병원 (유치 발표·예정)",
        "distance": "차량 이동권",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "도보권 역 없음 — 4호선 인덕원역 (셔틀) · 신분당선 판교역 (셔틀) · 월곶~판교선 청계역 (예정) · 위례과천선 연장 추진",
        "walkMinutes": null
      },
      "busStop": "백운밸리·백운중앙로 정류장 — 의왕 시내·마을버스 (05-1번 등)로 인덕원역·의왕역·안양 방면 · 과천·판교·분당·안양 10분대, 강남 20분대",
      "shuttle": {
        "available": true,
        "route": "인덕원역 노선 (롯데아울렛·청계동 주민센터·한림대병원 정차) · 판교역 노선",
        "freq": "평일 운행 (주말·공휴일 휴무)"
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "백운호수 공원·3km 둘레길, 바라산 자연휴양림, 의왕무민공원",
      "farm": null,
      "note": "백운호수·바라산 자연휴양림이 감싼 숲세권·호수세권 — 백운호수 생태탐방로·둘레길 산책과 트레킹"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "단지 내 입소형 너싱홈(요양원) 없음 — 자립형 노인복지주택",
      "inHouseCare": false,
      "inHouseCareNote": "단지 자체 24시간 중증 간병·집중 요양은 없음. 장기요양등급을 받으면 외부 재가장기요양기관 방문요양을 세대에서 이용 가능, 중증 단계는 외부 요양시설로 이동",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "보증금·월 생활비 (식사 월 30식 포함)",
        "head": [
          "타입",
          "보증금",
          "생활비 1인",
          "생활비 2인"
        ],
        "rows": [
          [
            "61타입 (25평)",
            "5억 4,500만원부터",
            "190만원",
            "260만원"
          ],
          [
            "84타입 (34평)",
            "6억 8,300만원부터",
            "250만원",
            "320만원"
          ]
        ],
        "notes": [
          "생활비 포함: 365 건강식단(1인 월 30식)·저속노화식·셰프 식단, 하우스키핑(주 2회)·런드리(화·금), 컨시어지, 전용 셔틀버스, 전문간호사 24시간 상주·응급 대응, 대학병원 건강검진 연 1회, 커뮤니티 시설, 50여 개 프로그램",
          "계약기간 2년 · 의무거주 2년 · 보증금은 전세권 설정으로 보호",
          "14일 넘게 집을 비우면 초과일부터 식사비(1식 1만 3,000원) 감면(연 최대 60일)",
          "생활비는 매월 1일 자동이체 선납(카드 결제 불가)",
          "게스트룸: 1단지 평일 12만원·주말 15만원 / 2단지 평일 15만원·주말 18만원 (1박)",
          "항목별 정리 자료(2026-12): 보증금은 평형·동·호수에 따라 약 5억 7,000만~9억원대 (예: 1단지 1인 약 7억 9,600만원) — 현재 남은 호실의 보증금은 상담 시 확인하세요.",
          "부가가치세, 세대별 공과금, 추가 식사, 유료 선택 서비스는 별도입니다.",
          "항목별 정리 자료(2026-12): 보증금은 평형·동·호수에 따라 약 5억 7,000만~9억원대 (예: 1단지 1인 약 7억 9,600만원) — 현재 남은 호실의 보증금은 상담 시 확인하세요.",
          "부가가치세, 세대별 공과금, 추가 식사, 유료 선택 서비스는 별도입니다.",
          "항목별 정리 자료(2026-12): 보증금은 평형·동·호수에 따라 약 5억 7,000만~9억원대 (예: 1단지 1인 약 7억 9,600만원) — 현재 남은 호실의 보증금은 상담 시 확인하세요.",
          "부가가치세, 세대별 공과금, 추가 식사, 유료 선택 서비스는 별도입니다.",
          "항목별 정리 자료(2026-12): 보증금은 평형·동·호수에 따라 약 5억 7,000만~9억원대 (예: 1단지 1인 약 7억 9,600만원) — 현재 남은 호실의 보증금은 상담 시 확인하세요.",
          "부가가치세, 세대별 공과금, 추가 식사, 유료 선택 서비스는 별도입니다.",
          "항목별 정리 자료(2026-12): 보증금은 평형·동·호수에 따라 약 5억 7,000만~9억원대 (예: 1단지 1인 약 7억 9,600만원) — 현재 남은 호실의 보증금은 상담 시 확인하세요.",
          "부가가치세, 세대별 공과금, 추가 식사, 유료 선택 서비스는 별도입니다.",
          "항목별 정리 자료(2026-12): 보증금은 평형·동·호수에 따라 약 5억 7,000만~9억원대 (예: 1단지 1인 약 7억 9,600만원) — 현재 남은 호실의 보증금은 상담 시 확인하세요.",
          "부가가치세, 세대별 공과금, 추가 식사, 유료 선택 서비스는 별도입니다."
        ]
      },
      {
        "title": "주거 타입",
        "head": [
          "타입",
          "전용면적",
          "1단지",
          "2단지"
        ],
        "rows": [
          [
            "61A",
            "61.30㎡",
            "79세대",
            "45세대"
          ],
          [
            "61B",
            "61.99㎡",
            "15세대",
            "15세대"
          ],
          [
            "61C",
            "61.98㎡",
            "15세대",
            "-"
          ],
          [
            "84A",
            "84.92㎡",
            "154세대",
            "121세대"
          ],
          [
            "84B",
            "84.84㎡",
            "31세대",
            "15세대"
          ],
          [
            "84C",
            "84.42㎡",
            "31세대",
            "15세대"
          ]
        ],
        "notes": [
          "기본 제공: 붙박이장, 전기오븐, 인덕션 3구, 세탁기·건조기, 김치냉장고·냉장고, 천장형 에어컨",
          "안전 설계: 무단차, 안전유도등, 비상콜버튼, 욕실 안전바, 논슬립 타일"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2025년 10월",
      "kind": "준공 (11월 입주)"
    }
  },
  {
    "id": "incheon-001",
    "name": "더 시그넘하우스 청라",
    "region": "인천",
    "district": "서구",
    "address": "인천광역시 서해구 담지로 60",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/incheon-001-1.jpg",
        "alt": "더 시그넘하우스 청라 외관"
      },
      {
        "src": "images/fac/incheon-001-2.jpg",
        "alt": "로비 라운지"
      },
      {
        "src": "images/fac/incheon-001-3.jpg",
        "alt": "식당"
      },
      {
        "src": "images/fac/incheon-001-4.jpg",
        "alt": "피트니스"
      },
      {
        "src": "images/fac/incheon-001-5.jpg",
        "alt": "실내 골프연습장"
      }
    ],
    "summary": "2024년 1월 문을 연 청라 프리미엄 시니어 주거. 건강 상태에 따라 일반세대와 프리미엄 케어 세대(요양원 입소 전 단계)를 고를 수 있습니다.",
    "tags": [
      "임대형(4년 계약)",
      "한 달 살이 체험숙박",
      "프리미엄 케어 세대",
      "청라한의원·건강센터",
      "단차 없는 바닥"
    ],
    "prices": [
      {
        "area": "A1타입 (전용 11.5평)",
        "deposit": 33500,
        "monthly": 141,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 171만 1,000원",
        "monthly2": 171,
        "mon1": 141,
        "mon2": 171
      },
      {
        "area": "AA타입 (전용 23.2평)",
        "deposit": 67000,
        "monthly": 282,
        "meal": 0,
        "includes": [],
        "note": "",
        "mon1": 282
      },
      {
        "area": "B1타입 (전용 14.2평)",
        "deposit": 43400,
        "monthly": 174,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 203만 5,000원",
        "monthly2": 204,
        "mon1": 174,
        "mon2": 204
      },
      {
        "area": "B2타입 (전용 15.5평)",
        "deposit": 48200,
        "monthly": 190,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 219만 7,000원",
        "monthly2": 220,
        "mon1": 190,
        "mon2": 220
      },
      {
        "area": "C타입 (전용 16.1평)",
        "deposit": 49100,
        "monthly": 197,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 226만 5,000원",
        "monthly2": 227,
        "mon1": 197,
        "mon2": 227
      },
      {
        "area": "D타입 (전용 23.2평)",
        "deposit": 73200,
        "monthly": 315,
        "meal": 0,
        "includes": [],
        "note": "",
        "mon1": 315
      },
      {
        "area": "E타입 (전용 24평)",
        "deposit": 73200,
        "monthly": 325,
        "meal": 0,
        "includes": [],
        "note": "",
        "mon1": 325
      },
      {
        "area": "F타입 (전용 31평)",
        "deposit": 90000,
        "monthly": 411,
        "meal": 0,
        "includes": [],
        "note": "",
        "mon1": 411
      },
      {
        "area": "G타입 (전용 16평)",
        "deposit": 46400,
        "monthly": 195,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 225만 2,000원",
        "monthly2": 225,
        "mon1": 195,
        "mon2": 225
      },
      {
        "area": "H타입 (전용 18.7평)",
        "deposit": 54300,
        "monthly": 228,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 258만 4,000원",
        "monthly2": 258,
        "mon1": 228,
        "mon2": 258
      },
      {
        "area": "I타입 (전용 17.3평)",
        "deposit": 51000,
        "monthly": 211,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 240만 8,000원",
        "monthly2": 241,
        "mon1": 211,
        "mon2": 241
      },
      {
        "area": "J타입 (전용 34.4평)",
        "deposit": 99000,
        "monthly": 452,
        "meal": 0,
        "includes": [],
        "note": "",
        "mon1": 452
      },
      {
        "area": "PH타입 (전용 46.5평)",
        "deposit": 177000,
        "monthly": 679,
        "meal": 0,
        "includes": [],
        "note": "",
        "mon1": 679
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상(부부는 한 분만 60세 이상이면 가능). 건강 평가 후 일반세대 또는 프리미엄 세대로 입주"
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
        "penalty": "계약기간 4년 · 의무거주 2년"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "LTS그룹 계열 운영사(법인명 확인 중)",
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
      "programs": [
        "탁구",
        "요가",
        "파크골프",
        "낙상방지",
        "슬로우조깅",
        "미술",
        "서예·캘리그라피",
        "난타",
        "합창단",
        "노래교실",
        "라인댄스",
        "스마트폰 활용",
        "세대통합 프로그램"
      ],
      "list": [
        "의료기관 연계·건강검진 송영",
        "장기요양등급 신청·의사소견서 지원",
        "식사 룸서비스",
        "게스트룸",
        "외출·외박 자유(10일 이상 부재 시 식비 공제)",
        "가전 기본 제공(붙박이장·냉장고·세탁기·인덕션·비데)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": true,
      "options": [
        "한 달 살이 체험숙박"
      ],
      "price": "상담 시 안내"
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 인천 서구 청라국제도시(신도시). 청라역 거리 미확인"
    },
    "sources": [
      {
        "label": "더 시그넘하우스 청라 공식 홈페이지 (cheongna.signumhaus.com, 2026-12-01 확인)",
        "url": "https://cheongna.signumhaus.com/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": true,
      "alternatives": [
        "룸서비스(세대 내 식사 배달·픽업)"
      ],
      "note": "1인 월 60식 의무식(보도) · 직영 식당, 화학조미료 없는 저염 웰빙식단 · 10일 이상 부재 시 식비 공제"
    },
    "scale": {
      "households": 131,
      "floors": "지하3층~지상9층",
      "builtYear": 2024,
      "note": "일반 104세대(독립생활형) + 프리미엄 27세대(생활보조 일부 제공)"
    },
    "community": [
      "사우나",
      "당구장",
      "탁구장",
      "실내 골프연습장",
      "라운지",
      "식당",
      "세미나실",
      "피트니스",
      "강당",
      "명상실",
      "건강센터",
      "청라한의원"
    ],
    "medical": {
      "inHouse": "1층 건강센터 · 청라한의원",
      "nurse24": null,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "공항철도 청라국제도시역·7호선 석남역 (버스 환승)",
        "walkMinutes": null
      },
      "busStop": "43번(청라고등학교), 702번, 간선 70번, 17번",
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
      "nursingHome": false,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "프리미엄 케어 세대(1인 월 100만원 추가): 투약·복약지도, 활력징후 모니터링, 병원 진료 연계·송영, 장기요양등급 신청 지원, 요양보호사·주간보호센터 연계, 주 3회 청소, 치매 예방 프로그램",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "일반세대 보증금·일반관리비",
        "head": [
          "타입",
          "계약/전용(평)",
          "보증금",
          "관리비 1인",
          "관리비 2인"
        ],
        "rows": [
          [
            "A1",
            "21.6 / 11.5",
            "3억 3,500만원",
            "141만 1,000원",
            "171만 1,000원"
          ],
          [
            "AA",
            "43.6 / 23.2",
            "6억 7,000만원",
            "282만 2,000원",
            "-"
          ],
          [
            "B1",
            "26.7 / 14.2",
            "4억 3,400만원",
            "173만 5,000원",
            "203만 5,000원"
          ],
          [
            "B2",
            "29.3 / 15.5",
            "4억 8,200만원",
            "189만 7,000원",
            "219만 7,000원"
          ],
          [
            "C",
            "30.3 / 16.1",
            "4억 9,100만원",
            "196만 5,000원",
            "226만 5,000원"
          ],
          [
            "D",
            "43.7 / 23.2",
            "7억 3,200만원",
            "315만 1,000원",
            "-"
          ],
          [
            "E",
            "45.2 / 24",
            "7억 3,200만원",
            "324만 7,000원",
            "-"
          ],
          [
            "F",
            "58.4 / 31",
            "9억원",
            "410만 5,000원",
            "-"
          ],
          [
            "G",
            "30.1 / 16",
            "4억 6,400만원",
            "195만 2,000원",
            "225만 2,000원"
          ],
          [
            "H",
            "35.2 / 18.7",
            "5억 4,300만원",
            "228만 4,000원",
            "258만 4,000원"
          ],
          [
            "I",
            "32.5 / 17.3",
            "5억 1,000만원",
            "210만 8,000원",
            "240만 8,000원"
          ],
          [
            "J",
            "64.8 / 34.4",
            "9억 9,000만원",
            "451만 7,000원",
            "-"
          ],
          [
            "PH",
            "87.6 / 46.5",
            "17억 7,000만원",
            "678만 5,000원",
            "-"
          ]
        ],
        "notes": [
          "D·E·F·J·PH·AA 타입은 공식 표에 관리비가 한 칸만 표기됨",
          "계약기간 4년 · 의무거주 2년",
          "프리미엄 세대: 일반 세대 비용 + 프리미엄 케어 1인 100만원 / 2인 150만원"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2024년 1월",
      "kind": "개원"
    }
  },
  {
    "id": "incheon-002",
    "name": "마리스텔라",
    "region": "인천",
    "district": "서해구 (옛 서구)",
    "address": "인천광역시 서해구 심곡로100번길 31",
    "geo": {
      "lat": 37.542265,
      "lng": 126.685173
    },
    "type": "임대형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [
      {
        "src": "images/fac/incheon-002-1.jpg",
        "alt": "마리스텔라 전경"
      },
      {
        "src": "images/fac/incheon-002-2.jpg",
        "alt": "국제성모병원·성모요양원과 한 단지"
      },
      {
        "src": "images/fac/incheon-002-3.jpg",
        "alt": "입소자 전용 식당"
      },
      {
        "src": "images/fac/incheon-002-4.jpg",
        "alt": "로비 라운지"
      },
      {
        "src": "images/fac/incheon-002-5.jpg",
        "alt": "성당 (매일 미사)"
      },
      {
        "src": "images/fac/incheon-002-6.jpg",
        "alt": "A타입 침실"
      },
      {
        "src": "images/fac/incheon-002-7.jpg",
        "alt": "B타입 거실"
      },
      {
        "src": "images/fac/incheon-002-8.jpg",
        "alt": "100세 건강센터"
      },
      {
        "src": "images/fac/incheon-002-9.jpg",
        "alt": "사우나"
      },
      {
        "src": "images/fac/incheon-002-10.jpg",
        "alt": "게이트볼장"
      },
      {
        "src": "images/fac/incheon-002-11.jpg",
        "alt": "케어가든"
      },
      {
        "src": "images/fac/incheon-002-12.jpg",
        "alt": "천마산 산책로"
      },
      {
        "src": "images/fac/incheon-002-13.jpg",
        "alt": "당구장"
      }
    ],
    "summary": "인천가톨릭학원이 운영하는 노인복지주택(264세대). 국제성모병원까지 걸어서 가고, 같은 단지에 성모요양원이 있습니다. 매일 미사가 있는 가톨릭 신앙 공동체이며 종교와 관계없이 입소 상담이 가능합니다.",
    "tags": [
      "국제성모병원 도보",
      "단지 내 성모요양원",
      "의무식 월 45식 (1식 8,400원)",
      "3년 계약",
      "매일 미사·성당"
    ],
    "prices": [
      {
        "area": "A타입 24평형 (77.77㎡)",
        "deposit": 25000,
        "monthly": 142,
        "meal": 38,
        "includes": [
          "세대 청소",
          "부대시설 이용",
          "공용시설 관리"
        ],
        "note": "월 합계 1인 179만 8,500원 / 2인 240만 9,800원 (임대료 34만 6,500원 포함)",
        "monthly2": 241,
        "mon1": 180,
        "mon2": 241
      },
      {
        "area": "B타입 35평형 (117.95㎡)",
        "deposit": 36400,
        "monthly": 209,
        "meal": 38,
        "includes": [],
        "note": "월 합계 1인 246만 5,100원 / 2인 311만 3,800원 (임대료 48만 5,100원 포함)",
        "monthly2": 311,
        "mon1": 247,
        "mon2": 311
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상 (부부는 한 분만 60세 이상이면 가능), 독립생활 가능 · 입소 전 문진·활동성·우울·치매 검사, 계약 후 건강검진"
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
        "penalty": "위약금 보증금의 5% (2년 이상 거주 시 면제) · 계약기간 3년"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "마리스텔라 공식 홈페이지 (marisstella.or.kr, 2026-12-02 확인)"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "",
      "builtYear": null,
      "operator": "학교법인 인천가톨릭학원",
      "operatingSince": null,
      "otherSites": null,
      "registered": {
        "status": "확인중",
        "authority": ""
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-02"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [
        "로비 음악회",
        "웃음 교실 (치매 예방)",
        "가곡 교실",
        "라인댄스",
        "계절 나들이",
        "명절·어버이날·송년 행사",
        "전문가 초빙 강연"
      ],
      "list": [
        "세대 청소",
        "간호실 건강 상담",
        "백화점·마트·병원 정기 셔틀",
        "안내데스크·우편물실"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "체험 숙박은 공식 홈페이지에 안내가 없어 상담 시 확인"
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [
        {
          "label": "국제성모병원",
          "dist": "단지 내 도보"
        },
        {
          "label": "서해구청역 (인천 2호선)",
          "dist": "도보·버스"
        }
      ],
      "note": "인천 서해구 심곡동, 병원·요양원과 한 단지"
    },
    "sources": [
      {
        "label": "마리스텔라 공식 홈페이지 (marisstella.or.kr, 2026-12-02 확인)",
        "url": "https://www.marisstella.or.kr/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 45,
      "mandatoryUnit": "식/월",
      "perMeal": 8400,
      "kitchenInUnit": true,
      "alternatives": [],
      "note": "1층 입소자 전용 식당 · 의무식 월 45식(1인 37만 8,000원)"
    },
    "scale": {
      "households": 264,
      "floors": "3개 동, 지하 5층~지상 12층",
      "builtYear": null,
      "note": "A타입 24평형(77.77㎡) 220세대 · B타입 35평형(117.95㎡) 44세대 · 동향/동남향/서남향"
    },
    "community": [
      "성당 (매일 미사)",
      "입소자 전용 식당",
      "100세 건강센터",
      "사우나·찜질방",
      "당구장",
      "탁구장",
      "대강당",
      "노래방",
      "음악실",
      "취미동호회실",
      "다목적실",
      "게이트볼장",
      "케어가든",
      "층별 데이룸"
    ],
    "medical": {
      "inHouse": "1층 간호실 · 100세 건강센터 (맞춤 운동 프로그램)",
      "nurse24": null,
      "generalHospital": {
        "name": "가톨릭관동대학교 국제성모병원",
        "distance": "같은 단지, 도보",
        "minutes": 3
      }
    },
    "transport": {
      "subway": {
        "name": "인천 2호선 서해구청역 2번 출구 (도보 또는 594번)",
        "walkMinutes": null
      },
      "busStop": "국제성모병원 정류장 93·594·595번, 심곡초 1번, 서해구청 13·70·800번",
      "shuttle": {
        "available": true,
        "route": "백화점·마트·병원 정기 셔틀",
        "freq": "정기 운행"
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "천마산 등산로와 이어진 산책로·둘레길",
      "farm": null,
      "note": "케어가든·게이트볼장"
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "같은 단지 성모요양원 (지상 1~3층, 인천가톨릭학원 운영)",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": [
        {
          "name": "성모요양원",
          "type": "요양원",
          "distance": "단지 내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입소보증금 (2025.3.1 기준, 3년 계약)",
        "head": [
          "타입",
          "입소보증금",
          "계약금 (10%)",
          "잔금",
          "세대"
        ],
        "rows": [
          [
            "A타입 24평형",
            "2억 5,000만원",
            "2,500만원",
            "2억 2,500만원",
            "220세대 · 동/동남/서남향"
          ],
          [
            "B타입 35평형",
            "3억 6,400만원",
            "3,640만원",
            "3억 2,760만원",
            "44세대 · 동남향"
          ]
        ],
        "notes": [
          "위약금은 보증금의 5%, 계약기간의 2/3(2년) 이상 살면 면제",
          "계약 체결 후 계약금은 반환되지 않음",
          "보증금은 물가 상승률 등을 고려해 인상될 수 있음"
        ]
      },
      {
        "title": "월 기본 생활비 (2026.3.1 기준)",
        "head": [
          "타입",
          "인원",
          "월 임대료",
          "월 생활비",
          "식사비 (45식)",
          "합계"
        ],
        "groupFirst": true,
        "rows": [
          [
            "A타입 24평형",
            "1인",
            "34만 6,500원",
            "107만 4,000원",
            "37만 8,000원",
            "179만 8,500원"
          ],
          [
            "A타입 24평형",
            "2인",
            "34만 6,500원",
            "130만 7,300원",
            "75만 6,000원",
            "240만 9,800원"
          ],
          [
            "B타입 35평형",
            "1인",
            "48만 5,100원",
            "160만 2,000원",
            "37만 8,000원",
            "246만 5,100원"
          ],
          [
            "B타입 35평형",
            "2인",
            "48만 5,100원",
            "187만 2,700원",
            "75만 6,000원",
            "311만 3,800원"
          ]
        ],
        "notes": [
          "월 생활비 포함: 부대시설 사용료, 세대별 청소 서비스, 공용시설 관리비",
          "의무식 월 45식 · 초과 시 1식 8,400원 · 45식 미만이어도 의무식 비용 부과",
          "전기·수도·급탕·난방은 사용량만큼 별도",
          "월 임대료·식사비는 부가세 포함"
        ]
      }
    ],
    "notice": "",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/incheon-002.jpg",
      "note": ""
    },
    "built": {
      "when": "",
      "kind": "확인 중"
    }
  },
  {
    "geo": {
      "lat": 37.4795,
      "lng": 127.14429
    },
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-101-1.jpg",
        "alt": "위례 심포니아 외관"
      },
      {
        "src": "images/fac/seoul-101-2.jpg",
        "alt": "레스토랑 (삼성웰스토리)"
      },
      {
        "src": "images/fac/seoul-101-3.jpg",
        "alt": "레스토랑과 이어진 선큰 테라스"
      },
      {
        "src": "images/fac/seoul-101-4.jpg",
        "alt": "피트니스 (운동처방사 상주)"
      },
      {
        "src": "images/fac/seoul-101-5.jpg",
        "alt": "GX룸"
      },
      {
        "src": "images/fac/seoul-101-6.jpg",
        "alt": "웰에이징클럽 (북카페)"
      },
      {
        "src": "images/fac/seoul-101-7.jpg",
        "alt": "아트홀·영화관"
      },
      {
        "src": "images/fac/seoul-101-8.jpg",
        "alt": "선큰라운지 (포켓볼)"
      },
      {
        "src": "images/fac/seoul-101-9.jpg",
        "alt": "건강관리센터"
      },
      {
        "src": "images/fac/seoul-101-10.jpg",
        "alt": "세대 거실"
      },
      {
        "src": "images/fac/seoul-101-11.jpg",
        "alt": "세대 침실"
      },
      {
        "src": "images/fac/seoul-101-12.jpg",
        "alt": "세대 주방·식탁"
      }
    ],
    "trial": {
      "available": true,
      "options": [
        "품격스테이 2박 3일~최대 1개월",
        "13평·17평형 선택, 최대 2인"
      ],
      "price": "상담 시 안내",
      "note": "식사·부대시설·프로그램을 실제 생활처럼 이용 · 신청은 상담 전화 1666-9389"
    },
    "mealTrial": {
      "available": true,
      "lunch": true,
      "dinner": null,
      "days": "사전 예약",
      "price": ""
    },
    "reviews": [],
    "featured": true,
    "updatedAt": "2026-12-02",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "id": "seoul-101",
    "name": "위례 심포니아",
    "region": "서울",
    "district": "송파구",
    "address": "서울특별시 송파구 위례순환로 377 (장지동 891)",
    "status": "운영중",
    "openPlanned": "2025-05",
    "type": "임대형",
    "locationType": "도심형",
    "category": [
      "액티브시니어형"
    ],
    "summary": "송파구 첫 도심형 시니어 레지던스(2025년 5월 입주 시작). 삼성웰스토리 식사(월 50식 의무), 간호사·운동처방사 상주, 위례 휴먼링 산책로와 바로 이어집니다. 2박 3일~1개월 숙박체험 '품격스테이'를 운영합니다.",
    "tags": [
      "의무식 월 50식 (1식 1만 2천원)",
      "숙박체험 2박 3일~1개월",
      "보증금 20% 2년 유예",
      "생활비 최대 10% 할인",
      "전세권 설정 가능"
    ],
    "prices": [
      {
        "area": "13평 1.5룸 (계약 28평)",
        "deposit": 45000,
        "monthly": 150,
        "meal": 60,
        "includes": [
          "주 2회 세대 청소",
          "전담 복지사",
          "건강관리센터",
          "커뮤니티 이용"
        ],
        "note": "2인 관리비 170만원 · 식비 1인 월 50식 60만원 별도",
        "monthly2": 170,
        "mon1": 210,
        "mon2": 290
      },
      {
        "area": "17평 2룸 (계약 40평)",
        "deposit": 70500,
        "monthly": 180,
        "meal": 60,
        "includes": [],
        "note": "2인 관리비 200만원 · 보증금 유예 대상 제외(보도)",
        "monthly2": 200,
        "mon1": 240,
        "mon2": 320
      },
      {
        "area": "26평 2룸·화장실 2 (계약 56평)",
        "deposit": 88000,
        "monthly": 250,
        "meal": 60,
        "includes": [],
        "note": "1·2인 관리비 동일 250만원",
        "monthly2": 250,
        "mon1": 310,
        "mon2": 370
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상, 독립 주거생활 가능 · 배우자 나이 무관 · 부양 중인 24세 미만 자녀·손자녀 동반 가능 · 계약금 10%, 입주 시 잔금 90%"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "설정가능",
        "rank": "1순위 (원하면 호실에 설정)"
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
        "penalty": "의무거주 2년 후 위약금 없이 보증금 전액 반환 · 운영사(한미글로벌디앤아이) 명의 보증금 반환 확약서 발급 · 4년간 보증금 동결"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "위례 심포니아 공식 홈페이지 (symponia.co.kr, 2026-12-02 확인)"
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
      "programs": [
        "필라테스·스트레칭·근력·댄스 GX",
        "문화 특강·영화 상영",
        "미술·창작 프로그램",
        "평생학습"
      ],
      "list": [
        "주 2회 세대 청소",
        "24시간 프런트·보안팀",
        "전담 복지사 생활 지원",
        "간호사 건강관리·병원 진료 연계",
        "응급호출벨·무동작 감지센서",
        "룸서비스"
      ],
      "shuttle": null
    },
    "community": [
      "레스토랑·가족실 3개",
      "피트니스 (운동처방사 상주)",
      "GX룸",
      "스크린골프",
      "탁구장 (로봇 탁구)",
      "당구장",
      "사우나",
      "아트홀·영화관",
      "웰에이징클럽 (북카페)",
      "아뜰리에",
      "평생학습실",
      "게임룸",
      "세로토닌룸",
      "게스트룸",
      "세대 창고·코인세탁실"
    ],
    "scale": {
      "households": 102,
      "floors": "지하 4층~지상 9층 1개 동",
      "builtYear": 2025,
      "note": "실사용 13평(1.5룸)·17평(2룸)·26평(2룸·화장실 2) · 같은 건물 저층부 어린이집"
    },
    "meal": {
      "mandatory": 50,
      "mandatoryUnit": "식/월",
      "perMeal": 12000,
      "kitchenInUnit": true,
      "alternatives": [
        "저염식·알레르기 대체식",
        "룸서비스 (컨디션 저하 시)",
        "가족실·연회식"
      ],
      "note": "삼성웰스토리 운영 · 임상영양사 상주 · 365일 운영 · 매주 '맛식회'에서 입주자와 메뉴 결정 · 추가 1식 1만 2,000원"
    },
    "medical": {
      "inHouse": "건강관리센터 (간호사 평일 주간 상주: 건강상담·혈압·혈당·복약지도·물리치료·방문간호) · 뇌건강센터 · 병원동행·건강검진 연 1회",
      "nurse24": false,
      "generalHospital": {
        "name": "서울세계로병원 (1km) · 삼성서울병원·서울아산병원",
        "distance": "차량 15~20분",
        "minutes": 20
      }
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "요양원·요양병원이 아님 · 상시 간병이 필요한 상태가 되면 계속 거주가 어려울 수 있음",
      "inHouseCare": false,
      "inHouseCareNote": "응급호출벨·무동작 감지센서, 주·야간 응급전담팀 초기 대응",
      "nearby": []
    },
    "transport": {
      "subway": {
        "name": "8호선 장지역 (약 10분) · 복정역·남위례역",
        "walkMinutes": null
      },
      "busStop": "333(선릉·수서)·343(삼성역·삼성서울병원)·440(강남역·양재역)·3217(거여역) 버스, 위례 트램(예정)",
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "위례 휴먼링 4.4km 순환 녹지 바로 연결, 위례호수공원, 남한산성",
      "farm": null,
      "note": "루프탑 가든 '햇살마중'·선큰가든"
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
        "label": "위례 심포니아 공식 홈페이지 (symponia.co.kr, 2026-12-02 확인)",
        "url": "https://symponia.co.kr/"
      },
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
    "group": "main",
    "priceTables": [
      {
        "title": "입주보증금·월 생활비 (혜택 반영가)",
        "head": [
          "타입",
          "입주보증금",
          "관리비 1인",
          "관리비 2인",
          "월 합계 1인*"
        ],
        "rows": [
          [
            "13평 1.5룸 (계약 28평)",
            "4억 5,000만원",
            "150만",
            "170만",
            "210만"
          ],
          [
            "17평 2룸 (계약 40평)",
            "7억 500만원",
            "180만",
            "200만",
            "240만"
          ],
          [
            "26평 2룸·화장실 2 (계약 56평)",
            "8억 8,000만원",
            "250만",
            "250만",
            "310만"
          ]
        ],
        "notes": [
          "* 월 합계 = 일반관리비 + 의무식 50식(1식 1만 2,000원 × 50 = 60만원). 2인은 식비 120만원",
          "보증금 최대 20% 2년 납부 유예와 생활비 최대 10% 할인(2년)을 반영한 금액 · 이사 비용 지원",
          "수도광열비·인터넷·TV·통신비는 사용량만큼 별도",
          "입주 방식: 전세형·월세형·고보증금형 (보도: 13평 월세형 보증금 3억 9,000만원 + 월세 80만원)",
          "기본 제공: 냉난방기·냉장고·인덕션·비데·건조겸용 드럼세탁기 (26평은 김치냉장고·식기세척기·건조기·전동커튼 추가)"
        ]
      },
      {
        "title": "숙박·식사 체험",
        "head": [
          "구분",
          "내용"
        ],
        "rows": [
          [
            "품격스테이",
            "2박 3일 ~ 최대 1개월"
          ],
          [
            "객실",
            "13평·17평형 중 선택, 최대 2인"
          ],
          [
            "포함",
            "식사(삼성웰스토리)·부대시설·프로그램·시니어라이프 상담"
          ],
          [
            "준비물",
            "본인 신분증"
          ],
          [
            "식사 체험",
            "레스토랑 식사 체험 (사전 예약)"
          ]
        ],
        "notes": [
          "체험 비용·일정은 상담 시 안내"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/seoul-101.jpg",
      "note": "위례별초등학교 맞은편"
    },
    "built": {
      "when": "2025년 5월",
      "kind": "준공·입주"
    }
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
    "updatedAt": "2026-12-02",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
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
        "monthly": 100,
        "meal": 0,
        "includes": [],
        "note": "공빠TV 영상(2026-11): '1인 월 생활비 100만원으로 충분?' 국내 마지막 분양형 실버타운으로 소개 — 분양가·관리비는 분양 상담 시 확인",
        "mon1": 100
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": null,
      "note": "사업자 측: 만 60세 이상이면 청약통장·주택 보유 여부와 무관하게 신청 가능, 소유권 취득 가능(보도). 노인복지주택 입소 요건·배우자 조건은 확인 중."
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
        "penalty": "분양형이므로 보증금 반환 구조 대신 소유권·전매·임대 제한(노인복지법상 60세 이상에게만 양도·임대 가능 여부) 확인 중"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "식음 서비스, 현대그린푸드 업무협약 기반(계획)"
      ],
      "shuttle": null
    },
    "community": [
      "8개 층 규모 커뮤니티 시설(분양 측 설명, 세부 구성 미확인)"
    ],
    "scale": {
      "households": 892,
      "floors": "지상 최고 15층, 16개동(지하 3층/8층 자료마다 다름)",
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
      },
      {
        "label": "공빠TV 「1인 월 생활비 100만원으로 충분? 국내 마지막 분양형 실버타운 (남판교 더힐)」 (2026-11 영상)",
        "url": "https://www.youtube.com/watch?v=-CDJ4MjRrWo"
      }
    ],
    "group": "main",
    "notice": "분양 조건과 일정은 공식 공고로 확정됩니다.",
    "built": {
      "when": "2030년",
      "kind": "준공 목표"
    }
  },
  {
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-102-1.jpg",
        "alt": "파크로쉬 서울원 투시도 (CG)"
      },
      {
        "src": "images/fac/seoul-102-2.jpg",
        "alt": "조경 투시도 (CG)"
      },
      {
        "src": "images/fac/seoul-102-3.jpg",
        "alt": "커뮤니티 라운지 투시도 (CG)"
      },
      {
        "src": "images/fac/seoul-102-4.jpg",
        "alt": "피트니스 투시도 (CG)"
      }
    ],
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
    "updatedAt": "2026-12-03",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "id": "seoul-102",
    "name": "파크로쉬 서울원",
    "region": "서울",
    "district": "노원구",
    "address": "서울특별시 노원구 화랑로45길 145 일원 (월계동 85-7 일원, 서울원 아이파크 내)",
    "status": "공사중",
    "openPlanned": "2028-07",
    "type": "임대형",
    "locationType": "도심형",
    "category": [
      "웰니스형",
      "민간임대"
    ],
    "summary": "HDC현대산업개발이 짓고 직접 운영하는 768세대 하이엔드 웰니스 민간임대주택(지하 4층·지상 49층 2개동, 2028년 7월 입주 예정). 보증금 10억원대~14억·15억원대, 월 고정비 약 286만~590만원대. 광운대역 초역세권, 서울아산병원·노원을지대병원 의료 협력, 연령 제한 없음.",
    "tags": [
      "오픈 예정 (2028년 7월)",
      "1호선 광운대역 초역세권 · GTX-C 개통 예정",
      "서울아산병원·노원을지대병원 협력",
      "연령 제한 없음 (만 19세 이상)",
      "식사 월 30식 멤버십",
      "세대 내 주방",
      "HDC현대산업개발 직접 운영",
      "49층 2개동 768세대"
    ],
    "prices": [
      {
        "area": "전용 70㎡ 일반형 (2~40층, 1인)",
        "deposit": 101000,
        "monthly": 286,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인)",
          "하우스키핑·컨시어지",
          "피트니스·스파·커뮤니티",
          "서울아산병원·노원을지대병원 연계 헬스케어·건강검진"
        ],
        "note": "임대보증금 10억 1,000만원부터 · 1인 월 약 286만원 (임대료+멤버십(식사 포함)+관리비)",
        "mon1": 286
      },
      {
        "area": "전용 70㎡ 프리미엄형 (41~49층, 1인)",
        "deposit": 101000,
        "monthly": 381,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인)",
          "하우스키핑·컨시어지",
          "피트니스·스파·커뮤니티",
          "서울아산병원·노원을지대병원 연계 헬스케어·건강검진"
        ],
        "note": "1인 월 약 381만원 · 일반형보다 약 100만원 높음",
        "mon1": 381
      },
      {
        "area": "전용 73㎡ (192세대)",
        "deposit": 106000,
        "monthly": 0,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인)",
          "하우스키핑·컨시어지",
          "피트니스·스파·커뮤니티",
          "서울아산병원·노원을지대병원 연계 헬스케어·건강검진"
        ],
        "note": "임대보증금 10억 6,000만원부터 · 일반형·프리미엄형 월 생활비 차이 약 100만원"
      },
      {
        "area": "전용 80㎡ (384세대)",
        "deposit": 119000,
        "monthly": 0,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인)",
          "하우스키핑·컨시어지",
          "피트니스·스파·커뮤니티",
          "서울아산병원·노원을지대병원 연계 헬스케어·건강검진"
        ],
        "note": "임대보증금 11억 9,000만원부터 (고층 프리미엄형 최대 14억~15억원대)"
      },
      {
        "area": "부부 거주 · 대형·고층 프리미엄형 (2인 기준)",
        "deposit": 119000,
        "monthly": 590,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인)",
          "하우스키핑·컨시어지",
          "피트니스·스파·커뮤니티",
          "서울아산병원·노원을지대병원 연계 헬스케어·건강검진"
        ],
        "note": "2인 기준 최대 약 590만원대 · 일반형 대표 구간 2인 약 300만~400만원대",
        "monthly2": 590,
        "mon2": 590
      }
    ],
    "eligibility": {
      "minAge": 19,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "노인복지주택이 아닌 민간임대주택이라 만 60세 하한·고령 상한 같은 연령 제한 없음 — 만 19세 이상 1인·부부·가족 누구나 입주 가능"
    },
    "deposit": {
      "guarantee": {
        "status": "있음",
        "provider": "주택도시보증공사(HUG) 임대보증금 보증",
        "scope": "민간임대주택특별법상 임대사업자 의무 가입 · 보증료 통상 임대인 75% / 임차인 25% · 입주 시 전입신고·확정일자 병행"
      },
      "leaseRight": {
        "status": "불가(제한적)",
        "rank": "HDC현대산업개발이 직접 보유·임대하는 기업형 민간임대라 개별 세대 전세권 설정은 일반적으로 제한 — 대신 HUG 임대보증금 보증 적용, 전입신고·확정일자로 보증금 보호"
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
        "penalty": "최대 10년 거주 · 최초 계약자 10년 보증금 동결"
      },
      "checkedAt": "2026-12-03",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "HDC현대산업개발(IPARK현대산업개발)",
      "builder": "HDC현대산업개발",
      "builtYear": null,
      "operator": "HDC현대산업개발 직접 보유·운영 (정선 '파크로쉬 리조트앤웰니스' 웰니스 브랜드·운영 노하우 적용)",
      "operatingSince": null,
      "otherSites": "파크로쉬 리조트앤웰니스(정선)",
      "registered": {
        "status": "해당 없음",
        "authority": "노인복지주택 설치신고 대상 아님 — 장기일반민간임대주택 (민간임대주택특별법)"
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
      "checkedAt": "2026-12-03",
      "landlord": "HDC현대산업개발 (IPARK)"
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
        "24시간 스마트 컨시어지 (항공·호텔·골프 예약, 택배, 방문객 안내)",
        "하우스키핑 (전담 매니저, 매주)",
        "AI 기반 홈서비스·헬스케어 모니터링",
        "서울아산병원·노원을지대병원 연계 건강검진·진료 연계",
        "맞춤형 자산관리·상속·증여 컨설팅",
        "HDC 계열사 라이프 멤버십"
      ],
      "shuttle": false
    },
    "community": [
      "피트니스센터",
      "요가룸 (GX)",
      "사우나",
      "수영장",
      "실내 골프연습시설 (스크린 골프)",
      "건강관리실",
      "가든 뷰 카페테리아",
      "프라이빗 다이닝룸",
      "로비라운지·로쉬라운지",
      "루프탑 테라스",
      "게스트하우스",
      "파티룸",
      "프로그램실",
      "AV룸"
    ],
    "scale": {
      "households": 768,
      "floors": "지하 4층 ~ 지상 49층 (2개동)",
      "builtYear": null,
      "note": "전용 70·73·80㎡ · 서울원 전체 주거단지 3,032세대 중 웰니스 레지던스 구역 · 2026년 6월 갤러리 개관·공급, 2028년 7월 입주 예정"
    },
    "meal": {
      "mandatory": 30,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": true,
      "alternatives": [
        "가든 뷰 카페테리아 · 프라이빗 다이닝",
        "세대 내 풀옵션 주방 직접 취사",
        "서울원 라이프스타일 몰·F&B (단지 내)",
        "광운대역 상권",
        "스타필드마켓 월계점·트레이더스 월계점 (도보)"
      ],
      "note": "월 멤버십에 기본 식사 1인 월 30식 포함 (계약 유형—일반형·프리미엄형—에 따라 포함 여부·단가 달라짐) · 30식 초과 시 추가 비용 · 가든 뷰 카페테리아·프라이빗 다이닝에서 웰니스 식사 · 전 세대 풀옵션 주방"
    },
    "medical": {
      "inHouse": "단지 내 서울아산병원 헬스케어 · 노원을지대학교병원 연계(보도)",
      "nurse24": null,
      "generalHospital": {
        "name": "노원을지대학교병원 · 인제대 상계백병원 (생활권) · 서울아산병원 (협약)",
        "distance": "생활권 내",
        "minutes": null
      }
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "연령 제한 없는 민간임대 시니어 레지던스로 요양시설은 아님 · 병원 연계 서비스 제공(보도)",
      "inHouseCare": false,
      "inHouseCareNote": "24시간 상주 간병·중증 요양 케어는 제공하지 않음. 돌봄이 필요해지면 장기요양등급으로 외부 방문요양(재가) 이용 또는 요양시설로 이동",
      "nearby": []
    },
    "transport": {
      "subway": {
        "name": "1호선 광운대역 초역세권 (GTX-C 개통 예정) · 경춘선 광운대역 · 석계역 (1·6호선)·월계역 (1호선) 인근",
        "walkMinutes": null
      },
      "busStop": "광운대역·석계로·마들로 일대 시내·지선·마을버스 정류장 밀집 · 동부간선도로·화랑로 차량 접근",
      "shuttle": {
        "available": false,
        "route": "상시 셔틀 노선·운행 계획 미확정 (2028년 입주 시점 확인)",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "영축산근린공원 · 중랑천 수변 산책로 · 경춘선숲길 · 우이천 · 북서울꿈의숲",
      "farm": null,
      "note": "단지 내 특화 조경·루프탑 테라스"
    },
    "location": {
      "nearby": [
        {
          "label": "1호선 광운대역 (GTX-C 개통 예정)",
          "dist": "초역세권"
        },
        {
          "label": "석계역·월계역",
          "dist": "인근"
        },
        {
          "label": "스타필드마켓 월계점·트레이더스 월계점",
          "dist": "도보"
        },
        {
          "label": "서울원 라이프스타일 몰·메리어트 계열 호텔",
          "dist": "단지 내 (예정)"
        },
        {
          "label": "천주교 월계동 성당",
          "dist": "생활권"
        },
        {
          "label": "장석교회·월계순복음교회·월계동 만나교회·월광성결교회",
          "dist": "생활권"
        },
        {
          "label": "기원사 (사찰)",
          "dist": "생활권"
        }
      ],
      "note": "광운대역세권 복합개발 '서울원' 내 — 복합쇼핑몰·스트리트몰·호텔과 대형마트, 은행·관공서 등 도심 생활 인프라"
    },
    "sources": [
      {
        "label": "파크로쉬 서울원 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
      {
        "label": "파크로쉬 서울원 2026년 공급 공개 기준 정리 자료 (2026-12 제공)",
        "url": ""
      },
      {
        "label": "파크로쉬 서울원 항목별 정리 (사용자 제공, 2026-12)",
        "url": ""
      },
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
      },
      {
        "label": "파크로쉬 서울원 공식 홈페이지 (parkroche-seoulone.com, 2026-12-02 확인)",
        "url": "https://parkroche-seoulone.com/"
      }
    ],
    "group": "main",
    "notice": "연령 제한이 없는 웰니스 민간임대주택입니다(법적 실버타운은 아님).",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "priceTables": [
      {
        "title": "임대보증금 (2026년 공급 공개 기준)",
        "head": [
          "타입",
          "보증금"
        ],
        "rows": [
          [
            "전용 70㎡ (192세대)",
            "10억 1,000만원부터"
          ],
          [
            "전용 73㎡ (192세대)",
            "10억 6,000만원부터"
          ],
          [
            "전용 80㎡ (384세대)",
            "11억 9,000만원부터"
          ],
          [
            "고층 프리미엄형",
            "최대 14억~15억원대"
          ]
        ],
        "notes": [
          "최대 10년 거주 · 최초 계약자는 10년간 보증금 동결",
          "민간임대주택이라 주택 수에 포함되지 않아 취득세·재산세·종합부동산세 등 보유세 부담 없음",
          "납입 조건(참고): 1차 계약금 1,000만원 정액(계약금 5%), 중도금 무이자 — 잔여 세대 계약 시점별로 변동 가능"
        ]
      },
      {
        "title": "월 생활비 (임대료 + 멤버십(식사 포함) + 공동·세대 관리비)",
        "head": [
          "구분",
          "월 생활비"
        ],
        "rows": [
          [
            "전용 70㎡ 1인 · 일반형",
            "약 286만원"
          ],
          [
            "전용 70㎡ 1인 · 프리미엄형",
            "약 381만원"
          ],
          [
            "2인 · 일반형 대표 구간",
            "약 300만~400만원대"
          ],
          [
            "대형 평형·고층 프리미엄형",
            "최대 약 590만원대"
          ]
        ],
        "notes": [
          "층수 등급: 2~40층 일반형 / 41~49층 프리미엄형 — 73㎡·80㎡도 일반형·프리미엄형 차이 약 100만원",
          "기본 식사 1인 월 30식이 멤버십에 포함(의무식 식대 별도 청구 아님) · 30식 초과 이용 시 추가 비용",
          "미사용 식수 이월, 2인 거주 시 식수 기준, 추가 1식 단가는 입주 시점(2028년 7월 예정) 운영 규정으로 확정"
        ]
      }
    ],
    "typeNote": "노인복지법상 노인복지주택(실버타운) 설치신고 시설이 아닌 '장기일반민간임대주택' (민간임대주택·근린생활시설)",
    "built": {
      "when": "2028년 7월",
      "kind": "입주 예정"
    },
    "videos": [
      {
        "url": "https://www.youtube.com/shorts/I6kvih3L9sk",
        "title": "파크로쉬 서울원 보증금·공급 정보 한눈에 (광운대역 서울원 아이파크 민간임대)",
        "img": "images/short-I6kvih3L9sk.jpg"
      }
    ]
  },
  {
    "id": "seoul-007",
    "name": "서울시니어스 강서타워",
    "region": "서울",
    "district": "강서구",
    "address": "서울특별시 강서구 공항대로 315",
    "geo": {
      "lat": 37.558552,
      "lng": 126.84284
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-007-1.jpg",
        "alt": "서울시니어스 강서타워 외관"
      }
    ],
    "summary": "2003년 문을 연 도심형 실버타운(142세대). 발산역 도보 350m, 강서송도병원과 연결되어 있습니다.",
    "tags": [
      "임대형",
      "발산역 도보 5분",
      "강서송도병원 연결",
      "의무식 월 60식",
      "주간보호센터(건물 내)"
    ],
    "prices": [
      {
        "area": "83㎡",
        "deposit": 16000,
        "monthly": 203,
        "meal": 56,
        "includes": [
          "헬스·수영·사우나",
          "각종 프로그램",
          "난방비"
        ],
        "note": "2인 252만 7,150원",
        "monthly2": 253,
        "mon1": 259,
        "mon2": 365
      },
      {
        "area": "119㎡",
        "deposit": 29000,
        "monthly": 224,
        "meal": 56,
        "includes": [],
        "note": "2인 273만 7,870원",
        "monthly2": 274,
        "mon1": 280,
        "mon2": 386
      },
      {
        "area": "164㎡",
        "deposit": 38000,
        "monthly": 249,
        "meal": 56,
        "includes": [],
        "note": "2인 299만 1,450원",
        "monthly2": 299,
        "mon1": 305,
        "mon2": 411
      },
      {
        "area": "190㎡",
        "deposit": 46000,
        "monthly": 264,
        "meal": 56,
        "includes": [],
        "note": "2인 314만 1,970원",
        "monthly2": 314,
        "mon1": 320,
        "mon2": 426
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상, 건강 진단상 독립생활 가능(부부 중 1명이 60세 이상이면 배우자는 60세 미만도 가능). 계약 전 문진으로 확인"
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
        "penalty": "의무 거주 3년 · 3년 안에 임의 해지·퇴소 시 총 보증금의 5% 위약금"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "authority": ""
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-02"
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
        "24시간 의료팀 상주·방문 건강체크",
        "서울송도병원 연계 진료·응급처치·입원",
        "3차 병원 전문의 연계·예약",
        "운동처방(연 4회 운동부하검사)",
        "영양사 식단·치료식(개인 처방)",
        "프론트 컨시어지(방문자 안내·우편물)",
        "비상호출·너스콜 시스템",
        "시간제 가사도우미(유료)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "단기 입주체험 문의가 접수되고 있음. 운영 여부·비용은 상담 시 확인"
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
    "updatedAt": "2026-12-02",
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
        "label": "서울시니어스타워 공식 홈페이지 (m.sst.co.kr, 2026-12-02 확인)",
        "url": "https://m.sst.co.kr"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": 9300,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "월 60식 의무식 · 1끼 9,300원 (1인 월 55만 8,000원) 별도 부과"
    },
    "scale": {
      "households": 142,
      "floors": "",
      "builtYear": 2003,
      "note": "2003년 3월 29일 개원"
    },
    "community": [
      "헬스장",
      "수영장",
      "사우나",
      "각종 프로그램실"
    ],
    "medical": {
      "inHouse": "24시간 의료팀 상주",
      "nurse24": true,
      "generalHospital": {
        "name": "강서송도병원 (건물 연결)",
        "distance": "연결통로",
        "minutes": 1
      }
    },
    "transport": {
      "subway": {
        "name": "발산역(5호선) 4번 출구",
        "walkMinutes": 5
      },
      "busStop": "간선 601·605·654·661, 지선 60·60-3·88, 공항버스 6003",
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
      "inHouseCareNote": "건물 내 서울시니어스 주간보호센터 강서(장기요양 주야간보호) 운영",
      "nearby": [
        {
          "name": "서울시니어스 너싱홈 (같은 회사 운영 노인장기요양시설)",
          "type": "요양원",
          "distance": "위치·입소는 상담 시 안내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입주 보증금·월 생활비 (식비 별도)",
        "head": [
          "면적",
          "입주 보증금",
          "월 생활비 1인",
          "월 생활비 2인"
        ],
        "rows": [
          [
            "83㎡",
            "1억 6,000만원",
            "202만 7,150원",
            "252만 7,150원"
          ],
          [
            "119㎡ (A·B·C)",
            "2억 9,000만원",
            "223만 7,870원",
            "273만 7,870원"
          ],
          [
            "164㎡ (A·B)",
            "3억 8,000만원",
            "249만 1,450원",
            "299만 1,450원"
          ],
          [
            "190㎡",
            "4억 6,000만원",
            "264만 1,970원",
            "314만 1,970원"
          ]
        ],
        "notes": [
          "관리비 포함: 헬스·수영·사우나 등 부대시설, 각종 프로그램, 난방비",
          "별도: 세대 전기료, TV 수신료, 상·하수도비, 급탕비",
          "식비 별도: 월 60식 의무식 (1끼 9,300원 · 1인 월 55만 8,000원)"
        ]
      }
    ],
    "notice": "",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/seoul-007.jpg",
      "note": ""
    },
    "built": {
      "when": "2003년 3월",
      "kind": "개원"
    }
  },
  {
    "id": "seoul-008",
    "name": "서울시니어스 가양타워",
    "region": "서울",
    "district": "강서구",
    "address": "서울특별시 강서구 화곡로68길 102",
    "geo": {
      "lat": 37.556911,
      "lng": 126.859323
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-008-1.jpg",
        "alt": "서울시니어스 가양타워 정문과 외관"
      }
    ],
    "summary": "2007년 문을 연 350세대 도심형 실버타운. 9호선 증미역 인근, 전용률 70% 이상으로 아파트처럼 넓습니다.",
    "tags": [
      "350세대 대단지",
      "증미역 인근",
      "전용률 70% 이상",
      "의무식 월 60식",
      "주간보호센터(건물 내)"
    ],
    "prices": [
      {
        "area": "39.06㎡ (최소형)",
        "deposit": 0,
        "monthly": 99,
        "meal": 57,
        "includes": [],
        "note": "보증금 상담 문의 · 1인 관리비+식비 156만 3,970원",
        "mon1": 156
      },
      {
        "area": "70.52㎡",
        "deposit": 0,
        "monthly": 132,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 179만 420원 + 식비 114만원",
        "monthly2": 179,
        "mon1": 189,
        "mon2": 293
      },
      {
        "area": "164.10㎡ (최대형)",
        "deposit": 0,
        "monthly": 230,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 277만 5,930원 + 식비 114만원",
        "monthly2": 278,
        "mon1": 287,
        "mon2": 392
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상, 건강 진단상 독립생활 가능(부부 중 1명이 60세 이상이면 배우자는 60세 미만도 가능). 계약 전 문진으로 확인"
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "authority": ""
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-02"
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
        "24시간 의료팀 상주·방문 건강체크",
        "서울송도병원 연계 진료·응급처치·입원",
        "3차 병원 전문의 연계·예약",
        "운동처방(연 4회 운동부하검사)",
        "영양사 식단·치료식(개인 처방)",
        "프론트 컨시어지(방문자 안내·우편물)",
        "비상호출·너스콜 시스템",
        "시간제 가사도우미(유료)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "운영 여부·비용은 상담 시 확인"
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
    "updatedAt": "2026-12-02",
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
        "label": "서울시니어스타워 공식 홈페이지 (m.sst.co.kr, 2026-12-02 확인)",
        "url": "https://m.sst.co.kr"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": 9500,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "1인 월 60식 의무식 · 월 57만원 (1식 9,500원꼴)"
    },
    "scale": {
      "households": 350,
      "floors": "",
      "builtYear": 2007,
      "note": "2007년 12월 27일 개원"
    },
    "community": [
      "클리닉",
      "헬스센터",
      "사우나",
      "수영장",
      "노래방",
      "바둑실",
      "식당",
      "서예실",
      "동호인실",
      "당구장",
      "골프 퍼팅장"
    ],
    "medical": {
      "inHouse": "단지 내 클리닉",
      "nurse24": true,
      "generalHospital": {
        "name": "",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "증미역(9호선)",
        "walkMinutes": null
      },
      "busStop": "가양대교·올림픽대로·공항대로 인접",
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
      "inHouseCareNote": "건물 내 서울시니어스 주간보호센터 가양(장기요양 주야간보호) 운영",
      "nearby": [
        {
          "name": "서울시니어스 너싱홈 (같은 회사 운영 노인장기요양시설)",
          "type": "요양원",
          "distance": "위치·입소는 상담 시 안내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "1인 기준 관리비·식비 (월)",
        "head": [
          "면적",
          "관리비",
          "식비",
          "합계"
        ],
        "rows": [
          [
            "39.06㎡",
            "99만 3,970원",
            "57만원",
            "156만 3,970원"
          ],
          [
            "40.26㎡",
            "100만 6,150원",
            "57만원",
            "157만 6,150원"
          ],
          [
            "40.39㎡",
            "100만 7,520원",
            "57만원",
            "157만 7,520원"
          ],
          [
            "41.42㎡",
            "101만 7,990원",
            "57만원",
            "158만 7,990원"
          ],
          [
            "45.49㎡",
            "105만 9,480원",
            "57만원",
            "162만 9,480원"
          ],
          [
            "45.58㎡",
            "106만 510원",
            "57만원",
            "163만 510원"
          ],
          [
            "45.99㎡",
            "106만 4,580원",
            "57만원",
            "163만 4,580원"
          ],
          [
            "52.91㎡",
            "113만 5,460원",
            "57만원",
            "170만 5,460원"
          ],
          [
            "65.23㎡",
            "126만 1,040원",
            "57만원",
            "183만 1,040원"
          ],
          [
            "70.52㎡",
            "131만 5,420원",
            "57만원",
            "188만 5,420원"
          ],
          [
            "74.83㎡",
            "135만 9,310원",
            "57만원",
            "192만 9,310원"
          ],
          [
            "84.12㎡",
            "145만 4,190원",
            "57만원",
            "202만 4,190원"
          ],
          [
            "87.11㎡",
            "148만 4,590원",
            "57만원",
            "205만 4,590원"
          ],
          [
            "103.30㎡",
            "168만 20원",
            "57만원",
            "225만 20원"
          ],
          [
            "108.43㎡",
            "173만 2,390원",
            "57만원",
            "230만 2,390원"
          ],
          [
            "108.47㎡",
            "173만 2,670원",
            "57만원",
            "230만 2,670원"
          ],
          [
            "113.42㎡",
            "178만 3,340원",
            "57만원",
            "235만 3,340원"
          ],
          [
            "114.69㎡",
            "179만 6,160원",
            "57만원",
            "236만 6,160원"
          ],
          [
            "115.28㎡",
            "180만 2,230원",
            "57만원",
            "237만 2,230원"
          ],
          [
            "118.19㎡",
            "183만 1,940원",
            "57만원",
            "240만 1,940원"
          ],
          [
            "118.24㎡",
            "183만 2,640원",
            "57만원",
            "240만 2,640원"
          ],
          [
            "161.86㎡",
            "227만 7,980원",
            "57만원",
            "284만 7,980원"
          ],
          [
            "162.55㎡",
            "228만 5,070원",
            "57만원",
            "285만 5,070원"
          ],
          [
            "163.42㎡",
            "229만 4,210원",
            "57만원",
            "286만 4,210원"
          ],
          [
            "164.10㎡",
            "230만 930원",
            "57만원",
            "287만 930원"
          ]
        ],
        "notes": [
          "입주 보증금은 공식 홈페이지에 표기되어 있지 않아 상담으로 안내드립니다"
        ]
      },
      {
        "title": "2인 기준 관리비·식비 (월)",
        "head": [
          "면적",
          "관리비",
          "식비",
          "합계"
        ],
        "rows": [
          [
            "70.52㎡",
            "179만 420원",
            "114만원",
            "293만 420원"
          ],
          [
            "74.83㎡",
            "183만 4,310원",
            "114만원",
            "297만 4,310원"
          ],
          [
            "84.12㎡",
            "192만 9,190원",
            "114만원",
            "306만 9,190원"
          ],
          [
            "87.11㎡",
            "195만 9,590원",
            "114만원",
            "309만 9,590원"
          ],
          [
            "103.30㎡",
            "215만 5,020원",
            "114만원",
            "329만 5,020원"
          ],
          [
            "108.43㎡",
            "220만 7,390원",
            "114만원",
            "334만 7,390원"
          ],
          [
            "108.47㎡",
            "220만 7,670원",
            "114만원",
            "334만 7,670원"
          ],
          [
            "113.42㎡",
            "225만 8,340원",
            "114만원",
            "339만 8,340원"
          ],
          [
            "114.69㎡",
            "227만 1,160원",
            "114만원",
            "341만 1,160원"
          ],
          [
            "115.28㎡",
            "227만 7,230원",
            "114만원",
            "341만 7,230원"
          ],
          [
            "118.19㎡",
            "230만 6,940원",
            "114만원",
            "344만 6,940원"
          ],
          [
            "118.24㎡",
            "230만 7,640원",
            "114만원",
            "344만 7,640원"
          ],
          [
            "161.86㎡",
            "275만 2,980원",
            "114만원",
            "389만 2,980원"
          ],
          [
            "162.55㎡",
            "276만 70원",
            "114만원",
            "390만 70원"
          ],
          [
            "163.42㎡",
            "276만 9,210원",
            "114만원",
            "390만 9,210원"
          ],
          [
            "164.10㎡",
            "277만 5,930원",
            "114만원",
            "391만 5,930원"
          ]
        ],
        "notes": [
          "2인 입주는 70.52㎡ 이상",
          "별도 부과: 세대 난방비, 급탕비, 전기료, TV 수신료 등",
          "생활비는 물가지수·인건비에 따라 매년 바뀔 수 있음"
        ]
      }
    ],
    "notice": "",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "map": {
      "img": "images/map/seoul-008.jpg",
      "note": ""
    },
    "built": {
      "when": "2007년 12월",
      "kind": "개원"
    }
  },
  {
    "id": "seoul-009",
    "name": "서울시니어스 강남타워",
    "region": "서울",
    "district": "강남구",
    "address": "서울특별시 강남구 자곡로 100-2",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "분양형",
    "category": [],
    "phone": "",
    "images": [
      {
        "src": "images/fac/seoul-009-1.jpg",
        "alt": "서울시니어스 강남타워 외관"
      },
      {
        "src": "images/fac/seoul-009-2.jpg",
        "alt": "강남타워 53㎡ 평면 (원룸형)"
      },
      {
        "src": "images/fac/seoul-009-3.jpg",
        "alt": "강남타워 81㎡ 평면"
      },
      {
        "src": "images/fac/seoul-009-4.jpg",
        "alt": "강남타워 103㎡ 평면"
      }
    ],
    "summary": "2015년 문을 연 95세대 도심형 실버타운. 대모산·세곡공원이 가깝고 SRT 수서역·3·8호선·분당선이 인접합니다.",
    "tags": [
      "분양·개인 전세",
      "대모산 산책로",
      "수서역(SRT) 인접",
      "의무식 월 60식",
      "주간보호센터(건물 내)"
    ],
    "prices": [
      {
        "area": "53.45㎡",
        "deposit": 0,
        "monthly": 126,
        "meal": 57,
        "includes": [
          "공용시설 유지비",
          "화재보험료",
          "인건비",
          "세대 청소비"
        ],
        "note": "매매·전세 시세 문의 · 1인 관리비+식비 182만 5,140원",
        "mon1": 183
      },
      {
        "area": "81.79㎡",
        "deposit": 0,
        "monthly": 180,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 189만 5,800원 + 식비 114만원",
        "monthly2": 190,
        "mon1": 237,
        "mon2": 304
      },
      {
        "area": "103.14㎡",
        "deposit": 0,
        "monthly": 220,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 229만 7,260원",
        "monthly2": 230,
        "mon1": 277,
        "mon2": 344
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "독립생활이 가능한 분만 입주 가능(문진으로 확인). 직접 방문해 문진·상담 후 대기자 등록"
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "authority": ""
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-02"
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
        "24시간 의료팀 상주·방문 건강체크",
        "서울송도병원 연계 진료·응급처치·입원",
        "3차 병원 전문의 연계·예약",
        "운동처방(연 4회 운동부하검사)",
        "영양사 식단·치료식(개인 처방)",
        "프론트 컨시어지(방문자 안내·우편물)",
        "비상호출·너스콜 시스템",
        "시간제 가사도우미(유료)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "운영 여부는 상담 시 확인"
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
    "updatedAt": "2026-12-02",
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
        "label": "서울시니어스타워 공식 홈페이지 (m.sst.co.kr, 2026-12-02 확인)",
        "url": "https://m.sst.co.kr"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": 9500,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "1인 월 60식 의무식 · 월 57만원"
    },
    "scale": {
      "households": 95,
      "floors": "",
      "builtYear": 2015,
      "note": "2015년 4월 3일 개원"
    },
    "community": [
      "자곡동 복합문화센터(수영장·문화센터, 바로 옆)",
      "못골 도서관(인근)"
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
        "name": "수서역(SRT·3호선·분당선)·8호선 인접",
        "walkMinutes": null
      },
      "busStop": "동부간선도로 인접",
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": true,
      "parkNearby": "대모산 등산로, 세곡공원, 못골아래공원, 해찬솔공원",
      "farm": null,
      "note": "바로 옆 자곡동 복합문화센터(수영장·문화센터·세곡보건지소)"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "건물 내 서울시니어스 주간보호센터 강남(장기요양 주야간보호) 운영",
      "nearby": [
        {
          "name": "서울시니어스 너싱홈 (같은 회사 운영 노인장기요양시설)",
          "type": "요양원",
          "distance": "위치·입소는 상담 시 안내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "1인 기준 관리비·식비 (월)",
        "head": [
          "면적",
          "관리비",
          "식비",
          "합계"
        ],
        "rows": [
          [
            "53.45㎡",
            "125만 5,140원",
            "57만원",
            "182만 5,140원"
          ],
          [
            "57.39㎡",
            "133만 200원",
            "57만원",
            "190만 200원"
          ],
          [
            "81.79㎡",
            "179만 5,800원",
            "57만원",
            "236만 5,800원"
          ],
          [
            "87.26㎡",
            "190만 760원",
            "57만원",
            "247만 760원"
          ],
          [
            "103.14㎡",
            "219만 7,260원",
            "57만원",
            "276만 7,260원"
          ]
        ],
        "notes": []
      },
      {
        "title": "2인 기준 관리비·식비 (월)",
        "head": [
          "면적",
          "관리비",
          "식비",
          "합계"
        ],
        "rows": [
          [
            "53.45㎡",
            "135만 5,140원",
            "114만원",
            "249만 5,140원"
          ],
          [
            "57.39㎡",
            "143만 200원",
            "114만원",
            "257만 200원"
          ],
          [
            "81.79㎡",
            "189만 5,800원",
            "114만원",
            "303만 5,800원"
          ],
          [
            "87.26㎡",
            "200만 760원",
            "114만원",
            "314만 760원"
          ],
          [
            "103.14㎡",
            "229만 7,260원",
            "57만원",
            "286만 7,260원"
          ]
        ],
        "notes": [
          "103.14㎡ 2인 식비는 공식 표에 57만원으로 적혀 있어 그대로 옮겼습니다(상담 시 확인)",
          "일반관리비 포함: 공용시설 유지비, 화재보험료, 직원 인건비, 세대 청소비",
          "별도 부과: 세대 난방비, 상하수도비, 급탕비, 전기세, 전화료, TV 수신료, 룸서빙비, 세대 수리비"
        ]
      }
    ],
    "notice": "2025년 기준 즉시 계약 가능한 매물: 소유권 이전 16평(원룸), 26평·31평(방 2·화장실 2). 26평·31평은 개인 전세 계약도 가능. 문진·상담 후 대기자 등록",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2015년 4월",
      "kind": "개원"
    }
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
      "이름 확인 중"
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
        "공개 자료(언론 보도), 시설 확인 전"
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
      "note": "가구수 엇갈림: 2024 계획 시니어주택 2,550가구(+오피스텔 874) vs 2025-12 보도 노인복지주택 2,898가구(+오피스텔 1,150). 최신 수치 기재, 확인 중."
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
    "notice": "사업명·일정이 확정되지 않은 계획 단계 사업입니다.",
    "built": {
      "when": "2030년",
      "kind": "준공 예정"
    }
  },
  {
    "id": "gyeonggi-007",
    "name": "블루밍 더 클래식",
    "region": "경기",
    "district": "하남시",
    "address": "경기도 하남시 하남대로 770",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "분양형",
    "category": [],
    "phone": "031-242-0079",
    "images": [
      {
        "src": "images/fac/gyeonggi-007-1.jpg",
        "alt": "블루밍 더 클래식 외관"
      },
      {
        "src": "images/fac/gyeonggi-007-2.jpg",
        "alt": "로비 라운지"
      },
      {
        "src": "images/fac/gyeonggi-007-3.jpg",
        "alt": "38평형 거실"
      },
      {
        "src": "images/fac/gyeonggi-007-4.jpg",
        "alt": "헬스장"
      },
      {
        "src": "images/fac/gyeonggi-007-5.jpg",
        "alt": "로비"
      }
    ],
    "summary": "하남 1호 시니어타운(노인복지주택). 입주자대표회가 운영하는 분양형으로 관리비가 저렴하고 하남시청역이 가깝습니다.",
    "tags": [
      "분양형(매매 시세)",
      "의무식 1인 월 35식",
      "하남시청역 도보 10분",
      "입주자 자치 운영"
    ],
    "prices": [
      {
        "area": "34·35평형 (전용 82.75㎡, 방 2)",
        "deposit": 0,
        "monthly": 0,
        "meal": 32,
        "includes": [],
        "note": "매매 시세 (한국부동산원·주변 부동산 시세 참고)"
      },
      {
        "area": "38평형 (전용 92.14㎡, 방 3)",
        "deposit": 0,
        "monthly": 0,
        "meal": 32,
        "includes": [],
        "note": "매매 시세"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "노인복지주택 기준(만 60세 이상, 독립생활 가능)"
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "authority": ""
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-02"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [
        "골프 모임",
        "등산회",
        "노래 모임",
        "바둑·장기",
        "미사리 습지 걷기",
        "헬스동호회",
        "기독교·천주교 신자 모임"
      ],
      "list": [
        "입주자대표회 자치 운영",
        "우리관리㈜ 관리사무소(관리소장·건강관리사·경비·미화)",
        "지하주차장(지하 1~3층)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "운영 여부는 상담 시 확인"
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 수원시(광역시 아님), 상세 주소 미확인"
    },
    "sources": [
      {
        "label": "블루밍 더 클래식 홈페이지 (bloomingtheclassic.kr, 2026-12-01 확인)",
        "url": "http://www.bloomingtheclassic.kr/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 35,
      "mandatoryUnit": "식/월",
      "perMeal": 9000,
      "kitchenInUnit": true,
      "alternatives": [
        "개별식 9,500원",
        "세대 배달"
      ],
      "note": "1인 월 35식 · 2인 월 55식 의무식 (1식 9,000원), 365일 뷔페식"
    },
    "scale": {
      "households": null,
      "floors": "지하주차장 지하 1~3층",
      "builtYear": null,
      "note": ""
    },
    "community": [
      "노래방(5실)",
      "영화관",
      "당구장",
      "탁구장",
      "서예실",
      "오락실",
      "헬스장",
      "목욕탕",
      "골프연습장",
      "대강당",
      "북카페",
      "2층 공원"
    ],
    "medical": {
      "inHouse": "물리치료실 · 건강관리사 상주",
      "nurse24": null,
      "generalHospital": {
        "name": "하남시 햇살병원 (협약)",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "하남시청역(5호선) 3번 출구",
        "walkMinutes": 10
      },
      "busStop": "30-3·30-5·341·112·9301·9302 → 하남시청앞",
      "shuttle": {
        "available": null,
        "route": "",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "검단산, 팔당댐, 남한산성, 한강 미사리",
      "farm": null,
      "note": "2층 공원"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "평형·식비·이용료",
        "head": [
          "항목",
          "내용"
        ],
        "rows": [
          [
            "34·35평형",
            "전용 82.753㎡ · 공급 113.437㎡ · 방 2"
          ],
          [
            "38평형",
            "전용 92.141㎡ · 공급 126.405㎡ · 방 3"
          ],
          [
            "의무식",
            "1인 월 35식 · 2인 월 55식 (1식 9,000원)"
          ],
          [
            "개별식",
            "1식 9,500원"
          ],
          [
            "세대 식사 배달",
            "1회 1,000원"
          ],
          [
            "헬스장·목욕탕·물리치료실",
            "월 3만원"
          ],
          [
            "골프연습장",
            "월 2만 5,000원"
          ],
          [
            "위 시설 통합 이용",
            "월 5만원"
          ],
          [
            "가스료(관리비 외)",
            "여름 1~3만원 · 겨울 10~15만원"
          ]
        ],
        "notes": [
          "분양형: 가격은 현재 거래 시세 (한국부동산원·주변 부동산 시세 참고)",
          "식비는 1개월 단위로 계산해 관리비에 합산 부과 (2023년 3월 기준)",
          "뷔페식 식당 연중 운영 (설·추석 각 2일 휴무)"
        ]
      }
    ],
    "notice": "",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2010년 7월",
      "kind": "사용승인"
    }
  },
  {
    "id": "gyeonggi-008",
    "name": "수동시니어타운",
    "region": "경기",
    "district": "남양주시",
    "address": "경기도 남양주시 수동면 비룡로 801-88",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "031-242-0079",
    "images": [
      {
        "src": "images/fac/gyeonggi-008-1.jpg",
        "alt": "수동시니어타운 외관 (봄 철쭉)"
      },
      {
        "src": "images/fac/gyeonggi-008-2.jpg",
        "alt": "소나무 정원과 팔각정"
      },
      {
        "src": "images/fac/gyeonggi-008-3.jpg",
        "alt": "수동계곡 옆 산책로"
      },
      {
        "src": "images/fac/gyeonggi-008-4.jpg",
        "alt": "식당"
      },
      {
        "src": "images/fac/gyeonggi-008-5.jpg",
        "alt": "헬스장·휴게실"
      }
    ],
    "summary": "축령산 자락·수동계곡 앞 전원형 실버타운. 같은 건물 7~10층에 수동연세요양병원이 있고 남양주시 동부노인복지관과 붙어 있어 비용이 저렴합니다.",
    "tags": [
      "보증금 1,000만원~",
      "같은 건물 요양병원",
      "노인복지관 바로 옆",
      "의무식 월 50만원 (1식 7,000원)",
      "마석역 셔틀"
    ],
    "prices": [
      {
        "area": "16평형 (원룸, 1~5층)",
        "deposit": 1000,
        "monthly": 70,
        "meal": 50,
        "includes": [
          "시설관리비",
          "시설이용료"
        ],
        "note": "보증금 1,000만~5,000만원 · 2인 80만원/월 · 5년 선납 시 1인 3,600만원",
        "monthly2": 80,
        "mon1": 120,
        "mon2": 180
      },
      {
        "area": "32평형 (방 2+거실, 6층)",
        "deposit": 10000,
        "monthly": 110,
        "meal": 50,
        "includes": [],
        "note": "2인 120만원/월 · 5년 선납 시 1인 6,000만원",
        "monthly2": 120,
        "mon1": 160,
        "mon2": 220
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "일상생활에 지장 없는 60세 이상(배우자는 60세 미만도 함께 입주), 건강진단상 독립생활 가능"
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
        "penalty": "계약기간 안에 퇴거 시 16평 200만원 · 32평 400만원 위약금"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "authority": ""
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-02"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "",
        "distance": ""
      },
      "nurse": "",
      "programs": [
        "정기 음악회",
        "여행·전시회 동호회",
        "식도락 동호회"
      ],
      "list": [
        "남양주시 동부노인복지관 프로그램(여가·기능회복·노인대학)",
        "프론트(우편물·관공서 안내)",
        "상담복지사 상주",
        "셔틀버스(마석역)",
        "1층 은행 CD기"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "운영 여부는 상담 시 확인"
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 수원시(광역시 아님), 상세 주소 미확인"
    },
    "sources": [
      {
        "label": "수동시니어타운 홈페이지 (sudong.org, 2026-12-02 확인)",
        "url": "http://sudong.org/main/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "전원형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": 7000,
      "kitchenInUnit": true,
      "alternatives": [
        "세대 내 취사 가능",
        "동부노인복지관 저가 중식"
      ],
      "note": "의무식 1인 월 50만원 (1식 7,000원) · 가형(선납) 계약은 원할 때만 식사",
      "mandatoryWon": 500000
    },
    "scale": {
      "households": null,
      "floors": "1~6층 주거 · 7~10층 요양병원",
      "builtYear": null,
      "note": ""
    },
    "community": [
      "헬스장·휴게실",
      "당구대·탁구대",
      "세탁·건조실",
      "예배실",
      "프로그램실",
      "팔각정",
      "소나무 정원"
    ],
    "medical": {
      "inHouse": "같은 건물 수동연세요양병원(24시간 의사·간호사, 입원 가능) · 한방치료실(월~금) · 물리·도수·온열치료실",
      "nurse24": true,
      "generalHospital": {
        "name": "수동연세요양병원 (같은 건물 7~10층)",
        "distance": "같은 건물",
        "minutes": 1
      }
    },
    "transport": {
      "subway": {
        "name": "마석역(경춘선) 셔틀·버스 15분",
        "walkMinutes": null
      },
      "busStop": "잠실역 8002·M2316 → 마석역, 330-1번 수동중학교 하차",
      "shuttle": {
        "available": true,
        "route": "마석역·마트·은행",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "축령산 자연휴양림, 수동계곡, 아침고요수목원",
      "farm": null,
      "note": "소나무 정원·팔각정·산책로"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "같은 건물 요양병원에서 바로 입원·치료 가능(요양원 아님)",
      "nearby": [
        {
          "name": "수동연세요양병원",
          "type": "요양병원",
          "distance": "같은 건물 7~10층"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "가. 5년 계약 (생활유지비 5년 선납 또는 월납)",
        "head": [
          "평형",
          "보증금",
          "1인 (5년 선납 / 월납)",
          "2인 (5년 선납 / 월납)"
        ],
        "rows": [
          [
            "16평형 (1~5층)",
            "1,000만 ~ 5,000만원",
            "3,600만원 / 월 70만원",
            "4,200만원 / 월 80만원"
          ],
          [
            "32평형 (6층)",
            "1억원",
            "6,000만원 / 월 110만원",
            "6,600만원 / 월 120만원"
          ]
        ],
        "notes": [
          "생활유지비: 5년간 균등 차감(시설관리비·시설이용료 포함). 5년 전 퇴거 시 남은 금액 반환",
          "식사는 원할 때만 이용(1식 7,000원)"
        ]
      },
      {
        "title": "나. 5년 계약 (생활유지비 + 의무식대 월납)",
        "head": [
          "평형",
          "보증금",
          "1인 / 월",
          "2인 / 월"
        ],
        "rows": [
          [
            "16평형",
            "1,000만 ~ 5,000만원",
            "120만원 (70 + 식대 50)",
            "180만원 (80 + 식대 100)"
          ],
          [
            "32평형",
            "1억원",
            "160만원 (110 + 식대 50)",
            "220만원 (120 + 식대 100)"
          ]
        ],
        "notes": [
          "의무식: 1인 월 50만원 (1식 7,000원)",
          "방향·층수에 따라 보증금 차이",
          "계약기간 안에 퇴거 시 위약금 16평 200만원 · 32평 400만원",
          "도시가스·전기·수도는 별도, 실내청소·개인세탁·목욕 서비스는 추가 비용"
        ]
      }
    ],
    "notice": "",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2003년 이전",
      "kind": "개원 (보도 기준)"
    }
  },
  {
    "id": "gyeonggi-103",
    "name": "더네이버스타운",
    "region": "경기",
    "district": "시흥시",
    "address": "경기도 시흥시 배곧5로 66-20 (배곧신도시)",
    "geo": {
      "lat": 37.38235,
      "lng": 126.7342
    },
    "type": "임대형",
    "category": [
      "중산층형"
    ],
    "phone": "",
    "images": [
      {
        "src": "images/fac/gyeonggi-103-1.jpg",
        "alt": "더네이버스타운 투시도 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-2.jpg",
        "alt": "옥상정원과 앞 공원 조감 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-3.jpg",
        "alt": "커뮤니티 라운지 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-4.jpg",
        "alt": "레스토랑 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-5.jpg",
        "alt": "북카페 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-6.jpg",
        "alt": "피트니스 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-7.jpg",
        "alt": "1층 테라스 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-8.jpg",
        "alt": "7층 테라스 세대 (CG)"
      },
      {
        "src": "images/fac/gyeonggi-103-9.jpg",
        "alt": "세미나실 (CG)"
      }
    ],
    "summary": "굿네이버스 미래재단(비영리)이 직접 운영하는 58세대 소규모 시니어타운(2026-09-14 개소, 시흥 배곧신도시). 보증금 2억 9,400만원~, 월 생활비 1인 158만원~ (관리비 + 의무식 60식). 바로 앞 공원·해안 산책로, 간호사·사회복지사 건강관리, 전세권 설정 가능.",
    "tags": [
      "굿네이버스 미래재단 직영 (비영리)",
      "58세대 소규모 공동체",
      "의무식 월 60식 (1식 10,500원)",
      "보증금+월세 전환 가능",
      "전세권 설정 가능",
      "간호사·사회복지사 상주",
      "방문요양 연계 (돌보인)",
      "배곧 해안공원·2만 평 공원 앞"
    ],
    "prices": [
      {
        "area": "1룸 A1·A2 (전용 38.59~40.57㎡ / 실사용 13.26~13.95평, 20세대)",
        "deposit": 29400,
        "monthly": 95,
        "meal": 63,
        "includes": [
          "시스템 에어컨",
          "냉장고",
          "인덕션",
          "비데",
          "드럼세탁기·건조기",
          "주 1회 청소"
        ],
        "note": "보증금 2억 9,400만~3억 190만원 · 월 관리비 1인 95만원 / 2인 115만원 (2인은 A2만) · 의무식 월 60식 1인 63만원 / 2인 126만원 (1식 10,500원) · 월 생활비 합계 1인 158만원 · 2인 합계 241만원",
        "monthly2": 115,
        "mon1": 158,
        "mon2": 241
      },
      {
        "area": "1.5룸 B (전용 45.36㎡ / 실사용 16.71평, 6세대)",
        "deposit": 33460,
        "monthly": 115,
        "meal": 63,
        "includes": [
          "시스템 에어컨",
          "냉장고",
          "인덕션",
          "비데",
          "드럼세탁기·건조기",
          "주 1회 청소"
        ],
        "note": "보증금 3억 3,460만~3억 5,530만원 · 월 관리비 1인 115만원 / 2인 135만원 · 의무식 월 60식 1인 63만원 / 2인 126만원 (1식 10,500원) · 월 생활비 합계 1인 178만원 · 2인 합계 약 261만원",
        "monthly2": 135,
        "mon1": 178,
        "mon2": 261
      },
      {
        "area": "2룸 C·D·E·F (전용 59.99~76.09㎡ / 실사용 21.33~25.68평, 29세대)",
        "deposit": 44520,
        "monthly": 135,
        "meal": 63,
        "includes": [
          "시스템 에어컨",
          "냉장고",
          "인덕션",
          "비데",
          "드럼세탁기·건조기",
          "주 1회 청소",
          "화장실 2개"
        ],
        "note": "보증금 4억 4,520만~5억 8,650만원 · 월 관리비 1인 135~155만원 / 2인 최대 175만원 (155~175만원) · 의무식 월 60식 1인 63만원 / 2인 126만원 (1식 10,500원) · 월 생활비 합계 1인 198~218만원 · 2인 합계 약 281~301만원",
        "monthly2": 175,
        "mon1": 198,
        "mon2": 301
      },
      {
        "area": "2룸 테라스 T1·T2·T3 (전용 54.29~61.25㎡ / 7층 야외 테라스, 3세대)",
        "deposit": 43500,
        "monthly": 135,
        "meal": 63,
        "includes": [
          "시스템 에어컨",
          "냉장고",
          "인덕션",
          "비데",
          "드럼세탁기·건조기",
          "주 1회 청소"
        ],
        "note": "보증금 4억 3,500만~4억 9,500만원 · 월 관리비 1인 135~145만원 / 2인 최대 165만원 (155~165만원) · 의무식 월 60식 1인 63만원 / 2인 126만원 (1식 10,500원) · 월 생활비 합계 1인 198~208만원 · 2인 합계 약 281~291만원",
        "monthly2": 165,
        "mon1": 198,
        "mon2": 291
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상, 단독취사 등 독립생활 가능한 분 (배우자는 60세 미만도 동반 입주 가능) · 부양 중인 24세 미만 자녀·손자녀, 보건복지부령 장애로 부양 중인 24세 이상 자녀·손자녀 동반 가능 · 굿네이버스 '나눔과 좋은 이웃 공동체' 취지 공감 · 단독생활이 어려운 중증 질환자·전염성 질환자는 입주 제한 가능"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "있음",
        "rank": "공식 입주안내: 보증금 완납 후 전세권 설정 가능 (노인복지법). 잔금 전 등기부등본으로 선순위 근저당·신탁 여부, 1순위 설정 여부, 설정 비용 부담, 전입신고·확정일자를 확인하세요."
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
        "penalty": "기본 계약기간 3년 — 중도 해지 조건은 계약서 확인"
      },
      "checkedAt": "2026-12-03",
      "sources": [
        "더네이버스타운 공식 홈페이지 (gntown.or.kr, 2026-12 확인)",
        "공빠TV 영상 (2026-09)"
      ]
    },
    "entities": {
      "developer": "굿네이버스 미래재단",
      "builder": "(주)보미건설",
      "builtYear": 2026,
      "operator": "재단법인 굿네이버스 미래재단 (비영리, 2020 설립 · 굿네이버스 1991 설립)",
      "operatingSince": 2026,
      "otherSites": null,
      "registered": {
        "status": "있음",
        "authority": "노인복지주택 (노인복지법)"
      },
      "auditReport": {
        "public": false,
        "url": ""
      },
      "history": [],
      "checkedAt": "2026-12-03"
    },
    "services": {
      "mealsPerDay": null,
      "hospital": {
        "name": "시화병원 (협약)",
        "distance": "약 15분"
      },
      "nurse": "간호사·사회복지사 상주 (헬스케어센터)",
      "shuttle": true,
      "list": [
        "연 1회 종합 건강검진 (협력 의료기관)",
        "세대 내 응급호출기·무동작 감지 센서·비상 호출",
        "만성질환 관리·인지 예방 프로그램·운동 처방",
        "청소 주 1회 (추가 유료)",
        "전담 사회복지사 생활 상담",
        "부재중 세대관리·우편/택배 서비스",
        "금융·상속·법률 전문가 상담 연계",
        "셔틀버스 (타운 인근 주요 동선)"
      ],
      "programs": [
        "더네이버스 아카데미 (은퇴교육·전문가 특강)",
        "건강 강좌",
        "디지털·AI 활용 교육",
        "미술·서예·음악 취미 클래스",
        "지역 교류 행사 (바자회·콘서트)",
        "배곧 자연 산책로 걷기",
        "시니어 리빙랩",
        "국내·해외 자원봉사 (굿네이버스 사업장)"
      ]
    },
    "trial": {
      "available": null,
      "options": [],
      "price": ""
    },
    "mealTrial": {
      "available": true,
      "lunch": true,
      "dinner": null,
      "days": "행사 시 운영 (2026-09-21~10-07 월·수·금 11:00~13:00 무료 식사체험 진행)",
      "price": "무료 (행사 기간)"
    },
    "reviews": [],
    "featured": false,
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [
        {
          "label": "신세계 시흥 프리미엄 아울렛",
          "dist": "(도보 5분)"
        },
        {
          "label": "롯데마트 시흥 배곧점",
          "dist": ""
        },
        {
          "label": "CGV 배곧",
          "dist": ""
        },
        {
          "label": "배곧 아브뉴프랑",
          "dist": ""
        },
        {
          "label": "소래포구",
          "dist": ""
        }
      ],
      "note": "시흥 배곧신도시 · 월판선·신안산선 개통 예정"
    },
    "sources": [
      {
        "label": "더네이버스타운 입주·시설 안내 정리 (2026 공식 안내 기준, 사용자 제공)",
        "url": ""
      },
      {
        "label": "더네이버스타운 공식 홈페이지 (gntown.or.kr, 2026-12 확인)",
        "url": "https://gntown.or.kr/customer.php"
      },
      {
        "label": "공빠TV 「월 생활비 158만원 비영리 법인이 만든 중산층 맞춤 실버타운! (더네이버스타운)」 (2026-09 영상)",
        "url": "https://www.youtube.com/watch?v=CsgmBYo24Rs"
      },
      {
        "label": "공빠TV 「드디어 만들었습니다! 중산층을 위한 실버타운 (더네이버스타운)」 (2026-09 영상)",
        "url": "https://www.youtube.com/watch?v=rb7frRRIzCM"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-03",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 60,
      "mandatoryUnit": "식/월",
      "perMeal": 10500,
      "kitchenInUnit": true,
      "alternatives": [
        "매일 3식 · 한상차림 (뷔페 아님)",
        "한식·중식·일식·양식 메뉴",
        "명절·생신·기념일 특별식 · 가족 연회식 (사전예약)",
        "영양사 1:1 상담·관리식",
        "시흥 프리미엄 아울렛 식당가·푸드코트 (도보 5분)",
        "배곧 중심상가 음식점·반찬가게·배달"
      ],
      "note": "1층 레스토랑 (앞 공원 조망, 개방형) · 영양사·전문 조리사 상주 · 매일 3식 한상차림 · 의무식 1인 월 60식 (부부 120식), 1식 10,500원 — 1인 63만원 / 2인 126만원 · 미사용 식수 이월·초과 이용 정산은 약관 확인 · 전 세대 주방(싱크대·인덕션) 취사 가능"
    },
    "scale": {
      "households": 58,
      "floors": "지하 2층 · 지상 7층",
      "builtYear": 2026,
      "note": "노인복지주택 58세대 · 대지 1,600.30㎡ · 연면적 7,148.98㎡ · 시공 (주)보미건설 · PM (주)우미에스테이트"
    },
    "community": [
      "공원 조망 레스토랑",
      "북카페",
      "피트니스 (시니어 운동기구·매일 아침 건강체조)",
      "간호사실 (디지털 헬스케어)",
      "세미나실·커뮤니티 라운지",
      "코인세탁실",
      "1층 개방형 테라스",
      "7층 테라스",
      "옥상정원"
    ],
    "medical": {
      "inHouse": "단지 내 입점 병·의원 없음 · 간호사실(헬스케어센터): 상주 간호사·사회복지사의 초기 건강평가·1:1 건강상담·건강 모니터링, 세대 내 무동작 감지 돌봄, 24시간 응급대응 지원 · AI 스마트 돌봄 (시니스트 협약)",
      "nurse24": null,
      "generalHospital": {
        "name": "시화병원 (의료 MOU — 전용 건강검진·의료자문·진료 연계, 차로 약 15분) · 인천힘찬종합병원 (약 2.8km) · 가천대 길병원 (차로 약 20분) · 배곧 서울대병원 (2029 개원 예정, 차로 약 5분)",
        "distance": "차로 약 15분",
        "minutes": 15
      },
      "partners": [
        "시화병원 (남촌의료재단) — 전용 건강검진·의료자문",
        "배곧누리의원 — 건강상담·건강강좌",
        "배곧건치과의원 — 치과 상담·예방교육"
      ]
    },
    "transport": {
      "subway": {
        "name": "오이도역 (4호선·수인분당선) · 월곶역 (수인분당선) — 버스 환승 (도보 역세권 아님)",
        "walkMinutes": null
      },
      "busStop": "오이도역 2번 출구 99-2·70번 → 배곧누리초 하차 / 월곶역 1번 출구 32·99-2번 · 광역 3400·6502번 (사당역) / 3500번 (서울대입구역) · 제3경인·영동·평택시흥고속도로·서해안로 접근",
      "shuttle": {
        "available": true,
        "route": "상담 방문 셔틀: 사당역 (월·수·금) · 오이도역 / 입주민 셔틀: 타운 인근 주요 동선",
        "freq": ""
      }
    },
    "green": {
      "garden": true,
      "trail": true,
      "parkNearby": "바로 앞 2만 평 공원 산책로 · 배곧생명공원 · 배곧한울공원 (15km 해안 산책로) · 갯골생태공원",
      "farm": null,
      "note": "1층 로비·테라스·레스토랑이 앞 근린공원·산책로와 바로 연결 · 옥상정원 · 7층 테라스 (소규모 단지라 실내 수영장·대형 사우나·스크린골프는 없음)"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "58세대 단독 노인복지주택으로 단지 내 너싱홈(요양원) 없음 — 아모르파티 꿈의요양원과 업무협약 (2026-04)",
      "inHouseCare": true,
      "inHouseCareNote": "입주 시 개인별 지원 계획 수립, 인지기능 평가·치매예방 프로그램과 간호사 중심 건강관리. 경증 돌봄·장기요양등급 판정 시 외부 방문요양 연계로 세대 내 돌봄 (돌보인 방문요양센터 협약 2026-11-25: 방문요양 연계·등급 신청 지원). 중증 치매·와상 등 상시 간병 단계는 외부 요양원·요양병원으로 이동 — 계약 시 퇴소 기준 약관 확인 필수. 하나은행 자산관리 협약으로 병원비·요양비·간병비 관리 서비스 연계",
      "nearby": [
        {
          "name": "아모르파티 꿈의요양원",
          "type": "요양원 · 업무협약 2026-04",
          "distance": ""
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "2026-09",
    "notice": "",
    "built": {
      "when": "2026년 9월",
      "kind": "개원"
    },
    "contractDocs": "입주 절차: 전화·온라인 예약 → 방문 상담 → 계약(계약금 10%) → 입주(잔금 납부). 기본 계약기간 3년. 계약 시 구비서류: 주민등록등본·신분증·도장 (계약일 기준 3개월 이내 발행분).",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "priceTables": [
      {
        "title": "보증금·월 관리비 (공식 홈페이지 2026-12)",
        "head": [
          "타입 (세대수)",
          "① 보증금형",
          "② 보증금+월세 (1억 전환 시)",
          "월 관리비 1인",
          "월 관리비 2인"
        ],
        "rows": [
          [
            "1룸 A1·A2 (20)",
            "2억 9,400만 ~ 3억 190만원",
            "1억 9,400만 ~ 2억 190만원 + 월 41만 7천원",
            "95만원",
            "115만원 (A2만)"
          ],
          [
            "1.5룸 B (6)",
            "3억 3,460만 ~ 3억 5,530만원",
            "2억 3,460만 ~ 2억 5,530만원 + 월 41만 7천원",
            "115만원",
            "135만원"
          ],
          [
            "2룸 C·D·E·F (29)",
            "4억 4,520만 ~ 5억 8,650만원",
            "3억 4,520만 ~ 4억 8,650만원 + 월 41만 7천원",
            "135 ~ 155만원",
            "155 ~ 175만원"
          ],
          [
            "2룸 테라스 T1·T2·T3 (3)",
            "4억 3,500만 ~ 4억 9,500만원",
            "3억 3,500만 ~ 3억 9,500만원 + 월 41만 7천원",
            "135 ~ 145만원",
            "155 ~ 165만원"
          ]
        ],
        "notes": [
          "보증금+월세 전환 시 전환 월세액과 조기계약 할인 여부는 시점에 따라 달라지니 상담 시 확인하세요.",
          "월 관리비 포함: 직원 인건비·커뮤니티 시설 및 생활지원 서비스 이용료·시설 유지비·제세공과·주 1회 세대 청소 (추가 청소 유료).",
          "별도: 세대별 난방·전기·상하수도·통신비 실비 정산.",
          "월 생활비는 매년 물가·인건비 상승률에 따라 조정될 수 있습니다."
        ]
      },
      {
        "title": "월 생활비 합계 (관리비 + 의무식 60식, 공과금 별도)",
        "head": [
          "타입",
          "월 관리비 1인 / 2인",
          "의무식비 1인 / 2인",
          "월 생활비 1인",
          "월 생활비 2인"
        ],
        "rows": [
          [
            "1룸 A1·A2",
            "95만원 / 115만원 (A2만)",
            "63만원 / 126만원",
            "158만원",
            "241만원"
          ],
          [
            "1.5룸 B",
            "115만원 / 약 135만원",
            "63만원 / 126만원",
            "178만원",
            "약 261만원"
          ],
          [
            "2룸 C·D·E·F",
            "135~155만원 / 155~175만원",
            "63만원 / 126만원",
            "198~218만원",
            "약 281~301만원"
          ],
          [
            "2룸 테라스 T1·T2·T3",
            "135~145만원 / 155~165만원",
            "63만원 / 126만원",
            "198~208만원",
            "약 281~291만원"
          ]
        ],
        "notes": [
          "의무식: 1인 월 60식 (부부 2인은 월 120식), 1식 10,500원 (2026-10 확인 기준).",
          "하루 3식(월 90식)으로 먹을 경우 참고: 1룸 최저가 기준 1인 약 189.5만원, 부부 2인(180식) 약 304만원.",
          "미사용 식수 이월·60식 초과 이용 정산 규정은 입주 시점 운영 약관으로 확인하세요."
        ]
      },
      {
        "title": "타입별 면적 (공식 홈페이지)",
        "head": [
          "타입",
          "세대",
          "전용면적",
          "공급면적",
          "실사용 면적"
        ],
        "rows": [
          [
            "38A1 (1룸)",
            "15실",
            "38.59㎡ (11.67평)",
            "48.77㎡ (14.75평)",
            "43.84㎡ (13.26평)"
          ],
          [
            "40A2 (1룸)",
            "5실",
            "40.57㎡ (12.27평)",
            "51.28㎡ (15.51평)",
            "46.13㎡ (13.95평)"
          ],
          [
            "45B (1.5룸)",
            "6실",
            "45.36㎡ (13.72평)",
            "57.33㎡ (17.34평)",
            "55.23㎡ (16.71평)"
          ],
          [
            "59C (2룸)",
            "12실",
            "59.99㎡ (18.15평)",
            "75.82㎡ (22.94평)",
            "70.49㎡ (21.33평)"
          ],
          [
            "66D (2룸)",
            "6실",
            "66.45㎡ (20.10평)",
            "83.99㎡ (25.41평)",
            "81.82㎡ (24.75평)"
          ],
          [
            "76E (2룸)",
            "6실",
            "76.09㎡ (23.02평)",
            "96.17㎡ (29.09평)",
            "84.89㎡ (25.68평)"
          ],
          [
            "72F (2룸)",
            "5실",
            "72.54㎡ (21.94평)",
            "91.68㎡ (27.73평)",
            "83.35㎡ (25.21평)"
          ],
          [
            "61T1 (테라스)",
            "1실",
            "61.25㎡ (18.53평)",
            "77.41㎡ (23.42평)",
            "90.66㎡ (27.43평)"
          ],
          [
            "59T2 (테라스)",
            "1실",
            "59.79㎡ (18.09평)",
            "75.57㎡ (22.86평)",
            "88.35㎡ (26.73평)"
          ],
          [
            "54T3 (테라스)",
            "1실",
            "54.29㎡ (16.42평)",
            "68.62㎡ (20.76평)",
            "83.70㎡ (25.32평)"
          ]
        ],
        "notes": [
          "전 세대 발코니(서비스 면적)·무단차(BF) 설계, 빌트인 냉장고·세탁기·건조기·시스템 에어컨·인덕션 기본 제공.",
          "2룸은 전 세대 화장실 2개 (54T3 제외), 7층은 야외 테라스 특화 세대입니다."
        ]
      }
    ],
    "videos": [
      {
        "url": "https://youtu.be/5QRODBESZNM",
        "title": "좋은 이웃과 함께 살아가는 '더네이버스타운' 소개 (굿네이버스 미래재단)",
        "img": "images/short-5QRODBESZNM.jpg"
      }
    ],
    "map": {
      "img": "images/map/gyeonggi-103.jpg",
      "note": "배곧5로 · 배곧누리초 인근 기준 (대략 위치)"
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
    "summary": "동해 망상 바닷가 근처 온천형 실버타운. 공빠TV 소개 기준 보증금 1억대, 월 생활비 약 140만원(하루 3식 포함)의 가성비 시설입니다.",
    "tags": [
      "온천"
    ],
    "prices": [
      {
        "area": "기본형",
        "deposit": 10000,
        "monthly": 140,
        "meal": 0,
        "includes": [
          "하루 3식",
          "온천"
        ],
        "note": "공빠TV 영상(2026-09): 보증금 1억대, 월 생활비 140만원 (식사 포함) — 정확한 금액은 상담 시 확인",
        "mon1": 140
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
    "updatedAt": "2026-12-02",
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
      },
      {
        "label": "공빠TV 「가성비 최강 보증금 1억대, 월 생활비 140만원 실버타운」 (2026-09 영상)",
        "url": "https://www.youtube.com/watch?v=tj7LenA3GAo"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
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
      "nursingHome": false,
      "nursingHomeNote": "강원도 복지시설 목록상 '노인주거복지시설'로만 등록(노인의료복지시설 목록에는 없음)",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": "",
    "built": {
      "when": "2004년",
      "kind": "개원"
    }
  },
  {
    "id": "daejeon-001",
    "name": "사이언스빌리지",
    "region": "대전",
    "district": "유성구",
    "address": "대전광역시 유성구 대덕대로 522",
    "geo": {
      "lat": 36.379325,
      "lng": 127.379639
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
        "공개 자료(언론 보도), 시설 확인 전"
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
    "openPlanned": "",
    "map": {
      "img": "images/map/daejeon-001.jpg",
      "note": ""
    },
    "built": {
      "when": "2019년",
      "kind": "준공"
    }
  },
  {
    "id": "chungbuk-001",
    "name": "청주 아침햇살 실버빌리지",
    "region": "충북",
    "district": "청주시",
    "address": "충청북도 청주시",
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
        "note": "헬스케어헤럴드 2025-08 기사: 보증금 3,000만~1억3,000만원, 월 생활비 식사·공과금 포함 100만원대. 정확한 월 금액 미확인."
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
        "공개 자료(언론 보도), 시설 확인 전"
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
        "distance": "주변(거리 확인 중)"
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
    "openPlanned": "",
    "built": {
      "when": "",
      "kind": "확인 중"
    }
  },
  {
    "id": "busan-001",
    "name": "흰돌실버타운",
    "region": "부산",
    "district": "수영구",
    "address": "부산광역시 수영구 망미동 수영로680번길 일대",
    "geo": {
      "lat": 35.170341,
      "lng": 129.099109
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
        "deductions": "기사상 '퇴소 시 보증금 전액 반환', 계약서 확인 중",
        "deathOrHospital": "",
        "penalty": ""
      },
      "checkedAt": "2026-11-30",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
      "nursingHomeNote": "단지 내 '요양센터'가 있다고 보도, 노인요양시설(요양원) 여부 확인 중",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": []
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": "",
    "map": {
      "img": "images/map/busan-001.jpg",
      "note": ""
    },
    "built": {
      "when": "2017년 10월",
      "kind": "사용승인 (건축물 정보 기준)"
    }
  },
  {
    "id": "busan-002",
    "name": "라우어 시니어타운 (구 라티브 E동 포함)",
    "region": "부산",
    "district": "기장군",
    "address": "부산광역시 기장군 기장읍 동부산관광1로 60 (오시리아관광단지)",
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
    "summary": "부산 기장 오시리아관광단지(메디타운)의 944세대 시니어타운. 2026년 10월 1일 유료양로시설이던 '라티브'가 노인복지주택으로 용도 변경돼 '라우어 E동'으로 통합 — 기존 라우어(A~D동 574세대)와 함께 하나의 체계로 운영. 보증금 2억 7,600만~18억 200만원, 월 생활비 1인 151만원부터.",
    "tags": [
      "임대형",
      "대단지",
      "한방병원·메디컬센터 단지 내(보도)",
      "라티브",
      "전세권 설정 가능",
      "구 라티브 = 라우어 E동"
    ],
    "prices": [
      {
        "area": "D1타입 · 전용 9.5평 / 공급 15.7평 (E동)",
        "deposit": 27600,
        "monthly": 151,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인 식비 36만원)",
          "주 2회 하우스키핑",
          "커뮤니티 시설 이용",
          "기본 건강관리 서비스"
        ],
        "note": "보증금 2억 7,600만 ~ 3억 100만원 · 일반관리비 115만 + 식비 36만(30식) = 1인 151만 / 2인 202만원",
        "monthly2": 202,
        "mon1": 151,
        "mon2": 202
      },
      {
        "area": "G1타입 · 전용 14.8평 / 공급 24.5평 (E동)",
        "deposit": 43800,
        "monthly": 212,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인 식비 36만원)",
          "주 2회 하우스키핑",
          "커뮤니티 시설 이용",
          "기본 건강관리 서비스"
        ],
        "note": "보증금 4억 3,800만 ~ 4억 9,400만원 · 일반관리비 176만 + 식비 36만(30식) = 1인 212만 / 2인 263만원",
        "monthly2": 263,
        "mon1": 212,
        "mon2": 263
      },
      {
        "area": "S1타입 · 전용 19.0평 / 공급 31.4평 (E동)",
        "deposit": 57500,
        "monthly": 248,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인 식비 36만원)",
          "주 2회 하우스키핑",
          "커뮤니티 시설 이용",
          "기본 건강관리 서비스"
        ],
        "note": "보증금 5억 7,500만 ~ 6억 300만원 · 일반관리비 212만 + 식비 36만(30식) = 1인 248만 / 2인 299만원",
        "monthly2": 299,
        "mon1": 248,
        "mon2": 299
      },
      {
        "area": "A2타입 · 전용 19.4평 / 공급 27.3평 (A~D동)",
        "deposit": 41900,
        "monthly": 214,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인 식비 36만원)",
          "주 2회 하우스키핑",
          "커뮤니티 시설 이용",
          "기본 건강관리 서비스"
        ],
        "note": "보증금 4억 1,900만 ~ 5억 900만원 · 일반관리비 178만 + 식비 36만(30식) = 1인 214만 / 2인 265만원",
        "monthly2": 265,
        "mon1": 214,
        "mon2": 265
      },
      {
        "area": "B1타입 · 전용 25.7평 / 공급 36.1평 (A~D동)",
        "deposit": 56700,
        "monthly": 271,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인 식비 36만원)",
          "주 2회 하우스키핑",
          "커뮤니티 시설 이용",
          "기본 건강관리 서비스"
        ],
        "note": "보증금 5억 6,700만 ~ 6억 5,700만원 · 일반관리비 235만 + 식비 36만(30식) = 1인 271만 / 2인 322만원",
        "monthly2": 322,
        "mon1": 271,
        "mon2": 322
      },
      {
        "area": "C타입 · 전용 31.5평 / 공급 44.2평 (A~D동)",
        "deposit": 79300,
        "monthly": 313,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인 식비 36만원)",
          "주 2회 하우스키핑",
          "커뮤니티 시설 이용",
          "기본 건강관리 서비스"
        ],
        "note": "보증금 7억 9,300만 ~ 8억 8,300만원 · 일반관리비 277만 + 식비 36만(30식) = 1인 313만 / 2인 364만원",
        "monthly2": 364,
        "mon1": 313,
        "mon2": 364
      },
      {
        "area": "P1타입 · 전용 55.1평 / 공급 77.3평 (A~D동)",
        "deposit": 168200,
        "monthly": 413,
        "meal": 0,
        "includes": [
          "식사 월 30식 (1인 식비 36만원)",
          "주 2회 하우스키핑",
          "커뮤니티 시설 이용",
          "기본 건강관리 서비스"
        ],
        "note": "보증금 16억 8,200만 ~ 18억 200만원 · 일반관리비 377만 + 식비 36만(30식) = 1인 413만 / 2인 449만원",
        "monthly2": 449,
        "mon1": 413,
        "mon2": 449
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상 입주 가능 (배우자 연령 무관) · 임대형 노인복지주택으로 주택 수에 포함되지 않아 취득세·재산세·종합부동산세 등 보유세 부담 없음"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "가능",
        "rank": "잔금 납부 시 입주자 명의 전세권 설정 등기 및 등기부등본 제공(공식 입주 조건) · 라티브(E동)도 전세권 설정 가능 조건으로 공급 — 잔금 전 등기부로 선순위 근저당·신탁 등기, 1순위 여부, 설정 비용 부담 주체 확인"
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
        "penalty": "기본 계약 2년 (의무 거주 2년), 이전 퇴소 시 위약금 발생 가능 · 퇴소 시 계약 조건에 따라 보증금 반환"
      },
      "checkedAt": "2026-12-03",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "㈜썬시티(라우어 시니어타운 시행으로 추정, 확인 중)",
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
        "2026-11 라티브 시설 종류 양로시설→노인복지주택 변경 보도",
        "2026-10-01 라티브 유료양로시설 → 노인복지주택 용도 변경, 라우어 E동으로 통합"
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
        "기본 건강관리 서비스 (월 생활비 포함)",
        "주 2회 하우스키핑 (월 생활비 포함)",
        "기본 건강관리 서비스 (월 생활비 포함)"
      ],
      "shuttle": null
    },
    "trial": {
      "available": true,
      "options": [
        "1주일 입주체험",
        "한 달 체험숙박"
      ],
      "price": "상담 시 안내",
      "note": "공빠TV가 1주일 입주체험·한 달 체험숙박 후기 영상을 올림 (2025~2026)"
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
    "updatedAt": "2026-12-03",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 부산 기장군 오시리아관광단지(부산 외곽)"
    },
    "sources": [
      {
        "label": "라우어 2026년 공식 비용안내 기준 정리 자료 (2026-12 제공 · 공식 홈페이지 lhoursenior.co.kr 기준 요약)",
        "url": ""
      },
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
        "label": "이코노미스트 노인복지주택 관련 기사(2023-05), VL르웨스트·VL라우어 임대형, 최소 의무거주 2년 언급",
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
        "label": "COCONEWS 기장 라티브 라우어 계약·입주 정리",
        "url": "https://coconews.co.kr/2025/08/16/%EA%B8%B0%EC%9E%A5-%EB%9D%BC%ED%8B%B0%EB%B8%8C-%EB%9D%BC%EC%9A%B0%EC%96%B4-%EC%8B%9C%EB%8B%88%EC%96%B4%ED%95%98%EC%9A%B0%EC%8A%A4-%EA%B3%84%EC%95%BD-%EB%B0%8F-%EC%9E%85%EC%A3%BC-%EC%B4%9D%EC%A0%95/"
      },
      {
        "label": "한국경제 관련 기사(2026-09)",
        "url": "https://www.hankyung.com/article/2026090327851"
      },
      {
        "label": "공빠TV 「월 150만원에 살 수 있다고? 부산 최고급 실버타운 가격 공개합니다」 (2026-11 영상)",
        "url": "https://www.youtube.com/watch?v=D0Hl2IoPLXo"
      },
      {
        "label": "공빠TV 「실버타운에서 1주일 살아봤더니 — 라우어 시니어타운 입주체험 찐후기」 (2026-10 영상)",
        "url": "https://www.youtube.com/watch?v=fof9St7LZLA"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심근교형",
    "meal": {
      "mandatory": 30,
      "mandatoryUnit": "식/월",
      "perMeal": 12000,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "의무식 1인 월 30식 (1식 1만 2,000원, 월 36만원) — 월 생활비에 포함 · 2인 거주 시 추가 1인 30식 · 추가 식사 정산·미사용 식수 이월·부가세는 계약 시점 운영 규정 확인"
    },
    "scale": {
      "households": 944,
      "floors": "지하4층~지상18층(7개동)",
      "builtYear": 2025,
      "note": "라우어 A~D동 574세대 + 구 라티브(현 E동, 당초 408실·370세대) 통합 944세대 · 2025년 2월 준공 보도"
    },
    "community": [
      "16층 루프톱 가든",
      "천연잔디 골프장(단지, 보도)"
    ],
    "medical": {
      "inHouse": "건강관리센터 24시간 간호사 상주 · 단지 내 무이재한방병원(2026-03 개원, 양·한방 협진)",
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
      "trail": null,
      "parkNearby": "",
      "farm": null,
      "note": "루프톱 가든·천연잔디 골프장 보도"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "구 라티브(헬스케어 레지던스)는 2026-10-01 노인복지주택으로 용도 변경돼 라우어 E동으로 통합. 요양원 여부 미확인",
      "inHouseCare": true,
      "inHouseCareNote": "건강관리센터 24시간 간호사 상주, 단지 내 한방병원 협진(파이낸셜뉴스 2026-11). 1~2인실 케어 서비스 유지 여부는 상담 시 확인",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "built": {
      "when": "2025년 2월",
      "kind": "준공"
    },
    "priceTables": [
      {
        "title": "타입별 보증금 (2026년 공식 비용안내 기준)",
        "groupFirst": true,
        "head": [
          "구분",
          "타입 (전용 / 공급)",
          "보증금 (타입·층별)"
        ],
        "rows": [
          [
            "구 라티브 (현 E동 · 중소형)",
            "D1 · 9.5평 / 15.7평",
            "2억 7,600만 ~ 3억 100만원"
          ],
          [
            "구 라티브 (현 E동 · 중소형)",
            "G1 · 14.8평 / 24.5평",
            "4억 3,800만 ~ 4억 9,400만원"
          ],
          [
            "구 라티브 (현 E동 · 중소형)",
            "S1 · 19.0평 / 31.4평",
            "5억 7,500만 ~ 6억 300만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "A2 · 19.4평 / 27.3평",
            "4억 1,900만 ~ 5억 900만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "B1 · 25.7평 / 36.1평",
            "5억 6,700만 ~ 6억 5,700만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "C · 31.5평 / 44.2평",
            "7억 9,300만 ~ 8억 8,300만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "P1 · 55.1평 / 77.3평",
            "16억 8,200만 ~ 18억 200만원"
          ]
        ],
        "notes": [
          "보증금 전체 구간 2억 7,600만 ~ 18억 200만원 (타입·층수별)",
          "기본 계약 2년 (의무 거주 2년) · 재계약 시 보증금 변동 가능",
          "초기 분양 계약 세대는 10년 보증금 동결 등 별도 조건이 있을 수 있어, 신규 계약·전매·잔여 세대 여부에 따라 계약서 확인"
        ]
      },
      {
        "title": "타입별 월 생활비 (일반관리비 + 기본 식비 30식)",
        "groupFirst": true,
        "head": [
          "구분",
          "타입 · 일반관리비",
          "월 생활비 (1인 · 2인)"
        ],
        "rows": [
          [
            "구 라티브 (현 E동 · 중소형)",
            "D1 · 관리비 115만원",
            "151만 · 202만원"
          ],
          [
            "구 라티브 (현 E동 · 중소형)",
            "G1 · 관리비 176만원",
            "212만 · 263만원"
          ],
          [
            "구 라티브 (현 E동 · 중소형)",
            "S1 · 관리비 212만원",
            "248만 · 299만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "A2 · 관리비 178만원",
            "214만 · 265만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "B1 · 관리비 235만원",
            "271만 · 322만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "C · 관리비 277만원",
            "313만 · 364만원"
          ],
          [
            "기존 라우어 (A~D동 · 중대형)",
            "P1 · 관리비 377만원",
            "413만 · 449만원"
          ]
        ],
        "notes": [
          "1인 기준 식비 36만원(월 30식 × 1만 2,000원) 포함",
          "2인 거주 시 D1~C타입 월 51만원 가산 (추가 1인 의무식 36만 + 2인 추가 관리·서비스비 15만) · P1타입은 36만원 가산",
          "별도 비용: 세대별 공과금(전기·수도·난방 등), 부가가치세, 유료 선택 서비스(추가 케어·룸서비스 등) · 최저임금·물가에 따라 변동 가능",
          "참고: 구 라티브 최초 분양(2023년 말) 당시 A·B타입 1인 163만~173.6만, C타입 201만~248만원으로 안내 → 통합 후 위 체계로 재편"
        ]
      }
    ]
  },
  {
    "id": "jeonbuk-001",
    "name": "서울시니어스 고창타워",
    "region": "전북",
    "district": "고창군",
    "address": "전북특별자치도 고창군 고창읍 석정2로 153",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "분양형",
    "category": [
      "의료특화형"
    ],
    "phone": "",
    "images": [
      {
        "src": "images/fac/jeonbuk-001-1.jpg",
        "alt": "서울시니어스 고창타워 외관"
      },
      {
        "src": "images/fac/jeonbuk-001-2.jpg",
        "alt": "웰파크시티 단지 전경"
      },
      {
        "src": "images/fac/jeonbuk-001-3.jpg",
        "alt": "체험입주 객실 (F타입)"
      },
      {
        "src": "images/fac/jeonbuk-001-4.jpg",
        "alt": "객실 주방 (빌트인 세탁기·냉장고)"
      },
      {
        "src": "images/fac/jeonbuk-001-5.jpg",
        "alt": "석정온천 휴스파"
      }
    ],
    "summary": "2017년 문을 연 539세대 리조트형 실버타운. 웰파크시티 안에 게르마늄 온천·골프장·방장산 산책길·병원이 함께 있습니다.",
    "tags": [
      "체험입주 운영(2박~30일)",
      "장기숙박(힐링카운티)",
      "게르마늄 온천",
      "의무식 월 30식",
      "월 관리비+식비 47만원~"
    ],
    "prices": [
      {
        "area": "47.09㎡",
        "deposit": 0,
        "monthly": 17,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 47만 1,690원 · 2인 77만 1,690원",
        "monthly2": 77,
        "mon1": 47,
        "mon2": 77
      },
      {
        "area": "66.84㎡",
        "deposit": 0,
        "monthly": 24,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 54만 3,810원 · 2인 84만 3,810원",
        "monthly2": 84,
        "mon1": 54,
        "mon2": 84
      },
      {
        "area": "72.47㎡",
        "deposit": 0,
        "monthly": 26,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 56만 3,720원 · 2인 86만 3,720원",
        "monthly2": 86,
        "mon1": 56,
        "mon2": 86
      },
      {
        "area": "92.04㎡",
        "deposit": 0,
        "monthly": 36,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 65만 5,930원 · 2인 95만 5,930원",
        "monthly2": 96,
        "mon1": 66,
        "mon2": 96
      },
      {
        "area": "94.56㎡",
        "deposit": 0,
        "monthly": 34,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 64만 4,720원 · 2인 94만 4,720원",
        "monthly2": 94,
        "mon1": 64,
        "mon2": 94
      },
      {
        "area": "109.07㎡",
        "deposit": 0,
        "monthly": 40,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 69만 8,480원 · 2인 99만 8,480원",
        "monthly2": 100,
        "mon1": 70,
        "mon2": 100
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "만 60세 이상, 건강 진단상 독립생활 가능(부부 중 1명이 60세 이상이면 배우자는 60세 미만도 가능). 계약 전 문진으로 확인"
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
      "options": [
        "2박 3일",
        "7일",
        "15일",
        "30일",
        "장기숙박(힐링카운티)"
      ],
      "price": "2박 3일 1인 30만원~"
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
    "updatedAt": "2026-12-02",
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
        "label": "서울시니어스타워 공식 홈페이지 (m.sst.co.kr, 2026-12-02 확인)",
        "url": "https://m.sst.co.kr"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "전원형",
    "meal": {
      "mandatory": 30,
      "mandatoryUnit": "식/월",
      "perMeal": 10000,
      "kitchenInUnit": true,
      "alternatives": [
        "그린스토리(면역식당)",
        "더라운지카페"
      ],
      "note": "1인 월 30식 의무식 · 월 30만원 (2인 60만원)"
    },
    "scale": {
      "households": 539,
      "floors": "지하 1층~지상 10층",
      "builtYear": 2017,
      "note": "2017년 10월 20일 개원"
    },
    "community": [
      "게르마늄 온천(석정온천휴스파)",
      "홀론스파·면역파동욕장",
      "골프장(석정힐CC)",
      "MTB장",
      "피트니스센터",
      "웰파크몰",
      "마트·은행"
    ],
    "medical": {
      "inHouse": "",
      "nurse24": null,
      "generalHospital": {
        "name": "석정웰파크병원 (웰파크시티 안)",
        "distance": "단지 인접",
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
      "parkNearby": "방장산 자연휴양림, 황톳길",
      "farm": null,
      "note": "단지 내 게르마늄 온천·골프장·방장산 산책 코스"
    },
    "care": {
      "nursingHome": true,
      "nursingHomeNote": "웰파크시티 안 석정웰파크요양병원·석정웰파크병원 운영",
      "inHouseCare": null,
      "inHouseCareNote": "",
      "nearby": [
        {
          "name": "석정웰파크요양병원",
          "type": "요양병원",
          "distance": "웰파크시티 안"
        }
      ]
    },
    "group": "local",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "1인 기준 관리비·식비 (월)",
        "head": [
          "면적",
          "관리비",
          "식비",
          "합계"
        ],
        "rows": [
          [
            "47.09㎡",
            "17만 1,690원",
            "30만원",
            "47만 1,690원"
          ],
          [
            "66.84㎡",
            "24만 3,810원",
            "30만원",
            "54만 3,810원"
          ],
          [
            "72.47㎡",
            "26만 3,720원",
            "30만원",
            "56만 3,720원"
          ],
          [
            "92.04㎡",
            "35만 5,930원",
            "30만원",
            "65만 5,930원"
          ],
          [
            "94.56㎡",
            "34만 4,720원",
            "30만원",
            "64만 4,720원"
          ],
          [
            "109.07㎡",
            "39만 8,480원",
            "30만원",
            "69만 8,480원"
          ]
        ],
        "notes": []
      },
      {
        "title": "2인 기준 관리비·식비 (월)",
        "head": [
          "면적",
          "관리비",
          "식비",
          "합계"
        ],
        "rows": [
          [
            "47.09㎡",
            "17만 1,690원",
            "60만원",
            "77만 1,690원"
          ],
          [
            "66.84㎡",
            "24만 3,810원",
            "60만원",
            "84만 3,810원"
          ],
          [
            "72.47㎡",
            "26만 3,720원",
            "60만원",
            "86만 3,720원"
          ],
          [
            "92.04㎡",
            "35만 5,930원",
            "60만원",
            "95만 5,930원"
          ],
          [
            "94.56㎡",
            "34만 4,720원",
            "60만원",
            "94만 4,720원"
          ],
          [
            "109.07㎡",
            "39만 8,480원",
            "60만원",
            "99만 8,480원"
          ]
        ],
        "notes": [
          "분양형 시설로 보증금(분양가)은 상담 시 안내",
          "별도 부과: 세대 내 난방비, 급탕비, 전기료, TV 수신료 등"
        ]
      },
      {
        "title": "장기숙박 (힐링카운티)",
        "head": [
          "타입",
          "임대 보증금",
          "월 관리비"
        ],
        "rows": [
          [
            "A타입 62㎡",
            "2억 600만 ~ 2억 4,300만원",
            "12만원"
          ],
          [
            "B타입 98㎡",
            "3억 2,600만 ~ 3억 8,500만원",
            "18만원"
          ]
        ],
        "notes": [
          "수도·전기·난방·인터넷·TV 수신료 별도",
          "지정 2인 혜택: 석정온천휴스파 50% 할인, 홀론 온천 무료, 홀론휘트니스 무료, 그린스토리 식당 할인, 석정웰파크병원 종합검진 40% 할인(연 1회)"
        ]
      }
    ],
    "trialTables": [
      {
        "groupFirst": true,
        "title": "체험입주 비용 (식비·사우나·피트니스·공과금 포함)",
        "head": [
          "타입",
          "기간 (식사)",
          "1인",
          "2인"
        ],
        "rows": [
          [
            "F 47.09㎡ (원룸)",
            "2박 3일 (5식)",
            "30만원",
            "35만원"
          ],
          [
            "",
            "7일 (10식)",
            "80만원",
            "90만원"
          ],
          [
            "",
            "15일 (20식)",
            "150만원",
            "180만원"
          ],
          [
            "",
            "30일 (45식)",
            "280만원",
            "300만원"
          ],
          [
            "D 72.47㎡ (방 1·거실)",
            "2박 3일 (5식)",
            "35만원",
            "40만원"
          ],
          [
            "",
            "7일 (10식)",
            "100만원",
            "110만원"
          ],
          [
            "",
            "15일 (20식)",
            "170만원",
            "200만원"
          ],
          [
            "",
            "30일 (45식)",
            "300만원",
            "340만원"
          ],
          [
            "C 92.04㎡ (방 2·욕실 2)",
            "2박 3일 (5식)",
            "40만원",
            "50만원"
          ],
          [
            "",
            "7일 (10식)",
            "120만원",
            "130만원"
          ],
          [
            "",
            "15일 (20식)",
            "200만원",
            "230만원"
          ],
          [
            "",
            "30일 (45식)",
            "350만원",
            "380만원"
          ],
          [
            "B 94.56㎡ (방 2·욕실 2)",
            "2박 3일 (5식)",
            "40만원",
            "50만원"
          ],
          [
            "",
            "7일 (10식)",
            "120만원",
            "130만원"
          ],
          [
            "",
            "15일 (20식)",
            "200만원",
            "230만원"
          ],
          [
            "",
            "30일 (45식)",
            "350만원",
            "380만원"
          ]
        ],
        "notes": [
          "풀옵션(TV·에어컨·냉장고·쿡탑·세탁기·전자레인지·침대·소파 등)",
          "영양사 설계 식단, 헬스장·온천·문화 프로그램 이용"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정",
    "built": {
      "when": "2017년 10월",
      "kind": "개원"
    }
  }
];
