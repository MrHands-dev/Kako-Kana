/* Offline support. The page is fetched fresh when online; everything else is
   served from the cache at once and refreshed in the background. */
const CACHE = 'kako-v2';
const FILES = ['./', 'data.v2.json', 'audio/kana.v2.mp3', 'audio/words.v2.mp3', 'manifest.webmanifest',
  'fonts/BIZUDPGothic-Regular.woff2', 'fonts/BIZUDPGothic-Bold.woff2', 'fonts/KleeOne-SemiBold.woff2',
  'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Other apps can share this origin on GitHub Pages: only clear our own caches.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('kako-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const page = req.mode === 'navigate';
  const key = page ? './' : req;
  const cached = caches.open(CACHE).then(c => c.match(key));
  const fresh = fetch(req).then(async res => {
    if (res.status === 200 && !res.redirected) {
      const copy = res.clone();
      await (await caches.open(CACHE)).put(key, copy);
    }
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  if (page) {
    const slow = new Promise(r => setTimeout(r, 3000)).then(() => cached).then(hit => hit || fresh);
    e.respondWith(Promise.race([fresh, slow]).catch(async err => (await cached) || Promise.reject(err)));
  } else {
    e.respondWith(cached.then(hit => hit || fresh));
  }
});
