// SOLIS service worker — cache version bumps with each game release.
const CACHE = 'solis-v1.5';
const CORE = ['manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (event) => {
  // Precache only the small files; index/assets are cached at runtime
  // (below) so a quota failure there can never break installation.
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(CORE.map((u) => cache.add(u))))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // e.g. Google Fonts: network only

  const isIndex = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isIndex) {
    // Network-first (fix 2026-12-30): a stale cached index kept iPhones on the
    // previous game version (boss voice lines missing). Fresh index whenever
    // online; cache only as offline fallback.
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        try {
          const res = await fetch(req);
          if (res && res.ok) cache.put('index.html', res.clone()).catch(() => {});
          return res;
        } catch (_) {
          return (await cache.match('index.html', { ignoreSearch: true })) || Response.error();
        }
      })
    );
    return;
  }

  // Assets (images/audio), icons, manifest: cache-first, cached individually
  // on first use. Match ONLY the current cache so a same-named asset changed
  // in this release is never served stale from the previous version's cache.
  event.respondWith(
    caches.open(CACHE).then((cache) => cache.match(req, { ignoreSearch: true }).then((cached) =>
      cached || fetch(req).then((res) => {
        if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      })))
  );
});
