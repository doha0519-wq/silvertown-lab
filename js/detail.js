/* =========================================================================
   실버타운 상세 (detail.html?id=시설ID)
   모든 내용은 js/facilities.js 데이터로 자동 생성됩니다.
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("detail-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, esc = A.esc, term = A.term, st = A.statusHtml;
    var id = A.qs("id") || document.body.getAttribute("data-fid"), f = id ? A.getFacility(id) : null;
    if (!f) {
      root.innerHTML = '<div class="container section"><div class="empty"><h1 style="font-size:var(--fs-h2)">실버타운을 찾을 수 없습니다</h1>' +
        "<p>주소가 바뀌었거나 정보가 내려갔을 수 있습니다.</p>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn--fill btn--lg" href="list.html">실버타운 목록 보기</a>' +
        '<a class="btn btn--call btn--lg" href="' + A.telHref(SITE.contact.phone) + '">📞 ' + esc(SITE.contact.phone) + "</a></div></div></div>";
      return;
    }
    if (!document.body.getAttribute("data-fid")) document.title = f.name + " 실버타운 | 보증금·월 생활비·입주 조건 - " + SITE.brand.name; // 정적 페이지는 검색용 제목 유지

    var phone = SITE.contact.phone; // 문의 전화는 항상 대표번호 (시설 자체 번호는 쓰지 않음)
    var applyBase = "apply.html?id=" + encodeURIComponent(f.id) + "&type=";
    var applyBtns = [
      { type: "visit", label: "🏠 방문 상담 신청", show: true },
      { type: "trial", label: "🛏 체험 입주 신청", show: !(f.trial && f.trial.available === false) },
      { type: "meal", label: "🍚 식사 체험 신청", show: !(f.mealTrial && f.mealTrial.available === false) },
      { type: "consult", label: "✍ 상담 신청", show: true }
    ].filter(function (b) { return b.show; });
    function applyHtml() {
      return '<div class="apply4">' + applyBtns.map(function (b, i) {
        return '<a class="btn ' + (i === applyBtns.length - 1 ? "btn--fill" : "") + '" href="' + applyBase + b.type + '">' + b.label + "</a>";
      }).join("") + "</div>";
    }
    function joinNote(main, extra) { if (!extra) return main; return main.indexOf("status--pending") > -1 ? main + note(extra) : main + " · " + extra; }
    function cell(c) { // " · " 로 나눈 덩어리 단위로 줄바꿈 (점이 줄 맨 앞에 오지 않게)
      return String(c).split(" · ").map(function (seg) { // "최소 ~ 최대", "전용 / 공급" 처럼 다른 값은 값 단위로만 줄바꿈
        return seg.replace(/ (~|\/) /g, " $1\u0001").split("\u0001").map(function (pc) { return pc.length <= 16 ? '<span class="nw">' + esc(pc) + "</span>" : A.nw(esc(pc)); }).join(" ");
      }).join('<span class="sep"> · </span>');
    }
    function tables(list) { // [{title, head[], rows[][], notes[], groupFirst}] → 보기 쉬운 표 (긴 표는 접기)
      return (list || []).map(function (t, ti) {
        var g = !!t.groupFirst, head = g ? (t.head || []).slice(1) : (t.head || []), LIM = 8, n = 0, prev = null;
        var body = (t.rows || []).map(function (r) {
          var cells = g ? r.slice(1) : r, out = "";
          if (g && r[0] && r[0] !== prev) out += '<tr class="ptable-grp"><th colspan="' + cells.length + '" scope="rowgroup">' + esc(r[0]) + "</th></tr>";
          if (g) prev = r[0];
          n++;
          return out + '<tr' + (!g && n > LIM ? ' class="ptable-more"' : "") + ">" + cells.map(function (c, i) { var lb = g ? ' data-label="' + esc(head[i] || "") + '"' : ""; var hl = String(head[i] || ""), k = hl.indexOf(" ("), v = g ? '<span class="cl" aria-hidden="true">' + (k > 0 ? esc(hl.slice(0, k)) + "<small>" + esc(hl.slice(k + 1)) + "</small>" : esc(hl)) + '</span><span class="cv">' + cell(c) + "</span>" : null; return i ? "<td" + lb + ">" + (v || cell(c)) + "</td>" : '<th scope="row"' + lb + ">" + (v || esc(c)) + "</th>"; }).join("") + "</tr>";
        }).join("");
        var more = !g && n > LIM;
        return '<div class="ptable' + (more ? " is-folded" : "") + '"><h3 class="ptable-title">' + esc(t.title || "") + '</h3><div class="table-wrap"><table class="table table--price' + (g ? " table--grp table--c" + head.length : "") + '"><thead><tr>' +
          head.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + body + "</tbody></table></div>" +
          (more ? '<button type="button" class="btn ptable-toggle" data-ptoggle aria-expanded="false">▼ 전체 ' + n + "개 타입 보기</button>" : "") +
          ((t.notes || []).length ? '<ul class="ptable-notes">' + t.notes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
      }).join("");
    }
    function menuBtn(cls) { // 식단표 버튼 (누르면 큰 화면으로 보기)
      var mn = (f.meal || {}).menu; if (!mn || !mn.img) return "";
      return '<button type="button" class="mm-btn ' + cls + '" data-menu-open aria-haspopup="dialog"><span aria-hidden="true">🍽️</span> ' + esc(mn.label || "식단표") + ' 보기<span class="mb-arr" aria-hidden="true">›</span></button>';
    }
    function progBtn(cls) { // 월간 프로그램표 버튼 (식단표와 같은 큰 화면 보기)
      var pg = f.program; if (!pg || !pg.img) return "";
      return '<button type="button" class="mm-btn mm-prog ' + cls + '" data-menu-open="program" aria-haspopup="dialog"><span aria-hidden="true">🎨</span> ' + esc(pg.label || "프로그램") + ' 보기<span class="mb-arr" aria-hidden="true">›</span></button>';
    }
    function promoBtn(cls) { // 입주 프로모션 버튼 (누르면 혜택 보기 + 상담 연결)
      var pr = f.promo; if (!pr) return "";
      return '<button type="button" class="pm-btn ' + cls + '" data-promo-open aria-haspopup="dialog"><span class="pm-ico" aria-hidden="true">🎁</span><span class="pm-tx"><b>' + esc(pr.label || "프로모션") + '</b><small>' + (cls === "pm-aside" ? "혜택 보기 · 상담 연결" : esc(pr.lead || "") + " · 혜택 보기") + '</small></span><span class="mb-arr" aria-hidden="true">›</span></button>';
    }
    function quickChips() { // 핵심 체크: 의무식 · 체험숙박 · 너싱홈 · 계약
      var m = f.meal || {}, tl = f.trial || {}, c = f.care || {};
      var items = [
        ["🍚", "의무식", m.mandatoryWon && !m.mandatory ? [A.mealLabel(f) + (A.mealPer(f) ? " · " + A.mealPer(f) : ""), "q-info"] : m.mandatory == null ? (A.mealPer(f) ? ["횟수 확인 중 · " + A.mealPer(f), "q-info"] : ["확인 중", "q-na"]) : m.mandatory === 0 ? ["자율 선택식", "q-yes"] : [A.mealLabel(f) + (A.mealPer(f) ? " · " + A.mealPer(f) : ""), "q-info"]],
        ["🛏", "체험숙박", tl.available ? ["가능", "q-yes"] : tl.available === false ? ["운영 안 함", "q-no"] : ["상담 시 확인", "q-na"]],
        ["🏥", "너싱홈·요양", c.nursingHome ? ["단지 내 운영", "q-yes"] : c.inHouseCare ? ["시설 내 요양 연계", "q-info"] : (c.nearby || []).length ? ["인근 연계", "q-info"] : c.nursingHome === false ? ["단지 내 없음", "q-no"] : ["확인 중", "q-na"]],
        ["📄", "계약", [A.typeLabel(f), "q-info"]]
      ];
      return '<ul class="qchips" aria-label="핵심 체크">' + items.map(function (it) { return '<li class="qchip ' + it[2][1] + '"><span class="qc-ico" aria-hidden="true">' + it[0] + '</span><span class="qc-k">' + it[1] + '</span><b class="qc-v">' + esc(it[2][0]) + "</b>" + (it[1] === "의무식" ? menuBtn("qc-menu") : "") + "</li>"; }).join("") + "</ul>";
    }
    if (!window.__ptoggle) { window.__ptoggle = 1; document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-ptoggle]"); if (!b) return;
      var box = b.closest(".ptable"), open = box.classList.toggle("is-open");
      b.setAttribute("aria-expanded", open ? "true" : "false"); b.textContent = open ? "▲ 접기" : b.textContent.replace("▲ 접기", "").replace(/^▼ /, "▼ ");
      if (!open) b.textContent = "▼ 전체 " + box.querySelectorAll("tbody tr").length + "개 타입 보기";
    }); }
    function note(h) { return h ? '<span class="dd-note">' + h + "</span>" : ""; }  // 상태 표시 아래 줄에 붙는 설명
    function yn(v, y, n) { return v == null ? st("확인중") : esc(v ? (y || "있음") : (n || "없음")); }
    function val(v, suffix) { return v == null || v === "" || String(v).indexOf("{{") > -1 ? st("확인중") : esc(v) + (suffix || ""); }
    function minNum(k) { return A.minOf(f, k); }

    /* ---------- 사진 (실제 사진 + AI 생성 이미지) ---------- */
    var pics = (f.images || []).map(function (i) { return { src: i.src, alt: i.alt, ai: false }; })
      .concat((f.aiImages || []).map(function (i) { return { src: i.src, alt: i.alt, ai: true }; }));
    if (!pics.length) pics = [{ src: "", alt: f.name + " 사진 준비 중", ai: false }];

    /* ---------- 요약 인포그래픽 (데이터로 자동 생성, 이미지 저장 가능) ---------- */
    function cardData() { // 요약 카드에 들어갈 값 (화면용·이미지용 공통)
      function clean(s) { return s && String(s).indexOf("{{") < 0 ? s : ""; }
      var m = f.meal || {}, med = f.medical || {}, g = med.generalHospital || {}, c = f.care || {}, tr = f.transport || {}, gr = f.green || {};
      var keys = [
        ["보증금", minNum("deposit") ? A.money(minNum("deposit")) + "~" : "문의"],
        ["월 생활비", minNum("monthly") ? "월 " + minNum("monthly") + "만원~" : "문의"],
        ["의무식", m.mandatoryWon && !m.mandatory ? A.mealLabel(f) + " (" + A.mealPer(f) + ")" : m.mandatory == null ? "확인 중" : m.mandatory === 0 ? "없음" : "월 " + m.mandatory + "식" + (A.mealPer(f) ? " (" + A.mealPer(f) + ")" : "")],
        ["규모", A.households(f) ? A.households(f) + "세대" : "확인 중"]
      ];
      var rows = [
        ["🏥 입점 병원", clean(med.inHouse) || (med.inHouse === "" ? "없음" : "확인 중")],
        ["🚑 종합병원", clean(g.name) ? g.name + (g.distance ? " · " + g.distance : "") : g.distance || "확인 중"],
        ["🛏 너싱홈·요양", c.nursingHome ? "단지 내 너싱홈" : c.inHouseCare ? "시설 내 요양 서비스" : (c.nearby || []).length ? "근처 요양시설 " + c.nearby.length + "곳" : (c.nursingHome === false ? "단지 내 없음" : "확인 중")],
        ["🚌 교통", [tr.subway && tr.subway.walkMinutes != null ? "역 도보 " + tr.subway.walkMinutes + "분" : tr.subway && tr.subway.name && !/^도보권 역 없음/.test(tr.subway.name) ? tr.subway.name.split(" · ")[0] : "", tr.shuttle && tr.shuttle.available ? "셔틀 운행" : ""].filter(Boolean).join(" · ") || "확인 중"],
        ["🌳 녹지", [gr.garden ? "정원" : "", gr.trail ? "산책로" : "", clean(gr.parkNearby)].filter(Boolean).join(" · ") || "확인 중"],
        ["🏊 커뮤니티", (f.community || []).slice(0, 5).join(" · ") || "확인 중"]
      ];
      return { keys: keys, rows: rows };
    }
    function infoHtml() { // 화면용 요약 카드: 실제 글자로 크게 (휴대폰에서도 잘 보이게)
      var cd = cardData();
      return '<div class="icard"><div class="icard-head"><div class="icard-tags"><span>' + esc(A.typeLabel(f)) + "</span>" + (f.locationType ? "<span>" + esc(f.locationType) + "</span>" : "") +
        '</div><b class="icard-name">' + esc(f.name) + '</b><span class="icard-loc">' + esc(f.region + " " + (f.district || "")) + "</span></div>" +
        '<dl class="icard-keys">' + cd.keys.map(function (k) { return "<div><dt>" + esc(k[0]) + "</dt><dd>" + A.nw(esc(k[1])) + "</dd></div>"; }).join("") + "</dl>" +
        '<dl class="icard-rows">' + cd.rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>" +
        '<p class="icard-foot"><b>' + esc(SITE.brand.name) + " · 상담 " + esc(SITE.contact.phone) + "</b><span>확인일 " + esc(f.updatedAt || "") + " 기준 · 비용과 조건은 바뀔 수 있으니 계약 전 꼭 확인하세요.</span></p></div>";
    }
    function infographic() {
      var W = 1080, H = 1350, sc = Hex.score(f);
      function t(x, y, txt, size, weight, color, anchor) {
        return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + (weight || 400) + '" fill="' + (color || "#111") + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(txt) + "</text>";
      }
      function cut(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
      function clean(s) { return s && String(s).indexOf("{{") < 0 ? s : ""; }
      var cd = cardData(), keys = cd.keys, rows = cd.rows;
      var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" font-family="Pretendard, \'Noto Sans KR\', \'Malgun Gothic\', sans-serif" role="img" aria-label="' + esc(f.name + " 요약 카드: " + Hex.summary(f)) + '">';
      s += '<rect width="100%" height="100%" fill="#fff"/><rect width="100%" height="230" fill="#1d5c4a"/>';
      s += '<rect x="60" y="52" rx="10" width="' + (f.type.length * 34 + 40) + '" height="56" fill="#fff"/>' + t(80, 92, f.type, 32, 800, "#1d5c4a");
      if (f.locationType) s += '<rect x="' + (f.type.length * 34 + 116) + '" y="52" rx="10" width="' + (f.locationType.length * 34 + 40) + '" height="56" fill="none" stroke="#fff" stroke-width="3"/>' + t(f.type.length * 34 + 136, 92, f.locationType, 32, 700, "#fff");
      s += f.name.length > 14 ? t(60, 178, cut(f.name, 22), 48, 900, "#fff") : t(60, 182, f.name, 62, 900, "#fff");
      s += t(1020, 92, cut(f.region + " " + (f.district || ""), 12), 30, 500, "#e4efea", "end");
      keys.forEach(function (k, i) {
        var x = 60 + (i % 2) * 490, y = 270 + Math.floor(i / 2) * 130;
        y = 262 + Math.floor(i / 2) * 158;
        s += '<rect x="' + x + '" y="' + y + '" width="470" height="140" rx="18" fill="#f5f3ee"/>' + t(x + 30, y + 50, k[0], 34, 700, "#333") + t(x + 30, y + 112, cut(k[1], 13), 52, 900, "#123d31");
      });
      var showHex = SITE.showHexagon !== false;
      if (showHex) { // 육각형 (작게)
        var hex = Hex.svg([f], { compact: true }).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replace('<rect width="100%" height="100%" fill="#fff"/>', "");
        s += '<g transform="translate(40,560) scale(1.15)">' + hex + "</g>";
      }
      rows.forEach(function (r, i) {
        if (showHex) { var y = 600 + i * 92; s += t(560, y, r[0], 28, 700, "#1d5c4a") + t(560, y + 40, cut(r[1], 20), 28, 500); return; }
        var y3 = 610 + i * 94; // 육각형 없이 한 줄씩 크게
        s += '<rect x="60" y="' + y3 + '" width="960" height="82" rx="14" fill="' + (i % 2 ? "#fbfaf7" : "#eef7f2") + '"/>' +
          t(88, y3 + 54, r[0], 34, 800, "#1d5c4a") + t(400, y3 + 54, cut(r[1], 19), 34, 600);
      });
      s += '<line x1="60" x2="1020" y1="1190" y2="1190" stroke="#e2ddd3" stroke-width="2"/>';
      s += t(60, 1250, SITE.brand.name + "  ·  상담 " + SITE.contact.phone, 38, 900, "#b4400b");
      s += t(60, 1305, "확인일 " + (f.updatedAt || "") + " 기준 · 비용·조건은 바뀔 수 있으니 계약 전 꼭 확인하세요.", 26, 500, "#333");
      if (f.sample) s += t(1020, 132, "예시 데이터", 26, 800, "#f3d27a", "end");
      return s + "</svg>";
    }

    /* ---------- 화면 ---------- */
    var d = f.deposit || {}, en = f.entities || {}, el = f.eligibility || {}, m = f.meal || {}, med = f.medical || {}, care = f.care || {},
      tr = f.transport || {}, gr = f.green || {}, sv = f.services || {}, scores = Hex.score(f);

    /* 카카오맵 위치 (SITE.kakaoMapKey 가 있으면 카카오 지도, 없으면 미리 만든 지도 이미지·위치 카드) */
    var addrQ = (f.address || "").replace(/\s*\(.*?\)\s*/g, " ").trim();
    var hasGeo = f.geo && f.geo.lat;
    function kakaoLinks(lat, lng) {
      var nm = encodeURIComponent(f.name);
      return {
        map: lat ? "https://map.kakao.com/link/map/" + nm + "," + lat + "," + lng : "https://map.kakao.com/link/search/" + encodeURIComponent(f.name),
        to: lat ? "https://map.kakao.com/link/to/" + nm + "," + lat + "," + lng : "https://map.kakao.com/link/search/" + encodeURIComponent(f.name)
      };
    }
    var KL = kakaoLinks(hasGeo && f.geo.lat, hasGeo && f.geo.lng);
    function mapHtml() {
      return '<figure class="d-map" data-map>' +
        '<div class="d-map-canvas' + (f.map && f.map.img ? " has-img" : "") + '" id="d-map-canvas" role="img" aria-label="' + esc(f.name + " 위치 지도") + '">' +
          (f.map && f.map.img ? '<a class="d-map-static" href="' + KL.map + '" target="_blank" rel="noopener"><img src="' + esc(f.map.img) + '" alt="" width="960" height="540" loading="lazy">' +
            '<span class="nm-pin nm-pin--static"><span>' + esc(f.name) + '</span></span><i class="nm-dot" aria-hidden="true"></i>' +
            '<small class="d-map-attr">© OpenStreetMap</small></a>' : "") +
          '<a class="d-map-fallback" href="' + KL.map + '" target="_blank" rel="noopener">' +
            '<span class="d-map-pin" aria-hidden="true">📍</span><b>' + esc(f.name) + '</b><span>' + esc(f.address || f.region) + '</span>' +
            '<em>카카오맵에서 위치 보기 ↗</em></a></div>' +
        '<figcaption><span class="d-map-addr">📍 ' + esc(f.address || f.region) + (f.map && f.map.note ? ' <small>(지도 위치: ' + esc(f.map.note) + ')</small>' : "") + '</span>' +
          '<span class="d-map-btns"><a class="d-map-btn" data-kmap href="' + KL.map + '" target="_blank" rel="noopener"><i aria-hidden="true">K</i> 카카오맵</a>' +
          '<a class="d-map-btn d-map-btn--to" data-kto href="' + KL.to + '" target="_blank" rel="noopener">🧭 길찾기</a></span></figcaption></figure>';
    }
    /* 유튜브 영상 (f.videos 가 있으면 바로 재생 카드, 없으면 채널에서 이 시설 영상 찾기) */
    function videoHtml() {
      var P = SITE.profile || {}, ch = (P.youtube || "").replace(/\/$/, "");
      var vids = (f.videos || []).map(function (v) { var id = A.ytId(v.url); return id ? { id: id, url: v.url, title: v.title || f.name + " 영상", img: v.img } : null; }).filter(Boolean);
      var search = ch ? ch + "/search?query=" + encodeURIComponent(f.name.replace(/\s*\(.*?\)\s*/g, " ").trim()) : "https://www.youtube.com/results?search_query=" + encodeURIComponent(f.name + " 실버타운");
      return '<section class="d-yt" aria-labelledby="d-yt-title"><h2 class="d-yt-title" id="d-yt-title">' + A.YT_LOGO + ' ' + esc(f.name) + ' 영상</h2>' +
        (vids.length ? '<div class="d-yt-list">' + vids.map(function (v) {
          return '<a class="d-yt-card' + (/shorts\//.test(v.url) ? "" : " d-yt-card--wide") + '" href="' + esc(v.url) + '" target="_blank" rel="noopener" data-yt="' + v.id + '">' +
            '<span class="d-yt-thumb"><img src="' + esc(v.img || "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg") + '" alt="" loading="lazy" width="480" height="360"><span class="d-yt-play" aria-hidden="true">' + A.YT_LOGO + "</span></span>" +
            '<span class="d-yt-name">' + esc(v.title) + '</span><span class="d-yt-go">바로 보기 ▶</span></a>';
        }).join("") + "</div>" : "") +
        '<a class="d-yt-more" href="' + esc(search) + '" target="_blank" rel="noopener">' + A.YT_LOGO + '<span><b>' + (vids.length ? "더 많은 영상 보기" : "유튜브에서 " + esc(f.name) + " 영상 찾기") + '</b><small>' + esc(P.channel || "김대한의 실버타운 이야기") + ' 채널</small></span><em>↗</em></a></section>';
    }
    function initMap() {
      var key = (SITE.contact || {}).kakaoMapKey || SITE.kakaoMapKey, box = document.getElementById("d-map-canvas");
      if (!key || !box) return;
      var ck = "st_kgeo_" + f.id, cached = null;
      try { cached = JSON.parse(localStorage.getItem(ck) || "null"); } catch (e) {}
      function draw(lat, lng) {
        var K = window.kakao.maps, pos = new K.LatLng(lat, lng);
        box.innerHTML = ""; box.classList.remove("has-img"); box.classList.add("is-map");
        var map = new K.Map(box, { center: pos, level: 3 });
        map.addControl(new K.ZoomControl(), K.ControlPosition.RIGHT);
        map.setZoomable(false); // 페이지 스크롤과 겹치지 않게 (확대·축소는 버튼으로)
        new K.Marker({ position: pos, map: map });
        new K.CustomOverlay({ position: pos, map: map, yAnchor: 2.3, content: '<div class="nm-pin"><span>' + esc(f.name) + "</span></div>" });
        var L = kakaoLinks(lat, lng), a = document.querySelector("[data-kmap]"), t = document.querySelector("[data-kto]");
        if (a) a.href = L.map; if (t) t.href = L.to;
      }
      function locate() {
        var K = window.kakao.maps;
        if (cached && cached.lat) return draw(cached.lat, cached.lng);
        function save(lat, lng) { try { localStorage.setItem(ck, JSON.stringify({ lat: lat, lng: lng })); } catch (e) {} draw(lat, lng); }
        function byName() {
          new K.services.Places().keywordSearch(f.name, function (r, st) {
            if (st === K.services.Status.OK && r[0]) save(+r[0].y, +r[0].x);
            else if (hasGeo) draw(f.geo.lat, f.geo.lng);
          });
        }
        if (!addrQ) return byName();
        new K.services.Geocoder().addressSearch(addrQ, function (r, st) {
          if (st === K.services.Status.OK && r[0]) save(+r[0].y, +r[0].x); else byName();
        });
      }
      function go() { window.kakao.maps.load(locate); }
      if (window.kakao && window.kakao.maps) return go();
      var sc = document.createElement("script");
      sc.src = "https://dapi.kakao.com/v2/maps/sdk.js?appkey=" + encodeURIComponent(key) + "&libraries=services&autoload=false";
      sc.async = true; sc.onload = function () { if (window.kakao && window.kakao.maps) go(); };
      document.head.appendChild(sc);
    }

    var html = '<div class="page-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › <a href="list.html">실버타운 찾기</a> › ' + esc(f.name) + "</nav></div></div>" +
      '<div class="container section" style="padding-top:2rem"><div class="detail-layout"><div>';

    // 1. 요약
    html += '<section class="d-summary" aria-labelledby="d-name">' +
      '<div class="gallery" data-gallery><div class="gallery-frame">' + A.imgBadges(f) + '<div class="gallery-track" tabindex="0" aria-label="시설 사진 (옆으로 넘겨 보기)">' + pics.map(function (p, i) {
        return '<figure data-slide>' + A.img(p.src, 1200, 800, p.alt || f.name, i === 0) + "</figure>";
      }).join("") + "</div>" +
      (pics.length > 1 ? '<button type="button" class="car-side car-side--prev is-off" data-gprev aria-label="이전 사진"><span aria-hidden="true">‹</span></button><button type="button" class="car-side car-side--next" data-gnext aria-label="다음 사진"><span aria-hidden="true">›</span></button>' +
        '<span class="gallery-count" data-gcount aria-live="polite">1 / ' + pics.length + '</span><div class="gallery-dots' + (pics.length > 12 ? " is-many" : "") + '" aria-hidden="true">' + pics.map(function (p, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") +
      "</div></div>" +
      '<p class="fcard-meta" style="margin-top:1.25rem">' + A.statusBadge(f) + '<span class="type-badge type-badge--' + esc(f.type) + '">' + esc(A.typeLabel(f)) + "</span>" + term(f.type, "") +
        (f.locationType ? '<span class="loc-badge">' + esc(f.locationType) + "</span>" : "") +
        (f.category || []).map(function (c) { return '<span class="tag">' + esc(c) + "</span>"; }).join("") + (f.sample ? '<span class="badge-sample">예시 데이터</span>' : "") + "</p>" +
      '<h1 id="d-name">' + esc(f.name) + "</h1>" +
      (A.isPlanned(f) ? '<p class="d-note" style="margin:.5rem 0">아직 문을 열지 않은 <b>오픈 예정</b> 실버타운입니다' + (f.openPlanned ? " (예정 " + esc(f.openPlanned) + ")" : "") + ". 일정·비용·조건은 바뀔 수 있으니 상담으로 최신 내용을 확인하세요.</p>" : "") +
      (f.notice ? '<p class="d-note" style="margin:.5rem 0"><b>안내</b> ' + esc(f.notice) + "</p>" : "") +
      (f.group === "local" ? '<p class="d-note" style="margin:.5rem 0">지방 실버타운은 참고 정보로 따로 안내합니다. <a href="local.html">지방 실버타운 목록</a></p>' : "") +
      "<p>" + esc(f.address || f.region) + "</p>" +
      (f.built ? '<p class="d-built">🏗 <b>준공·개원</b> ' + (f.built.when ? "<span>" + esc(f.built.when) + " " + esc(f.built.kind) + "</span>" : "<span class=\"status status--pending\">확인 중</span>") + "</p>" : "") +
      (f.summary ? '<p style="margin-top:.5rem;font-size:var(--fs-lg)">' + esc(f.summary) + "</p>" : "") +
      mapHtml() + videoHtml() +
      '<dl class="d-keyprices"><div><dt>' + term("보증금") + "</dt><dd>" + A.priceFrom(f, "deposit") + "</dd></div>" +
        "<div><dt>" + term("월 생활비") + "</dt><dd>" + A.nw(A.priceFrom(f, "monthly")) + A.costNote(f) + (A.minOf(f, "monthly") ? '<small class="d-kp-note"><span>임대료·관리비·의무식 등 모두 합산</span><span>' + ((f.prices || []).some(function (p) { return p.mon2; }) ? "최소 1인 ~ 최대 2인" : "1인") + " 기준</span></small>" : "") + "</dd></div>" +
        "<div><dt>" + term("식비", "식 비") + "</dt><dd>" + (A.minOf(f, "meal") ? A.nw(A.priceFrom(f, "meal")) + '<small class="d-kp-note">월 생활비에 이미 포함</small>' : (f.prices || []).some(function (p) { return (p.includes || []).some(function (x) { return /식대|식사/.test(x); }); }) ? "월 생활비에 포함" : "문의") + "</dd></div></dl>" + quickChips() + promoBtn("pm-main") +
      '<div class="btn-row"><a class="btn btn--call btn--lg" href="' + A.telHref(phone) + '">📞 ' + esc(phone) + " 전화 문의</a>" +
      "</div>" +
      "</section>";

    // 2. 신청 버튼 (모바일에서 보이도록 본문에도)
    html += '<section class="d-sec" aria-labelledby="d-apply"><h2 id="d-apply">이 실버타운 신청하기</h2>' + applyHtml() + "</section>";

    // 3. 한눈에 보기: (육각형) + 요약 카드
    var hexOn = SITE.showHexagon !== false;
    html += '<section class="d-sec" aria-labelledby="d-hex"><h2 id="d-hex">한눈에 보기</h2>' + (hexOn ?
      '<div class="hex-wrap"><div>' + Hex.svg([f], {}) + "</div>" +
      '<ul class="hex-reasons">' + Hex.AXES.map(function (a) {
        var x = scores[a.key];
        return "<li><b>" + a.label + '</b><span class="sc' + (x.score == null ? " none" : "") + '">' + (x.score == null ? "정보 부족" : x.score + " / 5") + "</span><span>" + esc(x.reasons.join(" · ") || "-") + "</span></li>";
      }).join("") + "</ul></div>" +
      '<p class="hint" style="margin-top:1rem">시설 공개 자료로 자동 계산한 선택 참고용 지표입니다. 안전성·품질 평가가 아닙니다. <a href="list.html#hex-rules">점수 기준 보기</a></p>' : "") +
      '<h3>요약 카드 (가족에게 보내기)</h3><div class="infographic" id="info-card">' + infoHtml() + "</div>" +
      '<div class="btn-row" style="margin-top:1rem"><button type="button" class="btn btn--fill" id="save-card">⬇ 요약 카드 JPG로 저장</button>' +
      (navigator.share ? '<button type="button" class="btn" id="share-page">↗ 이 페이지 공유하기</button>' : "") + "</div>" +
      "</section>";


    // 생활비 계산기 (단위: 만원) — 타입 · 인원 · 추가 항목만 고르면 한 달 예상 생활비 표시
    var CALC_EXTRAS = { // 시설별 추가 선택 항목 (같은 group 은 하나만 선택). perMonth: 1인 월 금액(만원)
      "seoul-005": [
        { k: "well", name: "헬스 + 사우나", sub: "1인 연 120만원", perMonth: 120 / 12, group: "w" },
        { k: "golf", name: "골프 + 헬스 + 사우나", sub: "1인 연 170만원", perMonth: 170 / 12, group: "w" }
      ]
    };
    var calcRows = (f.prices || []).filter(function (p) { return p.mon1 > 0 || p.mon2 > 0; });
    function calcName(p) { return String(p.area || "").split(/ · | \(|\(/)[0].trim() || "기본형"; }
    function calcHtml() {
      if (!calcRows.length) return "";
      var mm = f.meal || {}, per = mm.perMeal > 0 ? mm.perMeal : 0, ex = CALC_EXTRAS[f.id] || [];
      return '<h3 id="d-calc">생활비 계산기</h3><div class="sc-calc" id="sc-calc">' +
        '<div class="sc-form"><p class="sc-q"><i>1</i>타입을 고르세요</p><div class="sc-seg sc-types">' +
        calcRows.map(function (p, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '"><b>' + esc(calcName(p)) + "</b><span class=\"sc-d\">보증금</span><span>" + esc(A.money(p.deposit)) + "</span></button>"; }).join("") + "</div>" +
        '<p class="sc-q"><i>2</i>몇 분이 사시나요?</p><div class="sc-seg sc-ppl"><button type="button" data-p="1" aria-pressed="true"><b>1인</b><span data-pp="1"></span></button><button type="button" data-p="2" aria-pressed="false"><b>2인 (부부)</b><span data-pp="2"></span></button></div>' +
        (per || ex.length ? '<p class="sc-q"><i>+</i>추가하실 것만 누르세요</p><div class="sc-adds">' +
          (per ? '<button type="button" data-k="meal" aria-pressed="false"><span class="sc-ck" aria-hidden="true"></span><span class="sc-nm">하루 한 끼 더<small>1식 ' + per.toLocaleString("ko-KR") + "원 · 월 30식</small></span><b data-a=\"meal\"></b></button>" : "") +
          ex.map(function (x) { return '<button type="button" data-k="' + esc(x.k) + '" aria-pressed="false"><span class="sc-ck" aria-hidden="true"></span><span class="sc-nm">' + esc(x.name) + "<small>" + esc(x.sub || "") + '</small></span><b data-a="' + esc(x.k) + '"></b></button>'; }).join("") + "</div>" : "") +
        "</div>" +
        '<div class="sc-out" aria-live="polite"><p class="sc-sel"></p><p class="sc-total"><small>한 달 예상 생활비</small><strong><span class="sc-num"></span>만원</strong></p>' +
        '<ul class="sc-rows"></ul><p class="sc-dep"><small>보증금</small><b></b></p>' +
        '<div class="sc-acts"><a class="btn btn--fill" href="' + applyBase + 'consult">이 조건으로 상담 신청</a><a class="btn btn--call" href="' + A.telHref(phone) + '">📞 ' + esc(phone) + "</a></div>" +
        '<p class="sc-note">공개 자료 기준 참고 금액 · 전기·수도·냉난방 실비와 부가세는 별도 · 실제 금액은 상담·계약서로 확인</p></div></div>';
    }
    function initCalc() {
      var box = root.querySelector("#sc-calc"); if (!box) return;
      var mm = f.meal || {}, per = mm.perMeal > 0 ? mm.perMeal / 10000 : 0, ex = CALC_EXTRAS[f.id] || [], s = { i: 0, p: 1, add: {} };
      function man(v) { return (Math.round(v * 10) / 10).toLocaleString("ko-KR") + "만원"; }
      function $(sel) { return Array.prototype.slice.call(box.querySelectorAll(sel)); }
      function base(r, p) { return p === 2 ? r.mon2 : r.mon1; }
      function calc() {
        var r = calcRows[s.i];
        if (!(base(r, s.p) > 0)) s.p = base(r, 1) > 0 ? 1 : 2;
        $(".sc-ppl button").forEach(function (b) { var p = +b.getAttribute("data-p"), v = base(r, p); b.disabled = !(v > 0); b.setAttribute("aria-pressed", p === s.p); b.querySelector("[data-pp]").textContent = v > 0 ? man(v) : "해당 없음"; });
        var b0 = base(r, s.p), sum = b0, rows = '<li><span>월 생활비 (' + s.p + '인)' + (mm.mandatory ? "<em>의무식 포함</em>" : "") + "</span><b>" + man(b0) + "</b></li>";
        if (mm.mandatory > 0) { var pm = mm.mandatory + (per && s.add.meal ? 30 : 0); rows += '<li class="sc-inc"><span>식사 포함</span><b>1인당 월 ' + pm + "식" + (s.p === 2 ? " · 2인 " + pm * 2 + "식" : "") + "</b></li>"; }
        if (per) { var mv = per * 30 * s.p; $('[data-a="meal"]').forEach(function (e) { e.textContent = "+ " + man(mv); }); if (s.add.meal) { sum += mv; rows += "<li><span>하루 한 끼 더 <i class=\"sc-mp\">(1인당 +30식)</i><em>월 " + 30 * s.p + "식</em></span><b>+ " + man(mv) + "</b></li>"; } }
        ex.forEach(function (x) { var v = x.perMonth * s.p; $('[data-a="' + x.k + '"]').forEach(function (e) { e.textContent = "+ " + man(v); }); if (s.add[x.k]) { sum += v; rows += "<li><span>" + esc(x.name) + "</span><b>+ " + man(v) + "</b></li>"; } });
        rows += '<li class="sc-extra"><span>전기·수도·냉난방</span><b>실비 별도</b></li>';
        box.querySelector(".sc-sel").textContent = calcName(r) + " · " + s.p + "인";
        box.querySelector(".sc-num").textContent = (Math.round(sum * 10) / 10).toLocaleString("ko-KR");
        box.querySelector(".sc-rows").innerHTML = rows;
        box.querySelector(".sc-dep b").textContent = A.money(r.deposit);
      }
      $(".sc-types button").forEach(function (b) { b.addEventListener("click", function () { s.i = +b.getAttribute("data-i"); $(".sc-types button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); calc(); }); });
      $(".sc-ppl button").forEach(function (b) { b.addEventListener("click", function () { if (b.disabled) return; s.p = +b.getAttribute("data-p"); calc(); }); });
      $(".sc-adds button").forEach(function (b) { b.addEventListener("click", function () {
        var k = b.getAttribute("data-k"), on = !s.add[k], g = (ex.filter(function (x) { return x.k === k; })[0] || {}).group;
        if (on && g) ex.forEach(function (x) { if (x.group === g) s.add[x.k] = false; });
        s.add[k] = on; $(".sc-adds button").forEach(function (x) { x.setAttribute("aria-pressed", !!s.add[x.getAttribute("data-k")]); }); calc();
      }); });
      var css = document.createElement("style");
      css.textContent = ".sc-calc{display:grid;grid-template-columns:1.2fr 1fr;gap:var(--gap-lg);margin:var(--gap-md) 0 var(--gap-xl);padding:var(--gap-lg);border:1px solid var(--c-line-light);border-radius:var(--radius-lg);background:var(--c-surface)}" +
        ".sc-q{display:flex;align-items:center;gap:.5rem;margin:1.25rem 0 .6rem;font-weight:700;font-size:var(--fs-lg)}.sc-q:first-child{margin-top:0}.sc-q i{font-style:normal;display:inline-grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%;background:var(--c-point);color:#fff;font-size:.8em}" +
        ".sc-seg{display:grid;grid-template-columns:repeat(auto-fill,minmax(8.5rem,1fr));gap:.5rem}.sc-seg button,.sc-adds button{font:inherit;cursor:pointer;min-height:var(--touch);padding:.7rem .8rem;border:1.5px solid var(--c-line);border-radius:var(--radius);background:#fff;color:var(--c-text);text-align:left;display:flex;flex-direction:column;gap:.15rem}" +
        ".sc-seg button b{font-size:var(--fs-body)}.sc-seg button span{font-size:var(--fs-caption);color:var(--c-sub);white-space:nowrap}.sc-seg .sc-d{font-size:.8em;margin-bottom:-.2rem}.sc-seg button[aria-pressed=true],.sc-adds button[aria-pressed=true]{border-color:var(--c-point);background:var(--c-point-soft);box-shadow:inset 0 0 0 1px var(--c-point)}.sc-seg button:disabled{opacity:.45;cursor:not-allowed}" +
        ".sc-adds{display:grid;gap:.5rem}.sc-adds button{flex-direction:row;align-items:center;gap:.75rem}.sc-nm{flex:1;display:flex;flex-direction:column;font-weight:600}.sc-nm small{font-weight:400;font-size:var(--fs-caption);color:var(--c-sub)}.sc-adds button b{color:var(--c-point);white-space:nowrap}" +
        ".sc-ck{width:1.4em;height:1.4em;border:1.5px solid var(--c-line);border-radius:.3em;flex:none;display:grid;place-items:center;background:#fff}[aria-pressed=true] .sc-ck{background:var(--c-point);border-color:var(--c-point)}[aria-pressed=true] .sc-ck::after{content:'';width:.4em;height:.7em;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:translateY(-.08em) rotate(45deg)}" +
        ".sc-out{background:#fff;border-radius:var(--radius-lg);padding:var(--gap-lg);box-shadow:var(--shadow);align-self:start;position:sticky;top:6rem}.sc-sel{font-weight:700;color:var(--c-point)}.sc-total{margin:.4rem 0 1rem;padding-bottom:1rem;border-bottom:1px solid var(--c-line-light)}.sc-total small{display:block;color:var(--c-sub)}.sc-total strong{font-size:var(--fs-h3)}.sc-num{font-size:2.6rem;color:var(--c-point);margin-right:.15rem;letter-spacing:-.02em}" +
        ".sc-rows .sc-inc b{font-weight:600;color:#7a5a22;white-space:nowrap}.sc-rows .sc-mp{font-style:normal;font-size:.85em;color:#7a5a22;white-space:nowrap}" +
        ".sc-rows{list-style:none;padding:0;margin:0 0 1rem;display:grid;gap:.5rem}.sc-rows li{display:flex;justify-content:space-between;gap:1rem}.sc-rows em{font-style:normal;color:var(--c-sub);font-size:var(--fs-caption);margin-left:.4rem}.sc-extra{color:var(--c-sub)}.sc-rows b{white-space:nowrap}" +
        ".sc-dep{display:flex;justify-content:space-between;align-items:baseline;padding:.75rem 1rem;border-radius:var(--radius);background:var(--c-surface);margin-bottom:1rem}.sc-dep b{font-size:var(--fs-lg)}.sc-acts{display:grid;gap:.5rem}.sc-acts .btn{width:100%;justify-content:center}.sc-note{margin-top:.75rem;font-size:var(--fs-caption);color:var(--c-sub)}" +
        "@media (max-width:767px){.sc-calc{grid-template-columns:1fr;padding:var(--gap-md)}.sc-out{position:static;padding:var(--gap-md)}.sc-seg{grid-template-columns:repeat(2,1fr)}}";
      document.head.appendChild(css);
      calc();
    }

    // 4. 비용 상세
    html += '<section class="d-sec" aria-labelledby="d-price"><h2 id="d-price">비용 상세</h2>' +
      ((f.priceTables || []).length ? tables(f.priceTables) + (f.contractDocs ? '<p class="d-note">📝 ' + esc(f.contractDocs) + "</p>" : "") + '<p class="d-note">출처: ' + esc(((f.sources || [])[0] || {}).label || "공개 자료") + ". 금액은 바뀔 수 있으니 상담으로 꼭 확인해 주세요.</p>" : (
      '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">평형(전용면적)</th><th scope="col">' + term("보증금") + '</th><th scope="col">' + term("월 생활비") + '</th><th scope="col">' + term("식비") + '</th><th scope="col">포함 항목</th><th scope="col">참고</th></tr></thead><tbody>' +
      (f.prices || []).map(function (p) {
        return '<tr><th scope="row">' + esc(p.area) + "</th><td>" + A.money(p.deposit) + "</td><td>" + A.moneyMonthly(p.monthly) + "</td><td>" + A.moneyMonthly(p.meal) + "</td><td>" + esc((p.includes || []).join(", ")) + "</td><td>" + esc(p.note || "") + "</td></tr>";
      }).join("") + "</tbody></table></div>")) +
      calcHtml() +
      "<h3>식사</h3>" +
      '<dl class="dl-grid"><dt>의무식</dt><dd>' + (m.mandatoryWon && !m.mandatory ? A.mealLabel(f) + " · " + A.mealPer(f) : m.mandatory == null ? st("확인중") : m.mandatory === 0 ? "없음 (원하는 만큼 이용)" : "월 " + m.mandatory + "식" + (m.perMeal ? " · " + A.mealPer(f) + " (월 " + A.mealWon(m.perMeal * m.mandatory) + ")" : "")) + menuBtn("dl-menu") + "</dd>" +
        "<dt>1식 가격</dt><dd>" + (m.perMeal ? m.perMeal.toLocaleString("ko-KR") + "원" + (m.perMealNote ? " (" + esc(m.perMealNote) + ")" : "") : m.perMeal === 0 ? "생활비에 포함" : st("확인중")) + "</dd>" +
        "<dt>객실 주방</dt><dd>" + yn(m.kitchenInUnit) + "</dd>" +
        "<dt>식사 대체 환경</dt><dd>" + ((m.alternatives || []).length ? esc(m.alternatives.join(", ")) : st("확인중")) + "</dd>" +
        (m.note ? "<dt>식사 안내</dt><dd>" + esc(m.note) + "</dd>" : "") + "</dl>" +
      "</section>";

    // 5. 입주 조건
    html += '<section class="d-sec" aria-labelledby="d-elig"><h2 id="d-elig">입주 조건</h2><dl class="dl-grid">' +
      "<dt>나이</dt><dd>" + (el.minAge ? "만 " + el.minAge + "세 이상" : st("확인중")) + "</dd>" +
      "<dt>건강 상태</dt><dd>" + (el.healthNote ? esc(el.healthNote) : el.independentLiving ? "혼자 일상생활이 가능하신 분" : st("확인중")) + "</dd>" +
      "<dt>부부 입주</dt><dd>" + yn(el.couple, "가능", "불가") + "</dd>" +
      "<dt>반려동물</dt><dd>" + yn(el.pet, "가능", "불가") + "</dd>" +
      (el.note ? "<dt>참고</dt><dd>" + esc(el.note) + "</dd>" : "") + "</dl></section>";

    // 6. 보증금 안전 정보
    var rt = d.refundTerms || {};
    html += '<section class="d-sec" id="deposit" aria-labelledby="d-dep"><h2 id="d-dep">🛡 보증금 안전 정보</h2>' +
      '<p style="margin-bottom:1rem">이 사이트는 안전 여부를 판정하지 않습니다. 확인된 사실만 보여 드리고, 확인되지 않은 항목은 "확인 중"으로 표시합니다.</p>' +
      '<dl class="dl-grid">' +
      "<dt>" + term("분양형", "계약 유형") + "</dt><dd>" + '<span class="type-badge type-badge--' + esc(f.type) + '">' + esc(A.typeLabel(f)) + "</span></dd>" +
      "<dt>" + term("전세권", "전세권 설정등기") + "</dt><dd>" + st((d.leaseRight || {}).status) + ((d.leaseRight || {}).rank && d.leaseRight.rank.indexOf("{{") < 0 ? note(esc(d.leaseRight.rank)) : "") + "</dd></dl>" +
      '<p class="src">확인일 ' + esc(d.checkedAt || "-") + " · 출처: " + esc((d.sources || []).join(", ") || "확인 중") + "</p>" +
      '<p class="d-note">아래 정보는 ' + esc(d.checkedAt || "-") + " 기준이며 변동될 수 있습니다. 계약 전 계약서·등기사항증명서·보증서 원본을 반드시 직접 확인하세요.</p>" +
      '<div class="btn-row" style="margin-top:1.25rem"><a class="btn btn--fill btn--lg" href="' + applyBase + 'deposit">이 시설 보증금 안전 상담 신청</a><a class="btn btn--lg" href="guide.html">보증금 안전 가이드</a></div>' +
      "</section>";

    // 7. 시행·시공·운영 주체
    html += '<section class="d-sec" aria-labelledby="d-ent"><h2 id="d-ent">시행·시공·운영 주체</h2><dl class="dl-grid">' +
      "<dt>시행사</dt><dd>" + val(en.developer) + "</dd>" +
      "<dt>시공사</dt><dd>" + joinNote(val(en.builder), f.built && f.built.when ? f.built.when + " " + f.built.kind : en.builtYear ? en.builtYear + "년 준공" : "") + "</dd>" +
      "<dt>운영사</dt><dd>" + joinNote(val(en.operator), [en.operatingSince ? en.operatingSince + "년부터 운영" : "", en.otherSites ? "다른 시설 " + en.otherSites + "곳" : ""].filter(Boolean).join(" · ")) + "</dd>" +
      "<dt>" + term("노인복지주택", "설치 신고") + "</dt><dd>" + st((en.registered || {}).status) + ((en.registered || {}).authority ? note("관할 " + esc(en.registered.authority)) : "") + "</dd>" +
      "<dt>재무 정보 공개</dt><dd>" + ((en.auditReport || {}).public ? "감사보고서 공개" + (en.auditReport.url ? ' · <a href="' + esc(en.auditReport.url) + '" target="_blank" rel="noopener">보기 ↗</a>' : "") : st("확인중")) + "</dd>" +
      "<dt>행정처분·분쟁 이력</dt><dd>" + ((en.history || []).length ? '<ul class="care-list">' + en.history.map(function (h) {
        return "<li>" + esc(h.text) + (h.url ? ' <a href="' + esc(h.url) + '" target="_blank" rel="noopener">출처 ↗</a>' : h.source ? " (" + esc(h.source) + ")" : "") + "</li>";
      }).join("") + "</ul>" : "공개 자료상 확인된 내용 없음") + "</dd></dl>" +
      '<p class="src">확인일 ' + esc(en.checkedAt || "-") + "</p></section>";

    // 8. 의료·요양
    html += '<section class="d-sec" aria-labelledby="d-care"><h2 id="d-care">의료·요양</h2><dl class="dl-grid">' +
      "<dt>입점 병원·의원</dt><dd>" + (med.inHouse ? esc(med.inHouse) : med.inHouse === "" ? "없음" : st("확인중")) + "</dd>" +
      "<dt>간호 인력</dt><dd>" + yn(med.nurse24, "간호사 24시간 상주", "24시간 상주 아님") + "</dd>" +
      "<dt>가까운 종합병원</dt><dd>" + ((med.generalHospital || {}).distance ? val(med.generalHospital.name) + note(esc(med.generalHospital.distance)) : st("확인중")) + "</dd>" +
      "<dt>너싱홈(단지 내)</dt><dd>" + yn(care.nursingHome) + (care.nursingHomeNote ? note(esc(care.nursingHomeNote)) : "") + "</dd>" +
      "<dt>시설 내 요양 서비스</dt><dd>" + yn(care.inHouseCare, "가능", "없음") + (care.inHouseCareNote ? note(esc(care.inHouseCareNote)) : "") + "</dd>" +
      "<dt>근처 요양시설</dt><dd>" + ((care.nearby || []).length ? '<ul class="care-list">' + care.nearby.map(function (n) {
        return "<li><b>" + val(n.name) + "</b> (" + esc(n.type) + ") · " + esc(n.distance || "") + (n.source ? ' <a href="' + esc(n.source) + '" target="_blank" rel="noopener">출처 ↗</a>' : "") + "</li>";
      }).join("") + "</ul>" : st("확인중")) + "</dd></dl>" +
      '<p class="d-note">건강이 나빠지면 어디로 옮기게 되는지(너싱홈 우선 입소, 요양병원 연계 등)는 상담 때 꼭 확인해 보세요.</p></section>';

    // 9. 시설·서비스
    html += '<section class="d-sec" aria-labelledby="d-svc"><h2 id="d-svc">시설·서비스</h2><dl class="dl-grid">' +
      "<dt>규모</dt><dd>" + (A.households(f) ? A.households(f) + "세대" : st("확인중")) + (f.scale && f.scale.floors ? note(esc(f.scale.floors)) : "") + "</dd>" +
      "<dt>제공 서비스</dt><dd>" + ((sv.list || []).length ? esc(sv.list.join(", ")) : st("확인중")) + "</dd>" +
      "<dt>커뮤니티 시설</dt><dd>" + ((f.community || []).length ? esc(f.community.join(", ")) : st("확인중")) + "</dd>" +
      "<dt>프로그램</dt><dd>" + ((sv.programs || []).length ? esc(sv.programs.join(", ")) : st("확인중")) + progBtn("dl-menu") + "</dd>" +
      "<dt>녹지</dt><dd>" + [gr.garden ? "정원" : "", gr.trail ? "산책로" : "", gr.farm ? "텃밭" : "", gr.parkNearby ? "인접: " + gr.parkNearby : ""].filter(Boolean).map(esc).join(", ") + (gr.note ? " (" + esc(gr.note) + ")" : "") + "</dd></dl></section>";

    // 10. 위치·교통
    var sw = tr.subway || {}, sh = tr.shuttle || {};
    var mapQ = encodeURIComponent((f.address || "").replace(/\{\{.*?\}\}/g, "").trim() || f.name);
    html += '<section class="d-sec" aria-labelledby="d-loc"><h2 id="d-loc">위치·교통</h2><dl class="dl-grid">' +
      "<dt>주소</dt><dd>" + esc(f.address || "") + "</dd>" +
      "<dt>가까운 역</dt><dd>" + (sw.walkMinutes != null ? val(sw.name) + " · 도보 " + sw.walkMinutes + "분" : sw.name ? esc(sw.name) : st("확인중")) + "</dd>" +
      "<dt>셔틀버스</dt><dd>" + yn(sh.available, "운행" + (sh.route ? " · " + sh.route : "") + (sh.freq ? " · " + sh.freq : ""), "없음") + "</dd>" +
      "<dt>버스 정류장</dt><dd>" + (typeof tr.busStop === "string" && tr.busStop ? esc(tr.busStop) : yn(tr.busStop, "가까움", "멀음")) + "</dd>" +
      (((f.location || {}).nearby || []).length ? "<dt>주변</dt><dd>" + f.location.nearby.map(function (n) { return esc((n.label + " " + (n.dist || "")).trim()); }).join(", ") + "</dd>" : "") +
      "</dl>" +
      '<div class="btn-row" style="margin-top:1rem"><a class="btn" href="https://map.naver.com/p/search/' + mapQ + '" target="_blank" rel="noopener">네이버 지도에서 보기 ↗</a>' +
      '<a class="btn" href="https://map.kakao.com/?q=' + mapQ + '" target="_blank" rel="noopener">카카오맵에서 보기 ↗</a></div></section>';

    // 11. 체험 안내
    var tl = f.trial || {}, mt = f.mealTrial || {};
    html += '<section class="d-sec" aria-labelledby="d-trial"><h2 id="d-trial">체험 안내</h2><dl class="dl-grid">' +
      "<dt>체험 입주</dt><dd>" + (tl.available == null ? "운영 여부 확인 중 (상담 시 안내)" : tl.available ? ["가능", esc((tl.options || []).join(" / ")), esc(tl.price || "")].filter(Boolean).join(" · ") : "현재 운영하지 않음") + "</dd>" +
      "<dt>식사 체험</dt><dd>" + (mt.available == null ? "운영 여부 확인 중 (상담 시 안내)" : mt.available ? ["가능", [mt.lunch ? "점심" : "", mt.dinner ? "저녁" : ""].filter(Boolean).join("·"), esc(mt.days || ""), esc(mt.price || "")].filter(Boolean).join(" · ") : "현재 운영하지 않음") + "</dd></dl>" +
      (tl.note ? '<p class="d-note">' + esc(tl.note) + "</p>" : "") + tables(f.trialTables) + "</section>";

    // 12. 후기
    if ((f.reviews || []).length) {
      html += '<section class="d-sec" aria-labelledby="d-rev"><h2 id="d-rev">입주 후기</h2><div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(18rem,1fr))">' +
        f.reviews.map(function (r) { return '<blockquote class="review" style="margin:0"><p>"' + esc(r.text) + '"</p><span>' + esc(r.author) + (r.date ? " · " + esc(r.date) : "") + "</span></blockquote>"; }).join("") + "</div></section>";
    }

    // 13. 하단 CTA
    html += '<section class="d-sec"><div class="box box--point"><h2 style="font-size:var(--fs-h3);margin-bottom:1rem">이 실버타운이 우리 부모님께 맞는지 상담받아 보세요</h2>' + applyHtml() +
      '<p style="margin-top:1rem">전화가 편하시면 <a href="' + A.telHref(SITE.contact.phone) + '"><b>' + esc(SITE.contact.phone) + "</b></a></p></div>" +
      (f.sources && f.sources.length ? '<p class="src" style="margin-top:1rem">자료 출처: ' + f.sources.map(function (s) { return s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>" : esc(s.label); }).join(", ") + "</p>" : "") +
      '<p class="src">정보 확인일 ' + esc(f.updatedAt || "-") + "</p></section>";

    html += "</div>" + // 본문 끝
      '<aside class="detail-aside" aria-label="신청하기"><h2>' + esc(f.name) + '</h2><p class="hint">원하시는 신청을 누르세요</p>' + menuBtn("aside-menu") + progBtn("aside-menu") + promoBtn("pm-aside") + applyHtml() +
      '<a class="btn btn--call" href="' + A.telHref(SITE.contact.phone) + '">📞 ' + esc(SITE.contact.phone) + "</a></aside>" +
      "</div></div>";

    // 모바일 신청 시트
    html += '<div class="modal" id="apply-sheet" hidden role="dialog" aria-modal="true" aria-labelledby="sheet-title"><div class="modal-panel"><div class="modal-head"><h2 id="sheet-title">무엇을 신청할까요?</h2><button type="button" class="close-btn" data-close>닫기 ✕</button></div>' + applyHtml() + "</div></div>";

    root.innerHTML = html;
    // 옆으로 넘치는 표에는 '옆으로 밀어 보기' 안내 표시
    function markWide() { root.querySelectorAll(".table-wrap").forEach(function (w) { w.classList.toggle("is-wide", w.scrollWidth > w.clientWidth + 4); }); }
    markWide(); addEventListener("resize", markWide);
    initMap();
    initCalc();

    // 갤러리 (손가락으로 밀어 넘기는 슬라이드 + 자동 넘김)
    (function () {
      var g = root.querySelector("[data-gallery]"); if (!g) return;
      var tr = g.querySelector(".gallery-track"), n = tr.children.length; if (n < 2) return;
      var gcount = g.querySelector("[data-gcount]"), dots = g.querySelectorAll(".gallery-dots i"), gp = g.querySelector("[data-gprev]"), gn = g.querySelector("[data-gnext]"), cur = 0, timer, paused = false;
      function idx() { return Math.round(tr.scrollLeft / (tr.clientWidth || 1)); }
      function go(k) { tr.scrollTo({ left: ((k + n) % n) * tr.clientWidth, behavior: "smooth" }); }
      function upd() { cur = Math.min(n - 1, idx()); gcount.textContent = (cur + 1) + " / " + n; [].forEach.call(dots, function (d, i) { d.classList.toggle("on", i === cur); }); gp.classList.toggle("is-off", cur === 0); gn.classList.toggle("is-off", cur === n - 1); }
      tr.addEventListener("scroll", function () { clearTimeout(tr._t); tr._t = setTimeout(upd, 60); }, { passive: true });
      gp.addEventListener("click", function () { stop(); go(cur - 1); });
      gn.addEventListener("click", function () { stop(); go(cur + 1); });
      function stop() { paused = true; clearInterval(timer); }
      ["touchstart", "pointerdown", "wheel"].forEach(function (ev) { tr.addEventListener(ev, stop, { passive: true }); });
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(function () { if (!paused && !document.hidden) go(cur + 1); }, 3500);
    })();

    // 요약 카드 저장 / 공유
    root.querySelector("#save-card").addEventListener("click", function () { Hex.downloadPng(infographic(), f.name.replace(/[\\/:*?"<>|)( ]/g, "") + "_요약카드.jpg", 1080, 1350); });
    var sp = root.querySelector("#share-page");
    if (sp) sp.addEventListener("click", function () { navigator.share({ title: f.name, text: f.summary || f.name, url: location.href }).catch(function () {}); });

    // 모바일 하단 바의 "상담 신청" → 신청 시트 열기
    var sheet = root.querySelector("#apply-sheet"), last = null;
    function openSheet(e) { if (innerWidth > 767) return; e.preventDefault(); last = document.activeElement; sheet.hidden = false; if (A.pushLayer) A.pushLayer(closeSheet); sheet.querySelector("[data-close]").focus(); }
    function closeSheet(fromBack) { if (sheet.hidden) return; if (fromBack !== true && A.popLayer) A.popLayer(closeSheet); sheet.hidden = true; if (last) last.focus(); }
    var fa = document.querySelector(".float-btn--apply");
    if (fa) fa.addEventListener("click", openSheet);
    sheet.addEventListener("click", function (e) { if (e.target === sheet || e.target.closest("[data-close]")) closeSheet(); });
    sheet.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });
  });
})();

/* ---- 식단표 큰 화면 보기 ---- */
(function () {
  var F = null;
  function find() {
    if (F) return F;
    var A = window.App; if (!A) return null;
    var id = A.qs("id") || document.body.getAttribute("data-fid");
    return (F = id ? A.getFacility(id) : null);
  }
  var dlg = null, last = null, src = "menu";
  function close() {
    if (!dlg) return;
    dlg.remove(); dlg = null; document.documentElement.classList.remove("menu-lock");
    if (last && last.focus) last.focus();
  }
  function open(btn) {
    var f = find(); if (!f) return;
    src = btn && btn.getAttribute("data-menu-open") === "program" ? "program" : "menu";
    var mn = cur(); if (!mn) return;
    var pages = mn.pages || [mn];
    last = btn;
    dlg = document.createElement("div");
    dlg.className = "menu-view" + (src === "program" ? " mv-tall" : ""); dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true"); dlg.setAttribute("aria-label", (f.name || "") + " " + (mn.label || "식단표"));
    dlg.innerHTML = '<div class="mv-bar"><div class="mv-tt"><b>' + (f.name || "") + " · " + (mn.label || "식단표") + "</b>" + (mn.period ? "<small>" + mn.period + "</small>" : "") + '</div>' +
      '<button type="button" class="mv-zoom" data-mv-zoom aria-pressed="false">🔍 크게</button>' +
      '<button type="button" class="mv-close" data-mv-close aria-label="닫기">✕ 닫기</button></div>' +
      (pages.length > 1 ? '<div class="mv-tabs" role="tablist">' + pages.map(function (p, i) { return '<button type="button" role="tab" class="mv-tab" data-mv-page="' + i + '" aria-selected="' + (i ? "false" : "true") + '">' + (p.tab || p.label || ("식단표 " + (i + 1))) + (p.period ? "<small>" + p.period + "</small>" : "") + "</button>"; }).join("") + "</div>" : "") +
      '<div class="mv-body" data-mv-body><img src="' + mn.img + '" width="' + (mn.w || "") + '" height="' + (mn.h || "") + '" alt="' + (f.name || "") + " " + (mn.label || "식단표") + (mn.period ? " " + mn.period : "") + '" decoding="async"></div>' +
      '<p class="mv-hint">사진을 두 번 누르거나 「크게」를 누르면 확대됩니다 · ' + (src === "program" ? "프로그램은" : "식단은") + ' 시설 사정에 따라 바뀔 수 있습니다</p>';
    document.body.appendChild(dlg);
    document.documentElement.classList.add("menu-lock");
    dlg.querySelector("[data-mv-close]").focus();
  }
  function cur() { var f = find(); return !f ? null : src === "program" ? f.program : (f.meal && f.meal.menu); }
  function page(i) { // 식단표·프로그램표가 여러 장일 때 (주간 · 주말 · 주차별) 탭으로 바꿔 보기
    var f = find(), mn = cur(), p = mn && mn.pages && mn.pages[i]; if (!dlg || !p) return;
    var img = dlg.querySelector("[data-mv-body] img");
    img.src = p.img; img.width = p.w || 0; img.height = p.h || 0; img.alt = (f.name || "") + " " + (p.label || "식단표") + (p.period ? " " + p.period : "");
    dlg.querySelector("[data-mv-body]").scrollTop = 0;
    var tt = dlg.querySelector(".mv-tt"); tt.innerHTML = "<b>" + (f.name || "") + " · " + (p.label || "식단표") + "</b>" + (p.period ? "<small>" + p.period + "</small>" : "");
    [].forEach.call(dlg.querySelectorAll("[data-mv-page]"), function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); });
  }
  function zoom() {
    if (!dlg) return;
    var on = dlg.classList.toggle("is-zoom"), z = dlg.querySelector("[data-mv-zoom]");
    z.setAttribute("aria-pressed", on ? "true" : "false"); z.textContent = on ? "↙ 화면 맞춤" : "🔍 크게";
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    if (t.closest("[data-menu-open]")) { e.preventDefault(); open(t.closest("[data-menu-open]")); return; }
    if (!dlg) return;
    if (t.closest("[data-mv-close]")) close();
    else if (t.closest("[data-mv-zoom]")) zoom();
    else if (t.closest("[data-mv-page]")) page(+t.closest("[data-mv-page]").getAttribute("data-mv-page"));
    else if (t === dlg) close();
  });
  document.addEventListener("dblclick", function (e) { if (dlg && e.target.closest && e.target.closest("[data-mv-body]")) zoom(); });
  document.addEventListener("keydown", function (e) { if (dlg && e.key === "Escape") close(); });
})();

/* ---- 입주 프로모션 보기 (공개: 혜택 내용 + 상담 연결 / 관리자: 원본 안내문) ---- */
(function () {
  var KEY = "st-admin", HASH = "ae2cbe72ed92973a49b00070b3a839f6e6bd64c83c7cd4803bbe26ea61a257de";
  function A() { return window.App; }
  function fac() { var a = A(); if (!a) return null; var id = a.qs("id") || document.body.getAttribute("data-fid"); return id ? a.getFacility(id) : null; }
  function isAdmin() { try { return localStorage.getItem(KEY) === HASH; } catch (e) { return false; } }
  function e(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var dlg = null, last = null;
  function close() { if (!dlg) return; dlg.remove(); dlg = null; document.documentElement.classList.remove("menu-lock"); if (last && last.focus) last.focus(); }
  function adminHtml(pr) {
    if (!isAdmin()) return '<p class="pv-admin"><button type="button" class="pv-lock" data-pv-admin>🔒 관리자</button></p>';
    return '<section class="pv-orig" aria-label="원본 안내문 (관리자 전용)"><h3>원본 안내문 <small>관리자 전용 · 시설 번호가 들어 있으니 고객에게 그대로 보내지 마세요</small></h3><div class="pv-grid">' +
      (pr.adminImgs || []).map(function (im) { return '<figure><a href="' + e(im.src) + '" target="_blank" rel="noopener"><img src="' + e(im.src) + '" width="' + im.w + '" height="' + im.h + '" alt="' + e(im.cap) + '" loading="lazy" decoding="async"></a><figcaption>' + e(im.cap) + "</figcaption></figure>"; }).join("") +
      '</div><p class="pv-admin"><button type="button" class="pv-lock" data-pv-logout>관리자 보기 끄기</button></p></section>';
  }
  function render() {
    var f = fac(), pr = f && f.promo; if (!pr || !dlg) return;
    var S = window.SITE || {}, phone = (S.contact || {}).phone || "1666-9389", tel = "tel:" + phone.replace(/[^0-9]/g, "");
    dlg.querySelector("[data-pv-body]").innerHTML =
      '<div class="pv-card"><p class="pv-lead">' + e(pr.lead) + "</p>" +
      (pr.groups || []).map(function (g) { return '<h3 class="pv-h">' + e(g.title) + '</h3><ol class="pv-list">' + g.items.map(function (it, i) { return '<li><span class="pv-no" aria-hidden="true">혜택<b>' + (i + 1) + '</b></span><span><b>' + e(it[0]) + "</b><small>" + e(it[1]) + "</small></span></li>"; }).join("") + "</ol>"; }).join("") +
      (pr.facts && pr.facts.length ? '<ul class="pv-facts">' + pr.facts.map(function (x) { return "<li>✔ " + e(x) + "</li>"; }).join("") + "</ul>" : "") +
      '<p class="pv-note">' + e(pr.note) + '</p>' +
      '<div class="pv-cta"><a class="btn btn--call btn--lg" href="' + tel + '">📞 상담 연결 ' + e(phone) + '</a><a class="btn btn--fill btn--lg" href="apply.html?id=' + encodeURIComponent(f.id) + '&type=consult">✍ 프로모션 상담 신청</a></div>' +
      '<p class="pv-src">' + e(pr.period) + " · 실버타운연구소가 무료로 상담·연결해 드립니다</p></div>" + adminHtml(pr);
  }
  function open(btn) {
    var f = fac(), pr = f && f.promo; if (!pr) return;
    last = btn;
    dlg = document.createElement("div");
    dlg.className = "menu-view promo-view"; dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true"); dlg.setAttribute("aria-label", f.name + " " + (pr.label || "프로모션"));
    dlg.innerHTML = '<div class="mv-bar"><div class="mv-tt"><b>🎁 ' + e(f.name) + " · " + e(pr.label || "프로모션") + "</b><small>" + e(pr.period || "") + '</small></div><button type="button" class="mv-close" data-mv-close aria-label="닫기">✕ 닫기</button></div><div class="pv-body" data-pv-body></div>';
    document.body.appendChild(dlg); document.documentElement.classList.add("menu-lock");
    render(); dlg.querySelector("[data-mv-close]").focus();
  }
  function sha(t) { return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }); }
  function login() {
    var code = window.prompt("관리자 비밀번호를 입력하세요"); if (!code) return;
    if (!window.crypto || !crypto.subtle) { alert("이 브라우저에서는 관리자 보기를 쓸 수 없습니다."); return; }
    sha("st-admin:" + code.trim()).then(function (h) { if (h === HASH) { try { localStorage.setItem(KEY, h); } catch (x) {} render(); } else alert("비밀번호가 맞지 않습니다."); });
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target : null; if (!t) return;
    if (t.closest("[data-promo-open]")) { ev.preventDefault(); open(t.closest("[data-promo-open]")); return; }
    if (!dlg) return;
    if (t.closest("[data-mv-close]")) close();
    else if (t.closest("[data-pv-admin]")) login();
    else if (t.closest("[data-pv-logout]")) { try { localStorage.removeItem(KEY); } catch (x) {} render(); }
    else if (t === dlg) close();
  });
  document.addEventListener("keydown", function (ev) { if (dlg && ev.key === "Escape") close(); });
})();

