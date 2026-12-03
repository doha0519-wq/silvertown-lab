/* =========================================================================
   로그인 (login.html?next=돌아갈주소)
   - 휴대폰 번호 + 이름으로 로그인 (가입할 때 입력한 정보)
   - 간편 로그인: 카카오 / 네이버
     · 공개 키: data.js 의 SITE.login (kakaoRestKey, naverClientId)
     · 비밀 키: Apps Script 스크립트 속성 (KAKAO_CLIENT_SECRET, NAVER_CLIENT_SECRET) — 코드에 넣지 않음
     · 돌아오는 주소(Redirect URI): SITE.join.endpoint (Apps Script 웹 앱). Apps Script가 회원 확인 후
       login.html#social=… 로 다시 보내 줍니다.
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("login-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, esc = A.esc, J = SITE.join || {}, L = SITE.login || {};
    var phoneNo = (SITE.contact && SITE.contact.phone) || "1666-9389";
    var next = A.qs("next") || "";
    if (!/^\/(?!\/)|^[a-z]+\.html/i.test(next)) next = ""; // 같은 사이트 안의 주소만 허용
    function goNext() { location.href = next || A.route("qna.html"); }
    function digits(s) { return String(s || "").replace(/\D/g, ""); }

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
        "<p>100문 100답과 Q&amp;A 도우미를 이용하실 수 있습니다.</p>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn--fill btn--lg" href="' + esc(next || "qna.html") + '">' + (next ? "보던 화면으로 돌아가기" : "100문 100답 보기") + "</a>" +
        '<button type="button" class="btn btn--lg" id="lg-out">로그아웃</button></div></div></div>';
      document.getElementById("lg-out").addEventListener("click", function () {
        try { localStorage.removeItem("st_member"); sessionStorage.removeItem("st_member"); } catch (e) {}
        location.href = A.route("login.html");
      });
      return;
    }

    var joinHref = "join.html" + (next ? "?next=" + encodeURIComponent(next) : "");
    root.innerHTML =
      '<div class="page-head login-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 로그인</nav>' +
      "<h1>로그인</h1><p>가입하실 때 입력한 휴대폰 번호와 이름으로 로그인하세요.</p></div></div>" +
      '<div class="container section login-wrap">' +
        '<form id="login-form" class="login-card" novalidate>' +
          '<div class="field"><label for="lg-phone">휴대폰 번호</label><input class="input" type="tel" id="lg-phone" inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13" required></div>' +
          '<div class="field"><label for="lg-name">이름</label><input class="input" type="text" id="lg-name" autocomplete="name" maxlength="30" placeholder="홍길동" required></div>' +
          '<p class="error-msg" id="lg-err" role="alert"></p>' +
          '<button type="submit" class="btn btn--fill btn--lg login-submit">로그인</button>' +
          '<p class="login-help"><a href="tel:' + esc(digits(phoneNo)) + '">가입 정보가 기억나지 않으세요? ' + esc(phoneNo) + "</a></p>" +
          '<p class="login-join">아직 회원이 아니신가요? <a href="' + esc(joinHref) + '">회원가입</a></p>' +
        "</form>" +
        '<div class="login-divider"><span>간편 소셜 로그인</span></div>' +
        '<div class="login-card login-social">' +
          '<button type="button" class="sns-btn sns-kakao" data-sns="kakao"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.7c-.1.3.3.6.6.4l4.4-2.9c.4 0 .9.1 1.3.1 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg>카카오로 로그인</button>' +
          '<button type="button" class="sns-btn sns-naver" data-sns="naver"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.6 12.6 8.1 2H2v20h6.4V11.4L15.9 22H22V2h-6.4z"/></svg>네이버로 로그인</button>' +
          '<p class="sns-msg" id="sns-msg" role="status"></p>' +
          '<p class="login-terms">이용 전 <a href="privacy.html">개인정보처리방침</a>을 확인해 주세요.</p>' +
        "</div>" +
        '<p class="login-note">간편 로그인 과정에서 카카오·네이버가 주는 회원 식별값과, 동의하신 프로필 정보(이름 등)만 받아 회원을 확인합니다. ' +
          "로그인만으로 상담 신청이나 마케팅 수신에 동의한 것으로 처리하지 않습니다. 상담은 로그인 없이도 신청하실 수 있습니다.</p>" +
      "</div>";

    /* 휴대폰 번호 자동 하이픈 */
    var ph = document.getElementById("lg-phone");
    ph.addEventListener("input", function () {
      var d = digits(ph.value).slice(0, 11);
      ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4);
    });

    /* 휴대폰 번호 + 이름 로그인 */
    var err = document.getElementById("lg-err");
    document.getElementById("login-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var p = digits(ph.value), n = document.getElementById("lg-name").value.trim();
      if (!/^01\d{8,9}$/.test(p)) { err.textContent = "휴대폰 번호를 정확히 입력해 주세요."; ph.focus(); return; }
      if (!n) { err.textContent = "이름을 입력해 주세요."; document.getElementById("lg-name").focus(); return; }
      err.textContent = "확인 중입니다…";
      var check = J.endpoint
        ? fetch(J.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "login", phone: p, name: n }) }).then(function (r) { return r.json(); })
        : Promise.resolve((function () { // 연습 모드: 이 기기에 저장된 가입 정보로 확인
            var m = null; try { m = JSON.parse(localStorage.getItem("st_member_saved") || "null"); } catch (x) {}
            return m && digits(m.phone) === p && m.name === n ? { ok: true, name: n, memberNo: m.no } : { ok: false, error: "not_found" };
          })());
      check.then(function (res) {
        if (res && res.ok) { A.setMember({ at: Date.now(), name: res.name || n, phone: p, no: res.memberNo || "", via: "phone" }); goNext(); }
        else err.innerHTML = '가입 정보를 찾을 수 없습니다. 번호와 이름을 다시 확인하시거나 <a href="' + esc(joinHref) + '">회원가입</a>을 해 주세요.';
      }).catch(function () { err.textContent = "잠시 연결이 원활하지 않습니다. 잠시 후 다시 시도하시거나 " + phoneNo + "로 전화 주세요."; });
    });

    /* 간편 로그인: 카카오·네이버 인증 화면으로 이동 (돌아오는 곳은 Apps Script) */
    var msg = document.getElementById("sns-msg");
    if (loginErr) msg.innerHTML = "간편 로그인을 마치지 못했습니다. 다시 시도하시거나 휴대폰 번호로 로그인해 주세요.";
    [].forEach.call(root.querySelectorAll("[data-sns]"), function (b) {
      b.addEventListener("click", function () {
        var sns = b.getAttribute("data-sns"), key = sns === "kakao" ? L.kakaoRestKey : L.naverClientId;
        if (!key || !J.endpoint) {
          msg.innerHTML = (sns === "kakao" ? "카카오" : "네이버") + ' 간편 로그인은 준비 중입니다. 지금은 <a href="' + esc(joinHref) + '">휴대폰 번호로 가입</a>하시거나 위에서 로그인해 주세요.';
          return;
        }
        var st = Math.random().toString(36).slice(2) + Date.now().toString(36);
        try { sessionStorage.setItem("st_login_state", st); sessionStorage.setItem("st_login_next", next); } catch (e) {}
        var back = location.origin + location.pathname.replace(/[^/]*$/, "") + "login.html";
        var state = encodeURIComponent(JSON.stringify({ p: sns, st: st, back: back }));
        var redirect = encodeURIComponent(J.endpoint);
        location.href = sns === "kakao"
          ? "https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=" + encodeURIComponent(key) + "&redirect_uri=" + redirect + "&state=" + state
          : "https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=" + encodeURIComponent(key) + "&redirect_uri=" + redirect + "&state=" + state;
      });
    });
  });
})();
