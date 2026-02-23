const CACHE_NAME = "hoger-lager-v1";

const ASSETS = [
  "/",
  "/index.html",
  "/css/style.css",
  "/index.js",
  "/manifest.json",
  "/images/2h.png",
  "/images/3h.png",
  "/images/4.png",
  "/images/5.png",
  "/images/6h.png",
  "/images/7h.png",
  "/images/8h.png",
  "/images/9h.png",
  "/images/ah.png",
  "/images/jh.png",
  "/images/kh.png",
  "/images/qh.png",
  "/wallpaper/casino.png",
  "/wallpaper/HigherLower.jpg"
];

// Install
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Fetch (offline support)
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});