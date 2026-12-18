const CACHE = "onepager-v108";
// Deep-dive bundle (3rd tier). Precached best-effort (not in the atomic CORE) so a slow/failed
// fetch never breaks install; cache-first then serves it with no live network when a deep dive opens.
const EXTRA = ["./data/deepdives.json"];
const CORE = [
  "./", "./index.html", "./styles.css", "./app.js", "./cap-notify.js",
  "./manifest.webmanifest", "./data/books.json", "./icons/icon-512.png", "./icons/icon-192.png",
  "./icons/onepager-mark-white.svg", "./icons/onepager-mark.svg",
  // self-hosted fonts (bundled; no third-party requests)
  "./fonts/noto-serif-400-latin.woff2", "./fonts/noto-serif-600-latin.woff2",
  "./fonts/noto-serif-400-italic-latin.woff2",
  "./fonts/noto-serif-gujarati-400-gujarati.woff2", "./fonts/noto-serif-gujarati-600-gujarati.woff2",
  "./fonts/noto-serif-gujarati-400-latin.woff2", "./fonts/noto-serif-gujarati-600-latin.woff2",
  "./fonts/noto-serif-devanagari-400-devanagari.woff2", "./fonts/noto-serif-devanagari-600-devanagari.woff2",
  "./fonts/noto-serif-devanagari-400-latin.woff2", "./fonts/noto-serif-devanagari-600-latin.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(CORE).then(() => { c.addAll(EXTRA).catch(() => {}); }))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then((cl) => {
    for (const c of cl) { if ("focus" in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow("./");
  }));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => hit);
    })
  );
});
