/* =========================================================================
   실버타운 Q&A 도우미 (챗봇)
   - 자료: js/knowledge.js (100문 100답) + js/facilities.js (실버타운 정보)
   - 설정: js/data.js 의 chat (endpoint 를 비우면 자료 검색 모드, 넣으면 AI 모드)
   - AI 모드가 실패하면 자동으로 자료 검색 모드로 답합니다.
   ========================================================================= */
(function () {
  "use strict";
  document.addEventListener("app:ready", function () {
    var A = window.App, SITE = A.SITE, C = SITE.chat || {}, esc = A.esc;
    var K = (window.KNOWLEDGE && window.KNOWLEDGE.items) || [], F = A.FACILITIES || [];
    if (!C.enabled || document.getElementById("st-chat")) return;
    var phone = SITE.contact.phone, history = [];

    /* ---------- 검색 준비 ---------- */
    // 비슷한 말 → 자료에 나오는 말로 바꿔서 찾기
    var SYN = [
      [/강아지|개를|개 |고양이|애완|펫/, "반려동물"], [/밥|끼니|급식/, "식사 의무식"], [/얼마|가격|월세|관리비|돈이/, "생활비 비용"],
      [/돌려받|반환|떼이|떼일|날리/, "보증금 반환 안전장치"], [/치매|거동|휠체어|지팡이/, "입주 건강 기준"], [/아프|병이 나|건강이 나빠|악화/, "건강 나빠지면 돌봄"],
      [/몇 ?살|나이|연세|고령/, "나이 입주"], [/요양보호사|간병|방문요양|입주요양|장기요양/, "재가서비스 장기요양 돌봄"],
      [/의사|간호|진료/, "의료 간호사"], [/되팔|팔 수|매매|투자/, "매매 분양형 투자"], [/자식|아들|딸|물려/, "상속 증여"],
      [/연금/, "주택연금"], [/남편|아내|배우자|둘이/, "부부"], [/종교|성당|교회|절에/, "신앙"], [/운동|수영|골프|헬스/, "부대시설"],
      [/요양원|요양병원/, "요양원 요양병원 다른"], [/대기|기다/, "대기"], [/혼자 사|외로|적응|낯설/, "낯설 정착"]
    ];
    var TAIL = /(이란|이란게|이라는|이|가|은|는|을|를|도|에|요|가요|나요|까요|인가요|있나요|되나요|뭔가요|뭐예요|뭐에요|무엇인가요|알려주세요|알려줘|궁금해요|궁금합니다|어떻게|되는지|할 수|수 있|하나요|있어요|싶어요|인데|해요)$/;
    function norm(s) { return String(s || "").toLowerCase().replace(/[\s·,.?!~()'"“”‘’\-\/\[\]]/g, ""); }
    function gramList(s) { var n = norm(s), g = []; for (var i = 0; i < n.length - 1; i++) if (g.indexOf(n.substr(i, 2)) < 0) g.push(n.substr(i, 2)); return g; }
    function cleanQ(q) { return String(q).replace(/들어가|들어갈|들어오|입소하|들어간/g, "입주").replace(/[?？!.,~]/g, " ").split(/\s+/).map(function (w) { for (var k = 0; k < 3; k++) w = w.replace(TAIL, ""); return w; }).filter(function (w) { return w.length > 0; }).join(""); }
    // 문서 빈도(IDF): 흔한 글자 조합은 낮게, 드문 조합은 높게
    var DOCS = K.map(function (it) { return { it: it, q: gramList(it.q + " " + it.no), a: gramList(it.a), p: gramList(it.points.join(" ")), all: {} }; });
    var DF = {};
    DOCS.forEach(function (d) { d.q.concat(d.a, d.p).forEach(function (g) { if (!d.all[g]) { d.all[g] = 1; DF[g] = (DF[g] || 0) + 1; } }); });
    function idf(g) { return Math.log((DOCS.length + 1) / ((DF[g] || 0) + 0.5)); }
    function searchKnowledge(q) {
      var base = cleanQ(q), extra = "";
      SYN.forEach(function (s) { if (s[0].test(q)) extra += " " + s[1]; });
      var qg = gramList(base), eg = gramList(extra).filter(function (g) { return qg.indexOf(g) < 0; });
      var terms = qg.map(function (g) { return [g, 1]; }).concat(eg.map(function (g) { return [g, 0.7]; }));
      terms = terms.filter(function (t) { return DF[t[0]]; }); // 자료에 없는 글자 조합(예: "엄마", "뭔가")은 빼고 계산
      var maxScore = terms.reduce(function (s, t) { return s + idf(t[0]) * t[1]; }, 0);
      if (maxScore < 2) return [];
      return DOCS.map(function (d) {
        var sc = 0;
        terms.forEach(function (t) {
          var w = idf(t[0]) * t[1], hit = 0;
          if (d.q.indexOf(t[0]) > -1) hit = 1; else if (d.a.indexOf(t[0]) > -1) hit = 0.6; else if (d.p.indexOf(t[0]) > -1) hit = 0.35;
          sc += w * hit;
        });
        return { it: d.it, score: sc / maxScore };
      }).filter(function (r) { return r.score >= 0.35; }).sort(function (a, b) { return b.score - a.score; });
    }
    function findFacilities(q) {
      var nq = norm(q);
      return F.filter(function (f) {
        var nn = norm(f.name.replace(/\(.*?\)/g, ""));
        if (nn.length >= 3 && nq.indexOf(nn) > -1) return true;
        // 이름 일부(4글자 이상)로도 찾기: "르웨스트", "노블카운티"
        for (var i = 0; i + 4 <= nn.length; i++) if (nq.indexOf(nn.substr(i, 4)) > -1) return true;
        return false;
      }).slice(0, 2);
    }

    /* ---------- 답 만들기 (자료 검색 모드) ---------- */
    function facilityAnswer(f) {
      var dep = A.priceFrom(f, "deposit"), mon = A.priceFrom(f, "monthly"), m = f.meal || {}, c = f.care || {};
      var lines = [
        "<b>" + esc(f.name) + "</b> (" + esc(f.region + " " + (f.district || "")) + " · " + esc(f.type) + (f.locationType ? " · " + esc(f.locationType) : "") + ")",
        "보증금 " + dep + " / 월 생활비 " + mon + (A.costCheck(f) ? " (조사 기준 금액 · 현재 비용 확인 중)" : "") + (m.mandatory != null ? " / 의무식 " + (m.mandatory ? "월 " + m.mandatory + "식" : "없음") : "")
      ];
      if (f.summary) lines.push(esc(f.summary));
      if (c.inHouseCare) lines.push("요양: " + esc(c.inHouseCareNote || "시설 내 요양 서비스 이용 가능"));
      else if (c.nursingHome) lines.push("요양: 단지 내 너싱홈 " + esc(c.nursingHomeNote || ""));
      return '<div class="chat-fac">' + lines.join("<br>") +
        '<div class="chat-actions"><a class="btn btn--fill" href="' + A.detailUrl(f) + '">자세히 보기</a>' +
        '<a class="btn" href="apply.html?type=visit&id=' + encodeURIComponent(f.id) + '">방문 상담 신청</a></div></div>';
    }
    function qaHtml(it) {
      return '<div class="chat-qa"><p class="chat-qa-q">' + (it.no ? '<span class="chat-no">' + esc(it.no) + "</span> " : "") + esc(it.q) + "</p>" +
        (it.a ? "<p><b>" + esc(it.a) + "</b></p>" : "") +
        (it.points.length ? "<ul>" + it.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
    }
    function localAnswer(q) {
      var facs = findFacilities(q), hits = searchKnowledge(q), html = "";
      if (facs.length) html += facs.map(facilityAnswer).join("");
      if (hits.length) {
        html += qaHtml(hits[0].it);
        if (hits[0].it.a && /원|억|만/.test(hits[0].it.a + hits[0].it.points.join(""))) html += '<p class="chat-note">금액은 2024년 7월 전후 기준입니다. 최신 금액은 상담으로 확인해 드려요.</p>';
      }
      if (!html) {
        html = "<p>죄송해요, 딱 맞는 답을 자료에서 찾지 못했어요. 상담사가 직접 알려 드릴게요.</p>";
      }
      var related = hits.slice(1, 4).map(function (h) { return h.it.q; });
      return { html: html + '<p class="chat-src">출처: ' + esc((window.KNOWLEDGE || {}).source || "실버타운 자료") + "</p>", related: related, found: !!(facs.length || hits.length) };
    }

    /* ---------- AI 모드 ---------- */
    function aiAnswer(q) {
      history.push({ role: "user", content: q });
      var body = JSON.stringify({ action: "chat", messages: history.slice(-8), page: location.pathname });
      return fetch(C.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.ok || !res.answer) throw new Error((res && res.error) || "no answer");
          history.push({ role: "assistant", content: res.answer });
          return res.answer;
        })
        .catch(function (e) { history.pop(); throw e; });
    }
    function mdLite(t) { // AI 답변을 안전하게 표시 (굵게·목록·줄바꿈만)
      return esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").split(/\n{2,}/).map(function (p) {
        if (/^\s*[-•]\s/m.test(p)) return "<ul>" + p.split(/\n/).map(function (l) { return "<li>" + l.replace(/^\s*[-•]\s*/, "") + "</li>"; }).join("") + "</ul>";
        return "<p>" + p.replace(/\n/g, "<br>") + "</p>";
      }).join("");
    }

    /* ---------- 화면 ---------- */
    var P = SITE.profile || {};
    var wrap = document.createElement("div");
    wrap.className = "st-app st-chat-wrap";
    wrap.innerHTML =
      '<div class="chat-panel" id="st-chat" role="dialog" aria-modal="false" aria-labelledby="chat-title" hidden>' +
        '<div class="chat-head chat-banner">' +
          (P.photo ? '<img class="chat-banner-img" src="' + esc(P.photo) + '" alt="" width="56" height="56">' : '<span class="chat-banner-img" aria-hidden="true">' + window.STICO("📖") + '</span>') +
          '<div class="chat-banner-txt"><small>실버타운연구소</small><b id="chat-title">실버타운 Q&amp;A 도우미</b><span>100문 100답 자료로 바로 답해 드려요</span></div>' +
          '<button type="button" class="close-btn" data-chat-close aria-label="도우미 닫기">✕</button></div>' +
        '<div class="chat-log" aria-live="polite"></div>' +
        '<form class="chat-form"><label class="sr-only" for="chat-in">질문 입력</label>' +
          '<textarea id="chat-in" class="input" rows="1" maxlength="500" placeholder="궁금한 점을 적어 주세요"></textarea>' +
          '<button type="submit" class="btn btn--fill">보내기</button></form>' +
        '<p class="chat-foot">참고용 안내이며 비용·조건은 바뀔 수 있어요. 이름·전화번호는 적지 마시고 <a href="apply.html">상담 신청</a>을 이용해 주세요.</p>' +
      "</div>";
    document.body.appendChild(wrap);
    var panel = wrap.querySelector(".chat-panel"), log = wrap.querySelector(".chat-log"), form = wrap.querySelector(".chat-form"), input = wrap.querySelector("#chat-in");

    // 고정 상담 바에 "질문하기" 버튼 추가
    var bar = document.querySelector(".float-bar");
    var openBtn = bar && (bar.querySelector(".float-btn--qna") || bar.querySelector(".float-btn--chat"));
    if (!openBtn) {
      openBtn = document.createElement("button");
      openBtn.type = "button"; openBtn.className = "float-btn float-btn--chat chat-solo";
      openBtn.setAttribute("aria-controls", "st-chat"); openBtn.setAttribute("aria-expanded", "false");
      openBtn.innerHTML = '<span class="fab-e" aria-hidden="true">' + window.STICO("💬") + '</span><span class="fab-t">AI 상담</span>';
      // 떠 있는 AI 상담 버튼은 사용하지 않음 (페이지 안의 "질문하기" 링크로만 열림)
    }
    openBtn.removeAttribute("data-open-chat");

    function add(role, html) {
      var d = document.createElement("div");
      d.className = "chat-msg chat-msg--" + role;
      d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight;
      return d;
    }
    function chips(list) {
      if (!list || !list.length) return "";
      return '<div class="chat-chips">' + list.map(function (s) { return '<button type="button" class="chip" data-ask="' + esc(s) + '">' + esc(s) + "</button>"; }).join("") + "</div>";
    }
    function cta() {
      return '<div class="chat-actions"><a class="btn btn--call" href="' + A.telHref(phone) + '">' + window.STICO("📞") + ' ' + esc(phone) + '</a><a class="btn btn--fill" href="apply.html">' + window.STICO("✍") + ' 상담 신청</a></div>';
    }
    var started = false, lockY = 0, mobile = function () { return innerWidth <= 767; };
    // 휴대폰: 창이 열린 동안 뒤 페이지를 고정하고, 창 크기는 연 순간의 화면 높이로 고정 (스크롤해도 창이 움직이지 않게)
    function sizePanel() {
      if (!mobile()) { panel.style.height = ""; return; }
      var vh = (window.visualViewport && visualViewport.height) || innerHeight;
      panel.style.height = Math.round(Math.min(vh - 16, innerHeight * 0.88)) + "px";
    }
    function lock() {
      if (!mobile()) return;
      lockY = scrollY; var b = document.body.style;
      b.position = "fixed"; b.top = -lockY + "px"; b.left = "0"; b.right = "0"; b.width = "100%";
    }
    function unlock() {
      var b = document.body.style; if (b.position !== "fixed") return;
      b.position = ""; b.top = ""; b.left = ""; b.right = ""; b.width = "";
      document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, lockY); document.documentElement.style.scrollBehavior = "";
    }
    if (window.visualViewport) visualViewport.addEventListener("resize", function () { if (!panel.hidden) sizePanel(); }); // 키보드가 올라오면 입력칸이 보이게
    function open() {
      if (!panel.hidden) return;
      panel.hidden = false; openBtn.setAttribute("aria-expanded", "true");
      document.documentElement.classList.add("chat-open");
      if (A.pushLayer) A.pushLayer(close);   // 뒤로가기를 누르면 창만 닫힘
      sizePanel(); lock();
      if (!started) {
        started = true;
        add("bot", "<p>" + esc(C.greeting).replace(/\n/g, "<br>") + "</p>" + chips(C.suggestions));
      }
      if (!mobile()) setTimeout(function () { input.focus(); }, 50); // 휴대폰은 키보드가 창을 가리지 않게 자동 입력 대기 안 함
    }
    function close(fromBack) {
      if (panel.hidden) return;
      if (fromBack !== true && A.popLayer) A.popLayer(close);   // 닫기 버튼: 열 때 만든 기록 되돌리기
      panel.hidden = true; openBtn.setAttribute("aria-expanded", "false"); document.documentElement.classList.remove("chat-open"); unlock(); openBtn.focus({ preventScroll: true });
    }
    openBtn.addEventListener("click", function () { panel.hidden ? open() : close(); });
    wrap.querySelector("[data-chat-close]").addEventListener("click", close);
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    log.addEventListener("click", function (e) { var b = e.target.closest("[data-ask]"); if (b) ask(b.dataset.ask); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit")); } });
    form.addEventListener("submit", function (e) { e.preventDefault(); var q = input.value.trim(); if (q) { input.value = ""; ask(q); } });

    var busy = false;
    var PENDING = "st_pending_q";
    function pend(v) { try { v === undefined ? (v = sessionStorage.getItem(PENDING)) : v === null ? sessionStorage.removeItem(PENDING) : sessionStorage.setItem(PENDING, v); } catch (e) {} return v; }
    function ask(q) {
      if (busy) return;
      // 도우미 창은 누구나 열 수 있고, 질문을 보내는 순간 회원인지 확인합니다.
      if (!A.isMember()) {
        pend(q);
        add("user", "<p>" + esc(q) + "</p>");
        add("bot", '<p><b>회원가입 후 답변을 바로 보실 수 있어요.</b><br>간단한 가입 페이지로 이동합니다. 가입하시면 적어 주신 질문의 답이 바로 나옵니다.</p>');
        busy = true;
        setTimeout(function () { A.goJoin(location.pathname + location.search + "#chat"); }, 1200);
        return;
      }
      busy = true;
      add("user", "<p>" + esc(q) + "</p>");
      var wait = add("bot", '<p class="chat-wait">답을 찾고 있어요…</p>');
      var done = function () { busy = false; A.fixLinks(log); log.scrollTop = log.scrollHeight; };
      var local = localAnswer(q);
      if (C.endpoint) {
        aiAnswer(q).then(function (ans) {
          wait.innerHTML = mdLite(ans) + cta() + chips(local.related);
        }).catch(function () {
          wait.innerHTML = local.html + cta() + chips(local.related);
        }).then(done);
      } else {
        setTimeout(function () { wait.innerHTML = local.html + cta() + chips(local.related); done(); }, 250);
      }
    }
    function fromHash() { // #chat 으로 들어오면 열고, 가입 전에 적어 둔 질문이 있으면 바로 답하기
      if (location.hash !== "#chat") return;
      open();
      var q = A.isMember() && pend();
      if (q) { pend(null); setTimeout(function () { ask(q); }, 200); }
    }
    setTimeout(fromHash, 300);
    addEventListener("hashchange", fromHash);
    window.Chatbot = { open: open, ask: function (q) { open(); ask(q); }, _search: searchKnowledge, _clean: cleanQ };
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-open-chat]"); if (b) { e.preventDefault(); b.dataset.q ? window.Chatbot.ask(b.dataset.q) : open(); } });
  });
})();
