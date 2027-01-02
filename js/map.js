/* =========================================================================
   지도로 찾기 (map.html) 2027-01-02
   네이버 부동산처럼 지도 위에 실버타운을 표시하고, 위쪽 조건 단추로 골라 본다.
   - 지도: Leaflet + 지도 그림(CARTO, OpenStreetMap 자료). 좌표는 js/facilities.js 의 geo.
   - 멀리 보면 지역별 숫자 동그라미, 가까이 보면 보증금·월 생활비 말풍선.
   ========================================================================= */
(function () {
  "use strict";
  function start() {
    var root = document.getElementById("map-page");
    if (!root || !window.FACILITIES) return;
    if (!(window.naver && naver.maps)) { root.innerHTML = '<p class="container mp-fail">지도를 불러오지 못했습니다. <a href="list.html">실버타운 목록으로 보기</a></p>'; return; }
    var NM = naver.maps;
    function LL(lat, lng) { return new NM.LatLng(lat, lng); }
    function BB(pts, pad) {   // [[lat,lng],...] → 경계 (pad: 비율 여백)
      var la = pts.map(function (p) { return p[0]; }), ln = pts.map(function (p) { return p[1]; });
      var s = Math.min.apply(null, la), n = Math.max.apply(null, la), w = Math.min.apply(null, ln), e = Math.max.apply(null, ln);
      var dy = Math.max((n - s) * (pad || 0), 0.02), dx = Math.max((e - w) * (pad || 0), 0.02);
      return new NM.LatLngBounds(LL(s - dy, w - dx), LL(n + dy, e + dx));
    }
    function fitTo(b, maxZ) { map.fitBounds(b); if (maxZ && map.getZoom() > maxZ) map.setZoom(maxZ); }
    var A = window.App || {}, SITE = window.SITE || {};
    var esc = A.esc || function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
    var ICO = window.STICO || function () { return ""; };
    var ALL = window.FACILITIES.filter(function (f) { return f.geo && f.geo.lat && f.geo.lng; });
    var REG = (SITE.regions || []).map(function (r) { return r; });
    function group(f) { for (var i = 0; i < REG.length; i++) if (REG[i].match.indexOf(f.region) > -1) return REG[i].key; return f.region; }
    function planned(f) { return f.status && f.status !== "운영중"; }

    /* ---------- 금액 (만원) ---------- */
    function rows(f) { return (f.prices || []).filter(function (p) { return p && (p.deposit > 0 || p.monthly > 0 || p.mon1 > 0 || p.mon2 > 0); }); }
    function mon(p, two) { return two ? (p.mon2 || p.monthly2 || 0) : (p.mon1 || p.monthly || 0); }
    function minDep(f) { var v = rows(f).map(function (p) { return p.deposit || 0; }); return v.length ? Math.min.apply(null, v) : null; }
    function minMon(f, two) { var v = rows(f).map(function (p) { return mon(p, two); }).filter(function (x) { return x > 0; }); return v.length ? Math.min.apply(null, v) : null; }
    function eok(v) { if (v == null) return ""; if (v === 0) return "없음"; if (v >= 10000) { var e = v / 10000; return (Math.round(e * 10) / 10).toString().replace(/\.0$/, "") + "억"; } return Math.round(v).toLocaleString("ko-KR") + "만"; }
    function won(v) { return v == null ? "" : Math.round(v).toLocaleString("ko-KR") + "만"; }

    /* ---------- 조건 ---------- */
    var C = { rg: "", dep: 0, mon: 0, n: 1, type: "", loc: "", trial: false, open: false };
    var CH = [
      ["rg", "지역", [["", "전체 지역"]].concat(REG.map(function (r) { return [r.key, r.key]; }))],
      ["n", "인원", [[1, "1인"], [2, "부부 2인"]]],
      ["dep", "보증금", [[0, "전체"], [10000, "1억 이하"], [30000, "3억 이하"], [50000, "5억 이하"], [100000, "10억 이하"]]],
      ["mon", "월 생활비", [[0, "전체"], [150, "150만 이하"], [250, "250만 이하"], [350, "350만 이하"]]],
      ["type", "계약", [["", "전체"], ["임대형", "임대형"], ["분양형", "분양형"]]],
      ["loc", "입지", [["", "전체"], ["도심형", "도심형"], ["도심근교형", "도심근교형"], ["전원형", "전원형"]]]
    ];
    var DEF = { rg: "", dep: 0, mon: 0, n: 1, type: "", loc: "" };
    function label(k) { var c = CH.filter(function (x) { return x[0] === k; })[0], o = c[2].filter(function (x) { return x[0] === C[k]; })[0]; return C[k] === DEF[k] && k !== "n" ? c[1] : o[1]; }
    function ok(f) {
      var two = C.n === 2;
      if (C.rg && group(f) !== C.rg) return false;
      if (C.type && f.type !== C.type) return false;
      if (C.loc && f.locationType !== C.loc) return false;
      if (C.trial && !(f.trial && f.trial.available === true)) return false;
      if (C.open && planned(f)) return false;
      if (C.dep || C.mon) {   // 같은 가격 줄에서 보증금과 생활비를 함께 맞춰 봄
        var hit = rows(f).some(function (p) { var m = mon(p, two); return (!C.dep || (p.deposit || 0) <= C.dep) && (!C.mon || (m > 0 && m <= C.mon)); });
        if (!hit) return false;
      }
      return true;
    }

    /* ---------- 화면 ---------- */
    root.innerHTML =
      '<div class="mp">' +
        '<div class="mp-bar" role="toolbar" aria-label="조건 고르기"><div class="mp-chips">' +
          CH.map(function (c) { return '<button type="button" class="mp-chip" data-k="' + c[0] + '" aria-haspopup="true" aria-expanded="false"><span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>'; }).join("") +
          '<button type="button" class="mp-chip mp-tg" data-t="trial" aria-pressed="false"><span>체험 가능</span></button>' +
          '<button type="button" class="mp-chip mp-tg" data-t="open" aria-pressed="false"><span>운영 중만</span></button>' +
          '<button type="button" class="mp-reset" hidden>초기화</button>' +
        '</div><div class="mp-pop" hidden></div></div>' +
        '<div class="mp-body">' +
          '<aside class="mp-side" aria-label="실버타운 목록"><div class="mp-sh"><button type="button" class="mp-grip" aria-label="목록 펼치기"><i></i></button><b class="mp-cnt"></b><button type="button" class="mp-lt">목록 보기</button></div><div class="mp-list"></div></aside>' +
          '<div class="mp-map" id="mpMap" role="application" aria-label="실버타운 지도"></div>' +
          '<div class="mp-card" hidden></div>' +
          '<button type="button" class="mp-me" aria-label="전국 보기" title="전국 보기"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="2"/></svg></button>' +
        "</div>" +
      "</div>";

    var bar = root.querySelector(".mp-bar"), pop = root.querySelector(".mp-pop"), side = root.querySelector(".mp-side"), list = root.querySelector(".mp-list"), cnt = root.querySelector(".mp-cnt"), card = root.querySelector(".mp-card");

    function fit() {   // 머리글 아래를 화면 끝까지
      var h = document.getElementById("site-header"), top = h ? h.getBoundingClientRect().bottom : 0;
      root.querySelector(".mp").style.height = Math.max(420, window.innerHeight - Math.max(0, top)) + "px";
      if (map) map.autoResize ? map.autoResize() : NM.Event.trigger(map, "resize");
    }

    var KOREA = new NM.LatLngBounds(LL(33.0, 125.0), LL(38.7, 129.8));
    var map = new NM.Map("mpMap", { center: LL(36.3, 127.8), zoom: 7, minZoom: 6, maxZoom: 19, zoomControl: true, zoomControlOptions: { position: NM.Position.TOP_RIGHT, style: NM.ZoomControlStyle.SMALL }, mapDataControl: false, scaleControl: false, logoControlOptions: { position: NM.Position.BOTTOM_LEFT } });
    var marks = [], sel = null, shown = [];
    function clearMarks() { marks.forEach(function (m) { m.setMap(null); }); marks = []; }
    function mk(lat, lng, html, title, z, fn) { var m = new NM.Marker({ position: LL(lat, lng), map: map, title: title, zIndex: z || 0, icon: { content: '<div class="mp-pw">' + html + "</div>", anchor: new NM.Point(0, 0) } }); NM.Event.addListener(m, "click", fn); marks.push(m); return m; }

    var CV = document.createElement("canvas").getContext("2d");
    function tw(t, px) { CV.font = "800 " + px + "px Pretendard, sans-serif"; return CV.measureText(t).width; }
    function shortTxt(f) { var m = minMon(f, C.n === 2); return planned(f) ? "예정" : m ? won(m) : "문의"; }
    function pinSize(f, big, xs) {
      if (xs) return { w: tw(shortTxt(f), 12.5) + 14, h: 24 };   // 말풍선 크기 어림 (글자 수 기준)
      var d = minDep(f), m = minMon(f, C.n === 2), t = planned(f) ? "개원 예정" : [d != null ? (d === 0 ? "보증금 없음" : eok(d)) : "", m ? "월 " + won(m) : ""].filter(Boolean).join(" · ") || "금액 문의";
      var nm = f.name.replace(/\s*\(.*?\)\s*/g, "").replace(/^KB골든라이프케어\s*/, "");
      var w = Math.max(tw(t, 15), big ? tw(nm, 12) : 0) + 20;
      return { w: w, h: big ? 44 : 28 };
    }
    var TAG = {   // 대표 시설 한 줄 (공식 자료 요약에서, 2027-01-02)
      "seoul-005": "마곡역 지하 연결 · 서울식물원 앞",
      "seoul-001": "건대입구역 바로 옆 · 건국대병원 가까움",
      "seoul-003": "온천수 수영장 · 요양원까지 연속 케어",
      "seoul-102": "광운대역 초역세권 · 2028년 7월 입주 예정"
    };
    var BEN = (window.BENEFITS && window.BENEFITS.items) || [], TODAY = new Date(Date.now() + 324e5).toISOString().slice(0, 10);
    function benOf(id) { return BEN.filter(function (b) { return (!b.end || b.end >= TODAY) && b.ids.indexOf(id) > -1; })[0]; }
    var LAB = { "seoul-005": 1, "seoul-102": 1 };   // 실버타운연구소 혜택 (움직임 강조, 2027-01-02 대표님 지시)
    function isAd(f) { return true; }   // 모든 시설을 사진 달린 표시로
    function adTxt(f) {
      var b = benOf(f.id), d = minDep(f), m = minMon(f, C.n === 2);
      var main = (d == null && m == null) ? "금액 상담 안내" : [d != null ? (d === 0 ? "보증금 없음" : eok(d)) : "", m ? "월 " + won(m) + "~" : ""].filter(Boolean).join(" · ");
      return { mon: m ? "월 " + won(m) + "~" : (planned(f) ? "개원 예정" : "금액 문의"), head: LAB[f.id] ? "실버타운연구소 혜택" : b ? "특별 혜택 · " + b.h : (TAG[f.id] || (f.region + " " + (f.district || "").replace(/\s*\(.*\)/, "").split(" ")[0] + (f.type ? " · " + f.type : ""))), main: main, sub: LAB[f.id] ? (TAG[f.id] || "") : (b || TAG[f.id]) ? (TAG[f.id] && b ? TAG[f.id] : (f.region + " " + (f.district || "").replace(/\s*\(.*\)/, "").split(" ")[0] + (f.locationType ? " · " + f.locationType : ""))) : (f.locationType || ""), nm: f.name.replace(/\s*\(.*?\)\s*/g, "").replace(/^KB골든라이프케어\s*/, "") };
    }
    function adSize(f, c) { var t = adTxt(f); if (c) return { w: tw(t.nm + " · " + t.mon, 12.5) + 30, h: 80 }; return { w: Math.min(214, Math.max(tw(t.head, 12), tw(t.main, 18), tw(t.sub, 12)) + 26), h: 140 }; }
    function ad(f, c) {
      var t = adTxt(f), s = ((f.images || [])[0] || {}).src;
      if (c) t.nm = t.nm + " · " + t.mon;
      var html = '<div class="mp-fx' + (LAB[f.id] ? " is-lab" : "") + (c ? " is-c" : "") + (sel === f.id ? " is-on" : "") + '"><div class="mp-fx-c"><i>' + esc(t.head) + "</i><b>" + esc(t.main) + "</b><small>" + esc(t.sub) + '</small></div><span class="mp-fx-n">' + esc(t.nm) + ' <em aria-hidden="true">›</em></span><span class="mp-fx-ph">' + (s ? '<img src="' + esc(s) + '" alt="">' : ICO("building")) + "</span></div>";
      return mk(f.geo.lat, f.geo.lng, html, f.name, sel === f.id ? 1000 : LAB[f.id] ? 90 : (c ? 40 : 50), function () { pick(f.id, false); });
    }
    function pill(f, pos, xs) {
      var d = minDep(f), m = minMon(f, C.n === 2), z = map.getZoom(), pl = planned(f);
      var price = pl ? ({ "공사중": "공사 중", "분양중": "분양 중", "계획": "계획", "오픈예정": "개원 예정" })[f.status] || "개원 예정" : (d == null && m == null ? "금액 문의" : [d != null ? (d === 0 ? "보증금 없음" : eok(d)) : "", m ? "월 " + won(m) : ""].filter(Boolean).join(" · "));
      var nm = f.name.replace(/\s*\(.*?\)\s*/g, "").replace(/^KB골든라이프케어\s*/, "");
      var big = !xs;
      if (xs) price = shortTxt(f);
      var html = '<i class="mp-pt' + (pl ? " is-plan" : "") + (sel === f.id ? " is-on" : "") + '"></i><div class="mp-pin pos-' + (pos || "a") + (pl ? " is-plan" : "") + (sel === f.id ? " is-on" : "") + (big ? "" : " is-sm") + (xs ? " is-xs" : "") + (LAB[f.id] ? " is-fx" : "") + '">' + (big ? "<b>" + esc(nm) + "</b>" : "") + "<span>" + esc(price) + "</span></div>";
      return mk(f.geo.lat, f.geo.lng, html, f.name, sel === f.id ? 1000 : (pos === "a" ? 20 : 10), function () { pick(f.id, false); });
    }
    var SPOT = { "수도권": [37.9, 126.85], "강원": [37.9, 128.95], "대전·충청": [36.55, 126.95], "대구·경북": [36.35, 129.0], "광주·전라": [35.15, 126.85], "부산·경남": [35.05, 128.95] };   // 전국 화면에서 동그라미가 겹치지 않게 고정 자리
    function bubble(key, l) {
      var lat = 0, lng = 0; l.forEach(function (f) { lat += f.geo.lat; lng += f.geo.lng; }); lat /= l.length; lng /= l.length;
      if (map.getZoom() <= 7 && SPOT[key]) { lat = SPOT[key][0]; lng = SPOT[key][1]; }
      var ms = l.map(function (f) { return minMon(f, C.n === 2); }).filter(function (x) { return x > 0; });
      var html = '<div class="mp-rg"><b>' + esc(key) + " " + l.length + "곳</b><span>" + (ms.length ? "월 " + won(Math.min.apply(null, ms)) + "~" : "") + "</span></div>";
      return mk(lat, lng, html, key + " " + l.length + "곳", 10, function () { fitTo(BB(l.map(function (f) { return [f.geo.lat, f.geo.lng]; }), 0.3), 12); });
    }
    function draw() {
      clearMarks();
      var z = map.getZoom();
      if (z < 9) {
        var g = {}; shown.forEach(function (f) { var k = group(f); (g[k] = g[k] || []).push(f); });
        // 서울과 경기·인천은 가까워 겹치므로 줌 8부터는 따로, 7 이하는 수도권으로 묶음
        if (z <= 7 && (g["서울"] || g["경기·인천"])) { g["수도권"] = (g["서울"] || []).concat(g["경기·인천"] || []); delete g["서울"]; delete g["경기·인천"]; }
        Object.keys(g).forEach(function (k) { bubble(k, g[k]); });
      } else {   // 모든 시설을 보이게: 말풍선이 겹치면 위·아래·오른쪽·왼쪽 중 빈 자리로 옮김 (점은 실제 위치)
        var big = z >= 11, placed = [], proj = map.getProjection();
        var ord = shown.slice().sort(function (a, b) { return (b.id === sel) - (a.id === sel) || (planned(a) - planned(b)) || ((minMon(a, C.n === 2) || 9999) - (minMon(b, C.n === 2) || 9999)); });
        var pts = ord.map(function (f) { var p = proj.fromCoordToOffset(LL(f.geo.lat, f.geo.lng)); return { x: p.x, y: p.y }; });
        function box(p, s, pos) {
          if (pos === "b") return { l: p.x - s.w / 2, r: p.x + s.w / 2, t: p.y + 9, b: p.y + 9 + s.h };
          if (pos === "r") return { l: p.x + 11, r: p.x + 11 + s.w, t: p.y - s.h / 2, b: p.y + s.h / 2 };
          if (pos === "l") return { l: p.x - 11 - s.w, r: p.x - 11, t: p.y - s.h / 2, b: p.y + s.h / 2 };
          return { l: p.x - s.w / 2, r: p.x + s.w / 2, t: p.y - s.h - 9, b: p.y - 9 };
        }
        function hits(r) { var n = 0; placed.forEach(function (q) { if (r.l < q.r + 2 && r.r > q.l - 2 && r.t < q.b + 2 && r.b > q.t - 2) n++; }); pts.forEach(function (p) { if (p.x > r.l && p.x < r.r && p.y > r.t && p.y < r.b) n++; }); return n; }
        var defer = {};
        var adl = ord.map(function (f, i) { return { f: f, i: i }; }).filter(function (o) { return isAd(o.f); }).sort(function (a, b) { return (b.f.id === sel) - (a.f.id === sel) || (!!LAB[b.f.id] - !!LAB[a.f.id]) || (!!benOf(b.f.id) - !!benOf(a.f.id)) || (!!TAG[b.f.id] - !!TAG[a.f.id]) || (minMon(a.f, C.n === 2) || 9999) - (minMon(b.f, C.n === 2) || 9999); });
        function abox(p, s) { return { l: p.x - s.w / 2, r: p.x + s.w / 2, t: p.y - s.h, b: p.y }; }
        function ahit(r) { return placed.some(function (q) { return r.l < q.r + 4 && r.r > q.l - 4 && r.t < q.b + 4 && r.b > q.t - 4; }); }
        var full = adl.map(function (o) { return abox(pts[o.i], adSize(o.f)); });
        adl.forEach(function (o, k) {   // 크게 넣을 자리가 있으면 큰 표시, 없으면 사진+이름만
          var r = full[k], others = full.filter(function (_, j) { return j !== k; });
          var c = (!LAB[o.f.id] && z < 12) || ahit(r) || (o.f.id !== sel && others.some(function (q, j) { return (j < k ? false : true) && r.l < q.r && r.r > q.l && r.t < q.b && r.b > q.t; }) && k > 0);
          if (c) { r = abox(pts[o.i], adSize(o.f, true)); if (ahit(r) && o.f.id !== sel && !LAB[o.f.id]) { defer[o.f.id] = 1; return; } }
          placed.push(r); ad(o.f, c);
        });
        var grp = [];   // 화면에서 아주 가까운 곳(34px 안)은 "n곳" 묶음 (확대하면 풀림)
        ord.forEach(function (f, i) { if (isAd(f) && !defer[f.id]) return; var g = z < 16 && grp.filter(function (g) { var dx = g.p.x - pts[i].x, dy = g.p.y - pts[i].y; return dx * dx + dy * dy < 34 * 34; })[0]; if (g && f.id !== sel) g.l.push(f); else grp.push({ p: pts[i], l: [f] }); });
        grp.forEach(function (g) {
          var best = null;
          if (g.l.length > 1) {
            var ms = g.l.map(function (f) { return minMon(f, C.n === 2); }).filter(function (x) { return x > 0; }), t = g.l.length + "곳" + (ms.length ? " · 월 " + won(Math.min.apply(null, ms)) + "~" : "");
            var s = { w: tw(t, 13.5) + 22, h: 30 };
            ["a", "b", "r", "l"].some(function (pos) { var r = box(g.p, s, pos), n = hits(r); if (!best || n < best.n) best = { pos: pos, r: r, n: n }; return n === 0; });
            placed.push(best.r);
            var lat = 0, lng = 0; g.l.forEach(function (f) { lat += f.geo.lat; lng += f.geo.lng; }); lat /= g.l.length; lng /= g.l.length;
            mk(lat, lng, '<i class="mp-pt"></i><div class="mp-pin mp-cl pos-' + best.pos + '"><span>' + esc(t) + "</span></div>", g.l.map(function (f) { return f.name; }).join(", "), 30, function () { map.morph(LL(lat, lng), Math.min(18, map.getZoom() + 2)); });
            return;
          }
          var f = g.l[0], i = ord.indexOf(f);
          [false, true].some(function (xs) { var s = pinSize(f, big, xs); return ["a", "b", "r", "l"].some(function (pos) { var r = box(pts[i], s, pos), n = hits(r); if (!best || n < best.n) best = { pos: pos, r: r, n: n, xs: xs }; return n === 0; }); });
          placed.push(best.r); pill(f, best.pos, best.xs);
        });
      }
      listView();
    }
    function inView() { var b = map.getBounds(); return shown.filter(function (f) { return b.hasLatLng(LL(f.geo.lat, f.geo.lng)); }); }
    function img(f) { var s = ((f.images || [])[0] || {}).src; return s ? '<img src="' + esc(s) + '" alt="" loading="lazy" decoding="async">' : '<span class="mp-noimg" aria-hidden="true">' + ICO("building") + "</span>"; }
    function priceTxt(f) {
      if (planned(f)) return '<em class="mp-st">' + esc(({ "공사중": "공사 중", "분양중": "분양 중", "계획": "계획 단계", "오픈예정": "개원 예정" })[f.status] || "개원 예정") + "</em>";
      var d = minDep(f), m = minMon(f, C.n === 2);
      if (d == null && m == null) return '<em class="mp-q">금액 상담 안내</em>';
      return (d != null ? "<span>보증금 <b>" + (d === 0 ? "없음" : eok(d) + "원~") + "</b></span>" : "") + (m ? "<span>월 <b>" + won(m) + "원~</b>" + (C.n === 2 ? " (2인)" : "") + "</span>" : "");
    }
    function row(f) {
      return '<button type="button" class="mp-it' + (sel === f.id ? " is-on" : "") + '" data-id="' + f.id + '">' + img(f) +
        '<span class="mp-tx"><b>' + esc(f.name) + "</b><small>" + esc(f.region + " " + (f.district || "").replace(/\s*\(.*\)/, "")) + " · " + esc(f.type || "") + (f.locationType ? " · " + esc(f.locationType) : "") + "</small>" +
        '<span class="mp-pr">' + priceTxt(f) + "</span>" + (f.trial && f.trial.available === true ? '<i class="mp-tag">체험 가능</i>' : "") + "</span></button>";
    }
    function listView() {
      var v = map.getZoom() < 9 ? shown : inView();
      v = v.slice().sort(function (a, b) { return (planned(a) - planned(b)) || ((minMon(a, C.n === 2) || 9999) - (minMon(b, C.n === 2) || 9999)); });
      cnt.innerHTML = (map.getZoom() < 9 ? "조건에 맞는 곳 " : "지도 안 ") + "<em>" + v.length + "</em>곳";
      list.innerHTML = v.length ? v.map(row).join("") : '<p class="mp-empty">조건에 맞는 실버타운이 지도 안에 없습니다.<br>지도를 넓히거나 조건을 바꿔 보세요.</p>';
    }
    function pick(id, pan) {
      sel = id; var f = window.FACILITIES.filter(function (x) { return x.id === id; })[0]; if (!f) return;
      if (pan) { map.setCenter(LL(f.geo.lat, f.geo.lng)); map.setZoom(Math.max(map.getZoom(), 13)); } draw();
      card.hidden = false;
      card.innerHTML = '<button type="button" class="mp-x" aria-label="닫기"><span aria-hidden="true">✕</span></button>' +
        '<a class="mp-ci" href="st-' + f.id + '.html">' + img(f) + '<span class="mp-tx"><b>' + esc(f.name) + "</b><small>" + esc(f.address || "") + "</small>" + '<span class="mp-pr">' + priceTxt(f) + "</span>" + (f.trial && f.trial.available === true ? '<i class="mp-tag">체험 가능</i>' : "") + "</span></a>" +
        '<div class="mp-cb"><a class="mp-go" href="st-' + f.id + '.html">자세히 보기</a><a class="mp-ap" href="apply.html?id=' + f.id + '">상담 신청</a></div>';
      card.querySelector(".mp-x").onclick = function () { card.hidden = true; sel = null; draw(); };
      side.classList.remove("is-open");
    }
    function apply(refit) {
      shown = ALL.filter(ok);
      bar.querySelectorAll(".mp-chip[data-k]").forEach(function (b) { var k = b.dataset.k; b.querySelector("span").textContent = label(k); b.classList.toggle("is-on", C[k] !== DEF[k]); });
      bar.querySelectorAll(".mp-tg").forEach(function (b) { var on = !!C[b.dataset.t]; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      root.querySelector(".mp-reset").hidden = !Object.keys(DEF).some(function (k) { return C[k] !== DEF[k]; }) && !C.trial && !C.open;
      if (sel && !shown.some(function (f) { return f.id === sel; })) { sel = null; card.hidden = true; }
      if (refit && shown.length) { if (C.rg) fitTo(BB(shown.map(function (f) { return [f.geo.lat, f.geo.lng]; }), 0.25), 12); }
      draw();
      try { var q = new URLSearchParams(); Object.keys(C).forEach(function (k) { if (k in DEF ? C[k] !== DEF[k] : C[k]) q.set(k, C[k] === true ? 1 : C[k]); }); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "")); } catch (e) {}
    }

    /* ---------- 조건 단추 ---------- */
    function closePop() { pop.hidden = true; bar.querySelectorAll(".mp-chip[aria-expanded=true]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); }); }
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("mp-reset")) { Object.keys(DEF).forEach(function (k) { C[k] = DEF[k]; }); C.trial = C.open = false; closePop(); apply(false); map.fitBounds(KOREA); return; }
      if (b.dataset.t) { C[b.dataset.t] = !C[b.dataset.t]; closePop(); apply(false); return; }
      if (b.dataset.k) {
        var open = b.getAttribute("aria-expanded") === "true"; closePop(); if (open) return;
        var c = CH.filter(function (x) { return x[0] === b.dataset.k; })[0];
        pop.innerHTML = '<p class="mp-pt">' + esc(c[1]) + '</p><div class="mp-opts">' + c[2].map(function (o) { return '<button type="button" class="mp-o' + (C[c[0]] === o[0] ? " is-on" : "") + '" data-v="' + esc(o[0]) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>";
        pop.dataset.k = c[0]; pop.hidden = false; b.setAttribute("aria-expanded", "true");
        var r = b.getBoundingClientRect(), br = bar.getBoundingClientRect();
        pop.style.left = Math.max(8, Math.min(r.left - br.left, br.width - 290)) + "px";
        var f0 = pop.querySelector(".mp-o.is-on") || pop.querySelector(".mp-o"); if (f0) f0.focus();
        return;
      }
      if (b.classList.contains("mp-o")) {
        var k = pop.dataset.k, v = b.dataset.v; C[k] = typeof DEF[k] === "number" ? +v : v; closePop(); apply(k === "rg"); if (k === "rg" && !v) map.fitBounds(KOREA);
      }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".mp-bar")) closePop(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closePop(); side.classList.remove("is-open"); } });

    /* ---------- 목록 ---------- */
    list.addEventListener("click", function (e) { var b = e.target.closest(".mp-it"); if (b) pick(b.dataset.id, true); });
    function toggleList() { var o = side.classList.toggle("is-open"); root.querySelector(".mp-lt").textContent = o ? "지도 보기" : "목록 보기"; root.querySelector(".mp-grip").setAttribute("aria-label", o ? "목록 접기" : "목록 펼치기"); }
    root.querySelector(".mp-lt").onclick = toggleList; root.querySelector(".mp-grip").onclick = toggleList;
    root.querySelector(".mp-me").onclick = function () { map.fitBounds(KOREA); };

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(draw, 50); });
    var drawT; NM.Event.addListener(map, "idle", function () { clearTimeout(drawT); drawT = setTimeout(draw, 40); });

    /* ---------- 주소창 조건으로 시작 (?rg=서울&dep=50000 ...) ---------- */
    try { var p = new URLSearchParams(location.search); Object.keys(C).forEach(function (k) { if (!p.has(k)) return; var v = p.get(k); C[k] = typeof C[k] === "boolean" ? v === "1" : typeof C[k] === "number" ? +v || DEF[k] : v; }); } catch (e) {}
    var pid = (function () { try { return new URLSearchParams(location.search).get("id"); } catch (e) { return ""; } })();
    fit(); window.addEventListener("resize", fit); setTimeout(fit, 300); setTimeout(fit, 1200);
    map.fitBounds(KOREA);
    apply(!!C.rg);
    if (pid && ALL.some(function (f) { return f.id === pid; })) pick(pid, true);
  }
  if (window.App) start(); else document.addEventListener("app:ready", start);
})();
