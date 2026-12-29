const CACHE_NAME = "hanngu1-pwa-v15";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=15",
  "./data.js?v=15",
  "./vocab_book.js?v=15",
  "./app.js?v=15",
  "./manifest.json",
  "./favicon.svg",
  "./apple-touch-icon.png",
  "./icon-512.png"
];

const OPTIONAL_CDN_ASSETS = [
  "https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Bypass browser 10-min HTTP cache on GitHub Pages so updates land immediately
      await Promise.all(
        CORE_ASSETS.map(async (url) => {
          const res = await fetch(new Request(url, { cache: "reload" }));
          if (res.ok) await cache.put(url, res);
        })
      );
      await Promise.allSettled(OPTIONAL_CDN_ASSETS.map((url) => cache.add(url)));
      await self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (!url.protocol.startsWith("http")) return;
  if (url.pathname.startsWith("/api/")) return;

  // Cache-first cho thư viện Hanzi Writer & dữ liệu thứ tự nét chữ Hán từ jsDelivr
  if (url.hostname === "cdn.jsdelivr.net") {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first (revalidate ETag với GitHub Pages) để luôn lấy bản mới nhất khi có mạng, fallback cache khi Offline
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req, { ignoreSearch: false }) || await caches.match(req, { ignoreSearch: true });
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html");
          }
          throw new Error("Offline");
        })
    );
  }
});
