/* =========================================================================
   로그인 (login.html?next=돌아갈주소)
   - 이름 + 휴대폰 번호 + 개인정보 수집·이용 동의 → 처음이면 자동 가입, 이미 있으면 로그인
   - 정보는 SITE.join.endpoint(구글 Apps Script)로 보내져 "로그인DB" 시트에 쌓이고, 매일 엑셀(xlsx)로 구글 드라이브에 저장됩니다.
   - 간편 로그인: 카카오 / 네이버 (필수 동의 후 이용)
     · 공개 키: data.js 의 SITE.login (kakaoRestKey, naverClientId)
     · 비밀 키: Apps Script 스크립트 속성에만 (코드에 넣지 않음)
   ========================================================================= */
(function () {
  "use strict";
  var CONSENT_VER = "login-2026-12-03";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("login-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, esc = A.esc, J = SITE.join || {}, L = SITE.login || {};
    var phoneNo = (SITE.contact && SITE.contact.phone) || "1666-9389";
    var next = A.qs("next") || "";
    if (!/^[\w-]+\.html([?#].*)?$/i.test(next)) next = ""; // 같은 사이트 안의 페이지만 허용
    function goNext() { location.href = next || "list.html"; }
    function digits(s) { return String(s || "").replace(/\D/g, ""); }
    function src() {
      var u = A.getUtm ? A.getUtm() : {};
      return { page: "login", next: next, referrer: document.referrer || "", utm_source: u.utm_source || "", utm_medium: u.utm_medium || "", utm_campaign: u.utm_campaign || "",
        device: (window.matchMedia && matchMedia("(max-width: 767px)").matches ? "휴대폰" : "PC") };
    }

    /* 간편 로그인에서 돌아온 경우: login.html#social=kakao&name=…&st=… */
    var h = new URLSearchParams(location.hash.slice(1));
    if (h.get("social")) {
      var ok = false; try { ok = h.get("st") && h.get("st") === sessionStorage.getItem("st_login_state"); } catch (e) {}
      history.replaceState(null, "", location.pathname + location.search);
      if (ok) {
        A.setMember({ at: Date.now(), name: h.get("name") || "", no: h.get("no") || "", via: h.get("social") });
        try { next = sessionStorage.getItem("st_login_next") || next; sessionStorage.removeItem("st_login_state"); } catch (e) {}
        return goNext();
      }
    }
    var loginErr = h.get("loginError");
    if (loginErr) history.replaceState(null, "", location.pathname + location.search);

    if (A.isMember() && !A.qs("again")) {
      root.innerHTML = '<div class="container section"><div class="done box"><p class="big">이미 로그인되어 있습니다</p>' +
        "<p>실버타운 찾기, 자세히 보기, 100문 100답, Q&amp;A 도우미를 이용하실 수 있습니다.</p>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn--fill btn--lg" href="' + esc(next || "list.html") + '">' + (next ? "보던 화면으로 가기" : "실버타운 찾기") + "</a>" +
        '<button type="button" class="btn btn--lg" id="lg-out">로그아웃</button></div></div></div>';
      document.getElementById("lg-out").addEventListener("click", function () {
        try { localStorage.removeItem("st_member"); sessionStorage.removeItem("st_member"); } catch (e) {}
        location.href = "login.html";
      });
      return;
    }

    /* ---------- 비밀번호 로그인 (SITE.login.passHash 가 있을 때) ---------- */
    if (L.passHash) {
      root.innerHTML =
        '<div class="page-head login-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 로그인</nav>' +
        "<h1>로그인</h1><p>안내받으신 비밀번호를 넣으시면 바로 이용하실 수 있어요.</p>" +
        '<p class="login-free">📞 전화 상담·✍️ 상담 신청은 로그인 없이 바로 가능합니다</p></div></div>' +
        '<div class="container section login-wrap">' +
          '<form id="pw-form" class="login-card" novalidate>' +
            '<div class="field"><label for="lg-pw">비밀번호</label><input class="input" type="password" id="lg-pw" inputmode="numeric" autocomplete="current-password" maxlength="20" placeholder="비밀번호 입력" required></div>' +
            '<p class="error-msg" id="lg-err" role="alert"></p>' +
            '<button type="submit" class="btn btn--fill btn--lg login-submit">로그인</button>' +
            '<p class="login-help"><a href="tel:' + esc(digits(phoneNo)) + '">비밀번호를 모르세요? ' + esc(phoneNo) + "</a></p>" +
          "</form>" +
        "</div>";
      var pw = document.getElementById("lg-pw"), perr = document.getElementById("lg-err");
      function sha(t) {
        if (!(window.crypto && crypto.subtle && window.TextEncoder)) return Promise.reject(new Error("nocrypto"));
        return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(function (b) {
          return [].map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
        });
      }
      document.getElementById("pw-form").addEventListener("submit", function (e) {
        e.preventDefault(); perr.textContent = "";
        var v = pw.value.trim();
        if (!v) { perr.textContent = "비밀번호를 입력해 주세요."; pw.focus(); return; }
        sha(v).then(function (hx) {
          if (hx !== L.passHash) { perr.textContent = "비밀번호가 맞지 않습니다. 다시 확인해 주세요."; pw.value = ""; pw.focus(); return; }
          A.setMember({ at: Date.now(), via: "pass", pk: L.passHash.slice(0, 12) });
          goNext();
        }).catch(function () { perr.textContent = "이 브라우저에서는 로그인이 어렵습니다. 크롬·삼성 인터넷으로 열어 주시거나 " + phoneNo + "로 전화 주세요."; });
      });
      pw.focus();
      return;
    }

    root.innerHTML =
      '<div class="page-head login-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 로그인</nav>' +
      "<h1>로그인</h1><p>이름과 휴대폰 번호만 넣으면 바로 이용하실 수 있어요. 처음이시면 자동으로 가입됩니다.</p>" +
      '<p class="login-free">📞 전화 상담·✍️ 상담 신청은 로그인 없이 바로 가능합니다</p></div></div>' +
      '<div class="container section login-wrap">' +
        '<form id="login-form" class="login-card" novalidate>' +
          '<div class="field"><label for="lg-name">이름</label><input class="input" type="text" id="lg-name" autocomplete="name" maxlength="30" placeholder="홍길동" required></div>' +
          '<div class="field"><label for="lg-phone">휴대폰 번호</label><input class="input" type="tel" id="lg-phone" inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13" required></div>' +
          '<div class="lg-consents">' +
            '<label class="check lg-all"><input type="checkbox" id="lg-all"><b>아래 내용에 모두 동의합니다</b></label>' +
            '<div class="lg-c"><label class="check"><input type="checkbox" id="lg-req"><span><b class="req-t">[필수]</b> 개인정보 수집·이용 동의</span></label>' +
              '<details><summary>내용 보기</summary><table class="table lg-table"><tbody>' +
                '<tr><th scope="row">수집 목적</th><td>회원 확인 및 서비스(실버타운 찾기·상세 정보·100문 100답·Q&amp;A 도우미) 제공, 실버타운 입주 상담·안내 연락</td></tr>' +
                '<tr><th scope="row">수집 항목</th><td>이름, 휴대폰 번호 (간편 로그인 시 카카오·네이버 회원 식별값과 동의하신 프로필 정보), 접속 기기·유입 경로</td></tr>' +
                '<tr><th scope="row">보유 기간</th><td><b>동의 철회 또는 회원 탈퇴 시까지 (최대 2년)</b>, 이후 지체 없이 파기</td></tr>' +
                '<tr><th scope="row">거부 권리</th><td>동의를 거부하실 수 있으며, 거부하시면 로그인 서비스는 이용하실 수 없습니다. 전화 상담·상담 신청은 동의 없이 가능합니다.</td></tr>' +
              "</tbody></table></details></div>" +
            '<div class="lg-c"><label class="check"><input type="checkbox" id="lg-mkt"><span><b class="opt-t">[선택]</b> 새 실버타운 소식·입주 혜택 안내 수신 (문자·전화)</span></label>' +
              '<details><summary>내용 보기</summary><p class="lg-p">새로 문을 여는 실버타운, 체험·식사 행사, 입주 혜택을 문자 또는 전화로 알려 드립니다. 동의하지 않아도 로그인은 가능하며, 언제든 ' + esc(phoneNo) + "로 수신 중단을 요청하실 수 있습니다.</p></details></div>" +
          "</div>" +
          '<p class="error-msg" id="lg-err" role="alert"></p>' +
          '<button type="submit" class="btn btn--fill btn--lg login-submit">동의하고 로그인</button>' +
          '<p class="login-help"><a href="tel:' + esc(digits(phoneNo)) + '">로그인이 어려우세요? ' + esc(phoneNo) + "</a></p>" +
        "</form>" +
        '<div class="login-divider"><span>간편 소셜 로그인</span></div>' +
        '<div class="login-card login-social">' +
          '<button type="button" class="sns-btn sns-kakao" data-sns="kakao"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.7c-.1.3.3.6.6.4l4.4-2.9c.4 0 .9.1 1.3.1 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg>카카오로 로그인</button>' +
          '<button type="button" class="sns-btn sns-naver" data-sns="naver"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.6 12.6 8.1 2H2v20h6.4V11.4L15.9 22H22V2h-6.4z"/></svg>네이버로 로그인</button>' +
          '<p class="sns-msg" id="sns-msg" role="status"></p>' +
          '<p class="login-terms">간편 로그인도 위 <b>[필수] 개인정보 수집·이용</b>에 동의하신 뒤 이용하실 수 있습니다. <a href="privacy.html">개인정보처리방침</a></p>' +
        "</div>" +
        '<p class="login-note">로그인만으로 상담 신청에 동의한 것으로 처리하지 않습니다. 입력하신 정보는 실버타운 상담·안내 목적으로만 쓰이며, 다른 곳에 팔거나 넘기지 않습니다. ' +
          "삭제를 원하시면 " + esc(phoneNo) + "로 연락 주세요.</p>" +
      "</div>";

    var ph = document.getElementById("lg-phone"), nm = document.getElementById("lg-name");
    var cAll = document.getElementById("lg-all"), cReq = document.getElementById("lg-req"), cMkt = document.getElementById("lg-mkt");
    var err = document.getElementById("lg-err"), msg = document.getElementById("sns-msg");
    if (loginErr) msg.innerHTML = "간편 로그인을 마치지 못했습니다. 다시 시도하시거나 이름·휴대폰 번호로 로그인해 주세요. <small style=\"opacity:.6\">(확인 코드: " + esc(loginErr) + ")</small>";

    ph.addEventListener("input", function () {
      var d = digits(ph.value).slice(0, 11);
      ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4);
    });
    cAll.addEventListener("change", function () { cReq.checked = cMkt.checked = cAll.checked; });
    [cReq, cMkt].forEach(function (c) { c.addEventListener("change", function () { cAll.checked = cReq.checked && cMkt.checked; }); });
    function consent() { return { required: cReq.checked, marketing: cMkt.checked, version: CONSENT_VER, at: new Date().toISOString() }; }
    function needReq(where) {
      if (cReq.checked) return false;
      where.innerHTML = "<b>[필수] 개인정보 수집·이용</b>에 동의해 주세요."; cReq.focus(); return true;
    }

    /* 이름 + 휴대폰 → 로그인(처음이면 자동 가입) */
    document.getElementById("login-form").addEventListener("submit", function (e) {
      e.preventDefault(); err.textContent = "";
      var p = digits(ph.value), n = nm.value.trim();
      if (!n) { err.textContent = "이름을 입력해 주세요."; nm.focus(); return; }
      if (!/^01\d{8,9}$/.test(p)) { err.textContent = "휴대폰 번호를 정확히 입력해 주세요."; ph.focus(); return; }
      if (needReq(err)) return;
      var btn = this.querySelector(".login-submit"); btn.disabled = true; btn.textContent = "확인 중…";
      var payload = { action: "login", name: n, phone: ph.value, consent: consent(), source: src() };
      var send = J.endpoint
        ? Promise.race([new Promise(function (_, no) { setTimeout(function () { no(new Error("timeout")); }, 9000); }), fetch(J.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }).then(function (r) { return r.json(); })])
        : Promise.resolve({ ok: true, practice: true }); // 연습 모드(저장 주소 없음): 정보는 저장되지 않음
      function enter(no) { A.setMember({ at: Date.now(), name: n, phone: ph.value, no: no || "", via: "phone", mkt: cMkt.checked }); goNext(); }
      send.then(function (res) {
        if (res && res.ok) return enter(res.memberNo);
        btn.disabled = false; btn.textContent = "동의하고 로그인";
        err.textContent = res && res.error === "consent" ? "[필수] 개인정보 수집·이용에 동의해 주세요."
          : res && res.error === "missing" ? "이름과 휴대폰 번호를 확인해 주세요."
          : "잠시 연결이 원활하지 않습니다. 잠시 후 다시 시도하시거나 " + phoneNo + "로 전화 주세요.";
      }).catch(function () {
        // 응답을 읽지 못한 경우(통신 지연 등): 정보는 한 번 더 보내 두고 이용은 막지 않음
        try { navigator.sendBeacon ? navigator.sendBeacon(J.endpoint, new Blob([JSON.stringify(payload)], { type: "text/plain" }))
          : fetch(J.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }); } catch (x) {}
        enter("");
      });
    });

    /* 간편 로그인: 필수 동의 후 카카오·네이버 인증 화면으로 (돌아오는 곳은 Apps Script) */
    [].forEach.call(root.querySelectorAll("[data-sns]"), function (b) {
      b.addEventListener("click", function () {
        if (needReq(msg)) return;
        var sns = b.getAttribute("data-sns"), key = sns === "kakao" ? L.kakaoRestKey : L.naverClientId;
        if (!key || !J.endpoint) {
          msg.innerHTML = (sns === "kakao" ? "카카오" : "네이버") + " 간편 로그인은 준비 중입니다. 지금은 위에서 이름·휴대폰 번호로 로그인해 주세요.";
          return;
        }
        var st = Math.random().toString(36).slice(2) + Date.now().toString(36);
        try { sessionStorage.setItem("st_login_state", st); sessionStorage.setItem("st_login_next", next); } catch (e) {}
        var back = location.origin + location.pathname.replace(/[^/]*$/, "") + "login.html";
        var state = encodeURIComponent(JSON.stringify({ p: sns, st: st, back: back, mkt: cMkt.checked ? 1 : 0, v: CONSENT_VER }));
        var redirect = encodeURIComponent(J.endpoint);
        location.href = sns === "kakao"
          ? "https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=" + encodeURIComponent(key) + "&redirect_uri=" + redirect + "&state=" + state
          : "https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=" + encodeURIComponent(key) + "&redirect_uri=" + redirect + "&state=" + state;
      });
    });
  });
})();
