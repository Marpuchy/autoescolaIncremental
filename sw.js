// ===== Estudi Incremental com a app (20/12): el service worker mínim per a poder-lo instal·lar =====
// No guarda res en memòria cau: tot es demana a la xarxa com sempre (així cada actualització arriba de seguida).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => { if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) e.respondWith(fetch(e.request)); });
