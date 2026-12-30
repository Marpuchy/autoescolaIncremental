// ===== ESTUDI: la finestra de diàlegs de l'Estació (26/12) =====
// Una caixa baix, amb retrat i lletra a lletra. Tocar: la frase sencera i, després, la següent. Qui calla, reacciona.
// Màquina d'estats (tdlg.estat): escriu → espera → (escriu… | tria | fi) → tancat. Els jocs (TD_JOCS) fan servir tdlgDiu i tdlgTria.
let tdlg = null; // { id, D, i, estat, text, k, parlen, post, fi, nous }
const TD_JOCS = {}; // nom → { nom, comenca() } (js/td/joc-set.js)
let tdlgUid = 0;

// el dibuix d'un personatge amb una cara; ocult: no li poses encara el canvi (dins de l'escena on passa)
function tdNpcSvg(w, cara, vb = "0 0 240 256", ocult = false) {
  if (w === "carme") return tdCarmeSvg(cara, vb); // (la dibuixa 36-carme.js)
  const A = tdRoba(w, TD_ESTACIO_ART[w], cara, ocult), [ulls, boca, oberta] = A.car[cara] || A.car.normal, c = A.canvi, x = c && ocult !== c.id && tdCanviFet(c.id) ? c.svg : "", k = `dl${++tdlgUid}-`;
  const cos = A.cos.replace("@@D@@", c?.darrere ? x : "").replace("@@U@@", ulls).replace("@@B@@", `<g class="dl-t">${boca}</g><g class="dl-o">${oberta}</g>`) + (c?.darrere ? "" : x);
  return `<svg viewBox="${vb}" aria-hidden="true">${cos.replace(/(\bid="|url\(#)/g, `$1${k}`)}</svg>`;
}
// (27/12) La sala no canvia: damunt només ix la caixa del text, i qui parla fa les cares allí on està (tdlgMunta). Si no és ací, les fa al retrat.
// Els dibuixos vius: a l'estació, el que porta data-viu (missions.js, tdNpcCasa); a les sales, el de #npc-<qui> o el de la cosa on s'amaga.
const tdlgEscena = () => document.querySelector(!$("ship").hidden ? "#ship-scene svg" : !$("td-lobby").hidden ? "#td-lobby-scene svg" : "#td-cap");
function tdlgMunta() { // busca els que parlen; qui ve de visita (o ix a ensenyar un canvi) es posa a la sala mentre dura
  const T = tdlg, { D } = T, S = tdlgEscena(); tdlgDesmunta(T); T.escena = S; T.viu = {}; T.posats = []; T.tapats = []; if (!S) return;
  const posa = (q, L) => { const [x, y, h] = L, a = h * 240 / 256, g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "dl-visita"); g.innerHTML = tdNpcAlLloc(q, L, `<svg data-viu="${q}" x="${x - a / 2}" y="${y - h}" width="${a}" height="${h}" viewBox="0 0 240 256"></svg>`); S.append(g); T.posats.push(g); return g.querySelector("[data-viu]"); };
  for (const q of D.qui) { const n = S.querySelector($("ship").hidden ? D.obj ? `.obj-${D.obj} svg` : `#npc-${q} svg` : `[data-viu="${q}"]`); if (n) T.viu[q] = n; }
  if (!$("ship").hidden) {
    const amo = D.qui.find(q => T.viu[q]), altres = D.qui.filter(q => !T.viu[q]);
    if (amo && D.canvi && TD_NPC_CANVI[amo]) { const g = T.viu[amo].closest(".npc-casa"); g.style.display = "none"; T.tapats.push(g); T.viu[amo] = posa(amo, TD_NPC_CANVI[amo]); }
    if (amo) for (const altre of altres) { const V = [...TD_NPC_VISITA[altre]]; if (altre === "filo") { V[1] -= 110; V[3] = true; } T.viu[altre] = posa(altre, V); } // (Filomena, sempre pel fil)
  }
  for (const n of Object.values(T.viu)) n.classList.add("dl-viu");
}
function tdlgDesmunta(T) { // tot com estava
  for (const [q, n] of Object.entries(T.viu || {})) if (n.isConnected) { n.classList.remove("dl-viu", "parla"); n.innerHTML = tdNpcDins(q, "fora"); }
  T.posats?.forEach(g => g.remove()); T.tapats?.forEach(g => { g.style.display = ""; });
}
// la caixa, baix; si ací taparia la cara de qui parla, dalt
function tdlgLloc() {
  if (!tdlg) return; const { el } = tdlg, B = tdlgQ(".dl-baix"); el.classList.remove("alta"); const c = B.getBoundingClientRect();
  el.classList.toggle("alta", Object.values(tdlg.viu).some(n => { const b = n.getBoundingClientRect(); return b.width && b.top + b.height * 0.7 > c.top && b.right > c.left + 40 && b.left < c.right - 40; }));
}
function tdDialegObri(id, meua = null) { // meua: una escena d'un sol ús (una ajuda), que no es guarda
  let D = meua || TD_DIALEGS[id]; if (D?.linF && tdA2Room() === "forestal") D = { ...D, lin: D.linF }; // (linF: el que li diu a Forestal)
  if (!D || tdlg || (!meua && !tdDialegObert(id)) || typeof TD_ESTACIO_ART === "undefined") return;
  const el = document.createElement("div"), dos = D.qui.length > 1; el.id = "td-dialeg"; el.className = dos ? "dos" : ""; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", `${D.qui.map(q => TD_NPCS[q].nom).join(", ")}: ${D.nom}`);
  el.innerHTML = `<div class="dl-avis" role="status"></div>
    <div class="dl-baix"><div class="dl-dalt"><button class="secondary small" data-dl="bota">Botar ⏭</button><button class="secondary small" data-dl="tanca" aria-label="Tancar">✕</button></div><div class="dl-ret"></div><div class="dl-nom"></div><div class="dl-txt" aria-hidden="true"></div><p class="cm-live" aria-live="polite"></p><div class="dl-ops"></div><button class="dl-seg" data-dl="seg" aria-label="Següent">▼</button></div>`;
  document.body.append(el);
  tdlg = { id, D, i: 0, el, estat: "escriu", back: document.activeElement, nous: [], calm: matchMedia("(prefers-reduced-motion: reduce)").matches };
  el.addEventListener("click", tdlgClic); addEventListener("keydown", tdlgTecla, true); addEventListener("resize", tdlgLloc);
  tdlgMunta(); tdlgLinia(0); tdlgLloc(); el.querySelector(".dl-seg").focus({ preventScroll: true });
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
  if (tdlg.escena !== tdlgEscena()) { tdlgMunta(); tdlgLloc(); } // (la sala s'ha tornat a pintar)
  const { D, el, fi, viu } = tdlg, oc = !!D.canvi && !fi && D.canvi, r = tdlgQ(".dl-ret"), dins = (n, q, c) => { if (n) n.innerHTML = tdNpcSvg(q, c, undefined, oc).replace(/^<svg[^>]*>|<\/svg>$/g, ""); };
  el.classList.toggle("dreta", D.qui.length > 1 && w === D.qui[1]); dins(viu[w], w, cara); for (const q of D.qui) if (q !== w) dins(viu[q], q, reac || "normal");
  r.innerHTML = tdNpcSvg(w, cara, w === "carme" ? "44 -14 152 181" : "54 14 132 157", oc); r.style.background = TD_ESTACIO_ART[w].fons[1]; tdlgQ(".dl-nom").textContent = TD_NPCS[w].nom;
  tdlg.parlen = [viu[w], r]; r.classList.remove("dl-pop"); void r.offsetWidth; r.classList.add("dl-pop");
}
const tdlgBoca = on => { for (const n of [...Object.values(tdlg.viu), tdlgQ(".dl-ret")]) n.classList.toggle("parla", on && tdlg.parlen.includes(n)); };
// ---- dir una frase; en acabar d'escriure-la es crida post (una tria) o es queda esperant
function tdlgDiu(w, cara, text, { reac = null, post = null, segueix = null } = {}) { // segueix: el que ve en tocar, una vegada llegida
  if (w === "baga") text = tdBagaParla(text); // (parla com pot: baga.js)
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
  const { D, id } = tdlg; if (!TD_DIALEGS[id]) return D.ultima?.();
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
  clearInterval(T.t); tdlg = null; removeEventListener("keydown", tdlgTecla, true); removeEventListener("resize", tdlgLloc); T.el.remove(); tdlgDesmunta(T);
  if (T.D.despres) return T.D.despres();
  if (T.primera && TD_NPCS[T.D.qui[0]]?.trobat === T.id) return tdNpcAcabatTrobar(T.D.qui[0]);
  if (T.back?.isConnected) T.back.focus?.();
}

// ---------------------------------------------------------------- qui coneixes, i el registre
const tdNpcConegut = w => !!tdMeu().npc.vist[TD_NPCS[w].trobat] && (!TD_NPCS[w].tard || !!tdMeu().npc.viu[w]); // l'has trobat, i us heu presentat
// la finestra: la de la nau o, si estàs en una sala, una a part (#tde-caixa)
function tdCaixa() {
  if (!$("ship").hidden) return $("ship-info");
  let c = $("tde-caixa"); if (!c) { c = document.createElement("div"); c.id = "tde-caixa"; document.body.append(c); c.addEventListener("click", ev => { if (ev.target === c || ev.target.closest('[data-shipinfo="close"]')) c.remove(); }); }
  return c;
}
// El registre (Marc, 26/12): els cors de tots i les escenes que ja has vist. En parlar amb algú no es veuen: els guarda Set, quan ja viu a l'estació
function tdRegistreOpen() {
  const box = tdCaixa(), W = tdNpcTots().filter(tdNpcConegut), esc = w => tdDialegsOberts(w).filter(id => tdDialegVist(id) && TD_DIALEGS[id].qui[0] === w);
  box.innerHTML = `<div class="td-card tde-card tde-reg" role="dialog" aria-label="El registre de Set"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button><h3>📋 El registre</h3>
    <div class="tde-llista">${W.map(w => `<section><div class="tde-qui"><i style="background:${TD_ESTACIO_ART[w].fons[1]}">${tdNpcSvg(w, tdCor(w) >= 5 ? "content" : "normal", TDE_CAP[w])}</i><div><h4>${TD_NPCS[w].nom}</h4>${tdCors(tdAmistat(w))}</div></div>
      ${esc(w).map(id => `<button class="tde-fila" data-dialeg="${id}"><span aria-hidden="true">💬</span><b>${TD_DIALEGS[id].nom}</b><small>${TD_DIALEGS[id].qui[1] ? `Amb ${TD_DIALEGS[id].qui.slice(1).map(q => TD_NPCS[q].nom).join(" i ")}` : "Tornar a vore-la"}</small></button>`).join("")}</section>`).join("")}</div>${tdPostalsLlista()}${tdEncLlista()}</div>`;
  box.hidden = false;
}
document.addEventListener("click", ev => {
  const b = ev.target.closest?.(":is(#ship-info, #tde-caixa) :is([data-parla], [data-dialeg])"); if (!b) return;
  if (b.dataset.parla) tdXarra(b.dataset.parla); else tdDialegObri(b.dataset.dialeg);
});
