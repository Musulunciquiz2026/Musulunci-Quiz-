const CACHE_NAME = "musulunci-quiz-v9";
const CACHE_PREFIX = "musulunci-quiz-";

const FILES = [
  "./",
  "./index.html",
  "./admin.html",
  "./styles.css",
  "./app.js?v=106",
  "./friends.js?v=5",
  "./member.html",
  "./member-profile.js?v=2",
  "./community.js?v=13",
  "./app-shell.js?v=1",
  "./social-ui-fix.js?v=1",
  "./group-admin.js?v=2",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await Promise.all(FILES.map(file => cache.add(file).catch(() => {})));
    })
  );
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const url = new URL(request.url);
  const path = url.pathname;
  const isAppCode = /\.(?:html|js|css)$/.test(path);
  if (request.mode === "navigate" || isAppCode) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
          if (request.mode === "navigate") await cache.put("./index.html", response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request) || await caches.match(path);
        if (cached) return cached;
        if (request.mode === "navigate") return (await caches.match("./index.html")) || (await caches.match("./"));
        throw error;
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
