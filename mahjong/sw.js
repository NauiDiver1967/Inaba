/* オフライン＆高速起動用 Service Worker（iPadホーム画面PWA対応） */
const CACHE_NAME = "mj-real-pwa-v11";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./tiles.js",
  "./sound.js",
  "./rules.js",
  "./ai.js",
  "./characters.js",
  "./game.js",
  "./yaku_dojo.js",
  "./terms_dojo.js",
  "./mp.js",
  "./manifest.json",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/assistant/full_f_blazer.png",
  "./assets/assistant/full_f_knit.png",
  "./assets/assistant/full_m_casual.png",
  "./assets/assistant/full_m_suit.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      const networkFetch = fetch(event.request).then(function (res) {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, clone);
          });
        }
        return res;
      }).catch(function () {
        return cached;
      });
      return cached || networkFetch;
    })
  );
});
