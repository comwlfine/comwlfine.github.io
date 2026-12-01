// 앱 화면 파일만 저장해 두는 간단한 서비스 워커.
// index.html은 항상 인터넷에서 먼저 받아오므로(새 버전 바로 반영), 끊겼을 때만 저장본을 쓴다.
const CACHE = 'homework-v12';
const SHELL = [
  './', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './listening/', './listening/index.html',
  './book/', './book/index.html', './book/data-g41.js',
  './grammar/', './grammar/index.html', './grammar/data-gum.js',
  './grammar/data-gum-u2.js', './grammar/data-gum-u3.js', './grammar/data-gum-u4.js', './grammar/data-gum-u4b.js',
  './grammar/data-gum-u5.js', './grammar/data-gum-u5b.js',
  './voca/', './voca/index.html', './voca/data-voca.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // SoundCloud 등 외부 요청은 건드리지 않음
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
