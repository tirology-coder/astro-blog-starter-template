const CACHE_NAME = "site-shell-v6";
const PAGE_CACHE_NAME = "site-pages-v1";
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
const MAX_CACHED_PAGES = 30;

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
        .filter((key) => (key.startsWith("site-shell-") && key !== CACHE_NAME) || (key.startsWith("site-pages-") && key !== PAGE_CACHE_NAME))
        .map((key) => caches.delete(key)),
    );
    await self.clients.claim();
  })());
});

async function storePage(request, response) {
  if (!response.ok || response.type !== "basic" || response.redirected) return;
  const contentType = response.headers.get("content-type") || "";
  const cacheControl = response.headers.get("cache-control") || "";
  if (!/^text\/html\b/i.test(contentType)) return;
  if (/\b(?:private|no-store)\b/i.test(cacheControl) || response.headers.has("set-cookie")) return;

  const cache = await caches.open(PAGE_CACHE_NAME);
  await cache.put(request, response.clone());
  const keys = await cache.keys();
  if (keys.length > MAX_CACHED_PAGES) {
    await Promise.all(keys.slice(0, keys.length - MAX_CACHED_PAGES).map((key) => cache.delete(key)));
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cacheable = !url.search && !request.headers.has("authorization");
      try {
        const response = await fetch(request);
        if (cacheable) await storePage(request, response).catch(() => {});
        return response;
      } catch {
        if (cacheable) {
          const cached = await caches.match(request, { cacheName: PAGE_CACHE_NAME });
          if (cached) return cached;
        }
        return (await caches.match("/offline.html")) || new Response("Offline", { status: 503 });
      }
    })());
    return;
  }

  // Runtime asset caching stays limited to same-origin CSS/JS without query strings.
  if (url.search || !CACHEABLE_ASSET.test(url.pathname) || request.headers.has("authorization")) return;

  const refresh = fetch(request).then(async (response) => {
    if (response.ok && response.type === "basic") {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  });

  event.waitUntil(refresh.then(() => undefined).catch(() => {}));
  event.respondWith(
    caches.open(CACHE_NAME)
      .then(async (cache) => (await cache.match(request)) || refresh)
      .catch(() => new Response("", { status: 503, statusText: "Offline" })),
  );
});
