/* =========================================================================
   실버타운 100문 100답 페이지 (qna.html) — 자료는 js/knowledge.js
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("qna-page"); if (!root) return;
    var A = window.App, esc = A.esc, KN = window.KNOWLEDGE || { items: [] };
    var member = A.isMember(); // 질문 목록은 누구나, 답변은 회원만
    var joinUrl = "join.html?next=" + encodeURIComponent(location.pathname + location.search);
    var chapters = [];
    KN.items.forEach(function (it) { if (chapters.indexOf(it.chapter) < 0) chapters.push(it.chapter); });
    root.innerHTML =
      '<div class="page-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 100문 100답</nav>' +
      "<h1>실버타운 100문 100답</h1><p>실버타운을 알아볼 때 가장 많이 묻는 질문을 쉽게 정리했습니다. 궁금한 것을 찾아보시거나 Q&amp;A 도우미에게 물어보세요.</p>" +
      (member ? "" : '<div class="qna-lock-bar"><span>' + window.STICO("🔒") + ' 질문은 누구나 볼 수 있고, <b>답변은 무료 회원가입 후</b> 바로 보실 수 있어요.</span><a class="btn btn--gold" href="' + joinUrl + '">무료 가입하고 답 보기</a></div>') +
      "</div></div>" +
      '<div class="container section" style="padding-top:1rem;max-width:62rem">' +
        '<div class="qna-search" role="search"><label class="sr-only" for="qna-q">질문 찾기</label><input class="input" id="qna-q" type="search" placeholder="예: 의무식, 보증금, 반려동물">' +
        '<button type="button" class="btn btn--fill" data-open-chat>' + window.STICO("💬") + ' 도우미에게 물어보기</button></div>' +
        '<p class="hint" id="qna-count" aria-live="polite"></p>' +
        '<nav class="chips" aria-label="장 바로가기" style="margin-top:.75rem">' + chapters.map(function (c, i) { return '<a class="chip" href="#ch-' + (i + 1) + '">' + (i + 1) + ". " + esc(c) + "</a>"; }).join("") + "</nav>" +
        '<div id="qna-list"></div>' +
        '<p class="d-note" style="margin-top:2rem">출처: ' + esc(KN.source || "") + ". " + esc(KN.note || "") + "</p>" +
      "</div>";
    var list = root.querySelector("#qna-list"), qi = root.querySelector("#qna-q");
    function hl(t, q) { t = esc(t); if (!q) return t; var e = esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); return t.replace(new RegExp(e, "gi"), "<mark>$&</mark>"); }
    function render() {
      var q = qi.value.trim(), n = 0;
      list.innerHTML = chapters.map(function (c, i) {
        var its = KN.items.filter(function (it) { return it.chapter === c && (!q || (member ? it.q + it.a + it.points.join(" ") : it.q).indexOf(q) > -1); });
        n += its.length; if (!its.length) return "";
        return '<section class="qna-chapter" id="ch-' + (i + 1) + '"><h2>' + (i + 1) + ". " + esc(c) + "</h2>" + its.map(function (it) {
          return '<details class="qna-item"' + (q ? " open" : "") + "><summary>" + (it.no ? '<span class="chat-no">' + esc(it.no) + "</span>" : "") + "<span>" + hl(it.q, q) + "</span></summary>" +
            (member ? '<div class="qna-body">' + (it.a ? "<p><b>" + hl(it.a, q) + "</b></p>" : "") + (it.points.length ? "<ul>" + it.points.map(function (p) { return "<li>" + hl(p, q) + "</li>"; }).join("") + "</ul>" : "") + "</div>"
              : '<div class="qna-body qna-locked"><p>' + window.STICO("🔒") + ' 이 질문의 답은 <b>무료 회원가입 후</b> 바로 보실 수 있어요.</p><a class="btn btn--gold" href="' + joinUrl + '">가입하고 답 보기</a></div>') + "</details>";
        }).join("") + "</section>";
      }).join("") || '<div class="empty"><h2>찾는 질문이 없어요</h2><p>도우미에게 물어보시거나 상담을 신청해 주세요.</p><button type="button" class="btn btn--fill" data-open-chat>' + window.STICO("💬") + ' 도우미에게 물어보기</button></div>';
      root.querySelector("#qna-count").textContent = q ? "‘" + q + "’ 관련 질문 " + n + "개" : "전체 " + KN.items.length + "개 질문";
    }
    qi.addEventListener("input", render);
    var pq = A.qs("q"); if (pq) qi.value = pq;
    render();
    A.fixLinks(root);
  });
})();
