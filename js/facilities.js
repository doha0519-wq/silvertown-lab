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
      "lat": 0,
      "lng": 0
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
    "summary": "건국대학교가 운영하는 프라이빗 시니어 레지던스(2009년 개원). 건대입구역과 바로 연결되고 건국대학교병원이 2~3분 거리, 같은 건물에 펜타즈 호텔이 있습니다.",
    "tags": [
      "건국대학교 운영",
      "건국대병원 2~3분",
      "건대입구역 바로 연결",
      "호텔식 서비스",
      "24시간 간호사"
    ],
    "prices": [
      {
        "area": "A·A-1·B·B-1 타입 (공급 183.76㎡)",
        "deposit": 90000,
        "monthly": 400,
        "meal": 0,
        "includes": [
          "하우스키핑",
          "컨시어지",
          "발렛(지정 세대)"
        ],
        "note": "보증금 9억원, 월 관리비 400만~500만원 (2024-01 보도). 최신 금액은 상담 시 안내"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "입주 예정일 기준 독립생활이 가능한 60세 이상 (부부는 한 분만 60세 이상이면 가능). 상담 → 시설 투어 → 청약(입주 대기) → 건강평가 → 계약 → 입주"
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
        "penalty": "자료마다 다름: 계약기간 3년·의무거주 없음(브라보마이라이프, 시점 확인 중) / 5년 계약 입주 방식(2021 인터뷰)"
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
      "operator": "㈜더클래식500(운영 법인명은 시설 확인 중)",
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
      "programs": [
        "생신 이벤트",
        "패밀리파티(연 2회)",
        "정기 클래식 연주회",
        "문화데이 명사 강연",
        "계절별 여행"
      ],
      "list": [
        "ONE-STOP 콜센터",
        "프론트 데스크",
        "하우스키핑(딥클리닝)",
        "도어·발렛(지정 세대)",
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [
        {
          "label": "건국대학교병원",
          "dist": "약 300m(언론 보도)"
        },
        {
          "label": "건대입구역",
          "dist": "인근(거리 확인 중)"
        }
      ],
      "note": "입지 유형 판단 근거: 서울 광진구, 건대입구역 인근"
    },
    "sources": [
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
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": true,
      "alternatives": [
        "뷔페 라구뜨",
        "회원 전용 식당",
        "단지 내 롯데백화점·식당가"
      ],
      "note": "B동 3층 뷔페 라구뜨·회원 전용 식당 · 의무식 여부는 상담 시 확인"
    },
    "scale": {
      "households": null,
      "floors": "",
      "builtYear": null,
      "note": "전 세대 단일 평형(184㎡/38평형으로 보도). 세대수는 '380세대'(보도자료)와 '400여 가구'(언론)로 엇갈려 미기재, 확인 중"
    },
    "community": [
      "스파(지하 830m 천연 암반수)",
      "피트니스 1,800㎡ (Technogym ARTIS)",
      "GX·필라테스·요가룸",
      "골프 18타석·퍼팅장",
      "야외 스카이풀(여름)",
      "테니스클럽",
      "AV룸 엔포에버",
      "도서실 1만여 권",
      "게임룸",
      "연회장 3곳",
      "펜타즈 호텔(같은 건물)"
    ],
    "medical": {
      "inHouse": "3층 메디컬 센터 · 전담 간호사 1:1 관리 · 건국대병원 교수진 자문",
      "nurse24": true,
      "generalHospital": {
        "name": "건국대학교병원 (입소회원 전용 창구·전용 차량)",
        "distance": "2~3분",
        "minutes": 3
      }
    },
    "transport": {
      "subway": {
        "name": "건대입구역 2·7호선 (롯데백화점 연결통로)",
        "walkMinutes": 3
      },
      "busStop": "간선 102·240·721, 지선 2222·2224·2016 등, 공항버스 6013",
      "shuttle": {
        "available": true,
        "route": "건국대병원 전용 차량",
        "freq": ""
      }
    },
    "green": {
      "garden": null,
      "trail": true,
      "parkNearby": "한강, 아차산, 어린이대공원, 건국대 캠퍼스, 뚝섬유원지",
      "farm": null,
      "note": ""
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "입소회원 전용 시니어 건강생활센터(SALC)에서 특별 케어(간호) 서비스",
      "nearby": []
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "주거 공간 (같은 면적 4가지 타입)",
        "head": [
          "타입",
          "공급면적",
          "실사용 면적"
        ],
        "rows": [
          [
            "A",
            "183.76㎡",
            "123.56 ~ 130.85㎡"
          ],
          [
            "A-1",
            "183.76㎡",
            "123.56 ~ 130.85㎡"
          ],
          [
            "B",
            "183.76㎡",
            "123.56 ~ 130.85㎡"
          ],
          [
            "B-1",
            "183.76㎡",
            "123.56 ~ 130.85㎡"
          ]
        ],
        "notes": [
          "공식 홈페이지에는 금액이 공개되어 있지 않아 상담으로 안내드립니다 (보도 기준 보증금 9억원·월 관리비 400만~500만원)",
          "A동 21~50층 · B동 5~40층 주거, 커튼월 구조로 한강·아차산 조망",
          "홈네트워크, 24시간 응급콜, 생활리듬 적응형 공조(특허), 현관 턱 없음"
        ]
      }
    ],
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
        "note": "1인만 입주 가능"
      },
      {
        "area": "76.03㎡ A·B",
        "deposit": 32000,
        "monthly": 210,
        "meal": 72,
        "includes": [],
        "note": "2인 월 생활비 242만 7,030원 (식비 별도 144만원)"
      },
      {
        "area": "99.20㎡",
        "deposit": 39000,
        "monthly": 255,
        "meal": 72,
        "includes": [],
        "note": "2인 월 생활비 282만 3,930원 (식비 별도 144만원)"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
        "공개 자료(언론 보도), 시설 확인 전"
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
      "note": "서울시 목록상 이용(생활)인원 294명, 운영사 인터뷰상 '어르신 300명', 세대수 아님, 확인 중"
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
    "address": "서울특별시 강남구 자곡로 204-25",
    "geo": {
      "lat": 0,
      "lng": 0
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
  },
  {
    "id": "seoul-005",
    "name": "VL르웨스트",
    "region": "서울",
    "district": "강서구",
    "address": "서울특별시 강서구 마곡중앙3로 16",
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
    "summary": "롯데건설이 짓고 롯데호텔이 운영을 지원하는 810세대 어반 시니어 레지던스. 마곡역·마곡나루역과 지하로 바로 연결되고 서울식물원이 앞마당입니다.",
    "tags": [
      "임대형(전환형 보증금)",
      "마곡역·마곡나루역 지하 연결",
      "롯데호텔 운영 지원",
      "체험숙박 운영",
      "방문·입주요양 가능"
    ],
    "prices": [
      {
        "area": "전용 51㎡",
        "deposit": 75800,
        "monthly": 170,
        "meal": 45,
        "includes": [],
        "note": "보증금 7억 5,800만원 ~ 7억 8,300만원 · 1인 월 이용료 170만원+식비 45만원(2026-11 보도)"
      },
      {
        "area": "전용 79 (A·B·C)㎡",
        "deposit": 117200,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금 11억 7,200만원 ~ 11억 9,900만원"
      },
      {
        "area": "전용 81㎡",
        "deposit": 121000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금 12억 1,000만원 ~ 12억 2,200만원"
      },
      {
        "area": "전용 97 (A·B·C)㎡",
        "deposit": 145100,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금 14억 5,100만원 ~ 14억 9,500만원"
      },
      {
        "area": "전용 103㎡",
        "deposit": 155500,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금 15억 5,500만원 ~ 15억 7,200만원"
      },
      {
        "area": "전용 149㎡",
        "deposit": 225300,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "보증금 22억 5,300만원 ~ 22억 8,700만원"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": null,
      "pet": true,
      "note": "반려견 허용 정책 보도. 연령 기준은 노인복지주택 일반 기준(60세 이상), 시설 확인 중"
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
      ]
    },
    "entities": {
      "developer": "",
      "builder": "롯데건설",
      "builtYear": null,
      "operator": "롯데호텔앤리조트(운영/운영 지원으로 보도, 계약 주체 확인 중)",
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
    "updatedAt": "2026-12-02",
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
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "지하 1층 VL 레스토랑, 영양사 설계 식단. 월 식비 1인 45만원(2026-11 보도). 의무식 횟수는 상담 시 확인"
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
      "inHouse": "1층 건강관리센터(건강·영양·운동 상담, 검진·외래 예약 관리) · 지하 2층 멀티케어센터(신체기능평가·두뇌훈련)",
      "nurse24": true,
      "generalHospital": {
        "name": "이대서울병원 (협약, 보도)",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "마곡역(5호선)·마곡나루역(9호선·공항철도) 지하 연결 통로",
        "walkMinutes": 1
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
      "parkNearby": "서울식물원(50만㎡, 단지와 연결)",
      "farm": null,
      "note": "2층 그린하우스·오픈가든"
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
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입소 보증금 (2026년 1월 1일 신규 계약부터)",
        "head": [
          "타입",
          "최저",
          "최고"
        ],
        "rows": [
          [
            "51㎡",
            "7억 5,800만원",
            "7억 8,300만원"
          ],
          [
            "79 (A·B·C)㎡",
            "11억 7,200만원",
            "11억 9,900만원"
          ],
          [
            "81㎡",
            "12억 1,000만원",
            "12억 2,200만원"
          ],
          [
            "97 (A·B·C)㎡",
            "14억 5,100만원",
            "14억 9,500만원"
          ],
          [
            "103㎡",
            "15억 5,500만원",
            "15억 7,200만원"
          ],
          [
            "149㎡",
            "22억 5,300만원",
            "22억 8,700만원"
          ]
        ],
        "notes": [
          "전환형 보증금 기준 (2026년 신규 계약부터 전환형으로 단일화)",
          "2023년 3월 최초 모집, 2025년 10월 입소 시작",
          "월 이용료: 1인 170만원 + 식비 45만원, 2인 이용료+식비 290만원 (2026-11 이코노미스트 보도, 51타입 기준)"
        ]
      }
    ]
  },
  {
    "id": "seoul-006",
    "name": "KB골든라이프케어 종로평창카운티",
    "region": "서울",
    "district": "종로구",
    "address": "서울특별시 종로구 평창문화로 87",
    "geo": {
      "lat": 0,
      "lng": 0
    },
    "type": "임대형",
    "category": [],
    "phone": "",
    "images": [],
    "summary": "KB골든라이프케어가 운영하는 평창동 시니어 주거. 입주보증금 3,000만원부터 고를 수 있고 의무거주 기간·연령 상한이 없으며 즉시 입주가 가능합니다.",
    "tags": [
      "보증금 3,000만원부터",
      "의무거주 없음",
      "연령 상한 없음",
      "즉시 입주",
      "방문요양 연계"
    ],
    "prices": [
      {
        "area": "보증금 선택형 ①",
        "deposit": 3000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "월 이용료는 보증금 선택에 따라 다름 (상담 시 안내)"
      },
      {
        "area": "보증금 선택형 ②",
        "deposit": 23000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": ""
      },
      {
        "area": "보증금 선택형 ③",
        "deposit": 33000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": ""
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": null,
      "couple": true,
      "pet": null,
      "note": "연령 상한 없음 · 의무거주 기간 없음 · 즉시 입주 가능 (공식 홈페이지)"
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
      "programs": [
        "문화여가 프로그램",
        "지역사회 연계 사회활동"
      ],
      "list": [
        "24시간 컨시어지 (전담 사회복지사)",
        "24시간 응급 대응",
        "디지털 헬스케어 건강 모니터링",
        "운동 코칭",
        "건강검진",
        "주 1회 하우스키핑",
        "이불 세탁"
      ],
      "shuttle": null
    },
    "trial": {
      "available": null,
      "options": [],
      "price": "",
      "note": "공식 홈페이지에 '살아보고 결정하세요' 안내 — 체험 조건은 상담 시 확인"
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
      "note": "입지 유형 판단 근거: 서울 종로구 평창동(서울 시내). 역 접근성 미확인, 도심형/도심근교형 경계"
    },
    "sources": [
      {
        "label": "KB골든라이프케어 종로평창카운티 공식 홈페이지 (pyeongchang-county.com, 2026-12-02 확인)",
        "url": "https://pyeongchang-county.com/"
      }
    ],
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "locationType": "도심형",
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "KB골든라이프케어 직영 KB 레스토랑 (2,000여 가지 메뉴) · 의무식 여부는 상담 시 확인"
    },
    "scale": {
      "households": null,
      "floors": "",
      "builtYear": null,
      "note": "평형 8개 타입(보도), 세대수 미확인"
    },
    "community": [
      "고급 스파",
      "피트니스",
      "GX룸",
      "마사지실(힐링룸)",
      "영화관",
      "KB 레스토랑",
      "프로그램실",
      "헬스케어실",
      "옥상정원 (북악산 조망)"
    ],
    "medical": {
      "inHouse": "헬스케어실 · 가정의학과 전문의 주 1회 건강 상담 · 전문간호사 방문 복약·간호",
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
      "trail": true,
      "parkNearby": "북악산 조망, 평창동 문화예술 거리",
      "farm": null,
      "note": "산책 가능한 옥상정원"
    },
    "care": {
      "nursingHome": null,
      "nursingHomeNote": "",
      "inHouseCare": true,
      "inHouseCareNote": "평창마루 생활지원센터: 병원 동행, 요양등급 신청 안내·돌봄 상담, 방문요양 연계. 더 전문적인 케어가 필요하면 KB골든라이프케어 운영 시설 이용 가능",
      "nearby": [
        {
          "name": "KB골든라이프케어 운영 요양시설",
          "type": "요양원",
          "distance": "상담 시 안내"
        }
      ]
    },
    "group": "main",
    "status": "운영중",
    "openPlanned": "",
    "priceTables": [
      {
        "title": "입주보증금 선택 (월 이용료는 상담 안내)",
        "head": [
          "선택",
          "입주보증금",
          "참고"
        ],
        "rows": [
          [
            "①",
            "3,000만원",
            "보증금을 낮추고 월 이용료를 높이는 방식"
          ],
          [
            "②",
            "2억 3,000만원",
            "-"
          ],
          [
            "③",
            "3억 3,000만원",
            "보증금을 높이고 월 이용료를 낮추는 방식"
          ]
        ],
        "notes": [
          "공식 홈페이지 비용표가 이미지로만 공개되어 있어 월 이용료는 상담으로 안내드립니다",
          "주거 타입: 34·38·39A·39B·43·44·57·66 (2~5층)",
          "서비스는 운영에 따라 유료로 제공될 수 있음"
        ]
      }
    ]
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
        "note": "보증금: 헤럴드경제 2026-03 보도 5억8,000만~15억8,000만원, 일부 월세 전환 가능. 식비: 헬스케어헤럴드 2025-08 기사(2025-01 기준 표기) 1인 90식 90만원 별도."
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
        "공개 자료(언론 보도), 시설 확인 전"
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
      "inHouseCareNote": "생활보조거실 운영(보도), 장기요양 재가급여 여부 미확인",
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
        "note": "2인 210만 6,440원"
      },
      {
        "area": "141.78㎡",
        "deposit": 54600,
        "monthly": 196,
        "meal": 47,
        "includes": [],
        "note": "2인 246만 4,090원"
      },
      {
        "area": "150.16㎡",
        "deposit": 53500,
        "monthly": 206,
        "meal": 47,
        "includes": [],
        "note": "2인 256만 2,920원"
      },
      {
        "area": "150.88㎡",
        "deposit": 58500,
        "monthly": 202,
        "meal": 47,
        "includes": [],
        "note": "2인 252만 3,500원"
      },
      {
        "area": "159.98㎡",
        "deposit": 64300,
        "monthly": 208,
        "meal": 47,
        "includes": [],
        "note": "2인 258만 940원"
      },
      {
        "area": "164.82㎡",
        "deposit": 63700,
        "monthly": 211,
        "meal": 47,
        "includes": [],
        "note": "2인 260만 5,840원"
      },
      {
        "area": "218.22㎡",
        "deposit": 99000,
        "monthly": 245,
        "meal": 47,
        "includes": [],
        "note": "2인 294만 5,320원"
      },
      {
        "area": "264.36㎡",
        "deposit": 118500,
        "monthly": 273,
        "meal": 47,
        "includes": [],
        "note": "2인 322만 7,880원"
      },
      {
        "area": "311.40㎡",
        "deposit": 141000,
        "monthly": 303,
        "meal": 47,
        "includes": [],
        "note": "2인 352만 6,300원"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
  },
  {
    "id": "gyeonggi-003",
    "name": "유당마을",
    "region": "경기",
    "district": "수원시",
    "address": "경기도 수원시 장안구 수일로191번길 26",
    "geo": {
      "lat": 0,
      "lng": 0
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
        "note": "보증금 2억 2,000만원 ~ 2억 4,800만원 · 2인 378만원"
      },
      {
        "area": "신관 25평",
        "deposit": 26000,
        "monthly": 250,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 2억 6,000만원 · 2인 387만원"
      },
      {
        "area": "신관 27평",
        "deposit": 31800,
        "monthly": 252,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 1,800만원 ~ 3억 3,000만원 · 2인 391만원"
      },
      {
        "area": "신관 30평",
        "deposit": 35500,
        "monthly": 405,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 5,500만원 ~ 3억 6,500만원 · 2인 기준"
      },
      {
        "area": "신관 42평",
        "deposit": 43000,
        "monthly": 424,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 4억 3,000만원 ~ 4억 8,300만원 · 2인 기준"
      },
      {
        "area": "본관 15평",
        "deposit": 16500,
        "monthly": 235,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 1억 6,500만원 ~ 1억 7,500만원"
      },
      {
        "area": "본관 24평",
        "deposit": 25000,
        "monthly": 249,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 2억 5,000만원 ~ 2억 8,000만원 · 2인 385만원"
      },
      {
        "area": "본관 30평",
        "deposit": 33000,
        "monthly": 403,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 3,000만원 · 2인 기준"
      },
      {
        "area": "본관 35평",
        "deposit": 37000,
        "monthly": 411,
        "meal": 0,
        "includes": [
          "식사 90식"
        ],
        "note": "보증금 3억 7,000만원 · 2인 기준"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
  },
  {
    "id": "gyeonggi-004",
    "name": "동백 스프링카운티자이",
    "region": "경기",
    "district": "용인시 기흥구",
    "address": "경기도 용인시 기흥구 중동",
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
        "note": "이코노미스트 2023-05 보도: 운영사 측 제시 식대 27만원, 기본 관리비 공급면적 3.3㎡당 약 9,000원. 분양형이라 보증금 대신 매매/전월세 구조, 확인 중."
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
    "address": "경기도 가평군 설악면",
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
        "공개 자료(언론 보도), 시설 확인 전"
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
          "dist": "셔틀버스 운행(거리 확인 중)"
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
    "name": "백운호수 푸르지오 숲속의 아침 (스위트)",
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
    "summary": "백운호수 서쪽, 청계IC 가까운 노인복지주택(스위트 536세대). 3,500평 커뮤니티와 아워홈 식사, 24시간 간호사가 생활비에 포함됩니다.",
    "tags": [
      "임대형(2년)",
      "생활비에 월 30식 포함",
      "가계약 시 무료 체험숙박",
      "전세권 설정",
      "3,500평 커뮤니티·실내수영장"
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
        "note": "2인 월 260만원"
      },
      {
        "area": "84타입 (공급 34평)",
        "deposit": 68300,
        "monthly": 250,
        "meal": 0,
        "includes": [],
        "note": "2인 월 320만원"
      }
    ],
    "eligibility": {
      "minAge": 60,
      "independentLiving": true,
      "couple": true,
      "pet": null,
      "note": "계약자 만 60세 이상 (부부는 한 분만 60세 이상이면 가능), 24세 미만 부양 가족(자녀·손주) 동반 가능. 건강 평가 후 입주"
    },
    "deposit": {
      "guarantee": {
        "status": "확인중",
        "provider": "",
        "scope": ""
      },
      "leaseRight": {
        "status": "설정가능",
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
        "penalty": "계약기간 2년 · 의무거주 2년"
      },
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "50여 개 문화 프로그램",
        "동호회 활동 지원",
        "시즌별 행사"
      ],
      "list": [
        "컨시어지 (택배·택시 호출·시설 안내)",
        "하우스키핑 주 2회 (요일 선택)",
        "런드리 (화·금 수거·배송)",
        "입주민 전용 셔틀",
        "24시간 응급 대응",
        "연 1회 대학병원 연계 건강검진"
      ],
      "shuttle": null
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
    "updatedAt": "2026-12-02",
    "location": {
      "nearby": [],
      "note": "입지 유형 판단 근거: 경기 의왕 백운호수변, 외곽순환도로·지하철 4호선 등 이용(보도)"
    },
    "sources": [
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
        "247 OURFIT 저속노화 식단",
        "인더박스 간편식",
        "폴바셋 카페",
        "프라이빗 파티룸"
      ],
      "note": "아워홈 운영 수라간(1·2단지) · 월 30식이 생활비에 포함 · 2단지는 저당·저염 맞춤 건강식"
    },
    "scale": {
      "households": 536,
      "floors": "",
      "builtYear": null,
      "note": "스위트(노인복지주택) 1단지 325세대 + 2단지 211세대 (같은 단지 오피스텔 842실 별도)"
    },
    "community": [
      "실내수영장(25m)",
      "아쿠아 키즈존",
      "스파·사우나",
      "피트니스·GX·스피닝·기구 필라테스",
      "골프클럽(스크린·파크골프룸)",
      "당구·탁구·바둑",
      "시네마룸",
      "달빛서가(도서관)",
      "쿠킹룸",
      "아카데미룸·올데이클래스",
      "누리마당(체육관)",
      "폴바셋 카페",
      "바디케어센터",
      "게스트룸"
    ],
    "medical": {
      "inHouse": "단지 내 건강관리센터 (건강 상담·생활습관질환 관리·보건 강좌)",
      "nurse24": true,
      "generalHospital": {
        "name": "한림대성심병원 (셔틀 정차) · 해밀리 250병상 종합병원(예정)",
        "distance": "",
        "minutes": null
      }
    },
    "transport": {
      "subway": {
        "name": "4호선 인덕원역 · 신분당선 판교역 (입주민 셔틀)",
        "walkMinutes": null
      },
      "busStop": "과천·판교·분당·안양 10분대, 강남 20분대",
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
      "note": "배산임수 명당 (바라산·모락산·백운산·청계산)"
    },
    "care": {
      "nursingHome": false,
      "nursingHomeNote": "노인복지주택으로 상시 간호·간병을 하는 요양시설은 아님",
      "inHouseCare": null,
      "inHouseCareNote": "",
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
          "게스트룸: 1단지 평일 12만원·주말 15만원 / 2단지 평일 15만원·주말 18만원 (1박)"
        ]
      },
      {
        "title": "주거 타입 (스위트)",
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
        "note": "2인 일반관리비 171만 1,000원"
      },
      {
        "area": "AA타입 (전용 23.2평)",
        "deposit": 67000,
        "monthly": 282,
        "meal": 0,
        "includes": [],
        "note": ""
      },
      {
        "area": "B1타입 (전용 14.2평)",
        "deposit": 43400,
        "monthly": 174,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 203만 5,000원"
      },
      {
        "area": "B2타입 (전용 15.5평)",
        "deposit": 48200,
        "monthly": 190,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 219만 7,000원"
      },
      {
        "area": "C타입 (전용 16.1평)",
        "deposit": 49100,
        "monthly": 197,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 226만 5,000원"
      },
      {
        "area": "D타입 (전용 23.2평)",
        "deposit": 73200,
        "monthly": 315,
        "meal": 0,
        "includes": [],
        "note": ""
      },
      {
        "area": "E타입 (전용 24평)",
        "deposit": 73200,
        "monthly": 325,
        "meal": 0,
        "includes": [],
        "note": ""
      },
      {
        "area": "F타입 (전용 31평)",
        "deposit": 90000,
        "monthly": 411,
        "meal": 0,
        "includes": [],
        "note": ""
      },
      {
        "area": "G타입 (전용 16평)",
        "deposit": 46400,
        "monthly": 195,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 225만 2,000원"
      },
      {
        "area": "H타입 (전용 18.7평)",
        "deposit": 54300,
        "monthly": 228,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 258만 4,000원"
      },
      {
        "area": "I타입 (전용 17.3평)",
        "deposit": 51000,
        "monthly": 211,
        "meal": 0,
        "includes": [],
        "note": "2인 일반관리비 240만 8,000원"
      },
      {
        "area": "J타입 (전용 34.4평)",
        "deposit": 99000,
        "monthly": 452,
        "meal": 0,
        "includes": [],
        "note": ""
      },
      {
        "area": "PH타입 (전용 46.5평)",
        "deposit": 177000,
        "monthly": 679,
        "meal": 0,
        "includes": [],
        "note": ""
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
    "address": "서울특별시 송파구 장지동 891 (위례신도시, 지번, 도로명 주소 확인 중)",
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
        "note": "헤럴드경제 2026-04~05 보도: 보증금 약 5억5,500만원(프로모션 시 일부 2년 유예해 4억5,000만원 입주 가능), 1인 월 생활비 평형별 170·200·275만원(당시 20만원 할인 중). 식대 1인 월 60만원(50식), 생활비에 포함인지 별도인지 확인 중."
      },
      {
        "area": "26평형",
        "deposit": 110000,
        "monthly": 0,
        "meal": 60,
        "includes": [
          "주 2회 세대 청소"
        ],
        "note": "헤럴드경제 2026 보도: 보증금 약 11억원(프로모션 시 8억8,000만원). 월 생활비는 평형별 170·200·275만원으로만 보도되어 26평형 금액 미기재(275만원일 가능성, 확인 중). 2024-06 분양 당시 보도: 월세형 보증금 4억~5억7천만원, 전세형 5억6천만~7억7천만원. 다음 기사 제목 '보증금 7억7천·월세 440만원'(구성 미확인)."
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
        "공개 자료(언론 보도), 시설 확인 전"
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
      "note": "월 50식 제공·1인 식대 월 60만원 보도. 의무식 여부(미이용 시 공제 여부)는 확인 중."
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
        "name": "장지역(8호선)·복정역·남위례역, 차량 약 10분(보도)",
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
      "checkedAt": "2026-11-30",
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
    "updatedAt": "2026-12-02",
    "verified": false,
    "sample": false,
    "checkedAt": "2026-12-02",
    "id": "seoul-102",
    "name": "파크로쉬 서울원",
    "region": "서울",
    "district": "노원구",
    "address": "서울특별시 노원구 화랑로45길 145 일원 (서울원 아이파크 내)",
    "status": "공사중",
    "openPlanned": "2028-07",
    "type": "임대형",
    "locationType": "도심형",
    "category": [
      "웰니스형",
      "민간임대"
    ],
    "summary": "HDC현대산업개발이 짓는 768세대 시니어 레지던스(지하 3층·지상 49층 2개동). 서울아산병원 헬스케어, 호텔식 식단·컨시어지를 갖춘 서울원 복합타운 안에 들어섭니다.",
    "tags": [
      "오픈 예정 (2028년 7월)",
      "서울아산병원 헬스케어",
      "24시 열린의원",
      "호텔IPARK 식단 컨설팅",
      "49층 2개동"
    ],
    "prices": [
      {
        "area": "전용 70㎡(192세대)",
        "deposit": 101000,
        "monthly": 0,
        "meal": 0,
        "includes": [],
        "note": "임대보증금 10억1,000만원부터(2026 보도). 2인 기준 월 생활비(임대료+멤버십+관리비) 300만원대로 보도, 항목별 금액 미확인."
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
        "provider": "주택도시보증공사(HUG), 보도상 가입",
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
      "checkedAt": "2026-12-02",
      "sources": [
        "공개 자료(언론 보도), 시설 확인 전"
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
        "하우스키핑 (전담 매니저, 매주)",
        "호텔식 컨시어지 (항공·호텔·골프 예약, 택배, 방문객 안내)",
        "맞춤형 자산관리·상속·증여 컨설팅",
        "HDC 계열사 라이프 멤버십",
        "스마트 서비스 (24시간)"
      ],
      "shuttle": null
    },
    "community": [
      "루프테라스",
      "로비라운지",
      "카페테리아",
      "로쉬라운지",
      "요가룸",
      "스크린 골프",
      "건강관리실",
      "사우나",
      "피트니스",
      "프로그램실",
      "AV룸"
    ],
    "scale": {
      "households": 768,
      "floors": "지하 3층 ~ 지상 49층 (2개동)",
      "builtYear": null,
      "note": "전용 70·73·80㎡"
    },
    "meal": {
      "mandatory": null,
      "mandatoryUnit": "식/월",
      "perMeal": null,
      "kitchenInUnit": null,
      "alternatives": [],
      "note": "호텔IPARK 건강식단 컨설팅 · 고메드갤러리아 프리미엄 영양 식단 · 카페테리아"
    },
    "medical": {
      "inHouse": "단지 내 서울아산병원 헬스케어 프로그램 · 24시 열린의원 · 전문간호사 상주",
      "nurse24": true,
      "generalHospital": {
        "name": "노원을지대학교병원 등 2차 병원 연계",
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
      "garden": true,
      "trail": true,
      "parkNearby": "중랑천, 우이천, 경춘선 숲길, 북서울 꿈의숲, 불암산",
      "farm": null,
      "note": ""
    },
    "location": {
      "nearby": [
        {
          "label": "광운대역",
          "dist": "확인 중"
        },
        {
          "label": "석계역",
          "dist": "확인 중"
        },
        {
          "label": "노원을지대학교병원",
          "dist": "확인 중"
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
      },
      {
        "label": "파크로쉬 서울원 공식 홈페이지 (parkroche-seoulone.com, 2026-12-02 확인)",
        "url": "https://parkroche-seoulone.com/"
      }
    ],
    "group": "main",
    "notice": "연령 제한이 없는 웰니스 민간임대주택입니다(법적 실버타운은 아님).",
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
  },
  {
    "id": "seoul-007",
    "name": "서울시니어스 강서타워",
    "region": "서울",
    "district": "강서구",
    "address": "서울특별시 강서구 공항대로 315",
    "geo": {
      "lat": 0,
      "lng": 0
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
        "note": "2인 252만 7,150원"
      },
      {
        "area": "119㎡",
        "deposit": 29000,
        "monthly": 224,
        "meal": 56,
        "includes": [],
        "note": "2인 273만 7,870원"
      },
      {
        "area": "164㎡",
        "deposit": 38000,
        "monthly": 249,
        "meal": 56,
        "includes": [],
        "note": "2인 299만 1,450원"
      },
      {
        "area": "190㎡",
        "deposit": 46000,
        "monthly": 264,
        "meal": 56,
        "includes": [],
        "note": "2인 314만 1,970원"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
  },
  {
    "id": "seoul-008",
    "name": "서울시니어스 가양타워",
    "region": "서울",
    "district": "강서구",
    "address": "서울특별시 강서구 화곡로68길 102",
    "geo": {
      "lat": 0,
      "lng": 0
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
        "note": "보증금 상담 문의 · 1인 관리비+식비 156만 3,970원"
      },
      {
        "area": "70.52㎡",
        "deposit": 0,
        "monthly": 132,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 179만 420원 + 식비 114만원"
      },
      {
        "area": "164.10㎡ (최대형)",
        "deposit": 0,
        "monthly": 230,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 277만 5,930원 + 식비 114만원"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
        "note": "매매·전세 시세 문의 · 1인 관리비+식비 182만 5,140원"
      },
      {
        "area": "81.79㎡",
        "deposit": 0,
        "monthly": 180,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 189만 5,800원 + 식비 114만원"
      },
      {
        "area": "103.14㎡",
        "deposit": 0,
        "monthly": 220,
        "meal": 57,
        "includes": [],
        "note": "2인 관리비 229만 7,260원"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
    "notice": "사업명·일정이 확정되지 않은 계획 단계 사업입니다."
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
      "식사 자율(월납형은 의무식)",
      "마석역 셔틀"
    ],
    "prices": [
      {
        "area": "16평형 (원룸, 1~5층)",
        "deposit": 1000,
        "monthly": 70,
        "meal": 0,
        "includes": [
          "시설관리비",
          "시설이용료"
        ],
        "note": "보증금 1,000만~5,000만원 · 2인 80만원/월 · 5년 선납 시 1인 3,600만원"
      },
      {
        "area": "32평형 (방 2+거실, 6층)",
        "deposit": 10000,
        "monthly": 110,
        "meal": 0,
        "includes": [],
        "note": "2인 120만원/월 · 5년 선납 시 1인 6,000만원"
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
      "mandatory": 0,
      "mandatoryUnit": "식/월",
      "perMeal": 7000,
      "kitchenInUnit": true,
      "alternatives": [
        "세대 내 취사 가능",
        "동부노인복지관 저가 중식"
      ],
      "note": "가형 계약은 원할 때만 식사(1식 7,000원) · 나형 계약은 의무식 월 50만원"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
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
        "note": "블로그 등에 가격이 돌지만 신뢰 가능한 출처 미확인, 기재하지 않음"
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
    "openPlanned": ""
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
    "openPlanned": ""
  },
  {
    "id": "busan-001",
    "name": "흰돌실버타운",
    "region": "부산",
    "district": "수영구",
    "address": "부산광역시 수영구 망미동 수영로680번길 일대",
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
    "openPlanned": ""
  },
  {
    "id": "busan-002",
    "name": "라우어 라티브 (LHOUR 시니어타운)",
    "region": "부산",
    "district": "기장군",
    "address": "부산광역시 기장군 오시리아관광단지 내",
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
      "note": "양로시설 시절 블로그: 부부 중 1인 만 60세 이상(오래된 정보). 노인복지주택 전환 후 기준 확인 중."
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
        "penalty": "최소 의무 거주기간 2년, 이전 퇴소 시 위약금 발생 가능"
      },
      "checkedAt": "2026-11-30",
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
      "inHouse": "라우어 한방병원, 종합 메디컬센터(라우어 르메디 센터), 단지 내(2022년 보도)",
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
      "inHouseCareNote": "건강 상태에 따른 1~2인실 케어 서비스 보도(2021~22). 노인복지주택 전환 후 유지 여부 확인 중",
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
        "note": "1인 관리비+식비 47만 1,690원 · 2인 77만 1,690원"
      },
      {
        "area": "66.84㎡",
        "deposit": 0,
        "monthly": 24,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 54만 3,810원 · 2인 84만 3,810원"
      },
      {
        "area": "72.47㎡",
        "deposit": 0,
        "monthly": 26,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 56만 3,720원 · 2인 86만 3,720원"
      },
      {
        "area": "92.04㎡",
        "deposit": 0,
        "monthly": 36,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 65만 5,930원 · 2인 95만 5,930원"
      },
      {
        "area": "94.56㎡",
        "deposit": 0,
        "monthly": 34,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 64만 4,720원 · 2인 94만 4,720원"
      },
      {
        "area": "109.07㎡",
        "deposit": 0,
        "monthly": 40,
        "meal": 30,
        "includes": [],
        "note": "1인 관리비+식비 69만 8,480원 · 2인 99만 8,480원"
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
    "imagesNote": "사진: 시설 공식 홈페이지 (2026-12 수집), 일부 저해상도 사진은 선명하게 보정"
  }
];
