/* Change VERSION whenever any file changes. This never touches IndexedDB (your data). */
const VERSION = 'bloom-v6';
const FILES = ['./','index.html','styles.css','app.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Nunito:wght@500;700;800&family=Caveat:wght@600&display=swap';

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(VERSION);
  await cache.addAll(FILES.map(f => new Request(f, {cache: 'reload'})));
  try { // fonts are a bonus: the app still installs without them
    const fonts = await caches.open('bloom-fonts');
    const res = await fetch(FONT_CSS);
    await fonts.put(FONT_CSS, res.clone());
    const urls = [...(await res.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
    await Promise.allSettled(urls.map(u => fonts.add(u)));
  } catch (err) {}
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys())
    if (k.startsWith('bloom-') && k !== VERSION && k !== 'bloom-fonts') await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  e.respondWith((async () => {
    const cache = await caches.open(font ? 'bloom-fonts' : VERSION);
    const hit = await cache.match(req, {ignoreSearch: !font, ignoreVary: true});
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (font && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') return cache.match('index.html');
      throw err;
    }
  })());
});
