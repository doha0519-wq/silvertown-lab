/* =========================================================================
   실버타운 목록 (list.html) — 필터·정렬·비교
   필터 항목은 js/data.js(지역·가격대·입지·규모)와 js/facilities.js 데이터로 자동 생성됩니다.
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("list-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, F = A.FACILITIES, esc = A.esc;

    // 추가 조건 (예/아니오형)
    var EXTRA = [
      { value: "medical", label: "의료 특화형", test: function (f) { return (f.category || []).indexOf("의료특화형") > -1; } },
      { value: "care",    label: "너싱홈·요양 서비스", test: function (f) { return f.care && (f.care.nursingHome || f.care.inHouseCare); } },
      { value: "trial",   label: "체험 입주 가능", test: function (f) { return f.trial && f.trial.available; } },
      { value: "meal",    label: "식사 체험 가능", test: function (f) { return f.mealTrial && f.mealTrial.available; } },
      { value: "nomeal",  label: "의무식 30식 이하", test: function (f) { return f.meal && f.meal.mandatory != null && f.meal.mandatory <= 30; } },
      { value: "shuttle", label: "셔틀버스 운행", test: function (f) { return f.transport && f.transport.shuttle && f.transport.shuttle.available; } },
      { value: "planned", label: "개원 예정지", test: function (f) { return A.isPlanned(f); } },
      { value: "open", label: "운영 중", test: function (f) { return !A.isPlanned(f); } }
    ].concat(window.NOL ? window.NOL.EXTRA : []);
    var groups = A.filterGroups().concat([{ param: "x", title: "추가 조건", options: EXTRA }]);
    var SORTS = [
      { value: "rec", label: "기본순" },
      { value: "dep", label: "보증금 낮은 순" },
      { value: "mon", label: "월 생활비 낮은 순" }
    ];

    // URL → 상태
    var p = new URLSearchParams(location.search), state = {};
    groups.forEach(function (g) { state[g.param] = (p.get(g.param) || "").split(",").filter(Boolean); });
    if (p.get("cat") === "의료특화형" && state.x.indexOf("medical") < 0) state.x.push("medical");
    state.sort = p.get("sort") || "rec";
    state.q = (p.get("q") || "").trim();   // 머리 검색창에서 넘어온 낱말
    var THEMES = window.NOL ? window.NOL.THEMES : [];
    var compare = [];

    function writeUrl() {
      var q = new URLSearchParams();
      groups.forEach(function (g) { if (state[g.param].length) q.set(g.param, state[g.param].join(",")); });
      if (state.q) q.set("q", state.q);
      if (state.sort !== "rec") q.set("sort", state.sort);
      history.replaceState(null, "", A.route("list.html") + (q.toString() ? "?" + q : "") + location.hash);
    }

    /* 테마 칩: 지금 조건이 테마와 똑같을 때만 켜짐 */
    function curTheme() {
      var used = groups.filter(function (g) { return state[g.param].length; });
      return THEMES.filter(function (t) { var k = Object.keys(t.q); return used.length === k.length && k.every(function (x) { return state[x].slice().sort().join() === t.q[x].slice().sort().join(); }); })[0];
    }
    function titleOf() {
      var t = curTheme(), one = groups.reduce(function (n, g) { return n + state[g.param].length; }, 0) === 1;
      if (state.q) return "‘" + state.q + "’ 찾은 결과";
      if (t) return t.desc;
      if (one && state.region.length) return state.region[0] + " 실버타운";
      if (one && state.loc.length) return state.loc[0] + " 실버타운";
      return "실버타운 찾아보기";
    }

    root.innerHTML =
      '<div class="container nlist"><h1 id="list-title"></h1>' +
        '<div class="nchips nthemes" role="group" aria-label="테마">' + '<button type="button" class="nchip" data-th="">전체</button>' + THEMES.map(function (t) { return '<button type="button" class="nchip" data-th="' + t.key + '">' + window.STICO(t.icon) + esc(t.label) + "</button>"; }).join("") + "</div>" +
        '<div class="nlist-b"><p class="result-count" id="count" aria-live="polite"></p><div class="nlist-o"><button type="button" class="nbtn nfil" aria-expanded="false" aria-controls="filters">조건 고르기<i hidden></i></button>' +
          '<label><span class="sr-only">정렬</span><select class="select" id="nsort">' + SORTS.map(function (s) { return '<option value="' + s.value + '"' + (state.sort === s.value ? " selected" : "") + ">" + esc(s.label) + "</option>"; }).join("") + "</select></label></div></div>" +
        '<form class="filters" id="filters" aria-label="찾기 조건" onsubmit="return false" hidden>' +
          groups.map(function (g) {
            return '<fieldset class="filter-group"><legend class="fg-title">' + esc(g.title) + '</legend><div class="chips">' +
              g.options.map(function (o) {
                var id = "fl-" + g.param + "-" + o.value;
                return '<span><input class="chip-input" type="checkbox" id="' + esc(id) + '" data-param="' + g.param + '" value="' + esc(o.value) + '"><label class="chip" for="' + esc(id) + '">' + esc(o.label) + "</label></span>";
              }).join("") + "</div></fieldset>";
          }).join("") +
          '<div class="filters-foot"><button type="button" class="nbtn" id="reset">조건 모두 지우기</button><button type="button" class="nbtn nbtn--dark" id="fdone">결과 보기</button></div>' +
        "</form>" +
        (SITE.showHexagon !== false ? '<p class="hint" style="margin-bottom:1rem">카드의 육각형은 비용·식사·의료요양·교통·녹지·시설 6가지를 한눈에 비교하는 그림입니다. 바깥쪽일수록 해당 항목이 좋습니다. ' +
          '<a href="#hex-rules" class="link-u" style="min-height:auto">점수 기준 보기</a></p>' : "") +
        '<div class="card-grid" id="results"></div>' +
        (SITE.showHexagon !== false ? '<div class="box" id="hex-rules" style="margin-top:3rem"><h2 style="font-size:var(--fs-h3);margin-bottom:.75rem">육각형 점수는 이렇게 계산합니다</h2>' + rulesHtml() + "</div>" : "") +
      "</div>" +
      '<div class="compare-bar" id="compare-bar" hidden><span id="compare-text"></span><button type="button" class="btn btn--fill" id="compare-open">비교 보기</button><button type="button" class="btn" id="compare-clear">비우기</button></div>' +
      '<div class="modal" id="compare-modal" hidden role="dialog" aria-modal="true" aria-labelledby="compare-title"><div class="modal-panel"><div class="modal-head"><h2 id="compare-title">실버타운 비교</h2><button type="button" class="close-btn" data-close>닫기 ✕</button></div><div id="compare-body"></div></div></div>';

    var form = root.querySelector("#filters");
    form.addEventListener("change", function (e) {
      var t = e.target; if (!t.dataset.param) return;
      var arr = state[t.dataset.param], i = arr.indexOf(t.value);
      if (t.checked && i < 0) arr.push(t.value); if (!t.checked && i > -1) arr.splice(i, 1);
      render();
    });
    var fil = root.querySelector(".nfil");
    function openF(on) { form.hidden = !on; fil.setAttribute("aria-expanded", on ? "true" : "false"); }
    fil.addEventListener("click", function () { openF(form.hidden); });
    root.querySelector("#fdone").addEventListener("click", function () { openF(false); scrollTo({ top: 0 }); });
    function clearAll() { groups.forEach(function (g) { state[g.param] = []; }); state.q = ""; var si = document.querySelector('.nh-s input[name="q"]'); if (si) si.value = ""; }
    root.querySelector("#reset").addEventListener("click", function () { clearAll(); render(); });
    root.querySelector(".nthemes").addEventListener("click", function (e) {
      var b = e.target.closest("[data-th]"); if (!b) return; clearAll();
      var t = THEMES.filter(function (x) { return x.key === b.dataset.th; })[0];
      if (t) Object.keys(t.q).forEach(function (k) { state[k] = t.q[k].slice(); });
      render();
    });
    root.querySelector("#nsort").addEventListener("change", function () { state.sort = this.value; render(); });

    function filtered() {
      var list = (state.q ? A.ALL : F).filter(function (f) {   // 이름으로 찾을 때는 지방까지
        if (!A.matches(f, state)) return false;
        if (state.q && window.NOL && !window.NOL.qMatch(f, state.q)) return false;
        return state.x.every(function (k) { var e = EXTRA.filter(function (x) { return x.value === k; })[0]; return !e || e.test(f); });
      });
      var key = state.sort === "dep" ? "deposit" : state.sort === "mon" ? "monthly" : null;
      list.sort(function (a, b) {
        if (!key) { var r = A.badgeRank(a) - A.badgeRank(b); return r || (b.featured ? 1 : 0) - (a.featured ? 1 : 0); }   // 추천순: 추천+신규 → 추천 → 신규
        var x = A.minOf(a, key) || Infinity, y = A.minOf(b, key) || Infinity; return x - y;
      });
      return list;
    }

    function render() {
      writeUrl();
      var list = filtered(), box = root.querySelector("#results"), t = curTheme(), n = groups.reduce(function (a, g) { return a + state[g.param].length; }, 0);
      root.querySelector("#list-title").textContent = titleOf();
      root.querySelector("#count").innerHTML = "<b>" + list.length + "곳</b>";
      form.querySelectorAll("[data-param]").forEach(function (i) { i.checked = state[i.dataset.param].indexOf(i.value) > -1; });
      root.querySelectorAll("[data-th]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.th ? !!t && t.key === b.dataset.th && !state.q : !n && !state.q); });
      var fi = fil.querySelector("i"); fi.hidden = !n; fi.textContent = n || "";
      if (!list.length) {
        var q = new URLSearchParams({ type: "consult" });
        ["region", "dep", "mon", "loc", "size", "type"].forEach(function (k) { if (state[k].length) q.set(k, state[k].join(",")); });
        box.innerHTML = '<div class="empty" style="grid-column:1/-1"><h2>조건에 맞는 곳을 상담사가 찾아 드릴게요</h2>' +
          "<p>지금 등록된 곳 중에는 없지만, 고르신 조건을 그대로 상담사에게 전달해 맞는 곳을 알아봐 드립니다.</p>" +
          '<div class="btn-row" style="justify-content:center"><a class="btn btn--fill btn--lg" href="apply.html?' + q + '">이 조건으로 상담 신청</a>' +
          '<a class="btn btn--call btn--lg" href="' + A.telHref(SITE.contact.phone) + '">' + window.STICO("📞") + ' ' + esc(SITE.contact.phone) + "</a></div></div>";
      } else {
        box.innerHTML = list.map(function (f) { return A.facilityCard(f, { compare: true }); }).join("");
        box.querySelectorAll("[data-compare]").forEach(function (c) { c.checked = compare.indexOf(c.value) > -1; });
      }
    }

    // 비교하기 (최대 3곳)
    root.addEventListener("change", function (e) {
      var c = e.target; if (!c.matches("[data-compare]")) return;
      var i = compare.indexOf(c.value);
      if (c.checked) {
        if (compare.length >= 3) { c.checked = false; root.querySelector("#compare-text").textContent = "비교는 최대 3곳까지 담을 수 있어요"; return; }
        if (i < 0) compare.push(c.value);
      } else if (i > -1) compare.splice(i, 1);
      updateBar();
    });
    function updateBar() {
      var bar = root.querySelector("#compare-bar");
      bar.hidden = !compare.length;
      root.querySelector("#compare-text").textContent = "비교함 " + compare.length + " / 3";
      root.querySelector("#compare-open").disabled = compare.length < 2;
    }
    root.querySelector("#compare-clear").addEventListener("click", function () {
      compare = []; root.querySelectorAll("[data-compare]").forEach(function (c) { c.checked = false; }); updateBar();
    });
    var modal = root.querySelector("#compare-modal"), lastFocus = null;
    root.querySelector("#compare-open").addEventListener("click", function () {
      lastFocus = document.activeElement;
      root.querySelector("#compare-body").innerHTML = compareHtml(compare.map(A.getFacility));
      modal.hidden = false; modal.querySelector("[data-close]").focus();
    });
    function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
    modal.addEventListener("click", function (e) { if (e.target === modal || e.target.closest("[data-close]")) closeModal(); });
    modal.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

    function compareHtml(list) {
      function yn(v, y, n) { return v == null ? A.statusHtml("확인중") : (v ? y || "있음" : n || "없음"); }
      var rows = [
        ["계약 유형", function (f) { return '<span class="type-badge type-badge--' + esc(f.type) + '">' + esc(f.type) + "</span>"; }],
        ["입지", function (f) { return esc(f.locationType || "") + "<br>" + esc(f.region + " " + (f.district || "")); }],
        ["규모", function (f) { return A.households(f) ? A.households(f) + "세대" : A.statusHtml("확인중"); }],
        ["완공·개원", function (f) { return esc(A.bldg(f).when) || A.statusHtml("확인중"); }],
        ["건설사", function (f) { return esc(A.bldg(f).builder) || A.statusHtml("확인중"); }],
        ["시행사", function (f) { return esc(A.bldg(f).developer) || A.statusHtml("확인중"); }],
        [A.term("보증금"), function (f) { return A.priceFrom(f, "deposit"); }],
        [A.term("월 생활비"), function (f) { return A.priceFrom(f, "monthly") + A.costNote(f); }],
        [A.term("식비"), function (f) { return A.priceFrom(f, "meal"); }],
        ["의무식", function (f) { var m = f.meal || {}; if (m.mandatoryWon && !m.mandatory) return A.mealLabel(f) + "<br><small>" + A.mealPer(f) + "</small>"; return m.mandatory == null ? A.statusHtml("확인중") : m.mandatory === 0 ? "없음" : "월 " + m.mandatory + "식" + (A.mealPer(f) ? "<br><small>" + A.mealPer(f) + "</small>" : ""); }],
        ["입점 병원", function (f) { return f.medical && f.medical.inHouse ? esc(f.medical.inHouse) : "없음 또는 확인 중"; }],
        ["종합병원", function (f) { var g = (f.medical || {}).generalHospital || {}; return g.distance ? esc(g.distance) : A.statusHtml("확인중"); }],
        ["너싱홈", function (f) { return yn((f.care || {}).nursingHome); }],
        ["요양 서비스", function (f) { return yn((f.care || {}).inHouseCare, "시설 내 가능", "시설 내 없음"); }],
        ["셔틀버스", function (f) { var s = ((f.transport || {}).shuttle) || {}; return yn(s.available, "운행 " + esc([s.route, s.freq].filter(Boolean).join(" · ")), "없음"); }],
        ["입주 조건", function (f) { var e = f.eligibility || {}; return esc((e.minAge ? "만 " + e.minAge + (e.maxAge ? "~" + e.maxAge + "세" : "세 이상") + (e.ageNote ? " (" + e.ageNote + ")" : "") : "") + (e.couple ? " · 부부 가능" : "") + (e.pet ? " · 반려동물 가능" : "")); }],
        [A.term("전세권", "전세권 설정등기"), function (f) { return A.statusHtml(((f.deposit || {}).leaseRight || {}).status); }],
        ["운영사", function (f) { var o = (f.entities || {}).operator; return o ? esc(o) : A.statusHtml("확인중"); }]
      ];
      var legend = '<div class="hex-legend">' + list.map(function (f, i) { var c = Hex.COLORS[i]; return '<span><i style="border-color:' + c.stroke + ";border-top-style:" + (c.dash ? (i === 1 ? "dashed" : "dotted") : "solid") + '"></i>' + esc(f.name) + "</span>"; }).join("") + "</div>";
      return (SITE.showHexagon !== false ? '<div class="compare-hexes"><div>' + Hex.svg(list, {}) + "</div><div>" + legend +
        '<p class="hint">선 모양(실선·긴 점선·짧은 점선)으로도 구분됩니다. 바깥쪽일수록 해당 항목이 좋습니다.</p></div></div>' : "") +
        '<div class="table-wrap"><table class="table compare-table"><thead><tr><th scope="col">항목</th>' +
        list.map(function (f) { return '<th scope="col"><a href="' + A.detailUrl(f) + '">' + esc(f.name) + "</a></th>"; }).join("") + "</tr></thead><tbody>" +
        rows.map(function (r) { return '<tr><th scope="row">' + r[0] + "</th>" + list.map(function (f) { return "<td>" + r[1](f) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div>" +
        '<div class="btn-row" style="margin-top:1.25rem">' + list.map(function (f) { return '<a class="btn btn--fill" href="apply.html?type=consult&id=' + encodeURIComponent(f.id) + '">' + esc(f.name) + " 상담</a>"; }).join("") + "</div>";
    }

    render();
    updateBar();
    var on = root.querySelector('.nthemes [aria-pressed="true"]'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 16;
  });

  /* 점수 기준 설명 (hexagon.js RULES 기준) */
  function rulesHtml() {
    var R = window.Hex.RULES;
    function t(tab, unit, below) { return tab.map(function (x) { return x[0] + unit + " " + (below ? "이하" : "이상") + " " + x[1] + "점"; }).join(", "); }
    return '<ul class="num-list">' +
      "<li><b>비용 부담</b> — 월 생활비+식비(" + t(R.monthlyTotal, "만원", true) + ")와 보증금(" + t(R.deposit, "만원", true) + ") 점수의 평균. 비용이 낮을수록 높습니다.</li>" +
      "<li><b>식사 자유도</b> — 의무식이 적을수록(" + t(R.mealMandatory, "식", true) + "), 객실 주방(+1)·식사 대체 수단(식당가·배달 등, +0.5~1)이 있을수록 높습니다.</li>" +
      "<li><b>의료·요양</b> — 단지 내 입점 병원(+1.5), 간호사 24시간(+0.5), 종합병원 거리(10분 이내 +1.5, 20분 이내 +1), 단지 내 너싱홈(+" + R.care.nursingHome + "), 시설 내 요양 서비스(+" + R.care.inHouseCare + "), " + R.care.nearbyMinutes + "분 이내 요양시설(+" + R.care.nearby + ").</li>" +
      "<li><b>교통 편의</b> — 역 도보 10분 이내(+2)·20분 이내(+1), 셔틀버스(+2), 버스 정류장(+1).</li>" +
      "<li><b>녹지·자연</b> — 정원(+1.5), 산책로(+1.5), 인접 공원·산·바다(+1), 텃밭(+1).</li>" +
      "<li><b>시설·커뮤니티</b> — 커뮤니티 시설 수(" + t(R.community, "개", false) + ").</li>" +
      "</ul><p class=\"hint\" style=\"margin-top:1rem\">모든 점수는 1~5점이며, 시설이 공개한 자료로 자동 계산합니다. 정보가 없는 항목은 '정보 부족'으로 표시됩니다. 시설의 안전성·품질을 판정하는 점수가 아니며, 보증금 안전 항목은 점수에 넣지 않습니다.</p>";
  }
})();
