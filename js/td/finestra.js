// ===== ESTUDI: la finestra flotant del combat i el joc com a app =====
// (20/12, ho demana el Marc) 📌 trau el combat a una finestra a part que es queda sempre davant de les altres (Document
// Picture-in-Picture: Chrome i Edge d'escriptori). El combat (#td-battle) es mou sencer a la finestra i, en tancar-la,
// torna on era. Mentre està fora: el bucle del combat va amb el rellotge d'aquella finestra (la pestanya pot estar
// amagada), i $ i document.querySelector… també busquen dins d'ella. A més, el joc es pot instal·lar com a app
// (manifest.webmanifest i sw.js): finestra pròpia, sense barra del navegador, amb icona a l'escriptori.
let tdPipWin = null, tdPipDoc = null;
const tdPipOk = () => "documentPictureInPicture" in window; // (també amb file://: Chrome la deixa obrir si la pàgina és segura)
const tdbRaf = f => (tdPipWin || window).requestAnimationFrame(f); // (el bucle del combat: el rellotge de la finestra on es veu)
const tdbWin = () => tdPipWin || window; // (la mida de la finestra on es veu el combat)

async function tdPipOpen() {
  if (tdPipWin) { tdPipWin.focus?.(); return; }
  const B = $("td-battle"); if (!B || B.hidden) return;
  if (!tdPipOk()) { toast("📌 La finestra flotant necessita Chrome o Edge d'ordinador (actualitzat)", "bad"); return; }
  let w;
  try { w = await documentPictureInPicture.requestWindow({ width: 760, height: 480 }); } catch { toast("⚠️ No s'ha pogut obrir la finestra flotant", "bad"); return; }
  tdPipWin = w; tdPipDoc = w.document;
  tdPipDoc.title = "Estudi · combat";
  for (const n of document.querySelectorAll('link[rel="stylesheet"], style')) { // els estils (amb l'adreça sencera)
    if (n.tagName === "LINK") { const l = tdPipDoc.createElement("link"); l.rel = "stylesheet"; l.href = n.href; tdPipDoc.head.append(l); }
    else tdPipDoc.head.append(n.cloneNode(true));
  }
  const sync = () => { tdPipDoc.body.className = document.body.className + " tdb-pip"; }; sync();
  const mo = new MutationObserver(sync); mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  const shut = new MutationObserver(() => { if (B.hidden) w.close(); }); shut.observe(B, { attributes: true, attributeFilter: ["hidden"] }); // (s'ix del combat: es tanca)
  const ph = document.createComment("td-battle"); B.before(ph); tdPipDoc.body.append(B);
  // que les cerques del document també troben el combat a la finestra
  const D = document, orig = { id: D.getElementById, q: D.querySelector, qa: D.querySelectorAll };
  D.getElementById = function (id) { return orig.id.call(D, id) || tdPipDoc?.getElementById(id) || null; };
  D.querySelector = function (s) { return orig.q.call(D, s) || tdPipDoc?.querySelector(s) || null; };
  D.querySelectorAll = function (s) { const a = [...orig.qa.call(D, s)]; return tdPipDoc ? a.concat([...tdPipDoc.querySelectorAll(s)]) : a; };
  // (20/12) tot escala amb la finestra (barres, menús i mapa): com si fora una pantalla de 1300×820 encongida
  const fit = () => { tdPipDoc.documentElement.style.zoom = Math.max(0.4, Math.min(1, w.innerWidth / 1300, w.innerHeight / 820)).toFixed(3); };
  fit();
  let rz = 0; w.addEventListener("resize", () => { fit(); clearTimeout(rz); rz = setTimeout(() => tdb && tdbBuildView(), 200); });
  w.addEventListener("pagehide", () => {
    mo.disconnect(); shut.disconnect(); Object.assign(D, { getElementById: orig.id, querySelector: orig.q, querySelectorAll: orig.qa });
    ph.replaceWith(B); tdPipWin = tdPipDoc = null; tdPipBtn();
    if (tdb) { tdbBuildView(); tdb.last = performance.now(); tdbRaf(tdbLoop); }
  });
  tdPipBtn();
  if (tdb) { tdbBuildView(); tdb.last = performance.now(); tdbRaf(tdbLoop); } // (el bucle passa al rellotge de la finestra)
}
function tdPipBtn() { const b = $("tdb-pip"); if (!b) return; b.hidden = false; b.textContent = tdPipWin ? "📌 Tornar" : "📌"; b.title = tdPipWin ? "Tornar el combat a la pàgina" : "Finestra flotant: el combat en una finestra a part, sempre davant"; }
function tdPipToggle() { if (tdPipWin) tdPipWin.close(); else tdPipOpen(); }

// ---- el joc com a app (instal·lar-lo: finestra pròpia, icona a l'escriptori i a la barra de tasques)
let tdInstallEvt = null;
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
addEventListener("beforeinstallprompt", e => { e.preventDefault(); tdInstallEvt = e; document.querySelectorAll(".btn-install").forEach(b => b.hidden = false); });
addEventListener("appinstalled", () => { tdInstallEvt = null; document.querySelectorAll(".btn-install").forEach(b => b.hidden = true); toast("✅ Instal·lat: ja el pots obrir des de l'escriptori", "good"); });
async function tdInstallApp() { if (!tdInstallEvt) return; tdInstallEvt.prompt(); await tdInstallEvt.userChoice.catch(() => {}); tdInstallEvt = null; document.querySelectorAll(".btn-install").forEach(b => b.hidden = true); }

addEventListener("DOMContentLoaded", () => {
  $("tdb-pip")?.addEventListener("click", tdPipToggle);
  // des de la sala: el món que està en marxa (o l'últim), a la finestra flotant
  $("btn-td-pip")?.addEventListener("click", () => {
    if (tdPipWin) { tdPipWin.focus?.(); return; }
    const w = tdb ? (tdb.world.base || tdb.world).id : td.idle?.world;
    if (!w) { toast("📌 Primer obri un món: després el pots fixar en una finestra a part", "bad"); return; }
    tdOpenBattle(w); if (!$("td-battle").hidden) tdPipOpen();
  });
  document.querySelectorAll(".btn-install").forEach(b => b.addEventListener("click", tdInstallApp));
  tdPipBtn();
});
