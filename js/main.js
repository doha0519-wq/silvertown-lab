/* =========================================================================
   공통 스크립트 — 헤더·푸터·고정 상담 바·글자 크기·용어 풀이·캐러셀·메인 화면
   보통은 이 파일을 고칠 필요가 없습니다. 문구는 js/data.js, 시설은 js/facilities.js.
   ========================================================================= */
(function () {
  "use strict";
  var SITE = window.SITE || {};
  var ALL = window.FACILITIES || [];
  // group: "main"(수도권·부산 라우어/라티브, 메인 사이트) / "local"(지방, 별도 페이지)
  var FACILITIES = ALL; // 2027-01-02: 지방 시설도 목록·찾기에 함께 보임
  var LOCAL = ALL.filter(function (f) { return ["서울", "경기", "인천", "부산"].indexOf(f.region) < 0; }); // 지방(수도권·부산 밖) 묶음
  document.documentElement.classList.remove("no-js");

  /* ---------- 저장소 (막혀 있어도 오류 없이) ---------- */
  var store = {
    get: function (k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
    set: function (k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) {} }
  };

  /* ---------- 로그인 잠금 (2026-12-03)
     전화 상담·상담 신청·첫 화면은 누구나. 실버타운 찾기·지역별·상세(자세히 보기)·100문답·Q&A 도우미·내집찾기는 로그인 후.
     검색 로봇은 잠그지 않음(검색 노출 유지). ---------- */
  var GATE_RE = /^(list|detail|qna|local)\.html$|^st-[\w-]+\.html$/i;
  var BOT_RE = /bot|crawl|spider|slurp|yeti|daum|bingpreview|facebookexternalhit|kakaotalk-scrap|naver|Headless|Lighthouse/i;
  function gateOn() { return !!(SITE.join && SITE.join.required) && !BOT_RE.test(navigator.userAgent || ""); }
  /* 비밀번호 로그인이 켜져 있으면(SITE.login.passHash) 그 비밀번호로 들어온 기록만 로그인으로 인정 (예전 이름·휴대폰 로그인 기록은 다시 입력) */
  function memberOk(v) {
    if (!v) return false;
    var ph = SITE.login && SITE.login.passHash; if (!ph) return true;
    try { return JSON.parse(v).pk === ph.slice(0, 12); } catch (e) { return false; }
  }
  function loggedIn() { return memberOk(store.get("st_member")) || memberOk(store.get("st_member", true)); }
  function gatePath(href) {
    try { var u = new URL(href, location.href); if (u.origin !== location.origin) return false; return GATE_RE.test(u.pathname.split("/").pop() || ""); } catch (e) { return false; }
  }
  function toLogin(next) { location.href = "login.html?next=" + encodeURIComponent(next || (location.pathname.split("/").pop() + location.search + location.hash)); }
  if (gateOn() && !loggedIn() && GATE_RE.test(location.pathname.split("/").pop() || "")) {
    document.documentElement.style.visibility = "hidden";
    location.replace("login.html?next=" + encodeURIComponent(location.pathname.split("/").pop() + location.search + location.hash));
  }
  document.addEventListener("click", function (e) {
    if (!gateOn() || loggedIn() || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey) return;
    var t = e.target.closest && e.target.closest("a[href], [data-open-chat], [data-find-open], .float-btn--qna, .float-btn--find, .float-btn--core");
    if (!t) return;
    if (t.matches("a[href^='tel:'], .bcta, .float-btn--call, .float-btn--apply, .btn--call")) return;
    var href = t.tagName === "A" ? t.getAttribute("href") : "";
    var lock = t.tagName === "A" ? gatePath(href) : true;
    if (!lock) return;
    e.preventDefault(); e.stopImmediatePropagation();
    toLogin(t.tagName === "A" ? new URL(href, location.href).pathname.split("/").pop() + new URL(href, location.href).search : "");
  }, true);

  /* ---------- 도구 ---------- */

  /* ---------- 선 아이콘 (VL르웨스트 홈페이지처럼, 2027-01: 컬러 이모지 대신) ---------- */
  var IC_P = {"home":"<path d=\"M3 11l9-8 9 8\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/>","won":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M7.5 8.5l1.8 7 2.7-6.2 2.7 6.2 1.8-7M7 12.3h10\"/>","calc":"<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M8 18h.01M12 18h.01M16 15v3\"/>","care":"<path d=\"M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.6 12 20 12 20z\"/><path d=\"M12 11v4M10 13h4\"/>","heart":"<path d=\"M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.6 12 20 12 20z\"/>","meal":"<path d=\"M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10\"/><path d=\"M17 21V3c-2 1.5-3 4-3 7h3\"/>","bowl":"<path d=\"M4 11h16a8 8 0 0 1-16 0z\"/><path d=\"M9 7.5c0-1.5 1-2 1-3.5M13.5 7.5c0-1.5 1-2 1-3.5\"/>","spark":"<path d=\"M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z\"/><path d=\"M18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z\"/>","photo":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"1.6\"/><path d=\"M21 16l-5-5-8 8\"/>","pin":"<path d=\"M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.2\"/>","doc":"<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6\"/>","video":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M10 9l5 3-5 3z\"/>","camera":"<path d=\"M4 8h3l1.5-2h7L17 8h3v11H4z\"/><circle cx=\"12\" cy=\"13\" r=\"3.2\"/>","phone":"<path d=\"M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5v3A2.5 2.5 0 0 1 18.5 20C10.5 20 4 13.5 4 5.5A2.5 2.5 0 0 1 6.5 3z\"/>","pen":"<path d=\"M4 20h4L19 9l-4-4L4 16z\"/><path d=\"M13.5 6.5l4 4\"/>","chat":"<path d=\"M20 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.2A8 8 0 1 1 20 12z\"/><path d=\"M8.5 12h.01M12 12h.01M15.5 12h.01\"/>","book":"<path d=\"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z\"/><path d=\"M4 20.5V5.5M8.5 7.5h6\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M20 20l-4.2-4.2\"/>","bed":"<path d=\"M3 18V6M3 14h18v4M21 14v-1.5A2.5 2.5 0 0 0 18.5 10H11v4\"/><circle cx=\"7\" cy=\"11\" r=\"1.8\"/>","shield":"<path d=\"M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z\"/><path d=\"M9 12l2 2 4-4\"/>","building":"<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"/><path d=\"M9 7h.01M12 7h.01M15 7h.01M9 11h.01M12 11h.01M15 11h.01M9 15h.01M15 15h.01M11 21v-4h2v4\"/>","city":"<path d=\"M3 21h18M4 21V10l5-3v14M9 21V4h7v17M16 21V9h4v12\"/><path d=\"M12 8h1M12 12h1M12 16h1\"/>","tree":"<path d=\"M12 3l6 8h-3l4 5H5l4-5H6z\"/><path d=\"M12 16v5\"/>","truck":"<path d=\"M3 6h11v10H3zM14 10h4l3 3v3h-7\"/><circle cx=\"7\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"17\" cy=\"17.5\" r=\"1.8\"/>","scale":"<path d=\"M12 4v16M8 20h8M5 7h14\"/><path d=\"M5 7l-2.5 5.5a2.5 2.5 0 0 0 5 0zM19 7l-2.5 5.5a2.5 2.5 0 0 0 5 0z\"/>","car":"<path d=\"M4 16v-4l2.2-5h11.6L20 12v4z\"/><path d=\"M4 12h16\"/><circle cx=\"8\" cy=\"16.5\" r=\"1.6\"/><circle cx=\"16\" cy=\"16.5\" r=\"1.6\"/>","calendar":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>","train":"<rect x=\"6\" y=\"3\" width=\"12\" height=\"14\" rx=\"3\"/><path d=\"M6 11h12M9 21l1.5-4M15 21l-1.5-4\"/>","receipt":"<path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2z\"/><path d=\"M9 8h6M9 12h6\"/>","app":"<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M12 7v6.5M9.5 11L12 13.5 14.5 11M11 18.5h2\"/>","lock":"<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>"};
  var IC_E = {"🏠":"home","🏡":"home","💰":"won","🧮":"calc","🏥":"care","🤝":"heart","🍽":"meal","🍚":"bowl","🎉":"spark","🖼":"photo","📍":"pin","📝":"doc","📄":"doc","🎬":"video","📸":"camera","📞":"phone","✍":"pen","💬":"chat","📖":"book","🔍":"search","🛏":"bed","🛡":"shield","🏢":"building","🏙":"city","🌳":"tree","🚚":"truck","⚖":"scale","🚘":"car","📅":"calendar","🚇":"train","🧾":"receipt","📲":"app","🔒":"lock"};
  function ICO(x, cls) {
    var k = String(x || "").replace(/\uFE0F/g, ""), n = IC_E[k] || k, p = IC_P[n];
    return p ? '<svg class="ic' + (cls ? " " + cls : "") + '" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>" : esc(x);
  }
  window.STICO = ICO;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function qs(name) { return new URLSearchParams(location.search).get(name); }
  /** "list.html?x=1" → SITE.routes 에 맞춘 주소 (아임웹: "/list?x=1") */
  function route(h) {
    var R = SITE.routes; if (!h || !R) return h;
    var ext = SITE.contact && SITE.contact.applyUrl;
    if (ext && /^(apply\.html|\/apply)([?#].*)?$/.test(h)) return ext; // 상담 신청 → 외부 신청서
    var m = /^(index|list|detail|apply|guide|privacy|qna|local|join)\.html(.*)$/.exec(h);
    if (!m || !R[m[1]] || R[m[1]] === m[1] + ".html") return h;
    return R[m[1]] + m[2];
  }
  function fixLinks(root) {
    if (!root || !root.querySelectorAll) return;
    telTargets(root);
    [].forEach.call(root.querySelectorAll("a[href], form[action]"), function (el) {
      var at = el.tagName === "FORM" ? "action" : "href", v = el.getAttribute(at), r = route(v);
      if (r !== v) el.setAttribute(at, r);
    });
  }
  /* 시설 상세 주소: 검색 노출용 정적 페이지(st-시설ID.html)가 있으면 그쪽으로 */
  function detailUrl(f) { var id = f && f.id ? f.id : f; return SITE.staticDetail ? "st-" + id + ".html" : "detail.html?id=" + encodeURIComponent(id); }
  function telHref(n) { return "tel:" + String(n || "").replace(/[^0-9+]/g, ""); }

  /** 만원 단위 숫자 → "3억 5,000만원" */
  function money(v) {
    if (!v) return "문의";
    var eok = Math.floor(v / 10000), rest = v % 10000, out = "";
    if (eok) out += eok + "억";
    if (rest) out += (eok ? " " : "") + rest.toLocaleString("ko-KR") + "만원";
    else out += "원";
    return out;
  }
  /** 카드용 주소: "용인시 처인구" 처럼 시+구는 그대로, 시·군만 있으면 "경기도 시흥시", 광역시는 "서울시 노원구" */
  function shortPlace(f) {
    var RG = { "서울": "서울시", "부산": "부산시", "인천": "인천시", "대전": "대전시", "대구": "대구시", "광주": "광주시", "울산": "울산시", "경기": "경기도", "강원": "강원도", "충북": "충청북도", "충남": "충청남도", "전북": "전북", "전남": "전라남도", "경북": "경상북도", "경남": "경상남도", "제주": "제주도" };
    var d = String(f.district || "").replace(/\s*\(.*?\)/g, "").trim(), w = d.split(/\s+/).filter(Boolean), rg = RG[f.region] || f.region || "";
    if (w.length >= 2 && /시$/.test(w[0])) return w[0] + " " + w[1];
    return (rg + (w[0] ? " " + w[0] : "")).trim();
  }
  function typeLabel(f) { return !f.type || f.type === "확인중" ? "유형 확인 중" : f.type; }
  function nw(t) { return String(t).split(" ").map(function (w) { return '<span class="nw">' + w + "</span>"; }).join(" "); }
  function moneyMonthly(v) { return v ? "월 " + v.toLocaleString("ko-KR") + "만원" : "문의"; }

  /** 임시 이미지 (경로가 없거나 "1440x960" 처럼 크기만 있으면 SVG 회색 상자) */
  function imgSrc(src, w, h, label) {
    if (src && !/^\d+x\d+$/.test(src) && !/\.html/.test(src)) return src;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' +
      '<rect width="100%" height="100%" fill="#ebe7df"/>' +
      '<text x="50%" y="50%" fill="#555" font-family="sans-serif" font-size="' + Math.round(Math.min(w, h) / 14) + '" text-anchor="middle" dominant-baseline="middle">' +
      "사진 준비 중</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  /** 카드용 가벼운 사진 (images/t/이름.webp, 폭 720px). 없으면 원본 사진으로 자동 대체 */
  function thumbSrc(src, w) {
    var m = w <= 700 && /^images\/(?:fac\/)?([\w-]+)\.jpe?g(\?[\w=.-]*)?$/.exec(src || "");
    return m ? "images/t/" + m[1] + ".webp" + (m[2] || "") : "";
  }
  function img(src, w, h, alt, eager) {
    var t = thumbSrc(src, w);
    return '<img src="' + (t ? esc(t) : imgSrc(src, w, h, alt)) + '"' + (t ? ' data-full="' + esc(src) + '" onerror="this.onerror=null;this.src=this.getAttribute(\'data-full\')"' : "") +
      ' width="' + w + '" height="' + h + '" alt="' + esc(alt || "") + '"' +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ">";
  }

  /* ---------- 시설 데이터 도구 ---------- */
  function getFacility(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i]; return null; }
  /* 의무식 끼니당 가격: 10556 → "1만 556원", 9000 → "9,000원" */
  function mealWon(n) {
    if (!n) return ""; n = Math.round(n);
    var man = Math.floor(n / 10000), r = n % 10000;
    return (man ? man + "만" + (r ? " " : "") : "") + (r ? r.toLocaleString("ko-KR") : "") + "원";
  }
  function mealPer(f) {
    var m = (f && f.meal) || {};
    if (m.perMeal) return "1식 " + Math.round(m.perMeal).toLocaleString("ko-KR") + "원";
    return /(생활비|이용료)에 (식사 )?포함|식사 포함/.test(m.note || "") ? "생활비에 포함" : "";
  }

  /* 의무식 표기: 횟수가 있으면 "월 30식", 금액만 있으면 "월 50만원", 없으면 자율 */
  function mealLabel(f) {
    var m = (f && f.meal) || {};
    if (m.mandatory) return (m.mandatoryUnit === "식/일" ? "하루 " : "월 ") + m.mandatory + "식";
    if (m.mandatoryWon) return "월 " + mealWon(m.mandatoryWon);
    if (m.mandatory === 0) return "자율";
    return "";
  }
  /* 뒤로가기로 창만 닫기: 창을 열 때 기록을 한 칸 만들고, 뒤로가기를 누르면 그 창만 닫음
     (카카오톡 등에서 뒤로가기로 홈페이지 자체가 닫히는 문제 방지) */
  var layers = [], skipPop = 0;
  function pushLayer(closeFn) {
    layers.push(closeFn);
    try { history.pushState({ stLayer: layers.length }, "", location.href); } catch (e) {}
  }
  function popLayer(closeFn) {   // 닫기 버튼으로 닫을 때: 만들어 둔 기록 한 칸을 되돌림
    var i = layers.lastIndexOf(closeFn); if (i < 0) return;
    layers.splice(i, 1); skipPop++;
    try { history.back(); } catch (e) { skipPop--; }
  }
  addEventListener("popstate", function () {
    if (skipPop > 0) { skipPop--; return; }
    var c = layers.pop(); if (c) c(true);
  });

  /* PC에서 ESC 키 = 뒤로가기 (열린 창·메뉴·도움말이 있으면 그것만 닫고 뒤로 가지 않음) */
  addEventListener("keydown", function (e) {
    if (e.key !== "Escape" && e.key !== "Esc") return;
    if (e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return; // PC만
    var a = document.activeElement;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return; // 입력 중에는 무시
    if (layers.length || document.documentElement.matches(".menu-lock, .yt-open")) return; // 열린 창이 있으면 그 창 닫기만
    var open = Array.prototype.some.call(document.querySelectorAll('[role="dialog"], [aria-modal="true"], .modal, .term-pop, [aria-expanded="true"], dialog[open]'), function (el) {
      if (el.hidden || el.closest("[hidden]")) return false;
      var cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden") return false;
      return el.getClientRects().length > 0;
    });
    if (open) return;
    if (history.length > 1) history.back();
    else if (!/(^|\/)(index\.html)?$/.test(location.pathname)) location.href = "index.html";
  }, true);

  /* 히어로 배경 영상: 글·사진이 먼저 뜬 뒤에 내려받기 시작 (데이터 절약 모드·느린 통신망에서는 사진만) */
  (function () {
    function go() {
      var v = document.querySelector(".hero-video[data-src]"); if (!v) return;
      var c = navigator.connection || {};
      if (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")) return;
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      v.muted = true; v.src = v.getAttribute("data-src"); v.removeAttribute("data-src");
      var p = v.play && v.play(); if (p && p.catch) p.catch(function () {});
    }
    if (document.readyState === "complete") setTimeout(go, 400);
    else addEventListener("load", function () { setTimeout(go, 400); });
  })();

  /* 옛 화면 자동 새로고침: 배포 버전(version.txt)과 지금 페이지의 버전이 다르면 한 번만 새로고침 */
  (function () {
    try {
      var sc = document.querySelector('script[src*="js/main.js?v="]'); if (!sc || !window.fetch) return;
      var mine = (sc.getAttribute("src").split("v=")[1] || "").trim(); if (!mine) return;
      fetch("version.txt?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
        var latest = (t || "").trim(); if (!latest || latest === mine) return;
        var key = "st_reload_" + latest; if (sessionStorage.getItem(key)) return;   // 같은 버전으로 두 번 새로고침하지 않음
        sessionStorage.setItem(key, "1"); location.reload();
      }).catch(function () {});
    } catch (e) {}
  })();

  /* 테마 제목용 굵은 글꼴 (Google Fonts) — 실패해도 기존 글꼴로 표시 */
  (function () {
    if (document.getElementById("st-title-font")) return;
    var l = document.createElement("link"); l.id = "st-title-font"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@600;700&display=swap";
    document.head.appendChild(l);
  })();

  /* 문을 연 지 N개월 이내인지 (개원월 openPlanned "YYYY-MM" 우선, 없으면 준공·운영 시작 연도의 1월로 계산) */
  function openedWithin(f, months) {
    if (isPlanned(f)) return false;
    var m = /^(\d{4})-(\d{2})/.exec(f.openPlanned || ""), y, mo;
    if (m) { y = +m[1]; mo = +m[2]; }
    else { y = +((f.scale || {}).builtYear || (f.entities || {}).operatingSince || (f.entities || {}).builtYear || 0); mo = 1; }
    if (!y) return false;
    var now = new Date(), diff = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - mo);
    return diff >= 0 && diff < months;
  }
  /* 정렬 순위: 0 추천+신규 → 1 추천 → 2 신규 → 3 나머지 */
  function badgeRank(f) {
    var C = SITE.contact || {}, rec = (C.recommendIds || SITE.recommendIds || []).indexOf(f.id) > -1;
    var nw = (C.newIds || SITE.newIds || []).indexOf(f.id) > -1 || isPlanned(f) || openedWithin(f, 24);
    return rec && nw ? 0 : rec ? 1 : nw ? 2 : 3;
  }
  /* 대표 사진 위 추천·신규 표시 */
  function imgBadges(f) {
    var C = SITE.contact || {}, recL = C.recommendIds || SITE.recommendIds || [], newL = C.newIds || SITE.newIds || [];
    var rec = recL.indexOf(f.id) > -1, isNew = newL.indexOf(f.id) > -1 || isPlanned(f) || openedWithin(f, 24);
    if (rec && !SITE.recommendBadge) rec = false;
    if (!rec && !isNew) return "";
    return '<span class="ib-wrap">' + (rec ? '<span class="ib ib--rec"><i aria-hidden="true">★</i>추천</span>' : "") + (isNew ? '<span class="ib ib--new">NEW</span>' : "") + "</span>";
  }
  function isPlanned(f) { return f.status && f.status !== "운영중"; }
  function statusBadge(f) {
    if (!isPlanned(f)) return "";
    var t = ({ "오픈예정": "오픈 예정", "공사중": "공사 중", "분양중": "분양 중", "계획": "계획 단계" })[f.status] || f.status;
    if (f.openPlanned) t += " · " + String(f.openPlanned).replace(/^(\d{4})-(\d{2})$/, "$1년 $2월").replace(/^(\d{4})$/, "$1년").replace(/년 0/, "년 ");
    return '<span class="plan-badge">' + esc(t) + "</span>";
  }
  function regionGroup(f) {
    var rs = SITE.regions || [];
    for (var i = 0; i < rs.length; i++) if (rs[i].match.indexOf(f.region) > -1) return rs[i].key;
    return f.region;
  }
  function minOf(f, key) { // 월 생활비는 의무식 포함 1인 총액(mon1) 기준
    var vals = (f.prices || []).map(function (p) { return key !== "monthly" ? p[key] : p.mon1 != null ? p.mon1 : p.mon2 != null ? 0 : p.monthly; }).filter(function (v) { return v > 0; });
    return vals.length ? Math.min.apply(null, vals) : 0;
  }
  function maxOf(f, key) { // 월 생활비 최대치는 2인 금액(monthly2)이 있으면 그 값까지
    var vals = (f.prices || []).map(function (p) { return key !== "monthly" ? p[key] : (p.mon1 != null || p.mon2 != null) ? Math.max(p.mon1 || 0, p.mon2 || 0) : p.monthly; }).filter(function (v) { return v > 0; });
    return vals.length ? Math.max.apply(null, vals) : 0;
  }
  /* 월 생활비를 전화로 다시 확인 중인 시설 표시 (data.js costCheckIds) */
  function costCheck(f) { return !!f && (SITE.costCheckIds || []).indexOf(f.id) > -1 && minOf(f, "monthly") > 0; }
  function costNote(f, tag) { tag = tag || "span"; return costCheck(f) ? "<" + tag + ' class="cost-check">조사 기준 금액 · 현재 비용 확인 중</' + tag + ">" : ""; }
  /** 월 생활비는 최소~최대(타입별)로, 보증금은 최소부터 */
  function priceFrom(f, key) {
    var v = minOf(f, key); if (!v) return "문의";
    if (key === "deposit") return money(v) + "~";
    var hi = maxOf(f, key);
    return hi > v ? "월 " + v.toLocaleString("ko-KR") + "~" + hi.toLocaleString("ko-KR") + "만원" : moneyMonthly(v);
  }
  /** 월 생활비 범위가 구간과 겹치면 그 구간에 포함 (경계값은 아래 구간) */
  function monthlyInBand(f, b) {
    var lo = minOf(f, "monthly"), hi = maxOf(f, "monthly"); if (!lo) return false;
    return lo <= b.max && (hi > b.min || b.min === 0);
  }
  function hasProtectInfo(f) {
    var d = f.deposit || {};
    return ["guarantee", "leaseRight", "seniorLiens", "trust"].some(function (k) { return d[k] && d[k].status && d[k].status !== "확인중"; });
  }
  function bandOf(list, key) { for (var i = 0; i < (list || []).length; i++) if (list[i].key === key) return list[i]; return null; }
  function inBand(v, b) { return v != null && v > 0 && v >= b.min && v <= b.max; }
  function households(f) { return f.scale && f.scale.households ? f.scale.households : null; }
  /** 조건 객체 {region, dep, mon, loc, size, type, cat} 에 맞는지 */
  function matches(f, c) {
    if (c.region && c.region.length && c.region.indexOf(regionGroup(f)) < 0) return false;
    if (c.loc && c.loc.length && c.loc.indexOf(f.locationType) < 0) return false;
    if (c.type && c.type.length && c.type.indexOf(f.type) < 0) return false;
    if (c.cat && c.cat.length && !c.cat.some(function (x) { return (f.category || []).indexOf(x) > -1; })) return false;
    if (c.dep && c.dep.length && !c.dep.some(function (k) { var b = bandOf(SITE.depositBands, k); return b && inBand(minOf(f, "deposit"), b); })) return false;
    if (c.mon && c.mon.length && !c.mon.some(function (k) { var b = bandOf(SITE.monthlyBands, k); return b && monthlyInBand(f, b); })) return false;
    if (c.size && c.size.length && !c.size.some(function (k) { var b = bandOf(SITE.sizeBands, k); return b && inBand(households(f), b); })) return false;
    return true;
  }
  /** 찾기 구분 정의 (메인·목록 필터 공통) */
  function filterGroups() {
    return [
      { param: "region", title: "지역별", icon: "📍", options: (SITE.regions || []).map(function (r) { return { value: r.key, label: r.key }; }) },
      { param: "dep", title: "보증금별", icon: "💰", term: "보증금", options: (SITE.depositBands || []).map(function (b) { return { value: b.key, label: b.label }; }) },
      { param: "mon", title: "월 생활비별", icon: "🧾", term: "월 생활비", options: (SITE.monthlyBands || []).map(function (b) { return { value: b.key, label: b.label }; }) },
      { param: "loc", title: "입지 유형별", options: (SITE.locationTypes || []).map(function (t) { return { value: t.key, label: t.key, icon: t.icon, desc: t.desc }; }) },
      { param: "size", title: "규모(세대수)별", icon: "🏢", options: (SITE.sizeBands || []).map(function (b) { return { value: b.key, label: b.label }; }) },
      { param: "type", title: "분양·임대", icon: "📄", term: "임대형", options: (SITE.contractTypes || []).map(function (t) { return { value: t, label: t }; }) }
    ];
  }
  function countFor(param, value) { var c = {}; c[param] = [value]; return FACILITIES.filter(function (f) { return matches(f, c); }).length; }

  /* 준공·개원 짧은 표기: "2025년 준공", "2009년 개원" */
  function builtShort(f) {
    var b = f.built; if (!b || !b.when) return "";
    var y = (/^(\d{4}년(?: 이전)?)/.exec(b.when) || [b.when])[0];
    return y + " " + String(b.kind).replace(/\s*\(.*\)\s*$/, "");
  }

  function statusHtml(s) {
    if (!s || s === "확인중") return '<span class="status status--pending">확인 중</span>';
    return '<span class="status">' + esc(s) + "</span>";
  }

  /* ---------- 용어 풀이 (?) ---------- */
  function term(word, label) {
    var g = (SITE.glossary || {})[word];
    var text = label == null ? word : label;
    if (!g) return esc(text);
    return '<span class="term">' + esc(text) +
      '<button type="button" class="term-btn" aria-label="' + esc(word) + ' 뜻 보기" aria-expanded="false" data-term="' + esc(word) + '">?</button></span>';
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".term-btn");
    var open = document.querySelector(".term-pop:not([hidden])");
    if (open && (!btn || open.previousElementSibling !== btn)) closeTerm(open);
    if (!btn) return;
    e.preventDefault();
    var pop = btn.nextElementSibling;
    if (pop && pop.classList.contains("term-pop")) { closeTerm(pop); return; }
    pop = document.createElement("span");
    pop.className = "term-pop"; pop.setAttribute("role", "tooltip");
    pop.id = "term-" + Math.random().toString(36).slice(2, 8);
    pop.innerHTML = "<b>" + esc(btn.dataset.term) + "</b>" + esc(SITE.glossary[btn.dataset.term]);
    btn.after(pop);
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-describedby", pop.id);
    var r = pop.getBoundingClientRect();
    if (r.left < 8) pop.style.transform = "translateX(calc(-50% + " + (8 - r.left) + "px))";
    else if (r.right > innerWidth - 8) pop.style.transform = "translateX(calc(-50% - " + (r.right - innerWidth + 8) + "px))";
  });
  function closeTerm(pop) {
    var b = pop.previousElementSibling;
    if (b) { b.setAttribute("aria-expanded", "false"); b.removeAttribute("aria-describedby"); }
    pop.remove();
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var p = document.querySelector(".term-pop"); if (p) closeTerm(p);
  });

  /* ---------- 글자 크기 ---------- */
  var FS = [{ key: "", label: "보통", short: "가" }, { key: "lg", label: "크게", short: "가+" }, { key: "xl", label: "아주 크게", short: "가++" }];
  function applyFs(k) {
    if (k) document.documentElement.setAttribute("data-fs", k); else document.documentElement.removeAttribute("data-fs");
    document.querySelectorAll("[data-fs-toggle]").forEach(function (b) {
      var cur = FS.filter(function (f) { return f.key === k; })[0] || FS[0];
      b.innerHTML = '<span class="fs-arr" aria-hidden="true"><i>▲</i><i>▼</i></span><span class="fs-label">글자 </span><b><span class="fs-full">' + cur.label + '</span><span class="fs-short">' + cur.short + "</span></b>";
      b.setAttribute("aria-label", "글자 크기 바꾸기, 지금 " + cur.label);
    });
  }
  function currentFs() { return document.documentElement.getAttribute("data-fs") || ""; }
  applyFs(store.get("fontScale") || "");
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-fs-toggle]");
    if (!b) return;
    var i = FS.map(function (f) { return f.key; }).indexOf(currentFs());
    var next = FS[(i + 1) % FS.length].key;
    applyFs(next); store.set("fontScale", next);
  });

  /* ---------- 유입 정보 저장 (UTM, 첫 방문 페이지, referrer) ---------- */
  (function () {
    var p = new URLSearchParams(location.search);
    if (p.get("utm_source") || !store.get("st_utm", true)) {
      store.set("st_utm", JSON.stringify({
        source: p.get("utm_source") || "", medium: p.get("utm_medium") || "", campaign: p.get("utm_campaign") || "",
        landing: location.href, referrer: document.referrer || ""
      }), true);
    }
  })();
  /* ---------- 전화 연결 ----------
     미리보기(claude.ai 등)처럼 다른 페이지 안(iframe)에서 열리면 전화 링크를 바깥 창에서 열어
     휴대폰 전화 앱이 바로 뜨도록 합니다. 실제 홈페이지에서는 원래대로 바로 연결됩니다. */
  var inFrame = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  function telTargets(root) {
    if (!inFrame || !root || !root.querySelectorAll) return;
    [].forEach.call(root.querySelectorAll('a[href^="tel:"]'), function (a) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); });
  }

  /* ---------- 회원 확인 (100문 100답·Q&A 도우미 이용 전 가입) ---------- */
  var memMem = null;
  function isMember() {
    if (!SITE.join || !SITE.join.required) return true;
    if (memMem) return true;
    return loggedIn();
  }
  function setMember(info) {
    memMem = info || { at: Date.now() };
    var v = JSON.stringify(memMem);
    store.set("st_member", v); store.set("st_member", v, true);
  }
  /** 가입 페이지로 보내기. next = 가입 후 돌아올 주소 */
  function goJoin(next) {
    location.href = "login.html?next=" + encodeURIComponent(next || (location.pathname.split("/").pop() + location.search + location.hash));
  }
  function getUtm() { try { return JSON.parse(store.get("st_utm", true) || "{}"); } catch (e) { return {}; } }

  /* ---------- 헤더 ---------- */
  function renderHeader() {
    var el = document.getElementById("site-header"); if (!el) return;
    var page = location.pathname.split("/").pop() || "index.html";
    var phone = SITE.contact.phone;
    var regionLinks = (SITE.regions || []).map(function (r) {
      return '<li><a href="list.html?region=' + encodeURIComponent(r.key) + '">' + esc(r.key) + "</a></li>";
    }).join("");
    var gnb = SITE.gnb.map(function (g, i) {
      var cur = g.href.split("#")[0] === page && !g.dropdown && g.href.indexOf("#") < 0 ? ' aria-current="page"' : "";
      if (g.dropdown === "regions") {
        return '<li class="gnb-item"><button type="button" class="gnb-link" aria-expanded="false" aria-controls="drop-' + i + '">' + esc(g.label) + ' <span aria-hidden="true">▾</span></button>' +
          '<ul class="gnb-drop" id="drop-' + i + '"><li><a href="list.html">전체</a></li>' + regionLinks + '<li><a href="list.html?x=planned">개원 예정지</a></li><li><a href="local.html">지방 실버타운</a></li></ul></li>';
      }
      return '<li class="gnb-item"><a class="gnb-link' + (g.primary ? " gnb-link--primary" : g.mark ? " gnb-link--mark" : "") + '" href="' + esc(g.href) + '"' + cur + ">" + (g.primary ? '<span class="gb-ico" aria-hidden="true">' + ICO("✍") + '</span>' : "") + esc(g.label) + "</a></li>";
    }).join("");
    /* 로고 글자: 한 글자씩 나눠 물결·빛 모션 (읽기 프로그램은 통째로 읽음) */
    function logoMain(t) {
      return '<b class="logo-main" aria-label="' + esc(t) + '">' + Array.from(t).map(function (c, i) {
        return '<span class="lm-c" aria-hidden="true" style="--i:' + i + '">' + esc(c) + "</span>";
      }).join("") + "</b>";
    }
    var logo = SITE.brand.logo ? '<img src="' + esc(SITE.brand.logo) + '" alt="' + esc(SITE.brand.name) + '">' :
      '<span class="logo-mark" aria-hidden="true">⌂</span><span class="logo-text"><small>' + esc(SITE.brand.logoSmall || "") + "</small><span>" + logoMain(SITE.brand.logoMain || SITE.brand.name) + (SITE.brand.logoTag ? '<em class="logo-tag">' + esc(SITE.brand.logoTag) + "</em>" : "") + "</span></span>";

    el.className = "site-header";
    el.innerHTML =
      '<a class="skip-link" href="#main">본문 바로가기</a>' +
      '<div class="container nh">' +
        '<a class="logo" href="index.html" aria-label="' + esc(SITE.brand.name) + ' 처음 화면">' + logo + "</a>" +
        '<form class="nh-s" action="list.html" method="get" role="search"><span class="nh-i" aria-hidden="true">' + ICO("🔍") + '</span><input type="search" name="q" autocomplete="off" aria-label="실버타운 이름이나 지역 검색" placeholder="실버타운 이름이나 지역 검색"><button type="button" class="nh-x" aria-label="지우기" hidden>✕</button><button type="submit" class="nh-go">검색</button><div class="nh-p" hidden></div></form>' +
        '<div class="header-actions"><a class="nh-fav" href="saved.html" aria-label="찜한 실버타운"><span aria-hidden="true">' + ICO("heart") + '</span><i data-fav-n hidden></i></a>' +
          '<button type="button" class="fs-toggle" data-fs-toggle></button>' +
          '<a class="call-btn" href="' + telHref(phone) + '" aria-label="전화 상담 ' + esc(phone) + '"><span aria-hidden="true">' + ICO("📞") + '</span><span class="call-num">' + esc(phone) + "</span><span class=\"sr-only\">전화 상담</span></a>" +
          '<button type="button" class="menu-btn" aria-label="전체 메뉴 열기" aria-expanded="false" aria-controls="m-menu">☰</button>' +
        "</div>" +
      "</div>" +
      '<div class="m-menu" id="m-menu" role="dialog" aria-modal="true" aria-label="전체 메뉴">' +
        '<div class="m-menu-head"><span class="logo">' + logo + '</span><button type="button" class="close-btn" data-close-menu>닫기 ✕</button></div>' +
        SITE.gnb.map(function (g) {
          var s = '<a class="m-link' + (g.mark ? " m-link--mark" : "") + '" href="' + esc(g.href) + '">' + esc(g.label) + "</a>";
          if (g.dropdown === "regions") s += '<div class="m-sub">' + (SITE.regions || []).map(function (r) { return '<a href="list.html?region=' + encodeURIComponent(r.key) + '">' + esc(r.key) + "</a>"; }).join("") + '<a href="list.html?x=planned">개원 예정지</a><a href="local.html">지방 실버타운</a></div>';
          return s;
        }).join("") +
        '<div class="m-menu-foot"><button type="button" class="btn btn--block btn--app" data-app-install hidden>' + ICO("📲") + ' 실버타운연구소 앱 설치</button><button type="button" class="btn btn--block" data-fs-toggle></button>' +
        '<a class="btn btn--call btn--lg btn--block" href="' + telHref(phone) + '">' + ICO("📞") + ' ' + esc(phone) + " 전화 상담</a>" +
        '<p class="hint">' + esc(SITE.contact.hours) + "</p></div>" +
      "</div>";

    // PC: 검색줄 아래 메뉴 줄 (야놀자처럼 로고·검색만 따라오고 메뉴 줄은 위에 머무름)
    var oldNav = document.querySelector(".nh-nav"); if (oldNav) oldNav.remove();
    var nav = document.createElement("nav"); nav.className = "nh-nav"; nav.setAttribute("aria-label", "주 메뉴");
    nav.innerHTML = '<div class="container"><ul class="gnb-list">' + gnb + "</ul></div>";
    el.insertAdjacentElement("afterend", nav);

    // 드롭다운
    nav.querySelectorAll(".gnb-item > button").forEach(function (b) {
      var item = b.parentElement;
      function set(open) { item.classList.toggle("open", open); b.setAttribute("aria-expanded", open ? "true" : "false"); }
      b.addEventListener("click", function () { set(!item.classList.contains("open")); });
      item.addEventListener("mouseenter", function () { set(true); });
      item.addEventListener("mouseleave", function () { set(false); });
      item.addEventListener("focusout", function (e) { if (!item.contains(e.relatedTarget)) set(false); });
      item.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); b.focus(); } });
    });
    // 모바일 메뉴
    var menu = el.querySelector(".m-menu"), mbtn = el.querySelector(".menu-btn");
    function menuBack() { menuSet(false, true); }
    function menuSet(open, fromBack) {
      var was = menu.classList.contains("open"); if (was === open) return;
      if (open) pushLayer(menuBack); else if (!fromBack) popLayer(menuBack);
      menu.classList.toggle("open", open); mbtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) menu.querySelector("[data-close-menu]").focus(); else mbtn.focus();
    }
    mbtn.addEventListener("click", function () { menuSet(true); });
    menu.querySelector("[data-close-menu]").addEventListener("click", function () { menuSet(false); });
    menu.addEventListener("keydown", function (e) { if (e.key === "Escape") menuSet(false); });
    applyFs(currentFs());
  }

  /* ---------- 고정 상담 바 + 고지문 + 푸터 ---------- */
  function renderFloating() {
    if (document.querySelector(".hq-card") || document.body.hasAttribute("data-no-float")) return;
    var phone = SITE.contact.phone;
    var LEAD_URL = "https://script.google.com/macros/s/AKfycbx8gzEyEjfLuAbD-nRq1D0ml3DLJqyA5wLPVcUoQ3UWLz5PB7y69LBiI7RHoSarYFy6/exec"; // 상담 신청 폼(form.js)과 같은 주소
    var wrap = document.createElement("div");
    wrap.className = "st-app st-float-wrap";
    /* 2027-01 VL르웨스트 홈페이지처럼: 오른쪽 끝에 붙은 흰 카드(위: Q&A·100문답·내집찾기 / 아래: 전화번호만 남기는 빠른 상담), 화살표로 오른쪽으로 접힘 */
    var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>';
    wrap.innerHTML =
      '<form class="hq-card" id="hqForm" novalidate aria-label="빠른 상담과 바로가기">' +
        '<button type="button" class="hq-x" aria-label="빠른 상담 접기" title="접기">' + arrow + '</button>' +
        '<div class="hq-two"><a href="' + telHref(phone) + '">' + ICO("📞") + "<span>전화 상담<small>" + esc(phone) + '</small></span></a><a href="apply.html">' + ICO("✍") + "<span>상담 신청서<small>적어서 보내기</small></span></a></div>" +
        '<nav class="hq-menu" aria-label="바로가기">' +
          '<button type="button" class="hq-mi" data-open-chat><span class="hq-e" aria-hidden="true">' + ICO("💬") + '</span><b>Q&amp;A</b></button>' +
          '<a class="hq-mi" href="alarm.html"><span class="hq-e" aria-hidden="true">' + ICO("📅") + '</span><b>소식 받기</b></a>' +
          '<button type="button" class="hq-mi" data-find-open aria-haspopup="dialog"><span class="hq-e" aria-hidden="true">' + ICO("🔍") + '</span><b>내집찾기</b></button>' +
        '</nav>' +
        '<label class="hq-l" for="hqPhone"><b>빠른 상담</b>전화번호만 남겨 주세요</label>' +
        '<div class="hq-r"><input id="hqPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="13" placeholder="휴대폰 번호 입력" aria-describedby="hqMsg"></div>' +
        '<label class="hq-a"><input id="hqAgree" name="agree" type="checkbox" aria-describedby="hqMsg"><span>상담 전화를 위한 전화번호 수집에 동의합니다</span></label>' +
        '<details class="hq-p"><summary><u>자세히 보기</u></summary><p>수집 항목: 전화번호 · 목적: 상담 전화 · 보유기간: ' + esc(SITE.privacyRetention || "상담 신청 후 1년") + '. 동의하지 않으셔도 ' + esc(phone) + '로 상담받으실 수 있습니다.</p></details>' +
        '<p class="hq-m" id="hqMsg" role="status" hidden></p>' +
        '<button type="submit" class="hq-go" id="hqGo">전화 받기</button>' +
        '<input class="hq-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '</form>' +
      '<button type="button" class="hq-tab" aria-controls="hqForm" aria-expanded="false" aria-label="빠른 상담 열기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg><i>빠른</i><i>상담</i></button>';
    // 휴대폰·태블릿: 화면 맨 아래 고정 메뉴 5개 (2027-01-02, 상담을 누르면 상담 상자가 아래에서 올라옴)
    var here = location.pathname.split("/").pop() || "index.html";
    var TABS = [["index.html", "home", "홈", /^index/], ["list.html", "search", "찾아보기", /^(list|area-|local)/], ["news.html", "spark", "새소식", /^(news|alarm)/], ["saved.html", "heart", "찜한 곳", /^saved/]];
    var dim = document.createElement("div"); dim.className = "hq-dim"; wrap.appendChild(dim);
    var cta = document.createElement("nav");
    cta.className = "ntab"; cta.setAttribute("aria-label", "아래 메뉴");
    cta.innerHTML = TABS.map(function (t) { return '<a href="' + t[0] + '"' + (t[3].test(here) ? ' aria-current="page"' : "") + '><span aria-hidden="true">' + ICO(t[1]) + "</span><b>" + t[2] + "</b>" + (t[1] === "heart" ? "<i data-fav-n hidden></i>" : "") + "</a>"; }).join("") +
      '<button type="button" class="ntab-c" aria-controls="hqForm" aria-expanded="false"><span aria-hidden="true">' + ICO("📞") + "</span><b>상담</b></button>";
    wrap.appendChild(cta);
    document.body.appendChild(wrap);
    document.documentElement.classList.add("has-bcta");

    var f = wrap.querySelector(".hq-card"), tab = wrap.querySelector(".hq-tab"), x = f.querySelector(".hq-x"),
      ph = f.querySelector("#hqPhone"), ag = f.querySelector("#hqAgree"), go = f.querySelector("#hqGo"), m = f.querySelector("#hqMsg"), busy = false;
    var pick = false, tabC = cta.querySelector(".ntab-c");   // 처음에는 접혀 있고, 누르면 열림 (화면을 가리지 않게)
    function small() { return innerWidth <= 1024; }
    function back() { setPick(false, true); }
    function say(t, bad) { m.innerHTML = t; m.classList.toggle("bad", !!bad); m.hidden = !t; }
    function draw() {
      var foc = f.contains(document.activeElement) && document.activeElement !== x;
      var open = foc || pick; dim.classList.toggle("on", open && small()); tabC.setAttribute("aria-expanded", open ? "true" : "false");
      f.classList.toggle("hq-off", !open); tab.classList.toggle("on", !open);
      tab.setAttribute("aria-expanded", open ? "true" : "false");
      f.setAttribute("aria-hidden", open ? "false" : "true");
      if ("inert" in f) f.inert = !open;
    }
    function setPick(v, fromBack) { if (v === pick) return draw(); pick = v; if (small()) { if (v) pushLayer(back); else if (!fromBack) popLayer(back); } if (!v && f.contains(document.activeElement)) document.activeElement.blur(); draw(); }
    x.addEventListener("click", function () { setPick(false); try { (small() ? tabC : tab).focus({ preventScroll: true }); } catch (e) {} });
    tabC.addEventListener("click", function () { setPick(!pick); });
    dim.addEventListener("click", function () { setPick(false); });
    f.addEventListener("keydown", function (e) { if (e.key === "Escape") x.click(); });
    f.querySelector(".hq-menu").addEventListener("click", function (e) { if (e.target.closest("button")) setPick(false); });
    tab.addEventListener("click", function () { setPick(true); try { x.focus({ preventScroll: true }); } catch (e) {} });
    addEventListener("resize", draw);
    ph.addEventListener("input", function () {
      var d = ph.value.replace(/\D/g, "").slice(0, 11);
      ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.length < 11 ? d.slice(0, 3) + "-" + d.slice(3, 6) + "-" + d.slice(6) : d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7);
      say("");
    });
    ag.addEventListener("change", function () { say(""); });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); if (busy) return;
      if (!/^01[016789]-\d{3,4}-\d{4}$/.test(ph.value)) { say("휴대폰 번호를 다시 확인해 주세요", true); ph.focus(); return; }
      if (!ag.checked) { say("동의 칸을 눌러 체크해 주세요", true); ag.focus(); return; }
      if (f.elements.website.value) return; // 스팸 방지
      var utm = getUtm() || {};
      var fac = (document.querySelector("h1") || {}).textContent || "";
      var payload = { website: "", fields: {
        "이름": "빠른상담(전화 요청)", "연락처": ph.value,
        "관심 실버타운": /^st-|^detail\.html/.test(location.pathname.split("/").pop() || "") ? fac.trim().slice(0, 60) : "",
        "입주 인원": "", "입주 예정자 나이대": "", "현재 거주지": "", "입주 계획": "", "보증금 예산": "", "방문 희망일": "", "방문 희망시간": "", "연락 희망시간": "",
        "신청 페이지": location.href,
        "유입 경로": [utm.source, utm.medium, utm.campaign].filter(Boolean).join(" / ") || utm.referrer || document.referrer || "",
        "기기": /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "모바일" : "PC" } };
      busy = true; go.disabled = true; go.textContent = "접수 중"; say("");
      fetch(LEAD_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.ok) throw 0;
          f.querySelector(".hq-r").hidden = true; f.querySelector(".hq-a").hidden = true; f.querySelector(".hq-p").hidden = true; go.hidden = true;
          say("접수했습니다. " + esc(ph.value) + " 번호로 전화드리겠습니다.");
        }).catch(function () {
          say('접수가 되지 않았습니다. <a href="' + telHref(phone) + '">' + esc(phone) + "</a>로 전화 주세요.", true);
        }).then(function () { busy = false; go.disabled = false; go.textContent = "전화 받기"; });
    });
    f.addEventListener("focusout", function () { setTimeout(draw, 0); });
    draw();
  }
  function renderNotice() {
    var el = document.getElementById("site-notice"); if (!el) return;
    el.className = "notice";
    el.innerHTML = '<h2 class="sr-only">유의사항</h2><ul>' + (SITE.notice || []).map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
  }
  var KAKAO_MARK = '<svg class="ft2-kk" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#FEE500"/><path d="M20 10.5c-6.4 0-11.5 4-11.5 9 0 3.2 2.1 6 5.3 7.6l-1.1 4.1c-.1.4.3.7.6.5l4.9-3.2c.6.1 1.2.1 1.8.1 6.4 0 11.5-4 11.5-9s-5.1-9.1-11.5-9.1z" fill="#3C1E1E"/></svg>';
  function renderFooter() {
    var el = document.getElementById("site-footer"); if (!el) return;
    var F = SITE.footer, C = SITE.contact;
    var links = F.links || [].concat.apply([], (F.columns || []).map(function (c) { return c.links; }));
    var rows = C.hoursRows || [["상담 시간", C.hours]];
    el.className = "site-footer";
    el.innerHTML = '<div class="container">' +
      '<div class="ft2-call">' +
        '<div class="ft2-box"><p class="ft2-lb">' + ICO("phone") + '전화 상담</p>' +
          '<a class="ft2-num" href="' + telHref(C.phone) + '">' + esc(C.phone) + "</a>" +
          '<dl class="ft2-hr">' + rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl></div>" +
        '<div class="ft2-col">' + (C.kakaoChat ? '<a class="ft2-box ft2-kakao" href="' + esc(C.kakaoChat) + '" target="_blank" rel="noopener">' + KAKAO_MARK +
          '<span class="ft2-kt"><small>24시간 상담</small><b>카카오톡 채널 상담</b><span>언제든 남겨 주시면 차례로 답해 드립니다</span></span><i aria-hidden="true">›</i></a>' : "") +
        (C.openChat ? '<a class="ft2-box ft2-kakao" href="' + esc(C.openChat) + '" target="_blank" rel="noopener">' + KAKAO_MARK +
          '<span class="ft2-kt"><small>실버타운 정보방</small><b>오픈채팅방 참여</b><span>새소식을 받아 보고 편하게 물어보세요</span></span><i aria-hidden="true">›</i></a>' : "") + "</div>" +
      "</div>" +
      '<button type="button" class="btn btn--app" data-app-install hidden>' + ICO("📲") + ' 앱 설치하기</button>' +
      '<nav class="ft2-links" aria-label="하단 메뉴">' + links.map(function (l) {
        return '<a href="' + esc(l.href) + '"' + (/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : "") + (l.strong ? ' class="is-strong"' : "") + ">" + esc(l.label) + "</a>";
      }).join("") + "</nav>" +
      (F.rule ? '<p class="ft2-rule"><b>' + esc(F.rule.title) + "</b><span>" + esc(F.rule.text) + "</span></p>" : "") +
      '<div class="footer-company">' + F.company.filter(function (c) { return c.indexOf("{{") < 0; }).map(function (c) { return "<p>" + esc(c) + "</p>"; }).join("") +
        '<p class="footer-copy">' + esc(F.copyright.indexOf("{{") < 0 ? F.copyright : "© " + SITE.brand.name) + "</p></div>" +
    "</div>";
  }


  /* ---------- 유튜브 쇼츠 바로 보기 (누르면 화면 위에서 바로 재생) ---------- */
  var YT_LOGO = '<svg class="yt-logo" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="5.5" fill="#FF0000"/><path d="M11.2 5.6v8.8L18.8 10z" fill="#fff"/></svg>';
  function ytId(u) { var m = /(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{11})/.exec(u || ""); return m ? m[1] : ""; }
  function openYt(id, href) {
    var w = document.createElement("div");
    var wide = !!href && !/shorts\//.test(href); // 일반(가로) 영상은 16:9 화면
    w.className = "st-app yt-modal" + (wide ? " yt-modal--wide" : ""); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", "유튜브 쇼츠 재생");
    w.innerHTML = '<div class="yt-box"><button type="button" class="yt-close" aria-label="닫기">✕</button>' +
      '<div class="yt-frame"><iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="유튜브 쇼츠" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
      '<a class="yt-out" href="' + esc(href || "https://www.youtube.com/shorts/" + id) + '" target="_blank" rel="noopener">' + YT_LOGO + ' 유튜브 앱에서 보기 ↗</a></div>';
    var last = document.activeElement;
    var closed = false;
    function close(fromBack) { if (closed) return; closed = true; if (fromBack !== true) popLayer(close); w.remove(); document.documentElement.classList.remove("yt-open"); removeEventListener("keydown", esc_); if (last) last.focus(); }
    function esc_(e) { if (e.key === "Escape") close(); }
    w.addEventListener("click", function (e) { if (e.target === w || e.target.closest(".yt-close")) close(); });
    addEventListener("keydown", esc_);
    document.body.appendChild(w); document.documentElement.classList.add("yt-open"); pushLayer(close);
    w.querySelector(".yt-close").focus();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-yt]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); openYt(a.getAttribute("data-yt"), a.getAttribute("href"));
  });

  /* ---------- 캐러셀 (수동 넘김 + "3 / 10" 표시) ---------- */
  function initCarousels(root) {
    (root || document).querySelectorAll("[data-carousel]").forEach(function (c) {
      if (c.dataset.ready) return; c.dataset.ready = "1";
      var track = c.querySelector(".carousel-track");
      var prev = c.querySelector("[data-prev]"), next = c.querySelector("[data-next]"), count = c.querySelector(".carousel-count");
      function vis() { return [].filter.call(track.children, function (x) { return x.offsetWidth > 0; }); }
      function step() { var it = vis()[0]; if (!it) return 0; var gap = parseFloat(getComputedStyle(track).columnGap) || 0; return it.getBoundingClientRect().width + gap; }
      function update() {
        var s = step(); if (!s) return;
        var idx = Math.round(track.scrollLeft / s);
        var max = track.scrollWidth - track.clientWidth - 2;
        var items = vis();
        // 한 화면에 여러 장이 보이면 넘길 수 있는 위치 수 = 전체 - 한 화면 장수 + 1
        var pages = Math.max(1, Math.min(items.length, Math.round(Math.max(0, max + 2) / s) + 1));
        if (track.scrollLeft >= max - s / 2) idx = pages - 1;
        if (count) count.textContent = Math.min(idx + 1, pages) + " / " + pages;
        // 끝에서는 처음으로, 처음에서는 끝으로 돌아가므로 넘길 수 있으면 항상 활성
        var none = max <= 2;
        if (prev) prev.disabled = none;
        if (next) next.disabled = none;
        c.classList.toggle("is-static", none);
        if (sp) sp.classList.toggle("is-off", none);
        if (sn) sn.classList.toggle("is-off", none);
        var fi = track.querySelector(".rcard-img, img");
        if (fi && (sp || sn)) { var cr = c.getBoundingClientRect(), ir = fi.getBoundingClientRect(); if (ir.height) c.style.setProperty("--side-y", Math.round(ir.top - cr.top + ir.height / 2) + "px"); }
      }
      var sp = c.querySelector("[data-side-prev]"), sn = c.querySelector("[data-side-next]");
      if (sp) sp.addEventListener("click", function () { if (prev) prev.click(); else track.scrollBy({ left: -step(), behavior: "smooth" }); });
      if (sn) sn.addEventListener("click", function () { if (next) next.click(); else track.scrollBy({ left: step(), behavior: "smooth" }); });
      function maxL() { return track.scrollWidth - track.clientWidth - 2; }
      if (prev) prev.addEventListener("click", function () { if (track.scrollLeft <= Math.min(2 + step() / 2, maxL())) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" }); else track.scrollBy({ left: -step(), behavior: "smooth" }); });
      if (next) next.addEventListener("click", function () { if (track.scrollLeft >= maxL() - step() / 2) track.scrollTo({ left: 0, behavior: "smooth" }); else track.scrollBy({ left: step(), behavior: "smooth" }); });
      track.addEventListener("scroll", function () { clearTimeout(track._t); track._t = setTimeout(update, 60); }, { passive: true });
      addEventListener("resize", update);
      update(); addEventListener("load", update); setTimeout(update, 1200);
      autoPlay(c, track, step);
    });
  }

  /* 테마 제목: 글자에 색(그라데이션)을 입히고, 이모지는 원래 색 유지 */
  function colorTitles(root) {
    (root || document).querySelectorAll(".section-title:not([data-ct])").forEach(function (h) {
      h.setAttribute("data-ct", "1");
      [].slice.call(h.childNodes).forEach(function (n) {
        if (n.nodeType !== 3 || !n.textContent.trim()) return;
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\p{Extended_Pictographic}\uFE0F?)/u).forEach(function (part) {
          if (!part) return;
          var sp = document.createElement("span");
          sp.className = /\p{Extended_Pictographic}/u.test(part) ? "t-emo" : "t-grad";
          sp.textContent = part; frag.appendChild(sp);
        });
        h.replaceChild(frag, n);
      });
    });
  }

  /* 자동 넘김: 화면에 보일 때만, 손을 대면 잠시 멈춤, 끝에 닿으면 처음으로 */
  function autoPlay(c, track, step) {
    var ms = +c.dataset.auto; if (!ms) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var timer = null, visible = false, hold = 0, started = false;
    function tick() {
      if (!visible || document.hidden || Date.now() < hold) return;
      var max = track.scrollWidth - track.clientWidth - 2;
      if (max <= 0) return;
      if (track.scrollLeft >= max) track.scrollTo({ left: 0, behavior: "smooth" });
      else track.scrollBy({ left: step(), behavior: "smooth" });
      c.classList.remove("is-tick"); void c.offsetWidth; c.classList.add("is-tick");
    }
    function run() { if (timer) return; c.classList.add("is-playing", "is-tick"); timer = setInterval(tick, ms); }
    function stop() { clearInterval(timer); timer = null; c.classList.remove("is-playing"); }
    function pause() { hold = Date.now() + ms * 2; stop(); clearTimeout(c._r); c._r = setTimeout(function () { if (visible) run(); }, ms * 2); }
    ["pointerdown", "touchstart", "wheel", "focusin"].forEach(function (ev) { c.addEventListener(ev, pause, { passive: true }); });
    c.addEventListener("mouseenter", function () { stop(); hold = Infinity; });
    c.addEventListener("mouseleave", function () { hold = 0; if (visible) run(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible && !started) { started = true; setTimeout(function () { if (visible && hold !== Infinity) run(); }, +c.dataset.delay || 0); }
        else if (visible && started && hold !== Infinity) run();
        else if (!visible) stop();
      }, { threshold: 0.35 }).observe(c);
    } else { visible = true; setTimeout(run, +c.dataset.delay || 0); }
  }
  /* 카드 4장씩 한 장면으로 묶기 (기존 4칸 배치 그대로) */
  function pages(list, per) {
    var out = "";
    // 같은 시설이 두 번 보이지 않게: 마지막 묶음은 남은 카드만 (반복해서 채우지 않음)
    for (var k = 0; k < list.length; k += per) out += '<div class="card-grid slide-page">' + list.slice(k, k + per).map(function (f) { return facilityCard(f); }).join("") + "</div>";
    return out;
  }
  function carousel(id, itemsHtml, label, opt) {
    opt = opt || {};
    if (SITE.carouselAuto === false) opt = { pages: opt.pages };   // 자동 넘김 끄기
    return '<div class="carousel' + (opt.auto ? " carousel--auto" : "") + (opt.pages ? " carousel--pages" : "") + '" data-carousel id="' + id + '" role="region" aria-label="' + esc(label) + '"' +
      (opt.auto ? ' data-auto="' + opt.auto + '" data-delay="' + (opt.delay || 0) + '" style="--auto:' + opt.auto + 'ms"' : "") + ">" +
      (opt.auto ? '<div class="carousel-prog" aria-hidden="true"><i></i></div>' : "") +
      '<div class="carousel-track" tabindex="0">' + itemsHtml + "</div>" +
      '<button type="button" class="car-side car-side--prev" data-side-prev aria-label="이전 보기"><span aria-hidden="true">‹</span></button>' +
        '<button type="button" class="car-side car-side--next" data-side-next aria-label="다음 보기"><span aria-hidden="true">›</span></button>' +
      '<div class="carousel-ctrl"><button type="button" class="arrow-btn" data-prev aria-label="이전 보기">← 이전</button>' +
      '<span class="carousel-count" aria-live="polite"></span>' +
      '<button type="button" class="arrow-btn" data-next aria-label="다음 보기">다음 →</button></div></div>';
  }

  /* ---------- 탭 (키보드 ← → 지원) ---------- */
  function initTabs(root) {
    var tabs = [].slice.call(root.querySelectorAll('[role="tab"]'));
    function select(t) {
      tabs.forEach(function (x) {
        var on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        var list = t.closest('[role="tablist"]');
        if (list && list.hasAttribute("data-collapsible") && t.getAttribute("aria-selected") === "true") {   // 열린 칸을 다시 누르면 닫기
          t.setAttribute("aria-selected", "false"); document.getElementById(t.getAttribute("aria-controls")).hidden = true; return;
        }
        select(t);
      });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return; e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus();
      });
    });
  }

  /* ---------- 등장 효과 (opacity만) ---------- */
  function initReveal(root) {
    var els = (root || document).querySelectorAll("[data-reveal]:not(.on)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("on"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- 시설 카드 (목록·메인 공통) ---------- */
  /** 금액 짧게: 75800 → "7억 5,800만", 400 → "400만" */
  function moneyShort(v) {
    if (!v) return "문의";
    var e = Math.floor(v / 10000), r = v % 10000;
    return (e ? e + "억" : "") + (r ? (e ? " " : "") + r.toLocaleString("ko-KR") + "만" : "");
  }
  /* 카드용 핵심 배지: 체험숙박 · 너싱홈 · 의무식 */
  function quickBadges(f, max) {
    var out = [], m = f.meal || {}, c = f.care || {};
    if (f.trial && f.trial.available) out.push(['<span class="qb qb--trial">' + ICO("🛏") + ' 체험숙박</span>']);
    // 요양: 항상 표시 (단지 내 너싱홈 / 요양 연계 / 없음 / 확인 중)
    if (c.nursingHome) out.push(['<span class="qb qb--care">' + ICO("🏥") + ' 너싱홈</span>']);
    else if (c.inHouseCare || (c.nearby || []).length) out.push(['<span class="qb qb--care2">' + ICO("🤝") + ' 요양 연계</span>']);
    else if (c.nursingHome === false) out.push(['<span class="qb qb--na">' + ICO("🏥") + ' 요양시설 없음</span>']);
    else out.push(['<span class="qb qb--na">' + ICO("🏥") + ' 요양 상담 확인</span>']);
    // 의무식: 항상 표시
    if (m.mandatory || m.mandatoryWon) out.push(['<span class="qb qb--meal">' + ICO("🍚") + ' ' + mealLabel(f) + (mealPer(f) ? '<em class="qb-per">' + mealPer(f) + "</em>" : "") + "</span>"]);
    else if (m.mandatory === 0) out.push(['<span class="qb qb--meal">' + ICO("🍚") + ' 자율식</span>']);
    else if (mealPer(f)) out.push(['<span class="qb qb--meal">' + ICO("🍚") + ' ' + (m.perMeal ? mealPer(f) : "식사 생활비 포함") + "</span>"]);
    else out.push(['<span class="qb qb--na">' + ICO("🍚") + ' 의무식 상담 확인</span>']);
    if (max && max < 3 && f.trial && f.trial.available) out.push(out.shift()); // 좁은 카드: 요양·의무식을 먼저, 체험숙박은 뒤로
    return out.length ? '<span class="qbs">' + out.slice(0, max || 3).join("") + "</span>" : "";
  }
  /* 카드 소개는 첫 문장만 (괄호 속 설명·금액 반복 없이) — 2026-12-30 간소화 */
  function shortSum(f) {
    var s = String(f.summary || "").replace(/\s*\([^()]*\)/g, "").replace(/\s*\([^()]*\)/g, "");
    var m = s.match(/^.*?\.(?=\s|$)/);
    return (m ? m[0] : s).trim();
  }
  /* 건물 정보 (2027-01-02): 규모·준공·건설사·시행사·운영사. facilities.js 의 scale·built·entities 를 짧게 다듬고, bldg 칸이 있으면 그 값을 먼저 쓴다 */
  function bldg(f) {
    var b = f.bldg || {}, e = f.entities || {}, s = f.scale || {}, w = f.built || {};
    function cut(v) {
      v = String(v || "").replace(/\s*\([^()]*\)/g, function (m) { return /^\s*\((주|재|사|유|학)\)$/.test(m) ? m : ""; }).split(/ — | → | · | \/ /)[0].replace(/\s*(본사 직영|직접 보유·운영|직접 운영)$/, "").trim();
      return /표기 없음|확인|미정|아님|다시 선정|공식 자료|리모델링/.test(v) ? "" : v;
    }
    var kind = String(w.kind || "").replace(/\s*\([^()]*\)/g, ""), when = /\d{4}/.test(w.when || "") && !/확인/.test(w.kind || "") ? w.when + " " + (kind || "준공") : "";
    if (!when) { var y = s.builtYear || e.builtYear || e.operatingSince; when = y ? y + "년 " + (e.operatingSince ? "개원" : "준공") : ""; }
    var fl = String(b.floors || s.floors || "").replace(/\s*\([^()]*\)/g, ""), dm = fl.match(/(\d+)\s*개\s?동/), dn = b.dongs || (dm && dm[1]);
    fl = fl.replace(/(타워\s*)?\d+\s*개\s?동/, "").replace(/^[\s,]+|[\s,]+$/g, "").replace(/(지하|지상)(\d)/g, "$1 $2").replace(/\s*~\s*/g, "~");
    return {
      size: [households(f) ? households(f).toLocaleString("ko-KR") + "세대" : "", dn ? dn + "개 동" : ""].filter(Boolean).join(" · "),
      floors: fl,
      when: (b.when || when).replace(/(건물 )?(준공|사용승인)/, "완공"), builder: b.builder || cut(e.builder), developer: b.developer || cut(e.developer), operator: b.operator || cut(e.operator),
      designer: b.designer || "", land: b.land || "", gross: b.gross || "", parking: b.parking || "",
      soon: f.status !== "운영중", tbd: /미정|다시 선정/.test(e.builder || "")
    };
  }
  function bldgWhenLabel(b) { // 완공 날짜인지 문 연 날짜인지에 따라 줄 이름이 달라짐
    var open = /개원|입주|개소/.test(b.when) && !/완공/.test(b.when);
    return b.soon ? (open ? "입주 예정" : "완공 예정") : (open ? "문 연 때" : "완공 시기");
  }
  function bldgLines(f) { // 목록 카드: 규모·완공·건설사·시행사 중 아는 것만
    var b = bldg(f), top = (b.floors.split(" · 신관")[0].match(/(?:지상|최고)[^,·]*?(\d+)층/) || [])[1];
    var size = [b.size.split(" · ")[0], top ? "지상 " + top + "층" : ""].filter(Boolean).join(", ");
    var w = bldgWhenLabel(b), when = b.soon && !/멈춰/.test(b.when) ? "" : b.when.replace(/ (완공·개원|완공·입주|본관 완공|완공|개원|개소|입주 시작|입주)$/, "");
    var r = [["규모", size], [w === "문 연 때" ? "개원" : "완공", when], ["건설사", b.builder], ["시행사", b.developer]].filter(function (x) { return x[1]; });
    return r.length ? '<span class="nrow-f">' + r.map(function (x) { return "<span><i>" + x[0] + "</i>" + esc(x[1]) + "</span>"; }).join("") + "</span>" : "";
  }
  function facilityCard(f, opts) {
    opts = opts || {};
    var im = (f.images && f.images[0]) || {};
    var dep = minOf(f, "deposit"), mon = minOf(f, "monthly"), nm = f.name.replace(/\s*\(.*\)$/, "");
    /* 2027-01-02: 왼쪽 사진 + 오른쪽 정보 한 줄 (휴대폰·PC 같은 모양) */
    return '<article class="nrow" data-id="' + esc(f.id) + '">' +
      '<a class="nrow-a" href="' + detailUrl(f) + '"><span class="nrow-i">' + img(im.src, 480, 640, im.alt || f.name + " 사진") + imgBadges(f) + "</span>" +
        '<span class="nrow-b"><span class="nrow-k">' + [f.locationType, f.type && f.type !== "확인중" ? f.type : ""].filter(Boolean).map(esc).join(" · ") + "</span>" +
          '<b class="nrow-n">' + esc(nm) + "</b>" +
          '<span class="nrow-p">' + ICO("📍") + esc(shortPlace(f)) + "</span>" + statusBadge(f) + bldgLines(f) +
          quickBadges(f, 2) +
          '<span class="nrow-w"><i>보증금</i><b>' + (dep ? nw(moneyShort(dep) + "원~") : "상담 확인") + '</b></span>' +
          '<span class="nrow-w"><i>월 생활비</i><b>' + (mon ? nw(mon.toLocaleString("ko-KR") + "만원~") : "상담 확인") + "</b></span>" + costNote(f) +
        "</span></a>" + (window.NOL ? window.NOL.favBtn(f) : "") +
      (opts.compare ? '<label class="nrow-c"><input type="checkbox" data-compare value="' + esc(f.id) + '"><span>비교 담기</span></label>' : "") +
    "</article>";
  }

  /* ---------- 메인 화면 ---------- */
  function renderHome() {
    var main = document.getElementById("home"); if (!main) return;
    var H = SITE.hero, phone = SITE.contact.phone;
    var regionOpts = (SITE.regions || []).map(function (r) { return '<option value="' + esc(r.key) + '">' + esc(r.key) + "</option>"; }).join("");
    var monOpts = (SITE.monthlyBands || []).map(function (b) { return '<option value="' + b.key + '">' + esc(b.label) + "</option>"; }).join("");

    var html = window.NOL ? window.NOL.homeHtml() : "";   // 첫 화면 본문은 js/nol.js 에서 그림 (2027-01-02)
    // 찾기 창 내용 (화면에는 숨김 — 오른쪽 아래 '실버타운 찾기' 버튼을 누르면 창으로 열림)
    html += '<div class="find-holder" hidden><div class="find-panel" id="find-panel" hidden>';
    // 조건별 찾기 — 간단 찾기 바로 위 (2026-12-03 요청) (지역 / 보증금 / 월 생활비 / 입지 유형 / 규모 / 분양·임대)
    var groups = filterGroups();
    html += '<section class="section qf-sec" aria-labelledby="qf-title"><div class="container">' +
      '<h2 class="section-title" id="qf-title">조건별로 찾아보세요</h2>' +
      '<p class="section-desc">기준을 고른 뒤 원하는 항목을 누르면 해당 실버타운만 모아 보여 드립니다.</p>' +
      '<div class="qf-tabs" role="tablist" aria-label="찾기 기준" data-collapsible>' + groups.map(function (g, i) {
        return '<button type="button" role="tab" class="qf-tab" id="qf-tab-' + i + '" aria-controls="qf-panel-' + i + '" aria-selected="false" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(g.title) + "</button>";
      }).join("") + "</div>" +
      groups.map(function (g, i) {
        return '<div class="qf-panel" role="tabpanel" id="qf-panel-' + i + '" aria-labelledby="qf-tab-' + i + '" hidden>' +   // 처음엔 모두 닫힘
          (g.term ? '<p class="qf-help">' + term(g.term, g.term + (/[가-힣]$/.test(g.term) && (g.term.charCodeAt(g.term.length - 1) - 0xAC00) % 28 ? "이란?" : "란?")) + "</p>" : "") +
          '<div class="qf-grid">' + g.options.map(function (o) {
            var n = countFor(g.param, o.value);
            var ico = o.icon || g.icon || "🔍", href = "list.html?" + g.param + "=" + encodeURIComponent(o.value);
            return '<a class="qf-btn pc-only" href="' + href + '">' +
              (o.icon ? '<span class="ico" aria-hidden="true">' + ICO(o.icon) + "</span>" : "") +
              "<b>" + esc(o.label) + ' <span class="qf-n">(' + n + ")</span></b>" + (o.desc ? "<span>" + esc(o.desc) + "</span>" : "") + "</a>" +
              '<a class="qf-tile mo-only" href="' + href + '">' +
              '<span class="ico" aria-hidden="true">' + ICO(ico) + "</span>" +
              "<b>" + esc(o.label) + "</b>" +
              "<span>" + (o.desc ? esc(o.desc) : "등록 " + n + "곳") + "</span>" +
              '<span class="go">' + (o.desc ? n + "곳 보기 →" : "보기 →") + "</span></a>";
          }).join("") + "</div></div>";
      }).join("") +
    "</div></section>";

    html += '<section class="finder-band" aria-labelledby="finder-title"><div class="container">' +
      '<form class="finder" action="list.html" method="get">' +
        '<h2 id="finder-title"><span class="ft-ico" aria-hidden="true">' + ICO("🔍") + '</span><span class="ft-txt">실버타운 <br>간단 찾기</span></h2>' +
        '<div class="finder-fields">' +
          '<div class="field"><label for="f-region">지역</label><select class="select" id="f-region" name="region"><option value="">전체 지역</option>' + regionOpts + "</select></div>" +
          '<div class="field"><label for="f-loc">도심·근교·전원</label><select class="select" id="f-loc" name="loc"><option value="">상관없음</option>' +
            (SITE.locationTypes || []).map(function (t) { return '<option value="' + esc(t.key) + '">' + esc(t.key) + "</option>"; }).join("") + "</select></div>" +
          '<div class="field"><label for="f-dep">보증금</label><select class="select" id="f-dep" name="dep"><option value="">상관없음</option>' +
            (SITE.depositBands || []).map(function (b) { return '<option value="' + esc(b.key) + '">' + esc(b.label) + "</option>"; }).join("") + "</select></div>" +
          '<div class="field"><label for="f-mon">월 생활비</label><select class="select" id="f-mon" name="mon"><option value="">상관없음</option>' + monOpts + "</select></div>" +
        "</div>" +
        '<button class="btn btn--fill btn--lg" type="submit">찾기</button>' +
      "</form></div></section>";
    html += "</div></div>"; // find-panel / find-holder 닫기

    // 후기·칼럼
    var S = SITE.stories;
    html += '<section class="section section--surface" id="stories" aria-labelledby="story-title"><div class="container">' +
      '<div class="section-head"><h2 class="section-title" id="story-title">' + esc(S.title) + "</h2></div>" +
      carousel("story", S.items.map(function (s) {
        var go = s.href && s.href !== "#";
        return (go ? '<a class="rcard" href="' + esc(s.href) + '">' : '<div class="rcard">') + '<div class="rcard-img">' + img(s.img, 680, 680, s.label) + "</div>" +
          '<p class="rcard-label">' + esc(s.label) + '</p><h3 class="rcard-title" style="margin-top:.25rem">' + esc(s.title) + "</h3>" + (go ? "</a>" : "</div>");
      }).join(""), S.title) +
    "</div></section>";

    // 특별 세무 상담 (이사·생활 지원은 지원하지 않아 뺌, 2027-01-02)
    html += '<section class="section tax-sec" id="services" aria-label="실버타운연구소 특별 상담"><div class="container">' + SITE.services.map(function (s) {
        return '<div class="tax">' + (s.img ? '<img class="tax-img" src="' + esc(s.img) + '" alt="" width="640" height="640" loading="lazy">' : "") +
          '<div class="tax-t"><p class="tax-lb">' + esc(s.label || "") + "</p><h2>" + esc(s.title) + "</h2><p>" + esc(s.desc) + "</p></div>" +
          '<a class="tax-btn" href="apply.html?type=service&service=' + esc(s.key) + '">' + esc(s.cta || "상담 신청하기") + " ›</a></div>";
      }).join("") + "</div></section>";
    main.innerHTML = html;
    if (window.NOL) window.NOL.initHome(main);
    colorTitles();
    initCarousels(main);
    initTabs(main);
  }

  /* ---------- 시작 ---------- */
  var MOUNTS = ["home", "news-page", "saved-page", "alarm-page", "list-page", "detail-page", "apply-page", "guide-page", "privacy-page", "qna-page", "local-page", "join-page", "site-header"];
  var booted = false;
  function boot() {
    if (booted) return;
    var found = MOUNTS.some(function (id) { return document.getElementById(id); });
    if (!found && document.readyState !== "complete") return; // 아임웹 등: 위젯이 늦게 그려지면 load 때 다시 시도
    booted = true;
    renderHeader(); renderNotice(); renderFooter(); renderFloating(); renderHome();
    document.dispatchEvent(new CustomEvent("app:ready"));
    fixLinks(document);
    if ("MutationObserver" in window) new MutationObserver(function (ms) {
      ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) { fixLinks(n); if (n.matches && n.matches("a[href]")) fixLinks(n.parentNode); } }); });
    }).observe(document.body, { childList: true, subtree: true });
    initReveal();
    initMotion();
    initApp();
    initAnalytics();
  }

  /* 방문 분석: data.js analytics.ga4 에 측정 ID가 있을 때만 불러옴 */
  function initAnalytics() {
    var gid = (SITE.analytics || {}).ga4;
    if (!/^G-[A-Z0-9]+$/.test(gid || "") || window.gtag || location.hostname === "localhost") return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", gid, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + gid;
    document.head.appendChild(s);
  }

  /* ---------- 앱(PWA·안드로이드) ----------
     - sw.js 등록: 인터넷이 약해도 첫 화면이 열리게
     - 휴대폰 크롬에서 설치 가능하면 "앱 설치" 버튼을 하단 메뉴·전체 메뉴에 보여 줌
     - 앱에서 열렸을 때(?source=app 또는 standalone) html 에 is-app 표시 */
  function initApp() {
    var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || /[?&]source=app/.test(location.search) || document.referrer.indexOf("android-app://") === 0;
    if (standalone) { document.documentElement.classList.add("is-app"); try { sessionStorage.setItem("st_app", "1"); } catch (e) {} }
    try { if (sessionStorage.getItem("st_app")) document.documentElement.classList.add("is-app"); } catch (e) {}
    if (location.hash === "#call" && SITE.contact.phone) { location.href = telHref(SITE.contact.phone); }
    if ("serviceWorker" in navigator && !inFrame && (location.protocol === "https:" || location.hostname === "localhost")) {
      addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
    }
    var deferred = null;
    addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault(); deferred = e;
      [].forEach.call(document.querySelectorAll("[data-app-install]"), function (b) { b.hidden = false; });
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-app-install]"); if (!b || !deferred) return;
      deferred.prompt(); deferred.userChoice.then(function () { deferred = null; [].forEach.call(document.querySelectorAll("[data-app-install]"), function (x) { x.hidden = true; }); });
    });
    addEventListener("appinstalled", function () { try { localStorage.setItem("st_app_installed", "1"); } catch (e) {} });
    installPopup(function () { return deferred; }, function () { deferred = null; }, standalone);
  }

  /* ---------- 검색으로 들어온 휴대폰 방문자에게 '앱 설치' 안내 창 ----------
     - 네이버·구글·다음 등 검색(또는 검색광고)으로 처음 들어온 휴대폰 방문자에게 몇 초 뒤 아래에서 올라오는 창을 보여 줌
     - 안드로이드 크롬·삼성인터넷: [앱 설치하기] → 기기 기본 설치창 / 설치창을 못 띄우는 곳(네이버·카카오톡 앱 안 등)은 app.html(설치 파일 안내)로
     - 아이폰: 사파리 '공유 → 홈 화면에 추가' 안내
     - [다음에]를 누르면 3일, [다시 보지 않기]는 60일 동안 안 보임. 앱으로 연 경우·이미 설치한 경우·PC는 안 보임
     - 끄려면 data.js 에 SITE.appPopup = false */
  function installPopup(getDeferred, clearDeferred, standalone) {
    try {
      if (SITE.appPopup === false || standalone || inFrame) return;
      var ua = navigator.userAgent || "";
      var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      var isAndroid = /Android/i.test(ua);
      if (!isIOS && !isAndroid) return;
      if (/^(apply|login|join|app)\.html$/i.test(location.pathname.split("/").pop() || "")) return; // 신청·로그인 중에는 방해하지 않음
      var ls = window.localStorage, ss = window.sessionStorage;
      if (ls.getItem("st_app_installed")) return;
      var until = Number(ls.getItem("st_app_pop_until") || 0); if (until > Date.now()) return;
      if (ss.getItem("st_app_pop_shown")) return;
      var u = getUtm(), ref = String(u.referrer || document.referrer || ""), land = String(u.landing || location.href);
      var SEARCH_RE = /^https?:\/\/([^\/]+\.)?(naver|google|daum|bing|zum|nate|yahoo|kakao)\.(com|co\.kr|net)/i;
      var fromSearch = SEARCH_RE.test(ref) || /[?&](n_media|n_query|n_keyword|gclid|gad_source|NaPm)=/i.test(land) ||
        /naver|google|daum|kakao|search|cpc/i.test(String(u.source || "") + " " + String(u.medium || ""));
      if (!fromSearch && !/[?&]apptest=1/.test(location.search)) return;
      var inApp = /KAKAOTALK|NAVER\(inapp|NAVER\/|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|BAND\/|; wv\)/i.test(ua);
    } catch (e) { return; }

    var shown = false;
    function show() {
      if (shown) return; shown = true;
      try { ss.setItem("st_app_pop_shown", "1"); } catch (e) {}
      var canPrompt = !!getDeferred();
      var how = isIOS
        ? (inApp ? '<p class="ap-how">지금 앱 안 화면이라 바로 설치가 안 돼요.<br><b>오른쪽 아래 ⋯ 또는 공유 → "Safari로 열기"</b> 후 <b>공유 ⬆ → "홈 화면에 추가"</b>를 눌러 주세요.</p>'
                 : '<p class="ap-how">화면 아래 <b>공유 버튼 ⬆</b>을 누르고 <b>"홈 화면에 추가"</b>를 누르면 끝!</p>')
        : "";
      var box = document.createElement("div");
      box.className = "app-pop"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "false"); box.setAttribute("aria-labelledby", "app-pop-t");
      box.innerHTML =
        '<style>' +
        '.app-pop{position:fixed;left:0;right:0;bottom:0;z-index:9999;padding:0 .75rem calc(.75rem + env(safe-area-inset-bottom));transform:translateY(110%);transition:transform .35s ease}' +
        '.app-pop.on{transform:none}' +
        '.app-pop .ap-in{max-width:520px;margin:0 auto;background:#fff;border-radius:1.25rem;box-shadow:0 -6px 30px rgba(0,0,0,.18);padding:1.1rem 1.1rem 1rem;position:relative}' +
        '.app-pop .ap-top{display:flex;gap:.85rem;align-items:center}' +
        '.app-pop img{width:56px;height:56px;border-radius:14px;flex:none}' +
        '.app-pop h2{font-size:1.15rem;margin:0 0 .15rem;line-height:1.35}' +
        '.app-pop p{margin:0;font-size:.95rem;line-height:1.55;color:#444}' +
        '.app-pop .ap-how{margin-top:.75rem;background:#f1f7f4;border-radius:.75rem;padding:.65rem .8rem;color:#1d3b31}' +
        '.app-pop .ap-btns{display:flex;gap:.5rem;margin-top:.85rem}' +
        '.app-pop .ap-go{flex:1;min-height:3.1rem;border:0;border-radius:.85rem;background:#262320;color:#fff;font:inherit;font-weight:800;font-size:1.05rem;text-align:center;display:flex;align-items:center;justify-content:center;text-decoration:none}' +
        '.app-pop .ap-later{min-height:3.1rem;padding:0 1rem;border:1px solid #d5ddd9;border-radius:.85rem;background:#fff;font:inherit;font-weight:700;color:#444}' +
        '.app-pop .ap-x{position:absolute;top:.4rem;right:.5rem;width:2.4rem;height:2.4rem;border:0;background:none;font-size:1.4rem;color:#888}' +
        '.app-pop .ap-never{display:block;margin:.6rem auto 0;border:0;background:none;color:#888;font:inherit;font-size:.85rem;text-decoration:underline}' +
        '</style>' +
        '<div class="ap-in"><button type="button" class="ap-x" aria-label="닫기">×</button>' +
          '<div class="ap-top"><img src="images/app/icon-192.png" alt=""><div><h2 id="app-pop-t">실버타운연구소 앱으로 보기</h2>' +
          "<p>새로 문을 여는 실버타운·입주 혜택 소식을 알림으로 받고, 홈 화면에서 바로 열어 보세요. (무료)</p></div></div>" + how +
          '<div class="ap-btns">' +
            (isIOS ? '<button type="button" class="ap-go ap-ok">알겠어요</button>'
                   : (canPrompt && !inApp ? '<button type="button" class="ap-go ap-install">' + ICO("📲") + ' 앱 설치하기</button>'
                                          : '<a class="ap-go" href="app.html">' + ICO("📲") + ' 앱 설치하기</a>')) +
            '<button type="button" class="ap-later">다음에</button></div>' +
          '<button type="button" class="ap-never">다시 보지 않기</button></div>';
      document.body.appendChild(box);
      requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("on"); }); });
      function close(days) {
        try { ls.setItem("st_app_pop_until", String(Date.now() + days * 864e5)); } catch (e) {}
        box.classList.remove("on"); setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 400);
      }
      box.addEventListener("click", function (e) {
        var t = e.target;
        if (t.closest(".ap-install")) {
          var d = getDeferred();
          if (!d) { location.href = "app.html"; return; }
          d.prompt(); d.userChoice.then(function (c) { clearDeferred(); close(c && c.outcome === "accepted" ? 365 : 3); });
        } else if (t.closest(".ap-ok")) close(7);
        else if (t.closest(".ap-later") || t.closest(".ap-x")) close(3);
        else if (t.closest(".ap-never")) close(60);
        else if (t.closest('a[href="app.html"]')) close(7);
      });
    }
    // 들어오고 6초 뒤 또는 화면을 30% 이상 내렸을 때 (먼저 오는 쪽)
    setTimeout(show, 6000);
    addEventListener("scroll", function onS() {
      var h = document.documentElement; if ((h.scrollTop || document.body.scrollTop) > (h.scrollHeight - h.clientHeight) * 0.3) { removeEventListener("scroll", onS); show(); }
    }, { passive: true });
  }

  /* ---------- 모션 효과 (스크롤 등장·헤더·히어로·버튼 물결) ----------
     '동작 줄이기'를 켠 기기에서는 모두 꺼집니다. 효과를 끄려면 SITE.motion = false */
  function initMotion() {
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || SITE.motion === false || !("IntersectionObserver" in window)) return;
    var root = document.documentElement;
    root.classList.add("fx-on");
    var SEL = [".section-head", ".section-title", ".fcard", ".ftile", ".qf-tile", ".qf-btn", ".apply-tile", ".rcard", ".short-card", ".shorts-banner",
      ".svc-grid > *", ".profile-photo", ".profile-text", ".box", ".qna-item", ".footer-col", ".footer-call", ".finder", ".d-hero", ".d-keyprices > div",
      ".d-section", ".guide-step", ".join-card", ".card-grid > *", ".notice"].join(",");
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("fx-in"); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    function scan(scope) {
      var els = (scope || document).querySelectorAll(SEL);
      [].forEach.call(els, function (el) {
        if (el.classList.contains("fx") || el.closest(".chat-panel, .m-menu, .modal, .float-bar")) return;
        var sib = el.parentNode ? [].filter.call(el.parentNode.children, function (c) { return c.classList.contains("fx") && !c.classList.contains("fx-in"); }).length : 0;
        el.style.setProperty("--fx-i", Math.min(sib, 6));
        el.classList.add("fx");
        io.observe(el);
      });
    }
    scan();
    var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { scan(); colorTitles(); }, 60); }).observe(document.body, { childList: true, subtree: true });

    // 헤더: 스크롤하면 반투명 + 그림자
    var head = document.querySelector(".site-header");
    var heroImg = document.querySelector(".hero-bg img"), ticking = false;
    function onScroll() {
      ticking = false;
      var y = scrollY;
      if (head) head.classList.toggle("is-scrolled", y > 8);
      // (스크롤 시차 효과 제거: 스크롤할 때 배경 사진이 움직이지 않게)
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    // 버튼 누를 때 물결
    document.addEventListener("pointerdown", function (e) {
      var b = e.target.closest && e.target.closest(".btn, .float-btn, .qf-tile, .apply-tile, .chat-chips .chip, .gnb-link, .m-link, .footer-col a");
      if (!b) return;
      var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      var s = document.createElement("span");
      s.className = "fx-ripple";
      s.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
      b.appendChild(s);
      setTimeout(function () { s.remove(); }, 650);
    }, { passive: true });
  }

  window.App = {
    SITE: SITE, FACILITIES: FACILITIES, ALL: ALL, LOCAL: LOCAL, isPlanned: isPlanned, statusBadge: statusBadge, store: store, esc: esc, qs: qs, telHref: telHref,
    money: money, moneyMonthly: moneyMonthly, nw: nw, typeLabel: typeLabel, img: img, imgSrc: imgSrc,
    getFacility: getFacility, regionGroup: regionGroup, minOf: minOf, maxOf: maxOf, costCheck: costCheck, costNote: costNote, monthlyInBand: monthlyInBand, priceFrom: priceFrom,
    hasProtectInfo: hasProtectInfo, moneyShort: moneyShort, matches: matches, filterGroups: filterGroups, bandOf: bandOf, households: households, initTabs: initTabs, statusHtml: statusHtml, term: term,
    facilityCard: facilityCard, bldg: bldg, bldgWhenLabel: bldgWhenLabel, pushLayer: pushLayer, popLayer: popLayer, imgBadges: imgBadges, badgeRank: badgeRank, ytId: ytId, YT_LOGO: YT_LOGO, mealPer: mealPer, mealLabel: mealLabel, mealWon: mealWon, carousel: carousel, initCarousels: initCarousels, initReveal: initReveal,
    detailUrl: detailUrl, getUtm: getUtm, currentFs: currentFs, isMember: isMember, setMember: setMember, goJoin: goJoin, route: route, fixLinks: fixLinks
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  addEventListener("load", boot);
})();

/* 실버타운 찾기 창 (오른쪽 아래 버튼 · 첫 화면 칩) — 조건별 찾기 + 간단 찾기를 팝업 창으로 */
(function () {
  var modal = null, lastFocus = null;
  function close(fromBack) {
    if (!modal || modal.hidden) return;
    modal.hidden = true; document.documentElement.classList.remove("find-open");
    if (!fromBack && window.App && App.popLayer) App.popLayer(onBack);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onBack() { close(true); }
  function build() {
    var panel = document.getElementById("find-panel");
    if (!panel) return null;
    modal = document.createElement("div");
    modal.className = "find-modal st-app"; modal.hidden = true;
    modal.innerHTML = '<div class="fm-backdrop" data-find-close></div>' +
      '<div class="fm-box" role="dialog" aria-modal="true" aria-labelledby="fm-title">' +
        '<div class="fm-head"><h2 id="fm-title"><span aria-hidden="true">' + ICO("🔍") + '</span> 실버타운 찾기</h2><button type="button" class="fm-x" data-find-close aria-label="닫기">✕</button></div>' +
        '<div class="fm-body"></div></div>';
    modal.querySelector(".fm-body").appendChild(panel);
    panel.hidden = false;
    document.body.appendChild(modal);
    return modal;
  }
  function open(tab) {
    if (!modal && !build()) { location.href = "index.html?find=" + (tab == null ? "" : tab); return; }
    lastFocus = document.activeElement;
    modal.hidden = false; document.documentElement.classList.add("find-open");
    modal.querySelector(".fm-box").classList.remove("is-in"); void modal.offsetWidth; modal.querySelector(".fm-box").classList.add("is-in");
    if (window.App && App.pushLayer) App.pushLayer(onBack);
    var t = tab != null && tab !== "" ? document.getElementById("qf-tab-" + tab) : null;
    if (t && t.getAttribute("aria-selected") !== "true") t.click();
    modal.querySelector(".fm-body").scrollTop = 0;
    setTimeout(function () { (t || modal.querySelector(".fm-x")).focus(); }, 60);
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest && e.target.closest("[data-find-open]");
    if (o) { e.preventDefault(); open(o.getAttribute("data-find-open")); return; }
    if (e.target.closest && e.target.closest("[data-find-close]")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  // 다른 페이지에서 버튼을 누르면 첫 화면으로 와서 바로 열기
  function auto() { var m = /[?&]find=(\d*)/.exec(location.search); if (m && document.getElementById("find-panel")) open(m[1]); }
  if (document.readyState === "complete") setTimeout(auto, 300); else addEventListener("load", function () { setTimeout(auto, 300); });
})();

/* 추천 사진 테두리 모션: 화면에 보일 때만 (스크롤 부담 줄이기) */
(function () {
  function go() {
    var sec = document.querySelector('[aria-labelledby="rec-title"]');
    if (!sec) return;
    if (!("IntersectionObserver" in window)) { sec.classList.add("rc-vis"); return; }
    new IntersectionObserver(function (es) { sec.classList.toggle("rc-vis", es[0].isIntersecting); }, { rootMargin: "100px 0px" }).observe(sec);
  }
  if (document.readyState === "complete") setTimeout(go, 0); else addEventListener("load", function () { setTimeout(go, 0); });
})();

/* 화면 밖 구역의 반복 모션은 멈춰 두기 → 스크롤이 더 매끄럽게 (2026-12-03) */
(function () {
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle("anim-off", !e.isIntersecting); });
  }, { rootMargin: "150px 0px" });
  var seen = typeof WeakSet === "function" ? new WeakSet() : null;
  function scan() {
    [].forEach.call(document.querySelectorAll("main section, main .section, .site-footer"), function (el) {
      if (seen) { if (seen.has(el)) return; seen.add(el); }
      io.observe(el);
    });
  }
  function start() { scan(); var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 120); }).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* 옆으로 넘기는 사진 줄(상세 갤러리·추천·쇼츠 등): 화면 가까이 오면 안의 사진을 미리 받아 두기
   — loading="lazy" 사진은 옆으로 넘겨 화면에 들어온 뒤에야 받기 시작해서 슬라이드 때 늦게 뜨던 문제 수정 */
(function () {
  var SEL = ".gallery-track, .carousel-track, .shorts-track, #home .card-grid, .slide-page";
  var seen = typeof WeakSet === "function" ? new WeakSet() : null;
  function warm(track) {
    var ims = track.querySelectorAll('img[loading="lazy"]');
    [].forEach.call(ims, function (im, i) {
      if (i > 2 && "fetchPriority" in im) im.fetchPriority = "low"; // 바로 다음 몇 장 먼저, 나머지는 천천히
      im.decoding = "async"; im.loading = "eager";
    });
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); warm(e.target); } });
  }, { rootMargin: "600px 0px" }) : null;
  function scan() {
    [].forEach.call(document.querySelectorAll(SEL), function (t) {
      if (seen) { if (seen.has(t)) return; seen.add(t); } else if (t._warm) return; else t._warm = 1;
      if (io) io.observe(t); else warm(t);
    });
  }
  function start() { scan(); var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 150); }).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();


/* 글·이미지 복사·저장 방지: 드래그 선택, 우클릭·길게 누르기 메뉴, 복사·잘라내기, 이미지 끌어가기, 저장·소스보기 단축키를 막음.
   입력칸(상담 신청·로그인·챗봇 등)은 평소처럼 입력·붙여넣기 가능 */
(function () {
  function editable(t) { return !!(t && t.closest && t.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"]')); }
  try {
    var st = document.createElement("style");
    st.textContent = "html,body{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-touch-callout:none}" +
      "input,textarea,select,[contenteditable]{-webkit-user-select:text;-moz-user-select:text;-ms-user-select:text;user-select:text;-webkit-touch-callout:default}" +
      "img,svg,video,canvas{-webkit-user-drag:none;user-drag:none;-webkit-touch-callout:none}";
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
  ["contextmenu", "selectstart", "copy", "cut", "dragstart"].forEach(function (n) {
    document.addEventListener(n, function (e) { if (!editable(e.target)) e.preventDefault(); }, true);
  });
  document.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey)) return;
    var k = (e.key || "").toLowerCase();
    if (k === "s" || k === "u" || k === "p") { e.preventDefault(); return; }
    if ((k === "c" || k === "x" || k === "a") && !editable(e.target)) e.preventDefault();
  }, true);
})();
