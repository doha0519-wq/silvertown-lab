/* =========================================================================
   지방 실버타운 (local.html) — 메인(수도권·부산 라우어/라티브)과 따로 모아 보는 참고 페이지
   facilities.js 에서 group: "local" 인 시설이 지역별로 나옵니다.
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("local-page"); if (!root) return;
    var A = window.App, esc = A.esc, L = A.LOCAL || [];
    var regions = [];
    L.forEach(function (f) { if (regions.indexOf(f.region) < 0) regions.push(f.region); });
    root.innerHTML =
      '<div class="page-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 지방 실버타운</nav>' +
      "<h1>지방 실버타운 (별도 안내)</h1><p>김대한의 실버타운연구소는 수도권·부산 실버타운을 중심으로 상담합니다. 지방 실버타운은 참고 정보로 이곳에 따로 모았습니다.</p></div></div>" +
      '<div class="container section" style="padding-top:1.5rem">' +
        (regions.length ? '<nav class="chips" aria-label="지역 바로가기" style="margin-bottom:1rem">' + regions.map(function (r) { return '<a class="chip" href="#r-' + encodeURIComponent(r) + '">' + esc(r) + "</a>"; }).join("") + "</nav>" : "") +
        regions.map(function (r) {
          var list = L.filter(function (f) { return f.region === r; });
          return '<section class="local-region" id="r-' + esc(encodeURIComponent(r)) + '" aria-labelledby="h-' + esc(encodeURIComponent(r)) + '"><h2 class="section-title" id="h-' + esc(encodeURIComponent(r)) + '">' + esc(r) + ' <span class="hint">' + list.length + "곳</span></h2>" +
            '<div class="card-grid">' + list.map(function (f) { return A.facilityCard(f); }).join("") + "</div></section>";
        }).join("") +
        (L.length ? "" : '<div class="empty"><h2>등록된 지방 실버타운이 없습니다</h2></div>') +
        '<div class="box box--point" style="margin-top:2.5rem"><h2 style="font-size:var(--fs-h3);margin-bottom:.5rem">수도권·부산 실버타운을 찾으시나요?</h2>' +
        '<p>서울·경기·인천 실버타운과 오픈 예정지는 메인 목록에서 비교해 보세요.</p>' +
        '<div class="btn-row" style="margin-top:1rem"><a class="btn btn--fill btn--lg" href="list.html">수도권·부산 실버타운 보기</a><a class="btn btn--lg" href="apply.html">상담 신청</a></div></div>' +
      "</div>";
  });
})();
