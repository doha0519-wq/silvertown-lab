/* =========================================================================
   상담 신청 폼 (apply.html?id=시설ID) — 자체 폼
   ▶ 신청 내용은 아래 ENDPOINT(Google Apps Script 웹앱 "실버타운연구소 상담신청 폼",
     계정 doha0519@gmail.com)로 보내집니다.
     - 구글 시트 "실버타운연구소 상담신청"에 한 줄씩 저장
     - doha00@naver.com, fpskdi100@naver.com 으로 알림 메일 발송
   ▶ 질문 항목 라벨(fields 의 이름)은 Apps Script 의 HEADERS 와 같아야 시트 칸에 들어갑니다.
   ========================================================================= */
var ENDPOINT = "https://script.google.com/macros/s/AKfycbx8gzEyEjfLuAbD-nRq1D0ml3DLJqyA5wLPVcUoQ3UWLz5PB7y69LBiI7RHoSarYFy6/exec";

function sendLead(payload) {
  // text/plain 으로 보내면 브라우저 사전 요청(CORS preflight) 없이 Apps Script에 전달됩니다.
  return fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) })
    .then(function (r) { return r.json(); });
}

(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("apply-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, F = A.FACILITIES || [], esc = A.esc, phone = SITE.contact.phone;

    /* ---------- 선택지 ---------- */
    var OPT = {
      people: ["1명", "2명"],
      age: ["60대", "70대", "80대", "90대 이상"],
      plan: ["1년 이내 입주", "1년 후 입주"],
      dep: ["5억 이하", "5억~10억", "10억 이상", "상담 후 결정"],
      callTime: ["오전", "오후", "저녁", "언제나"]
    };
    var DEP_MAP = { d1: "5억 이하", d2: "5억 이하", d3: "5억 이하" };
    var TIMES = []; for (var h = 10; h <= 17; h++) { TIMES.push(h + ":00"); TIMES.push(h + ":30"); }

    /* ---------- 주소창 값으로 미리 선택 (상세·목록 페이지에서 넘어올 때) ---------- */
    var p = new URLSearchParams(location.search);
    var preIds = (p.get("id") || "").split(",").filter(A.getFacility);
    var preDep = (p.get("dep") || "").split(",").map(function (k) { return DEP_MAP[k]; }).filter(Boolean).slice(0, 1);
    var preFac = preIds.map(function (id) { return A.getFacility(id).name; }).join(", ");

    /* ---------- 작은 입력 부품 ---------- */
    function legend(text, req) { return text + (req ? '<span class="req">*</span><span class="sr-only">필수</span>' : '<span class="opt">(선택)</span>'); }
    function chips(name, opts, type, selected, label, req, hint) {
      return '<fieldset class="field" data-field="' + name + '"><legend>' + legend(label, req) + "</legend>" + (hint ? '<p class="hint">' + hint + "</p>" : "") + '<div class="chips">' +
        opts.map(function (o, i) {
          var id = name + "-" + i;
          return '<span><input class="chip-input" type="' + type + '" name="' + name + '" id="' + id + '" value="' + esc(o) + '"' + ((selected || []).indexOf(o) > -1 ? " checked" : "") + '><label class="chip" for="' + id + '">' + esc(o) + "</label></span>";
        }).join("") + '</div><p class="error-msg" id="err-' + name + '" role="alert"></p></fieldset>';
    }
    function input(name, label, type, req, attrs, hint) {
      return '<div class="field" data-field="' + name + '"><label for="in-' + name + '">' + legend(label, req) + "</label>" +
        (hint ? '<p class="hint" id="hint-' + name + '">' + hint + "</p>" : "") +
        (type === "textarea" ? '<textarea class="textarea" id="in-' + name + '" name="' + name + '"' + (attrs || "") + "></textarea>"
          : '<input class="input" type="' + type + '" id="in-' + name + '" name="' + name + '"' + (req ? " required" : "") + (attrs || "") + ">") +
        '<p class="error-msg" id="err-' + name + '" role="alert"></p></div>';
    }
    var tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
    var minDate = tmr.getFullYear() + "-" + ("0" + (tmr.getMonth() + 1)).slice(-2) + "-" + ("0" + tmr.getDate()).slice(-2);


    /* ---------- 화면 ---------- */
    root.innerHTML =
      '<style>' +
      '.ap-sec{margin:2rem 0 .75rem;padding-top:1.25rem;border-top:1px solid #e3e8e5;font-size:1.15rem}' +
      '.ap-sec:first-of-type{border-top:0;padding-top:0;margin-top:.5rem}' +
      '.ap-visit{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}' +
      '@media (max-width:560px){.ap-visit{grid-template-columns:1fr}}' +
      '</style>' +
      '<div class="page-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 상담 신청</nav><h1>실버타운 입주 상담 신청</h1>' +
      "<p>성함과 연락처를 남겨 주시면 확인 후 빠르게 연락드립니다.<br>더 정확한 상담을 위해 아래 항목을 자세히 적어 주세요.</p></div></div>" +
      '<div class="container section" style="padding-top:2rem"><div class="form-wrap">' +
      '<div class="form-call"><span>작성이 어려우시면 전화 주세요</span><a class="btn btn--call" href="' + A.telHref(phone) + '">📞 ' + esc(phone) + "</a></div>" +
      '<form id="lead-form" novalidate>' +

        '<h2 class="ap-sec">1. 연락처</h2>' +
        input("name", "상담자 성함", "text", true, ' autocomplete="name" maxlength="30"') +
        input("phone", "상담자 연락처", "tel", true, ' inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13"', "숫자만 누르시면 하이픈(-)이 자동으로 들어갑니다.") +

        '<h2 class="ap-sec">2. 관심 실버타운</h2>' +
        input("fac", "관심 있는 실버타운", "text", true, ' maxlength="100" placeholder="예) VL르웨스트, 더 클래식 500 / 아직 못 정했으면 \'미정\'"', "여러 곳이면 쉼표로 이어서 적어 주세요.") +

        '<h2 class="ap-sec">3. 입주 정보</h2>' +
        chips("people", OPT.people, "radio", [], "입주 인원", true) +
        chips("age", OPT.age, "radio", [], "입주 예정자 나이대", false) +
        input("home", "부모님(입주 예정자) 현재 거주지", "text", true, ' maxlength="60" placeholder="예) 서울 강서구, 경기 고양시"') +
        chips("plan", OPT.plan, "radio", [], "입주 계획", true) +

        '<h2 class="ap-sec">4. 예산</h2>' +
        chips("dep", OPT.dep, "radio", preDep, "보증금 예산", true) +

        '<h2 class="ap-sec">5. 방문 예약 · 연락 시간</h2>' +
        '<div class="field" data-field="visit"><p class="hint" style="margin-top:0">투어 상담 및 식사 체험 예약은 최소 1일 전에 부탁드립니다. 상담사가 전화로 확정해 드립니다.</p><div class="ap-visit">' +
          '<div><label for="in-vdate">방문 희망일<span class="opt">(선택)</span></label><input class="input" type="date" id="in-vdate" name="vdate" min="' + minDate + '"></div>' +
          '<div><label for="in-vtime">방문 희망시간<span class="opt">(선택)</span></label><select class="select input" id="in-vtime" name="vtime"><option value="">시간 선택</option>' +
            TIMES.map(function (t) { return '<option value="' + t + '">' + t + "</option>"; }).join("") + "</select></div>" +
        "</div></div>" +
        chips("callTime", OPT.callTime, "radio", [], "연락 희망 시간", false) +
        '<div class="hp" aria-hidden="true"><label>비워 두세요<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +

        '<h2 class="ap-sec">6. 개인정보 수집 및 이용 동의</h2>' +
        '<div class="consent"><label class="check"><input type="checkbox" name="c_required" id="c_required"><span><b>[필수]</b> 개인정보 수집·이용에 동의합니다</span></label>' +
          '<div class="table-wrap" style="margin-top:.5rem"><table class="table">' +
            '<tr><th scope="row">항목</th><td>이름, 연락처, 관심 실버타운, 입주 인원·나이대, 거주지, 입주 계획, 보증금 예산, 방문 희망 일정</td></tr>' +
            '<tr><th scope="row">목적</th><td>입주 상담을 위한 전화 안내, 방문 예약 확인, 상담 자료 전달</td></tr>' +
            '<tr><th scope="row">보유 기간</th><td>' + esc(SITE.privacyRetention || "상담 신청 후 1년") + "</td></tr></table></div>" +
          '<p class="hint">동의하지 않으실 수 있으나, 이 경우 신청을 받을 수 없습니다. 전화(' + esc(phone) + ")로도 상담하실 수 있습니다.</p>" +
          '<p class="error-msg" id="err-c_required" role="alert"></p></div>' +
        '<p class="error-msg" id="err-submit" role="alert"></p>' +
        '<div class="form-nav"><span></span><button type="submit" class="btn btn--fill btn--lg" id="submit">상담 신청하기</button></div>' +
      "</form>" +
      '<div id="done" hidden></div>' +
      "</div></div>";

    var form = root.querySelector("#lead-form");
    function vals(name) { return [].slice.call(form.querySelectorAll('[name="' + name + '"]:checked')).map(function (i) { return i.value; }); }
    function val(name) { var e = form.querySelector('[name="' + name + '"]'); return e ? e.value.trim() : ""; }

    form.addEventListener("change", function (e) { clearErr(e.target.name); });
    form.addEventListener("input", function (e) { clearErr(e.target.name); });

    // 휴대폰 자동 하이픈
    var ph = form.querySelector("#in-phone");
    ph.addEventListener("input", function () {
      var d = ph.value.replace(/\D/g, "").slice(0, 11);
      ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4);
    });

    function setErr(name, msg) {
      var e = root.querySelector("#err-" + name); if (e) e.textContent = msg;
      var inp = form.querySelector("#in-" + name); if (inp) { inp.setAttribute("aria-invalid", "true"); inp.setAttribute("aria-describedby", "err-" + name); }
    }
    function clearErr(name) {
      if (!name) return; var e = root.querySelector("#err-" + name); if (e) e.textContent = "";
      var inp = form.querySelector("#in-" + name); if (inp) inp.removeAttribute("aria-invalid");
    }
    function validate() {
      form.querySelectorAll(".error-msg").forEach(function (e) { e.textContent = ""; });
      var ok = true;
      function need(cond, name, msg) { if (!cond) { setErr(name, msg); ok = false; } }
      need(val("name").length >= 2, "name", "성함을 적어 주세요.");
      need(/^01[016789]-?\d{3,4}-?\d{4}$/.test(val("phone")) || /^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(val("phone")), "phone", "연락처를 확인해 주세요. 예) 010-1234-5678");
      need(val("fac").length >= 1, "fac", "관심 있는 실버타운을 적어 주세요. 아직 못 정하셨으면 '미정'이라고 적어 주세요.");
      need(vals("people").length, "people", "입주 인원을 골라 주세요.");
      need(val("home").length >= 2, "home", "현재 거주지를 적어 주세요. 예) 서울 강서구");
      need(vals("plan").length, "plan", "입주 계획을 골라 주세요.");
      need(vals("dep").length, "dep", "보증금 예산을 골라 주세요.");
      need(form.querySelector("#c_required").checked, "c_required", "개인정보 수집·이용에 동의해 주셔야 신청할 수 있습니다.");
      if (!ok) {
        var first = form.querySelector(".error-msg:not(:empty)");
        var fld = first && first.closest("[data-field], .consent");
        var focusEl = fld && fld.querySelector("input, textarea, select");
        if (fld) fld.scrollIntoView({ block: "center" });
        if (focusEl) focusEl.focus();
      }
      return ok;
    }

    var sending = false;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending || !validate()) return;
      if (val("website")) return; // 스팸 방지
      var payload = buildPayload();
      sending = true;
      var btn = root.querySelector("#submit"); btn.disabled = true; btn.textContent = "보내는 중…";
      sendLead(payload).then(function (res) {
        if (!res || !res.ok) throw new Error((res && res.error) || "fail");
        done(payload, res);
      }).catch(function () {
        root.querySelector("#err-submit").innerHTML = "신청을 보내지 못했습니다. 잠시 후 다시 눌러 주시거나 <a href=\"" + A.telHref(phone) + "\">" + esc(phone) + "</a>로 전화 주세요.";
      }).then(function () { sending = false; btn.disabled = false; btn.textContent = "상담 신청하기"; });
    });

    function buildPayload() {
      var utm = (A.getUtm && A.getUtm()) || {};
      return {
        website: val("website"),
        fields: {
          "이름": val("name"),
          "연락처": val("phone"),
          "관심 실버타운": val("fac"),
          "입주 인원": vals("people").join(""),
          "입주 예정자 나이대": vals("age").join(""),
          "현재 거주지": val("home"),
          "입주 계획": vals("plan").join(""),
          "보증금 예산": vals("dep").join(""),
          "방문 희망일": val("vdate"),
          "방문 희망시간": val("vtime"),
          "연락 희망시간": vals("callTime").join(""),
          "신청 페이지": location.href,
          "유입 경로": [utm.source, utm.medium, utm.campaign].filter(Boolean).join(" / ") || utm.referrer || document.referrer || "",
          "기기": /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "모바일" : "PC"
        }
      };
    }

    function done(pl, res) {
      form.hidden = true;
      var f = pl.fields, d = root.querySelector("#done"); d.hidden = false;
      d.innerHTML = '<div class="done box">' +
        '<p class="big" tabindex="-1" id="done-title">상담 신청이 접수되었습니다</p>' +
        "<p>" + esc(SITE.contact.replyPromise || "영업일 기준 1일") + " 안에 전화드리겠습니다.</p>" +
        (res.receiptNo ? '<p class="receipt">접수번호 ' + esc(res.receiptNo) + "</p>" : "") +
        '<dl class="dl-grid">' +
        "<dt>관심 실버타운</dt><dd>" + esc(f["관심 실버타운"]) + "</dd>" +
        (f["방문 희망일"] ? "<dt>방문 희망</dt><dd>" + esc(f["방문 희망일"] + " " + f["방문 희망시간"]) + "</dd>" : "") +
        "<dt>연락처</dt><dd>" + esc(f["이름"] + " · " + f["연락처"]) + "</dd></dl>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn--lg" href="list.html">다른 실버타운 더 보기</a><a class="btn btn--call btn--lg" href="' + A.telHref(phone) + '">📞 ' + esc(phone) + "</a></div></div>";
      d.scrollIntoView({ block: "start" });
      d.querySelector("#done-title").focus();
    }

    if (preFac) form.querySelector("#in-fac").value = preFac;
  });
})();
