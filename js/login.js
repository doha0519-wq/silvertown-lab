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
      '.sns-google{background:#fff;color:#1f1f1f;border:1px solid #dadce0}' +
      '.sns-google:hover{background:#f7f8f8}' +
      '.inapp-box{background:#fff8e1;border:1px solid #f1d27a;border-radius:.75rem;padding:1rem;margin-top:.75rem;line-height:1.6}' +
      '.inapp-box .btn{margin-top:.5rem}' +
      '.login-social .sns-btn+.sns-btn{margin-top:.75rem}' +
      '.lg-step2 .field{margin-bottom:1rem}' +
      '.wc-ch{background:#fffbe0;border:1px solid #f3e08a;border-radius:.875rem;padding:1rem 1.25rem;margin:1.25rem auto 0;max-width:460px;text-align:left}' +
      '.wc-ch .sns-btn{margin-top:.5rem}' +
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
          welcome(n);
        }).catch(function () {
          btn.disabled = false; btn.textContent = "저장하고 시작하기";
          err.textContent = "저장하지 못했습니다. 잠시 후 다시 눌러 주시거나 " + phoneNo + "로 전화 주세요.";
        });
      });
    }
    /* ---------- 가입 환영 화면 (처음 가입한 분만) ---------- */
    function welcome(n) {
      var ch = (SITE.contact && SITE.contact.kakaoChannel) || "";
      root.innerHTML = CSS + '<div class="container section"><div class="done box">' +
        '<p class="big" tabindex="-1" id="wc-title">' + esc(n) + "님, 가입을 환영합니다 🎉</p>" +
        "<p>이제 실버타운 비교, 『100문 100답』 전체 보기, Q&amp;A 도우미를 모두 이용하실 수 있어요.</p>" +
        (ch ? '<div class="wc-ch"><p><b>카카오톡 채널을 추가하시면</b> 새로 문을 여는 실버타운, 입주 혜택, 비용 정리 소식을 카톡으로 받아 보실 수 있어요.</p>' +
          '<a class="sns-btn sns-kakao" href="' + esc(ch) + '" target="_blank" rel="noopener" style="text-decoration:none">💬 카카오톡 채널 추가하고 소식 받기</a></div>' : "") +
        '<div class="btn-row" style="justify-content:center;margin-top:1rem"><a class="btn btn--fill btn--lg" href="' + esc(next || "list.html") + '">' + (next ? "보던 화면으로 가기" : "실버타운 찾아보기") + "</a>" +
        '<a class="btn btn--call btn--lg" href="tel:' + esc(digits(phoneNo)) + '">📞 ' + esc(phoneNo) + "</a></div></div></div>";
      var t = document.getElementById("wc-title"); if (t) { t.scrollIntoView({ block: "center" }); t.focus(); }
    }
    function afterLogin(m) {
      if (m.hasPhone) { A.setMember({ at: Date.now(), name: m.name, no: m.no, via: m.via }); return goNext(); }
      askProfile(m);
    }

    /* ---------- 저장소: 리디렉션 후에도 남도록 sessionStorage + localStorage 둘 다 ---------- */
    function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} try { localStorage.setItem(k, v); } catch (e) {} }
    function sget(k) { var v = null; try { v = sessionStorage.getItem(k); } catch (e) {} if (v == null) try { v = localStorage.getItem(k); } catch (e) {} return v; }
    function sdel(k) { try { sessionStorage.removeItem(k); } catch (e) {} try { localStorage.removeItem(k); } catch (e) {} }
    function rand() { var a = new Uint8Array(16); try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256); } return [].map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
    var LOGIN_URL = location.origin + location.pathname.replace(/[^/]*$/, "") + "login.html"; // 카카오·구글에 등록한 돌아오는 주소
    function savedConsent() { return { required: true, marketing: sget("st_login_mkt") === "1", version: CONSENT_VER, at: new Date().toISOString() }; }
    function busy(text) { root.innerHTML = '<div class="container section"><div class="done box"><p class="big">' + text + "</p><p>잠시만 기다려 주세요.</p></div></div>"; }
    function failed(code) {
      sdel("st_login_state"); sdel("st_login_nonce");
      history.replaceState(null, "", location.pathname + (next ? "?next=" + encodeURIComponent(next) : "") + "#loginError=" + encodeURIComponent(code || "error"));
      location.reload();
    }
    function finish(via, res) {
      if (!res || !res.ok) throw new Error((res && res.error) || "fail");
      var mkt = sget("st_login_mkt") === "1";
      sdel("st_login_state"); sdel("st_login_nonce");
      afterLogin({ via: via, name: res.name || "", no: res.memberNo, tk: res.tk, hasPhone: !!res.hasPhone, mkt: mkt });
    }

    /* ---------- 구글에서 돌아온 경우: login.html#id_token=…&state=… ---------- */
    var h = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search);
    if (h.get("id_token") || (h.get("error") && h.get("state"))) {
      var gOk = h.get("state") && h.get("state") === sget("st_login_state");
      next = sget("st_login_next") || next;
      history.replaceState(null, "", location.pathname + (next ? "?next=" + encodeURIComponent(next) : ""));
      if (!gOk || !h.get("id_token")) return failed(h.get("error") || "state");
      busy("구글 계정을 확인하는 중입니다…");
      post({ action: "google", credential: h.get("id_token"), nonce: sget("st_login_nonce") || "", consent: savedConsent() })
        .then(function (res) { finish("google", res); }).catch(function (e) { failed("google_" + (e && e.message || "")); });
      return;
    }
    /* ---------- 카카오에서 돌아온 경우: login.html?code=…&state=… ---------- */
    if ((q.get("code") || q.get("error")) && q.get("state")) {
      var kOk = q.get("state") === sget("st_login_state");
      next = sget("st_login_next") || next;
      history.replaceState(null, "", location.pathname + (next ? "?next=" + encodeURIComponent(next) : ""));
      if (!kOk || !q.get("code")) return failed(q.get("error") || "state");
      busy("카카오 계정을 확인하는 중입니다…");
      post({ action: "kakao", code: q.get("code"), redirect_uri: LOGIN_URL, consent: savedConsent() })
        .then(function (res) { finish("kakao", res); }).catch(function (e) { failed("kakao_" + (e && e.message || "")); });
      return;
    }
    /* 예전 방식(Apps Script 경유) 카카오 복귀: login.html#social=kakao&… */
    if (h.get("social")) {
      var ok = h.get("st") && h.get("st") === sget("st_login_state");
      history.replaceState(null, "", location.pathname + location.search);
      if (ok) {
        next = sget("st_login_next") || next;
        return afterLogin({ via: h.get("social"), name: h.get("name") || "", no: h.get("no") || "", tk: h.get("tk") || "", hasPhone: h.get("ph") === "1", mkt: sget("st_login_mkt") === "1" });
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
                '<tr><th scope="row">보유 기간</th><td><b>회원 탈퇴(동의 철회) 시 또는 마지막 로그인 후 2년까지</b>, 이후 지체 없이 파기</td></tr>' +
                '<tr><th scope="row">거부 권리</th><td>동의를 거부하실 수 있으며, 거부하시면 로그인 서비스는 이용하실 수 없습니다. 전화 상담·상담 신청은 동의 없이 가능합니다.</td></tr>' +
              "</tbody></table></details></div>" +
            '<div class="lg-c"><label class="check"><input type="checkbox" id="lg-mkt"><span><b class="opt-t">[선택]</b> 새 실버타운 소식·입주 혜택 안내 수신 (문자·전화)</span></label>' +
              '<details><summary>내용 보기</summary><p class="lg-p">새로 문을 여는 실버타운, 체험·식사 행사, 입주 혜택을 문자 또는 전화로 알려 드립니다. 동의하지 않아도 로그인은 가능하며, 언제든 ' + esc(phoneNo) + "로 수신 중단을 요청하실 수 있습니다.</p></details></div>" +
          "</div>" +
        "</div>" +
        '<div class="login-divider"><span>간편 로그인</span></div>' +
        '<div class="login-card login-social">' +
          '<button type="button" class="sns-btn sns-kakao" id="btn-kakao"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.7c-.1.3.3.6.6.4l4.4-2.9c.4 0 .9.1 1.3.1 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg>카카오로 로그인</button>' +
          '<button type="button" class="sns-btn sns-google" id="btn-google"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>구글로 로그인</button>' +
          '<p class="sns-msg" id="sns-msg" role="status"></p>' +
          '<p class="login-terms">간편 로그인은 위 <b>[필수] 개인정보 수집·이용</b>에 동의하신 뒤 이용하실 수 있습니다. <a href="privacy.html">개인정보처리방침</a></p>' +
        "</div>" +
        '<p class="login-note">로그인만으로 상담 신청에 동의한 것으로 처리하지 않습니다. 입력하신 정보는 실버타운 상담·안내 목적으로만 쓰이며, 다른 곳에 팔거나 넘기지 않습니다. ' +
          "삭제를 원하시면 " + esc(phoneNo) + "로 연락 주세요.</p>" +
      "</div>";

    var cAll = document.getElementById("lg-all"), cReq = document.getElementById("lg-req"), cMkt = document.getElementById("lg-mkt");
    var msg = document.getElementById("sns-msg");
    if (loginErr) msg.innerHTML = "간편 로그인을 마치지 못했습니다. 다시 시도해 주시거나 " + esc(phoneNo) + "로 전화 주세요. <small style=\"opacity:.6\">(확인 코드: " + esc(loginErr) + ")</small>";
    function syncBlock() { if (cReq.checked && /동의해 주세요/.test(msg.textContent)) msg.textContent = ""; }
    cAll.addEventListener("change", function () { cReq.checked = cMkt.checked = cAll.checked; syncBlock(); });
    [cReq, cMkt].forEach(function (c) { c.addEventListener("change", function () { cAll.checked = cReq.checked && cMkt.checked; syncBlock(); }); });
    function needReq() {
      if (cReq.checked) return false;
      msg.innerHTML = "<b>[필수] 개인정보 수집·이용</b>에 동의해 주세요."; cReq.focus(); return true;
    }
    function consent() { return { required: cReq.checked, marketing: cMkt.checked, version: CONSENT_VER, at: new Date().toISOString() }; }
    syncBlock();

    function startState() {
      var st = rand();
      sset("st_login_state", st); sset("st_login_next", next); sset("st_login_mkt", cMkt.checked ? "1" : "0");
      return st;
    }

    /* 카카오: 카카오 인증 화면 → login.html?code=… 로 돌아옴 → Apps Script 가 확인 (모든 브라우저·카카오톡 안에서도 작동) */
    document.getElementById("btn-kakao").addEventListener("click", function () {
      if (needReq()) return;
      if (!L.kakaoRestKey || !J.endpoint) { msg.innerHTML = "카카오 로그인은 준비 중입니다. 지금은 구글로 로그인해 주세요."; return; }
      var st = startState();
      location.href = "https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=" + encodeURIComponent(L.kakaoRestKey) +
        "&redirect_uri=" + encodeURIComponent(LOGIN_URL) + "&state=" + encodeURIComponent(st);
    });

    /* 앱 안 브라우저(카카오톡·네이버·인스타 등)는 구글이 로그인을 막음 → 기본 브라우저로 열기 */
    var UA = navigator.userAgent || "";
    var IN_APP = /KAKAOTALK|NAVER\(inapp|NAVER\/|Instagram|FBAN|FBAV|FB_IAB|Line\/|DaumApps|everytimeApp|BAND\/|Whale\/.*inapp|; wv\)/i.test(UA);
    var IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    function openOutside() {
      var url = location.href;
      if (/KAKAOTALK/i.test(UA)) { location.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(url); return true; }
      if (!IS_IOS && /Android/i.test(UA)) { location.href = "intent://" + url.replace(/^https?:\/\//, "") + "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(url) + ";end"; return true; }
      msg.innerHTML = '<span class="inapp-box" style="display:block">이 앱 안에서는 구글 로그인이 막혀 있어요.<br>화면의 <b>⋯</b> 또는 <b>공유</b> 메뉴에서 <b>“Safari로 열기”</b>(또는 “다른 브라우저로 열기”)를 누른 뒤 다시 로그인해 주세요.' +
        '<br><button type="button" class="btn" id="copy-url">주소 복사하기</button> 카카오로 로그인은 여기서도 됩니다.</span>';
      var cb = document.getElementById("copy-url");
      cb.addEventListener("click", function () {
        var done = function () { cb.textContent = "복사했어요. 사파리에 붙여넣어 주세요"; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { prompt("주소를 길게 눌러 복사하세요", url); });
        else prompt("주소를 길게 눌러 복사하세요", url);
      });
      return true;
    }

    /* 구글: 구글 로그인 화면으로 이동 → login.html#id_token=… 로 돌아옴 → Apps Script 가 확인 (팝업·쿠키를 쓰지 않아 모든 브라우저에서 작동) */
    document.getElementById("btn-google").addEventListener("click", function () {
      if (needReq()) return;
      if (!L.googleClientId || !J.endpoint) { msg.innerHTML = "구글 로그인은 준비 중입니다."; return; }
      if (IN_APP && openOutside()) return;
      var st = startState(), nonce = rand(); sset("st_login_nonce", nonce);
      location.href = "https://accounts.google.com/o/oauth2/v2/auth?client_id=" + encodeURIComponent(L.googleClientId) +
        "&redirect_uri=" + encodeURIComponent(LOGIN_URL) + "&response_type=id_token&scope=" + encodeURIComponent("openid email profile") +
        "&nonce=" + nonce + "&state=" + st + "&prompt=select_account";
    });
  });
})();
