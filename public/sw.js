const CACHE_NAME = "site-shell-v5";
const APP_SHELL = [
  "/",
  "/offline.html",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/site.css",
  "/app.js",
  "/pwa-192.svg",
  "/pwa-512.svg",
  "/og-image.svg"
];
const CACHEABLE_ASSET = /\.(?:css|js)$/i;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith("site-shell-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key)),
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () =>
        (await caches.match(request)) || caches.match("/offline.html"),
      ),
    );
    return;
  }

  // Keep runtime caching deliberately narrow: no HTML, API responses,
  // query-driven endpoints, user data or arbitrary images.
  if (url.search || !CACHEABLE_ASSET.test(url.pathname)) return;

  const refresh = fetch(request).then(async (response) => {
    if (response.ok && response.type === "basic") {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  });

  // Refresh cached assets in the background; use the cached copy immediately.
  event.waitUntil(refresh.then(() => undefined).catch(() => {}));
  event.respondWith(
    caches.open(CACHE_NAME)
      .then(async (cache) => (await cache.match(request)) || refresh)
      .catch(() => new Response("", { status: 503, statusText: "Offline" })),
  );
});
