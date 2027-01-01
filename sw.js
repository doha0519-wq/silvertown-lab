/* 앱용 서비스 워커 — 항상 최신 홈페이지를 먼저 보여 주고, 인터넷이 끊기면 저장해 둔 화면을 보여 줍니다.
   css/js 를 크게 바꿨을 때 VERSION 숫자를 올리면 저장본이 새로 바뀝니다. */
var VERSION = "st-v218";
var CORE = ["/", "/index.html", "/list.html", "/benefit.html", "/qna.html", "/css/tokens.css", "/css/layout.css", "/css/components.css", "/css/pages.css",
  "/js/data.js", "/js/facilities.js", "/js/knowledge.js", "/js/hexagon.js", "/js/main.js", "/js/news.js", "/js/benefit.js", "/js/nol.js", "/css/nol.css", "/js/chatbot.js", "/js/list.js", "/js/qna.js", "/images/app/icon-192.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).catch(function () {}).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; // 외부(유튜브·네이버 신청서 등)는 그대로
  if (/\.(apk|aab|zip|pdf|mp4)$/i.test(url.pathname)) return; // 내려받기 파일은 서비스 워커를 거치지 않고 바로
  e.respondWith(fetch(req.mode === "navigate" ? new Request(req.url, { cache: "no-cache", credentials: "same-origin" }) : req).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(function (r) { return r || (req.mode === "navigate" ? caches.match("/index.html") : undefined); });
  }));
});
