/* 새 첫 화면 시험용 (index-new.html 에서만 씀, 2027-01-01) */
(function () {
  "use strict";
  var S = window.SITE; if (!S) return;
  S.carouselAuto = false;
  S.gnb = [
    { label: "실버타운 찾기", href: "list.html" },
    { label: "비용 계산", href: "#cost" },
    { label: "보증금 안전", href: "guide.html" },
    { label: "묻고 답하기", href: "qna.html" },
    { label: "소식·견학기", href: "https://blog.naver.com/silvertown100" }
  ];
  document.addEventListener("app:ready", function () {
    var A = window.App, home = document.getElementById("home"); if (!A || !home) return;
    var esc = A.esc, F = A.FACILITIES, tel = A.telHref(S.contact.phone);
    var old = home.querySelector(".hero"); if (old) old.remove();
    function count(k) { return F.filter(function (f) { return A.matches(f, { dep: [k] }); }).length; }
    var box = document.createElement("div");
    box.innerHTML =
      '<section class="hn-top" aria-labelledby="hn-h"><div class="container"><h1 id="hn-h">우리 예산에 맞는<br>실버타운을 찾아보세요</h1><p>보증금을 누르면 바로 보여 드립니다</p>' +
      '<div class="hn-grid">' + S.depositBands.map(function (b) { return '<a href="list.html?dep=' + b.key + '"><b>' + esc(b.label) + "</b><span>" + count(b.key) + "곳</span></a>"; }).join("") + "</div>" +
      '<a class="hn-more" href="list.html">지역이나 월 생활비로 찾기</a></div></section>' +
      '<section class="section" id="cost" aria-labelledby="hn-c"><div class="container"><h2 class="section-title" id="hn-c">비용 계산</h2>' +
      '<p class="section-desc">한 달에 쓸 수 있는 금액을 적으면 그 금액 이하인 곳을 보여 드립니다.</p>' +
      '<form class="hn-form"><label for="hn-who">함께 사실 분</label><select class="select" id="hn-who"><option value="1">1인</option><option value="2">부부</option></select>' +
      '<label for="hn-won">한 달 예산(만원)</label><input class="input" id="hn-won" type="number" inputmode="numeric" min="30" max="2000" step="10" value="250">' +
      '<button class="btn btn--fill btn--lg" type="submit">계산하기</button></form><div class="hn-out" aria-live="polite"></div></div></section>';
    while (box.lastChild) home.insertBefore(box.lastChild, home.firstChild);
    function cost(f, two) {
      var v = (f.prices || []).map(function (p) { return two ? p.mon2 : (p.mon1 != null ? p.mon1 : p.mon2 != null ? 0 : p.monthly); }).filter(function (x) { return x > 0; });
      return v.length ? Math.min.apply(null, v) : 0;
    }
    home.querySelector(".hn-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var two = home.querySelector("#hn-who").value === "2", won = +home.querySelector("#hn-won").value || 0, out = home.querySelector(".hn-out");
      var all = F.filter(function (f) { return !A.isPlanned(f); }).map(function (f) { return { f: f, c: cost(f, two) }; });
      var hit = all.filter(function (x) { return x.c && x.c <= won; }).sort(function (a, b) { return b.c - a.c; }), none = all.filter(function (x) { return !x.c; }).length;
      out.innerHTML = "<p><b>" + hit.length + "곳</b>의 월 생활비가 적으신 예산 이하입니다. (" + (two ? "부부" : "1인") + ", 가장 작은 집 기준. 보증금과 입주 조건은 따로 확인하셔야 합니다)</p>" +
        (hit.length ? "<ul>" + hit.map(function (x) { return '<li><a href="' + A.detailUrl(x.f) + '"><b>' + esc(x.f.name) + "</b><span>월 " + x.c.toLocaleString("ko-KR") + "만원~, 보증금 " + A.priceFrom(x.f, "deposit") + "</span>" + A.costNote(x.f) + "</a></li>"; }).join("") + "</ul>" : "") +
        (none ? '<p class="hint">' + (two ? "부부" : "1인") + " 금액이 아직 없는 " + none + "곳은 뺐습니다. 전기료 같은 실비는 따로 나옵니다.</p>" : "");
    });
    var cta = document.querySelector(".bottom-cta");
    if (cta) cta.innerHTML = '<a class="bcta bcta--apply" href="list.html">찾기</a><a class="bcta bcta--call" href="' + tel + '">전화 상담</a><a class="bcta bcta--apply" href="apply.html">상담 신청</a>';
  });
})();
