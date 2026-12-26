// ===== ESTUDI: la finestra de diàlegs de l'Estació (26/12) =====
// Una escena baix, amb retrat i lletra a lletra. Tocar: la frase sencera i, després, la següent. Qui calla s'enfosquix i reacciona.
// Màquina d'estats (tdlg.estat): escriu → espera → (escriu… | tria | fi) → tancat. Els jocs (TD_JOCS) fan servir tdlgDiu i tdlgTria.
let tdlg = null; // { id, D, i, estat, text, k, parlen, post, fi, nous }
const TD_JOCS = {}; // nom → { nom, comenca() } (js/td/joc-set.js)
let tdlgUid = 0;

// el dibuix d'un personatge amb una cara; ocult: no li poses encara el canvi (dins de l'escena on passa)
function tdNpcSvg(w, cara, vb = "0 0 240 256", ocult = false) {
  const A = TD_ESTACIO_ART[w], [ulls, boca, oberta] = A.car[cara] || A.car.normal, c = A.canvi, x = c && !ocult && tdCanviFet(c.id) ? c.svg : "", k = `dl${++tdlgUid}-`;
  const cos = A.cos.replace("@@D@@", c?.darrere ? x : "").replace("@@U@@", ulls).replace("@@B@@", `<g class="dl-t">${boca}</g><g class="dl-o">${oberta}</g>`) + (c?.darrere ? "" : x);
  return `<svg viewBox="${vb}" aria-hidden="true">${cos.replace(/(\bid="|url\(#)/g, `$1${k}`)}</svg>`;
}
// el fons: el moll si ja està fet; si no, una comunicació per ràdio
// (a la sala on l'has trobat, la mateixa sala)
const tdlgFons = () => !$("td-lobby").hidden && $("ship").hidden ? tdSalaDarrere() : tdPecaTe(0) && typeof TD_ESTACIO_SALES !== "undefined" ? tdSalaDibuix(0)
  : `<rect width="1600" height="900" fill="#0d1230"/><path d="${Array.from({ length: 60 }, (_, i) => `M0 ${i * 15}H1600`).join("")}" stroke="#1a2350" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<circle class="dl-ona" style="--i:${i}" cx="800" cy="430" r="430" fill="none" stroke="#7ff6ff" stroke-width="5"/>`).join("")}<path d="M0 700Q800 660 1600 700V900H0Z" fill="#161c44"/>`;

function tdDialegObri(id, meua = null) { // meua: una escena d'un sol ús (una ajuda), que no es guarda
  let D = meua || TD_DIALEGS[id]; if (D?.linF && tdA2Room() === "forestal") D = { ...D, lin: D.linF }; // (linF: el que li diu a Forestal)
  if (!D || tdlg || (!meua && !tdDialegObert(id)) || typeof TD_ESTACIO_ART === "undefined") return;
  const el = document.createElement("div"), dos = D.qui.length > 1; el.id = "td-dialeg"; el.className = dos ? "dos" : ""; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", `${D.qui.map(q => TD_NPCS[q].nom).join(" i ")}: ${D.nom}`);
  el.innerHTML = `<svg class="dl-fons" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${tdlgFons()}</svg><div class="dl-cos a"></div><div class="dl-cos b"></div><div class="dl-avis" role="status"></div>
    <div class="dl-dalt"><button class="secondary small" data-dl="bota">Botar ⏭</button><button class="secondary small" data-dl="tanca" aria-label="Tancar">✕</button></div>
    <div class="dl-baix"><div class="dl-ret"></div><div class="dl-nom"></div><div class="dl-txt" aria-hidden="true"></div><p class="cm-live" aria-live="polite"></p><div class="dl-ops"></div><button class="dl-seg" data-dl="seg" aria-label="Següent">▼</button></div>`;
  document.body.append(el);
  tdlg = { id, D, i: 0, el, estat: "escriu", back: document.activeElement, nous: [], calm: matchMedia("(prefers-reduced-motion: reduce)").matches };
  el.addEventListener("click", tdlgClic); addEventListener("keydown", tdlgTecla, true);
  tdlgLinia(0); el.querySelector(".dl-seg").focus({ preventScroll: true });
}
const tdlgQ = s => tdlg.el.querySelector(s);
function tdlgClic(ev) {
  const b = ev.target.closest("button")?.dataset;
  if (b?.dl === "tanca") tdDialegTanca(); else if (b?.dl === "bota") tdlgBota(); else if (b?.op != null) { const f = tdlg.ops[+b.op]?.[1]; tdlgTria(null); f?.(); } else tdlgAvanca();
}
function tdlgTecla(ev) {
  if (!tdlg) return;
  if (ev.key === "Escape") tdDialegTanca();
  else if (ev.key === "ArrowRight") tdlgAvanca();
  else if (ev.key === "Tab") { const B = [...tdlg.el.querySelectorAll("button")].filter(b => b.offsetParent && getComputedStyle(b).visibility !== "hidden"), i = B.indexOf(document.activeElement); B[(i + (ev.shiftKey ? B.length - 1 : 1)) % B.length]?.focus(); }
  else return; // (Enter i espai, els del botó amb el focus)
  ev.preventDefault(); ev.stopPropagation();
}
// ---- pintar
function tdlgPinta(w, cara, reac) {
  const { D, el, fi } = tdlg, dos = D.qui.length > 1, seg = dos && w === D.qui[1], oc = !!D.canvi && !fi, [A, B] = seg ? [".b", ".a"] : [".a", ".b"], a = tdlgQ(".dl-cos" + A), b = tdlgQ(".dl-cos" + B), r = tdlgQ(".dl-ret");
  el.classList.toggle("dreta", seg);
  a.innerHTML = tdNpcSvg(w, cara, undefined, oc); if (dos) b.innerHTML = tdNpcSvg(D.qui[seg ? 0 : 1], reac || "normal", undefined, oc);
  a.classList.remove("calla"); b.classList.toggle("calla", dos);
  r.innerHTML = tdNpcSvg(w, cara, "54 14 132 157", oc); r.style.background = TD_ESTACIO_ART[w].fons[1]; tdlgQ(".dl-nom").textContent = TD_NPCS[w].nom;
  tdlg.parlen = [a, r]; for (const n of tdlg.parlen) { n.classList.remove("dl-pop"); void n.offsetWidth; n.classList.add("dl-pop"); }
}
const tdlgBoca = on => { for (const n of tdlg.el.querySelectorAll(".dl-cos, .dl-ret")) n.classList.toggle("parla", on && tdlg.parlen.includes(n)); };
// ---- dir una frase; en acabar d'escriure-la es crida post (una tria) o es queda esperant
function tdlgDiu(w, cara, text, { reac = null, post = null, segueix = null } = {}) { // segueix: el que ve en tocar, una vegada llegida
  clearInterval(tdlg.t); tdlgTria(null); tdlgPinta(w, cara, reac); Object.assign(tdlg, { estat: "escriu", text, k: 0, post, segueix }); tdlg.el.classList.remove("llest");
  tdlgQ(".dl-txt").textContent = ""; tdlgQ(".cm-live").textContent = `${TD_NPCS[w].nom}: ${text}`;
  if (tdlg.calm) return tdlgSencera();
  tdlg.t = setInterval(() => { const k = ++tdlg.k; tdlgQ(".dl-txt").textContent = text.slice(0, k); tdlgBoca(/\p{L}/u.test(text[k - 1] || "") && k % 6 < 3); if (k >= text.length) tdlgSencera(); }, 28);
}
function tdlgSencera() {
  clearInterval(tdlg.t); tdlgQ(".dl-txt").textContent = tdlg.text; tdlgBoca(false); tdlg.estat = "espera"; tdlg.el.classList.add("llest");
  const f = tdlg.post; tdlg.post = null; f?.();
}
function tdlgTria(ops) { // [[text, funció]…] o res
  tdlg.ops = ops || []; const c = tdlgQ(".dl-ops"); c.innerHTML = tdlg.ops.map(([t], i) => `<button data-op="${i}">${t}</button>`).join(""); c.classList.toggle("tres", tdlg.ops.length > 2);
  if (ops) { tdlg.estat = "tria"; tdlg.el.classList.remove("llest"); c.querySelector("button").focus({ preventScroll: true }); } else if (tdlg.el.contains(document.activeElement) === false) tdlgQ(".dl-seg").focus({ preventScroll: true });
}
// ---- avançar
function tdlgLinia(i) {
  tdlg.i = i; const { D } = tdlg, [w, cara, text, reac] = D.lin[i], ultima = i === D.lin.length - 1;
  tdlgDiu(w, cara, text, { reac, post: ultima ? tdlgUltima : null });
}
function tdlgUltima() { // la darrera frase ja s'ha dit: compta com a vist
  const { D, id } = tdlg; if (!TD_DIALEGS[id]) return;
  tdlg.primera = !tdDialegVist(id); tdlg.nous.push(...tdDialegLlegit(id));
  if (D.joc) tdlgTria([["Vinga, juguem!", () => TD_JOCS[D.joc].comenca()], ["Ara no puc", () => tdDialegTanca()]]);
}
function tdlgAvanca() {
  if (!tdlg || tdlg.estat === "tria") return;
  if (tdlg.estat === "escriu") return tdlgSencera();
  if (tdlg.segueix) return tdlg.segueix();
  if (tdlg.sortida || tdlg.jugant) return tdlg.sortida ? tdDialegTanca() : undefined;
  if (tdlg.i + 1 < tdlg.D.lin.length) return tdlgLinia(tdlg.i + 1);
  if (tdlg.D.canvi && !tdlg.fi) return tdlgCanvi();
  tdDialegTanca();
}
function tdlgCanvi() { // el canvi per a sempre: es veu ara, i ja en totes les escenes
  const { D } = tdlg, [w, cara, , reac] = D.lin[tdlg.i]; tdlg.fi = true; tdlgPinta(w, cara, reac);
  const a = tdlgQ(".dl-avis"); a.textContent = `✦ ${D.avis}`; a.classList.add("on");
}
function tdlgBota() { if (tdlg.jugant || tdlg.estat === "tria") return tdDialegTanca(); if (tdlg.i < tdlg.D.lin.length - 1) { clearInterval(tdlg.t); tdlgLinia(tdlg.D.lin.length - 1); } if (tdlg.estat === "escriu") tdlgSencera(); }
function tdDialegTanca() {
  const T = tdlg; if (!T) return;
  clearInterval(T.t); tdlg = null; removeEventListener("keydown", tdlgTecla, true); T.el.remove();
  const nous = [...new Set(T.nous)].filter(id => TD_DIALEGS[id].qui.every(tdNpcConegut));
  if (nous.length) toast(`💬 Diàleg nou: ${nous.map(id => TD_DIALEGS[id].nom).join(", ")}`, "good");
  if (T.D.despres) return T.D.despres();
  if (T.primera && TD_NPCS[T.D.qui[0]]?.trobat === T.id) return tdNpcAcabatTrobar(T.D.qui[0]);
  if (!$("ship").hidden || $("tde-caixa")) tdParlaOpen(T.D.qui[0]); else if (T.back?.isConnected) T.back.focus?.();
}

// ---------------------------------------------------------------- triar de què parlar (des del plànol)
const tdNpcConegut = w => !!tdMeu().npc.vist[TD_NPCS[w].trobat]; // l'has trobat, i us heu presentat
// la finestra: la de la nau o, si estàs en una sala, una a part (#tde-caixa)
function tdCaixa() {
  if (!$("ship").hidden) return $("ship-info");
  let c = $("tde-caixa"); if (!c) { c = document.createElement("div"); c.id = "tde-caixa"; document.body.append(c); c.addEventListener("click", ev => { if (ev.target === c || ev.target.closest('[data-shipinfo="close"]')) c.remove(); }); }
  return c;
}
const tdDialegsAra = w => tdDialegsOberts(w).filter(id => TD_DIALEGS[id].qui.every(tdNpcConegut));
function tdParlaOpen(w) {
  if (!tdNpcConegut(w)) return;
  const L = tdDialegsAra(w), a = tdAmistat(w), resten = Object.keys(TD_DIALEGS).filter(id => TD_DIALEGS[id].qui.includes(w)).length - L.length, box = tdCaixa(), nau = box.id === "ship-info", joc = Object.values(TD_DIALEGS).find(d => d.joc && d.qui[0] === w), jocId = joc && Object.keys(TD_DIALEGS).find(k => TD_DIALEGS[k] === joc);
  box.innerHTML = `<div class="td-card tde-card" role="dialog" aria-label="Parlar amb ${TD_NPCS[w].nom}"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button>
    <div class="tde-qui"><i style="background:${TD_ESTACIO_ART[w].fons[1]}">${tdNpcSvg(w, a >= 3 ? "content" : "normal", TDE_CAP[w])}</i><div><h3>${TD_NPCS[w].nom}</h3><span class="tde-cors" role="img" aria-label="Amistat ${a} de ${TD_AMIS_MAX}">${"♥".repeat(a)}${"♡".repeat(TD_AMIS_MAX - a)}</span></div></div>
    <div class="tde-llista">${L.map(id => { const D = TD_DIALEGS[id], altre = D.qui.find(q => q !== w), v = tdDialegVist(id); return `<button class="tde-fila" data-dialeg="${id}"><span aria-hidden="true">${v ? "💬" : "✨"}</span><b>${D.nom}</b><small>${altre ? `Amb ${TD_NPCS[altre].nom}` : v ? "Tornar a parlar-ne" : "Nou"}</small></button>`; }).join("")}
    ${joc && tdDialegVist(jocId) ? `<button class="tde-fila" data-joc="${jocId}"><span aria-hidden="true">🎲</span><b>${TD_JOCS[joc.joc].nom}</b><small>Una partida</small></button>` : ""}</div>
    ${resten > 0 ? `<p class="tde-mes">🔒 ${resten === 1 ? "En queda 1" : `En queden ${resten}`}: amb més amistat</p>` : ""}${nau ? `<div class="tde-bot"><button class="secondary" data-shipspot="estacio">◂ El plànol</button></div>` : ""}</div>`;
  box.hidden = false; box.querySelector(".tde-fila")?.focus({ preventScroll: true });
}
document.addEventListener("click", ev => {
  const b = ev.target.closest?.(":is(#ship-info, #tde-caixa) :is([data-parla], [data-dialeg], [data-joc])"); if (!b) return;
  if (b.dataset.parla) tdParlaOpen(b.dataset.parla); else if (b.dataset.dialeg) tdDialegObri(b.dataset.dialeg);
  else { const id = b.dataset.joc; tdDialegObri(id); if (tdlg) { clearInterval(tdlg.t); TD_JOCS[tdlg.D.joc].comenca(); } }
});
