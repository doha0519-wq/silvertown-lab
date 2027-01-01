/* =========================================================================
   고정 안내 페이지 — 보증금 안전 가이드(guide.html), 개인정보처리방침(privacy.html)
   가이드 문구는 js/data.js 의 guide, 방침 문구는 아래 PRIVACY 를 고치세요.
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var A = window.App, SITE = A.SITE, esc = A.esc;

    var g = document.getElementById("guide-page");
    if (g) {
      var G = SITE.guide;
      g.innerHTML = '<div class="page-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 보증금 안전 가이드</nav>' +
        "<h1>🛡 " + esc(G.title) + "</h1><p>" + esc(G.intro) + "</p></div></div>" +
        '<div class="container section" style="padding-top:1rem;max-width:62rem">' +
        '<div class="box box--point" style="margin:1.5rem 0"><h2 style="font-size:var(--fs-lg);margin-bottom:.75rem">먼저 알아 두면 좋은 말</h2><ul class="check-list">' +
          ["반환 보증", "전세권", "선순위 담보", "신탁·에스크로", "분양형", "임대형", "등기사항증명서"].map(function (w) { return "<li><b>" + esc(w) + "</b>: " + esc(SITE.glossary[w]) + "</li>"; }).join("") +
        "</ul></div>" +
        G.steps.map(function (s, i) {
          return '<section class="guide-step" aria-labelledby="gs' + i + '"><h2 id="gs' + i + '">' + (i + 1) + ". " + esc(s.title) + '</h2><ul class="check-list">' +
            s.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul>" +
            '<a class="btn btn--fill btn--lg" href="apply.html?type=deposit">보증금 안전 상담 신청</a></section>';
        }).join("") +
        '<p class="d-note">이 가이드는 일반적인 확인 방법을 안내하며 법률 자문이 아닙니다. 구체적인 계약은 변호사 등 전문가와 상의하세요.</p></div>';
    }

    var pv = document.getElementById("privacy-page");
    if (pv) {
      var co = SITE.footer.company.join(" / ");
      var PRIVACY = [
        ["1. 수집하는 개인정보 항목", "[상담 신청] 이름, 휴대폰 번호, 신청자 구분, 입주 예정자 나이대, 입주 형태, 연락 희망 시간, 신청 내용(희망 시설·일정·문의 내용). [소식 알림 신청] 휴대폰 번호, 관심 실버타운, 받을 소식과 방법, 이름(선택), 광고성 정보 수신 동의 여부. [입주 혜택 자료 신청] 휴대폰 번호, 관심 실버타운, 받을 방법, 이메일(이메일로 받을 때), 이름(선택), 광고성 정보 수신 동의 여부. [회원가입] 이름, 휴대폰 번호, 입주 인원, 입주하실 분 연령, 현재 거주지, 희망 보증금, 가능한 월 생활비, 희망 지역. 자동 수집: 접속 페이지, 유입 경로, 기기 종류. 건강정보 등 민감정보는 수집하지 않습니다."],
        ["2. 수집·이용 목적", "실버타운 상담, 방문·체험 입주·식사 체험 예약 안내, 부가 서비스 문의 응대, 회원 서비스(100문 100답·Q&A 도우미) 제공. 소식 알림을 신청한 경우 관심 실버타운의 새 소식 안내. 입주 혜택 자료를 신청한 경우 신청한 자료 발송. 광고성 정보는 따로 동의한 경우에만 보냅니다."],
        ["3. 보유·이용 기간", "상담 신청: " + SITE.privacyRetention + " / 소식 알림 신청과 입주 혜택 자료 신청: 신청한 날부터 최대 2년, 그전에 그만두시면 지체 없이 삭제(법령에 따라 보관해야 하는 정보는 해당 기간 보관) / 회원 정보: 회원 탈퇴 시 또는 마지막 로그인 후 2년까지. 기간이 지나면 지체 없이 파기합니다."],
        ["4. 제3자 제공", "이용자가 따로 동의한 경우에만 신청한 실버타운 및 제휴사(이사·법률·생활 지원)에 신청 폼에 적힌 목적·항목·기간 범위에서 제공합니다."],
        ["5. 처리 위탁", "신청·소식 알림·입주 혜택 자료 신청·회원가입 정보의 저장과 알림 메일, 입주 혜택 자료 이메일 발송을 위해 Google(구글 스프레드시트·Gmail)을 이용합니다. 입주 혜택 자료를 문자로 신청하신 경우 문자 발송을 위해 솔라피를 이용할 수 있으며, 이때 휴대폰 번호와 문자 내용이 전달됩니다."],
        /^G-[A-Z0-9]+$/.test((SITE.analytics || {}).ga4 || "") ? ["5-1. 방문 분석 도구", "어떤 화면을 많이 보는지 알기 위해 구글 애널리틱스(Google LLC, 미국)를 씁니다. 화면을 보실 때마다 인터넷으로 미국 등 구글 서버에 전송되고 최대 14개월 보관됩니다. 접속 페이지, 유입 경로, 기기 종류, 쿠키 식별값이 자동으로 모이며, 이름과 전화번호는 보내지 않습니다. 브라우저 설정에서 쿠키를 막으면 거부할 수 있습니다."] : null,
        ["6. 이용자의 권리", "언제든지 개인정보 열람·정정·삭제·처리 정지와 동의 철회를 요청할 수 있습니다. 전화 " + SITE.contact.phone + "로 요청해 주세요. 소식 알림과 입주 혜택 자료는 홈페이지의 ‘소식 그만 받기’에서도 멈출 수 있습니다."],
        ["7. 파기 절차와 방법", "보유 기간이 끝난 정보는 복구할 수 없는 방법으로 삭제합니다."],
        ["8. 개인정보 보호책임자", (co.indexOf("{{") < 0 ? co : SITE.brand.name + " 대표 " + (SITE.profile && SITE.profile.name || "")) + " · 문의 " + SITE.contact.phone],
        ["9. 시행일", "이 방침은 홈페이지 게시일부터 시행합니다. (동의 문구 버전 " + SITE.consentVersion + ")"]
      ];
      pv.innerHTML = '<div class="page-head"><div class="container"><h1>개인정보처리방침</h1><p>' + esc(SITE.brand.name) + "은(는) 이용자의 개인정보를 소중히 다룹니다.</p></div></div>" +
        '<div class="container section prose" style="max-width:62rem">' + PRIVACY.filter(Boolean).map(function (r) { return "<h2>" + esc(r[0]) + "</h2><p>" + esc(r[1]) + "</p>"; }).join("") + "</div>";
    }
  });
})();
