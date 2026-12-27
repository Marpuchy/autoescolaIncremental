// ===== ESTUDI: la finestra de diàlegs de l'Estació (26/12) =====
// Una escena baix, amb retrat i lletra a lletra. Tocar: la frase sencera i, després, la següent. Qui calla s'enfosquix i reacciona.
// Màquina d'estats (tdlg.estat): escriu → espera → (escriu… | tria | fi) → tancat. Els jocs (TD_JOCS) fan servir tdlgDiu i tdlgTria.
let tdlg = null; // { id, D, i, estat, text, k, parlen, post, fi, nous }
const TD_JOCS = {}; // nom → { nom, comenca() } (js/td/joc-set.js)
let tdlgUid = 0;

// el dibuix d'un personatge amb una cara; ocult: no li poses encara el canvi (dins de l'escena on passa)
function tdNpcSvg(w, cara, vb = "0 0 240 256", ocult = false) {
  const A = tdRoba(w, TD_ESTACIO_ART[w], cara, ocult), [ulls, boca, oberta] = A.car[cara] || A.car.normal, c = A.canvi, x = c && ocult !== c.id && tdCanviFet(c.id) ? c.svg : "", k = `dl${++tdlgUid}-`;
  const cos = A.cos.replace("@@D@@", c?.darrere ? x : "").replace("@@U@@", ulls).replace("@@B@@", `<g class="dl-t">${boca}</g><g class="dl-o">${oberta}</g>`) + (c?.darrere ? "" : x);
  return `<svg viewBox="${vb}" aria-hidden="true">${cos.replace(/(\bid="|url\(#)/g, `$1${k}`)}</svg>`;
}
// el fons: el moll si ja està fet; si no, una comunicació per ràdio
// (a la sala on l'has trobat, la mateixa sala)
const tdlgFons = () => !$("td-lobby").hidden && $("ship").hidden ? tdSalaDarrere() : tdSalaNum(tdShipRoom) >= 0 && tdSalaOberta(tdSalaNum(tdShipRoom)) ? tdSalaDibuix(tdSalaNum(tdShipRoom)) : tdPecaTe(0) && typeof TD_ESTACIO_SALES !== "undefined" ? tdSalaDibuix(0)
  : `<rect width="1600" height="900" fill="#0d1230"/><path d="${Array.from({ length: 60 }, (_, i) => `M0 ${i * 15}H1600`).join("")}" stroke="#1a2350" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<circle class="dl-ona" style="--i:${i}" cx="800" cy="430" r="430" fill="none" stroke="#7ff6ff" stroke-width="5"/>`).join("")}<path d="M0 700Q800 660 1600 700V900H0Z" fill="#161c44"/>`;

// (26/12) Si qui parla és ací, la conversa passa allí on està: la càmera s'acosta al seu lloc de la sala i el que es mou és el del dibuix. Torna
// { svg, caixa: [x0, y0, x1, y1] } o null (per ràdio, o si no és ací: el fons i el personatge gran de sempre)
const tdlgViu = (q, x, y, w, h, vb = "0 0 240 256") => `<svg class="dl-viu ${q}" x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}"></svg>`;
function tdlgEscena(D, id) {
  const i = tdSalaNum(tdShipRoom), Q = D.qui, terra = c => `<linearGradient id="dl-terra" x2="0" y2="1"><stop stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}"/></linearGradient><rect x="-1600" y="800" width="4800" height="100" fill="url(#dl-terra)"/><rect x="-1600" y="899" width="4800" height="1300" fill="${c}"/>`;
  if (!$("ship").hidden && i >= 0 && tdSalaOberta(i)) { // a l'estació: a la sala d'algun dels que parlen
    const w = TD_ESTACIO[i].viu, k = Q.indexOf(w); if (k < 0 || !tdNpcViu(w) || tdNpcIdo(w) || !TD_NPC_CASA[w]) return null;
    const lloc = D.canvi && TD_NPC_CANVI[w] || TD_NPC_PARLA[w] || TD_NPC_CASA[w], cx = [], R = tdSalaEstacio(i), on = R.layers.findIndex(l => l.spot === `npc:${w}`);
    const gent = (q, L) => { const [x, y, h] = L, a = h * 240 / 256; cx.push([x - a / 2, y - h, x + a / 2, L === TD_NPC_CASA.tofol ? 650 : y]); return tdNpcAlLloc(q, L, tdlgViu("ab"[Q.indexOf(q)], x - a / 2, y - h, a, h)); };
    const amo = gent(w, lloc), altre = Q[1 - k], V = altre && [...TD_NPC_VISITA[w]]; if (altre === "filo") { V[1] -= 110; V[3] = true; } // (Filomena, sempre pel fil)
    const L = R.layers.map((l, j) => j !== on ? l.svg : lloc === TD_NPC_CASA[w] ? amo : ""); if (lloc !== TD_NPC_CASA[w]) L.push(amo); if (altre) L.push(gent(altre, V));
    return { svg: `<defs>${R.defs}</defs>${L.join("")}`, caixa: cx };
  }
  const w = Q[0]; if ($("td-lobby").hidden || !$("ship").hidden || Q.length > 1) return null;
  if (D.obj && TD_OBJ_LLOC[D.obj]) { const [x, y, s] = TD_OBJ_LLOC[D.obj]; return { svg: tdSalaDarrere() + tdObjDibuix(D.obj, tdlgViu("a", -120, -256, 240, 256)) + terra("#070b18"), caixa: [[x - 120 * s, y - 256 * s, x + 120 * s, y]] }; }
  const L = TD_NPC_LLOC[w]; if (!L || L.sala !== tdRoom || !tdNpcPosat(w)) return null; // al seu amagatall
  const [x, y, a, b] = L.hit; return { svg: tdSalaDarrere() + L.dibuix("fora").replace(/<svg (x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" viewBox="[^"]*")>[\s\S]*?<\/svg>/, '<svg class="dl-viu a" $1></svg>') + terra("#070b18"), caixa: [[x, y, x + a, y + b]] };
}
// la càmera: que hi càpien els que parlen, damunt de la caixa del text
function tdlgCamara() {
  const C = tdlg?.caixa, S = C && tdlgQ(".dl-fons"); if (!S) return; const W = innerWidth, H = innerHeight, baix = Math.max(120, tdlgQ(".dl-baix").offsetHeight + 34), dalt = 62, lliure = H - baix - dalt;
  const x0 = Math.min(...C.map(c => c[0])), y0 = Math.min(...C.map(c => c[1])), x1 = Math.max(...C.map(c => c[2])), y1 = Math.max(...C.map(c => c[3])), alt = Math.max(...C.map(c => c[3] - c[1]));
  const s = Math.max(W / 1600, Math.min(lliure / (y1 - y0), (W - 20) / (x1 - x0), Math.min(400, lliure) / alt)), w = W / s, h = H / s;
  const x = Math.max(0, Math.min(1600 - w, (x0 + x1) / 2 - w / 2)), y = Math.max(0, y1 + baix / s - h); // (els peus, just damunt de la caixa del text)
  S.setAttribute("viewBox", `${x.toFixed(1)} ${Math.min(y, y0 - dalt / s).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
}
function tdDialegObri(id, meua = null) { // meua: una escena d'un sol ús (una ajuda), que no es guarda
  let D = meua || TD_DIALEGS[id]; if (D?.linF && tdA2Room() === "forestal") D = { ...D, lin: D.linF }; // (linF: el que li diu a Forestal)
  if (!D || tdlg || (!meua && !tdDialegObert(id)) || typeof TD_ESTACIO_ART === "undefined") return;
  const el = document.createElement("div"), dos = D.qui.length > 1; el.id = "td-dialeg"; el.className = dos ? "dos" : ""; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", `${D.qui.map(q => TD_NPCS[q].nom).join(" i ")}: ${D.nom}`);
  const E = tdlgEscena(D, id); if (E) el.classList.add("casa");
  el.innerHTML = `<svg class="dl-fons" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${E ? E.svg : tdlgFons()}</svg>${E ? "" : '<div class="dl-cos a"></div><div class="dl-cos b"></div>'}<div class="dl-avis" role="status"></div>
    <div class="dl-dalt"><button class="secondary small" data-dl="bota">Botar ⏭</button><button class="secondary small" data-dl="tanca" aria-label="Tancar">✕</button></div>
    <div class="dl-baix"><div class="dl-ret"></div><div class="dl-nom"></div><div class="dl-txt" aria-hidden="true"></div><p class="cm-live" aria-live="polite"></p><div class="dl-ops"></div><button class="dl-seg" data-dl="seg" aria-label="Següent">▼</button></div>`;
  document.body.append(el);
  tdlg = { id, D, i: 0, el, caixa: E?.caixa, estat: "escriu", back: document.activeElement, nous: [], calm: matchMedia("(prefers-reduced-motion: reduce)").matches };
  el.addEventListener("click", tdlgClic); addEventListener("keydown", tdlgTecla, true); addEventListener("resize", tdlgCamara);
  tdlgCamara(); tdlgLinia(0); el.querySelector(".dl-seg").focus({ preventScroll: true });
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
  const { D, el, fi } = tdlg, dos = D.qui.length > 1, seg = dos && w === D.qui[1], oc = !!D.canvi && !fi && D.canvi, [A, B] = seg ? [".b", ".a"] : [".a", ".b"], a = tdlgQ(`:is(.dl-cos, .dl-viu)${A}`), b = tdlgQ(`:is(.dl-cos, .dl-viu)${B}`), dins = n => n?.matches(".dl-viu") ? t => t.replace(/^<svg[^>]*>|<\/svg>$/g, "") : t => t, r = tdlgQ(".dl-ret");
  el.classList.toggle("dreta", seg);
  a.innerHTML = dins(a)(tdNpcSvg(w, cara, undefined, oc)); if (dos) b.innerHTML = dins(b)(tdNpcSvg(D.qui[seg ? 0 : 1], reac || "normal", undefined, oc));
  a.classList.remove("calla"); b?.classList.toggle("calla", dos);
  r.innerHTML = tdNpcSvg(w, cara, "54 14 132 157", oc); r.style.background = TD_ESTACIO_ART[w].fons[1]; tdlgQ(".dl-nom").textContent = TD_NPCS[w].nom;
  tdlg.parlen = [a, r]; for (const n of tdlg.parlen) { n.classList.remove("dl-pop"); void n.offsetWidth; n.classList.add("dl-pop"); }
}
const tdlgBoca = on => { for (const n of tdlg.el.querySelectorAll(".dl-cos, .dl-viu, .dl-ret")) n.classList.toggle("parla", on && tdlg.parlen.includes(n)); };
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
  clearInterval(T.t); tdlg = null; removeEventListener("keydown", tdlgTecla, true); removeEventListener("resize", tdlgCamara); T.el.remove();
  if (T.D.despres) return T.D.despres();
  if (T.primera && TD_NPCS[T.D.qui[0]]?.trobat === T.id) return tdNpcAcabatTrobar(T.D.qui[0]);
  if (T.back?.isConnected) T.back.focus?.();
}

// ---------------------------------------------------------------- qui coneixes, i el registre
const tdNpcConegut = w => !!tdMeu().npc.vist[TD_NPCS[w].trobat]; // l'has trobat, i us heu presentat
// la finestra: la de la nau o, si estàs en una sala, una a part (#tde-caixa)
function tdCaixa() {
  if (!$("ship").hidden) return $("ship-info");
  let c = $("tde-caixa"); if (!c) { c = document.createElement("div"); c.id = "tde-caixa"; document.body.append(c); c.addEventListener("click", ev => { if (ev.target === c || ev.target.closest('[data-shipinfo="close"]')) c.remove(); }); }
  return c;
}
// El registre (Marc, 26/12): els cors de tots i les escenes que ja has vist. En parlar amb algú no es veuen: els guarda Set, quan ja viu a l'estació
function tdRegistreOpen() {
  const box = tdCaixa(), W = Object.keys(TD_NPCS).filter(tdNpcConegut), esc = w => tdDialegsOberts(w).filter(id => (tdDialegVist(id) || TD_DIALEGS[id].qui.some(tdNpcIdo)) && TD_DIALEGS[id].qui[0] === w); // (les que van quedar per vore amb qui ja no hi és, també)
  box.innerHTML = `<div class="td-card tde-card tde-reg" role="dialog" aria-label="El registre de Set"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button><h3>📋 El registre</h3>
    <div class="tde-llista">${W.map(w => `<section><div class="tde-qui"><i style="background:${TD_ESTACIO_ART[w].fons[1]}">${tdNpcSvg(w, tdCor(w) >= 5 ? "content" : "normal", TDE_CAP[w])}</i><div><h4>${TD_NPCS[w].nom}</h4>${tdCors(tdAmistat(w))}</div></div>
      ${esc(w).map(id => `<button class="tde-fila" data-dialeg="${id}"><span aria-hidden="true">💬</span><b>${TD_DIALEGS[id].nom}</b><small>${TD_DIALEGS[id].qui[1] ? `Amb ${TD_NPCS[TD_DIALEGS[id].qui[1]].nom}` : "Tornar a vore-la"}</small></button>`).join("")}</section>`).join("")}</div>${tdPostalsLlista()}${tdEncLlista()}</div>`;
  box.hidden = false;
}
document.addEventListener("click", ev => {
  const b = ev.target.closest?.(":is(#ship-info, #tde-caixa) :is([data-parla], [data-dialeg])"); if (!b) return;
  if (b.dataset.parla) tdXarra(b.dataset.parla); else tdDialegObri(b.dataset.dialeg);
});
