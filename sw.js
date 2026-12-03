const CACHE_NAME = 'prompthub-shell-v5';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './vendor/tailwind-3.4.17.js', './vendor/lucide-0.460.0.min.js', './vendor/pinyin-initials.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 缓存优先 + 后台更新（stale-while-revalidate）：
// 有缓存立即返回，同时后台拉新版写回缓存，下次打开即最新。
// 网络慢（跨境 3~6 秒/次往返）时不再阻塞首屏；断网时回退到缓存。
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // api.github.com 等第三方请求不接管

  e.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit || caches.match('./index.html'));
      return hit || network;
    })
  );
});
