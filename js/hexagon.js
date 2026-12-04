/* =========================================================================
   육각형 그래프 — 시설 6개 항목 비교 (선택 편의를 위한 지표)
   - 점수는 js/facilities.js 의 데이터에서 아래 RULES 기준으로 "자동 계산"됩니다.
   - 기준을 바꾸려면 아래 RULES 숫자만 고치세요.
   - 시설의 안전성·품질을 판정하는 점수가 아닙니다(보증금 안전은 제외).
   - 정보가 없는 항목은 "정보 부족"으로 표시되고 그래프 가운데(0)에 찍힙니다.
   ========================================================================= */
(function () {
  "use strict";

  var RULES = {
    // 비용 부담 (낮을수록 높은 점수). 단위: 만원
    monthlyTotal: [[150, 5], [220, 4], [300, 3], [400, 2]],   // 월 생활비+식비 합계 이하 → 점수, 그 이상은 1
    deposit:      [[10000, 5], [30000, 4], [50000, 3], [80000, 2]],
    // 식사: 의무식이 적을수록, 대체 수단이 많을수록
    mealMandatory: [[0, 3], [30, 2.5], [60, 1.5]],           // 월 의무식 이하 → 기본점, 그 이상은 1
    // 의료
    hospitalMinutes: [[10, 1.5], [20, 1]],                    // 종합병원까지 분 이하 → 가점
    // 요양: 단지 내 너싱홈 / 시설 내 요양 서비스 / 근처(분 이내) 요양시설 가점
    care: { nursingHome: 1.5, inHouseCare: 1, nearby: 0.5, nearbyMinutes: 20 },
    // 교통
    subwayWalk: [[10, 2], [20, 1]],                           // 역까지 도보 분 이하 → 가점
    // 시설·커뮤니티 (커뮤니티 시설 개수 이상 → 점수)
    community: [[8, 5], [6, 4], [4, 3], [2, 2]]
  };

  var AXES = [
    { key: "cost",      label: "비용 부담",     short: "비용" },
    { key: "meal",      label: "식사 자유도",   short: "식사" },
    { key: "medical",   label: "의료·요양",     short: "의료·요양" },
    { key: "transport", label: "교통 편의",     short: "교통" },
    { key: "green",     label: "녹지·자연",     short: "녹지" },
    { key: "community", label: "시설·커뮤니티", short: "시설" }
  ];

  function band(v, table, dir) { // dir "le": v <= t 이면 점수
    for (var i = 0; i < table.length; i++) if (v <= table[i][0]) return table[i][1];
    return dir === "bonus" ? 0 : 1;
  }
  function clamp(n) { return Math.max(1, Math.min(5, Math.round(n * 2) / 2)); }
  function minPrice(f, k) {
    var v = (f.prices || []).map(function (p) { return p[k]; }).filter(function (x) { return x > 0; });
    return v.length ? Math.min.apply(null, v) : null;
  }

  function score(f) {
    var out = {};
    // 1) 비용
    (function () {
      var m = minPrice(f, "monthly"), meal = minPrice(f, "meal") || 0, d = minPrice(f, "deposit"), r = [], parts = [];
      if (m) { var t = m + meal; parts.push(band(t, RULES.monthlyTotal)); r.push("월 생활비+식비 약 " + t + "만원부터"); }
      if (d) { parts.push(band(d, RULES.deposit)); r.push("보증금 " + (window.App ? App.money(d) : d + "만원") + "부터"); }
      out.cost = { score: parts.length ? clamp(parts.reduce(function (a, b) { return a + b; }, 0) / parts.length) : null, reasons: r };
    })();
    // 2) 식사 자유도·대체 환경
    (function () {
      var M = f.meal || {}, r = [], s = null;
      if (M.mandatory != null) {
        s = band(M.mandatory, RULES.mealMandatory);
        r.push(M.mandatory === 0 ? "의무식 없음" : "의무식 월 " + M.mandatory + "식");
      }
      if (M.kitchenInUnit) { s = (s || 1) + 1; r.push("객실 주방 있음"); }
      var alt = (M.alternatives || []).length;
      if (alt) { s = (s || 1) + (alt >= 2 ? 1 : 0.5); r.push("대체: " + M.alternatives.join(", ")); }
      out.meal = { score: s == null ? null : clamp(s), reasons: r };
    })();
    // 3) 의료·요양 (입점 병원, 간호, 종합병원 거리, 너싱홈, 요양 서비스)
    (function () {
      var D = f.medical || {}, C = f.care || {}, r = [], p = 0, known = false;
      if (D.inHouse) { p += 1.5; known = true; r.push("입점: " + D.inHouse); }
      if (D.nurse24 != null) { known = true; if (D.nurse24) { p += 0.5; r.push("간호사 24시간"); } }
      var g = D.generalHospital || {};
      if (g.minutes != null) { known = true; p += band(g.minutes, RULES.hospitalMinutes, "bonus"); r.push("종합병원" + (g.name && g.name.indexOf("{{") < 0 ? "(" + g.name + ")" : "") + " " + (g.distance || g.minutes + "분")); }
      if (C.nursingHome != null) { known = true; if (C.nursingHome) { p += RULES.care.nursingHome; r.push("단지 내 너싱홈"); } }
      if (C.inHouseCare != null) { known = true; if (C.inHouseCare) { p += RULES.care.inHouseCare; r.push("시설 내 요양 서비스"); } }
      var near = (C.nearby || []).filter(function (n) { return n.minutes != null && n.minutes <= RULES.care.nearbyMinutes; });
      if (near.length) { known = true; p += RULES.care.nearby; r.push("가까운 요양시설 " + near.length + "곳"); }
      out.medical = { score: known ? clamp(Math.max(1, p)) : null, reasons: r };
    })();
    // 4) 교통
    (function () {
      var T = f.transport || {}, r = [], p = 0, known = false;
      var sw = T.subway || {};
      if (sw.walkMinutes != null) { known = true; p += band(sw.walkMinutes, RULES.subwayWalk, "bonus"); r.push("역 도보 " + sw.walkMinutes + "분"); }
      var sh = T.shuttle || {};
      if (sh.available != null) { known = true; if (sh.available) { p += 2; r.push("셔틀 " + [sh.route, sh.freq].filter(Boolean).join(" · ")); } }
      if (T.busStop != null) { known = true; if (T.busStop) { p += 1; r.push("버스 정류장 가까움"); } }
      out.transport = { score: known ? clamp(Math.max(1, p)) : null, reasons: r };
    })();
    // 5) 녹지
    (function () {
      var G = f.green || {}, r = [], p = 0, known = false;
      if (G.garden != null) { known = true; if (G.garden) { p += 1.5; r.push("정원"); } }
      if (G.trail != null) { known = true; if (G.trail) { p += 1.5; r.push("산책로"); } }
      if (G.parkNearby) { known = true; p += 1; r.push("인접: " + G.parkNearby); }
      if (G.farm != null) { known = true; if (G.farm) { p += 1; r.push("텃밭"); } }
      out.green = { score: known ? clamp(Math.max(1, p)) : null, reasons: r };
    })();
    // 6) 시설·커뮤니티 (커뮤니티 시설 개수)
    (function () {
      var c = f.community || [], r = [], sc = null;
      if (c.length) {
        r.push(c.join(", ")); sc = 1;
        RULES.community.forEach(function (x) { if (c.length >= x[0] && x[1] > sc) sc = x[1]; });
      }
      if (f.scale && f.scale.households) r.push(f.scale.households + "세대 규모");
      out.community = { score: sc, reasons: r };
    })();
    return out;
  }

  /* ---------- SVG 그리기 ---------- */
  var COLORS = [
    { stroke: "#1d5c4a", fill: "rgba(29,92,74,.25)", dash: "" },
    { stroke: "#b4400b", fill: "rgba(180,64,11,.18)", dash: "8 5" },
    { stroke: "#0b57d0", fill: "rgba(11,87,208,.15)", dash: "2 4" }
  ];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /**
   * svg(facilities, opts) — facilities: 시설 1~3개 배열
   * opts: { size: 420, title: "", showScores: true, compact: false }
   */
  function svg(list, opts) {
    opts = opts || {};
    var W = opts.compact ? 420 : 560, R = opts.compact ? 105 : 150, top = opts.title ? 40 : 0;
    var cx = W / 2, cy = top + R + 58, H = cy + R + 66;
    var fs = opts.compact ? 20 : 19;
    function pt(i, v) { var a = -Math.PI / 2 + i * Math.PI / 3; return [cx + Math.cos(a) * R * v / 5, cy + Math.sin(a) * R * v / 5]; }
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" role="img" font-family="Pretendard, \'Noto Sans KR\', \'Malgun Gothic\', sans-serif">';
    s += '<rect width="100%" height="100%" fill="#fff"/>';
    if (opts.title) s += '<text x="' + cx + '" y="28" text-anchor="middle" font-size="20" font-weight="700" fill="#111">' + esc(opts.title) + "</text>";
    // 눈금 (1~5)
    for (var lv = 1; lv <= 5; lv++) {
      var ring = AXES.map(function (_, i) { return pt(i, lv).join(","); }).join(" ");
      s += '<polygon points="' + ring + '" fill="' + (lv % 2 ? "#faf8f4" : "#fff") + '" stroke="#d6d1c7" stroke-width="1"/>';
    }
    AXES.forEach(function (_, i) { var p = pt(i, 5); s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#d6d1c7"/>'; });
    // 데이터
    var scored = list.map(function (f) { return score(f); });
    scored.forEach(function (sc, k) {
      var c = COLORS[k % COLORS.length];
      var pts = AXES.map(function (a, i) { return pt(i, sc[a.key].score || 0).join(","); }).join(" ");
      s += '<polygon points="' + pts + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="3" stroke-linejoin="round"' + (c.dash ? ' stroke-dasharray="' + c.dash + '"' : "") + "/>";
      AXES.forEach(function (a, i) { var p = pt(i, sc[a.key].score || 0); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + c.stroke + '"/>'; });
    });
    // 축 이름 + 점수(1곳일 때)
    AXES.forEach(function (a, i) {
      var p = pt(i, 5), ang = -Math.PI / 2 + i * Math.PI / 3;
      var lx = p[0] + Math.cos(ang) * 22, ly = p[1] + Math.sin(ang) * 22;
      var anchor = Math.abs(Math.cos(ang)) < .2 ? "middle" : (Math.cos(ang) > 0 ? "start" : "end");
      var dy = Math.sin(ang) < -.5 ? -8 : (Math.sin(ang) > .5 ? 14 : 0);
      s += '<text x="' + lx + '" y="' + (ly + dy) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="700" fill="#111">' + (opts.compact ? a.short : a.label) + "</text>";
      if (list.length === 1 && opts.showScores !== false) {
        var v = scored[0][a.key].score;
        s += '<text x="' + lx + '" y="' + (ly + dy + fs + 3) + '" text-anchor="' + anchor + '" font-size="' + (fs - 1) + '" fill="' + (v == null ? "#444" : "#1d5c4a") + '" font-weight="700">' + (v == null ? "정보 부족" : v + " / 5") + "</text>";
      }
    });
    s += "</svg>";
    return s;
  }

  /** 접근성용 텍스트 요약 */
  function summary(f) {
    var sc = score(f);
    return AXES.map(function (a) { var v = sc[a.key].score; return a.label + " " + (v == null ? "정보 부족" : v + "점"); }).join(", ");
  }

  /** SVG 문자열 → PNG 파일 저장 (가족에게 보내기 좋게). w,h = SVG의 viewBox 크기 */
  function downloadPng(svgString, filename, w, h) {
    var m = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(svgString);
    w = w || (m ? +m[1] : 460); h = h || (m ? +m[2] : 460);
    var scale = w < 800 ? 2 : 1, img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = w * scale; c.height = h * scale;
      var ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      var jpg = /\.jpe?g$/i.test(filename || ""), type = jpg ? "image/jpeg" : "image/png";
      // 실버타운연구소 안드로이드 앱: 앱이 사진첩에 바로 저장
      if (window.STApp && window.STApp.saveImage) { try { window.STApp.saveImage(c.toDataURL(type, 0.92), filename || (jpg ? "silvertown.jpg" : "silvertown.png")); return; } catch (e) {} }
      // 카카오톡·네이버 등 앱 안 브라우저는 파일 저장이 막혀 있어, 사진을 크게 띄워 길게 눌러 저장하도록 안내
      if (/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp/i.test(navigator.userAgent || "")) {
        var ov = document.createElement("div");
        ov.setAttribute("style", "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1rem;gap:.875rem");
        ov.innerHTML = '<p style="color:#fff;font-size:1.125rem;font-weight:800;text-align:center;margin:0">사진을 <u>길게 눌러</u> "이미지 저장"을 선택하세요</p>' +
          '<img alt="요약 카드" style="max-width:100%;max-height:72vh;border-radius:.75rem;background:#fff" src="' + c.toDataURL(type, 0.92) + '">' +
          '<button type="button" style="font-size:1.0625rem;font-weight:800;padding:.75rem 2rem;border-radius:999px;border:0;background:#f2cf73;color:#123d31">닫기</button>';
        ov.addEventListener("click", function (e) { if (e.target === ov || e.target.tagName === "BUTTON") ov.remove(); });
        document.body.appendChild(ov); return;
      }
      c.toBlob(function (blob) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename || (jpg ? "silvertown.jpg" : "silvertown.png");
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
      }, type, 0.92);
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString.replace("<svg ", '<svg width="' + w + '" height="' + h + '" '));
  }

  window.Hex = { AXES: AXES, RULES: RULES, COLORS: COLORS, score: score, svg: svg, summary: summary, downloadPng: downloadPng };
})();
