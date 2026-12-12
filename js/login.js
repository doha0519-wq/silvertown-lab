/* =========================================================================
   로그인 (login.html?next=돌아갈주소)
   - 간편 로그인: 카카오 / 구글 (개인정보 수집·이용 필수 동의 후)
   - 로그인 뒤 처음이면 이름·휴대폰 번호를 한 번 받아서 회원 DB에 저장합니다.
     · 저장: SITE.join.endpoint (구글 Apps Script) → 구글 시트 "간편로그인" 탭
     · 알림 메일: Apps Script 의 MEMBER_EMAIL (doha00@naver.com, fpskdi100@naver.com)
   - 공개 키: data.js 의 SITE.login (kakaoRestKey, googleClientId)
     비밀 키(카카오 Client Secret)는 Apps Script "스크립트 속성"에만 넣습니다.
   ========================================================================= */
(function () {
  "use strict";
  var CONSENT_VER = "login-2026-12-13";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("login-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, esc = A.esc, J = SITE.join || {}, L = SITE.login || {};
    var phoneNo = (SITE.contact && SITE.contact.phone) || "1666-9389";
    var next = A.qs("next") || "";
    if (!/^[\w-]+\.html([?#].*)?$/i.test(next)) next = ""; // 같은 사이트 안의 페이지만 허용
    function goNext() { location.href = next || "list.html"; }
    function digits(s) { return String(s || "").replace(/\D/g, ""); }
    function post(body) {
      return Promise.race([
        new Promise(function (_, no) { setTimeout(function () { no(new Error("timeout")); }, 15000); }),
        fetch(J.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); })
      ]);
    }
    function head(title, sub) {
      return '<div class="page-head login-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 로그인</nav>' +
        "<h1>" + title + "</h1><p>" + sub + "</p>" +
        '<p class="login-free">📞 전화 상담·✍️ 상담 신청은 로그인 없이 바로 가능합니다</p></div></div>';
    }
    var CSS = '<style>' +
      '.sns-google-wrap{position:relative;display:flex;justify-content:center;min-height:3.5rem;margin-top:.75rem}' +
      '.sns-google-wrap .g-block{position:absolute;inset:0;cursor:pointer;z-index:2}' +
      '.sns-google-fallback{background:#fff;color:#1f1f1f;border:1px solid #dadce0}' +
      '.login-social .sns-btn+.sns-btn{margin-top:.75rem}' +
      '.lg-step2 .field{margin-bottom:1rem}' +
      '</style>';

    /* ---------- 2단계: 이름·휴대폰 받기 ---------- */
    function askProfile(m) {
      root.innerHTML = CSS + head("거의 다 됐어요", "상담 안내를 위해 이름과 휴대폰 번호를 한 번만 알려 주세요.") +
        '<div class="container section login-wrap"><form id="pf-form" class="login-card lg-step2" novalidate>' +
          '<p class="hint" style="margin-top:0">' + (m.via === "kakao" ? "카카오" : "구글") + " 계정으로 로그인했습니다.</p>" +
          '<div class="field"><label for="pf-name">이름</label><input class="input" type="text" id="pf-name" autocomplete="name" maxlength="30" placeholder="홍길동" value="' + esc(m.name || "") + '" required></div>' +
          '<div class="field"><label for="pf-phone">휴대폰 번호</label><input class="input" type="tel" id="pf-phone" inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13" required></div>' +
          '<p class="error-msg" id="pf-err" role="alert"></p>' +
          '<button type="submit" class="btn btn--fill btn--lg login-submit">저장하고 시작하기</button>' +
          '<p class="login-help"><a href="tel:' + esc(digits(phoneNo)) + '">도움이 필요하세요? ' + esc(phoneNo) + "</a></p>" +
        "</form></div>";
      var ph = document.getElementById("pf-phone"), nm = document.getElementById("pf-name"), err = document.getElementById("pf-err");
      ph.addEventListener("input", function () {
        var d = digits(ph.value).slice(0, 11);
        ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4);
      });
      (nm.value ? ph : nm).focus();
      document.getElementById("pf-form").addEventListener("submit", function (e) {
        e.preventDefault(); err.textContent = "";
        var n = nm.value.trim(), p = digits(ph.value);
        if (n.length < 2) { err.textContent = "이름을 입력해 주세요."; nm.focus(); return; }
        if (!/^01\d{8,9}$/.test(p)) { err.textContent = "휴대폰 번호를 정확히 입력해 주세요."; ph.focus(); return; }
        var btn = this.querySelector(".login-submit"); btn.disabled = true; btn.textContent = "저장 중…";
        post({ action: "socialProfile", no: m.no, tk: m.tk, name: n, phone: ph.value, consent: { required: true, marketing: !!m.mkt, version: CONSENT_VER } }).then(function (res) {
          if (!res || !res.ok) throw new Error((res && res.error) || "fail");
          A.setMember({ at: Date.now(), name: n, phone: ph.value, no: m.no, via: m.via });
          goNext();
        }).catch(function () {
          btn.disabled = false; btn.textContent = "저장하고 시작하기";
          err.textContent = "저장하지 못했습니다. 잠시 후 다시 눌러 주시거나 " + phoneNo + "로 전화 주세요.";
        });
      });
    }
    function afterLogin(m) {
      if (m.hasPhone) { A.setMember({ at: Date.now(), name: m.name, no: m.no, via: m.via }); return goNext(); }
      askProfile(m);
    }

    /* ---------- 카카오에서 돌아온 경우: login.html#social=kakao&name=…&no=…&st=…&ph=…&tk=… ---------- */
    var h = new URLSearchParams(location.hash.slice(1));
    if (h.get("social")) {
      var ok = false; try { ok = h.get("st") && h.get("st") === sessionStorage.getItem("st_login_state"); } catch (e) {}
      history.replaceState(null, "", location.pathname + location.search);
      if (ok) {
        var mkt = false;
        try { next = sessionStorage.getItem("st_login_next") || next; mkt = sessionStorage.getItem("st_login_mkt") === "1"; sessionStorage.removeItem("st_login_state"); } catch (e) {}
        return afterLogin({ via: h.get("social"), name: h.get("name") || "", no: h.get("no") || "", tk: h.get("tk") || "", hasPhone: h.get("ph") === "1", mkt: mkt });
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


    /* ---------- 간편 로그인 화면 ---------- */
    root.innerHTML = CSS + head("로그인", "카카오 또는 구글 계정으로 간편하게 로그인하세요. 처음이시면 자동으로 가입됩니다.") +
      '<div class="container section login-wrap">' +
        '<div class="login-card">' +
          '<div class="lg-consents" style="margin-top:0">' +
            '<label class="check lg-all"><input type="checkbox" id="lg-all"><b>아래 내용에 모두 동의합니다</b></label>' +
            '<div class="lg-c"><label class="check"><input type="checkbox" id="lg-req"><span><b class="req-t">[필수]</b> 개인정보 수집·이용 동의</span></label>' +
              '<details><summary>내용 보기</summary><table class="table lg-table"><tbody>' +
                '<tr><th scope="row">수집 목적</th><td>회원 확인 및 서비스(실버타운 찾기·상세 정보·100문 100답·Q&amp;A 도우미) 제공, 실버타운 입주 상담·안내 연락</td></tr>' +
                '<tr><th scope="row">수집 항목</th><td>이름, 휴대폰 번호, 카카오·구글 회원 식별값과 동의하신 프로필 정보(닉네임·이메일), 접속 기기·유입 경로</td></tr>' +
                '<tr><th scope="row">보유 기간</th><td><b>동의 철회 또는 회원 탈퇴 시까지 (최대 2년)</b>, 이후 지체 없이 파기</td></tr>' +
                '<tr><th scope="row">거부 권리</th><td>동의를 거부하실 수 있으며, 거부하시면 로그인 서비스는 이용하실 수 없습니다. 전화 상담·상담 신청은 동의 없이 가능합니다.</td></tr>' +
              "</tbody></table></details></div>" +
            '<div class="lg-c"><label class="check"><input type="checkbox" id="lg-mkt"><span><b class="opt-t">[선택]</b> 새 실버타운 소식·입주 혜택 안내 수신 (문자·전화)</span></label>' +
              '<details><summary>내용 보기</summary><p class="lg-p">새로 문을 여는 실버타운, 체험·식사 행사, 입주 혜택을 문자 또는 전화로 알려 드립니다. 동의하지 않아도 로그인은 가능하며, 언제든 ' + esc(phoneNo) + "로 수신 중단을 요청하실 수 있습니다.</p></details></div>" +
          "</div>" +
        "</div>" +
        '<div class="login-divider"><span>간편 로그인</span></div>' +
        '<div class="login-card login-social">' +
          '<button type="button" class="sns-btn sns-kakao" id="btn-kakao"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.7c-.1.3.3.6.6.4l4.4-2.9c.4 0 .9.1 1.3.1 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg>카카오로 로그인</button>' +
          '<div class="sns-google-wrap" id="g-wrap"><div id="g-btn"></div><div class="g-block" id="g-block" title="먼저 필수 동의에 체크해 주세요"></div></div>' +
          '<p class="sns-msg" id="sns-msg" role="status"></p>' +
          '<p class="login-terms">간편 로그인은 위 <b>[필수] 개인정보 수집·이용</b>에 동의하신 뒤 이용하실 수 있습니다. <a href="privacy.html">개인정보처리방침</a></p>' +
        "</div>" +
        '<p class="login-note">로그인만으로 상담 신청에 동의한 것으로 처리하지 않습니다. 입력하신 정보는 실버타운 상담·안내 목적으로만 쓰이며, 다른 곳에 팔거나 넘기지 않습니다. ' +
          "삭제를 원하시면 " + esc(phoneNo) + "로 연락 주세요.</p>" +
      "</div>";

    var cAll = document.getElementById("lg-all"), cReq = document.getElementById("lg-req"), cMkt = document.getElementById("lg-mkt");
    var msg = document.getElementById("sns-msg"), gBlock = document.getElementById("g-block");
    if (loginErr) msg.innerHTML = "간편 로그인을 마치지 못했습니다. 다시 시도해 주시거나 " + esc(phoneNo) + "로 전화 주세요. <small style=\"opacity:.6\">(확인 코드: " + esc(loginErr) + ")</small>";
    function syncBlock() { gBlock.style.display = cReq.checked ? "none" : "block"; if (cReq.checked && /동의해 주세요/.test(msg.textContent)) msg.textContent = ""; }
    cAll.addEventListener("change", function () { cReq.checked = cMkt.checked = cAll.checked; syncBlock(); });
    [cReq, cMkt].forEach(function (c) { c.addEventListener("change", function () { cAll.checked = cReq.checked && cMkt.checked; syncBlock(); }); });
    function needReq() {
      if (cReq.checked) return false;
      msg.innerHTML = "<b>[필수] 개인정보 수집·이용</b>에 동의해 주세요."; cReq.focus(); return true;
    }
    function consent() { return { required: cReq.checked, marketing: cMkt.checked, version: CONSENT_VER, at: new Date().toISOString() }; }
    gBlock.addEventListener("click", needReq);
    syncBlock();

    /* 카카오: 인증 화면 → Apps Script(Redirect URI) → login.html#social=kakao… */
    document.getElementById("btn-kakao").addEventListener("click", function () {
      if (needReq()) return;
      if (!L.kakaoRestKey || !J.endpoint) { msg.innerHTML = "카카오 로그인은 준비 중입니다. 지금은 구글로 로그인해 주세요."; return; }
      var st = Math.random().toString(36).slice(2) + Date.now().toString(36);
      try { sessionStorage.setItem("st_login_state", st); sessionStorage.setItem("st_login_next", next); sessionStorage.setItem("st_login_mkt", cMkt.checked ? "1" : "0"); } catch (e) {}
      var back = location.origin + location.pathname.replace(/[^/]*$/, "") + "login.html";
      var state = encodeURIComponent(JSON.stringify({ p: "kakao", st: st, back: back, mkt: cMkt.checked ? 1 : 0, v: CONSENT_VER }));
      location.href = "https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=" + encodeURIComponent(L.kakaoRestKey) + "&redirect_uri=" + encodeURIComponent(J.endpoint) + "&state=" + state;
    });

    /* 구글: Google Identity Services 버튼 → ID 토큰 → Apps Script 에서 확인 */
    function onGoogle(resp) {
      if (needReq()) return;
      msg.textContent = "구글 계정을 확인하는 중입니다…";
      post({ action: "google", credential: resp.credential, consent: consent() }).then(function (res) {
        if (!res || !res.ok) throw new Error((res && res.error) || "fail");
        msg.textContent = "";
        afterLogin({ via: "google", name: res.name || "", no: res.memberNo, tk: res.tk, hasPhone: !!res.hasPhone, mkt: cMkt.checked });
      }).catch(function (e) {
        msg.innerHTML = "구글 로그인을 마치지 못했습니다. 다시 시도해 주시거나 " + esc(phoneNo) + "로 전화 주세요. <small style=\"opacity:.6\">(" + esc(e && e.message || "") + ")</small>";
      });
    }
    function initGoogle() {
      var w = document.getElementById("g-btn");
      if (!L.googleClientId || !J.endpoint) { w.innerHTML = '<button type="button" class="sns-btn sns-google-fallback">구글로 로그인 (준비 중)</button>'; return; }
      google.accounts.id.initialize({ client_id: L.googleClientId, callback: onGoogle, ux_mode: "popup", auto_select: false });
      google.accounts.id.renderButton(w, { type: "standard", theme: "outline", size: "large", text: "signin_with", shape: "rectangular", logo_alignment: "center", locale: "ko",
        width: Math.min(400, Math.max(240, document.getElementById("g-wrap").clientWidth || 320)) });
    }
    if (window.google && google.accounts && google.accounts.id) initGoogle();
    else {
      var gs = document.createElement("script"); gs.src = "https://accounts.google.com/gsi/client"; gs.async = true; gs.onload = initGoogle;
      gs.onerror = function () { document.getElementById("g-btn").innerHTML = '<p class="hint">구글 로그인을 불러오지 못했습니다. 새로고침해 주세요.</p>'; };
      document.head.appendChild(gs);
    }
  });
})();
