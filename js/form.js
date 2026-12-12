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
    var UNDECIDED = "아직 못 정했어요 (추천 받고 싶어요)";
    var OPT = {
      people: ["1인", "2인 (부부)", "2인 (부모님·형제 등)", "아직 모름"],
      age: ["60대", "70대", "80대", "90대 이상"],
      plan: ["입주 의사만 있다면 계약 후 6개월 이내 가능", "집을 정리해야 해서 1년 이내 가능", "1년 이후 · 천천히 알아보는 중"],
      dep: ["1억 이하", "1억~3억", "3억~5억", "5억~8억", "8억~12억", "12억 이상", "상담 후 결정"],
      mon: (SITE.monthlyBands || []).map(function (b) { return b.label; }).concat(["상담 후 결정"]),
      house: [
        "집을 팔아 보증금 마련 (매도 예정)",
        "집을 전세·월세 놓고 그 보증금으로 마련",
        "지금 전·월세로 살고 있어 보증금을 돌려받아 마련",
        "이미 처분했거나 자금이 준비돼 있음",
        "집은 그대로 두고 다른 자금으로 마련",
        "아직 고민 중 (처분 방법도 상담 원함)"
      ],
      callTime: ["오전", "오후", "저녁", "언제나"]
    };
    var DEP_MAP = { d1: "1억 이하", d2: "1억~3억", d3: "3억~5억" };
    var TIMES = []; for (var h = 10; h <= 17; h++) { TIMES.push(h + ":00"); TIMES.push(h + ":30"); }

    /* ---------- 주소창 값으로 미리 선택 (상세·목록 페이지에서 넘어올 때) ---------- */
    var p = new URLSearchParams(location.search);
    var preIds = (p.get("id") || "").split(",").filter(A.getFacility);
    var preDep = (p.get("dep") || "").split(",").map(function (k) { return DEP_MAP[k]; }).filter(Boolean).slice(0, 1);
    var preMon = (p.get("mon") || "").split(",").map(function (k) { var b = A.bandOf(SITE.monthlyBands, k); return b ? b.label : ""; }).filter(Boolean).slice(0, 1);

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

    /* 실버타운 목록: 지역별로 묶기 */
    var ORDER = ["서울", "경기", "인천", "부산"];
    var groups = {};
    F.forEach(function (f) { (groups[f.region] = groups[f.region] || []).push(f); });
    var regionKeys = Object.keys(groups).sort(function (a, b) {
      var ia = ORDER.indexOf(a), ib = ORDER.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    var facHtml = regionKeys.map(function (r) {
      return '<p class="ap-group">' + esc(r) + "</p>" + groups[r].map(function (f) {
        return '<label class="fac-opt"><input type="checkbox" name="facilities" value="' + esc(f.id) + '"' + (preIds.indexOf(f.id) > -1 ? " checked" : "") + "><span><b>" + esc(f.name) + "</b><small>" + esc(f.region + " " + (f.district || "") + " · " + f.type + (f.locationType ? " · " + f.locationType : "")) + "</small></span></label>";
      }).join("");
    }).join("") +
      '<p class="ap-group">기타</p><label class="fac-opt"><input type="checkbox" name="facilities" value="undecided"><span><b>' + esc(UNDECIDED) + "</b><small>예산과 조건에 맞는 곳을 골라 드립니다</small></span></label>";

    /* ---------- 화면 ---------- */
    root.innerHTML =
      '<style>' +
      '.ap-group{margin:.9rem 0 .35rem;font-weight:800;color:var(--c-primary,#1d5c4a)}' +
      '.ap-group:first-child{margin-top:0}' +
      '.ap-sec{margin:2rem 0 .75rem;padding-top:1.25rem;border-top:1px solid #e3e8e5;font-size:1.15rem}' +
      '.ap-sec:first-of-type{border-top:0;padding-top:0;margin-top:.5rem}' +
      '.ap-fac-scroll{max-height:360px;overflow:auto;padding:.5rem .75rem;border:1px solid #dfe6e2;border-radius:12px}' +
      '.ap-types .chips{flex-direction:column;align-items:stretch}' +
      '.ap-types .chip{display:block;text-align:left}' +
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
        '<fieldset class="field" data-field="facilities"><legend>' + legend("관심 있는 실버타운 (여러 곳 선택 가능)", true) + '</legend>' +
          '<div class="ap-fac-scroll fac-list">' + facHtml + '</div><p class="error-msg" id="err-facilities" role="alert"></p></fieldset>' +
        '<div class="ap-types" id="type-box"></div>' +

        '<h2 class="ap-sec">3. 입주 정보</h2>' +
        chips("people", OPT.people, "radio", [], "입주 인원", true) +
        chips("age", OPT.age, "radio", [], "입주 예정자 나이대", false) +
        input("home", "부모님(입주 예정자) 현재 거주지", "text", true, ' maxlength="60" placeholder="예) 서울 강서구, 경기 고양시"') +
        chips("plan", OPT.plan, "radio", [], "입주 계획", true) +

        '<h2 class="ap-sec">4. 예산과 자금 계획</h2>' +
        chips("dep", OPT.dep, "radio", preDep, "보증금 예산", true) +
        chips("mon", OPT.mon, "radio", preMon, "월 생활비 예산", false) +
        chips("house", OPT.house, "radio", [], "현재 집 처분 계획", true, "보증금 마련 방법에 따라 입주 시기와 추천 실버타운이 달라집니다.") +

        '<h2 class="ap-sec">5. 방문 예약 · 문의</h2>' +
        '<div class="field" data-field="visit"><p class="hint" style="margin-top:0">투어 상담 및 식사 체험 예약은 최소 1일 전에 부탁드립니다. 상담사가 전화로 확정해 드립니다.</p><div class="ap-visit">' +
          '<div><label for="in-vdate">방문 희망일<span class="opt">(선택)</span></label><input class="input" type="date" id="in-vdate" name="vdate" min="' + minDate + '"></div>' +
          '<div><label for="in-vtime">방문 희망시간<span class="opt">(선택)</span></label><select class="select input" id="in-vtime" name="vtime"><option value="">시간 선택</option>' +
            TIMES.map(function (t) { return '<option value="' + t + '">' + t + "</option>"; }).join("") + "</select></div>" +
        "</div></div>" +
        chips("callTime", OPT.callTime, "radio", [], "연락 희망 시간", false) +
        input("memo", "문의 내용", "textarea", false, ' rows="4" placeholder="궁금한 점이나 원하시는 조건을 자유롭게 적어 주세요"') +
        '<div class="hp" aria-hidden="true"><label>비워 두세요<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +

        '<h2 class="ap-sec">6. 개인정보 수집 및 이용 동의</h2>' +
        '<div class="consent"><label class="check"><input type="checkbox" name="c_required" id="c_required"><span><b>[필수]</b> 개인정보 수집·이용에 동의합니다</span></label>' +
          '<div class="table-wrap" style="margin-top:.5rem"><table class="table">' +
            '<tr><th scope="row">항목</th><td>이름, 연락처, 입주 인원·나이대, 거주지, 입주 계획, 예산·자금 계획, 방문 희망 일정, 문의 내용</td></tr>' +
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
    function facs() { return vals("facilities").map(A.getFacility).filter(Boolean); }

    /* 고른 실버타운의 평형·타입 보여 주기 */
    function shortArea(a) { return String(a || "").split(" · ")[0]; }
    function refreshTypes() {
      var box = root.querySelector("#type-box"), prev = vals("ftype"), opts = [];
      facs().forEach(function (f) {
        (f.prices || []).forEach(function (pr) {
          if (!pr || !pr.area) return;
          opts.push(f.name + " " + shortArea(pr.area) + (pr.deposit ? " (보증금 " + A.money(pr.deposit) + "~)" : ""));
        });
      });
      box.innerHTML = opts.length ? chips("ftype", opts, "checkbox", prev, "희망 평형·타입 (여러 개 선택 가능)", false, "정하지 않으셨으면 비워 두셔도 됩니다.") : "";
    }

    form.addEventListener("change", function (e) {
      if (e.target.name === "facilities") {
        if (e.target.value === "undecided" && e.target.checked) form.querySelectorAll('[name="facilities"]').forEach(function (c) { if (c.value !== "undecided") c.checked = false; });
        else if (e.target.checked) { var u = form.querySelector('[name="facilities"][value="undecided"]'); if (u) u.checked = false; }
        refreshTypes();
      }
      clearErr(e.target.name);
    });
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
      need(vals("facilities").length, "facilities", "관심 있는 실버타운을 골라 주세요. 아직 못 정하셨으면 '" + UNDECIDED + "'를 골라 주세요.");
      need(vals("people").length, "people", "입주 인원을 골라 주세요.");
      need(val("home").length >= 2, "home", "현재 거주지를 적어 주세요. 예) 서울 강서구");
      need(vals("plan").length, "plan", "입주 계획을 골라 주세요.");
      need(vals("dep").length, "dep", "보증금 예산을 골라 주세요.");
      need(vals("house").length, "house", "현재 집 처분 계획을 골라 주세요.");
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
      var fl = facs(), utm = (A.getUtm && A.getUtm()) || {};
      var names = fl.map(function (f) { return f.name; });
      if (vals("facilities").indexOf("undecided") > -1) names.push("미정(추천 희망)");
      return {
        website: val("website"),
        fields: {
          "이름": val("name"),
          "연락처": val("phone"),
          "관심 실버타운": names.join(", "),
          "입주 인원": vals("people").join(""),
          "입주 예정자 나이대": vals("age").join(""),
          "현재 거주지": val("home"),
          "입주 계획": vals("plan").join(""),
          "희망 평형·타입": vals("ftype").join(", "),
          "보증금 예산": vals("dep").join(""),
          "월 생활비 예산": vals("mon").join(""),
          "현재 집 처분 계획": vals("house").join(""),
          "방문 희망일": val("vdate"),
          "방문 희망시간": val("vtime"),
          "연락 희망시간": vals("callTime").join(""),
          "문의 내용": val("memo"),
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

    refreshTypes();
  });
})();
