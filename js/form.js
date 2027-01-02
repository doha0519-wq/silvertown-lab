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

    /* ---------- 작은 입력 부품 (VL르웨스트 예약 폼과 같은 모양) ---------- */
    var SV = {"name":"<circle cx=\"12\" cy=\"8\" r=\"3.6\"/><path d=\"M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6\"/>","phone":"<rect x=\"7\" y=\"2.8\" width=\"10\" height=\"18.4\" rx=\"2.2\"/><path d=\"M10.5 18h3\"/>","fac":"<path d=\"M4 21V8l8-5 8 5v13\"/><path d=\"M9 21v-6h6v6M8 10h2M14 10h2\"/>","people":"<circle cx=\"9\" cy=\"8.5\" r=\"3.2\"/><path d=\"M3 19.5c0-3.2 2.7-5.3 6-5.3s6 2.1 6 5.3\"/><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"/><path d=\"M16.5 14.4c2.6.1 4.5 1.8 4.5 4.4\"/>","home":"<path d=\"M3 11l9-8 9 8\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/>","plan":"<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M8 3v4M16 3v4\"/>","visit":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7v5l3.2 2\"/>","lock":"<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V8a4 4 0 0 1 8 0v2.5\"/>"};
    function gi(k) { return '<b class="ap-gi" aria-hidden="true"><svg viewBox="0 0 24 24">' + SV[k] + "</svg></b>"; }
    function req() { return ' <span class="ap-s">*</span><span class="sr-only">필수</span>'; }
    function input(name, icon, label, type, isReq, attrs, err) {
      return '<div class="ap-q" data-field="' + name + '"><label for="in-' + name + '">' + gi(icon) + label + (isReq ? req() : "") + "</label>" +
        '<input type="' + type + '" id="in-' + name + '" name="' + name + '"' + (isReq ? " required" : "") + (attrs || "") + ">" +
        '<p class="error-msg ap-e" id="err-' + name + '" role="alert"></p></div>';
    }
    function tiles(name, icon, label, opts) {
      return '<fieldset class="ap-q" data-field="' + name + '"><legend>' + gi(icon) + label + '</legend><div class="ap-tiles">' +
        opts.map(function (o) { return '<label class="ap-t"><input type="radio" name="' + name + '" value="' + esc(o[0]) + '"><span>' + esc(o[1]) + "</span></label>"; }).join("") +
        '</div><p class="error-msg ap-e" id="err-' + name + '" role="alert"></p></fieldset>';
    }
    var tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
    var minDate = tmr.getFullYear() + "-" + ("0" + (tmr.getMonth() + 1)).slice(-2) + "-" + ("0" + tmr.getDate()).slice(-2);

    /* ---------- 화면 ---------- */
    root.innerHTML =
      '<style>' +
      '#apply-page .form-wrap{max-width:640px;margin:0 auto}' +
      '#lead-form{display:grid;gap:14px}' +
      '.ap-q{position:relative;margin:0;min-width:0;background:#fff;border:1px solid #e6dcc8;border-radius:18px;padding:20px 18px 18px;box-shadow:0 3px 12px rgba(28,26,23,.05)}' +
      '.ap-q>label,.ap-q>legend{display:flex;align-items:center;gap:10px;float:none;width:100%;padding:0;margin:0 0 12px;font-size:20px;font-weight:800;line-height:1.4;color:#1c1a17}' +
      '.ap-gi{display:inline-grid;place-items:center;flex:0 0 auto;width:36px;height:36px;border:1.5px solid #7a5a22;border-radius:50%;color:#7a5a22}' +
      '.ap-gi svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
      '.ap-s{color:#c2412d}' +
      '.ap-q input[type=text],.ap-q input[type=tel],.ap-q input[type=date],.ap-q select{width:100%;box-sizing:border-box;min-height:58px;padding:14px 16px;font:inherit;font-size:18px;color:#1c1a17;background:#fff;border:1px solid #cfc4ae;border-radius:12px;color-scheme:light}' +
      '.ap-q input::placeholder{color:#9a9186}' +
      '.ap-q input:focus,.ap-q select:focus{outline:2px solid #7a5a22;outline-offset:1px;border-color:#7a5a22}' +
      '.ap-more{display:grid;gap:14px;margin-top:6px}' +
      '.ap-mh{font-size:15px;font-weight:800;color:#7a5a22;padding:4px 4px 0}' +
      '.ap-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '.ap-t{position:relative;display:flex;align-items:center;justify-content:center;min-height:58px;padding:10px 8px;border:2px solid #e2d8c4;border-radius:14px;background:#fcfaf5;cursor:pointer;text-align:center}' +
      '.ap-t input{position:absolute;opacity:0;width:1px;height:1px}' +
      '.ap-t span{font-size:19px;font-weight:800;color:#1c1a17}' +
      '.ap-t:has(input:checked){background:#1c1a17;border-color:#1c1a17}' +
      '.ap-t:has(input:checked) span{color:#fff}' +
      '.ap-t:has(input:checked)::after{content:"✓";position:absolute;top:6px;right:8px;width:20px;height:20px;border-radius:50%;background:#f0d9a4;color:#1c1a17;font-size:13px;font-weight:900;line-height:20px}' +
      '.ap-t:has(input:focus-visible){outline:3px solid #b08d57;outline-offset:2px}' +
      '.ap-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '.ap-2 span{display:block;font-size:15px;font-weight:700;color:#4a443b;margin-bottom:6px}' +
      '.ap-n{margin:10px 0 0;font-size:15px;color:#6a6258;line-height:1.55}' +
      '.ap-ag{padding:14px 16px}' +
      '.ap-agl{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:17.5px;font-weight:800;color:#1c1a17}' +
      '.ap-agl input{width:26px;height:26px;margin:0;accent-color:#7a5a22;flex:0 0 auto}' +
      '.ap-dt{margin-top:8px}.ap-dt summary{cursor:pointer;font-size:14.5px;font-weight:700;color:#7a5a22;list-style:none}' +
      '.ap-dt summary::-webkit-details-marker{display:none}.ap-dt summary::after{content:" ›"}' +
      '.ap-pv{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:8px 0 0;padding:14px 16px;background:#f3ede0;border-left:2px solid #7a5a22;font-size:14.5px;line-height:1.6}' +
      '.ap-pv dt{color:#7a5a22;font-weight:700;white-space:nowrap}.ap-pv dd{margin:0;color:#1c1a17}' +
      '.ap-e{margin:8px 0 0;font-size:15.5px;font-weight:700;color:#c2412d}.ap-e:empty{display:none}' +
      '.ap-q:has([aria-invalid=true]),.ap-q:has(.ap-e:not(:empty)){border-color:#e08b72;box-shadow:0 0 0 3px rgba(194,65,45,.12)}' +
      '.ap-go{display:block;width:100%;min-height:66px;margin-top:6px;border:0;border-radius:16px;background:#1c1a17;color:#fff;font:inherit;font-size:21px;font-weight:800;cursor:pointer;box-shadow:0 10px 26px rgba(28,26,23,.25)}' +
      '.ap-go:hover{background:#3a2c14}.ap-go:disabled{opacity:.6;cursor:wait}' +
      '.ap-tel{margin:4px 0 0;text-align:center;font-size:16px;color:#4a443b}.ap-tel a{color:#7a5a22;font-weight:800;text-decoration:none;border-bottom:1px solid}' +
      '@media (max-width:560px){.ap-2{grid-template-columns:1fr}.ap-q>label,.ap-q>legend{font-size:18.5px}.ap-q{padding:18px 15px 16px}}' +
      '</style>' +
      '<div class="page-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 상담 신청</nav><h1>실버타운 입주 상담 신청</h1>' +
      "<p>성함과 연락처만 적으시면 됩니다. 확인 후 빠르게 연락드립니다.</p></div></div>" +
      '<div class="container section" style="padding-top:1.5rem"><div class="form-wrap">' +
      '<form id="lead-form" novalidate>' +
        input("name", "name", "성함", "text", true, ' autocomplete="name" maxlength="30" placeholder="예) 홍길동"') +
        input("phone", "phone", "연락처", "tel", true, ' inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13"') +
        '<div class="ap-more" role="group" aria-labelledby="apMoreT"><div class="ap-mh" id="apMoreT">선택 사항 · 아시는 만큼만</div>' +
          input("fac", "fac", "관심 실버타운", "text", false, ' maxlength="100" placeholder="예) 더 클래식 500 / 미정"') +
          tiles("people", "people", "입주 인원", [["1명", "1인"], ["2명", "2인"]]) +
          input("home", "home", "지금 사시는 곳", "text", false, ' maxlength="60" placeholder="예) 서울 강서구"') +
          tiles("plan", "plan", "입주 시기", [["1년 이내 입주", "1년 이내"], ["1년 후 입주", "1년 후"]]) +
          '<fieldset class="ap-q" data-field="visit"><legend>' + gi("visit") + "방문 희망일</legend>" +
            '<div class="ap-2"><label><span>날짜</span><input type="date" id="in-vdate" name="vdate" min="' + minDate + '"></label>' +
            '<label><span>시간</span><select id="in-vtime" name="vtime"><option value="">시간 선택</option>' +
              TIMES.map(function (t) { return '<option value="' + t + '">' + t + "</option>"; }).join("") + "</select></label></div>" +
            '<p class="ap-n">견학은 하루 전까지 남겨 주세요. 전화로 확정해 드립니다.</p></fieldset>' +
        "</div>" +
        '<div class="hp" aria-hidden="true"><label>비워 두세요<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
        '<fieldset class="ap-q ap-ag consent" data-field="c_required"><legend class="sr-only">개인정보 수집 및 이용 동의</legend>' +
          '<label class="ap-agl"><input type="checkbox" name="c_required" id="c_required">' + gi("lock") + '<span>개인정보 수집·이용 동의' + req() + "</span></label>" +
          '<details class="ap-dt"><summary>자세히 보기</summary><dl class="ap-pv">' +
            "<dt>수집 항목</dt><dd>이름, 연락처 (선택: 관심 실버타운, 입주 인원, 거주지, 입주 시기, 방문 희망 일정)</dd>" +
            "<dt>목적</dt><dd>입주 상담을 위한 전화 안내, 방문 예약 확인, 상담 자료 전달</dd>" +
            "<dt>보유 기간</dt><dd>" + esc(SITE.privacyRetention || "상담 신청 후 1년") + "</dd></dl>" +
            '<p class="ap-n">동의하지 않으실 수 있으나, 이 경우 신청을 받을 수 없습니다.</p></details>' +
          '<p class="error-msg ap-e" id="err-c_required" role="alert"></p></fieldset>' +
        '<p class="error-msg ap-e" id="err-submit" role="alert"></p>' +
        '<button type="submit" class="ap-go" id="submit">상담 신청하기</button>' +
        '<p class="ap-tel">작성이 어려우시면 <a href="' + A.telHref(phone) + '">' + esc(phone) + "</a> 으로 전화 주세요</p>" +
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
          "입주 예정자 나이대": "",
          "현재 거주지": val("home"),
          "입주 계획": vals("plan").join(""),
          "보증금 예산": preDep.join(""),
          "방문 희망일": val("vdate"),
          "방문 희망시간": val("vtime"),
          "연락 희망시간": "",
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
        (f["관심 실버타운"] ? "<dt>관심 실버타운</dt><dd>" + esc(f["관심 실버타운"]) + "</dd>" : "") +
        (f["방문 희망일"] ? "<dt>방문 희망</dt><dd>" + esc(f["방문 희망일"] + " " + f["방문 희망시간"]) + "</dd>" : "") +
        "<dt>연락처</dt><dd>" + esc(f["이름"] + " · " + f["연락처"]) + "</dd></dl>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn--lg" href="list.html">다른 실버타운 더 보기</a><a class="btn btn--call btn--lg" href="' + A.telHref(phone) + '">' + window.STICO("📞") + ' ' + esc(phone) + "</a></div></div>";
      d.scrollIntoView({ block: "start" });
      d.querySelector("#done-title").focus();
    }

    if (preFac) form.querySelector("#in-fac").value = preFac;
  });
})();
