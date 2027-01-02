/* =========================================================================
   실버타운연구소 새 화면 (2027-01-02 개편): 테마 찾기, 검색, 배너, 새소식, 찜, 소식 알림 신청
   - 첫 화면(#home) 내용, news.html, alarm.html, saved.html, 시설 상세의 찜·소식 상자를 그립니다.
   - 시설 자료는 facilities.js, 소식 자료는 news.js 에서 읽습니다. 모양은 css/nol.css.
   ========================================================================= */
(function () {
  "use strict";
  function wm(v) { var a = Math.floor(v), b = Math.round((v - a) * 10); return a.toLocaleString("ko-KR") + "만" + (b ? " " + b + ",000" : "") + "원"; }
  var ALARM_URL = "https://script.google.com/macros/s/AKfycbx8gzEyEjfLuAbD-nRq1D0ml3DLJqyA5wLPVcUoQ3UWLz5PB7y69LBiI7RHoSarYFy6/exec"; // form.js 와 같은 접수 프로그램 (시트 "소식 알림 신청" 탭에 쌓임)
  var NEWS = window.NEWS || { checked: "", items: [] };
  function G(o, p) { return p.split(".").reduce(function (x, k) { return x == null ? x : x[k]; }, o); }
  function minMon(f) { return window.App.minOf(f, "monthly"); }

  /* ---------- 추가 조건 (list.js 조건 목록에 붙음) ---------- */
  var EXTRA = [
    { value: "mon200", label: "월 생활비 200만원 이하", test: function (f) { var v = minMon(f); return v > 0 && v <= 200; } },
    { value: "couple", label: "부부 비용 확인", test: function (f) { return (f.prices || []).some(function (p) { return p.mon2 > 0; }); } },
    { value: "nurse", label: "간호사 24시간", test: function (f) { return G(f, "medical.nurse24") === true; } },
    { value: "hospital", label: "종합병원 10분 이내", test: function (f) { var m = G(f, "medical.generalHospital.minutes"); return m > 0 && m <= 10; } },
    { value: "nursing", label: "단지 안 요양시설", test: function (f) { return !!G(f, "care.nursingHome"); } },
    { value: "station", label: "지하철역 걸어서 10분", test: function (f) { var m = G(f, "transport.subway.walkMinutes"); return m > 0 && m <= 10; } }
  ];
  /* ---------- 테마 메뉴 12개 (q: 목록 화면 조건) ---------- */
  var THEMES = [
    { key: "deposit",  label: "보증금",     icon: "calc",     q: { dep: ["d1", "d2"] }, desc: "보증금 3억 이하" },
    { key: "monthly",  label: "월 생활비",  icon: "receipt",  q: { x: ["mon200"] },     desc: "월 200만원 이하" },
    { key: "couple",   label: "부부 입주",  icon: "heart",    q: { x: ["couple"] },     desc: "부부 비용을 볼 수 있는 곳" },
    { key: "trial",    label: "체험 숙박",  icon: "bed",      q: { x: ["trial"] },      desc: "며칠 살아 볼 수 있는 곳" },
    { key: "nurse",    label: "24시간 간호",  icon: "shield",   q: { x: ["nurse"] },      desc: "간호사가 24시간 있는 곳" },
    { key: "hospital", label: "병원 가까이", icon: "building", q: { x: ["hospital"] },   desc: "종합병원 10분 이내" },
    { key: "medical",  label: "병원 연계",   icon: "care",     q: { x: ["medical"] },    desc: "병원과 이어진 곳" },
    { key: "nursing",  label: "요양시설",   icon: "home",     q: { x: ["nursing"] },    desc: "단지 안에 요양시설이 있는 곳" },
    { key: "station",  label: "역 가까이",  icon: "train",    q: { x: ["station"] },    desc: "지하철역 걸어서 10분" },
    { key: "shuttle",  label: "셔틀버스",   icon: "car",      q: { x: ["shuttle"] },    desc: "셔틀버스가 다니는 곳" },
    { key: "nature",   label: "전원생활",   icon: "tree",     q: { loc: ["전원형"] },   desc: "자연 속 전원형" },
    { key: "planned",  label: "개원 예정",  icon: "calendar", q: { x: ["planned"] },    desc: "앞으로 문을 여는 곳" }
  ];
  function themeHref(t) { var q = new URLSearchParams(); Object.keys(t.q).forEach(function (k) { q.set(k, t.q[k].join(",")); }); return "list.html?" + q; }
  function xTest(k, f) {
    var A = window.App, e = EXTRA.filter(function (x) { return x.value === k; })[0];
    if (e) return e.test(f);
    if (k === "medical") return (f.category || []).indexOf("의료특화형") > -1;
    if (k === "trial") return !!G(f, "trial.available");
    if (k === "shuttle") return !!G(f, "transport.shuttle.available");
    if (k === "planned") return !!A.isPlanned(f);
    return true;
  }
  function themeList(t) { var A = window.App; return A.FACILITIES.filter(function (f) { return A.matches(f, t.q) && (t.q.x || []).every(function (k) { return xTest(k, f); }); }); }
  function theme(k) { return THEMES.filter(function (t) { return t.key === k; })[0]; }

  /* ---------- 검색 (이름·지역·특징) ---------- */
  function norm(s) { return String(s || "").toLowerCase().replace(/[\s·()\-]/g, ""); }
  function hay(f) { return norm([f.name, f.region, f.district, f.address, f.locationType, f.type, (f.tags || []).join(" ")].join(" ")); }
  function qMatch(f, q) { var h = hay(f); return String(q || "").split(/\s+/).map(norm).filter(Boolean).every(function (w) { return h.indexOf(w.replace(/(실버타운|시니어타운)$/, "") || w) > -1; }); }
  function search(q) { return window.App.ALL.filter(function (f) { return qMatch(f, q); }).sort(function (a, b) { return (norm(b.name).indexOf(norm(q)) > -1) - (norm(a.name).indexOf(norm(q)) > -1); }); }

  /* ---------- 찜·최근 본 곳 (이 휴대폰·컴퓨터에만 저장) ---------- */
  function getL(k) { try { var v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v.filter(function (id) { return window.App.getFacility(id); }) : []; } catch (e) { return []; } }
  function setL(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function favs() { return getL("st_fav"); }
  function favBtn(f, cls) {
    var on = favs().indexOf(f.id) > -1;
    return '<button type="button" class="nfav' + (cls ? " " + cls : "") + '" data-fav="' + f.id + '" aria-pressed="' + on + '" aria-label="' + window.App.esc(f.name) + ' 찜하기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.6-4.7-7.6-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.6 2.7c0 5.5-7.6 10.2-7.6 10.2z"/></svg></button>';
  }
  function toast(html) {
    var t = document.querySelector(".ntoast"); if (t) t.remove();
    t = document.createElement("div"); t.className = "ntoast"; t.setAttribute("role", "status"); t.innerHTML = html; document.body.appendChild(t);
    setTimeout(function () { t.classList.add("out"); setTimeout(function () { t.remove(); }, 300); }, 4200);
  }
  function paintFav() {
    var v = favs();
    document.querySelectorAll("[data-fav]").forEach(function (b) { b.setAttribute("aria-pressed", v.indexOf(b.dataset.fav) > -1); });
    document.querySelectorAll("[data-fav-n]").forEach(function (b) { b.textContent = v.length || ""; b.hidden = !v.length; });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-fav]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var v = favs(), id = b.dataset.fav, i = v.indexOf(id);
    if (i > -1) v.splice(i, 1); else v.unshift(id);
    setL("st_fav", v); paintFav();
    if (i < 0) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
    toast(i < 0 ? '찜했습니다 <a href="alarm.html?id=' + id + '">소식 받기</a>' : "찜을 풀었습니다");
    document.dispatchEvent(new CustomEvent("nol:fav"));
  }, true);

  /* ---------- 소식 ---------- */
  var KIND = { move: "입주 모집", event: "행사·생활", meal: "식사", trial: "체험", video: "영상", news: "기사", care: "노후 제도" };
  var NTABS = [
    { key: "", label: "전체", t: null },
    { key: "move", label: "입주 모집", t: ["move"] },
    { key: "event", label: "행사·생활", t: ["event"] },
    { key: "meal", label: "식사·체험", t: ["meal", "trial"] },
    { key: "video", label: "영상·기사", t: ["video", "news"] },
    { key: "care", label: "노후 제도", t: ["care"] }
  ];
  var NICON = { move: "doc", event: "spark", meal: "bowl", trial: "bed", video: "video", news: "book", care: "shield" };
  function dateKo(d, y) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ""); return m ? (y ? m[1] + "년 " : "") + (+m[2]) + "월 " + (+m[3]) + "일" : ""; }
  function newsOf(ids, n) { var r = NEWS.items.filter(function (x) { return ids.indexOf(x.fid) > -1; }); return n ? r.slice(0, n) : r; }
  function isNew(x) { return x.d && (new Date(NEWS.checked) - new Date(x.d)) / 864e5 <= 3 && (Date.now() - new Date(x.d)) / 864e5 <= 21; }
  function newsRow(x, o) {
    var A = window.App, esc = A.esc, f = x.fid && A.getFacility(x.fid); o = o || {};
    var pics = f && f.images || [], k = pics.length ? (parseInt(x.id.replace(/\D/g, "").slice(-4), 10) || 0) % Math.min(pics.length, 4) : 0;
    var th = x.vid ? '<img src="https://i.ytimg.com/vi/' + esc(x.vid) + '/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><i class="nplay" aria-hidden="true"></i>'
      : pics.length && x.t !== "news" ? A.img(pics[k].src, 320, 320, "") : '<span class="nicon" aria-hidden="true">' + STICO(NICON[x.t] || "doc") + "</span>";
    return '<a class="nrow-news" href="' + esc(x.u) + '" target="_blank" rel="noopener"' + (x.vid ? ' data-yt="' + esc(x.vid) + '"' : "") + ">" +
      '<span class="nth">' + th + "</span><span class=\"ntx\"><span class=\"nk\">" + (isNew(x) ? '<em class="nnew">새 글</em>' : "") + "<b>" + esc(KIND[x.t] || "소식") + "</b>" + (f && !o.noName ? "<span>" + esc(f.name.replace(/\s*\(.*\)$/, "")) + "</span>" : "") + "</span>" +
      '<span class="nhl">' + esc(x.h) + "</span>" + (o.sum ? '<span class="ns">' + esc(x.s) + "</span>" : "") +
      '<span class="nd">' + dateKo(x.d) + " · " + esc(x.src) + "</span></span></a>";
  }

  /* ---------- 입주 혜택 (benefit.js) ---------- */
  var BEN = window.BENEFITS || { checked: "", items: [] }, BK = { cost: "비용 할인", trial: "체험", life: "생활 혜택" };
  function benList() { var t = new Date(Date.now() + 324e5).toISOString().slice(0, 10); return BEN.items.filter(function (b) { return !b.end || b.end >= t; }); }
  function benHref(id) { return "benefit.html" + (id ? "?id=" + id : "") + "#apply"; }
  function benNote() { return window.App.esc(BEN.note || "") + " (" + dateKo(BEN.checked, true) + " 확인)"; }
  function benItems(b) { // 혜택 이름만. 자세한 내용은 자료로 안내한다
    var esc = window.App.esc; return '<ul class="nben-u">' + b.p.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  var BPIC = { "seoul-101": 3, "seoul-005": 2, "gyeonggi-104": 3 };   // 슬라이드에 쓸 사진 번호(없으면 첫 사진)
  function benSlides(mini) { // 혜택 이름만 보여 주는 사진 슬라이드 (mini: 메뉴 아래 작은 띠 크기, 2027-01-02)
    var A = window.App, l = benList(), esc = A.esc; if (!l.length) return "";
    l = l.filter(function (b) { return b.ids.indexOf("seoul-005") > -1; }).concat(l.filter(function (b) { return b.ids.indexOf("seoul-005") < 0; }));   // VL르웨스트를 맨 앞에 (2027-01-02 대표님 지시)
    return '<section class="nbn nsb' + (mini ? " nbm" : "") + '" aria-label="특별 혜택" aria-roledescription="넘겨 보는 배너" data-bn' + (mini ? ' data-ms="8000"' : "") + '><div class="nbn-w"><div class="nbn-t" tabindex="0" role="region" aria-label="특별 혜택 ' + l.length + '장">' + l.map(function (b, i) {
      var f = A.getFacility(b.ids[0]), P = f && f.images || [], im = P[(BPIC[b.ids[0]] || 1) - 1] || P[0] || {};
      return '<a class="nbn-i" href="' + benHref(b.ids[0]) + '">' + A.img(im.src, 701, 480, "", !i) + '<span class="nsb-x"><i>' + (mini ? '<span class="nbm-mk" aria-hidden="true">' + STICO("home") + "</span>" : "") + '특별 혜택' + "</i><small>" + esc(b.name) + "</small><b>" + esc(b.h) + "</b><em>" + (mini ? "혜택 자세히 보기" : "자료 받아보기") + ARW + "</em></span></a>";
    }).join("") + '</div><div class="nbn-c"><span class="nbn-n" aria-hidden="true">1 / ' + l.length + '</span><button type="button" class="nbn-s" aria-label="배너 자동 넘김 멈추기"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ps" d="M9 6v12M15 6v12"/><path class="pl" d="M8.5 6l9 6-9 6z"/></svg></button></div></div>' + (mini ? '<div class="container nbm-all"><a href="benefit.html">전체 혜택 보기' + ARW + "</a></div>" : "") + "</section>";
  }
  function band() { // 메뉴 아래 얇은 띠 배너. 글과 주소는 data.js의 band에서 바꾼다
    var A = window.App, d = A.SITE.band; if (!d || !d.on) return "";
    return '<div class="container"><a class="nband" href="' + A.esc(d.href) + '"><span><b>' + A.esc(d.t) + "</b><small>" + A.esc(d.s) + '</small></span><i aria-hidden="true">' + STICO(d.icon) + "</i></a></div>";
  }

  /* ---------- 카드·가로줄 부품 ---------- */
  function card(f) {
    var A = window.App, esc = A.esc, im = (f.images || [])[0] || {}, d = A.minOf(f, "deposit"), m = A.minOf(f, "monthly");
    return '<article class="ncard"><a href="' + A.detailUrl(f) + '"><span class="nimg">' + A.img(im.src, 480, 480, f.name + " 사진") + (A.isPlanned(f) ? '<span class="nflag">' + A.statusBadge(f) + "</span>" : "") + "</span>" +
      '<b class="nn">' + esc(f.name.replace(/\s*\(.*\)$/, "")) + '</b><span class="np">' + esc(f.region + " " + (f.district || "").replace(/\s*\(.*\)$/, "")) + (f.locationType ? " · " + esc(f.locationType) : "") + "</span>" +
      '<span class="nw1"><i>보증금</i><b>' + (d ? A.moneyShort(d) + "원~" : "상담 확인") + '</b></span><span class="nw1"><i>월</i><b>' + (m ? wm(m) + "~" : "상담 확인") + "</b></span>" + A.costNote(f) + "</a>" + favBtn(f) + "</article>";
  }
  function hs(inner, label) {
    return '<div class="hs" data-hs><div class="hs-t" role="region" tabindex="0" aria-label="' + label + '">' + inner + '</div><button type="button" class="hs-b hs-p" aria-label="' + label + ' 이전">' + ARW + '</button><button type="button" class="hs-b hs-n" aria-label="' + label + ' 다음">' + ARW + "</button></div>";
  }
  var ARW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function initHs(root) {
    (root || document).querySelectorAll("[data-hs]:not([data-on])").forEach(function (h) {
      h.setAttribute("data-on", "1");
      var t = h.querySelector(".hs-t"), p = h.querySelector(".hs-p"), n = h.querySelector(".hs-n");
      function upd() { p.disabled = t.scrollLeft < 8; n.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8; h.classList.toggle("is-all", t.scrollWidth <= t.clientWidth + 8); }
      function go(d) { t.scrollBy({ left: d * Math.max(200, t.clientWidth * 0.8), behavior: calm ? "auto" : "smooth" }); }
      p.addEventListener("click", function () { go(-1); }); n.addEventListener("click", function () { go(1); });
      t.addEventListener("scroll", function () { requestAnimationFrame(upd); }, { passive: true });
      addEventListener("resize", upd); upd(); setTimeout(upd, 800);
    });
  }
  function sec(id, title, desc, body, more) {
    return '<section class="nsec" id="' + id + '" aria-labelledby="' + id + '-t"><div class="container"><div class="nsec-h"><h2 id="' + id + '-t">' + title + "</h2>" + (desc ? "<p>" + desc + "</p>" : "") + "</div>" + body +
      (more ? '<a class="nmore" href="' + more[1] + '"' + (/^http/.test(more[1]) ? ' target="_blank" rel="noopener"' : "") + '><span>' + more[0] + "</span>" + ARW + "</a>" : "") + "</div></section>";
  }
  function chipTabs(name, list, cur) { return '<div class="nchips" role="group" aria-label="' + name + '">' + list.map(function (c, i) { return '<button type="button" class="nchip" data-i="' + i + '" aria-pressed="' + (i === (cur || 0)) + '">' + c + "</button>"; }).join("") + "</div>"; }

  /* ---------- 배너 (스스로 넘어가되 언제든 멈출 수 있음) ---------- */
  function bannerHtml() {
    var A = window.App, B = [
      { t: "deposit", h: "보증금 3억 이하", s: "보증금 3억원 이하인 %곳", b: "비용 알아보기", im: "images/ai-story-couple.jpg" },
      { t: "nurse", h: "간호사가 24시간", s: "24시간 간호사가 있는 실버타운 %곳", b: "시설 알아보기", im: "images/ai-story-nurse.jpg" },
      { t: "trial", h: "입주 전 미리 살아보기", s: "숙박 체험이 가능한 실버타운 %곳", b: "체험 알아보기", im: "images/ai-story-trial.jpg" },
      { t: "planned", h: "새로 문을 여는 실버타운", s: "문을 열 예정인 실버타운 %곳", b: "입주 소식 보기", im: "images/ai-kv-urban.jpg" }];
    return '<section class="nbn" aria-label="테마별 실버타운" aria-roledescription="넘겨 보는 배너" data-bn><div class="container"><div class="nbn-w"><div class="nbn-t" tabindex="0" role="region" aria-label="배너 ' + B.length + '장">' + B.map(function (b, i) {
      var t = theme(b.t);
      return '<a class="nbn-i" href="' + themeHref(t) + '">' + A.img(b.im, i ? 680 : 701, 480, "", !i) + '<span class="nbn-x"><b>' + b.h + "</b><span>" + b.s.replace("%", themeList(t).length) + "</span><em>" + b.b + ARW + "</em></span></a>";
    }).join("") + '</div><div class="nbn-c"><span class="nbn-n" aria-hidden="true">1 / ' + B.length + '</span><button type="button" class="nbn-s" aria-label="배너 자동 넘김 멈추기"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ps" d="M9 6v12M15 6v12"/><path class="pl" d="M8.5 6l9 6-9 6z"/></svg></button></div></div></div></section>';
  }
  function initBanner(w) {
    var t = w.querySelector(".nbn-t"), n = w.querySelector(".nbn-n"), s = w.querySelector(".nbn-s"), on = !calm, hold = 0, seen = true, N = t.children.length;
    function step() { var a = t.children[0], b = t.children[1]; return b ? b.offsetLeft - a.offsetLeft : t.clientWidth; }
    function at() { return Math.round(t.scrollLeft / step()); }
    function upd() { var end = t.scrollLeft > t.scrollWidth - t.clientWidth - 8; n.textContent = (end ? N : at() + 1) + " / " + N; }
    function paint() { w.classList.toggle("is-stop", !on); s.setAttribute("aria-label", on ? "배너 자동 넘김 멈추기" : "배너 자동 넘김 켜기"); }
    t.addEventListener("scroll", function () { requestAnimationFrame(upd); }, { passive: true });
    s.addEventListener("click", function () { on = !on; hold = 0; paint(); });
    ["pointerdown", "touchstart", "wheel", "focusin", "mouseenter"].forEach(function (ev) { t.addEventListener(ev, function () { hold = Date.now() + 12000; }, { passive: true }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }, { threshold: .5 }).observe(w);
    setInterval(function () {
      if (!on || !seen || document.hidden || Date.now() < hold) return;
      var end = t.scrollLeft > t.scrollWidth - t.clientWidth - 8;
      t.scrollTo({ left: end ? 0 : (at() + 1) * step(), behavior: "smooth" });
    }, +w.dataset.ms || 6000);
    paint(); upd();
  }

  /* ---------- 첫 화면 ---------- */
  function alarmBand(id) {
    return '<a class="nalarm" href="alarm.html' + (id ? "?id=" + id : "") + '"><span class="nalarm-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 21h4"/></svg></span><span><b>관심 실버타운 소식 받아보세요</b><small>입주 모집부터 새로운 생활 소식까지</small></span><em>알림 신청</em></a>';
  }
  function bigCard(k, title, desc, im) {
    var A = window.App, t = theme(k), l = themeList(t).slice().sort(function (a, b) { return A.badgeRank(a) - A.badgeRank(b); });
    return '<section class="nbig" aria-label="' + title + '"><a class="nbig-h" href="' + themeHref(t) + '">' + A.img(im, 680, 480, "") + '<span><b>' + title + "</b><small>" + desc + '</small><em>' + l.length + "곳 보기" + ARW + '</em></span></a><div class="nbig-l">' +
      l.slice(0, 3).map(function (f) { var m = A.minOf(f, "monthly"); return '<a href="' + A.detailUrl(f) + '">' + A.img(((f.images || [])[0] || {}).src, 320, 320, "") + "<b>" + A.esc(f.name.replace(/\s*\(.*\)$/, "")) + "</b><span>" + (m ? "월 " + wm(m) + "~" : "상담 확인") + "</span></a>"; }).join("") + "</div></section>";
  }
  /* 내 조건으로 찾기 (2027-01-02 사업 전략: 조건을 고르면 추천 → 조건 저장하고 소식 받기) */
  var FIT = [["n", "몇 분이 입주하시나요?", ["혼자", "부부 두 분"], -1], ["rg", "희망 지역", ["지역 무관", "서울", "경기·인천", "부산·경남", "그 외 지방"], 0],
    ["dep", "보증금 예산", ["3억 원 이하", "5억 원 이하", "10억 원 이하", "제한 없음"], 3], ["mon", "한 달 생활비", ["150만 원 이하", "250만 원 이하", "350만 원 이하", "제한 없음"], 3]];
  var FIT_DEP = [30000, 50000, 100000, Infinity], FIT_MON = [150, 250, 350, Infinity];
  function fitMon(p, two) { return two ? p.mon2 : (p.mon1 != null ? p.mon1 : p.mon2 != null ? 0 : p.monthly); }
  /* 보증금과 생활비를 같은 평형(가격 줄)에서 함께 맞춰 봄. 제한이 없는 항목은 금액을 몰라도 통과 */
  function fitRows(f, two, dmax, mmax) { return (f.prices || []).filter(function (p) { var m = fitMon(p, two); return (dmax === Infinity || (p.deposit > 0 && p.deposit <= dmax)) && (mmax === Infinity || (m > 0 && m <= mmax)); }); }
  function mapBand() {
    var n = window.App.FACILITIES.filter(function (f) { return f.geo && f.geo.lat; }).length;
    var art = '<svg class="nmap-art" viewBox="0 0 120 64" aria-hidden="true"><path class="r" d="M0 46c18-6 30 4 48-4s26-22 44-20 20 8 28 6"/><path class="r" d="M0 20c14 4 24-6 40-2s22 14 36 12 28-12 44-10"/><path class="g" d="M30 0v64M74 0v64M0 34h120"/><g class="p"><path d="M44 30c0-5 3.6-9 8-9s8 4 8 9c0 6-8 13-8 13s-8-7-8-13z"/><circle cx="52" cy="30" r="2.6"/></g><circle class="d" cx="88" cy="40" r="4"/><circle class="d" cx="22" cy="28" r="3.5"/><circle class="d" cx="100" cy="16" r="3"/></svg>';
    return '<section class="nmapb" aria-labelledby="nmap-h"><div class="container"><h2 id="nmap-h" class="nmap-h">지도로 실버타운 찾기</h2><a class="nmap" href="map.html"><span class="nmap-ic" aria-hidden="true">' + STICO("pin") + '</span><span class="nmap-t"><b>위치와 비용을 지도에서 한눈에</b><small>전국 ' + n + '곳, 지역과 조건으로 골라 보기</small></span>' + art + '<span class="nmap-go" aria-hidden="true">' + ARW + "</span></a></div></section>";
  }
  function homeHtml() {
    var A = window.App, S = A.SITE, esc = A.esc, F = A.FACILITIES, h = "";   // 맨 위 특별 혜택 슬라이드는 뺌(2027-01-02 대표님 지시), 메뉴의 "특별 혜택"으로 바로 이동
    h += '<section class="ntop" aria-labelledby="ntop-h"><div class="container"><h1 id="ntop-h">어떤 실버타운을 찾으세요?</h1>' +
      '<nav class="ngrid" aria-label="테마별 실버타운">' + THEMES.filter(function (t) { return t.key !== "nature" && t.key !== "planned"; }).map(function (t) { return '<a href="' + themeHref(t) + '"><span class="ngi" aria-hidden="true">' + STICO(t.icon) + "</span><b>" + t.label + '</b><small class="sr-only">' + t.desc + " " + themeList(t).length + "곳</small></a>"; }).join("") + "</nav></div></section>";
    h += benSlides(true) || band();   // 작은 혜택 슬라이드(없으면 띠 배너)
    h += mapBand();   // 혜택 배너 아래 "지도로 찾기" 한 줄 카드 (2027-01-02 대표님 지시: 메뉴에서 빼서 따로)
    h += '<div id="nmine"></div>';
    h += sec("ncost", "실버타운 비용 비교", "보증금과 월 생활비를 비교해 보세요.", chipTabs("실버타운 종류", ["전체", "도심형", "도심근교형", "전원형", "개원 예정"]) + '<div id="ncost-l"></div>', ["전체보기", "list.html"]);
    h += bannerHtml();
    h += sec("nnews", "실버타운 새소식", "행사, 입주 모집, 새로운 소식을 확인하세요.", '<div class="nnews-l">' + pickNews(6).map(function (x) { return newsRow(x); }).join("") + "</div>", ["새소식 " + NEWS.items.length + "개 전체보기", "news.html"]).replace("</section>", '<div class="container">' + alarmBand() + "</div></section>");
    h += '<section class="nsec" aria-label="생활 모습으로 찾기"><div class="container nbigs">' + bigCard("nurse", "의료와 건강관리", "간호사, 병원, 요양시설을 확인해 보세요.", "images/ai-story-nurse.jpg") + bigCard("trial", "미리 체험해 보세요", "숙박과 식사 체험이 가능한 곳을 찾아보세요.", "images/ai-story-meal.jpg") + "</div></section>";
    var rec = (S.recommendPick || []).map(A.getFacility).filter(Boolean);
    if (rec.length) h += sec("nrec", esc(S.recommendTitle), "", hs(rec.map(card).join(""), esc(S.recommendTitle)));
    var R = [["서울", "area-seoul.html"], ["경기", "area-gyeonggi.html"], ["인천", "area-incheon.html"], ["부산", "area-busan.html"]].map(function (r) { var l = F.filter(function (f) { return f.region === r[0]; }); return { n: r[0], u: r[1], c: l.length, im: (((l.sort(function (a, b) { return A.badgeRank(a) - A.badgeRank(b); })[0] || {}).images || [])[0] || {}).src }; });
    R.push({ n: "지방", u: "local.html", c: A.LOCAL.length, im: (((A.LOCAL.filter(function (f) { return (f.images || []).length; })[0] || {}).images || [])[0] || {}).src });
    h += sec("narea", "지역별 실버타운", "살고 싶은 지역에서 찾아보세요.", '<div class="narea">' + R.map(function (r) { return '<a href="' + r.u + '">' + A.img(r.im, 320, 320, "") + "<span><b>" + r.n + "</b><small>" + r.c + "곳</small></span></a>"; }).join("") + "</div>");
    var vs = NEWS.items.filter(function (x) { return x.vid; }).slice(0, 10);
    if (vs.length) h += sec("nvid", "영상으로 둘러보기", "각 실버타운과 실버타운연구소가 올린 영상입니다.", hs(vs.map(function (x) { var f = A.getFacility(x.fid); return '<a class="nvid" href="' + esc(x.u) + '" target="_blank" rel="noopener" data-yt="' + esc(x.vid) + '"><span class="nimg"><img src="https://i.ytimg.com/vi/' + esc(x.vid) + '/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><i class="nplay" aria-hidden="true"></i></span><b>' + esc(x.h) + "</b><small>" + esc(f ? f.name : x.src) + " · " + dateKo(x.d) + "</small></a>"; }).join(""), "영상"), ["유튜브에서 더 보기", (S.profile.youtube || "https://www.youtube.com/@SILVERTOWN00")]);
    /* 내 조건으로 찾기: 2027-01-02 대표님 지시로 첫 화면에서 뺌(코드는 남겨 둠, 다시 쓰려면 아래 줄의 // 를 지우면 됨) */
    // h += sec("nfit", "내 조건으로 찾기", "원하시는 지역과 예산을 고르시면 알맞은 실버타운을 찾아드립니다.", '<form class="nfit" novalidate>' + FIT.map(function (q) { return '<fieldset class="nf"><legend class="nf-l">' + q[1] + '</legend><div class="ncks nfit-o">' + q[2].map(function (o, i) { return nck(q[0], String(i), o, i === q[3], "radio"); }).join("") + '</div>' + (q[3] < 0 ? '<p class="nerr" id="nfit-e" role="alert"></p>' : "") + "</fieldset>"; }).join("") + '<button class="nbtn nbtn--dark nbtn--xl" type="submit">조건에 맞는 실버타운 보기</button></form><div class="ncalc-o nfit-r" aria-live="polite"></div>');
    h += sec("nask", "궁금한 것을 물어보세요", "", '<div class="nask"><a href="guide.html"><span class="ngi" aria-hidden="true">' + STICO("shield") + "</span><b>보증금 안전 가이드</b><small>계약 전에 확인할 것</small></a><a href=\"qna.html\"><span class=\"ngi\" aria-hidden=\"true\">" + STICO("book") + '</span><b>100문 100답</b><small>많이 묻는 질문과 답</small></a><button type="button" data-open-chat><span class="ngi" aria-hidden="true">' + STICO("chat") + "</span><b>바로 물어보기</b><small>자료에서 찾아 답합니다</small></button></div>");
    var P = S.profile || {};
    h += '<section class="nsec"><div class="container"><div class="nwho">' + (P.photo ? '<img src="' + esc(P.photo) + '" alt="' + esc(P.name) + ' 대표" width="240" height="300" loading="lazy">' : "") + '<div><p class="nwho-r">' + esc(P.role) + '</p><h2>' + esc(P.name) + '</h2><p>직접 방문한 경험과 조사한 자료를 바탕으로 실버타운 정보를 전해 드립니다.</p><div class="nwho-l"><a href="' + esc(P.youtube) + '" target="_blank" rel="noopener">유튜브</a><a href="https://blog.naver.com/silvertown100" target="_blank" rel="noopener">블로그</a>' + (P.cafe ? '<a href="' + esc(P.cafe) + '" target="_blank" rel="noopener">네이버 카페</a>' : "") + '<a href="app.html">앱 설치</a></div></div></div></div></section>';
    return h;
  }
  /* 첫 화면 소식: 시설과 종류가 겹치지 않게 최근 것부터 */
  function pickNews(n) {
    var out = [], fid = {}, kind = {};
    [1, 2].forEach(function (lim) { NEWS.items.forEach(function (x) {
      if (out.length >= n || out.indexOf(x) > -1) return; var fk = x.fid || x.id;
      if (fid[fk] || (kind[x.t] || 0) >= lim) return; fid[fk] = 1; kind[x.t] = (kind[x.t] || 0) + 1; out.push(x);
    }); });
    return out.sort(function (a, b) { return b.d.localeCompare(a.d); });
  }
  function initHome(root) {
    var A = window.App, F = A.FACILITIES, box = root.querySelector("#ncost-l"), KEY = ["", "도심형", "도심근교형", "전원형", "planned"];
    function draw(i) {
      var k = KEY[i], l = F.filter(function (f) { return k === "planned" ? A.isPlanned(f) : !A.isPlanned(f) && (!k || f.locationType === k); });
      l = l.filter(function (f) { return k === "planned" || A.minOf(f, "deposit"); }).sort(function (a, b) { return (A.minOf(a, "deposit") || 9e9) - (A.minOf(b, "deposit") || 9e9); });
      box.innerHTML = (k === "planned" ? "" : '<p class="nhint">보증금이 낮은 순서입니다.</p>') + hs(l.slice(0, 12).map(card).join(""), "비용 비교");
      box.classList.remove("nin"); void box.offsetWidth; box.classList.add("nin"); initHs(box);
      root.querySelector("#ncost .nmore").href = k === "planned" ? "list.html?x=planned" : k ? "list.html?loc=" + encodeURIComponent(k) + "&sort=dep" : "list.html?sort=dep";
    }
    root.querySelector("#ncost .nchips").addEventListener("click", function (e) {
      var b = e.target.closest(".nchip"); if (!b) return;
      this.querySelectorAll(".nchip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); draw(+b.dataset.i);
    });
    draw(0);
    function mine() {
      var v = favs(), r = getL("st_recent").filter(function (id) { return v.indexOf(id) < 0; }), l = v.concat(r).slice(0, 8).map(A.getFacility), m = root.querySelector("#nmine");
      if (!l.length) { m.innerHTML = ""; return; }
      var nn = newsOf(v).filter(isNew).slice(0, 3);
      m.innerHTML = sec("nmy", v.length ? "찜한 곳과 최근 본 곳" : "최근 본 실버타운", "", '<div class="nmy">' + l.map(function (f) { return '<a href="' + A.detailUrl(f) + '">' + A.img(((f.images || [])[0] || {}).src, 320, 320, "") + "<b>" + A.esc(f.name.replace(/\s*\(.*\)$/, "")) + "</b></a>"; }).join("") + "</div>" + (nn.length ? '<p class="nhint">찜한 곳에 새 글이 있습니다.</p><div class="nnews-l">' + nn.map(function (x) { return newsRow(x); }).join("") + "</div>" : ""), ["찜한 곳 모두 보기", "saved.html"]);
    }
    mine(); document.addEventListener("nol:fav", mine);
    var fit = root.querySelector(".nfit");
    if (fit) fit.addEventListener("change", function () { fit.querySelector("#nfit-e").textContent = ""; });
    if (fit) fit.addEventListener("submit", function (e) {
      e.preventDefault();
      var pick = {}; FIT.forEach(function (q) { var c = fit.querySelector('input[name="' + q[0] + '"]:checked'); pick[q[0]] = c ? +c.value : -1; });
      if (pick.n < 0) { var er = fit.querySelector("#nfit-e"); er.textContent = "몇 분이 입주하시는지 골라 주세요."; fit.querySelector('input[name="n"]').focus(); er.closest(".nf").scrollIntoView({ block: "center" }); return; }
      var two = pick.n === 1, rg = pick.rg ? FIT[1][2][pick.rg] : "", dmax = [30000, 50000, 100000, Infinity][pick.dep], mmax = [150, 250, 350, Infinity][pick.mon], out = root.querySelector(".nfit-r");
      var hit = F.filter(function (f) { return !A.isPlanned(f) && (!rg || (rg === "그 외 지방" ? ["서울", "경기", "인천", "부산", "울산", "경남"].indexOf(f.region) < 0 : A.regionGroup(f) === rg)); }).map(function (f) {
        var rows = fitRows(f, two, dmax, mmax), ms = rows.map(function (p) { return fitMon(p, two); }).filter(function (x) { return x > 0; }), ds = rows.map(function (p) { return p.deposit; }).filter(function (x) { return x > 0; });
        return { f: f, ok: rows.length > 0 || (dmax === Infinity && mmax === Infinity), c: ms.length ? Math.min.apply(null, ms) : 0, d: ds.length ? Math.min.apply(null, ds) : 0 };
      }).filter(function (x) { return x.ok; }).sort(function (a, b) { return (a.c || 9e9) - (b.c || 9e9); });
      var cond = FIT.map(function (q) { return q[2][pick[q[0]]]; }).map(function (v, i) { return v === "제한 없음" ? (i === 2 ? "보증금" : "생활비") + " 제한 없음" : i === 2 ? "보증금 " + v : i === 3 ? "월 생활비 " + v : v; }).join(" · ");
      function li(x) { return '<li><a href="' + A.detailUrl(x.f) + '"><b>' + A.esc(x.f.name) + "</b><span>" + (x.c ? "월 " + wm(x.c) + "~" : "월 생활비 상담 확인") + " · 보증금 " + (x.d ? A.money(x.d) + "~" : A.priceFrom(x.f, "deposit")) + "</span>" + A.costNote(x.f) + "</a></li>"; }
      out.innerHTML = (hit.length ? '<p class="ncalc-s">조건에 맞는 실버타운이 총 <b>' + hit.length + "곳</b> 있습니다.<br>" + (two ? "부부 두 분" : "혼자") + " 기준이며, 실제 비용은 평형과 식사 횟수 등에 따라 달라질 수 있습니다.</p><ul>" + hit.slice(0, 8).map(li).join("") + "</ul>" +
          (hit.length > 8 ? '<ul class="nfit-more" hidden>' + hit.slice(8).map(li).join("") + '</ul><button type="button" class="nmore nfit-mb"><span>' + (hit.length - 8) + "곳 더 보기</span>" + ARW + "</button>" : "")
        : '<p class="ncalc-s">현재 조건에 맞는 실버타운을 찾지 못했습니다.<br>지역이나 예산을 조금 넓혀 보세요.<br>조건을 남겨 주시면 관련 소식을 문자로 알려드립니다.</p>') +
        '<div class="nfit-s"><b>내 조건에 맞는 소식을 받아보세요</b><p>새로 문을 여는 실버타운과 특별 입주 혜택을 문자로 알려드립니다.</p><a class="nbtn nbtn--dark nbtn--xl" href="alarm.html?cond=' + encodeURIComponent(cond) + '">내 조건 저장하고 알림 받기</a></div>';
      var mb = out.querySelector(".nfit-mb"); if (mb) mb.addEventListener("click", function () { out.querySelector(".nfit-more").hidden = false; mb.remove(); });
      out.scrollIntoView({ block: "start", behavior: "smooth" });
    });
    root.querySelectorAll("[data-bn]").forEach(initBanner); initHs(root);
  }

  /* ---------- 머리 검색창 ---------- */
  function initSearch() {
    var f = document.querySelector(".nh-s"); if (!f) return;
    var A = window.App, inp = f.querySelector("input"), box = f.querySelector(".nh-p"), x = f.querySelector(".nh-x");
    var q0 = A.qs("q"); if (q0 && /list\.html$/.test(location.pathname)) inp.value = q0;
    function row(f2) { return '<a class="nh-r" href="' + A.detailUrl(f2) + '">' + A.img(((f2.images || [])[0] || {}).src, 320, 320, "") + "<span><b>" + A.esc(f2.name) + "</b><small>" + A.esc(f2.region + " " + (f2.district || "")) + "</small></span></a>"; }
    function draw() {
      var q = inp.value.trim(); x.hidden = !q;
      if (!q) {
        var r = getL("st_recent").slice(0, 3).map(A.getFacility);
        box.innerHTML = (r.length ? '<p class="nh-l">최근 본 실버타운</p>' + r.map(row).join("") : "") + '<p class="nh-l">많이 찾는 조건</p><div class="nchips">' + ["deposit", "monthly", "couple", "trial", "nurse", "station"].map(function (k) { var t = theme(k); return '<a class="nchip" href="' + themeHref(t) + '">' + t.desc + "</a>"; }).join("") + "</div>";
      } else {
        var l = search(q), th = THEMES.filter(function (t) { return norm(t.label + t.desc).indexOf(norm(q)) > -1; }).slice(0, 3);
        box.innerHTML = l.slice(0, 6).map(row).join("") + (th.length ? '<div class="nchips">' + th.map(function (t) { return '<a class="nchip" href="' + themeHref(t) + '">' + t.desc + "</a>"; }).join("") + "</div>" : "") +
          (l.length ? (l.length > 6 ? '<button type="submit" class="nh-all">' + l.length + "곳 모두 보기</button>" : "") : '<p class="nh-none">찾는 이름이 없습니다. <a href="apply.html">상담으로 물어보기</a></p>');
      }
    }
    function open() { draw(); box.hidden = false; f.classList.add("is-open"); }
    function close() { box.hidden = true; f.classList.remove("is-open"); }
    inp.addEventListener("focus", open); inp.addEventListener("input", open);
    x.addEventListener("click", function () { inp.value = ""; inp.focus(); open(); });
    f.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); inp.blur(); } });
    document.addEventListener("pointerdown", function (e) { if (!f.contains(e.target)) close(); });
    f.addEventListener("focusout", function () { setTimeout(function () { if (!f.contains(document.activeElement)) close(); }, 120); });
    f.addEventListener("submit", function (e) { if (!inp.value.trim()) { e.preventDefault(); location.href = "list.html"; } });
  }

  /* ---------- 새소식 쪽 ---------- */
  function pageNews() {
    var root = document.getElementById("news-page"); if (!root) return;
    var A = window.App, esc = A.esc, p = new URLSearchParams(location.search), st = { k: p.get("k") || "", fid: p.get("id") || "", n: 14 };
    var ids = NEWS.items.reduce(function (o, x) { if (x.fid) o[x.fid] = (o[x.fid] || 0) + 1; return o; }, {});
    root.innerHTML = '<div class="container npage"><h1>실버타운 새소식</h1><p class="npage-d">매주 한 번 각 실버타운 홈페이지와 공식 채널, 정부 발표를 살펴보고 정리합니다. 마지막 확인 ' + dateKo(NEWS.checked, true) + "</p>" + alarmBand() +
      '<div class="nbarx">' + chipTabs("소식 종류", NTABS.map(function (t) { return t.label; }), Math.max(0, NTABS.map(function (t) { return t.key; }).indexOf(st.k))) +
      '<label class="nsel"><span class="sr-only">실버타운 고르기</span><select class="select" id="nn-f"><option value="">모든 실버타운</option>' + (favs().length ? '<option value="fav">찜한 곳만</option>' : "") + A.ALL.filter(function (f) { return ids[f.id]; }).map(function (f) { return '<option value="' + f.id + '">' + esc(f.name) + " (" + ids[f.id] + ")</option>"; }).join("") + "</select></label></div>" +
      '<p class="ncount" aria-live="polite"></p><div class="nnews-l nnews-p"></div><button type="button" class="nmore" hidden><span>더 보기</span></button>' +
      '<p class="nhint">제목과 요약은 실버타운연구소가 원문을 읽고 쉽게 줄여 쓴 것입니다. 누르면 원문이 열립니다. 일정과 조건은 바뀔 수 있으니 방문 전에 확인해 주세요.</p></div>';
    var sel = root.querySelector("#nn-f"), list = root.querySelector(".nnews-p"), more = root.querySelector("button.nmore"); sel.value = st.fid; if (sel.value !== st.fid) st.fid = sel.value = "";
    function draw() {
      var T = NTABS.filter(function (t) { return t.key === st.k; })[0] || NTABS[0], fv = favs();
      var l = NEWS.items.filter(function (x) { return (!T.t || T.t.indexOf(x.t) > -1) && (!st.fid || (st.fid === "fav" ? fv.indexOf(x.fid) > -1 : x.fid === st.fid)); });
      root.querySelector(".ncount").textContent = "소식 " + l.length + "개";
      list.innerHTML = l.slice(0, st.n).map(function (x) { return newsRow(x, { sum: true }); }).join("") || '<p class="nempty">아직 등록된 소식이 없습니다.</p>';
      more.hidden = l.length <= st.n;
      var q = new URLSearchParams(); if (st.k) q.set("k", st.k); if (st.fid) q.set("id", st.fid); history.replaceState(null, "", "news.html" + (q.toString() ? "?" + q : ""));
      var b = root.querySelector(".nalarm"); b.href = "alarm.html" + (st.fid && st.fid !== "fav" ? "?id=" + st.fid : "");
    }
    root.querySelector(".nchips").addEventListener("click", function (e) { var b = e.target.closest(".nchip"); if (!b) return; this.querySelectorAll(".nchip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); st.k = NTABS[+b.dataset.i].key; st.n = 14; draw(); });
    sel.addEventListener("change", function () { st.fid = sel.value; st.n = 14; draw(); });
    more.addEventListener("click", function () { var i = st.n; st.n += 14; draw(); var a = list.children[i]; if (a) a.focus({ preventScroll: true }); });
    draw();
  }

  /* ---------- 찜한 곳 쪽 ---------- */
  function pageSaved() {
    var root = document.getElementById("saved-page"); if (!root) return;
    var A = window.App;
    function draw() {
      var v = favs().map(A.getFacility), r = getL("st_recent").map(A.getFacility), nn = newsOf(favs(), 6);
      root.innerHTML = '<div class="container npage"><h1>찜한 실버타운</h1>' + (v.length ? '<p class="npage-d">' + v.length + "곳을 찜했습니다. 이 휴대폰이나 컴퓨터에만 저장됩니다.</p>" + '<div class="card-grid">' + v.map(function (f) { return A.facilityCard(f); }).join("") + "</div>" +
        '<div class="nact">' + '<a class="nbtn nbtn--dark" href="alarm.html?id=' + favs().join(",") + '">찜한 곳 소식 받기</a><a class="nbtn" href="apply.html?type=consult&id=' + favs().slice(0, 5).join(",") + '">찜한 곳 상담 신청</a></div>'
        : '<div class="nempty"><p>아직 찜한 곳이 없습니다.<br>사진 옆 하트를 누르면 여기에 모입니다.</p><a class="nbtn nbtn--dark" href="list.html">실버타운 찾아보기</a></div>') +
        (nn.length ? '<h2 class="npage-h">찜한 곳의 새소식</h2><div class="nnews-l">' + nn.map(function (x) { return newsRow(x, { sum: true }); }).join("") + "</div>" : "") +
        (r.length ? '<h2 class="npage-h">최근 본 실버타운</h2>' + hs(r.map(card).join(""), "최근 본 실버타운") : "") + "</div>";
      initHs(root);
    }
    draw(); document.addEventListener("nol:fav", draw);
  }

  /* ---------- 신청 양식 공통 (소식 알림, 입주 혜택) ---------- */
  function phoneFmt(ph) { var d = ph.value.replace(/\D/g, "").slice(0, 11); ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4); }
  function nck(name, v, label, on, type) { var esc = window.App.esc; return '<label class="nck"><input type="' + (type || "checkbox") + '" name="' + name + '" value="' + esc(v) + '"' + (on ? " checked" : "") + "><span>" + esc(label) + "</span></label>"; }
  function vals(form, n) { return [].filter.call(form.querySelectorAll('[name="' + n + '"]'), function (i) { return i.checked; }).map(function (i) { return i.value; }); }
  function fromInfo() { var utm = window.App.getUtm() || {}; return { "신청 페이지": location.href, "유입 경로": [utm.source, utm.medium, utm.campaign].filter(Boolean).join(" / ") || utm.referrer || document.referrer || "", "기기": /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "모바일" : "PC" }; }
  function send(pl) { return fetch(ALARM_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(pl) }).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok || j.kind !== pl.kind) throw 0; return j; }); }

  /* ---------- 입주 혜택 쪽 ---------- */
  function pageBenefit() {
    var root = document.getElementById("benefit-page"); if (!root) return;
    var A = window.App, S = A.SITE, esc = A.esc, phone = S.contact.phone, L = benList(), pre = (A.qs("id") || "").split(",");
    function has(b) { return b.ids.some(function (i) { return pre.indexOf(i) > -1; }); }
    root.innerHTML = '<div class="container npage nbp"><h1>실버타운 특별 혜택 모아보기</h1><p class="npage-d">시설별 입주 혜택과 체험 프로그램을 살펴보고 자세한 안내 자료를 받아보세요.</p>' +
      '<p class="nbp-d">매주 공식 글을 다시 확인합니다. 마지막 확인 ' + dateKo(BEN.checked, true) + "</p>" +
      '<a class="nben-go nbp-go" href="#apply">자료 받아보기' + ARW + "</a>" +
      '<div class="nbp-g"><div class="nbp-l">' + L.map(function (b) {
        var f = A.getFacility(b.ids[0]), im = (f && f.images || [])[0] || {};
        return '<article class="nbc" id="b-' + b.ids[0] + '"><div class="nbc-h">' + (im.src ? A.img(im.src, 320, 320, "") : "") + '<div><span class="nbc-k">' + esc(BK[b.k] || "혜택") + "</span><h2>" + esc(b.name) + '</h2></div></div>' + benItems(b) +
          '<div class="nbc-b"><button type="button" class="nbtn nbtn--dark" data-ben="' + b.ids[0] + '">이곳 자료 받아보기</button>' + b.ids.map(function (i) { var g = A.getFacility(i); return g ? '<a class="nbtn" href="' + A.detailUrl(g) + '">' + (b.ids.length > 1 ? esc(g.district ? g.name.replace(/^케어닥 케어홈 /, "") : g.name) : "시설 보기") + "</a>" : ""; }).join("") + "</div></article>";
      }).join("") + '<p class="nhint">' + benNote() + '</p></div><div class="nbp-f" id="apply" tabindex="-1"><div class="nbf">' +
      '<div class="nbf-h"><span aria-hidden="true">' + STICO("doc") + "</span><h2>입주 혜택 자료 신청</h2><p>입주 혜택 자료를 문자 또는 이메일로 받아보실 수 있습니다. 편한 방법을 선택해 주세요.</p></div>" +
      '<form class="nform" novalidate><div class="nf"><label class="nf-l" for="bn-ph">휴대폰 번호 <em>필수</em></label><input class="input" id="bn-ph" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="13" placeholder="010-0000-0000" aria-describedby="bn-e1"><p class="nerr" id="bn-e1" role="alert"></p></div>' +
      '<fieldset class="nf"><legend class="nf-l">관심 실버타운 <em>여러 곳 선택</em></legend><div class="ncks ncks--1">' + nck("fac", "all", "전체 혜택 자료", !L.some(has)) + L.map(function (b) { return nck("fac", b.ids.join("+"), b.name, has(b)); }).join("") + '</div><p class="nerr" id="bn-e0" role="alert"></p></fieldset>' +
      '<fieldset class="nf"><legend class="nf-l">받을 방법</legend><div class="ncks ncks--2">' + nck("way", "문자", "문자", true, "radio") + nck("way", "이메일", "이메일", false, "radio") + "</div></fieldset>" +
      '<div class="nf" id="bn-mbox" hidden><label class="nf-l" for="bn-ml">이메일 주소 <em>필수</em></label><input class="input" id="bn-ml" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="100" placeholder="name@naver.com" aria-describedby="bn-mh bn-e3"><p class="nhint" id="bn-mh">자료를 받으실 이메일 주소를 정확히 입력해 주세요.</p><p class="nerr" id="bn-e3" role="alert"></p></div>' +
      '<div class="nf"><label class="nf-l" for="bn-nm">성함 <em>선택</em></label><input class="input" id="bn-nm" name="name" type="text" autocomplete="name" maxlength="30"></div>' +
      '<div class="nf nagree"><label class="nck nck--a"><input type="checkbox" name="a1" aria-describedby="bn-e2"><span>개인정보 수집 및 이용에 동의합니다 <em>필수</em></span></label>' +
      '<label class="nck nck--a"><input type="checkbox" name="a2" aria-describedby="bn-e2"><span>신청한 입주 혜택 자료(광고성 정보)를 문자나 이메일로 받는 데 동의합니다 <em>필수</em></span></label>' +
      '<label class="nck nck--a"><input type="checkbox" name="a3"><span>앞으로 새로운 입주 혜택(광고성 정보)을 문자나 이메일로 받는 데 동의합니다 <em>선택</em></span></label><p class="nerr" id="bn-e2" role="alert"></p>' +
      "<details><summary>자세히 보기</summary><p>입주 혜택 자료를 보내 드리기 위해 휴대폰 번호, 관심 실버타운, 받을 방법, 이메일(이메일로 받으실 때), 성함(적으신 경우)을 수집하고 이용합니다. 신청한 날부터 최대 2년간 보관하며, 그만 받기를 신청하시면 지체 없이 삭제합니다.</p><p>입주 혜택 자료는 광고성 정보 수신에 동의하신 분께만 보내 드립니다. 필수 동의를 하지 않으시면 자료를 보내 드릴 수 없습니다. 선택 동의는 하지 않으셔도 이번에 신청한 자료를 받으실 수 있습니다. 동의는 언제든지 거두실 수 있습니다.</p></details></div>" +
      '<input class="nhp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="nerr" id="bn-es" role="alert"></p><button class="nben-go" type="submit">자료 받아보기</button>' +
      '<p class="nhint nhint--c">전화로 물어보셔도 됩니다. <a href="' + A.telHref(phone) + '">' + esc(phone) + '</a></p><p class="nhint nhint--c"><a href="alarm.html?stop=1">그만 받기</a></p></form></div></div></div></div>';
    var box = root.querySelector(".nbp-f"), form = root.querySelector("form"), ph = form.elements.phone, busy = false;
    function toForm() { box.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }); setTimeout(function () { ph.focus({ preventScroll: true }); }, calm ? 0 : 350); }
    function err(id, t, el) { root.querySelector(id).innerHTML = t || ""; if (t && el) { el.focus({ preventScroll: true }); (el.closest(".nf") || el).scrollIntoView({ block: "center" }); } return !!t; }
    function facs() { return [].slice.call(form.querySelectorAll('[name="fac"]')); }
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ben]"), g = e.target.closest('a[href="#apply"]');
      if (!b && !g) return; e.preventDefault();
      if (form.hidden) { box.scrollIntoView({ block: "start" }); return; }
      if (b) facs().forEach(function (i) { if (i.value === "all") i.checked = false; if (i.value.split("+")[0] === b.dataset.ben) i.checked = true; });
      toForm();
    });
    ph.addEventListener("input", function () { phoneFmt(ph); err("#bn-e1", ""); });
    form.elements.email.addEventListener("input", function () { err("#bn-e3", ""); });
    form.addEventListener("change", function (e) {
      var t = e.target; if (/^a[12]$/.test(t.name)) err("#bn-e2", "");
      if (t.name === "way") { root.querySelector("#bn-mbox").hidden = t.value !== "이메일"; err("#bn-e3", ""); if (t.value === "이메일") form.elements.email.focus({ preventScroll: true }); }
      if (t.name === "fac") { err("#bn-e0", ""); if (t.checked) facs().forEach(function (i) { if (i !== t && (t.value === "all" || i.value === "all")) i.checked = false; }); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (busy || form.elements.website.value) return;
      var v = vals(form, "fac"), all = v.indexOf("all") > -1, btn = form.querySelector("[type=submit]"), F = form.elements;
      if (err("#bn-e1", /^01[016789]-\d{3,4}-\d{4}$/.test(ph.value) ? "" : "휴대폰 번호를 확인해 주세요. 예) 010-1234-5678", ph)) return;
      if (err("#bn-e0", v.length ? "" : "자료를 받을 곳을 하나 이상 골라 주세요.", facs()[0])) return;
      var way = vals(form, "way").join(""), mail = way === "이메일" ? F.email.value.trim() : "";
      if (way === "이메일" && err("#bn-e3", /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[A-Za-z]{2,}$/.test(mail) ? "" : "이메일 주소를 확인해 주세요. 예) name@naver.com", F.email)) return;
      if (err("#bn-e2", F.a1.checked && F.a2.checked ? "" : "필수 동의 두 가지를 눌러 주셔야 자료를 보내 드릴 수 있습니다.", F.a1.checked ? F.a2 : F.a1)) return;
      var pick = all ? L : L.filter(function (b) { return v.indexOf(b.ids.join("+")) > -1; }), pl = { website: "", kind: "benefit", fields: fromInfo() }, o = pl.fields;
      o["이름"] = F.name.value.trim(); o["휴대폰"] = ph.value; o["관심 실버타운"] = all ? "전체" : pick.map(function (b) { return b.name; }).join(", ");
      o["시설 ID"] = all ? "all" : pick.map(function (b) { return b.ids.join(","); }).join(","); o["받을 방법"] = way; o["이메일"] = mail;
      o["개인정보 동의"] = "동의"; o["광고성 정보 동의"] = "동의"; o["새 혜택 계속 받기"] = F.a3.checked ? "동의" : "동의 안 함"; o["동의 문구 버전"] = S.consentVersion;
      busy = true; btn.disabled = true; btn.textContent = "보내는 중"; err("#bn-es", "");
      send(pl).then(function (j) {
        form.hidden = true; root.querySelector(".nbf-h").hidden = true;
        form.insertAdjacentHTML("afterend", '<div class="ndone-b"><span class="ngi" aria-hidden="true">' + STICO("doc") + '</span><h2 tabindex="-1">자료 신청이 완료되었습니다</h2><p>' + (way === "문자" ? "신청하신 자료는 문자로 순서대로 보내드립니다. 밤 9시부터 다음 날 아침 8시까지의 신청은 아침 8시 이후에 보내드립니다." : j.sent ? "신청하신 자료를 이메일로 보내드렸습니다. 받은편지함에 메일이 보이지 않으면 스팸함도 확인해 주세요." : "이메일은 발송이 준비되는 대로 보내드리겠습니다.") + "</p><dl><dt>관심 실버타운</dt><dd>" + esc(o["관심 실버타운"]) + "</dd><dt>" + (mail ? "받으실 이메일" : "받으실 번호") + "</dt><dd>" + esc(mail || ph.value) + '</dd></dl><a class="nbtn nbtn--dark nbtn--xl" href="' + A.telHref(phone) + '">바로 물어보기 ' + esc(phone) + '</a><a class="nbtn nbtn--xl" href="index.html">처음 화면으로</a></div>');
        box.querySelector(".ndone-b h2").focus({ preventScroll: true }); box.scrollIntoView({ block: "start" });
      }).catch(function () { err("#bn-es", '신청을 보내지 못했습니다. 잠시 뒤 다시 눌러 주시거나 <a href="' + A.telHref(phone) + '">' + esc(phone) + "</a>로 전화 주세요."); }).then(function () { busy = false; btn.disabled = false; btn.textContent = "자료 받아보기"; });
    });
    var h = location.hash.slice(1);
    if (h) setTimeout(function () { var t = document.getElementById(h); if (t) t.scrollIntoView({ block: "start" }); }, 250);
  }

  /* ---------- 소식 알림 신청 쪽 ---------- */
  var KINDS = ["새로 여는 실버타운", "특별 입주 혜택", "입주 모집", "행사 및 생활 프로그램", "식사 및 숙박 체험", "새 영상 및 기사", "노후 생활 및 요양 제도"];
  function pageAlarm() {
    var root = document.getElementById("alarm-page"); if (!root) return;
    var A = window.App, S = A.SITE, esc = A.esc, phone = S.contact.phone, pre = (A.qs("id") || "").split(",").filter(A.getFacility), stop = A.qs("stop") === "1", cond = String(A.qs("cond") || "").replace(/[<>]/g, "").slice(0, 200);
    if (!pre.length && !stop) pre = favs();
    var REG = [["서울", "서울"], ["경기", "경기"], ["인천", "인천"], ["부산", "부산"]].map(function (r) { return { n: r[0], l: A.FACILITIES.filter(function (f) { return f.region === r[1]; }) }; });
    REG.push({ n: "지방", l: A.LOCAL });
    var ck = nck;
    var hp = '<input class="nhp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">';
    var phoneF = '<div class="nf"><label class="nf-l" for="al-ph">휴대폰 번호 <em>필수</em></label><input class="input" id="al-ph" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="13" placeholder="010-0000-0000" aria-describedby="al-e1"><p class="nerr" id="al-e1" role="alert"></p></div>';
    if (stop) {
      root.innerHTML = '<div class="container npage npage--s"><h1>소식 그만 받기</h1><p class="npage-d">신청하신 휴대폰 번호를 적어 주시면 더 이상 보내지 않겠습니다. 전화 <a href="' + A.telHref(phone) + '">' + esc(phone) + '</a>로 말씀하셔도 됩니다. 입주 혜택 자료도 함께 멈춥니다.</p><form class="nform" novalidate>' + phoneF + hp + '<p class="nerr" id="al-es" role="alert"></p><button class="nbtn nbtn--dark nbtn--xl" type="submit">그만 받기 신청</button></form></div>';
    } else {
      root.innerHTML = '<div class="container npage npage--s"><h1>관심 실버타운 소식 받기</h1><p class="npage-d">관심 있는 실버타운의 새로운 소식을 받아보세요. 확인된 새소식이 있으면 문자나 카카오톡으로 안내해 드립니다.</p>' + (cond ? '<div class="nfit-c"><b>저장할 조건</b><p>' + esc(cond) + "</p></div>" : "") +
        '<form class="nform" novalidate>' + (cond ? '<fieldset class="nf"><legend class="nf-l">누구를 위해 찾으시나요? <em>선택</em></legend><div class="ncks ncks--2">' + ck("who", "부모님", "부모님", false, "radio") + ck("who", "본인", "본인", false, "radio") + '</div></fieldset><fieldset class="nf"><legend class="nf-l">입주 희망 시기 <em>선택</em></legend><div class="ncks ncks--2">' + ["3개월 이내", "6개월 이내", "1년 이내", "아직 미정"].map(function (w) { return ck("when", w, w, false, "radio"); }).join("") + "</div></fieldset>" : "") + '<fieldset class="nf"><legend class="nf-l">관심 실버타운 <em>여러 곳 선택</em></legend><div class="nchips" role="group" aria-label="지역">' + REG.map(function (r, i) { return '<button type="button" class="nchip" data-r="' + i + '" aria-pressed="' + (!i) + '">' + r.n + "</button>"; }).join("") + "</div>" +
        REG.map(function (r, i) { return '<div class="ncks nreg" data-rp="' + i + '"' + (i ? " hidden" : "") + ">" + r.l.map(function (f) { return ck("fac", f.id, f.name.replace(/\s*\(.*\)$/, ""), pre.indexOf(f.id) > -1); }).join("") + "</div>"; }).join("") +
        '<div class="ncks">' + ck("fac", "all", "아직 못 정했어요. 전체 소식 받기", false) + '</div><p class="npicked" aria-live="polite"></p><p class="nerr" id="al-e0" role="alert"></p></fieldset>' +
        '<fieldset class="nf"><legend class="nf-l">받고 싶은 소식</legend><div class="ncks">' + KINDS.map(function (k) { return ck("kind", k, k, true); }).join("") + '</div><p class="nerr" id="al-e2" role="alert"></p></fieldset>' +
        '<fieldset class="nf"><legend class="nf-l">받을 방법</legend><div class="ncks ncks--2">' + ck("way", "문자", "문자", true, "radio") + ck("way", "카카오톡", "카카오톡", false, "radio") + "</div></fieldset>" +
        phoneF + '<div class="nf"><label class="nf-l" for="al-nm">성함 <em>선택</em></label><input class="input" id="al-nm" name="name" type="text" autocomplete="name" maxlength="30"></div>' +
        '<div class="nf nagree"><label class="nck nck--a"><input type="checkbox" name="a1" aria-describedby="al-e3"><span>개인정보 수집 및 이용에 동의합니다 <em>필수</em></span></label><details><summary>자세히 보기</summary><p>소식 안내를 위해 휴대폰 번호, 관심 시설, 선택한 소식 종류, 찾는 조건(고르신 경우), 성함(적으신 경우)을 수집하고 이용합니다. 소식 받기를 신청한 날부터 최대 2년간 보관합니다. 그전에 소식 받기를 그만두시면 개인정보를 지체 없이 삭제합니다. 다만 법령에 따라 보관해야 하는 정보는 해당 기간 동안 보관합니다. 동의를 거부할 수 있으며, 거부하시면 소식 알림 신청이 어렵습니다.</p></details><p class="nerr" id="al-e3" role="alert"></p>' +
        '<label class="nck nck--a"><input type="checkbox" name="a2"><span>실버타운 홍보 및 상담 안내 등 광고성 정보를 문자나 카카오톡으로 받는 데 동의합니다 <em>선택</em></span></label><p class="nhint">동의하지 않으셔도 신청할 수 있습니다. 다만 입주 모집이나 체험 안내처럼 광고로 볼 수 있는 소식은 보내지 않습니다.</p></div>' +
        hp + '<p class="nerr" id="al-es" role="alert"></p><button class="nbtn nbtn--dark nbtn--xl" type="submit">소식 받기 신청</button><p class="nhint nhint--c"><a href="alarm.html?stop=1">소식 그만 받기</a></p></form><div class="ndone" hidden></div></div>';
    }
    var form = root.querySelector("form"), ph = form.elements.phone, busy = false;
    function vals1(n) { return vals(form, n); }
    function err(id, t, el) { root.querySelector(id).innerHTML = t || ""; if (t && el) { el.focus({ preventScroll: true }); (el.closest(".nf") || el).scrollIntoView({ block: "center" }); } return !!t; }
    function picked() { var p = root.querySelector(".npicked"); if (!p) return; var v = vals1("fac"); p.textContent = v.indexOf("all") > -1 ? "전체 소식을 받습니다" : v.length ? "고른 곳: " + v.map(function (i) { return A.getFacility(i).name.replace(/\s*\(.*\)$/, ""); }).join(", ") : ""; }
    ph.addEventListener("input", function () { phoneFmt(ph); err("#al-e1", ""); });
    form.addEventListener("change", function (e) { if (e.target.name === "fac") { picked(); err("#al-e0", ""); } if (e.target.name === "a1") err("#al-e3", ""); if (e.target.name === "kind") err("#al-e2", ""); });
    form.addEventListener("click", function (e) { var b = e.target.closest("[data-r]"); if (!b) return; form.querySelectorAll("[data-r]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); form.querySelectorAll("[data-rp]").forEach(function (x) { x.hidden = x.dataset.rp !== b.dataset.r; }); });
    if (pre.length) { var ri = REG.map(function (r) { return r.l.some(function (f) { return f.id === pre[0]; }); }).indexOf(true); var rb = form.querySelector('[data-r="' + ri + '"]'); if (rb) rb.click(); }
    picked();
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (busy || form.elements.website.value) return;
      var fac = vals1("fac"), kind = vals1("kind");
      if (!stop && err("#al-e0", fac.length ? "" : "관심 실버타운을 하나 이상 골라 주세요.", form.querySelector("[data-r]"))) return;
      if (!stop && err("#al-e2", kind.length ? "" : "받고 싶은 소식을 하나 이상 골라 주세요.", form.querySelector('[name="kind"]'))) return;
      if (err("#al-e1", /^01[016789]-\d{3,4}-\d{4}$/.test(ph.value) ? "" : "휴대폰 번호를 확인해 주세요. 예) 010-1234-5678", ph)) return;
      if (!stop && err("#al-e3", form.elements.a1.checked ? "" : "개인정보 수집 및 이용에 동의해 주셔야 신청할 수 있습니다.", form.elements.a1)) return;
      var utm = A.getUtm() || {}, all = fac.indexOf("all") > -1, btn = form.querySelector("[type=submit]"), tx = btn.textContent;
      var pl = { website: "", kind: stop ? "alarm-stop" : "alarm", fields: {
        "이름": stop ? "" : form.elements.name.value.trim(), "휴대폰": ph.value,
        "관심 실버타운": stop ? "" : all ? "전체" : fac.map(function (i) { return A.getFacility(i).name; }).join(", "), "시설 ID": stop ? "" : all ? "all" : fac.join(","),
        "받을 소식": kind.join(", "), "받을 방법": vals1("way").join(""), "찾는 조건": stop || !cond ? "" : [cond].concat(vals1("who").map(function (v) { return "입주: " + v; }), vals1("when").map(function (v) { return "시기: " + v; })).join(" · "),
        "개인정보 동의": stop ? "" : "동의", "광고성 정보 동의": stop ? "" : form.elements.a2.checked ? "동의" : "동의 안 함", "동의 문구 버전": S.consentVersion,
        "신청 페이지": location.href, "유입 경로": [utm.source, utm.medium, utm.campaign].filter(Boolean).join(" / ") || utm.referrer || document.referrer || "", "기기": /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "모바일" : "PC" } };
      busy = true; btn.disabled = true; btn.textContent = "보내는 중"; err("#al-es", "");
      fetch(ALARM_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(pl) }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.ok || j.kind !== pl.kind) throw 0;
        done(pl, all ? [] : fac);
      }).catch(function () { err("#al-es", '신청을 보내지 못했습니다. 잠시 뒤 다시 눌러 주시거나 <a href="' + A.telHref(phone) + '">' + esc(phone) + "</a>로 전화 주세요."); }).then(function () { busy = false; btn.disabled = false; btn.textContent = tx; });
    });
    function done(pl, ids) {
      if (stop) { root.querySelector(".npage").innerHTML = '<h1 tabindex="-1">그만 받기 신청이 접수됐습니다</h1><p class="npage-d">' + esc(pl.fields["휴대폰"]) + ' 번호로는 더 이상 소식을 보내지 않겠습니다.</p><a class="nbtn" href="index.html">처음 화면으로</a>'; root.querySelector("h1").focus(); return; }
      var v = favs(); ids.forEach(function (i) { if (v.indexOf(i) < 0) v.push(i); }); setL("st_fav", v); paintFav();
      var l = ids.length ? newsOf(ids, 8) : pickNews(8), d = root.querySelector(".ndone"), kk = S.contact.kakaoChannel;
      form.hidden = true; root.querySelector(".npage-d").hidden = true; root.querySelector("h1").hidden = true; d.hidden = false;
      d.innerHTML = '<div class="ndone-b"><span class="ngi" aria-hidden="true">' + STICO("spark") + '</span><h2 tabindex="-1">소식 알림 신청이 완료되었습니다</h2><p>아래에서 관심 실버타운의 최근 소식을 바로 확인하실 수 있습니다.</p>' +
        "<dl><dt>관심 실버타운</dt><dd>" + esc(pl.fields["관심 실버타운"]) + "</dd>" + (cond ? "<dt>찾는 조건</dt><dd>" + esc(pl.fields["찾는 조건"]) + "</dd>" : "") + "<dt>받으실 번호</dt><dd>" + esc(pl.fields["휴대폰"]) + " (" + esc(pl.fields["받을 방법"]) + ")</dd></dl>" +
        (kk ? '<a class="nbtn nbtn--xl" href="' + esc(kk) + '" target="_blank" rel="noopener">카카오톡 채널 추가하기</a>' : "") + '<p class="nhint">안드로이드 휴대폰은 <a href="app.html">실버타운연구소 앱</a>을 설치하시면 새소식 알림이 화면에 뜹니다.</p></div>' +
        '<h2 class="npage-h">' + (ids.length ? "관심 실버타운의 최근 소식" : "요즘 실버타운 소식") + "</h2>" + (l.length ? '<div class="nnews-l">' + l.map(function (x) { return newsRow(x, { sum: true }); }).join("") + "</div>" : '<p class="nempty">아직 등록된 소식이 없습니다. 새소식이 확인되면 안내해 드리겠습니다.</p>') + '<a class="nmore" href="news.html"><span>새소식 전체보기</span>' + ARW + "</a>";
      d.querySelector("h2").focus({ preventScroll: true }); var up = function () { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }; up(); setTimeout(up, 60);
    }
  }

  /* ---------- 시설 상세: 찜, 소식 받기, 이 시설 새소식 ---------- */
  function initDetail() {
    var root = document.getElementById("detail2"); if (!root) return;
    var A = window.App, id = A.qs("id") || document.body.getAttribute("data-fid"), f = A.getFacility(id), nm = root.querySelector(".d2-name"); if (!f || !nm || root.querySelector(".nd2")) return;
    var rc = getL("st_recent").filter(function (x) { return x !== id; }); rc.unshift(id); setL("st_recent", rc.slice(0, 5));
    nm.insertAdjacentHTML("beforeend", favBtn(f, "nfav--in"));
    var l = newsOf([id], 3), menu = root.querySelector("nav.d2-menu"), esc = A.esc;
    var html = '<section class="nd2" aria-labelledby="nd2-t"><h2 id="nd2-t">이 실버타운 새소식</h2>' + (l.length ? '<div class="nnews-l">' + l.map(function (x) { return newsRow(x, { noName: true }); }).join("") + "</div>" : '<p class="nhint">아직 등록된 소식이 없습니다. 새소식이 확인되면 알려 드리겠습니다.</p>') +
      '<div class="nact"><a class="nbtn nbtn--dark" href="alarm.html?id=' + id + '">소식 받기</a>' + (newsOf([id]).length > 3 ? '<a class="nbtn" href="news.html?id=' + id + '">소식 모두 보기</a>' : "") + "</div></section>";
    var bn = benList().filter(function (b) { return b.ids.indexOf(id) > -1; });
    if (bn.length) html = '<section class="nd2 nd2--b" aria-labelledby="nd2-b"><h2 class="nben-k" id="nd2-b"><span aria-hidden="true">' + STICO("won") + '</span>특별 혜택</h2>' + bn.map(benItems).join("") + '<a class="nben-go" href="' + benHref(id) + '">자료 받아보기' + ARW + '</a><p class="nhint">' + benNote() + "</p></section>" + html;
    if (menu) menu.insertAdjacentHTML("afterend", html); else root.insertAdjacentHTML("beforeend", html);
    var bar = root.querySelector(".d2-bar");
    if (bar) {
      var d = A.minOf(f, "deposit"), m = A.minOf(f, "monthly");
      bar.classList.add("nbar2"); bar.insertAdjacentHTML("afterbegin", '<p class="nbar-p">' + (d || m ? (d ? "보증금 <b>" + A.moneyShort(d) + "원~</b>" : "") + (m ? " 월 <b>" + wm(m) + "~</b>" : "") : "비용은 상담으로 확인") + '</p><a class="nbar-a" href="alarm.html?id=' + id + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 21h4"/></svg><span>소식 받기</span></a>');
    }
  }

  window.NOL = { THEMES: THEMES, EXTRA: EXTRA, themeHref: themeHref, themeList: themeList, qMatch: qMatch, search: search, favBtn: favBtn, favs: favs, paintFav: paintFav, homeHtml: homeHtml, initHome: initHome, newsRow: newsRow, initHs: initHs, card: card };
  document.addEventListener("app:ready", function () { initSearch(); pageNews(); pageSaved(); pageAlarm(); pageBenefit(); paintFav(); });
  document.addEventListener("st:copy", function () { setTimeout(initDetail, 0); });
})();
