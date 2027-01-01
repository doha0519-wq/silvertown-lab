/* =========================================================================
   실버타운 상세 — 개편 시안 (요약 1개 + 탭 6개)
   모든 실버타운 상세(st-*.html, detail.html)에서 쓰입니다. <div id="detail2"> 가 있을 때만 그립니다.
   2026-12-30 간소화: 확인 안 된 항목은 숨기고, 확인일·자료 출처는 화면에 보이지 않게 함.
   내용은 js/facilities.js 데이터에서 만들고, 시설별로 다듬은 문구는 아래 COPY 에 둡니다.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------- 시설별 문구 (개편 시안 문서 기준, 정보 확인일 2026-12-03) ---------- */
  var COPY = {
    "incheon-001": {
      "metaBuilt": "2024년 입주 시작",
      "sub": {
        "care": "건강센터 · 프리미엄 케어",
        "life": "직영 식당 · 사우나 · 골프",
        "loc": "셔틀 · 지하철 · 산책길",
        "vid": "공식 영상 · 한 주 살기",
        "event": "운동 · 음악 · 나들이"
      },
      "glance": [
        [
          "보증금",
          "3억 3,500만~",
          "A1타입, 저보증금도 가능"
        ],
        [
          "월 생활비",
          "218만~756만원",
          "관리비 + 의무식 60식 (1인)"
        ],
        [
          "식사",
          "월 60식 의무",
          "1식 12,000원, 직영 식당"
        ],
        [
          "의료",
          "건강센터 · 한의원",
          "국제성모병원 차로 약 15분"
        ],
        [
          "요양",
          "프리미엄 케어 세대",
          "1인 월 100만원 추가"
        ],
        [
          "교통",
          "셔틀 평일 4회",
          "지하철역·병원·마트"
        ]
      ],
      "adds": [
        {
          "k": "prem",
          "name": "프리미엄 케어",
          "sub": "1인 월 100만원 · 2인 150만원",
          "perMonth": 100,
          "per2": 150
        }
      ],
      "types": [
        {
          "name": "A1타입",
          "plan2": "images/signum/plan-a.jpg",
          "realLabel": "전용",
          "real": "11.5평",
          "area": "계약 21.6평 · 전용 11.5평 · 발코니 1.9평",
          "rooms": "침실 1 · 거실 · 욕실 1 (여유와 동선을 살린 실속형)",
          "units": "",
          "dep": "3억 3,500만원",
          "m1": "약 218만원",
          "m2": "약 320만원"
        },
        {
          "name": "AA타입",
          "plan2": "",
          "realLabel": "전용",
          "real": "23.2평",
          "area": "계약 43.6평 · 전용 23.2평 · 발코니 3.9평",
          "rooms": "",
          "units": "",
          "dep": "6억 7,000만원",
          "m1": "약 359만원",
          "m2": ""
        },
        {
          "name": "B1타입",
          "plan2": "images/signum/plan-b.jpg",
          "realLabel": "전용",
          "real": "14.2평",
          "area": "계약 26.7평 · 전용 14.2평 · 발코니 2.3평",
          "rooms": "침실 1 · 거실 · 욕실 1 (가변형 벽체로 1~2인 생활)",
          "units": "",
          "dep": "4억 3,400만원",
          "m1": "약 251만원",
          "m2": "약 353만원"
        },
        {
          "name": "B2타입",
          "plan2": "",
          "realLabel": "전용",
          "real": "15.5평",
          "area": "계약 29.3평 · 전용 15.5평 · 발코니 5.7평",
          "rooms": "",
          "units": "",
          "dep": "4억 8,200만원",
          "m1": "약 267만원",
          "m2": "약 369만원"
        },
        {
          "name": "C타입",
          "plan2": "images/signum/plan-c.jpg",
          "realLabel": "전용",
          "real": "16.1평",
          "area": "계약 30.3평 · 전용 16.1평 · 발코니 3.4평",
          "rooms": "침실 1 · 드레스룸 · 욕실 1 (부부를 위한 표준형)",
          "units": "",
          "dep": "4억 9,100만원",
          "m1": "약 274만원",
          "m2": "약 376만원"
        },
        {
          "name": "D타입",
          "plan2": "images/signum/plan-d.jpg",
          "realLabel": "전용",
          "real": "23.2평",
          "area": "계약 43.7평 · 전용 23.2평 · 발코니 8.2평",
          "rooms": "침실 2 · 욕실 1 (2면 발코니, 채광 좋은 큰 평형)",
          "units": "",
          "dep": "7억 3,200만원",
          "m1": "약 392만원",
          "m2": ""
        },
        {
          "name": "E타입",
          "plan2": "images/signum/plan-e.jpg",
          "realLabel": "전용",
          "real": "24.0평",
          "area": "계약 45.2평 · 전용 24.0평 · 발코니 5.3평",
          "rooms": "침실 2 · 욕실 2 (3Bay 구조)",
          "units": "",
          "dep": "7억 3,200만원",
          "m1": "약 402만원",
          "m2": ""
        },
        {
          "name": "F타입",
          "plan2": "images/signum/plan-f.jpg",
          "realLabel": "전용",
          "real": "31.0평",
          "area": "계약 58.4평 · 전용 31.0평 · 발코니 9.2평",
          "rooms": "침실 2 · 욕실 1 (넓은 테라스)",
          "units": "",
          "dep": "9억원",
          "m1": "약 488만원",
          "m2": ""
        },
        {
          "name": "G타입",
          "plan2": "images/signum/plan-g.jpg",
          "realLabel": "전용",
          "real": "16.0평",
          "area": "계약 30.1평 · 전용 16.0평 · 발코니 2.3평",
          "rooms": "침실 1 · 욕실 1 (가변형 벽체로 1~2인 생활)",
          "units": "",
          "dep": "4억 6,400만원",
          "m1": "약 272만원",
          "m2": "약 374만원"
        },
        {
          "name": "H타입",
          "plan2": "images/signum/plan-h.jpg",
          "realLabel": "전용",
          "real": "18.7평",
          "area": "계약 35.2평 · 전용 18.7평 · 발코니 3.4평",
          "rooms": "침실 1 · 욕실 1 (부부를 위한 표준형)",
          "units": "",
          "dep": "5억 4,300만원",
          "m1": "약 305만원",
          "m2": "약 407만원"
        },
        {
          "name": "I타입",
          "plan2": "images/signum/plan-i.jpg",
          "realLabel": "전용",
          "real": "17.3평",
          "area": "계약 32.5평 · 전용 17.3평 · 발코니 6.2평",
          "rooms": "침실 1 · 욕실 1 (부부를 위한 표준형)",
          "units": "",
          "dep": "5억 1,000만원",
          "m1": "약 288만원",
          "m2": "약 390만원"
        },
        {
          "name": "J타입",
          "plan2": "images/signum/plan-j.jpg",
          "realLabel": "전용",
          "real": "34.4평",
          "area": "계약 64.8평 · 전용 34.4평 · 발코니 9.1평",
          "rooms": "침실 2 · 욕실 2 (탁 트인 전망의 큰 평형)",
          "units": "",
          "dep": "9억 9,000만원",
          "m1": "약 529만원",
          "m2": ""
        },
        {
          "name": "PH타입",
          "plan2": "images/signum/plan-ph.jpg",
          "realLabel": "전용",
          "real": "46.5평",
          "area": "계약 87.6평 · 전용 46.5평 · 발코니 23.6평",
          "rooms": "복층 · 테라스 (펜트하우스)",
          "units": "",
          "dep": "17억 7,000만원",
          "m1": "약 756만원",
          "m2": ""
        }
      ],
      "typesNote": "월 이용료는 일반관리비와 의무식 60식(1인 72만원, 1식 12,000원)을 더한 금액입니다. 수도광열비는 쓴 만큼 따로 냅니다. AA·D·E·F·J·PH타입은 공식 표에 관리비가 한 칸만 있어 1인 금액만 적었습니다. 2026년 기준.",
      "tables": [
        {
          "title": "보증금을 낮추면 (1인 일반관리비, 식비 별도)",
          "head": [
            "타입",
            "기준 보증금",
            "보증금 5천만원",
            "1억원",
            "2억원"
          ],
          "rows": [
            [
              "A1타입",
              "146.1만원",
              "247만원",
              "229.3만원",
              "193.9만원"
            ],
            [
              "AA타입",
              "287.2만원",
              "506.7만원",
              "489만원",
              "453.6만원"
            ],
            [
              "B1타입",
              "178.5만원",
              "314.5만원",
              "296.7만원",
              "261.3만원"
            ],
            [
              "B2타입",
              "194.7만원",
              "347.7만원",
              "329.9만원",
              "294.5만원"
            ],
            [
              "C타입",
              "201.5만원",
              "357.6만원",
              "339.9만원",
              "304.5만원"
            ],
            [
              "D타입",
              "320.1만원",
              "561.6만원",
              "543.9만원",
              "508.5만원"
            ],
            [
              "E타입",
              "329.7만원",
              "571.2만원",
              "553.5만원",
              "518.1만원"
            ],
            [
              "F타입",
              "415.5만원",
              "716.5만원",
              "698.8만원",
              "663.4만원"
            ],
            [
              "G타입",
              "200.2만원",
              "346.8만원",
              "329.1만원",
              "293.7만원"
            ],
            [
              "H타입",
              "233.4만원",
              "408만원",
              "390.2만원",
              "354.8만원"
            ],
            [
              "I타입",
              "215.8만원",
              "378.7만원",
              "378.7만원",
              "325.5만원"
            ],
            [
              "J타입",
              "456.7만원",
              "789.6만원",
              "789.6만원",
              "736.4만원"
            ],
            [
              "PH타입",
              "683.5만원",
              "1292.6만원",
              "1274.9만원",
              "1239.5만원"
            ]
          ],
          "note": "보증금을 낮추면 매달 내는 관리비가 올라갑니다. 표에 없는 보증금도 상담으로 맞출 수 있습니다."
        }
      ],
      "faq": [
        [
          "보증금은 안전하게 보호되나요?",
          "공식 안내에 따르면 확정일자, 임대차 신고, 전세권 설정으로 보증금을 보호받을 수 있습니다. 계약 전 등기부등본도 함께 확인하세요."
        ],
        [
          "외출이나 외박은 자유로운가요?",
          "자유롭습니다. 10일 이상 집을 비우면 그 기간의 식비를 빼 줍니다."
        ],
        [
          "기본으로 들어 있는 가전은?",
          "붙박이장, 냉장고, 세탁기, 인덕션, 비데가 기본입니다. 침대, TV, 소파는 직접 준비합니다."
        ],
        [
          "시설·프로그램에 추가 비용이 있나요?",
          "없습니다. 미술이나 서예처럼 재료가 필요한 경우 재료비만 냅니다."
        ]
      ],
      "move": {
        "title": "만 60세 이상, 부부는 한 분만 해당해도 됩니다",
        "rows": [
          [
            "나이",
            "만 60세 이상 (부부는 한 분만 60세 이상이면 가능)"
          ],
          [
            "건강 상태",
            "혼자 일상생활이 가능한 분. 입주 전 건강 평가로 일반세대 또는 프리미엄 세대를 정합니다"
          ],
          [
            "함께 입주",
            "부양하고 있는 24세 미만 자녀·손자녀도 가능"
          ],
          [
            "계약 기간",
            "4년 (의무 거주 2년)"
          ],
          [
            "준비할 것",
            "침대, TV, 소파 등 개인 가구와 가전"
          ]
        ],
        "safe": [
          [
            "계약 유형",
            "임대형"
          ],
          [
            "보증금 보호",
            "확정일자, 임대차 신고, 전세권 설정"
          ],
          [
            "운영",
            "㈜도타이 (LTS그룹 계열)"
          ],
          [
            "설치 신고",
            "있음 (임대형 노인복지주택)"
          ],
          [
            "중도 퇴소",
            "의무 거주 2년 안에 단순 변심으로 나가면 위약금, 건강상 사유나 2년이 지난 뒤에는 없음"
          ]
        ]
      },
      "steps": [
        [
          "입주 상담",
          "상담 신청, 방문 일정 안내"
        ],
        [
          "시설 방문",
          "공간과 시설 둘러보기"
        ],
        [
          "계약일 지정",
          "원하는 조건과 호실 정하기"
        ],
        [
          "건강 평가",
          "입주 가능 여부 확인"
        ],
        [
          "입주 계약",
          "계약서 작성, 계약금 납부"
        ],
        [
          "입주",
          "잔금 납부 후 생활 시작"
        ]
      ],
      "care": {
        "title": "건물 안 건강센터, 필요하면 프리미엄 세대로",
        "rows": [
          [
            "건물 안 의료",
            "1층 건강센터 (건강·영양·운동 상담), 1층 청라한의원"
          ],
          [
            "가까운 병원",
            "가톨릭관동대 국제성모병원 차로 약 15분, 걸어서 약 10분 거리에 치과·내과 협력병원"
          ],
          [
            "응급 대응",
            "세대 안 응급벨, 밤에도 응급 상황 대응"
          ],
          [
            "요양 연계",
            "요양보호사 연계, 장기요양등급 신청 지원, 상담 후 프리미엄 세대로 옮길 수 있음"
          ],
          [
            "너싱홈",
            "건물 안에는 없음"
          ]
        ]
      },
      "premium": {
        "title": "프리미엄 세대 (일반 세대 비용에 1인 월 100만원, 2인 150만원 추가)",
        "lead": "혼자 생활하기 조금 힘들어진 분을 위한 단계입니다. 간호사와 사회복지사가 1:1로 돌봐 드립니다.",
        "rows": [
          [
            "병원 연계",
            "진료 일정 관리, 병원 진료 연계, 건강검진 송영, 예방접종"
          ],
          [
            "장기요양등급",
            "등급 신청과 의사소견서 발급 지원, 요양보호사·주간보호센터 연계"
          ],
          [
            "건강관리",
            "활력징후 확인, 투약·복약지도, 만성질환·상처 관리"
          ],
          [
            "일상생활",
            "식사 서빙·픽업, 간단한 세탁, 세대 청소 주 3회, 낙상 예방 교육"
          ],
          [
            "영양",
            "질환별 식이상담, 식사량 확인, 알레르기 식단 관리"
          ],
          [
            "치매 예방",
            "음악, 미술, 공예, 산책, 두뇌 활동, 나들이"
          ]
        ]
      },
      "life": {
        "title": "직영 식당에서 하루 두 끼, 운동과 취미는 건물 안에서",
        "rows": [
          [
            "식사",
            "직영 식당, 1인 월 60식 의무 (1식 12,000원). 저염식, 화학조미료 쓰지 않음"
          ],
          [
            "룸서비스",
            "몸이 불편할 때 세대로 식사 배달·픽업"
          ],
          [
            "객실 주방",
            "있음 (인덕션, 냉장고, 세탁기, 붙박이장, 비데 기본)"
          ],
          [
            "운동 · 휴식",
            "사우나, 피트니스, 실내 골프연습장, 탁구장, 명상실"
          ],
          [
            "취미 · 모임",
            "당구장, 라운지, 세미나실, 강당, 텃밭"
          ],
          [
            "생활 서비스",
            "세대 청소 주 2회 (관리비 포함), 세대창고, 게스트룸, 공용 코인세탁기"
          ],
          [
            "외출 · 외박",
            "자유, 10일 이상 비우면 그 기간 식비를 빼 줌"
          ]
        ]
      },
      "lifePics": [
        [
          "images/signum/fac-dining.jpg",
          "로비층 식당"
        ],
        [
          "images/signum/fac-lounge.jpg",
          "로비층 라운지"
        ],
        [
          "images/signum/fac-sauna.jpg",
          "지하 2층 사우나"
        ],
        [
          "images/signum/fac-fitness.jpg",
          "로비층 피트니스"
        ],
        [
          "images/signum/fac-golf.jpg",
          "지하 2층 실내 골프연습장"
        ],
        [
          "images/signum/fac-pingpong.jpg",
          "지하 2층 탁구장"
        ],
        [
          "images/signum/fac-billiards.jpg",
          "지하 2층 당구장"
        ],
        [
          "images/signum/fac-hall.jpg",
          "로비층 강당"
        ],
        [
          "images/signum/fac-seminar.jpg",
          "로비층 세미나실"
        ],
        [
          "images/signum/fac-meditation.jpg",
          "로비층 명상실"
        ]
      ],
      "roomPics": [
        [
          "images/signum/room-a.jpg",
          "세대 내부 · A타입"
        ],
        [
          "images/signum/room-b.jpg",
          "세대 내부 · B타입"
        ],
        [
          "images/signum/room-d.jpg",
          "세대 내부 · D타입"
        ]
      ],
      "roomFeat": [
        [
          "바닥 난방",
          "모든 공간 바닥 온돌 난방"
        ],
        [
          "단차 없는 바닥",
          "휠체어, 보행보조기로 다니기 편함"
        ],
        [
          "자연채광 정원",
          "햇빛과 바람이 드는 중정"
        ],
        [
          "세대창고",
          "계절용품 따로 보관"
        ],
        [
          "발코니",
          "모든 세대에 서비스 면적 제공"
        ]
      ],
      "plans": [
        [
          "A타입",
          "images/signum/plan-a-3d.jpg"
        ],
        [
          "B타입",
          "images/signum/plan-b-3d.jpg"
        ],
        [
          "C타입",
          "images/signum/plan-c-3d.jpg"
        ],
        [
          "D타입",
          "images/signum/plan-d-3d.jpg"
        ],
        [
          "E타입",
          "images/signum/plan-e-3d.jpg"
        ],
        [
          "F타입",
          "images/signum/plan-f-3d.jpg"
        ],
        [
          "G타입",
          "images/signum/plan-g-3d.jpg"
        ],
        [
          "H타입",
          "images/signum/plan-h-3d.jpg"
        ],
        [
          "I타입",
          "images/signum/plan-i-3d.jpg"
        ],
        [
          "J타입",
          "images/signum/plan-j-3d.jpg"
        ],
        [
          "PH타입",
          "images/signum/plan-ph-3d.jpg"
        ]
      ],
      "plansLead": "11개 타입 입체 평면도입니다. 방 이름이 적힌 평면도는 입주비용 카드에 있습니다.",
      "loc": {
        "title": "청라국제도시, 용머리공원 바로 앞",
        "rows": [
          [
            "주소",
            "인천 서해구 담지로 60"
          ],
          [
            "셔틀버스",
            "평일 하루 4회, 가까운 지하철역·병원·마트까지"
          ],
          [
            "공항철도",
            "청라국제도시역 1번 출구에서 43번 버스, 청라고등학교 하차"
          ],
          [
            "7호선",
            "석남역 6번 출구에서 43번 버스, 청라고등학교 하차"
          ],
          [
            "인천 2호선",
            "가정역 4번 출구에서 702번 버스(청라초등학교 하차), 서구청역 3번 출구에서 간선 70번 버스(청라고등학교 하차)"
          ],
          [
            "산책",
            "용머리공원 그늘길, 심곡천 산책로, 연희공원, 커넬웨이 수변공원"
          ],
          [
            "장보기 · 편의",
            "길 건너 상가지구 (병의원, 마트)"
          ]
        ]
      },
      "event": {
        "rows": [
          [
            "운동",
            "탁구, 요가, 파크골프, 낙상 방지, 스트레칭, 슬로우조깅"
          ],
          [
            "문화",
            "미술, 영화, 호흡과 명상, 서예·캘리그라피"
          ],
          [
            "음악",
            "난타, 합창단, 노래교실, 라인댄스"
          ],
          [
            "학습",
            "두뇌체조, 스마트폰 활용"
          ],
          [
            "동호회",
            "당구, 바둑, 보드게임"
          ],
          [
            "이벤트",
            "카페 투어, 어린이집 원아와 함께하는 세대통합, 계절 나들이, 미니 뷔페"
          ],
          [
            "특강",
            "건강상식, 세무교육, 운동특강"
          ],
          [
            "비용",
            "시설과 프로그램은 추가 비용 없음 (재료가 필요한 수업은 재료비만)"
          ]
        ],
        "video": {
          "id": "cLL26uAB1p4",
          "title": "2주년 기념 부여 여행 (2026년 7월)",
          "channel": "더시그넘하우스 청라 공식 채널"
        },
        "list": [
          {
            "img": "images/signum/ev-tax.jpg",
            "t": "자산관리·상속 세무특강",
            "when": "2026년 12월",
            "tx": "세무 전문가와 집 보유·처분, 상속·증여, 절세를 살펴본 특강",
            "url": "https://blog.naver.com/dotai3/224522730447"
          },
          {
            "img": "images/signum/ev-flower.jpg",
            "t": "꽃 원데이 클래스",
            "when": "2026년 11월",
            "tx": "꽃말을 알아보고 나만의 꽃 작품 만들기",
            "url": "https://blog.naver.com/dotai3/224488675139"
          },
          {
            "img": "images/signum/ev-nanta.jpg",
            "t": "난타 프로그램",
            "when": "2026년 9월",
            "tx": "음악에 맞춰 북을 두드리는 몸·두뇌 활동",
            "url": "https://blog.naver.com/dotai3/224401073948"
          },
          {
            "img": "images/signum/ev-sea.jpg",
            "t": "신시모도 바다 나들이",
            "when": "2026년 9월",
            "tx": "세 섬을 잇는 드라이브와 바닷가 산책",
            "url": "https://blog.naver.com/dotai3/224396984605"
          },
          {
            "img": "images/signum/ev-blueberry.jpg",
            "t": "블루베리 농장 체험",
            "when": "2026년 7월",
            "tx": "직접 열매를 따 보는 초여름 나들이",
            "url": "https://blog.naver.com/dotai3/224337768583"
          },
          {
            "img": "images/signum/ev-parents.jpg",
            "t": "어버이날 행사",
            "when": "2026년 5월",
            "tx": "생화 카네이션 전달, 미니 뷔페와 바비큐",
            "url": "https://blog.naver.com/dotai3/224281807620"
          },
          {
            "img": "images/signum/ev-choir.jpg",
            "t": "시그넘 합창단",
            "when": "2026년 3월",
            "tx": "저녁 6시 로비에서 전문 강사와 합창",
            "url": "https://blog.naver.com/dotai3/224213451667"
          }
        ]
      },
      "vid": {
        "title": "영상으로 먼저 보고, 일주일 살아 보세요",
        "rows": [
          [
            "한 주 살기 체험",
            "6박 7일, 의무식 14식 포함 (2027년)"
          ],
          [
            "체험 비용",
            "A타입 1인 79만원, B타입 1인 94만원, B타입 2인 118만원"
          ],
          [
            "방문 상담",
            "가능 (시설 투어 포함)"
          ]
        ]
      },
      "videos": [
        {
          "id": "Bh9VKDDmEYE",
          "title": "더시그넘하우스 청라, 소개합니다"
        },
        {
          "id": "g82fHuI1xJo",
          "title": "시그넘 하루 탐방 (체험숙박자의 하루)"
        },
        {
          "id": "Wenhhhqhp0s",
          "title": "시그넘 신사분의 입주 후기"
        },
        {
          "id": "5PdiGcAu6Oc",
          "title": "한밤중의 응급상황, 어떻게 하죠?"
        }
      ],
      "videoChannel": "더시그넘하우스 청라 공식 채널"
    },
    "seoul-005": {
      metaBuilt: "2025년 10월 준공",
      tabs: ["입주비용·조건", "주거공간", "의료·요양", "식사·부대시설", "오시는길·주변", "영상·체험"],
      site: { label: "VL르웨스트 대표 홈페이지", sub: "평면도 · 부대시설 · 식단표 · 프로그램을 한곳에서",  text: "마곡롯데vl르웨스트.com", url: "https://xn--vl-rc2iu0tyug3sbwqg18c16iby4a.com/" },
      hero: [0, 1, 3, 4, 5], // 큰 사진: 중정 정원 야경 / 작은 사진: 살롱 드 VL, VL 레스토랑, 피트니스센터, 스파 대욕장
      glance: [
        ["보증금", "7억 5,800만~", "1순위 전세권 설정 가능"],
        ["월 생활비", "215만~500만원", "임대료·관리비·의무식 포함"],
        ["식사", "월 30식 포함", "1인 기준, 1식 15,000원"],
        ["의료", "간호사 24시간", "1층 보바스의원 입점"],
        ["요양", "방문요양 가능", "단지 내 너싱홈은 없음"],
        ["교통", "마곡역 도보 6분", "5호선 · 9호선 · 공항철도"]
      ],
      adds: [
        { k: "well", name: "헬스 + 사우나", sub: "1인 연 120만원", perMonth: 10, group: "w" },
        { k: "golf", name: "골프 + 헬스 + 사우나", sub: "1인 연 170만원", perMonth: 170 / 12, group: "w" }
      ],
      compare: {
        head: ["타입", "실사용", "보증금", "월 1인", "월 부부"],
        rows: [
          ["51타입", "18.77평", "7억 5,800만~", "215만원", "290만원", "7억 5,800만~7억 8,300만원"],
          ["79타입", "28.61평", "11억 7,200만~", "315만원", "390만원", "11억 7,200만~11억 9,900만원"],
          ["81타입", "30평", "12억 1,000만~", "320만원", "395만원", "12억 1,000만~12억 2,200만원"],
          ["97타입", "33~35평", "14억 5,100만~", "350만원", "425만원", "14억 5,100만~14억 9,500만원"],
          ["103타입", "36.70평", "15억 5,500만~", "360만원", "435만원", "15억 5,500만~15억 7,200만원"],
          ["149타입", "56.25평", "22억 5,300만~", "425만원", "500만원", "22억 5,300만~22억 8,700만원"]
        ]
      },
      faq: [
        ["보증금은 언제, 얼마씩 내나요?", "계약일에 1,000만원, 약 1개월 후 누계 10%, 약 3개월 후 입주할 때 나머지 90%를 냅니다. 납부는 신탁사 지정계좌로만 가능합니다."],
        ["월 생활비 외에 따로 드는 돈은?", "부가가치세, 세대별 전기·수도·냉난방 실비, 웰니스클럽(사우나·스크린골프) 이용료, 유료 선택 서비스가 별도입니다."],
        ["방 구조와 기본 가전은?", "51타입은 분리형 1룸(전용 15.67평), 79A타입은 침실 2·욕실 2(전용 23.95평)입니다. 인덕션, 빌트인 냉장/냉동고, 드럼세탁기, 전기오븐이 기본으로 들어갑니다."],
        ["계약할 때 필요한 서류는?", "인감증명서, 주민등록등본, 신분증, 입금증이 필요합니다. 대리인 계약은 위임장, 대리인 신분증·도장, 계약자 인감증명서가 추가됩니다."]
      ],
      move: {
        title: "만 60세 이상, 부부는 한 분만 해당해도 됩니다",
        rows: [
          ["나이", "만 60세 이상 (부부는 1인만 60세 이상이면 동반 입주)"],
          ["건강 상태", "혼자 생활할 수 있는 분 (입주 후 건강이 나빠져도 방문요양 이용 가능)"],
          ["반려동물", "가능"],
          ["계약 기간", "2년 (2년마다 연장)"]
        ],
        safe: [
          ["계약 유형", "임대형"],
          ["전세권 설정", "가능 (1순위), 개별 세대 전세권 설정등기 지원"],
          ["시행사", "(주)마곡마이스PFV (롯데건설이 지분 29.9%를 가진 최대 주주)"],
          ["시공 · 운영", "롯데건설 · 롯데호텔앤리조트"],
          ["설치 신고", "있음 (임대형 노인복지주택)"],
          ["재무 정보", "@확인 중"]
        ]
      },
      care: {
        title: "건물 안에서 진료받고, 큰 병원은 차로 5분",
        rows: [
          ["건물 안 병원", "1층 마곡 보바스의원 (가정의학과·내과·신경과·재활의학과)"],
          ["응급 대응", "간호사 24시간 상주, 의료기관 이송 지원"],
          ["건강관리", "1층 건강관리센터, 지하 2층 멀티케어센터 (건강·영양·운동 상담, 신체기능평가, 두뇌훈련)"],
          ["종합병원", "이대서울병원 약 1.6km (의료 협약, 입주민 전용 창구와 건강검진 연계)"],
          ["요양 서비스", "건물 안에서 방문요양·입주요양 이용 가능 (케어닥, 돌봄인 입점)"],
          ["너싱홈", "단지 안에는 없음 (전문 요양이 필요해지면 보바스기념병원이나 외부 시설로 연계)"]
        ]
      },
      life: {
        title: "하루 한 끼는 생활비에 들어 있습니다",
        rows: [
          ["식사", "지하 1층 VL 레스토랑, 월 30식 (1식 15,000원). 1인 한상차림, 샐러드바, 커피와 차 제공"],
          ["객실 주방", "있음"],
          ["운동 · 휴식", "피트니스, GX, 필라테스, 사우나, 스파, 골프연습장 (웰니스클럽 안에 수영장은 없음)"],
          ["문화 · 취미", "북라운지, 영화관, 노래연습실, 당구장, 아뜰리에, IT스튜디오"],
          ["배우는 즐거움", "인문학, 일본어·영어, IT 교육, 수채화, 캘리그라피, 클래식 기타, 노래교실, 라인댄스"],
          ["생활 서비스", "주 2회 청소 포함, 컨시어지, 24시간 보안, 게스트룸, 공유창고"]
        ]
      },
      loc: {
        title: "지하 통로로 마곡역·마곡나루역까지 이어집니다",
        rows: [
          ["지하철", "5호선 마곡역 도보 약 6분, 9호선·공항철도 마곡나루역 도보 약 6분"],
          ["버스", "마곡엠밸리7단지 정류장 도보 약 2분"],
          ["셔틀버스", "@확인 중"],
          ["산책", "서울식물원·보타닉공원이 단지 바로 옆"],
          ["장보기 · 편의", "트레이더스 마곡점, 원그로브, 코엑스 마곡"]
        ]
      },
      vid: {
        title: "영상으로 먼저 보고, 하루 묵어 보세요",
        rows: [
          ["체험 입주", "가능 (2026년 6월부터 프리미엄 객실 체험숙박 진행 중)"],
          ["식사 체험", "가능 (레스토랑 식사 체험, 상담 시 안내)"],
          ["방문 상담", "가능 (전화 상담: 평일 09:00~18:00, 토요일 10:00~15:00)"]
        ]
      },
      closed: ["월 생활비 계산, 입주 조건", "타입별 평면도와 실내 사진", "간호사 24시간, 1층 보바스의원", "월 30식 포함, 스파와 피트니스", "약도와 주변 생활 인프라", "체험 입주 가능"],
      layout: "vl",
      types: [
        { name: "51타입", plan: "51타입", real: "18.77평", area: "전용 51.80㎡ · 공급 78.27㎡", rooms: "방 1 · 드레스룸 1 (1~2인)", units: "446실", dep: "7억 5,800만 ~ 7억 8,300만원", m1: "215만원", m2: "290만원" },
        { name: "79타입", plan: "79A타입", real: "28.61평", area: "전용 79.17~79.94㎡ · 공급 119.62~120.79㎡", rooms: "방 2 · 욕실 2", units: "112실 (A·B·C)", dep: "11억 7,200만 ~ 11억 9,900만원", m1: "315만원", m2: "390만원" },
        { name: "81타입", plan: "", real: "약 30평", area: "전용 81.49㎡ · 공급 123.13㎡", rooms: "", units: "14실", dep: "12억 1,000만 ~ 12억 2,200만원", m1: "320만원", m2: "395만원" },
        { name: "97타입", plan: "97A타입", real: "33.38~35.26평", area: "전용 97.53~97.98㎡ · 공급 147.37~148.05㎡", rooms: "방 2 · 알파룸 1", units: "196실 (A·B·C)", dep: "14억 5,100만 ~ 14억 9,500만원", m1: "350만원", m2: "425만원" },
        { name: "103타입", plan: "103타입", real: "36.70평", area: "전용 103.12㎡ · 공급 155.81㎡", rooms: "방 2 · 알파룸 1 · 드레스룸 1", units: "14실", dep: "15억 5,500만 ~ 15억 7,200만원", m1: "360만원", m2: "435만원" },
        { name: "149타입", plan: "149타입", real: "56.25평", area: "전용 149.27㎡ · 공급 225.54㎡", rooms: "방 2 · 알파룸 1 · 드레스룸 1", units: "28실", dep: "22억 5,300만 ~ 22억 8,700만원", m1: "425만원", m2: "500만원" }
      ],
      typesNote: "월 이용료에 1인 월 30식 식사와 주 2회 청소가 들어 있습니다. 실사용 평수는 발코니를 포함한 넓이입니다.",
      mapImg: "images/vl/yakdo.jpg",
      infraImg: "images/vl/infra.jpg",
      plans: [["51타입", "images/vl/plan-51.jpg"], ["79A타입", "images/vl/plan-79a.jpg"], ["97A타입", "images/vl/plan-97a.jpg"], ["97B타입", "images/vl/plan-97b.jpg"], ["103타입", "images/vl/plan-103.jpg"], ["149타입", "images/vl/plan-149.jpg"]]
    }
  };

  /* 아이콘 (VL 홈페이지처럼 선 아이콘, 2026-12-30) */
  var ICON = {
    cost: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2M16 15v3"/>',
    move: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
    care: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/><path d="M12 10v5M9.5 12.5h5"/>',
    life: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 3c-2 2-2 6 0 8v10"/>',
    loc: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    vid: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
    dep: '<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    mon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    meal: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 3c-2 2-2 6 0 8v10"/>',
    med: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
    nurse: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
    train: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9.5" cy="14" r=".6"/><circle cx="14.5" cy="14" r=".6"/>',
    home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>',
    room: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 12h8V4M11 16v4M15 12h6"/>'
  };
  function ico(k) { return '<span class="d2-ico" aria-hidden="true"><svg viewBox="0 0 24 24">' + (ICON[k] || "") + "</svg></span>"; }
  var GLANCE_ICO = ["dep", "mon", "meal", "med", "nurse", "train"];
  var GLANCE_EMO = ["💰", "📅", "🍽️", "🏥", "🤝", "🚇"];
  function emo(k) { return '<span class="d2-gemo" aria-hidden="true">' + GLANCE_EMO[k] + "</span>"; }

  document.addEventListener("app:ready", function () {
    var root = document.getElementById("detail2"); if (!root) return;
    var A = window.App, SITE = A.SITE, esc = A.esc;
    var id = A.qs("id") || document.body.getAttribute("data-fid"), f = id ? A.getFacility(id) : null;
    if (!f) { root.innerHTML = '<div class="d2-wrap"><p class="d2-empty">실버타운을 찾을 수 없습니다. <a href="list.html">실버타운 목록 보기</a></p></div>'; return; }

    var C = COPY[f.id] || auto(f);
    var phone = SITE.contact.phone, tel = A.telHref(phone), P = SITE.profile || {};
    var applyBase = "apply.html?id=" + encodeURIComponent(f.id) + "&type=";
    var mobile = matchMedia("(max-width: 767px)");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)");

    /* ---------- 작은 도구 ---------- */
    function cellHtml(v) { // "@확인 중" → 회색 표시
      return v.charAt(0) === "@" ? '<span class="d2-pending">' + esc(v.slice(1)) + "</span>" : esc(v);
    }
    function tidy(v) { // 출처·확인 표시를 빼고, 너무 긴 나열은 앞부분만
      v = String(v).replace(/\s*\([^()]*(?:보도|기사|공지|확인|출처|자료|기준)[^()]*\)/g, "").replace(/\s*—\s*[^·,]*(?:보도|기사|확인)[^·,]*/g, "").trim();
      var dot = v.split(" · "); if (dot.length > 3) v = dot.slice(0, 3).join(" · ");
      var com = v.split(", ").filter(function (p) { return !/보도|확인 중/.test(p); }); v = com.join(", ");
      if (com.length > 8) v = com.slice(0, 8).join(", ") + " 등";
      return v;
    }
    function rowsTable(rows, cap) {
      rows = rows.filter(function (r) { return r[1] && String(r[1]).charAt(0) !== "@"; }).map(function (r) { return [r[0], tidy(r[1])]; });
      if (!rows.length) return "";
      return '<table class="d2-tbl">' + (cap ? '<caption class="d2-cap">' + esc(cap) + "</caption>" : "") + "<tbody>" +
        rows.filter(function (r) { return r[1] && String(r[1]).charAt(0) !== "@"; }).map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + cellHtml(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
    }
    function man(v) { return (Math.round(v * 10) / 10).toLocaleString("ko-KR") + "만원"; }
    function calcName(p) { return String(p.area || "").split(/ · | \(|\(/)[0].trim() || "기본형"; }

    /* ---------- 사진 ---------- */
    var pics = (f.images || []).map(function (i) { return { src: i.src, alt: i.alt || f.name }; });
    var hero = (C.hero || [0, 1, 2, 3, 4]).filter(function (k) { return pics[k]; });
    var nPhotos = pics.length, extra = {};
    function addPic(key, src, alt) { extra[key] = pics.length; pics.push({ src: src, alt: alt }); }
    (C.plans || []).forEach(function (p) { addPic("plan-" + p[0], p[1], f.name + " " + p[0] + " 평면도"); });
    (C.types || []).forEach(function (t) { if (t.plan2) addPic("p2-" + t.name, t.plan2, f.name + " " + t.name + " 평면도"); });
    (C.roomPics || []).forEach(function (p, i) { addPic("room-" + i, p[0], f.name + " " + p[1]); });
    (C.lifePics || []).forEach(function (p, i) { addPic("life-" + i, p[0], f.name + " " + p[1]); });
    ((C.event || {}).list || []).forEach(function (e, i) { addPic("ev-" + i, e.img, e.t + " (" + e.when + ")"); });
    if (C.mapImg) addPic("map", C.mapImg, f.name + " 약도");
    if (C.infraImg) addPic("infra", C.infraImg, f.name + " 주변 생활 인프라");
    function photosHtml() {
      if (!pics.length) return "";
      var big = pics[hero[0]], small = hero.slice(1, 5);
      return '<section class="d2-photos" aria-label="시설 사진">' +
        '<button type="button" class="d2-ph d2-ph--big" data-photo="' + hero[0] + '" aria-label="' + esc(big.alt) + ' 크게 보기">' + A.img(big.src, 1200, 800, big.alt, true) + "</button>" +
        (small.length ? '<div class="d2-ph-grid">' + small.map(function (k) {
          return '<button type="button" class="d2-ph" data-photo="' + k + '" aria-label="' + esc(pics[k].alt) + ' 크게 보기">' + A.img(pics[k].src, 600, 400, pics[k].alt) + "</button>";
        }).join("") + "</div>" : "") +
        '<button type="button" class="d2-ph-all" data-photo="0">사진 ' + nPhotos + "장 모두 보기</button></section>";
    }

    /* ---------- 제목 ---------- */
    var meta = [f.address, A.households(f) ? A.households(f) + "세대" : "", C.metaBuilt || (f.built && f.built.when ? f.built.when + " " + (f.built.kind || "준공") : ""), A.typeLabel(f)].filter(Boolean);
    function headHtml() {
      return '<header class="d2-head"><nav class="d2-crumb" aria-label="현재 위치"><a href="index.html">처음</a> › <a href="list.html">실버타운 찾기</a> › <span aria-current="page">' + esc(f.name) + "</span></nav>" +
        '<h1 class="d2-name">' + esc(f.name) + "</h1>" +
        '<p class="d2-meta">' + meta.map(function (m) { return "<span>" + esc(tidy(m)) + "</span>"; }).join("") + "</p>" +
        '<div class="d2-head-acts"><button type="button" class="d2-btn d2-btn--line" id="d2-share">가족에게 공유</button>' +
        '<button type="button" class="d2-btn d2-btn--line" id="d2-card">요약 카드 저장</button></div></header>';
    }

    /* ---------- 한눈에 보기 ---------- */
    function glanceHtml() {
      return '<section class="d2-glance" aria-labelledby="d2-glance-t"><h2 class="d2-sr" id="d2-glance-t">한눈에 보기</h2><dl>' +
        C.glance.map(function (g, k) { return "<div><dt>" + emo(k) + esc(g[0]) + "</dt><dd><b>" + esc(g[1]) + "</b><small>" + esc(g[2]) + "</small></dd></div>"; }).join("") + "</dl></section>";
    }
    function mobSumHtml() { // 휴대폰: 보증금 · 월 생활비 요약 상자
      return '<div class="d2-mobsum">' + C.glance.slice(0, 2).map(function (g, k) { return "<div><span>" + emo(k) + esc(g[0]) + "</span><b>" + esc(g[1]) + "</b><small>" + esc(g[2]) + "</small></div>"; }).join("") + "</div>";
    }

    /* ---------- 탭 1. 비용 ---------- */
    var calcRows = (f.prices || []).filter(function (p) { return p.mon1 > 0 || p.mon2 > 0; });
    var per = (f.meal || {}).perMeal > 0 ? f.meal.perMeal / 10000 : 0;
    var adds = (per ? [{ k: "meal", name: "하루 한 끼 더", sub: "1인 월 30식", perMonth: per * 30 }] : []).concat(C.adds || []);
    var depRange = {}; ((C.compare || {}).rows || []).forEach(function (r) { depRange[r[0]] = r[2]; });
    (C.types || []).forEach(function (t) { depRange[t.name] = t.dep; });
    function typeList() {
      if (C.types) return C.types;
      return (f.prices || []).filter(function (p) { return p.deposit || p.mon1 || p.monthly; }).map(function (p) {
        var m1 = p.mon1 || p.monthly || 0, m2 = p.mon2 || p.monthly2 || 0;
        return { name: tidy(p.area || "기본형"), plan: "", real: "", area: "", rooms: "", units: "", dep: p.deposit ? A.money(p.deposit) + "부터" : "문의", m1: m1 ? m1.toLocaleString("ko-KR") + "만원" : "문의", m2: m2 ? m2.toLocaleString("ko-KR") + "만원" : "" };
      });
    }
    function typesHtml() {
      var ts = typeList(); if (!ts.length) return "";
      return (C.typesNote ? '<p class="d2-lead">' + esc(C.typesNote) + "</p>" : "") +
        '<div class="d2-types">' + ts.map(function (t) {
          var pi = t.plan2 ? extra["p2-" + t.name] : t.plan ? extra["plan-" + t.plan] : undefined;
          var nm = String(t.name).match(/^(\d+)타입$/);
          var dep = String(t.dep).split(" ~ ");
          return '<article class="d2-type"><header class="d2-type-h"><b>' + (nm ? nm[1] + "<small>타입</small>" : esc(t.name)) + "</b>" + (t.real ? "<em>" + esc(t.realLabel || "실사용") + " " + esc(t.real) + "</em>" : "") + "</header>" +
            (pi !== undefined ? '<button type="button" class="d2-type-img" data-photo="' + pi + '" aria-label="' + esc(t.name) + ' 평면도 크게 보기"><img src="' + esc(pics[pi].src) + '" alt="" loading="lazy" width="600" height="450"><span>🔍 평면도 크게 보기</span></button>'
              : (C.types ? '<div class="d2-type-img d2-type-img--none"><span>평면도 준비 중</span></div>' : "")) +
            (t.rooms ? '<p class="d2-type-row"><span>구성</span>' + esc(t.rooms) + "</p>" : "") +
            (t.area || t.units ? '<p class="d2-type-meta">' + [t.area, t.units].filter(Boolean).map(esc).join(" · ") + "</p>" : "") +
            '<div class="d2-type-grid"><div><h5>💰 보증금</h5>' + (dep.length > 1 ? "<p>최저 <b>" + esc(dep[0]) + "원</b></p><p class=\"hi\">최고 <b>" + esc(dep[1]) + "</b></p>" : "<p><b>" + esc(t.dep) + "</b></p>") + "</div>" +
            '<div><h5>📅 월 이용료</h5><p>1인 <b>' + esc(t.m1) + "</b></p>" + (t.m2 ? "<p>2인 <b>" + esc(t.m2) + "</b></p>" : "") + "</div></div></article>";
        }).join("") + "</div>";
    }
    function costHtml() {
      var h = (calcRows.length ? '<h3 class="d2-title">우리 집이라면 한 달에 얼마일까요?</h3><p class="d2-lead">타입과 인원을 누르면 바로 계산됩니다.</p>' : '<h3 class="d2-title">비용은 상담으로 안내해 드립니다</h3>');
      if (calcRows.length) {
        h += '<div class="d2-calc" id="d2-calc"><div class="d2-calc-form">' +
          '<fieldset><legend><i>1</i>타입 선택</legend><div class="d2-seg d2-seg--types">' +
          calcRows.map(function (p, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(calcName(p)) + "</button>"; }).join("") + "</div></fieldset>" +
          '<fieldset><legend><i>2</i>인원 선택</legend><div class="d2-seg d2-seg--ppl"><button type="button" data-p="1" aria-pressed="true">1인</button><button type="button" data-p="2" aria-pressed="false">부부 2인</button></div></fieldset>' +
          (adds.length ? '<fieldset class="d2-adds"><legend><i>3</i>추가 선택</legend>' +
            adds.map(function (x) { return '<button type="button" class="d2-add" data-k="' + esc(x.k) + '" aria-pressed="false"><span class="d2-ck" aria-hidden="true"></span><span class="d2-add-nm">' + esc(x.name) + "<small>" + esc(x.sub) + '</small></span><b data-a="' + esc(x.k) + '"></b></button>'; }).join("") +
            (adds.some(function (x) { return x.group; }) ? '<p class="d2-hint">헬스 상품 두 가지는 하나만 선택됩니다.</p>' : "") + "</fieldset>" : "") +
          "</div>" +
          '<div class="d2-out" aria-live="polite"><p class="d2-out-sel"></p><p class="d2-out-total"><small>한 달 예상 생활비</small><strong></strong></p>' +
          '<ul class="d2-out-rows"></ul><p class="d2-out-dep"><small>보증금</small><b></b></p></div></div>' +
          '<p class="d2-note">전기·수도·냉난방 실비와 부가세는 별도입니다. 실제 금액은 상담과 계약서로 확인해 주세요.</p>';
      }
      if (C.compare && !C.types) {
        h += '<h4 class="d2-sub">전체 타입 비교</h4><div class="d2-scroll" tabindex="0" role="region" aria-label="전체 타입 비교 표"><table class="d2-tbl d2-tbl--cmp"><thead><tr>' +
          C.compare.head.map(function (x) { return '<th scope="col">' + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          C.compare.rows.map(function (r) { return "<tr>" + r.slice(0, 5).map(function (c, i) { return i ? "<td>" + esc(c) + "</td>" : '<th scope="row">' + esc(c) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      }
      return h;
    }
    function faqHtml() {
      var h = "";
      if ((C.faq || []).length) {
        h += '<div class="d2-faq d2-faqm"><h4 class="d2-sub">자주 묻는 질문</h4><div class="d2-faq-btns">' + C.faq.map(function (q, k) { return '<button type="button" data-faq="' + k + '" aria-pressed="false">' + esc(q[0]) + "</button>"; }).join("") + '</div><div class="d2-faq-ans" hidden></div></div>';
      }
      return h;
    }

    /* ---------- 탭 2~6 ---------- */
    function galHtml(key, list, wide) {
      return '<div class="d2-gal' + (wide ? " d2-gal--wide" : "") + '">' + list.map(function (p, i) {
        return '<button type="button" class="d2-gi" data-photo="' + extra[key + "-" + i] + '"><img src="' + esc(p[0]) + '" alt="' + esc(p[1]) + '" loading="lazy" width="600" height="400"><span>' + esc(p[1]) + "</span></button>";
      }).join("") + "</div>";
    }
    function extraTables() {
      return (C.tables || []).map(function (tb) {
        return '<h4 class="d2-sub">' + esc(tb.title) + '</h4><div class="d2-scroll" tabindex="0" role="region" aria-label="' + esc(tb.title) + '"><table class="d2-tbl d2-tbl--cmp"><thead><tr>' +
          tb.head.map(function (x) { return '<th scope="col">' + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          tb.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return i ? "<td>" + esc(c) + "</td>" : '<th scope="row">' + esc(c) + "</th>"; }).join("") + "</tr>"; }).join("") +
          "</tbody></table></div>" + (tb.note ? '<p class="d2-note">' + esc(tb.note) + "</p>" : "");
      }).join("");
    }
    function stepsHtml() {
      if (!C.steps) return "";
      return '<h4 class="d2-sub">입주 절차</h4><ol class="d2-steps">' + C.steps.map(function (s) { return "<li><b>" + esc(s[0]) + "</b><span>" + esc(s[1]) + "</span></li>"; }).join("") + "</ol>";
    }
    function ytBox(v, big) {
      return '<div class="d2-video' + (big ? "" : " d2-video--sm") + '" data-yt="' + esc(v.id) + '"><button type="button" class="d2-video-btn" aria-label="' + esc(v.title) + ' 영상 재생"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" width="1280" height="720" loading="lazy"><span class="d2-play" aria-hidden="true"></span></button>' +
        '<p class="d2-video-cap">' + esc(v.title) + (v.channel ? " · " + esc(v.channel) : "") + ' <a href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener">유튜브에서 보기</a></p></div>';
    }
    function eventHtml() {
      var E = C.event;
      return '<h3 class="d2-title">일상에 활력을 더하는 프로그램</h3>' + rowsTable(E.rows) +
        (E.video ? '<h4 class="d2-sub">🎬 행사 영상</h4>' + ytBox(E.video, true) : "") +
        '<h4 class="d2-sub">📸 최근 행사</h4><div class="d2-evs">' + E.list.map(function (e, i) {
          return '<article class="d2-ev"><button type="button" class="d2-ev-img" data-photo="' + extra["ev-" + i] + '" aria-label="' + esc(e.t) + ' 사진 크게 보기"><img src="' + esc(e.img) + '" alt="" loading="lazy" width="600" height="450"></button>' +
            '<div class="d2-ev-tx"><small>' + esc(e.when) + "</small><b>" + esc(e.t) + "</b><p>" + esc(e.tx) + '</p><a href="' + esc(e.url) + '" target="_blank" rel="noopener">행사 이야기 보기 ›</a></div></article>';
        }).join("") + '</div><p class="d2-note">사진과 행사 이야기는 시설 공식 블로그에서 가져왔습니다. 프로그램은 입주민 의견에 따라 바뀝니다.</p>';
    }
    function moveHtml() {
      return '<h3 class="d2-title">' + esc(C.move.title) + "</h3>" + rowsTable(C.move.rows) +
        stepsHtml() + '<h4 class="d2-sub">보증금 안전 정보</h4>' + rowsTable(C.move.safe) +
        '<p class="d2-note">계약 전 계약서와 등기부등본을 꼭 확인하세요. <a href="guide.html">보증금 안전 가이드</a></p>';
    }
    function careHtml() { return '<h3 class="d2-title">' + esc(C.care.title) + "</h3>" + rowsTable(C.care.rows) + (C.premium ? '<h4 class="d2-sub">' + esc(C.premium.title) + "</h4>" + (C.premium.lead ? '<p class="d2-lead">' + esc(C.premium.lead) + "</p>" : "") + rowsTable(C.premium.rows) : ""); }
    function lifeHtml() {
      var mn = (f.meal || {}).menu, pg = f.program, btns = "";
      if (mn && mn.img) btns += '<button type="button" class="d2-btn d2-btn--line" data-menu-open aria-haspopup="dialog">' + esc(mn.label || "주간 식단표") + " 보기</button>";
      if (pg && pg.img) btns += '<button type="button" class="d2-btn d2-btn--line" data-menu-open="program" aria-haspopup="dialog">' + esc(pg.label || "이달 프로그램") + " 보기</button>";
      return '<h3 class="d2-title">' + esc(C.life.title) + "</h3>" + (btns ? '<div class="d2-btnrow">' + btns + "</div>" : "") + rowsTable(C.life.rows) + (C.lifePics ? '<h4 class="d2-sub">함께 쓰는 공간</h4>' + galHtml("life", C.lifePics, true) : "");
    }
    function roomHtml() {
      var inside = []; pics.slice(0, nPhotos).forEach(function (p, k) { if (/세대 내부/.test(p.alt)) inside.push(k); });
      return '<h3 class="d2-title">타입별 평면도</h3><p class="d2-lead">' + esc(C.plansLead || "그림을 누르면 크게 볼 수 있습니다.") + "</p>" +
        '<div class="d2-gal d2-gal--plan">' + (C.plans || []).map(function (p) {
          return '<button type="button" class="d2-gi" data-photo="' + extra["plan-" + p[0]] + '"><img src="' + esc(p[1]) + '" alt="' + esc(p[0]) + ' 평면도" loading="lazy" width="600" height="450"><span>' + esc(p[0]) + "</span></button>";
        }).join("") + "</div>" +
        (inside.length ? '<h4 class="d2-sub">실내 사진</h4><div class="d2-gal">' + inside.map(function (k) {
          return '<button type="button" class="d2-gi" data-photo="' + k + '">' + A.img(pics[k].src, 600, 400, pics[k].alt) + "<span>" + esc(pics[k].alt.replace(/^.*?·\s*/, "")) + "</span></button>";
        }).join("") + "</div>" : "") +
        (C.roomPics ? '<h4 class="d2-sub">실내 사진</h4>' + galHtml("room", C.roomPics) : "") +
        (C.roomFeat ? '<h4 class="d2-sub">세대 특징</h4>' + rowsTable(C.roomFeat) : "");
    }
    function photoHtml() {
      return '<div class="d2-gal">' + pics.slice(0, nPhotos).map(function (p, k) {
        return '<button type="button" class="d2-gi" data-photo="' + k + '">' + A.img(p.src, 600, 400, p.alt) + "<span>" + esc(p.alt.replace(new RegExp("^" + f.name + "\\s*"), "")) + "</span></button>";
      }).join("") + "</div>";
    }
    function locHtml() {
      var nm = encodeURIComponent(f.name), g = f.geo || {};
      var kTo = g.lat ? "https://map.kakao.com/link/to/" + nm + "," + g.lat + "," + g.lng : "https://map.kakao.com/link/search/" + nm;
      var kMap = g.lat ? "https://map.kakao.com/link/map/" + nm + "," + g.lat + "," + g.lng : kTo;
      var nQ = encodeURIComponent((f.address || "").trim() || f.name);
      var mapImg = f.map && f.map.img;
      if (C.mapImg) {
        return '<h3 class="d2-title">' + esc(C.loc.title) + "</h3>" +
          '<button type="button" class="d2-gi d2-gi--wide" data-photo="' + extra.map + '"><img src="' + esc(C.mapImg) + '" alt="' + esc(f.name) + ' 약도" loading="lazy" width="1600" height="1200"><span>약도 크게 보기</span></button>' +
          '<div class="d2-btnrow"><a class="d2-btn d2-btn--line" href="' + kTo + '" target="_blank" rel="noopener">카카오맵 길찾기</a>' +
          '<a class="d2-btn d2-btn--line" href="https://map.naver.com/p/search/' + nQ + '" target="_blank" rel="noopener">네이버 지도</a></div>' +
          rowsTable(C.loc.rows) +
          (C.infraImg ? '<h4 class="d2-sub">주변 생활 인프라</h4><button type="button" class="d2-gi d2-gi--wide" data-photo="' + extra.infra + '"><img src="' + esc(C.infraImg) + '" alt="' + esc(f.name) + ' 주변 생활 인프라" loading="lazy" width="1200" height="888"></button>' : "");
      }
      return '<h3 class="d2-title">' + esc(C.loc.title) + "</h3>" +
        '<figure class="d2-map">' + (mapImg ? '<a href="' + kMap + '" target="_blank" rel="noopener" aria-label="' + esc(f.name) + ' 위치를 카카오맵에서 보기 (새 창)"><img src="' + esc(mapImg) + '" alt="" width="960" height="540" loading="lazy"><span class="d2-pin">' + esc(f.name) + "</span></a>" : "") +
        "<figcaption>" + esc(tidy(f.address || "")) + "</figcaption></figure>" +
        '<div class="d2-btnrow"><a class="d2-btn d2-btn--line" href="' + kTo + '" target="_blank" rel="noopener">카카오맵 길찾기</a>' +
        '<a class="d2-btn d2-btn--line" href="https://map.naver.com/p/search/' + nQ + '" target="_blank" rel="noopener">네이버 지도</a></div>' +
        rowsTable(C.loc.rows);
    }
    function vidHtml() {
      if (C.videos) return '<h3 class="d2-title">' + esc(C.vid.title) + "</h3>" + rowsTable(C.vid.rows) +
        ytBox({ id: C.videos[0].id, title: C.videos[0].title, channel: C.videoChannel }, true) +
        (C.videos.length > 1 ? '<h4 class="d2-sub">영상 더 보기</h4><div class="d2-vids">' + C.videos.slice(1).map(function (x) { return ytBox({ id: x.id, title: x.title }, false); }).join("") + "</div>" : "");
      var v = (f.videos || []).map(function (x) { var y = A.ytId(x.url); return y ? { id: y, url: x.url, title: x.title || f.name, img: x.img } : null; }).filter(Boolean)[0];
      return '<h3 class="d2-title">' + esc(C.vid.title) + "</h3>" +
        (v ? '<div class="d2-video" data-yt="' + v.id + '"><button type="button" class="d2-video-btn" aria-label="' + esc(v.title) + ' 영상 재생"><img src="' + esc(v.img || "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg") + '" alt="" width="1280" height="720" loading="lazy"><span class="d2-play" aria-hidden="true"></span></button>' +
          '<p class="d2-video-cap">' + esc(P.channel || "김대한의 실버타운 이야기") + " · " + esc(v.title) + ' <a href="' + esc(v.url) + '" target="_blank" rel="noopener">유튜브에서 보기</a></p></div>' : "") +
        rowsTable(C.vid.rows);
    }

    /* ---------- 메뉴 + 원페이지 (VL르웨스트 홈페이지 구성, 2027-01) ---------- */
    var PAGES = [];
    function addP(key, emo, tab, sub, en, title, lead, body) { PAGES.push({ key: key, emo: emo, tab: tab, sub: sub, en: en, title: title, lead: lead, body: body }); }
    var VLX = C.layout === "vl";
    if (C.plans) addP("room", "🏠", "주거공간", "타입별 평면도 · 실내", "ROOMS", "주거공간", "타입별 평면도와 실내 사진입니다. 누르면 크게 보입니다.", roomHtml);
    addP("price", "💰", "입주비용", "보증금 · 월 이용료", "PRICE", "보증금 & 월 이용료", "타입별 넓이와 금액을 한눈에 보세요.", function () { return typesHtml() + extraTables() + faqHtml(); });
    if (calcRows.length) addP("calc", "🧮", "생활비 계산", "타입·인원별 한 달 비용", "CALCULATOR", "한 달 생활비 계산", "타입과 인원을 누르면 바로 계산됩니다.", costHtml);
    var SB = C.sub || {};
    addP("care", "🏥", "의료·요양", SB.care || (VLX ? "24시간 간호 · 보바스의원" : "병원 · 간호 · 요양"), "CARE", "의료 · 요양", "건강이 나빠졌을 때 어떻게 되는지 확인하세요.", careHtml);
    addP("life", "🍽️", VLX || C.lifePics ? "식사·부대시설" : "식사·시설", SB.life || (VLX ? "레스토랑 · 스파 · 피트니스" : "식사 · 커뮤니티"), "LIFE", VLX || C.lifePics ? "식사 · 부대시설 · 생활서비스" : "식사 · 시설 · 서비스", "식사와 함께 쓰는 시설, 생활 서비스입니다.", lifeHtml);
    if (C.event) addP("event", "🎉", "프로그램·행사", SB.event || "운동 · 문화 · 나들이", "PROGRAM", "프로그램 · 행사", "운동부터 나들이까지, 입주민이 함께하는 일상입니다.", eventHtml);
    if (!C.plans && nPhotos > 2) addP("photo", "🖼️", "시설 사진", "사진 " + nPhotos + "장", "PHOTO", "시설 사진", "누르면 크게 볼 수 있습니다.", photoHtml);
    addP("loc", "📍", "오시는길", SB.loc || (VLX ? "약도 · 주변 생활" : "지하철 · 버스 · 주변"), "LOCATION", "오시는길", VLX ? "약도와 주변 생활 인프라입니다." : "", locHtml);
    addP("move", "📝", "입주조건·계약", "나이 · 보증금 안전", "CONTRACT", "입주 조건 · 계약", "", moveHtml);
    addP("vid", "🎬", "영상·체험", SB.vid || "영상 · 체험 입주", "VIDEO", "영상 · 체험", "", vidHtml);
    var TINT = { room: "#F3E3C8", price: "#F7DDCB", calc: "#E3E7F4", care: "#F7DCE0", life: "#F4E6C6", photo: "#E8E0F2", loc: "#DCEBE1", move: "#E9E2F3", vid: "#DDE8F4", event: "#F7E0EA" };
    function tabsHtml() {
      return '<p class="d2-menu-t">보고 싶은 곳을 눌러 주세요</p><nav class="d2-menu" aria-label="' + esc(f.name) + ' 상세 메뉴">' + PAGES.map(function (p) {
        return '<a class="d2-mi" href="#' + p.key + '" data-go="' + p.key + '"><span class="d2-emo" style="background:' + TINT[p.key] + '" aria-hidden="true">' + p.emo + "</span><b>" + esc(p.tab) + "</b><small>" + esc(p.sub) + "</small></a>";
      }).join("") + "</nav>" +
        '<div class="d2-pages">' + PAGES.map(function (p, i) {
          var nx = PAGES[(i + 1) % PAGES.length];
          return '<section class="d2-pg" id="' + p.key + '" data-pg="' + p.key + '" hidden>' +
            '<button type="button" class="d2-pg-back" data-go-menu>‹ 메뉴로</button>' +
            '<p class="d2-eyebrow">' + p.en + '</p><h2 class="d2-pg-t"><span aria-hidden="true">' + p.emo + "</span> " + esc(p.title) + "</h2>" + (p.lead ? '<p class="d2-pg-lead">' + esc(p.lead) + "</p>" : "") +
            '<div class="d2-pg-body">' + p.body() + "</div>" +
            '<a class="d2-pg-next" href="#' + nx.key + '" data-go="' + nx.key + '"><small>다음 쪽 보기</small><b>' + nx.emo + " " + esc(nx.tab) + " ›</b></a>" +
            '<div class="d2-pg-cta"><a class="d2-btn d2-btn--main" href="' + applyBase + 'visit">🏠 방문 상담 신청</a><a class="d2-btn d2-btn--tel" href="' + tel + '">📞 전화 ' + esc(phone) + "</a></div>" +
            '<button type="button" class="d2-back" data-go-menu>☰ 전체 메뉴 보기</button></section>';
        }).join("") + "</div>";
    }

    /* ---------- 상담 상자 ---------- */
    function asideHtml() {
      var links = [["visit", "방문 상담 신청", true], ["trial", "체험 입주 신청", !(f.trial && f.trial.available === false)], ["meal", "식사 체험 신청", !(f.mealTrial && f.mealTrial.available === false)]].filter(function (l) { return l[2]; });
      return '<aside class="d2-aside" aria-label="상담"><div class="d2-consult">' +
        '<div class="d2-who">' + (P.photo ? '<img src="' + esc(P.photo) + '" alt="" width="72" height="72" loading="lazy">' : "") + "<p><b>" + esc(P.name || "김대한") + " 대표</b><span>" + esc(SITE.brand.name) + "</span></p></div>" +
        '<p class="d2-consult-tx">부모님께 맞는 곳인지 비용과 조건을 함께 살펴봐 드립니다.</p>' +
        '<a class="d2-btn d2-btn--main d2-btn--xl" href="' + applyBase + 'consult">상담 신청</a>' +
        '<a class="d2-btn d2-btn--tel" href="' + tel + '">' + esc(phone) + "</a>" +
        '<p class="d2-hours">' + esc(String(SITE.contact.hours || "").replace(" · ", " / ")) + "</p>" +
        (C.site ? '<a class="d2-btn d2-btn--line d2-site" href="' + esc(C.site.url) + '" target="_blank" rel="noopener">' + esc(C.site.label) + "<small>" + esc(C.site.text) + "</small></a>" : "") +
        '<ul class="d2-mini">' + links.map(function (l) { return '<li><a href="' + applyBase + l[0] + '">' + l[1] + "</a></li>"; }).join("") + "</ul></div></aside>";
    }

    /* ---------- 하단 ---------- */
    var checked = (f.deposit || {}).checkedAt || f.updatedAt || "";
    var baseYm = /^(\d{4})-(\d{2})/.test(checked) ? checked.replace(/^(\d{4})-(\d{2}).*/, function (m, y, mo) { return y + "년 " + (+mo) + "월"; }) : "최근";
    function footHtml() {
      return '<footer class="d2-foot"><p>' + esc(baseYm) + " 기준이며 비용·조건은 바뀔 수 있습니다. 정확한 금액은 상담으로 안내해 드립니다.</p></footer>";
    }

    root.innerHTML = '<div class="d2-wrap">' + headHtml() + photosHtml() + mobSumHtml() +
      '<div class="d2-layout"><div class="d2-main">' + glanceHtml() +
      (C.site ? '<a class="d2-hp" href="' + esc(C.site.url) + '" target="_blank" rel="noopener">' + ico("home") + '<span class="d2-hp-tx"><b>' + esc(C.site.label) + "</b><small>" + esc(C.site.sub || "") + '</small><em>' + esc(C.site.text) + '</em></span><span class="d2-hp-go">바로가기 ›</span></a>' : "") +
      tabsHtml() +
      "</div>" + asideHtml() + "</div>" + footHtml() + "</div>" +
      '<div class="d2-bar"><a class="d2-btn d2-btn--tel" href="' + tel + '">전화하기</a><a class="d2-btn d2-btn--main" href="' + applyBase + 'consult">상담 신청</a></div>' +
      '<dialog class="d2-lb" id="d2-lb" aria-label="' + esc(f.name) + ' 사진"><div class="d2-lb-bar"><span class="d2-lb-count" aria-live="polite"></span><button type="button" class="d2-lb-x" data-lb-close>닫기</button></div>' +
      '<figure class="d2-lb-fig"><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="d2-lb-nav d2-lb-prev" data-lb-step="-1" aria-label="이전 사진">‹</button><button type="button" class="d2-lb-nav d2-lb-next" data-lb-step="1" aria-label="다음 사진">›</button></dialog>';

    /* ---------- 메뉴 / 원페이지 ---------- */
    function headerH() { var h = document.querySelector(".site-header"); return h ? h.offsetHeight : 0; }
    function setTop() { root.style.setProperty("--d2-top", headerH() + "px"); }
    setTop(); addEventListener("resize", setTop);
    function scrollTo(y) { window.scrollTo({ top: y, behavior: "auto" }); }
    var OLD = { cost: "price", room: "room" };
    function render() {
      var h = (location.hash || "").slice(1); h = OLD[h] || h;
      var hit = PAGES.some(function (p) { return p.key === h; }) ? h : "";
      root.classList.toggle("d2-is-page", !!hit);
      [].forEach.call(root.querySelectorAll("[data-pg]"), function (s) { s.hidden = s.getAttribute("data-pg") !== hit; });
      return hit;
    }
    function go(key) {
      if (("#" + key) !== location.hash) history.pushState({ d2: 1 }, "", "#" + key);
      render(); scrollTo(Math.max(0, root.getBoundingClientRect().top + pageYOffset - headerH()));
    }
    function goMenu() {
      if (history.state && history.state.d2) history.back();
      else { history.replaceState(null, "", location.pathname + location.search); render(); }
      setTimeout(function () { var m = root.querySelector(".d2-menu-t"); if (m) scrollTo(m.getBoundingClientRect().top + pageYOffset - headerH() - 12); }, 30);
    }
    addEventListener("popstate", render); addEventListener("hashchange", render);
    root.addEventListener("click", function (e) {
      var g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); go(g.getAttribute("data-go")); return; }
      if (e.target.closest("[data-go-menu]")) { e.preventDefault(); goMenu(); return; }
      var q = e.target.closest("[data-faq]"); if (q) {
        var box = q.closest(".d2-faq"), ans = box.querySelector(".d2-faq-ans"), k = +q.getAttribute("data-faq"), on = q.getAttribute("aria-pressed") !== "true";
        [].forEach.call(box.querySelectorAll("[data-faq]"), function (b) { b.setAttribute("aria-pressed", "false"); });
        if (on) { q.setAttribute("aria-pressed", "true"); ans.innerHTML = "<b>" + esc(C.faq[k][0]) + "</b><p>" + esc(C.faq[k][1]) + "</p>"; ans.hidden = false; } else ans.hidden = true;
      }
    });
    if (render()) setTimeout(function () { scrollTo(Math.max(0, root.getBoundingClientRect().top + pageYOffset - headerH())); }, 0);

    /* ---------- 계산기 ---------- */
    (function () {
      var box = root.querySelector("#d2-calc"); if (!box) return;
      var s = { i: 0, p: 1, add: {} };
      function $(q) { return [].slice.call(box.querySelectorAll(q)); }
      function base(r, p) { return p === 2 ? (r.mon2 || 0) : (r.mon1 || 0); }
      function calc() {
        var r = calcRows[s.i], useAdds = !mobile.matches;
        if (!(base(r, s.p) > 0)) s.p = base(r, 1) > 0 ? 1 : 2;
        $(".d2-seg--ppl button").forEach(function (b) { var p = +b.getAttribute("data-p"); b.disabled = !(base(r, p) > 0); b.setAttribute("aria-pressed", p === s.p); });
        var b0 = base(r, s.p), sum = b0, rows = "<li><span>월 생활비 (" + (s.p === 2 ? "부부 2인" : "1인") + ")</span><b>" + man(b0) + "</b></li>";
        adds.forEach(function (x) {
          var v = s.p === 2 && x.per2 ? x.per2 : x.perMonth * s.p;
          $('[data-a="' + x.k + '"]').forEach(function (e) { e.textContent = "+" + man(v); });
          if (useAdds && s.add[x.k]) { sum += v; rows += "<li><span>" + esc(x.name) + "</span><b>+" + man(v) + "</b></li>"; }
        });
        box.querySelector(".d2-out-sel").textContent = calcName(r) + " · " + (s.p === 2 ? "부부 2인" : "1인");
        box.querySelector(".d2-out-total strong").textContent = man(sum);
        box.querySelector(".d2-out-rows").innerHTML = rows;
        box.querySelector(".d2-out-dep b").textContent = depRange[calcName(r)] || A.money(r.deposit) + "부터";
      }
      $(".d2-seg--types button").forEach(function (b) { b.addEventListener("click", function () { s.i = +b.getAttribute("data-i"); $(".d2-seg--types button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); calc(); }); });
      $(".d2-seg--ppl button").forEach(function (b) { b.addEventListener("click", function () { if (!b.disabled) { s.p = +b.getAttribute("data-p"); calc(); } }); });
      $(".d2-add").forEach(function (b) { b.addEventListener("click", function () {
        var k = b.getAttribute("data-k"), on = !s.add[k], g = (adds.filter(function (x) { return x.k === k; })[0] || {}).group;
        if (on && g) adds.forEach(function (x) { if (x.group === g) s.add[x.k] = false; });
        s.add[k] = on; $(".d2-add").forEach(function (x) { x.setAttribute("aria-pressed", !!s.add[x.getAttribute("data-k")]); }); calc();
      }); });
      mobile.addEventListener("change", calc);
      calc();
    })();

    /* ---------- 사진 크게 보기 ---------- */
    (function () {
      var lb = root.querySelector("#d2-lb"); if (!lb || !pics.length) return;
      var img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), cnt = lb.querySelector(".d2-lb-count"), at = 0, opener = null;
      function draw() { var p = pics[at]; img.src = p.src; img.alt = p.alt; cap.textContent = p.alt; cnt.textContent = (at + 1) + " / " + pics.length; }
      function step(k) { at = (at + k + pics.length) % pics.length; draw(); }
      function open(k, btn) {
        at = k; opener = btn; draw();
        if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
        document.documentElement.classList.add("menu-lock");
      }
      lb.addEventListener("close", function () { document.documentElement.classList.remove("menu-lock"); if (opener) opener.focus(); });
      root.addEventListener("click", function (e) { var b = e.target.closest("[data-photo]"); if (b) open(+b.getAttribute("data-photo"), b); });
      lb.addEventListener("click", function (e) {
        if (e.target === lb || e.target.closest("[data-lb-close]")) lb.close();
        var s = e.target.closest("[data-lb-step]"); if (s) step(+s.getAttribute("data-lb-step"));
      });
      lb.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); });
      var x0 = null; // 손가락으로 밀어 넘기기
      lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; }, { passive: true });
    })();

    /* ---------- 영상 (누르면 그 자리에서 재생) ---------- */
    root.addEventListener("click", function (e) {
      var b = e.target.closest(".d2-video-btn"); if (!b) return;
      var vid = b.parentNode.getAttribute("data-yt"), fr = document.createElement("iframe");
      fr.src = "https://www.youtube-nocookie.com/embed/" + vid + "?autoplay=1&rel=0";
      fr.title = f.name + " 영상"; fr.allow = "autoplay; encrypted-media; picture-in-picture"; fr.allowFullscreen = true;
      fr.width = 1280; fr.height = 720;
      b.replaceWith(fr);
    });

    /* ---------- 공유 / 요약 카드 ---------- */
    function toast(msg) {
      var t = document.createElement("p"); t.className = "d2-toast"; t.setAttribute("role", "status"); t.textContent = msg;
      document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600);
    }
    root.querySelector("#d2-share").addEventListener("click", function () {
      var url = location.href.split("#")[0];
      if (navigator.share) { navigator.share({ title: f.name, text: f.name + " 보증금·월 생활비·입주 조건", url: url }).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("페이지 주소를 복사했습니다. 카카오톡이나 문자에 붙여 넣어 보내세요."); }, function () { toast(url); });
      else toast(url);
    });
    root.querySelector("#d2-card").addEventListener("click", function () {
      Hex.downloadPng(infographic(), f.name.replace(/[\\/:*?"<>|)( ]/g, "") + "_요약카드.jpg", 1080, 1350);
    });

    /* 요약 카드 이미지 (1080×1350) — 한눈에 보기 6개 항목으로 만듭니다 */
    function infographic() {
      function t(x, y, txt, size, weight, color, anchor) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + (weight || 400) + '" fill="' + (color || "#1A1F1C") + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(txt) + "</text>"; }
      function cut(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
      var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" font-family="Pretendard, \'Noto Sans KR\', \'Malgun Gothic\', sans-serif">';
      s += '<rect width="100%" height="100%" fill="#fff"/><rect width="100%" height="250" fill="#1E5C48"/>';
      s += t(60, 100, meta.slice(1).join(" · "), 30, 600, "#E9F3EE");
      s += t(60, 190, cut(f.name, 16), 68, 900, "#fff");
      C.glance.forEach(function (g, i) {
        var x = 60 + (i % 2) * 490, y = 300 + Math.floor(i / 2) * 270;
        s += '<rect x="' + x + '" y="' + y + '" width="470" height="240" rx="22" fill="#F2F3EE"/>' +
          t(x + 34, y + 62, g[0], 32, 700, "#59625D") + t(x + 34, y + 140, cut(g[1], 12), 50, 900, "#14402F") + t(x + 34, y + 196, cut(g[2], 20), 28, 500, "#59625D");
      });
      s += '<line x1="60" x2="1020" y1="1150" y2="1150" stroke="#DFE4E1" stroke-width="2"/>';
      s += t(60, 1220, SITE.brand.name + "  ·  상담 " + phone, 40, 900, "#A63A09");
      s += t(60, 1280, baseYm + " 기준 · 비용·조건은 바뀔 수 있습니다.", 26, 500, "#59625D");
      return s + "</svg>";
    }
  });

  /* ---------- COPY 가 없는 시설: 데이터로 기본 문구 만들기 ---------- */
  function auto(f) {
    var A = window.App, m = f.meal || {}, med = f.medical || {}, c = f.care || {}, tr = f.transport || {}, el = f.eligibility || {}, d = f.deposit || {}, en = f.entities || {};
    var gh = med.generalHospital || {}, sw = tr.subway || {}, sh = tr.shuttle || {}, sv = f.services || {}, tl = f.trial || {}, mt = f.mealTrial || {};
    var PEND = "@확인 중";
    function yn(v, y, n) { return v == null ? PEND : v ? y : n; }
    var lo = A.minOf(f, "monthly"), hi = A.maxOf ? A.maxOf(f, "monthly") : 0;
    var mon2 = (f.prices || []).reduce(function (a, p) { return Math.max(a, p.mon2 || 0); }, 0);
    hi = Math.max(hi || 0, mon2);
    var dep = A.minOf(f, "deposit");
    return {
      metaBuilt: f.built && f.built.when ? f.built.when + " " + (f.built.kind || "준공") : "",
      glance: [
        ["보증금", dep ? A.money(dep).replace(/원$/, "") + "~" : "문의", (d.leaseRight || {}).status && d.leaseRight.status !== "확인중" ? "전세권 설정 " + d.leaseRight.status : "보증금 보호 상담 시 확인"],
        ["월 생활비", lo ? (hi > lo ? lo.toLocaleString("ko-KR") + "만~" + hi.toLocaleString("ko-KR") + "만원" : lo.toLocaleString("ko-KR") + "만원") : "문의", A.costCheck(f) ? "조사 금액, 전화로 확인 중" : "임대료·관리비·의무식 포함"],
        ["식사", m.mandatory ? "월 " + m.mandatory + "식 포함" : m.mandatory === 0 ? "자율 선택식" : "확인 중", m.perMeal ? "1식 " + m.perMeal.toLocaleString("ko-KR") + "원" : ""],
        ["의료", med.nurse24 ? "간호사 24시간" : "상담 시 확인", med.clinic ? med.clinic : ""],
        ["요양", c.nursingHome ? "단지 내 너싱홈" : c.inHouseCare ? "방문요양 가능" : "상담 시 확인", c.nursingHome === false ? "단지 내 너싱홈은 없음" : ""],
        ["교통", sw.walkMinutes != null ? "역 도보 " + sw.walkMinutes + "분" : sh.available ? "셔틀버스 운행" : "상담 시 확인", ""]
      ],
      faq: f.contractDocs ? [["계약할 때 필요한 서류는?", f.contractDocs]] : [],
      move: {
        title: el.minAge ? "만 " + el.minAge + "세 이상 입주할 수 있습니다" : "입주 조건",
        rows: [["나이", el.minAge ? "만 " + el.minAge + "세 이상" : PEND], ["건강 상태", el.healthNote || (el.independentLiving ? "혼자 생활할 수 있는 분" : PEND)], ["부부 입주", yn(el.couple, "가능", "불가")], ["반려동물", yn(el.pet, "가능", "불가")]],
        safe: [["계약 유형", A.typeLabel(f)], ["전세권 설정", (d.leaseRight || {}).status && d.leaseRight.status !== "확인중" ? d.leaseRight.status : PEND], ["시행사", en.developer || PEND], ["시공 · 운영", [en.builder, en.operator].filter(Boolean).join(" · ") || PEND], ["설치 신고", (en.registered || {}).status && en.registered.status !== "확인중" ? en.registered.status : PEND], ["재무 정보", (en.auditReport || {}).public ? "감사보고서 공개" : PEND]]
      },
      care: { title: "의료·요양", rows: [["건물 안 병원", med.inHouse || PEND], ["응급 대응", med.nurse24 ? "간호사 24시간 상주" : PEND], ["종합병원", gh.name ? gh.name + (gh.distance ? " " + gh.distance : "") : PEND], ["요양 서비스", c.inHouseCareNote || yn(c.inHouseCare, "가능", "없음")], ["너싱홈", c.nursingHomeNote || yn(c.nursingHome, "단지 안에 있음", "단지 안에는 없음")]] },
      life: { title: "식사·시설", rows: [["식사", m.note || PEND], ["객실 주방", yn(m.kitchenInUnit, "있음", "없음")], ["커뮤니티", (f.community || []).join(", ") || PEND], ["배우는 즐거움", (sv.programs || []).join(", ") || PEND], ["생활 서비스", (sv.list || []).join(", ") || PEND]] },
      loc: { title: "위치·교통", rows: [["지하철", sw.name || PEND], ["버스", typeof tr.busStop === "string" && tr.busStop ? tr.busStop : PEND], ["셔틀버스", sh.available == null ? PEND : sh.available ? "운행" + (sh.route ? " · " + sh.route : "") : "없음"], ["주변", ((f.location || {}).nearby || []).map(function (n) { return n.label; }).join(", ") || PEND]] },
      vid: { title: "영상으로 먼저 보고, 체험해 보세요", rows: [["체험 입주", tl.available == null ? "상담 시 안내" : tl.available ? "가능" + (tl.note ? " (" + tl.note + ")" : "") : "운영하지 않음"], ["식사 체험", mt.available == null ? "상담 시 안내" : mt.available ? "가능" : "운영하지 않음"], ["방문 상담", "가능 (전화 상담: " + String(window.App.SITE.contact.hours || "").replace(" · ", ", ") + ")"]] },
      closed: ["타입을 누르면 월 생활비 계산", "입주 조건과 보증금 안전 정보", "병원·간호·요양 연계", "식사와 커뮤니티 시설", "지하철·버스·주변 시설", "영상과 체험 안내"]
    };
  }
})();
