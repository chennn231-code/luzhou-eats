// 蘆洲食光 service worker：讓網站可以加到主畫面，網路不穩時也能看上次的清單
// 店家資料與頁面先用網路，失敗才用快取；私人快照永遠不快取
const CACHE = "lz-v1.17.5";
const CORE = ["./", "index.html", "config.js", "manifest.webmanifest", "data/restaurants.json", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.endsWith("snapshot.local.json")) return;
  const same = url.origin === location.origin;
  const lib = /(^|\.)(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);
  if (same && (req.mode === "navigate" || /\.(json|js|html)$/.test(url.pathname) || url.pathname.endsWith("/"))){
    e.respondWith(fetch(req).then(r => { if (r.ok){ const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => caches.match(req).then(m => m || caches.match("index.html"))));
    return;
  }
  if (same || lib){
    e.respondWith(caches.match(req).then(m => { const net = fetch(req).then(r => { if (r.ok || r.type === "opaque"){ const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => m); return m || net; }));
  }
});
