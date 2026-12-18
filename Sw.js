const CACHE_NAME = "hiarak-tafa-v1";
const ASSETS = [
  "/Hiarak-tafA/",
  "/Hiarak-tafA/index.html",
  "/Hiarak-tafA/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
