// ===== Estudi Incremental com a app (20/12): el service worker mínim per a poder-lo instal·lar =====
// No guarda res. Les pàgines, els scripts i els estils es pregunten sempre a la web (si no han canviat, contesta «igual» i no
// es baixen): així, després d'una actualització, no es barregen fitxers nous i vells (22/12). Els de la demostració del
// grimori no, perquè s'obri a cada criatura: són els mateixos que ja ha comprovat el joc (i si fallen, tdArenaFresh).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const page = r.mode === "navigate", code = ["script", "style"].includes(r.destination);
  if (r.cache !== "default" || !(page || code) || (code && r.referrer.includes("/tddemo.html") && !r.url.endsWith("/demo.js"))) { e.respondWith(fetch(r)); return; }
  e.respondWith(page ? fetch(r.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(r, { cache: "no-cache" }));
});
