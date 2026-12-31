/* =========================================================================
   회원가입 (join.html?next=돌아갈주소)
   - 100문 100답·Q&A 도우미를 이용하려면 가입합니다. (상담 신청은 가입 없이 가능)
   - 가입 정보는 SITE.join.endpoint(구글 Apps Script)로 보내져 "회원가입" 시트에 쌓이고
     apps-script/Code.gs 의 SIGNUP_EMAIL(doha00@naver.com)로 메일이 갑니다.
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("join-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, J = SITE.join || {}, esc = A.esc, phone = SITE.contact.phone;
    var next = A.qs("next") || "";
    if (!/^\/(?!\/)|^[a-z]+\.html/i.test(next)) next = ""; // 같은 사이트 안의 주소만 허용

    function goNext() { location.href = next || A.route("index.html"); }

    if (A.isMember() && !A.qs("again")) {
      root.innerHTML = '<div class="container section"><div class="done box"><p class="big">이미 가입하셨습니다</p>' +
        "<p>100문 100답과 Q&amp;A 도우미를 이용하실 수 있습니다.</p>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn--fill btn--lg" href="' + esc(next || "qna.html") + '">' + (next ? "보던 화면으로 돌아가기" : "100문 100답 보기") + "</a>" +
        '<a class="btn btn--lg" href="join.html?again=1">정보 다시 입력하기</a></div></div></div>';
      return;
    }

    function chips(name, opts, type, legend, req) {
      return '<fieldset class="field" data-field="' + name + '"><legend>' + legend + (req ? '<span class="req">*</span><span class="sr-only">필수</span>' : '<span class="opt">(선택)</span>') + '</legend><div class="chips">' +
        opts.map(function (o, i) {
          return '<span><input class="chip-input" type="' + type + '" name="' + name + '" id="j-' + name + "-" + i + '" value="' + esc(o) + '"><label class="chip" for="j-' + name + "-" + i + '">' + esc(o) + "</label></span>";
        }).join("") + '</div><p class="error-msg" id="err-' + name + '" role="alert"></p></fieldset>';
    }
    var depOpts = (SITE.depositBands || []).map(function (b) { return b.label; }).concat(["아직 모름"]);
    var monOpts = (SITE.monthlyBands || []).map(function (b) { return b.label; }).concat(["아직 모름"]);

    root.innerHTML =
      '<div class="page-head join-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 회원가입</nav>' +
      "<h1>무료 회원가입</h1><p>1분이면 끝납니다. 가입하시면 아래 서비스를 바로 이용하실 수 있어요.</p>" +
      '<ul class="join-benefits">' + (J.benefits || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul></div></div>" +
      '<div class="container section" style="padding-top:1.5rem"><div class="form-wrap">' +
      '<div class="form-call"><span>상담만 원하시면 가입 없이 바로 신청하실 수 있어요</span><a class="btn btn--fill" href="apply.html">상담 신청</a></div>' +
      '<p class="join-login">이미 회원이신가요? <a href="login.html' + (next ? "?next=" + encodeURIComponent(next) : "") + '">로그인</a> <span aria-hidden="true">·</span> 카카오·네이버 간편 로그인도 가능합니다</p>' +
      '<form id="join-form" class="join-form" novalidate>' +
        '<section class="step" aria-labelledby="jh1"><h2 id="jh1">기본 정보</h2>' +
          '<div class="field" data-field="name"><label for="in-name">이름<span class="req">*</span></label><input class="input" type="text" id="in-name" name="name" autocomplete="name" maxlength="30" required><p class="error-msg" id="err-name" role="alert"></p></div>' +
          '<div class="field" data-field="phone"><label for="in-phone">연락처 (휴대폰)<span class="req">*</span></label><p class="hint" id="hint-phone">숫자만 누르시면 하이픈(-)이 자동으로 들어갑니다.</p><input class="input" type="tel" id="in-phone" name="phone" inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13" aria-describedby="hint-phone" required><p class="error-msg" id="err-phone" role="alert"></p></div>' +
          chips("people", ["1인", "부부(2인)", "기타"], "radio", "입주 인원", true) +
          chips("age", ["60대", "70대", "80대", "90대 이상"], "radio", "입주하실 분 연령", true) +
          '<div class="field" data-field="residence"><label for="in-residence">현재 거주지<span class="req">*</span></label>' +
            '<div class="join-row"><select class="select" id="in-residence" name="residence"><option value="">시·도 선택</option>' + (J.residences || []).map(function (r) { return "<option>" + esc(r) + "</option>"; }).join("") + "</select>" +
            '<input class="input" type="text" id="in-residence2" name="residence2" maxlength="30" placeholder="시·군·구 (선택, 예: 송파구)" aria-label="시·군·구 (선택)"></div><p class="error-msg" id="err-residence" role="alert"></p></div>' +
        "</section>" +
        '<section class="step" aria-labelledby="jh2"><h2 id="jh2">원하시는 조건</h2>' +
          chips("deposit", depOpts, "radio", "희망 보증금", true) +
          chips("monthly", monOpts, "radio", "가능한 월 생활비 (식비 포함)", true) +
          chips("regions", J.wishRegions || [], "checkbox", "희망 지역 (여러 개 선택 가능)", true) +
        "</section>" +
        '<section class="step" aria-labelledby="jh3"><h2 id="jh3">동의</h2>' +
          '<div class="consent consent-all"><label class="check"><input type="checkbox" id="j-all"><b>아래 내용에 모두 동의합니다</b></label></div>' +
          '<div class="consent"><label class="check"><input type="checkbox" id="j-required"><span><b>[필수]</b> 개인정보 수집·이용 동의</span></label>' +
            '<details><summary>자세히 보기</summary><div class="table-wrap" style="margin-top:.5rem"><table class="table"><tbody>' +
              '<tr><th scope="row">목적</th><td>회원 서비스(100문 100답·Q&amp;A 도우미) 제공, 조건에 맞는 실버타운 안내 및 상담 연락</td></tr>' +
              '<tr><th scope="row">항목</th><td>이름, 휴대폰 번호, 입주 인원, 입주하실 분 연령, 현재 거주지, 희망 보증금, 가능한 월 생활비, 희망 지역</td></tr>' +
              '<tr><th scope="row">보유 기간</th><td>회원 탈퇴 시 또는 마지막 로그인 후 2년까지 (탈퇴 요청: ' + esc(phone) + ")</td></tr></tbody></table></div>" +
            '<p class="hint">동의하지 않으실 수 있으나, 이 경우 회원 서비스를 이용할 수 없습니다. 상담 신청은 가입 없이 가능합니다.</p></details>' +
            '<p class="error-msg" id="err-required" role="alert"></p></div>' +
          '<div class="consent"><span class="check" style="cursor:default"><span><b>[선택]</b> 실버타운 소식·이벤트 안내 수신 동의</span></span>' +
            '<label class="check"><input type="checkbox" id="j-sms">문자로 받기</label><label class="check"><input type="checkbox" id="j-call">전화로 받기</label></div>' +
          '<p class="hint" style="margin-top:.75rem">동의 문구 버전 ' + esc(SITE.consentVersion) + ' · <a href="privacy.html">개인정보처리방침</a></p>' +
          '<div class="hp" aria-hidden="true"><label>비워 두세요<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
          '<p class="error-msg" id="err-submit" role="alert"></p>' +
        "</section>" +
        '<button type="submit" class="btn btn--gold btn--lg btn--block join-submit">가입하고 바로 이용하기</button>' +
      "</form></div></div>";

    var form = root.querySelector("#join-form");
    var ph = form.querySelector("#in-phone");
    ph.addEventListener("input", function () {
      var d = ph.value.replace(/\D/g, "").slice(0, 11);
      ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4);
    });
    form.querySelector("#j-all").addEventListener("change", function (e) { ["j-required", "j-sms", "j-call"].forEach(function (id) { form.querySelector("#" + id).checked = e.target.checked; }); });
    function vals(n) { return [].slice.call(form.querySelectorAll('[name="' + n + '"]:checked')).map(function (i) { return i.value; }); }
    function val(n) { var e = form.querySelector('[name="' + n + '"]'); return e ? e.value.trim() : ""; }
    function err(n, m) { var e = root.querySelector("#err-" + n); if (e) e.textContent = m || ""; }

    var sending = false;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      root.querySelectorAll(".error-msg").forEach(function (x) { x.textContent = ""; });
      var bad = [];
      if (val("name").length < 2) { err("name", "이름을 적어 주세요."); bad.push("name"); }
      if (!/^01[016789]-?\d{3,4}-?\d{4}$/.test(val("phone"))) { err("phone", "휴대폰 번호를 확인해 주세요. 예) 010-1234-5678"); bad.push("phone"); }
      if (!vals("people").length) { err("people", "입주 인원을 골라 주세요."); bad.push("people"); }
      if (!vals("age").length) { err("age", "연령을 골라 주세요."); bad.push("age"); }
      if (!val("residence")) { err("residence", "현재 거주지(시·도)를 골라 주세요."); bad.push("residence"); }
      if (!vals("deposit").length) { err("deposit", "희망 보증금을 골라 주세요."); bad.push("deposit"); }
      if (!vals("monthly").length) { err("monthly", "가능한 월 생활비를 골라 주세요."); bad.push("monthly"); }
      if (!vals("regions").length) { err("regions", "희망 지역을 하나 이상 골라 주세요."); bad.push("regions"); }
      if (!form.querySelector("#j-required").checked) { err("required", "필수 항목에 동의해 주셔야 가입할 수 있습니다."); bad.push("required"); }
      if (bad.length) {
        var f = root.querySelector('[data-field="' + bad[0] + '"]') || root.querySelector("#err-" + bad[0]).closest(".consent");
        if (f) { f.scrollIntoView({ block: "center" }); var i = f.querySelector("input, select"); if (i) i.focus(); }
        return;
      }
      if (val("website")) return;
      var utm = A.getUtm();
      var payload = {
        action: "signup", submittedAt: new Date().toISOString(),
        name: val("name"), phone: val("phone"), people: vals("people").join(""), age: vals("age").join(""),
        residence: [val("residence"), val("residence2")].filter(Boolean).join(" "),
        deposit: vals("deposit").join(""), monthly: vals("monthly").join(""), regions: vals("regions").join(", "),
        consent: { required: true, sms: form.querySelector("#j-sms").checked, call: form.querySelector("#j-call").checked, version: SITE.consentVersion },
        source: { page: location.href, next: next, landing: utm.landing || "", referrer: utm.referrer || document.referrer || "", utm_source: utm.source || "", utm_medium: utm.medium || "", utm_campaign: utm.campaign || "", device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "모바일" : "PC" }
      };
      sending = true;
      var btn = root.querySelector(".join-submit"); btn.disabled = true; btn.textContent = "가입하는 중…";
      var send = J.endpoint
        ? fetch(J.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }).then(function (r) { return r.json(); })
        : Promise.resolve({ ok: true, demo: true });
      send.then(function (res) {
        if (!res || !res.ok) throw new Error("fail");
        A.setMember({ at: Date.now(), name: payload.name, phone: payload.phone, no: res.memberNo || "", via: "phone" }); try { localStorage.setItem("st_member_saved", JSON.stringify({ name: payload.name, phone: payload.phone, no: res.memberNo || "" })); } catch (x) {}
        root.innerHTML = '<div class="container section"><div class="done box">' +
          '<p class="big" tabindex="-1" id="join-done">' + esc(payload.name) + "님, 가입을 환영합니다</p>" +
          "<p>이제 100문 100답과 Q&amp;A 도우미를 이용하실 수 있습니다. 조건에 맞는 실버타운 소식도 알려 드릴게요.</p>" +
          (res.demo ? '<p class="badge-sample">연습 모드: 아직 가입 정보가 저장·전송되지 않습니다(관리자 연결 설정 전)</p>' : "") +
          '<div class="btn-row" style="justify-content:center"><a class="btn btn--gold btn--lg" href="' + esc(next || "qna.html") + '">' + (next ? "이어서 이용하기" : "100문 100답 보기") + "</a>" +
          '<a class="btn btn--lg" href="list.html">실버타운 찾아보기</a></div></div></div>';
        A.fixLinks(root);
        var d = root.querySelector("#join-done"); if (d) { d.scrollIntoView({ block: "center" }); d.focus(); }
      }).catch(function () {
        root.querySelector("#err-submit").innerHTML = "가입 정보를 보내지 못했습니다. 잠시 후 다시 눌러 주시거나 " + esc(phone) + "로 전화 주세요.";
        sending = false; btn.disabled = false; btn.textContent = "가입하고 바로 이용하기";
      });
    });
  });
})();
