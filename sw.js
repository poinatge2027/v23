const V = "pinetage-v43";
const CORE = ["./", "index.html", "plus.css", "vendor.js", "pre.js", "pay.js", "app.js", "plus.js", "manifest.webmanifest", "logo.svg", "icon-192.png", "icon-512.png", "bg.jpg", "mesh.jpg"];
const HEAVY = ["face.js", "face.bin"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE).then(() => {
    // face recognition files are large: fetched in the background so the app also recognises faces offline
    Promise.all(HEAVY.map(u => c.add(u).catch(() => {})));
  })).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.indexOf("pinetage") === 0 && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== "GET") {
    return;
  }
  if (u.pathname.endsWith("version.json")) {
    e.respondWith(fetch(r, { cache: "no-store" }));
    return;
  }
  if (u.origin === location.origin) {
    const heavy = HEAVY.some(h => u.pathname.endsWith("/" + h));
    const net = () => fetch(r).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(V).then(c => c.put(r, copy));
      }
      return res;
    });
    const cached = () => caches.match(r, { ignoreSearch: true });
    e.respondWith(heavy ? cached().then(x => x || net()) : net().catch(() => cached().then(x => x || (r.mode === "navigate" ? caches.match("index.html") : Response.error()))));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(r).then(x => x || fetch(r).then(res => {
      const copy = res.clone();
      caches.open(V).then(c => c.put(r, copy));
      return res;
    })));
  }
});
self.addEventListener("message", e => {
  if (e.data === "skip") {
    self.skipWaiting();
  }
});
