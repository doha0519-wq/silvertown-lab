/* =========================================================================
   신청 폼 (apply.html?type=신청유형&id=시설ID) — 검증·전송
   ▶ 신청 데이터는 아래 ENDPOINT 한 곳으로 보냅니다.
     - 초기: Google Apps Script 웹앱 주소 (apps-script/Code.gs 참고) → 구글 시트에 저장
     - 비워 두면 "연습 모드": 실제로 저장되지 않고 화면만 진행됩니다.
     - 나중에 Supabase 등으로 바꿀 때는 ENDPOINT와 sendLead() 함수만 바꾸면 됩니다.
   ========================================================================= */
var ENDPOINT = ""; // 예: "https://script.google.com/macros/s/XXXXXXXX/exec"

/** 전송 함수 — 저장소를 바꾸면 이 함수만 수정 */
function sendLead(payload) {
  if (!ENDPOINT) {
    // 연습 모드: 접수번호만 만들어 돌려줌
    var d = new Date(), pad = function (n) { return ("0" + n).slice(-2); };
    return Promise.resolve({ ok: true, demo: true, receiptNo: "ST-" + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + String(Math.floor(Math.random() * 9000) + 1000) });
  }
  // text/plain 으로 보내면 브라우저 사전 요청(CORS preflight) 없이 Apps Script에 전달됩니다.
  return fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) })
    .then(function (r) { return r.json(); });
}

(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var root = document.getElementById("apply-page"); if (!root) return;
    var A = window.App, SITE = A.SITE, F = A.FACILITIES, esc = A.esc, phone = SITE.contact.phone;

    var TYPES = [
      { v: "consult", label: "일반 상담", desc: "어디가 맞을지 상담받고 싶어요" },
      { v: "visit",   label: "방문(견학) 신청", desc: "직접 가서 둘러보고 싶어요" },
      { v: "trial",   label: "체험 입주 신청", desc: "며칠 살아 보고 싶어요" },
      { v: "meal",    label: "식사 체험 신청", desc: "점심·저녁을 먼저 먹어 보고 싶어요" },
      { v: "deposit", label: "보증금 안전 상담", desc: "계약 전 보증금이 걱정돼요" },
      { v: "service", label: "부가 서비스 문의", desc: "이사·상속증여·일일 기사·차량 대여" }
    ];
    var NEED_FAC = ["visit", "trial", "meal", "deposit"];
    var SERVICE_MAP = { move: "이사", legal: "상속·증여 상담 연계", life: "생활 지원 서비스(일일 기사·차량 대여)" };

    // 주소창 값으로 미리 선택
    var p = new URLSearchParams(location.search);
    var pre = {
      types: (p.get("type") || "").split(",").filter(function (t) { return TYPES.some(function (x) { return x.v === t; }); }),
      ids: (p.get("id") || "").split(",").filter(A.getFacility),
      region: (p.get("region") || "").split(",").filter(Boolean),
      dep: (p.get("dep") || "").split(",").filter(Boolean),
      mon: (p.get("mon") || "").split(",").filter(Boolean),
      service: SERVICE_MAP[p.get("service")] ? [SERVICE_MAP[p.get("service")]] : []
    };
    if (pre.region.length || pre.dep.length || pre.mon.length) if (pre.types.indexOf("consult") < 0) pre.types.push("consult");
    if (pre.service.length && pre.types.indexOf("service") < 0) pre.types.push("service");
    if (!pre.types.length) pre.types = ["consult"];

    /* ---------- 작은 입력 부품 ---------- */
    function chips(name, opts, type, selected, legend, req) {
      return '<fieldset class="field" data-field="' + name + '"><legend>' + legend + (req ? '<span class="req">*</span><span class="sr-only">필수</span>' : '<span class="opt">(선택)</span>') + '</legend><div class="chips">' +
        opts.map(function (o, i) {
          var v = typeof o === "string" ? o : o.v, l = typeof o === "string" ? o : o.label;
          var id = name + "-" + i;
          return '<span><input class="chip-input" type="' + type + '" name="' + name + '" id="' + id + '" value="' + esc(v) + '"' + ((selected || []).indexOf(v) > -1 ? " checked" : "") + '><label class="chip" for="' + id + '">' + esc(l) + "</label></span>";
        }).join("") + '</div><p class="error-msg" id="err-' + name + '" role="alert"></p></fieldset>';
    }
    function input(name, label, type, req, attrs, hint) {
      return '<div class="field" data-field="' + name + '"><label for="in-' + name + '">' + label + (req ? '<span class="req">*</span>' : '<span class="opt">(선택)</span>') + "</label>" +
        (hint ? '<p class="hint" id="hint-' + name + '">' + hint + "</p>" : "") +
        (type === "textarea" ? '<textarea class="textarea" id="in-' + name + '" name="' + name + '"' + (attrs || "") + "></textarea>"
          : '<input class="input" type="' + type + '" id="in-' + name + '" name="' + name + '"' + (req ? " required" : "") + (attrs || "") + ">") +
        '<p class="error-msg" id="err-' + name + '" role="alert"></p></div>';
    }
    var today = new Date(); today.setDate(today.getDate() + 1);
    var minDate = today.toISOString().slice(0, 10);

    /* ---------- 화면 ---------- */
    root.innerHTML =
      '<div class="page-head"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="index.html">처음</a> › 상담 신청</nav><h1>상담·방문·체험 신청</h1>' +
      "<p>3분이면 끝납니다. 신청하시면 상담사가 전화로 일정을 확인해 드립니다.</p></div></div>" +
      '<div class="container section" style="padding-top:2rem"><div class="form-wrap">' +
      '<div class="form-call"><span>작성이 어려우시면 전화 주세요</span><a class="btn btn--call" href="' + A.telHref(phone) + '">📞 ' + esc(phone) + "</a></div>" +
      '<form id="lead-form" novalidate>' +
        '<div class="steps" aria-hidden="true"><span class="steps-text" id="step-text">1 / 4</span><span class="steps-bar"><i id="step-bar" style="width:25%"></i></span></div>' +
        '<p class="sr-only" id="step-live" aria-live="polite"></p>' +

        // 1단계: 신청 유형 + 시설
        '<section class="step" data-step="1" aria-labelledby="s1"><h2 id="s1" tabindex="-1">1. 무엇을 신청하시나요?</h2>' +
          chips("types", TYPES.map(function (t) { return { v: t.v, label: t.label }; }), "checkbox", pre.types, "신청 유형 (여러 개 고를 수 있어요)", true) +
          '<fieldset class="field" data-field="facilities"><legend>희망 실버타운 <span id="fac-req"></span></legend><p class="hint">방문·체험·식사·보증금 상담은 실버타운을 골라 주세요.</p>' +
          '<div class="fac-list">' + F.map(function (f) {
            var badges = [f.trial && f.trial.available ? "체험 입주 가능" : "", f.mealTrial && f.mealTrial.available ? "식사 체험 가능" : ""].filter(Boolean).join(" · ");
            return '<label class="fac-opt"><input type="checkbox" name="facilities" value="' + esc(f.id) + '"' + (pre.ids.indexOf(f.id) > -1 ? " checked" : "") + "><span><b>" + esc(f.name) + "</b><small>" + esc(f.region + " " + (f.district || "") + " · " + f.type + (f.locationType ? " · " + f.locationType : "") + (badges ? " · " + badges : "")) + "</small></span></label>";
          }).join("") + '</div><p class="error-msg" id="err-facilities" role="alert"></p></fieldset>' +
        "</section>" +

        // 2단계: 유형별 세부
        '<section class="step" data-step="2" hidden aria-labelledby="s2"><h2 id="s2" tabindex="-1">2. 희망 일정과 조건을 알려 주세요</h2>' +
          '<div class="type-block" data-for="consult"><h3>일반 상담</h3>' +
            chips("c_region", (SITE.regions || []).map(function (r) { return r.key; }), "checkbox", pre.region, "희망 지역") +
            chips("c_dep", (SITE.depositBands || []).map(function (b) { return { v: b.label, label: b.label }; }), "radio", pre.dep.map(function (k) { var b = A.bandOf(SITE.depositBands, k); return b ? b.label : k; }), "보증금 예산") +
            chips("c_mon", (SITE.monthlyBands || []).map(function (b) { return { v: b.label, label: b.label }; }), "radio", pre.mon.map(function (k) { var b = A.bandOf(SITE.monthlyBands, k); return b ? b.label : k; }), "월 생활비 예산") +
            chips("c_when", ["1개월 안", "3개월 안", "6개월 안", "1년 안", "아직 모름"], "radio", [], "희망 입주 시기") +
          "</div>" +
          '<div class="type-block" data-for="visit"><h3>방문(견학)</h3>' +
            input("v_date1", "희망 날짜 1순위", "date", true, ' min="' + minDate + '"') +
            input("v_date2", "희망 날짜 2순위", "date", false, ' min="' + minDate + '"') +
            chips("v_time", ["오전", "오후"], "radio", [], "희망 시간대", true) +
            chips("v_people", ["1명", "2명", "3명", "4명 이상"], "radio", [], "방문 인원") +
          "</div>" +
          '<div class="type-block" data-for="trial"><h3>체험 입주</h3>' +
            input("t_date", "희망 시작일", "date", true, ' min="' + minDate + '"') +
            '<div id="trial-options"></div>' +
            chips("t_people", ["1인", "부부"], "radio", [], "체험 인원") +
          "</div>" +
          '<div class="type-block" data-for="meal"><h3>식사 체험</h3>' +
            input("m_date", "희망 날짜", "date", true, ' min="' + minDate + '"') +
            chips("m_when", ["점심", "저녁"], "radio", [], "점심 / 저녁", true) +
            chips("m_people", ["1명", "2명", "3명", "4명 이상"], "radio", [], "인원") +
            input("m_req", "식사 관련 요청 사항", "textarea", false, ' rows="3" placeholder="예: 저염식, 틀니 사용"') +
          "</div>" +
          '<div class="type-block" data-for="deposit"><h3>보증금 안전 상담</h3>' +
            input("d_q", "궁금한 점", "textarea", false, ' rows="4" placeholder="예: 보증보험 가입 여부, 반환 조건이 궁금해요"') +
          "</div>" +
          '<div class="type-block" data-for="service"><h3>부가 서비스</h3>' +
            chips("s_kind", ["이사", "상속·증여 상담 연계", "생활 지원 서비스(일일 기사·차량 대여)"], "checkbox", pre.service, "필요한 서비스", true) +
            input("s_body", "내용", "textarea", false, ' rows="4"') +
          "</div>" +
        "</section>" +

        // 3단계: 신청자 정보
        '<section class="step" data-step="3" hidden aria-labelledby="s3"><h2 id="s3" tabindex="-1">3. 연락받으실 분을 알려 주세요</h2>' +
          chips("who", ["본인", "자녀·가족", "기타"], "radio", [], "신청하시는 분", true) +
          input("name", "이름", "text", true, ' autocomplete="name" maxlength="30"') +
          input("phone", "휴대폰 번호", "tel", true, ' inputmode="numeric" autocomplete="tel" placeholder="010-0000-0000" maxlength="13" aria-describedby="hint-phone"', "숫자만 누르시면 하이픈(-)이 자동으로 들어갑니다.") +
          chips("age", ["60대", "70대", "80대", "90대"], "radio", [], "입주 예정자 나이대", true) +
          chips("household", ["1인", "부부"], "radio", [], "입주 형태") +
          chips("callTime", ["오전", "오후", "저녁", "언제나"], "radio", [], "연락 희망 시간") +
          input("memo", "문의 내용", "textarea", false, ' rows="4"') +
          '<p class="hint">※ 건강 상태는 여기서 받지 않습니다. 필요하면 상담 통화 때 여쭤봅니다.</p>' +
          '<div class="hp" aria-hidden="true"><label>비워 두세요<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
        "</section>" +

        // 4단계: 동의
        '<section class="step" data-step="4" hidden aria-labelledby="s4"><h2 id="s4" tabindex="-1">4. 동의하시면 신청이 끝납니다</h2>' +
          '<div class="consent consent-all"><label class="check"><input type="checkbox" id="agree-all"><b>아래 내용에 모두 동의합니다</b></label></div>' +
          '<div class="consent"><label class="check"><input type="checkbox" name="c_required" id="c_required"><span><b>[필수]</b> 개인정보 수집·이용 동의</span></label>' +
            "<details><summary>자세히 보기</summary>" + table([["목적", "상담·방문·체험·식사 예약 안내"], ["항목", "이름, 휴대폰 번호, 신청자 구분, 입주 예정자 나이대, 입주 형태, 연락 희망 시간, 신청 내용"], ["보유 기간", SITE.privacyRetention]]) +
            '<p class="hint">동의하지 않으실 수 있으나, 이 경우 신청을 받을 수 없습니다. 전화(' + esc(phone) + ")로도 상담하실 수 있습니다.</p></details>" +
            '<p class="error-msg" id="err-c_required" role="alert"></p></div>' +
          '<div class="consent"><label class="check"><input type="checkbox" name="c_facility" id="c_facility"><span><b>[선택]</b> 개인정보 제3자 제공 동의 (신청한 실버타운)</span></label>' +
            '<details><summary>자세히 보기</summary><div id="fac-consent"></div></details>' +
            '<p class="hint" id="fac-consent-note" hidden>동의하지 않으셔도 신청됩니다. 시설 예약은 상담사가 전화로 확인한 뒤 진행합니다.</p></div>' +
          '<div class="consent"><label class="check"><input type="checkbox" name="c_partner" id="c_partner"><span><b>[선택]</b> 부가 서비스 안내를 위한 제3자 제공 동의 (제휴사)</span></label>' +
            "<details><summary>자세히 보기</summary>" + table([["제공받는 자", "목적", "항목", "보유 기간"]].concat((SITE.partners || []).map(function (x) { return [(x.name.indexOf("{{") < 0 ? x.name : x.service + " 제휴사 (확정 후 안내)") + (x.name.indexOf("{{") < 0 ? " (" + x.service + ")" : ""), x.purpose, x.items, x.retention]; })), true) + "</details></div>" +
          '<div class="consent"><span class="check" style="cursor:default"><span><b>[선택]</b> 마케팅 정보 수신 동의 — 새 실버타운·설명회 소식</span></span>' +
            '<label class="check"><input type="checkbox" name="c_sms" id="c_sms">문자로 받기</label><label class="check"><input type="checkbox" name="c_call" id="c_call">전화로 받기</label></div>' +
          '<p class="hint" style="margin-top:1rem">선택 항목은 동의하지 않아도 신청할 수 있습니다. (동의 문구 버전 ' + esc(SITE.consentVersion) + ")</p>" +
          '<p class="error-msg" id="err-submit" role="alert"></p>' +
        "</section>" +

        '<div class="form-nav"><button type="button" class="btn btn--lg" id="prev" hidden>← 이전</button><span></span>' +
        '<button type="button" class="btn btn--fill btn--lg" id="next">다음 →</button>' +
        '<button type="submit" class="btn btn--fill btn--lg" id="submit" hidden>신청하기</button></div>' +
      "</form>" +
      '<div id="done" hidden></div>' +
      "</div></div>";

    function table(rows, head) {
      return '<div class="table-wrap" style="margin-top:.5rem"><table class="table">' + rows.map(function (r, i) {
        var tag = head && i === 0 ? "th" : "td";
        return "<tr>" + (head ? r.map(function (c) { return "<" + tag + (tag === "th" ? ' scope="col"' : "") + ">" + esc(c) + "</" + tag + ">"; }).join("")
          : '<th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td>") + "</tr>";
      }).join("") + "</table></div>";
    }

    var form = root.querySelector("#lead-form"), step = 1, MAX = 4;
    function vals(name) { return [].slice.call(form.querySelectorAll('[name="' + name + '"]:checked')).map(function (i) { return i.value; }); }
    function val(name) { var e = form.querySelector('[name="' + name + '"]'); return e ? e.value.trim() : ""; }
    function types() { return vals("types"); }
    function facs() { return vals("facilities").map(A.getFacility).filter(Boolean); }

    // 유형에 따라 2단계 블록 보이기, 시설 필수 표시, 체험 기간 옵션, 시설 제공 동의 표
    function refresh() {
      var t = types();
      form.querySelectorAll(".type-block").forEach(function (b) { b.hidden = t.indexOf(b.dataset.for) < 0; });
      var need = t.some(function (x) { return NEED_FAC.indexOf(x) > -1; });
      root.querySelector("#fac-req").innerHTML = need ? '<span class="req">*</span><span class="sr-only">필수</span>' : '<span class="opt">(선택)</span>';
      var opts = [];
      facs().forEach(function (f) { ((f.trial || {}).options || []).forEach(function (o) { if (opts.indexOf(o) < 0) opts.push(o); }); });
      var to = root.querySelector("#trial-options"), prevSel = vals("t_len");
      to.innerHTML = chips("t_len", opts.length ? opts : ["1박", "3박", "1주"], "radio", prevSel, "체험 기간", true);
      var fl = facs();
      root.querySelector("#fac-consent").innerHTML = fl.length ?
        table([["제공받는 자", "목적", "항목", "보유 기간"]].concat(fl.map(function (f) { return [f.name, "상담·방문·체험·식사 예약 진행", "이름, 휴대폰 번호, 신청 유형, 희망 일정, 인원", "예약 완료 후 1년"]; })), true)
        : '<p class="hint">선택하신 실버타운이 없으면 제공하지 않습니다.</p>';
    }
    form.addEventListener("change", function (e) {
      if (e.target.name === "types" || e.target.name === "facilities") refresh();
      if (e.target.id === "c_facility") root.querySelector("#fac-consent-note").hidden = e.target.checked;
      if (e.target.id === "agree-all") ["c_required", "c_facility", "c_partner", "c_sms", "c_call"].forEach(function (id) { form.querySelector("#" + id).checked = e.target.checked; root.querySelector("#fac-consent-note").hidden = true; });
      clearErr(e.target.name);
    });
    // 휴대폰 자동 하이픈
    var ph = form.querySelector("#in-phone");
    ph.addEventListener("input", function () {
      var d = ph.value.replace(/\D/g, "").slice(0, 11);
      ph.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4);
    });

    function setErr(name, msg) {
      var e = root.querySelector("#err-" + name); if (e) e.textContent = msg;
      var inp = form.querySelector("#in-" + name); if (inp) { inp.setAttribute("aria-invalid", "true"); inp.setAttribute("aria-describedby", "err-" + name); }
      return false;
    }
    function clearErr(name) {
      if (!name) return; var e = root.querySelector("#err-" + name); if (e) e.textContent = "";
      var inp = form.querySelector("#in-" + name); if (inp) inp.removeAttribute("aria-invalid");
    }
    function validate(n) {
      form.querySelectorAll('.step[data-step="' + n + '"] .error-msg').forEach(function (e) { e.textContent = ""; });
      var ok = true, t = types();
      function need(cond, name, msg) { if (!cond) { setErr(name, msg); ok = false; } }
      if (n === 1) {
        need(t.length, "types", "신청 유형을 하나 이상 골라 주세요.");
        var fl = facs();
        if (t.some(function (x) { return NEED_FAC.indexOf(x) > -1; })) need(fl.length, "facilities", "희망 실버타운을 하나 이상 골라 주세요.");
        if (ok && t.indexOf("trial") > -1) need(fl.some(function (f) { return !(f.trial && f.trial.available === false); }), "facilities", "고르신 곳 중 체험 입주를 운영하는 곳이 없습니다. 다른 곳을 고르시거나 '일반 상담'으로 신청해 주세요.");
        if (ok && t.indexOf("meal") > -1) need(fl.some(function (f) { return !(f.mealTrial && f.mealTrial.available === false); }), "facilities", "고르신 곳 중 식사 체험을 운영하는 곳이 없습니다. 다른 곳을 고르시거나 '일반 상담'으로 신청해 주세요.");
      }
      if (n === 2) {
        if (t.indexOf("visit") > -1) { need(val("v_date1"), "v_date1", "희망 날짜를 골라 주세요."); need(vals("v_time").length, "v_time", "시간대를 골라 주세요."); }
        if (t.indexOf("trial") > -1) { need(val("t_date"), "t_date", "시작일을 골라 주세요."); need(vals("t_len").length, "t_len", "체험 기간을 골라 주세요."); }
        if (t.indexOf("meal") > -1) { need(val("m_date"), "m_date", "날짜를 골라 주세요."); need(vals("m_when").length, "m_when", "점심 또는 저녁을 골라 주세요."); }
        if (t.indexOf("service") > -1) need(vals("s_kind").length, "s_kind", "필요한 서비스를 골라 주세요.");
      }
      if (n === 3) {
        need(vals("who").length, "who", "신청하시는 분을 골라 주세요.");
        need(val("name").length >= 2, "name", "이름을 적어 주세요.");
        need(/^01[016789]-?\d{3,4}-?\d{4}$/.test(val("phone")), "phone", "휴대폰 번호를 확인해 주세요. 예) 010-1234-5678");
        need(vals("age").length, "age", "나이대를 골라 주세요.");
      }
      if (n === 4) need(form.querySelector("#c_required").checked, "c_required", "필수 항목에 동의해 주셔야 신청할 수 있습니다.");
      if (!ok) {
        var first = form.querySelector('.step[data-step="' + n + '"] .error-msg:not(:empty)');
        var fld = first && first.closest("[data-field]");
        var focusEl = fld && fld.querySelector("input, textarea, select");
        if (fld) fld.scrollIntoView({ block: "center" });
        if (focusEl) focusEl.focus();
      }
      return ok;
    }

    function show(n) {
      step = n;
      form.querySelectorAll(".step").forEach(function (s) { s.hidden = +s.dataset.step !== n; });
      root.querySelector("#step-text").textContent = n + " / " + MAX;
      root.querySelector("#step-bar").style.width = (n / MAX * 100) + "%";
      root.querySelector("#step-live").textContent = MAX + "단계 중 " + n + "단계";
      root.querySelector("#prev").hidden = n === 1;
      root.querySelector("#next").hidden = n === MAX;
      root.querySelector("#submit").hidden = n !== MAX;
      var h = form.querySelector('.step[data-step="' + n + '"] h2');
      root.querySelector(".form-wrap").scrollIntoView({ block: "start" });
      if (h) h.focus();
    }
    root.querySelector("#next").addEventListener("click", function () { if (validate(step)) show(step + 1); });
    root.querySelector("#prev").addEventListener("click", function () { show(step - 1); });

    // 제출
    var sending = false;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      if (step < MAX) { if (validate(step)) show(step + 1); return; }
      for (var i = 1; i <= MAX; i++) if (!validate(i)) { show(i); validate(i); return; }
      if (val("website")) return; // 스팸 방지
      var payload = buildPayload();
      sending = true;
      var btn = root.querySelector("#submit"); btn.disabled = true; btn.textContent = "보내는 중…";
      sendLead(payload).then(function (res) {
        if (!res || !res.ok) throw new Error((res && res.error) || "fail");
        done(payload, res);
      }).catch(function () {
        root.querySelector("#err-submit").innerHTML = "신청을 보내지 못했습니다. 잠시 후 다시 눌러 주시거나 <a href=\"" + A.telHref(phone) + "\">" + esc(phone) + "</a>로 전화 주세요.";
      }).then(function () { sending = false; btn.disabled = false; btn.textContent = "신청하기"; });
    });

    function buildPayload() {
      var t = types(), fl = facs(), utm = A.getUtm(), sched = [];
      if (t.indexOf("visit") > -1) sched.push("방문 " + val("v_date1") + (val("v_date2") ? "(2순위 " + val("v_date2") + ")" : "") + " " + vals("v_time").join("") + " " + vals("v_people").join(""));
      if (t.indexOf("trial") > -1) sched.push("체험입주 " + val("t_date") + " " + vals("t_len").join("") + " " + vals("t_people").join(""));
      if (t.indexOf("meal") > -1) sched.push("식사체험 " + val("m_date") + " " + vals("m_when").join("") + " " + vals("m_people").join("") + (val("m_req") ? " (요청: " + val("m_req") + ")" : ""));
      var memo = [val("memo"), val("d_q") ? "[보증금 문의] " + val("d_q") : "", vals("s_kind").length ? "[부가서비스: " + vals("s_kind").join(", ") + "] " + val("s_body") : ""].filter(Boolean).join("\n");
      return {
        submittedAt: new Date().toISOString(),
        types: t.join(", "),
        facilityIds: fl.map(function (f) { return f.id; }).join(", "),
        facilityNames: fl.map(function (f) { return f.name; }).join(", "),
        who: vals("who").join(""), name: val("name"), phone: val("phone"),
        age: vals("age").join(""), household: vals("household").join(""),
        wish: [vals("c_region").join("·"), vals("c_dep").join(""), vals("c_mon").join(""), vals("c_when").length ? "입주 " + vals("c_when").join("") : ""].filter(Boolean).join(" / "),
        schedule: sched.join(" | "),
        callTime: vals("callTime").join(""),
        memo: memo,
        services: vals("s_kind").join(", "),
        consent: {
          required: form.querySelector("#c_required").checked, facility: form.querySelector("#c_facility").checked,
          partner: form.querySelector("#c_partner").checked, sms: form.querySelector("#c_sms").checked, call: form.querySelector("#c_call").checked,
          version: SITE.consentVersion
        },
        source: { page: location.href, landing: utm.landing || "", referrer: utm.referrer || document.referrer || "", utm_source: utm.source || "", utm_medium: utm.medium || "", utm_campaign: utm.campaign || "", device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "모바일" : "PC", fontScale: A.currentFs() || "보통" }
      };
    }

    function done(pl, res) {
      form.hidden = true;
      var d = root.querySelector("#done"); d.hidden = false;
      var label = TYPES.filter(function (t) { return pl.types.indexOf(t.v) > -1; }).map(function (t) { return t.label; }).join(", ");
      d.innerHTML = '<div class="done box">' +
        '<p class="big" tabindex="-1" id="done-title">신청이 접수되었습니다</p>' +
        "<p>" + esc(SITE.contact.replyPromise) + " 안에 전화드리겠습니다.</p>" +
        '<p class="receipt">접수번호 ' + esc(res.receiptNo || "") + "</p>" +
        (res.demo ? '<p class="badge-sample">연습 모드: 아직 신청 내용이 저장되지 않습니다(관리자 연결 설정 전)</p>' : "") +
        '<dl class="dl-grid"><dt>신청</dt><dd>' + esc(label) + "</dd>" +
        (pl.facilityNames ? "<dt>실버타운</dt><dd>" + esc(pl.facilityNames) + "</dd>" : "") +
        (pl.schedule ? "<dt>희망 일정</dt><dd>" + esc(pl.schedule) + "</dd>" : "") +
        "<dt>연락처</dt><dd>" + esc(pl.name + " · " + pl.phone) + "</dd></dl>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn--lg" href="list.html">다른 실버타운 더 보기</a><a class="btn btn--call btn--lg" href="' + A.telHref(phone) + '">📞 ' + esc(phone) + "</a></div></div>";
      d.scrollIntoView({ block: "start" });
      d.querySelector("#done-title").focus();
    }

    refresh();
    root.querySelector("#fac-consent-note").hidden = true;
  });
})();
