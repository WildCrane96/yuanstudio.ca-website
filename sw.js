/* Yuan Studio 靜態資源緩存：HTML 網絡優先（不抱舊頁），assets 緩存優先 */
var CACHE = "yuanstudio-v1";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  var isHtml = e.request.mode === "navigate" || /\.html$/.test(u.pathname) || u.pathname === "/";
  if (isHtml) {
    e.respondWith(fetch(e.request).then(function (r) {
      var c = r.clone();
      caches.open(CACHE).then(function (cache) { cache.put(e.request, c); });
      return r;
    }).catch(function () { return caches.match(e.request); }));
    return;
  }
  if (u.pathname.indexOf("/assets/") === 0) {
    e.respondWith(caches.match(e.request).then(function (hit) {
      var net = fetch(e.request).then(function (r) {
        if (r.ok) { var c = r.clone(); caches.open(CACHE).then(function (cache) { cache.put(e.request, c); }); }
        return r;
      }).catch(function () { return hit; });
      return hit || net;
    }));
  }
});
