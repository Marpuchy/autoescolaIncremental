// ===== ESTUDI: SALA (lobby) =====
// Sala arcana dibuixada (tools/sala-estudi.js → js/data/td-lobby-art.js). Cada objecte obri una finestreta:
//   altar → invocar · escriptori → apuntar l'estudi · grimori → criatures (nivells, equip) · faristol → bestiari
//   portal → mons · cristall → millores · estudiant → artefactes · porta → habitació
// Mentre s'està ací (o en combat), l'autoescola està parada.
const tdLobbyOpen = () => !$("td-lobby").hidden;
const tdFields = () => tdFieldsOf(tdRoom); // camps de la sala on s'està
const tdOpen = () => tdLobbyOpen() || tdBattleOpen();
let tdSubj = "alg";       // camp triat als panells
let tdClass = {};         // assignatura triada dins de cada camp (prestatgeria d'estudi)

// Dues sales amb els mateixos punts: Informàtica (sala arcana, tools/sala-estudi.js) i Forestal (l'interior d'un
// arbre, tools/sala-forestal.js). Cada sala només mostra els seus camps (tdFields), el seu equip i els seus mons.
let tdRoom = "informatic";
const TD_ROOMS = {
  informatic: { art: () => TD_LOBBY_ART, title: "📚 Sala d'estudi · Informàtica", label: "Sala d'estudi d'Informàtica" },
  forestal:   { art: () => TD_FOREST_ART, title: "🌳 Sala del bosc · Forestal", label: "Sala del bosc de Forestal" },
  // acte 2: l'Abisme (de moment, amb el dibuix de la sala base; les sales noves venen després)
  abi:        { art: () => TD_ABYSS_I_ART, title: "🌊 Estació del Silenci · Informàtica", label: "L'estació de cables de l'Abisme" },
  abf:        { art: () => TD_ABYSS_F_ART || TD_FOREST_ART, title: "🌊 Cúpula de kelp · Forestal", label: "La cúpula de kelp de l'Abisme" },
  // planeta 3: la Metròpoli (tools/sala-metropoli.js)
  mti:        { art: () => TD_METRO_I_ART, title: "🏙️ El gratacel · Informàtica", label: "La sala de control del gratacel" },
  mtf:        { art: () => TD_METRO_F_ART, title: "🏙️ El parc · Forestal", label: "El parc abandonat de la Metròpoli" },
  // planeta 4: la Glacera (tools/sala-glacera.js)
  gli:        { art: () => TD_GLAC_I_ART, title: "❄️ L'arxiu polar · Informàtica", label: "L'arxiu polar, dins del gel de la Glacera" },
  glf:        { art: () => TD_GLAC_F_ART, title: "❄️ La taigà · Forestal", label: "La cabana de la taigà de la Glacera" },
};
// L'art de l'acte 2 (sales de l'Abisme i la nau, ~345 KB) ja no es carrega amb la pàgina: es demana en segon pla poc
// després d'obrir-la i, si s'hi entra abans, s'espera a tindre'l (tdOpenLobby, tdShipGo)
let tdAct2Promise = null;
const tdAct2Ready = () => typeof TD_ABYSS_I_ART !== "undefined" && typeof SHIP_ART !== "undefined" && typeof TD_METRO_I_ART !== "undefined"
  && (!tdGlacOn() || typeof TD_GLAC_I_ART !== "undefined") && (!tdForjaOn() || typeof TD_FORJA_I_ART !== "undefined") && (!tdEstacioOn() || (typeof TD_ESTACIO_ART !== "undefined" && typeof TD_ESTACIO_SALES !== "undefined" && "baga" in TD_ESTACIO_ART)); // (la Glacera, mentre no estiga oberta, ni es descarrega)
function tdAct2Load() {
  return tdAct2Promise ||= Promise.all(["js/data/td-abyss-art.js", "js/data/ship-art.js", "js/data/td-metro-art.js", ...(tdGlacOn() ? ["js/data/td-glacera-art.js"] : []), ...(tdForjaOn() ? ["js/data/td-forja-art.js"] : []), ...(tdEstacioOn() ? ["js/data/td-estacio-art.js", "js/data/td-estacio-sales-art.js", "js/data/td-baga-art.js"] : [])].map(src => new Promise((ok, ko) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { tdAct2Promise = null; ko(); }; document.head.appendChild(s); }))).then(() => { tdBagaDibuix(); tdCarmeDibuix(); });
}
addEventListener("load", () => setTimeout(() => tdAct2Load().catch(() => {}), 1500));

function tdOpenLobby(room = tdRoom) {
  if (TD_MODE_PLANET[room] && !tdAct2Ready()) { tdAct2Load().then(() => tdOpenLobby(room), () => toast("⚠️ No s'ha pogut carregar l'Abisme: torna-ho a provar", "bad")); return; }
  if (tdMatriuBack && room === "informatic") { tdMatriuBack = false; setTimeout(() => toast("🎓 S'ha arreglat l'error de la Matriu inversa: ja la tens (i les còpies del Vector, en punts d'estrella)", "good"), 600); }
  if (typeof roomOpen === "function" && roomOpen()) closeRoom();
  tdRoom = TD_ROOMS[room] ? room : "informatic";
  if (td.a2 && !cloudVisita(tdBase(tdRoom)) && typeof tdA2Open === "function" && tdA2Open()) { const pl = tdPlanetOf(tdRoom); if (td.a2.last !== pl) { td.a2.last = pl; tdSave(); } } // (l'últim planeta on has estat)
  tdMhApply();
  if (typeof tdA2Gem === "function" && tdA2Gem(tdRoom)) setTimeout(() => toast(`💎 Tens la ${tdA2GemOf(tdRoom).name}: porta-la a l'altar (Fusió) per a imbuir la teua Matrícula`), 600);
  setPlace("td-" + tdRoom + (tdFromShip ? "@nau" : "")); // (@nau: s'hi ha entrat des de la nau, i s'hi torna)
  $("btn-td-home").textContent = TD_MODE_PLANET[tdRoom] && typeof tdA2Open === "function" && tdA2Open() ? `${tdPlanetIcon(TD_MODE_PLANET[tdRoom])} Vestíbul` : tdFromShip || (typeof tdA2Home === "function" && tdA2Home() && !tdOnEarth) ? "🚀 La nau" : "🏠 Habitació"; // on et porta en eixir
  const sb = document.querySelector('#td-lobby [data-td="student"]'); // icona de l'estudiant: ajolot (Marc) o granoteta (Alba)
  if (sb?.firstChild) sb.firstChild.textContent = tdBase(tdRoom) === "forestal" ? "🐸" : "🎓";
  const settle = () => {
    if (!tdFields().includes(tdSubj)) tdSubj = tdFields()[0];
    tdUseRoomArtifacts(tdBase(tdRoom));
    tdUseRoomUpgrades(tdRoom); // cada sala, el seu cristall (també les de l'Abisme)
    if (tdViewingOf) return;
    if (!TD_MODE_BASE[tdRoom] && tdStartRoom(tdRoom)) toast(`🎁 Benvinguda: dues criatures i 5 pergamins de cada camp`, "good");
  };
  if (!cloudVisita(tdBase(tdRoom))) settle(); // (24/12: abans, en visitar l'altra sala, primer s'hi col·locava la partida de qui mira)
  cloudTdEnter(tdBase(tdRoom)).then(() => { settle(); cloudVisitBanner(); if (tdLobbyOpen()) tdRenderLobby(); return Promise.all([tdShareFetch(), typeof cloudMail === "function" && cloudMail()]); }).then(() => tdMailboxFlag());
  $("td-lobby").hidden = false;
  $("td-lobby").classList.toggle("forest", tdBase(tdRoom) === "forestal");
  $("td-lobby").classList.toggle("abyss", TD_MODE_PLANET[tdRoom] === "abisme");
  $("td-lobby").classList.toggle("glac", TD_MODE_PLANET[tdRoom] === "glacera");
  $("td-lobby").classList.toggle("metro", TD_MODE_PLANET[tdRoom] === "metropoli");
  $("td-lobby-top").querySelector("h2").textContent = TD_ROOMS[tdRoom].title;
  document.body.classList.add("td-open");
  tdRenderLobby();
}
// (20/12) les sales a on es pot anar des d'una sala: les de la teua línia (Marc, Informàtica; Alba, Forestal) de la Terra
// i dels planetes on ja has arribat; en proves, totes les de tots els planetes
function tdRoomsList() {
  const test = typeof tdA2Test === "function" && tdA2Test(), base = !tdViewingOf && typeof tdA2Room === "function" ? tdA2Room() : tdBase(tdRoom);
  if (tdViewingOf) return ["terra", ...Object.keys(TD_A2_PLANETS)].map(pl => ({ pl, room: pl === "terra" ? base : TD_A2_PLANETS[pl].rooms[base] })).filter(({ pl, room }) => TD_ROOMS[room] && (pl === "terra" || (tdA2Arrived(pl, base) && (pl !== "glacera" || tdGlacOn())))); // (de visita: les sales on ha arribat l'altra persona)
  const lines = test ? ["informatic", "forestal"] : [base], out = [];
  for (const pl of ["terra", ...Object.keys(TD_A2_PLANETS)]) for (const l of lines) {
    const r = pl === "terra" ? l : TD_A2_PLANETS[pl].rooms[l];
    if (!TD_ROOMS[r] || (pl !== "terra" && !test && !(typeof tdA2Unlocked === "function" && tdA2Unlocked(pl) && tdA2Arrived(pl, l)))) continue;
    out.push({ room: r, pl });
  }
  return out;
}
const tdRoomsPopHtml = () => `<b>🧭 Anar a…</b>${tdRoomsList().map(({ room, pl }) => `<button data-room="${room}" ${room === tdRoom ? 'class="on" aria-current="true"' : ""}>${tdPlanetIcon(pl)} ${TD_ROOMS[room].title.replace(/^\S+\s/, "")}</button>`).join("")}`;
function tdCloseLobby() {
  tdClosePanel();
  cloudTdLeave(); cloudVisitBanner(); // en eixir de la sala, s'acaba la visita
  $("td-lobby").hidden = true;
  document.body.classList.remove("td-open");
}

// Què hi ha nou o per fer (s'il·lumina un poc el punt i el seu botó). Només el grimori (criatures que encara no has
// mirat, estreles per pujar), l'altar (pergamins, fusions, la gemma) i el correu
function tdNewsFor(spot) {
  if (tdViewingOf) return false;
  const mine = id => td.owned[id] && (tdModeOf(id) === tdRoom || (TD_MODE_BASE[tdRoom] && typeof tdA2Carry === "function" && id === tdA2Carry(tdBase(tdRoom))));
  switch (spot) {
    case "grimori": return Object.keys(td.owned).some(id => mine(id) && ((!td.seenDef?.[id] && !tdForgedInto(id)) || (() => { const n = tdNextStar(id); return n && n.have >= n.need && td.saber >= tdAscendCost(id); })()));
    case "gacha": return tdFields().some(s => td.pergamins[s] > 0) || Object.keys(TD_FORGE).some(k => tdModeOf(k) === tdRoom && tdCanForge(k)) || (typeof tdA2Gem === "function" && tdA2Gem(tdRoom));
    case "mail": return !!tdMailNews();
    // en acabar el món 6, la porta de la sala de la Terra brilla fins que eixes de la Terra (per la finestra de l'habitació)
    case "exit": return !TD_MODE_BASE[tdRoom] && typeof tdA2Open === "function" && tdA2Open() && !tdA2Carry(tdBase(tdRoom));
  }
  return false;
}
const TD_SOFT = '<filter id="pv-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>'; // l'ombra suau davall dels mobles
function tdRenderLobby() {
  tdComicCheck(); tdPrimAvis(); // (un Cor nou: el còmic de com l'heu recuperat; js/td/comic.js)
  const student = tdStudentSvg(td.equipped, `x="0" y="0" width="100" height="105"`);
  // el cristall de la sala és el mateix que el de la finestra de millores: s'encén igual
  const ups = Object.keys(TD_UPGRADES), frac = ups.reduce((a, id) => a + td.upgrades[id], 0) / ups.reduce((a, id) => a + tdUpMax(id), 0);
  const crystal = (tdBase(tdRoom) === "forestal" ? tdJadeSvg : tdCrystalSvg)(frac).replace("<svg ", `<svg x="-42" y="-64" width="84" height="114" `);
  const spots = [];
  const ART = tdPrimArt(TD_ROOMS[tdRoom].art()); // (la Glacera reviu amb els dies: primavera.js)
  const layers = tdSalaLlum(tdRoom, ART.layers).map(l => {
    let svg = l.svg.replace("%STUDENT%", student).replace("%CRYSTAL%", crystal);
    if (!l.spot) return svg;
    if (l.portal) svg = svg.replace('<ellipse class="sl-portal-fill"', m => tdPortalLive(l.portal) + m); // el combat en marxa, darrere del vidre del portal (als planetes el marc és opac: si va davant de tot, el tapa)
    const [x, y, w, h] = l.hit;
    spots.push([w * h, `<rect class="hub-hit" data-td="${l.spot}" tabindex="0" role="button" aria-label="${l.title}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"></rect>`]);
    // la bústia (dibuixada en perspectiva amb la sala): la bandereta s'alça si hi ha alguna cosa nova
    if (l.spot === "mail") return `<g class="hub-art td-art td-mailbox${tdMailNews() ? " has-news td-news" : ""}" id="td-mailbox" data-spot="mail">${svg}</g>`;
    return `<g class="hub-art td-art${tdNewsFor(l.spot) ? " td-news" : ""}" id="td-art-${l.spot}" data-spot="${l.spot}">${svg}</g>`;
  }).join("");
  document.querySelectorAll("#td-lobby [data-td]").forEach(b => { if (b.tagName === "BUTTON") b.classList.toggle("td-news", tdNewsFor(b.dataset.td)); }); // (la fila de botons del mòbil)
  $("td-lobby-scene").innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="${TD_ROOMS[tdRoom].label}">${(`<defs>${ART.defs}${ART.defs.includes('"pv-soft"') ? "" : TD_SOFT}</defs>${layers}`).replaceAll("pv-soft", "tl-soft")}${spots.sort((x, y) => y[0] - x[0]).map(x => x[1]).join("")}${tdNpcSala(tdRoom)}${tdEggsSvg(tdRoom)}</svg>`; hubFit($("td-lobby-scene"), tdRoom); tdNotesBadge(); // les zones menudes, damunt (pv-soft: l'habitació, amagada, en té un altre amb el mateix nom)
  tdLobbyHud();
}
// Dins del portal es veu el combat que continua sol: una còpia del joc (#tdb-play-snap, que es refà quan es pinta el
// portal, 6 vegades per segon), retallada per l'el·lipse. Abans era un <use> del joc en viu: cada canvi del combat (60
// per segon) obligava a tornar a copiar-lo tot i la sala anava a 900 ms de CPU per segon.
function tdPortalLive([cx, cy, rx, ry]) {
  const on = tdb?.idle && tdb.world.mode === tdRoom && $("tdb-root");
  document.getElementById("td-lobby-scene")?.classList.toggle("portal-live", !!on);
  if (!on) return "";
  tdbPortalSnap();
  const vb = $("tdb-svg").getAttribute("viewBox").split(" ").map(Number);
  const k = Math.max(2 * rx / vb[2], 2 * ry / vb[3]) * 1.05; // omplir l'el·lipse
  // sense el fons del combat (pesa molt): només el camí, i damunt el joc (#tdb-play), que es pinta poques vegades per segon
  const paths = tdbWorldPaths(tdb.world).map(p => `<polyline points="${p.map(q => (tdb.portrait ? [900 - q[1], q[0]] : q).join(",")).join(" ")}" fill="none" stroke="${tdBase(tdRoom) === "forestal" ? "#4a3824" : "#24304e"}" stroke-width="80" stroke-linejoin="round" stroke-linecap="round"/>`).join("");
  return `<defs><clipPath id="td-portal-clip"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>
    <g class="td-portal-live" clip-path="url(#td-portal-clip)"><rect x="${cx - rx}" y="${cy - ry}" width="${2 * rx}" height="${2 * ry}" fill="${tdBase(tdRoom) === "forestal" ? "#0c140c" : "#0b0e14"}"/>
      <g transform="translate(${cx} ${cy}) scale(${k.toFixed(4)}) translate(${-(vb[0] + vb[2] / 2)} ${-(vb[1] + vb[3] / 2)})">${paths}<use href="#tdb-play-snap"/></g></g>`;
}
function tdLobbyHud() {
  $("td-saber").textContent = fmtNum(Math.floor(td.saber));
  const P = TD_POINTS[tdBase(tdRoom)], pts = td.stelles[tdBase(tdRoom)] || 0;
  $("td-perg").innerHTML = tdFields().map(s => `<span title="Pergamins de ${TD_SUBJECTS[s].name}">${tdScrollSvg(s)} <strong>${td.pergamins[s]}</strong></span>`).join("") +
    (pts ? `<span title="${P.name}: compren còpies al grimori">${P.icon} <strong>${pts}</strong></span>` : "");
}

// ---------------------------------------------------------------- finestretes
const TD_PANELS = {
  gacha: "🔮 Altar d'invocació", study: "📚 Prestatgeria d'estudi", grimori: "📖 Grimori", bestiary: "👾 Bestiari",
  worlds: "🌀 Portal dels mons", upgrades: "💎 Cristall", student: "🎓 Estudiant", mail: "✉️ Correu", record: "📒 Registre d'estudi",
};
// al bosc, alguns punts tenen un altre nom
const TD_PANELS_FOREST = { record: "📒 Quadern de camp", student: "🐸 Estudiant", upgrades: "🟢 Jade", gacha: "🌱 Altar d'invocació", worlds: "🌳 Portal dels mons" };
function tdSpot(name) {
  if (name.startsWith("obj:")) return tdObjToca(name.slice(4)); // una cosa d'una missió
  if (name.startsWith("npc:")) return tdNpcToca(name.slice(4)); // algú de l'Estació, amagat (js/td/nivells.js)
  if (name === "exit") { const r = tdRoom; tdCloseLobby(); tdLeaveRoom(r); return; } // on s'havia entrat: la nau o l'habitació
  if (name === "reset") { if (tdViewingOf) { toast("👀 És la partida de l'altra persona: no es pot reiniciar", "bad"); return; } tdAskRestart(); return; }
  $("td-card").dataset.panel = name;
  if (name === "mail") Promise.all([tdShareFetch(true), typeof cloudMail === "function" && cloudMail(true)]).then(() => { if ($("td-card").dataset.panel === "mail" && !$("td-dialog").hidden) tdRenderPanel(); }); // el correu, sempre al dia
  if (name === "grimori" || name === "bestiary") tdBook = { tab: name === "grimori" ? tdSubj : "best", page: 0 };
  $("td-card-title").textContent = (tdBase(tdRoom) === "forestal" && TD_PANELS_FOREST[name]) || TD_PANELS[name];
  $("td-dialog").hidden = false;
  tdRenderPanel();
  $("td-card-close").focus();
}
function tdClosePanel() { $("td-dialog").hidden = true; if (typeof tdLobbyOpen === "function" && tdLobbyOpen()) tdRenderLobby(); } // (que s'apague el que ja s'ha vist)
function tdRenderPanel() {
  tdMhApply(); // (la forma de la Matrícula de la Terra, si som a l'Abisme)
  const name = $("td-card").dataset.panel;
  const body = $("td-card-body");
  const html = ({ gacha: tdGachaHtml, study: tdStudyHtml, grimori: tdGrimoriHtml, bestiary: tdBestiaryHtml,
    worlds: tdWorldsHtml, upgrades: tdUpgradesHtml, student: tdStudentHtml, mail: tdMailHtml, record: tdRecordHtml })[name]();
  // si la pàgina continua sent la mateixa criatura (p. ex. en comprar una còpia o pujar de nivell), el combat de
  // demostració no es toca: es canvia tot lo altre i l'iframe segueix on estava, sense tornar a començar
  const live = body.querySelector("iframe.tdbook-arena"), src = live?.getAttribute("src");
  if (live && html.includes(`src="${src}"`) && !body.querySelector(".tdbook-spread[data-turning]")) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    tmp.querySelector(`iframe.tdbook-arena`)?.remove();
    const swap = sel => { const a = body.querySelector(sel), b = tmp.querySelector(sel); if (a && b) a.replaceWith(b); };
    // (08/12) i sense moure's de lloc: es guarda on estava cada tros amb barra de desplaçament i s'hi torna després
    const scr = [body, ...body.querySelectorAll(".tdbook-page, .tdbook-spread")].map(n => [n.className, n.scrollTop]);
    for (const sel of [".tdbook-tabs", ".tdbook-head", ".tdbook-page.right", ".tdbook-nav"]) swap(sel);
    for (const [cls, top] of scr) { const n = cls === body.className ? body : body.querySelector("." + cls.trim().split(/\s+/).join(".")); if (n) n.scrollTop = top; }
  } else body.innerHTML = html;
  tdVisitaMarca();
  tdArenaWatch();
  tdLobbyHud();
}
// (24/12, Marc) De visita a la sala de l'altra persona només es mira: es poden obrir les finestres, passar pàgines i canviar de pestanya. La
// resta de botons (tirades, nivells, equip, mons, correu, apunts…) es veuen apagats i no fan res. Llista del que SÍ que es pot: tot el que
// s'hi afija de nou queda bloquejat mentre no es pose ací
const TD_VISITA_OK = ["atab", "forgesel", "mtab", "subj", "bktab", "bk", "goto", "filter", "tsort", "go", "recbook", "recx", "eslot", "looktab", "mailopen"];
const tdVisitaOk = b => Object.keys(b.dataset).length > 0 && Object.keys(b.dataset).filter(k => k !== "field").every(k => TD_VISITA_OK.includes(k));
const tdVisitaNo = () => toast(`👀 És la partida ${tdViewingOf ? cloudDe(tdViewingOf) : "de l'altra persona"}: només es pot mirar`, "info");
function tdVisitaMarca() {
  if (!tdViewingOf) return; const body = $("td-card-body");
  for (const b of body.querySelectorAll("button")) if (!tdVisitaOk(b) && !b.disabled) { b.classList.add("vis-no"); b.setAttribute("aria-disabled", "true"); }
  for (const i of body.querySelectorAll("input, select, textarea")) i.disabled = true;
}
// La demostració del grimori avisa quan ha arrancat (tddemo.html fa postMessage). Si acaba de carregar i no avisa, és que té
// fitxers vells a la memòria del navegador (22/12: després d'una actualització, les criatures noves es quedaven en negre):
// es tornen a baixar tots i es recarrega. Si no acaba de carregar en 12 s, també (dues vegades com a molt)
const tdArenaOk = new WeakSet(), tdArenaSeen = new WeakSet();
addEventListener("message", ev => { if (!ev.data?.tdDemo) return; for (const f of document.querySelectorAll("iframe.tdbook-arena")) if (f.contentWindow === ev.source) { tdArenaOk.add(f); f.classList.add("ready"); } });
async function tdArenaFresh() {
  if (!location.protocol.startsWith("http")) return; // (obert des del disc no hi ha memòria cau)
  try {
    const page = await (await fetch("tddemo.html", { cache: "reload" })).text();
    const files = [...new DOMParser().parseFromString(page, "text/html").querySelectorAll("script[src], link[rel=stylesheet]")].map(n => n.getAttribute("src") || n.getAttribute("href"));
    await Promise.all(files.map(u => fetch(u, { cache: "reload" }).then(r => r.arrayBuffer())));
  } catch { /* sense connexió: es recarrega igual */ }
}
function tdArenaWatch() {
  for (const f of document.querySelectorAll("iframe.tdbook-arena")) {
    if (tdArenaSeen.has(f)) continue; tdArenaSeen.add(f);
    f.classList.remove("ready"); // (un iframe acabat de posar sempre torna a començar)
    let tries = 0, timer = 0;
    const bad = async () => {
      if (!f.isConnected || tdArenaOk.has(f) || tries >= 2) return;
      tries++; clearTimeout(timer);
      await tdArenaFresh();
      if (!f.isConnected || tdArenaOk.has(f)) return;
      f.src = f.getAttribute("src"); timer = setTimeout(bad, 12000);
    };
    f.addEventListener("load", () => { clearTimeout(timer); timer = setTimeout(bad, 1000); });
    timer = setTimeout(bad, 12000);
  }
}
const tdSubjTabs = () => `<div class="td-tabs">${tdFields().map(s => [s, TD_SUBJECTS[s]]).map(([s, d]) =>
  `<button class="td-tab s-${s}${tdSubj === s ? " on" : ""}" data-subj="${s}" title="${d.name}">${d.icon} ${d.mini ? `<span class="llarg">${d.short}</span><span class="curt">${d.mini}</span>` : `<span>${d.short}</span>`}</button>`).join("")}</div>`;
const tdStarStr = n => `<span class="td-stars">${"★".repeat(n)}<span class="off">${"★".repeat(5 - n)}</span></span>`;

// Llista de quines assignatures va a cada camp (a la dreta de la prestatgeria), perquè se sàpia on apuntar cada cosa
function tdSubjectListHtml() {
  return `<aside class="td-subjlist" aria-label="Assignatures de cada camp"><h4>📋 Assignatures</h4>
    ${tdFields().map(s => { const F = TD_SUBJECTS[s];
      return `<div class="td-subjlist-f s-${s}" style="--fc:hsl(${TD_FIELD_HUE[s]} 70% 62%)"><strong>${F.icon} ${F.name}</strong>
        <ul>${F.classes.map(c => `<li>${c}</li>`).join("")}</ul></div>`; }).join("")}</aside>`;
}

// ---- altar (invocar)
// Fons temàtic de cada banner (SVG): cel del color del camp, raigs de llum, els símbols del camp de fons i, a baix,
// el paisatge de la zona (constel·lació, terminal, circuit, pinar, mapa de camp, riu amb canyes)
// Acte 2: al banner de l'Abisme, el fons queda davall de l'aigua (to blau fosc, raigs de llum de dalt, ones a la
// superfície, bombolles que pugen i, als costats, cables a l'Estació o kelp a la Cúpula)
function tdBannerSea(room) {
  let seed = room === "abf" ? 11 : 5; const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296);
  const forest = room === "abf";
  const side = forest
    ? [30, 70, 110, 690, 730, 770].map((x, i) => `<path class="ab-kelp" style="transform-origin:${x}px 300px;animation-delay:${(-i * 0.9).toFixed(1)}s" d="M${x} 300 C${x - 20} 230 ${x + 20} 170 ${x - 6} 90" stroke="#3f7a3a" stroke-width="${7 - (i % 3)}" fill="none" stroke-linecap="round" opacity="0.75"/>`).join("")
    : [[-40, 300, 240, 180, 140, 300], [840, 300, 600, 200, 680, 300]].map(([x0, y0, x1, y1, x2, y2]) => `<path d="M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}" stroke="#20242c" stroke-width="22" fill="none"/><path class="ab-pulse" d="M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}" stroke="#4ad8ff" stroke-width="3" stroke-dasharray="30 600" fill="none"/>`).join("");
  return `<svg class="td-banner-bg td-banner-sea" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="bs-${room}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${forest ? "#0c3a3a" : "#06142a"}" stop-opacity="0.35"/><stop offset="1" stop-color="${forest ? "#021a18" : "#020814"}" stop-opacity="0.7"/></linearGradient></defs>
    <rect width="800" height="300" fill="url(#bs-${room})"/>
    ${[120, 330, 560].map((x, i) => `<path class="ab-ray" style="animation-delay:${-i * 2}s" d="M${x - 30} 0 H${x + 30} L${x + 130} 300 H${x + 10} Z" fill="#dff6ff" opacity="0.07"/>`).join("")}
    <path d="M0 14 Q50 6 100 14 T200 14 T300 14 T400 14 T500 14 T600 14 T700 14 T800 14" stroke="#bff4ff" stroke-width="2" fill="none" opacity="0.35"/>
    ${side}${Array.from({ length: 16 }, () => `<circle class="ab-bub" style="animation-delay:${(-rnd() * 4).toFixed(1)}s" cx="${(rnd() * 800).toFixed(0)}" cy="${(160 + rnd() * 140).toFixed(0)}" r="${(2 + rnd() * 4).toFixed(1)}" fill="none" stroke="#e6fff4" stroke-width="1.2" opacity="0.6"/>`).join("")}
  </svg>`;
}
function tdBannerBg(s) {
  const h = TD_FIELD_HUE[s], G = TDS_GLYPHS[s] || [], c = (l, a = 1) => `hsl(${h} 70% ${l}% / ${a})`;
  let seed = [...s].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7);
  const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296);
  const glyphs = Array.from({ length: 18 }, (_, i) => `<text x="${(rnd() * 800).toFixed(0)}" y="${(20 + rnd() * 200).toFixed(0)}" font-size="${(14 + rnd() * 30).toFixed(0)}"
    transform="rotate(${(rnd() * 40 - 20).toFixed(0)})" fill="${c(75, 0.12 + rnd() * 0.12)}" font-weight="700">${G[i % G.length] || "✦"}</text>`).join("");
  const stars = Array.from({ length: 30 }, () => `<circle cx="${(rnd() * 800).toFixed(0)}" cy="${(rnd() * 180).toFixed(0)}" r="${(0.6 + rnd() * 1.4).toFixed(1)}" fill="#fff" opacity="${(0.3 + rnd() * 0.5).toFixed(2)}"/>`).join("");
  const land = {
    alg: `<circle cx="600" cy="130" r="120" fill="none" stroke="${c(70, 0.25)}" stroke-width="2"/><circle cx="600" cy="130" r="80" fill="none" stroke="${c(70, 0.18)}" stroke-dasharray="6 8"/>
      <path d="M40 260 L160 200 L260 236 L360 190 L470 230" stroke="${c(80, 0.4)}" stroke-width="1.5" fill="none"/>${[[40, 260], [160, 200], [260, 236], [360, 190], [470, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c(85)}"/>`).join("")}`,
    prg: Array.from({ length: 9 }, (_, i) => `<rect x="${30 + (i % 3) * 18}" y="${160 + i * 15}" width="${60 + ((i * 53) % 180)}" height="6" rx="3" fill="${c(60, 0.3)}"/>`).join("") +
      `<text x="560" y="250" font-size="120" fill="${c(60, 0.18)}" font-weight="800">{ }</text>`,
    maq: `<path d="M0 240 H180 V200 H320 V260 H460 V210 H620 V250 H800 M80 240 V290 M400 260 V300 M700 250 V300" stroke="${c(65, 0.35)}" stroke-width="3" fill="none"/>` +
      [[180, 240], [320, 200], [460, 260], [620, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c(80)}"/>`).join(""),
    mnt: `<path d="M0 300 L0 230 L120 150 L230 220 L340 140 L470 230 L600 160 L800 250 L800 300 Z" fill="${c(14, 0.9)}"/>` +
      [40, 110, 190, 270, 520, 600, 690, 760].map((x, i) => `<path d="M${x} ${300 - (i % 3) * 10} l20 -70 l20 70 z" fill="${c(9)}"/>`).join(""),
    pin: Array.from({ length: 6 }, (_, i) => `<path d="M0 ${300 - i * 22} Q200 ${250 - i * 26} 400 ${280 - i * 20} T800 ${260 - i * 24}" stroke="${c(65, 0.22)}" stroke-width="2" fill="none"/>`).join("") +
      `<g transform="translate(110 90)" stroke="${c(75, 0.35)}" stroke-width="2" fill="none"><circle r="44"/><path d="M0 -58 V58 M-58 0 H58"/><path d="M0 -44 L8 0 L0 44 L-8 0 Z" fill="${c(70, 0.3)}"/></g>`,
    dad: Array.from({ length: 8 }, (_, i) => `<rect x="${60 + i * 46}" y="${300 - [40, 70, 110, 150, 160, 120, 80, 50][i]}" width="36" height="${[40, 70, 110, 150, 160, 120, 80, 50][i]}" fill="${c(55, 0.28)}" stroke="${c(75, 0.4)}"/>`).join("") +
      `<path d="M60 262 C140 250 200 120 260 132 C320 140 360 250 440 260" stroke="${c(80, 0.6)}" stroke-width="2.5" fill="none"/><text x="600" y="240" font-size="110" fill="${c(60, 0.18)}" font-weight="800">∀∃</text>`,
    cns: `<path d="M0 300 L0 240 Q200 200 400 236 T800 220 V300 Z" fill="${c(14, 0.85)}"/>` +
      [80, 150, 230, 520, 610, 700].map((x, i) => `<g transform="translate(${x} ${262 - (i % 2) * 8})"><path d="M0 0 V-24" stroke="${c(40)}" stroke-width="2"/><circle cy="-28" r="6" fill="${c(70, 0.8)}"/><circle cy="-28" r="2.4" fill="#fff3c0"/></g>`).join("") +
      `<g transform="translate(640 90)" fill="${c(80, 0.5)}"><path d="M0 0 C-6 -16 -26 -18 -24 -4 C-22 6 -6 6 0 0 Z M0 0 C6 -16 26 -18 24 -4 C22 6 6 6 0 0 Z"/></g>`,
    fau: `<circle cx="640" cy="70" r="34" fill="#f4f9ff" opacity="0.8"/><path d="M0 220 Q200 190 400 214 T800 206 V300 H0 Z" fill="${c(30, 0.6)}"/>
      <path d="M0 246 Q200 232 400 248 T800 240 V300 H0 Z" fill="${c(18, 0.85)}"/>${[600, 630, 660, 690].map((x, i) => `<path d="M${x - 20} ${236 + i * 8} h40" stroke="#f4f9ff" stroke-width="2" opacity="${0.5 - i * 0.1}"/>`).join("")}
      ${[60, 80, 96, 740, 760].map((x, i) => `<path d="M${x} 300 Q${x - 6} 230 ${x + (i % 2 ? 8 : -8)} 170" stroke="${c(12)}" stroke-width="4" fill="none"/><ellipse cx="${x + (i % 2 ? 8 : -8)}" cy="176" rx="4" ry="12" fill="${c(12)}"/>`).join("")}`,
  }[s] || "";
  return `<svg class="td-banner-bg" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="bb-${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c(26)}"/><stop offset="1" stop-color="${c(7)}"/></linearGradient>
      <radialGradient id="bl-${s}" cx="0.78" cy="0.15" r="0.7"><stop offset="0" stop-color="${c(80, 0.45)}"/><stop offset="1" stop-color="${c(50, 0)}"/></radialGradient></defs>
    <rect width="800" height="300" fill="url(#bb-${s})"/><rect width="800" height="300" fill="url(#bl-${s})"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${620 + i * 30} -10 L${380 + i * 70} 310 L${430 + i * 70} 310 Z" fill="#fff" opacity="0.04"/>`).join("")}
    ${stars}${glyphs}${land}</svg>`;
}
let tdAltarTab = "summon"; // altar: invocar o Fusió (Matrícula d'Honor)
const tdForgeHow = k => { const F = TD_FORGE[k]; if (!F) return "encara sense recepta (de prova)"; const w = TD_WORLDS.find(o => o.id === F.world);
  return `${F.from ? F.from.map(id => TD_DEFENDERS[id].name).join(" + ") : `${TD_DEFENDERS[F.evolve].name} + pedra`} · onada ${TD_IDLE.waves} de «${w?.name}»`; };
// Fusió: les receptes de la sala (Matrícula d'Honor). Cada una s'obri a l'onada 100 d'un món
// Forja: al mig, l'altar amb la fusió triada (la nova damunt d'un pedestal i les ingredients als costats, unides per
// runes); davall, totes les receptes que falten (les ja fetes desapareixen), també les tancades, amb on es guanyen.
let tdForgeSel = null;
// A l'Abisme, la Fusió és on s'imbueix la Matrícula amb la Gemma de l'Abisme (la forma que en ix, un misteri)
function tdImbueHtml() {
  const id = tdA2Carry(tdBase(tdRoom)), done = !!td.a2?.imbued?.[tdRoom], gem = tdA2Gem(tdRoom);
  const G = tdA2GemOf(tdRoom); // (15/12) la de l'Abisme o la de neó
  if (!id) return `<div class="td-forge2 empty"><p class="muted">No t'has endut cap Matrícula ${tdPlanetDe(TD_A2_PLANETS[TD_MODE_PLANET[tdRoom]].prev)}.</p></div>`;
  const ped = (inner, cls, label, sub = "") => `<div class="td-fg-ped ${cls}"><div class="td-fg-art">${inner}</div><div class="td-fg-stone"></div><strong>${label}</strong>${sub ? `<small>${sub}</small>` : ""}</div>`;
  const gemSvg = `<svg viewBox="0 0 100 100" class="td-fg-gem abyss"><path d="M50 6 L86 40 L50 96 L14 40 Z" fill="${G.fill}" stroke="${G.line}" stroke-width="4" stroke-linejoin="round"/><path d="M14 40 H86 M50 6 L36 40 L50 96 L64 40 Z" stroke="${G.in}" stroke-width="2" fill="none"/><circle cx="38" cy="26" r="4" fill="#fff"/></svg>`;
  if (done) return `<div class="td-forge2 imbue"><div class="td-fg-altar done"><div class="td-fg-runes" aria-hidden="true"></div><div class="td-fg-row">${ped(tdFormSvg(id, 4), "out abyss", TD_DEFENDERS[id].name, `Imbuïda amb la ${G.name}`)}</div></div></div>`;
  const act = gem ? `<button class="td-fg-go imbue" data-imbue="1">💎 Imbuir</button>` : `<span class="td-fg-note">🔒 La ${G.name}, en superar el <strong>món 5</strong> ${tdPlanetDe(TD_MODE_PLANET[tdRoom])}</span>`;
  return `<div class="td-forge2 imbue"><div class="td-fg-altar ${gem ? "ready" : "locked"}"><div class="td-fg-runes" aria-hidden="true"></div>
      <div class="td-fg-row">${ped(tdFormSvg(id, 3), `in rar-mh`, TD_DEFENDERS[id].name, G.from)}<b class="td-fg-sign">✦</b>${ped(`<span class="td-fg-q">?</span>`, "out unknown", "???", G.out)}<b class="td-fg-sign">✦</b>${ped(gemSvg, `in gem abyss${gem ? "" : " missing"}`, G.name, gem ? "La tens" : "Món 5")}</div>
      <div class="td-fg-act">${act}</div></div>
    <p class="td-fg-hint muted">${G.hint}</p></div>`;
}
function tdForgeHtml() {
  // (a l'Abisme hi ha les dues coses: imbuir la Matrícula de la Terra i les Matrícules pròpies de l'Abisme)
  const abyss = tdA2GemPlanet(tdRoom); // (imbuir amb la gemma: a l'Abisme i, des del 15/12, a la Metròpoli)
  const list = Object.keys(TD_FORGE).filter(k => tdModeOf(k) === tdRoom && !td.owned[k]);
  if (abyss && !list.length) return tdA2Gem(tdRoom) || td.a2?.imbued?.[tdRoom] ? tdImbueHtml()
    : `<div class="td-forge2 empty"><div class="td-forge2-done">🎓</div><p><strong>Ja tens totes les Matrícules d'Honor d'aquesta sala.</strong></p></div>`;
  if (!list.length) return `<div class="td-forge2 empty"><div class="td-forge2-done">🎓</div><p><strong>Ja tens totes les Matrícules d'Honor d'aquesta sala.</strong></p>
    <p class="muted">Cada vegada que tornes a passar l'onada ${TD_IDLE.waves} del seu món, una còpia més (una còpia per estrela).</p></div>`;
  const state = k => td.forge.includes(k) ? (tdCanForge(k) ? "ready" : "need") : "locked";
  const order = { ready: 0, need: 1, locked: 2 };
  list.sort((x, y) => order[state(x)] - order[state(y)] || TD_FORGE[x].world - TD_FORGE[y].world);
  // (la targeta d'imbuir només ix quan ja tens la gemma o ja l'has imbuïda: abans, és una sorpresa)
  const carry = abyss && (tdA2Gem(tdRoom) || td.a2?.imbued?.[tdRoom]) ? tdA2Carry(tdBase(tdRoom)) : null;
  if (!list.includes(tdForgeSel) && !(tdForgeSel === "imbue" && carry)) tdForgeSel = list[0];
  const card = id => { const s2 = state(id), F2 = TD_FORGE[id], k2 = s2 !== "locked", w2 = TD_WORLDS.find(o => o.id === F2.world);
    const mini = x => `<span class="td-fg-mini${td.owned[x] ? "" : " off"}">${tdCreatureSvg(x)}</span>`;
    return `<button class="td-fg-card ${s2}${id === tdForgeSel ? " sel" : ""}" data-forgesel="${id}" aria-pressed="${id === tdForgeSel}">
      <span class="td-fg-recipe">${tdForgeParts(id).map(mini).join(`<i>+</i>`)}${F2.evolve ? `<i>+</i><span class="td-fg-mini gem${k2 ? "" : " off"}">💎</span>` : ""}<i>→</i><span class="td-fg-mini out">${td.owned[id] ? tdCreatureSvg(id) : "?"}</span></span>
      <span class="td-fg-cname">${k2 ? TD_DEFENDERS[id].name : "???"}</span>
      <span class="td-fg-cst">${s2 === "ready" ? "✨ Llesta" : s2 === "need" ? "Falta criatura" : `🔒 ${w2?.name}`}</span></button>`; };
  const imbueCard = carry ? `<button class="td-fg-card ${tdA2Gem(tdRoom) ? "ready" : td.a2?.imbued?.[tdRoom] ? "need" : "locked"}${tdForgeSel === "imbue" ? " sel" : ""}" data-forgesel="imbue" aria-pressed="${tdForgeSel === "imbue"}">
      <span class="td-fg-recipe"><span class="td-fg-mini">${tdCreatureSvg(carry)}</span><i>+</i><span class="td-fg-mini gem">💎</span></span>
      <span class="td-fg-cname">${TD_DEFENDERS[carry].name}</span><span class="td-fg-cst">${td.a2?.imbued?.[tdRoom] ? "Imbuïda" : tdA2Gem(tdRoom) ? "✨ Imbuir" : `🔒 ${tdA2GemOf(tdRoom).name}`}</span></button>` : "";
  const listHtml = `<div class="td-fg-list" role="list" aria-label="Receptes">${imbueCard}${list.map(card).join("")}</div>`;
  if (abyss && tdForgeSel === "imbue") return tdImbueHtml().replace(/<\/div>\s*$/, `${listHtml}</div>`);
  const k = tdForgeSel, F = TD_FORGE[k], st = state(k), d = TD_DEFENDERS[k], parts = tdForgeParts(k), w = TD_WORLDS.find(o => o.id === F.world);
  const known = st !== "locked"; // la recepta encara no s'ha guanyat: la nova és un misteri
  const ped = (inner, cls, label, sub = "") => `<div class="td-fg-ped ${cls}"><div class="td-fg-art">${inner}</div><div class="td-fg-stone"></div><strong>${label}</strong>${sub ? `<small>${sub}</small>` : ""}</div>`;
  const ing = id => { const ok = !!td.owned[id]; return ped(tdCreatureSvg(id), `in rar-${TD_DEFENDERS[id].rar}${ok ? "" : " missing"}`, TD_DEFENDERS[id].name, ok ? `Nv. ${td.owned[id].level} ${"★".repeat(tdStars(id))}` : "No la tens"); };
  const gem = ped(`<svg viewBox="0 0 100 100" class="td-fg-gem"><path d="M50 8 L88 40 L50 94 L12 40 Z" fill="#12303f" stroke="#7fe8ff" stroke-width="4" stroke-linejoin="round"/><path d="M12 40 H88 M50 8 L36 40 L50 94 L64 40 Z" stroke="#bff4ff" stroke-width="2" fill="none"/></svg>`,
    `in gem${known ? "" : " missing"}`, "Pedra", known ? "La tens" : `Onada ${TD_IDLE.waves}`);
  // (08/12) el dibuix de la nova no es veu fins que ja la tens: el nom i els elements sí (si tens la recepta)
  const out = ped(td.owned[k] ? tdCreatureSvg(k) : `<span class="td-fg-q">?</span>`, `out${td.owned[k] ? "" : " unknown"}`, known ? d.name : "???",
    known ? `${TD_ELEMENTS[d.el].icon} ${TD_ELEMENTS[d.el].name}${d.el2 ? ` + ${TD_ELEMENTS[d.el2].icon} ${TD_ELEMENTS[d.el2].name}` : ""}` : "Matrícula d'Honor");
  const missing = parts.filter(id => !td.owned[id]).map(id => TD_DEFENDERS[id].name);
  const act = st === "ready" ? `<button class="td-fg-go" data-forge="${k}">${F.from ? "⚗️ Fusionar" : "✨ Evolucionar"}</button>`
    : st === "need" ? `<span class="td-fg-note">Et falta: <strong>${missing.join(" i ")}</strong></span>`
    : `<span class="td-fg-note">🔒 ${F.from ? "Recepta" : "Pedra"} a l'onada ${TD_IDLE.waves} de <strong>«${w?.name}»</strong></span>`;
  const sign = F.from ? "+" : "✦";
  return `<div class="td-forge2">
    <div class="td-fg-altar ${st}"><div class="td-fg-runes" aria-hidden="true"></div>
      <div class="td-fg-row">${ing(parts[0])}<b class="td-fg-sign">${sign}</b>${out}<b class="td-fg-sign">${sign}</b>${F.evolve ? gem : ing(parts[1])}</div>
      <div class="td-fg-act">${act}</div></div>
    <p class="td-fg-hint muted">Les ingredients desapareixen i queda la nova amb ★1; les seues còpies es tornen ${TD_POINTS[tdBase(tdRoom)].name}. Cada vegada que tornes a passar l'onada ${TD_IDLE.waves} del seu món, una còpia més.</p>
    ${listHtml}</div>`;
}
// La fusió (Marc, 23/12): les dues criatures es desmunten, peça a peça, cap al nucli del mig; d'allà ix la silueta de la nova i les peces
// hi van encaixant, de baix a dalt. Les peces i el muntatge: tdPeces i tdMunta (cerimonia.js)
function tdForgeAnim(k, replay = null) { // replay: { host, done }, el cine de la nau (no fusiona res)
  const F = TD_FORGE[k], parts = tdForgeParts(k);
  if (!replay) { if (!tdForge(k)) return; tdClosePanel(); }
  if (!replay && tdForgePoints) setTimeout(() => toast(`${TD_POINTS[tdBase(tdModeOf(k))].icon} Les còpies que sobraven: +${tdForgePoints} ${TD_POINTS[tdBase(tdModeOf(k))].name}`, "good"), 600);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = document.createElement("div");
  box.id = "td-forge-show";
  box.setAttribute("role", "dialog"); box.setAttribute("aria-label", `Fusió: ${TD_DEFENDERS[k].name}`);
  const S = 240, art = (id, x) => `<g class="fs-src" transform="translate(${x} 150) scale(${S / 132}) translate(6 10)"><g class="fs-root tdc tdc-${id}">${tdIdsUnics(TD_ART[id].svg)}</g></g>`;
  const right = F.evolve ? `<g class="fs-src" transform="translate(900 150)"><g class="fs-root fs-gem"><circle cx="120" cy="120" r="70" fill="#7fe8ff" opacity="0.15"/>
      <path d="M120 40 L176 100 L120 200 L64 100 Z" fill="#12303f" stroke="#7fe8ff" stroke-width="6" stroke-linejoin="round"/><path d="M64 100 H176 M120 40 L96 100 L120 200 L144 100 Z" stroke="#bff4ff" stroke-width="3" fill="none"/></g></g>` : art(parts[1], 900);
  box.innerHTML = `<div class="fs-bg"></div><svg class="fs-stage" viewBox="0 0 1380 620" aria-hidden="true">
      <defs><radialGradient id="fs-core-g"><stop offset="0" stop-color="#fff"/><stop offset="0.35" stop-color="#ff3b4e"/><stop offset="1" stop-color="#ff3b4e" stop-opacity="0"/></radialGradient></defs>
      <g class="fs-rays" transform="translate(690 300)">${Array.from({ length: 18 }, (_, i) => `<path d="M0 0 L${Math.cos(i / 18 * 6.283 - 0.06) * 900} ${Math.sin(i / 18 * 6.283 - 0.06) * 900} L${Math.cos(i / 18 * 6.283 + 0.06) * 900} ${Math.sin(i / 18 * 6.283 + 0.06) * 900} Z" fill="#ff3b4e" opacity="0.08"/>`).join("")}</g>
      <circle class="fs-core" cx="690" cy="300" r="70" fill="url(#fs-core-g)"/>
      ${art(parts[0], 240)}${right}
      <g class="fs-new" transform="translate(${690 - 1.45 * S / 2} ${300 - 1.45 * S / 2 - 20}) scale(${1.45 * S / 132}) translate(6 10)"><g class="fs-root tdc tdc-${k}">${tdIdsUnics(TD_ART[k].svg)}</g></g></svg>
    <div class="fs-title"><div class="fs-kicker">Matrícula d'Honor</div><div class="fs-name">${TD_DEFENDERS[k].name}</div>
      <div class="fs-sub">${F.from ? parts.map(id => TD_DEFENDERS[id].name).join(" + ") : `${TD_DEFENDERS[F.evolve].name} + pedra`}</div></div>
    <div class="fs-btns"><button class="secondary small" data-fs="skip">Saltar ⏭</button><button data-fs="ok" hidden>✨ Continuar</button></div>`;
  (replay?.host || $("td-lobby")).appendChild(box);
  const svg = box.querySelector(".fs-stage"), nova = box.querySelector(".fs-new .fs-root");
  const finish = () => { box.querySelectorAll("*").forEach(n => n.getAnimations?.().forEach(a => { try { a.finish(); } catch {} })); nova.closest("svg").tdMuntaEnd?.(); nova.style.visibility = ""; box.classList.add("done"); box.querySelector('[data-fs="ok"]').hidden = false; box.querySelector('[data-fs="skip"]').hidden = true; };
  const close = () => { clearTimeout(box.timer); box.remove(); if (replay) { replay.done?.(); return; } tdRenderLobby(); tdSpot("grimori"); tdBook = { tab: TD_DEFENDERS[k].subj, page: tdBookList("grimori", TD_DEFENDERS[k].subj).indexOf(k) + 1 }; tdRenderPanel(); };
  box.addEventListener("click", ev => { const b = ev.target.closest("[data-fs]"); if (!b) return; if (b.dataset.fs === "skip") finish(); else close(); });
  if (reduce) { finish(); return; }
  // 1. els dos ingredients es desmunten: cada peça se n'ix del seu lloc i va al nucli del mig, d'una en una (primer un, després l'altre)
  nova.style.visibility = "hidden";
  const core = box.querySelector(".fs-core"), T0 = 900, sm = svg.getScreenCTM(), C = [690 * sm.a + sm.e, 300 * sm.d + sm.f];
  const olds = [...box.querySelectorAll(".fs-src .fs-root")].map(n => { n.classList.add("mu-peces"); return tdPeces(n, 7, 4).sort((a, b) => a.y1 - b.y1); }), step = 190;
  olds.forEach((L, s) => L.forEach((p, i) => { const m = p.g.parentNode.getScreenCTM().inverse(), X = C[0] - p.x, Y = C[1] - p.y, to = (k, up = 0) => `translate(${(m.a * X * k + m.c * (Y * k - up)).toFixed(1)}px, ${(m.b * X * k + m.d * (Y * k - up)).toFixed(1)}px)`;
    p.g.style.transformBox = "fill-box"; p.g.style.transformOrigin = "center";
    p.g.animate([{ transform: "none", opacity: 1 }, { transform: `${to(-0.06, 22)} rotate(${s ? 8 : -8}deg)`, opacity: 1, offset: 0.35, easing: "ease-in" }, { transform: `${to(1)} rotate(${s ? 60 : -60}deg) scale(0.25)`, opacity: 0.9, offset: 0.95 }, { transform: `${to(1)} scale(0.1)`, opacity: 0 }], { duration: 850, delay: T0 + i * step * 2 + s * step, fill: "both" }); }));
  const n = Math.max(olds[0].length * 2, olds[1].length * 2 + 1), T1 = T0 + n * step + 700;
  core.animate([{ r: 0, opacity: 0 }, { r: 70, opacity: 0.9 }], { duration: T1 - T0, delay: T0 + 300, fill: "both" });
  core.animate([{ r: 70, opacity: 0.9 }, { r: 150, opacity: 0.22 }], { duration: 600, delay: T1 + 300, fill: "forwards" });
  // 2. del nucli ix la silueta de la nova, i les seues peces hi van encaixant d'una en una, de baix a dalt
  setTimeout(() => { if (!box.isConnected || box.classList.contains("done")) return; nova.style.visibility = ""; box.classList.add("munta"); if (TD_MUNTES[k]) box.classList.add("gran");
    const T = TD_MUNTES[k] ? tdMuntaMH(svg, nova, k) : tdMunta(svg, nova, { wait: 700, step: 330, fly: 700 });
    box.timer = setTimeout(() => { if (!box.isConnected || box.classList.contains("done")) return; box.classList.add("lit"); tdCereGest(nova, k); setTimeout(() => box.isConnected && !box.classList.contains("done") && finish(), 1100); }, T + 100); }, T1);
  if (!replay) toast(`✨ ${TD_DEFENDERS[k].name}: Matrícula d'Honor!`, "good");
}
function tdGachaHtml() {
  const tabs = `<div class="td-tabs td-altar-tabs"><button class="td-tab${tdAltarTab === "summon" ? " on" : ""}" data-atab="summon">🔮 Invocar</button>
    <button class="td-tab${tdAltarTab === "forge" ? " on" : ""}" data-atab="forge" style="--fc:${TD_RARITIES.mh.color}">⚗️ Fusió${Object.keys(TD_FORGE).some(k => tdModeOf(k) === tdRoom && tdCanForge(k)) || (typeof tdA2Gem === "function" && tdA2Gem(tdRoom)) ? ' <span class="td-mail-dot">!</span>' : ""}</button></div>`;
  if (tdAltarTab === "forge") return tabs + tdForgeHtml();
  return tabs + tdSummonHtml();
}
function tdSummonHtml() {
  const s = tdSubj, F = TD_SUBJECTS[s], p = td.pity[s] || { epic: 0, llegendari: 0, mitic: 0 }, n = td.pergamins[s] || 0, P = TD_POINTS[tdBase(tdRoom)];
  const ord = ["comu", "rar", "epic", "llegendari", "mitic"]; // el que pot eixir, de menys a més rar
  const pool = Object.entries(TD_DEFENDERS).filter(([id, d]) => d.subj === s && d.rar !== "mh" && !d.uniq && !tdForgedInto(id) && tdModeOf(id) === tdRoom).sort((a, b) => ord.indexOf(a[1].rar) - ord.indexOf(b[1].rar));
  const R = tdRates(s), boost = !!td.boost[s], pct = x => String(+(x * 100).toFixed(1)).replace(".", ",") + " %";
  const small = pool.filter(([, d]) => !["llegendari", "mitic"].includes(d.rar)), feat = pool.filter(([, d]) => ["llegendari", "mitic"].includes(d.rar));
  const card = ([id, d]) => `<div class="td-banner-c rar-${d.rar}" title="${d.name} · ${TD_RARITIES[d.rar].name} · ${pct(R[d.rar])}${d.rar === "mitic" ? ` (segura amb un ${TD_MYTHIC_GRADE} o més a l'examen final)` : ""}">
    <div class="td-banner-art">${tdCreatureSvg(id)}</div><span style="color:${TD_RARITIES[d.rar].color}">${d.name}</span></div>`;
  // banner a l'estil dels gacha: a la dreta, les protagonistes (llegendàries i mítica) en gran; a l'esquerra, el títol i la resta
  return `${tdSubjTabs()}
    <div class="td-banner${boost ? " boost" : ""}" style="--fh:${TD_FIELD_HUE[s]}">${tdBannerBg(s)}${TD_MODE_PLANET[tdRoom] === "abisme" ? tdBannerSea(tdRoom) : ""}
      <div class="td-banner-info">
        <div class="td-banner-kicker">Invocació${boost ? `<span class="td-banner-boost" title="Has tret un ${TD_MYTHIC_GRADE} o més en un examen final: este camp té millors probabilitats per sempre">✨ Potenciat</span>` : ""}</div>
        <div class="td-banner-title">${F.icon} ${F.name}</div>
        <div class="td-banner-row">${small.map(card).join("")}</div>
        <div class="td-banner-pity">Èpic en <strong>${TD_PITY.epic - p.epic}</strong> · Llegendari en <strong>${TD_PITY.llegendari - p.llegendari}</strong> · Mític en <strong>${TD_PITY.mitic - (p.mitic || 0)}</strong></div>
      </div>
      <div class="td-banner-feat n${feat.length}">${feat.map(card).join("")}</div>
    </div>
    <div class="td-summon-btns">
      <button class="big td-summon" data-summon="1" ${n < 1 ? "disabled" : ""}>Invocar ×1 · ${tdScrollSvg(s)} 1</button>
      <button class="big td-summon" data-summon="10" ${n < 10 ? "disabled" : ""}>Invocar ×10 · ${tdScrollSvg(s)} 10</button></div>
    <div class="td-gacha-foot"><span>${tdScrollSvg(s)} <strong>${n}</strong> pergamins de ${F.short}</span>
      <details class="td-gacha-det"><summary>Detalls</summary>
        <div class="td-rates">${ord.map(r => `<span style="color:${TD_RARITIES[r].color}">${TD_RARITIES[r].name} ${pct(R[r])}${tdPool(s, r).length ? "" : ` → ${P.icon} ${TD_POINT_GAIN[r] || 1}`}</span>`).join(" · ")}</div>
        <p class="td-hint">Garanties: èpic a la tirada ${TD_PITY.epic}, llegendari a la ${TD_PITY.llegendari} i mític a la ${TD_PITY.mitic}; en l'últim 15 % abans de cada una, la probabilitat va pujant.</p>
        <p class="td-hint">${boost ? "✨ Camp potenciat" : `Amb un ${TD_MYTHIC_GRADE} o més en un examen final, a més de la mítica, el camp queda potenciat per sempre`}: èpic ${pct(TD_RATES.boost.epic)}, llegendari ${pct(TD_RATES.boost.llegendari)}, mític ${pct(TD_RATES.boost.mitic)}.</p>
        <p class="td-hint">Assignatures: ${F.classes.join(", ")}. Els pergamins només s'aconseguixen estudiant.</p>
        <p class="td-hint">${P.icon} Per davall de llegendari, ${TD_POINT_SWAP * 100} % de les tirades donen ${P.name} en lloc de la còpia${["comu", "rar", "epic"].some(r => !tdPool(s, r).length) ? ", i també les rareses que este camp no té" : ""}; al grimori es canvien per còpies.</p>
      </details></div>`;
}
function tdDoSummon(n) {
  const res = tdSummon(tdSubj, n);
  if (!res.length) return;
  tdReveal(res);
  tdRenderPanel();
}
// ---------------------------------------------------------------- pantalla d'invocació
// Cada criatura té la seua cerimònia: el cercle de runes es carrega (més llarg i fosc com més rara és), el pergamí
// es crema en un esclat, ix un raig del color de la raresa i la criatura es materialitza. Tocar: avança (o accelera la
// càrrega, menys en llegendàries i mítiques). «Saltar» passa les normals però s'atura en cada llegendària o mítica.
// La mítica té la seua pròpia cerimònia (cerimonia.js).
let tdsRun = null;
const TDS_CHARGE = { comu: 900, rar: 1000, epic: 1500, llegendari: 2400, mitic: 3600 };
const TDS_BIG = ["llegendari", "mitic", "unica"]; // aquestes no es poden saltar: es veu tota la cerimònia
// Símbols del cercle segons l'assignatura (repartits pel cercle, fins i rectes)
const TDS_GLYPHS = { alg: ["+", "×", "λ", "Σ", "det", "[ ]", "Aᵀ", "v⃗", "−", "∑"], prg: [";", "{ }", "if", "for", "//", "</>", "( )", "==", "[i]", "++"],
  maq: ["Ω", "V", "A", "∿", "⏚", "Hz", "1", "0", "+", "−"],
  fau: ["≈", "∿", "⋔", "ψ", "↟", "∴", "◦", "⌒", "~", "○"],
  dad: ["∀", "∃", "¬", "∧", "∨", "→", "σ", "μ", "P(A)", "n!"], cns: ["❀", "✿", "⚘", "ψ", "∗", "❦", "⁂", "⌘", "◌", "✾"],
  mnt: ["ᚠ", "ᚱ", "ᛉ", "ᛃ", "ᚦ", "ᛟ", "ᚨ", "ᛒ", "ᛚ", "ᛗ"], pin: ["N", "↗", "E", "⌖", "S", "↙", "O", "⊕", "△", "◯"] };
function tdsGlyphs(subj) {
  const list = TDS_GLYPHS[subj] || TDS_GLYPHS.alg;
  document.querySelector("#td-summon .tds-glyphs").innerHTML = list.map((t, i) => {
    const a = i / list.length * Math.PI * 2 - Math.PI / 2;
    return `<text x="${(Math.cos(a) * 137).toFixed(1)}" y="${(Math.sin(a) * 137).toFixed(1)}" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(1)} ${(Math.cos(a) * 137).toFixed(1)} ${(Math.sin(a) * 137).toFixed(1)})">${t}</text>`;
  }).join("");
}
// Què es mostra de cada resultat: una criatura o, si el camp no tenia aquella raresa, punts d'estrella (espores)
function tdsInfo(r) {
  if (!r.points) { const d = TD_DEFENDERS[r.id]; return { rar: d.rar, name: d.name, art: tdCreatureSvg(r.id), desc: d.desc, subj: d.subj }; }
  const P = TD_POINTS[r.mode];
  return { rar: r.rar, name: `+${r.points} ${r.points === 1 ? P.one : P.name}`, art: tdPointsSvg(r.mode), subj: r.subj,
    desc: `${r.from ? `${TD_DEFENDERS[r.from].name}, però ja l'has fusionada: la còpia es torna ${P.name}` : tdPool(r.subj, r.rar).length ? `En lloc d'una còpia ${TD_RARITIES[r.rar].name.toLowerCase()}` : `${TD_SUBJECTS[r.subj].name} no té cap criatura ${TD_RARITIES[r.rar].name.toLowerCase()}`}. Al grimori, ${P.name} es canvien per còpies de qualsevol criatura.` };
}
// Dibuix dels punts: una estrella de neó (Informàtica) o una espora que brilla (bosc)
function tdPointsSvg(mode) {
  if (mode === "forestal") return `<svg viewBox="-60 -60 120 120" class="tdc tdc-points" aria-hidden="true">
    <circle r="50" fill="#9ff07a" opacity="0.12"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5;
      return `<path d="M0 0 Q${(Math.cos(a + 0.35) * 26).toFixed(1)} ${(Math.sin(a + 0.35) * 26).toFixed(1)} ${(Math.cos(a) * 44).toFixed(1)} ${(Math.sin(a) * 44).toFixed(1)}" stroke="#9ff07a" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.8"/>
        <circle cx="${(Math.cos(a) * 46).toFixed(1)}" cy="${(Math.sin(a) * 46).toFixed(1)}" r="4" fill="#e8ffb0"/>`; }).join("")}
    <circle r="15" fill="#2f7a3e" stroke="#9ff07a" stroke-width="4"/><circle r="6" fill="#e8ffb0"/></svg>`;
  return `<svg viewBox="-60 -60 120 120" class="tdc tdc-points" aria-hidden="true"><circle r="50" fill="#ffc23f" opacity="0.12"/>
    <path d="M0 -46 L13 -14 L46 -12 L20 9 L29 42 L0 23 L-29 42 L-20 9 L-46 -12 L-13 -14 Z" fill="#3a2a08" stroke="#ffc23f" stroke-width="5" stroke-linejoin="round"/>
    <path d="M0 -26 L6 -6 L26 -6 L10 6 L16 26 L0 14 L-16 26 L-10 6 L-26 -6 L-6 -6 Z" fill="#ffe27a"/></svg>`;
}
function tdReveal(results) {
  clearTimeout(tdsRun?.timer);
  tdsRun = { res: results, i: -1, phase: "", skipping: false };
  const box = $("td-summon");
  box.hidden = false;
  box.querySelector(".tds-summary").hidden = true;
  box.dataset.subj = tdsInfo(results[0]).subj;
  tdsGlyphs(box.dataset.subj);
  $("tds-skip").hidden = results.length < 2;
  tdsNext();
}
// «Saltar»: passa de llarg les normals, però s'atura en cada llegendària o mítica perquè es veja; després, el resum
function tdsSkip() {
  if (!tdsRun) return;
  tdsRun.skipping = true;
  const cur = tdsRun.res[tdsRun.i];
  if (cur && TD_BIG_SHOWN(cur) && tdsRun.phase === "charging") return; // ja s'està mostrant una gran
  clearTimeout(tdsRun.timer);
  tdsNext();
}
const TD_BIG_SHOWN = r => !r.points && TDS_BIG.includes(TD_DEFENDERS[r.id].rar);
function tdsNext() {
  const run = tdsRun;
  run.i++; tdCereEnd($("td-summon"));
  if (run.skipping) while (run.i < run.res.length && !TD_BIG_SHOWN(run.res[run.i])) run.i++;
  if (run.i >= run.res.length) { run.res.length > 1 ? tdsSummary() : tdsClose(); return; }
  const r = run.res[run.i], d = tdsInfo(r), box = $("td-summon");
  box.className = `rar-${d.rar}${(d.rar === "mitic" || (d.rar === "unica" && TD_MUNTES[r.id])) && !r.points ? " mite" : ""}${r.points ? " points" : ""}`;
  box.style.setProperty("--rc", TD_RARITIES[d.rar].color);
  box.querySelector(".tds-creature").innerHTML = d.art;
  box.querySelector(".tds-rar").textContent = TD_RARITIES[d.rar].name;
  box.querySelector(".tds-name").textContent = d.name;
  box.querySelector(".tds-tag").innerHTML = r.tag || (r.after ? "🎬 Sessió de cine" : r.points ? `Total: ${TD_POINTS[r.mode].icon} ${td.stelles[r.mode] || 0}` : r.isNew ? "NOVA!" : r.ready ? `Còpia · ja pot pujar a ★${r.stars + 1} (grimori)` : r.saber ? `Repetida al màxim: +${r.saber} ✨` : `Còpia · ${tdStarStr(r.stars)}`);
  box.querySelector(".tds-desc").textContent = d.desc;
  box.querySelector(".tds-count").textContent = run.res.length > 1 ? `${run.i + 1} / ${run.res.length}` : "";
  void box.offsetWidth; // reinicia les animacions
  box.classList.add("charging");
  const munta = box.classList.contains("mite") ? tdMiticStart(box, r.id) : 0;
  run.phase = "charging";
  run.timer = setTimeout(tdsShow, munta || TDS_CHARGE[d.rar]);
}
function tdsShow() {
  const box = $("td-summon");
  clearTimeout(tdsRun.timer);
  box.classList.remove("charging");
  void box.offsetWidth;
  box.classList.add("shown");
  if (box.classList.contains("mite")) tdMiticShow(box, tdsRun.res[tdsRun.i].id);
  tdsRun.phase = "shown";
}
function tdsSummary() {
  const box = $("td-summon");
  box.className = "summary";
  box.querySelector(".tds-cards").innerHTML = tdsRun.res.map((r, i) => {
    const d = tdsInfo(r);
    return `<div class="td-rcard rar-${d.rar}" style="animation-delay:${i * 0.06}s"><div class="td-rcard-art">${d.art}</div>
      <div class="td-rcard-name">${r.points ? TD_POINTS[r.mode].name : d.name}</div><div class="td-rcard-tag">${r.points ? `+${r.points} ${TD_POINTS[r.mode].icon}` : r.isNew ? "NOVA!" : r.ready ? `Pot pujar a ★${r.stars + 1}` : r.saber ? `+${r.saber} ✨` : tdStarStr(r.stars)}</div></div>`;
  }).join("");
  box.querySelector(".tds-summary").hidden = false;
  tdsRun.phase = "summary";
}
function tdsClose() {
  clearTimeout(tdsRun?.timer);
  const after = tdsRun?.res[0]?.after; tdsRun = null; tdCereEnd($("td-summon"));
  $("td-summon").hidden = true;
  if (after) after(); else if (!$("td-dialog").hidden) tdRenderPanel();
}
function tdsTap(ev) {
  if (!tdsRun || ev.target.closest("#tds-skip, #tds-done")) return;
  const big = TD_BIG_SHOWN(tdsRun.res[tdsRun.i] || tdsRun.res[0]);
  if (tdsRun.phase === "charging" && !big) tdsShow(); // les llegendàries i mítiques no s'acceleren
  else if (tdsRun.phase === "shown") tdsNext();
}

// ---- escriptori (apuntar l'estudi)
let tdExamOpen = null;  // camp de l'examen obert (llibre d'exàmens)
let tdExamClass = {};   // assignatura triada a l'examen, per camp
const TD_SHELF_ROWS = 4; // lleixes de la prestatgeria: una per camp; les que sobren, buides de moment
const TD_FIELD_HUE = { alg: 258, prg: 150, maq: 195, dad: 48, mnt: 105, pin: 32, fau: 174, cns: 275 };
// Color del llom: tots els llibres d'un camp són de la mateixa gamma
const tdSpineColor = (f, i) => `hsl(${TD_FIELD_HUE[f] + ((i * 5) % 3 - 1) * 14} ${42 + (i % 3) * 8}% ${26 + ((i * 3) % 4) * 5}%)`;
function tdMissionsHtml() {
  const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
  const mins = Math.max(0, Math.round((end - now) / 60000));
  return `<div class="td-missions"><div class="td-missions-pin"></div><h4>📌 Missions d'avui</h4>
    <ul>${tdMissions(tdRoom).map(m => { const a = TD_ACTIVITIES.find(x => x.id === m.a), F = TD_SUBJECTS[m.f];
      return `<li class="${m.done ? "done" : ""}"><span>${a.icon} ${a.short} ×${m.need} <small>${F.short}</small></span>
        <span class="td-mission-bar"><i style="width:${100 * Math.min(m.have, m.need) / m.need}%"></i><b>${Math.min(m.have, m.need)}/${m.need}</b></span>
        <strong>${m.done ? "✔" : `+${m.bonus} ${tdScrollSvg(m.f)}`}</strong></li>`; }).join("")}</ul>
    <p class="td-missions-time">⏳ Queden ${Math.floor(mins / 60)} h ${mins % 60} min</p></div>`;
}
function tdStudyHtml() {
  const fields = tdFields();
  const log = td.log.filter(l => fields.includes(l.subj));
  const row = i => {
    const f = fields[i];
    if (!f) return `<div class="td-shelf empty"><div class="td-shelf-label">Pròximament</div><div class="td-shelf-books"></div></div>`;
    const F = TD_SUBJECTS[f], left = tdDailyLeft(f);
    return `<div class="td-shelf s-${f}"><div class="td-shelf-label">${F.icon} ${F.name}<small>${left} ${tdScrollSvg(f)} hui</small></div>
      <div class="td-shelf-books">${TD_ACTIVITIES.map((a, j) => `<button class="td-spine" data-act="${a.id}" data-field="${f}" style="--c:${tdSpineColor(f, j)};--h:${a.h}%" title="${a.name} · +${a.rolls} pergamins de ${F.name}" ${left <= 0 ? "disabled" : ""}>
          <span class="td-spine-i">${a.icon}</span><span class="td-spine-t">${a.short}</span><span class="td-spine-r">+${a.rolls}</span></button>`).join("")}
        <button class="td-tome" data-exambook="${f}" title="Exàmens de ${F.name}: obri'l per a apuntar una nota"><span>🎓</span><b>Exàmens</b></button></div></div>`;
  };
  return `<p class="td-hint">Cada lleixa és un camp: agafa el llibre del que has fet. Al final, el llibre d'exàmens.</p>
    <div class="td-study"><div class="td-study-side">${tdMissionsHtml()}
        <div class="td-log-card"><h4>🗒️ Últim que has apuntat</h4>${log.length ? `<ul class="td-log">${log.map(l => `<li><span>${l.what}</span><span>+${l.rolls} ${tdScrollSvg(l.subj)}${l.mythic ? " ✨" : ""}</span></li>`).join("")}</ul>` : `<p class="muted">Encara res.</p>`}</div></div>
      <div class="td-bookcase">${Array.from({ length: TD_SHELF_ROWS }, (_, i) => row(i)).join("")}</div>
      <div class="td-study-right">${tdSubjectListHtml()}${tdRecordBookHtml()}</div></div>
    ${tdExamOpen ? tdExamBookHtml(tdExamOpen) : ""}`;
}
// El llibre del registre, davall de les assignatures: en tocar-lo s'obri la coberta i ix el registre (abans era un faristol de la sala)
function tdRecordBookHtml() {
  const forest = tdBase(tdRoom) === "forestal", R = td.record;
  const n = tdFields().reduce((a, s) => a + Object.values(R.acts[s] || {}).reduce((x, y) => x + y, 0), 0);
  return `<button class="td-recbook${forest ? " forest" : ""}" data-recbook="1" title="Obri el registre: tot el que has estudiat">
    <span class="td-recbook-pages"></span><span class="td-recbook-cover"><span class="td-recbook-ic">${forest ? "🌿" : "📒"}</span>
      <b>${forest ? "Quadern de camp" : "Registre d'estudi"}</b><small>${R.days.length} dies · ${n} coses</small></span></button>`;
}
// Llibre d'exàmens obert al mig de la pantalla: a l'esquerra l'assignatura, a la dreta la nota
function tdExamBookHtml(f) {
  const F = TD_SUBJECTS[f], cls = tdExamClass[f] || F.classes[0];
  return `<div class="td-exambook-bg" data-examclose="1"></div><div class="td-exambook" role="dialog" aria-label="Exàmens de ${F.name}">
    <button class="td-exambook-x" data-examclose="1" aria-label="Tancar">×</button>
    <div class="td-exambook-page"><h3>🎓 Exàmens · ${F.name}</h3><p class="muted">De quina assignatura?</p>
      <div class="td-exam-classes">${F.classes.map(c => `<button class="tdbook-filter${c === cls ? " on" : ""}" data-examcls="${c}">${c}</button>`).join("")}</div></div>
    <div class="td-exambook-page"><label class="td-exam-nota">Nota de <strong>${cls}</strong><input type="number" id="td-nota" min="0" max="10" step="0.1" placeholder="7,5"></label>
      <div class="td-exam-btns"><button class="secondary" data-exam="parcial">📄 Parcial</button><button data-exam="final">🎓 Final</button></div>
      <p class="muted">5 → 3 pergamins … 10 → 10. Amb un <strong>${TD_MYTHIC_GRADE} o més al final</strong>, la criatura mítica de ${F.name} i el seu altar potenciat per sempre.</p></div></div>`;
}
function tdDoStudy(actId, f = tdSubj) {
  const r = tdRegisterStudy(f, actId);
  if (!r) return;
  if (r.rolls) toast(`📜 +${r.rolls} pergamins de ${TD_SUBJECTS[f].short}${r.capped ? " (has arribat al límit d'avui)" : ""}`, "good");
  else toast("Ja has arribat al límit d'avui per a aquest camp", "bad");
  for (const m of r.missions || []) toast(`🏅 Missió feta: +${m.bonus} pergamins de ${TD_SUBJECTS[f].short}`, "good");
  tdRenderPanel();
}
function tdDoExam(kind) {
  const f = tdExamOpen, nota = Number(String($("td-nota").value).replace(",", "."));
  if (!f) return;
  if (!(nota >= 0 && nota <= 10) || $("td-nota").value === "") { toast("Escriu una nota de 0 a 10", "bad"); return; }
  const r = tdRegisterExam(f, nota, kind === "final", tdExamClass[f] || TD_SUBJECTS[f].classes[0]);
  toast(`📜 +${r.rolls} pergamins de ${TD_SUBJECTS[f].short}`, "good");
  tdExamOpen = null;
  if (r.mythic) { tdReveal([r.mythic]); toast(`✨ L'altar de ${TD_SUBJECTS[f].short} queda potenciat per sempre`, "good"); }
  tdRenderPanel();
}

// ---- llibres (grimori i bestiari): una criatura o distracció per doble pàgina; es passa pàgina
// Marcapàgines: una assignatura per marcapàgines (cada una amb el seu paper) i, al grimori, l'equip.
let tdBook = { tab: "alg", page: 0 };
let tdTeamFilter = "all"; // filtre de «Les teues criatures»: all · fav · alg · prg
let tdTeamSort = "rar";   // ordre de «Les teues criatures»: raresa, cost, element, nivell, nom
const TD_TEAM_SORTS = {
  rar: ["💎 Raresa", (a, b) => TD_RAR_ORDER.indexOf(TD_DEFENDERS[b].rar) - TD_RAR_ORDER.indexOf(TD_DEFENDERS[a].rar)],
  cost: ["🔮 Cost", (a, b) => TD_DEFENDERS[a].cost - TD_DEFENDERS[b].cost],
  el: ["⚛️ Element", (a, b) => Object.keys(TD_ELEMENTS).indexOf(TD_DEFENDERS[a].el) - Object.keys(TD_ELEMENTS).indexOf(TD_DEFENDERS[b].el)],
  lvl: ["⬆️ Nivell", (a, b) => (td.owned[b].level - td.owned[a].level) || (tdStars(b) - tdStars(a))],
  role: ["🎯 Tipus", (a, b) => TD_DEFENDERS[a].role.localeCompare(TD_DEFENDERS[b].role)],
};
const TD_RAR_ORDER = ["comu", "rar", "epic", "llegendari", "mitic", "mh", "unica"];
// Bestiari per planetes: de quin planeta (i a l'Abisme, de quina sala) és cada distracció, pel primer món on ix (les que
// ixen d'una altra —els scrolls menuts, les pestanyes— van amb la que les trau)
const tdBeastHome = (() => { let map = null; return id => {
  if (!map) { map = {};
    const put = (t, w) => { if (!t || map[t]) return; map[t] = { planet: w.event || tdPlanetOfWorld(w.id), mode: w.mode };
      const d = TD_ENEMIES[t]; for (const c of [d?.splitInto, d?.spawn?.type, d?.drops].filter(Boolean)) put(c, w); }; // (drops: la ferralla, amb el Robot de ferralla)
    for (const w of [...TD_WORLDS].sort((a, b) => a.id - b.id)) for (const wave of w.waves || []) for (const [t] of wave) put(t, w);
  }
  return map[id] || { planet: "terra", mode: "informatic" }; }; })();
const tdBeastTabs = () => [["terra", "🌍 La Terra"], ...Object.keys(TD_A2_PLANETS).filter(pl => TD_MODE_PLANET[tdRoom] === pl || (typeof tdA2Arrived === "function" && tdA2Arrived(pl)))
  .map(pl => [pl, `${tdPlanetIcon(pl)} ${tdPlanetName(pl)}`]), ...(td.seen.some(id => TD_ENEMIES[id]?.xmas) ? [["nadal", "🎄 Nadal"]] : [])]; // (els joguets de Nadal, quan n'has vist algun)
function tdBookList(kind, tab) {
  if (kind === "bestiary") { // les de la Terra, les mateixes a les dues sales (al bosc, amb una altra pell); les de l'Abisme, les de la teua sala
    // (a la Metròpoli, les distraccions són les mateixes a les dues sales)
    const own = TD_A2_PLANETS[tab]?.rooms[tdBase(tdRoom)]; // (a l'Abisme i a la Glacera, cada sala té les seues)
    return Object.keys(TD_ENEMIES).filter(id => { if (TD_ENEMIES[id].estacio && !td.seen.includes(id)) return false; const h = tdBeastHome(id); return h.planet === tab && (!["abisme", "glacera", "forja"].includes(tab) || h.mode === own); });
  }
  // (les que s'han fusionat ja no hi són)
  // (només les de la sala on s'està: a l'Abisme, les seues i la Matrícula que t'has endut, ferida)
  const here = id => tdModeOf(id) === tdRoom || (!!TD_MODE_BASE[tdRoom] && typeof tdA2Carry === "function" && (id === tdA2Carry(tdBase(tdRoom))
    || (!cloudProd() && TD_DEFENDERS[id].rar === "mh" && tdA2FromPrev(id, tdRoom)))); // (en proves, totes les Matrícules de la sala)
  if (tab === "uniq") return Object.keys(TD_DEFENDERS).filter(id => tdUniq(id) && td.owned[id]); // (20/12) les Úniques: només les que t'han regalat
  return Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].subj === tab && !tdUniq(id) && here(id)).sort((a, b) => TD_RAR_ORDER.indexOf(TD_DEFENDERS[a].rar) - TD_RAR_ORDER.indexOf(TD_DEFENDERS[b].rar));
}
function tdBookHtml(kind) {
  const tabs = kind === "bestiary" ? tdBeastTabs() : [...tdFields().map(s => [s, `${TD_SUBJECTS[s].icon} ${TD_SUBJECTS[s].short}`]),
    ...(Object.keys(td.owned).some(tdUniq) ? [["uniq", "🎁 Úniques"]] : []), ["team", "⚔️ Equip"]];
  if (kind !== "bestiary" && !tabs.some(([t]) => t === tdBook.tab)) tdBook = { tab: tabs[0][0], page: 0 };
  if (kind === "bestiary" && !tabs.some(([t]) => t === tdBook.tab)) tdBook = { tab: tdPlanetOf(tdRoom), page: 0 }; // (de primeres, el del planeta on estàs)
  const tab = tdBook.tab;
  const theme = kind === "bestiary" ? (tdBase(tdRoom) === "forestal" ? "best forest" : "best") : tab;
  let left, right, nav = "";
  if (tab === "team") [left, right] = tdTeamPages();
  else {
    // els dos llibres comencen amb un índex
    const list = ["index", ...tdBookList(kind, tab)];
    tdBook.page = Math.max(0, Math.min(tdBook.page, list.length - 1));
    const id = list[tdBook.page];
    [left, right] = id === "index" ? (kind === "bestiary" ? tdBeastIndexPages(list.slice(1), tab) : tdIndexPages(tab, list.slice(1)))
      : kind === "bestiary" ? tdBeastPages(id) : tdCreaturePages(id);
    nav = `${tdBook.page > 0 ? `<button class="secondary small tdbook-toindex" data-goto="0">☰ Índex</button>` : ""}<button class="tdbook-turn prev" data-bk="prev" ${tdBook.page === 0 ? "disabled" : ""} aria-label="Pàgina anterior">◀</button>
      <span class="tdbook-num">${tdBook.page + 1} / ${list.length}</span>
      <button class="tdbook-turn next" data-bk="next" ${tdBook.page >= list.length - 1 ? "disabled" : ""} aria-label="Pàgina següent">▶</button>`;
  }
  return `<div class="tdbook theme-${theme}">
    ${tabs.length ? `<div class="tdbook-tabs">${tabs.map(([t, l]) => `<button class="tdbook-tab tab-${t}${t === tab ? " on" : ""}" data-bktab="${t}" title="${l.replace(/^\S+\s/, "")}"><span class="tbi">${l.split(" ")[0]}</span><span class="tbl"> ${l.replace(/^\S+\s/, "")}</span>${t !== "team" && kind !== "bestiary" && tdBookList(kind, t).some(id => td.owned[id] && !tdForgedInto(id) && !td.seenDef?.[id]) ? ' <span class="td-mail-dot">!</span>' : ""}</button>`).join("")}</div>` : ""}
    <div class="tdbook-spread"><div class="tdbook-page left">${left}</div><div class="tdbook-spine"></div><div class="tdbook-page right">${right}</div></div>
    <div class="tdbook-nav">${nav}</div></div>`;
}
// Índex del camp: a l'esquerra, la introducció; a la dreta, l'índex (només text i pàgina).
// Les que no tens ixen amb interrogants.
const TD_FIELD_INTRO = {
  uniq: "Les criatures que t'han regalat: cadascuna és l'única que hi ha.",
  alg: "Criatures fetes de símbols matemàtics: sumes, vectors, matrius i determinants que prenen vida amb el que estudies. Colpegen fort i controlen el camí.",
  prg: "Criatures fetes de codi: puntuació, condicions i compiladors. Ràpides, llestes i plenes de trucs.",
  fau: "Criatures de la fauna: caça i pesca. Observen de lluny, enganxen i arrosseguen, enverinen i fan recular les distraccions pel camí.",
  maq: "Criatures de la màquina: bobines, condensadors i corrent elèctric. Carreguen energia i la descarreguen de colp, saltant d'una distracció a l'altra.",
  mnt: "Criatures del mateix bosc: pins, anells de tronc, foc controlat i carrasques velles. Aguanten el camí i protegixen les del costat.",
  pin: "El quadern de camp: brúixoles, llavors que volen lluny, anelles de marcatge i el projecte que ho ajunta tot.",
  dad: "Criatures de lògica i estadística: taules de veritat, quantificadors, lleis i simulacions. Juguen amb l'atzar i amb les probabilitats.",
  cns: "Criatures de la conservació del medi: glans, fongs, passos de fauna i flora protegida. Cuiden el camí i fan créixer coses on passen les distraccions.",
};
function tdIndexPages(tab, list) {
  const f = tab === "uniq" ? { icon: "🎁", name: "Úniques", classes: [] } : TD_SUBJECTS[tab], have = list.filter(tdKnown).length;
  const row = (id, i) => {
    const d = TD_DEFENDERS[id], o = tdKnown(id);
    const rr = tdShownRar(id);
    return `<li><button class="tdbook-idx${o ? "" : " unknown"}${td.owned[id] && !tdForgedInto(id) && !td.seenDef?.[id] ? " td-news" : ""}" data-goto="${i + 1}" style="--rc:${rr.color}">
      <span class="tdbook-idx-name">${o ? d.name : "???"}</span><span class="tdbook-idx-rar t-${d.rar}">${rr.name}</span>
      <span class="tdbook-idx-dots"></span><span class="tdbook-idx-pg">${i + 2}</span></button></li>`;
  };
  return [`<div class="tdbook-intro"><div class="tdbook-intro-icon">${f.icon}</div><h3 class="tdbook-name">${f.name}</h3>
      <p class="tdbook-text">${TD_FIELD_INTRO[tab] || ""}</p>
      ${tab === "uniq" ? `<p class="tdbook-text muted">Criatures de regal: no ixen a l'altar. Arriben a ★5, pugen de nivell amb saber i serveixen a totes les sales i a tots els planetes (fan el mal que toca al planeta on estàs).</p>`
        : `<p class="tdbook-text muted"><strong>Assignatures:</strong> ${f.classes.join(", ")}.</p>
      <p class="tdbook-text muted">Invoca-les a l'altar amb pergamins de ${f.name}; la mítica és raríssima a l'altar, però és segura amb un ${TD_MYTHIC_GRADE} o més en un examen final.</p>`}
      <p class="tdbook-intro-count">En tens <strong>${have}</strong> de <strong>${list.length}</strong></p></div>`,
    `<h3 class="tdbook-name">Índex</h3><ol class="tdbook-index">${list.map(row).join("")}</ol>`];
}
// a l'Abisme, la fase de la Matrícula de la Terra (i, en proves, triar-la i triar quina t'endus)
function tdWoundHtml(id, r) {
  if (r.wound == null) return "";
  const p = r.wound, carry = tdA2Carry(tdBase(tdRoom)) === id, neo = TD_MODE_PLANET[tdRoom] === "metropoli", gla = TD_MODE_PLANET[tdRoom] === "glacera", forja = TD_MODE_PLANET[tdRoom] === "forja", FS = forja ? TD_MH_PHASES_FORJA : gla ? TD_MH_PHASES_GLAC : neo ? TD_MH_PHASES_METRO : TD_MH_PHASES;
  const ph = FS[p], next = FS[p + 1]; // (15/12) a la Metròpoli, noms de ciutat
  // (la fase abissal és una sorpresa: fins que arriba, la 3 es mostra com si fora l'última)
  const what = ["tir normal, sense habilitat", "tir normal, sense habilitat", "habilitat, sense especial", "habilitat i especial: ja està adaptada", forja ? "forma final del nucli, imbuïda amb la Gemma del nucli, amb dos elements de la Forja" : gla ? "forma final boreal, imbuïda amb la Gemma d'aurora, amb un element de gel" : neo ? "forma final de neó, imbuïda amb la Gemma de neó, amb un element de ciutat" : "forma final, fusionada amb l'Abisme, amb segon element"][p];
  const state = `<p class="tdbook-text" style="color:${ph.color}"><strong>${p >= 3 ? "" : `Fase ${p} · `}${ph.name}</strong>: ${Math.round(ph.mult * 100)} % del mal, ${what}.${next && p < 3 ? ` Següent fase en superar el món ${next.worlds} ${tdPlanetDe(TD_MODE_PLANET[tdRoom])}.` : ""}</p>`;
  const test = cloudProd() ? "" : `<div class="tdbook-wtest"><span class="muted">🧪 Proves · fase:</span>${TD_MH_PHASES.slice(0, tdA2GemPlanet(tdRoom) ? 5 : 4).map((f, n) => `<button class="tdbook-filter${p === n ? " on" : ""}" data-wlvl="${n}" title="${f.name}" style="--fc:${f.color}">${n}</button>`).join("")}
      ${carry ? `<span class="muted">· és la que t'has endut</span>` : `<button class="tdbook-filter" data-wcarry="${id}">Endur-me-la</button>`}</div>`;
  const gem = carry && tdA2Gem(tdRoom) ? `<p class="tdbook-text" style="color:${tdA2GemOf(tdRoom).in}">💎 Tens la ${tdA2GemOf(tdRoom).name}: porta-la a l'altar (Fusió) per a imbuir aquesta arma.</p>` : "";
  return state + gem + test;
}
// la categoria que es mostra (a l'Abisme, la Matrícula de la Terra en té una per fase, verdosa i grisenca; l'abissal, lila)
function tdShownRar(id) {
  const d = TD_DEFENDERS[id];
  if (d.phase != null) return { ...(d.forjaMH ? TD_MH_PHASES_FORJA : d.glacMH ? TD_MH_PHASES_GLAC : d.metroMH ? TD_MH_PHASES_METRO : TD_MH_PHASES)[d.phase], wound: d.phase };
  return { ...TD_RARITIES[d.rar], wound: null };
}
function tdCreaturePages(id) {
  if ((td.owned[id] || tdForgedInto(id)) && !td.seenDef?.[id] && !tdViewingOf) { (td.seenDef ||= {})[id] = 1; tdSave(); } // ja l'has vista (també les fusionades)
  const d = TD_DEFENDERS[id], o = td.owned[id], r = tdShownRar(id);
  if (!o && tdForgedInto(id)) return tdReadPages(id); // fusionada en una Matrícula: es pot llegir, però ja no es fa servir
  if (!o) return [`<div class="tdbook-art locked" style="--rc:${r.color}"><span class="tdbook-q">?</span></div><h3 class="tdbook-name">???</h3><div class="tdbook-rar" style="color:${r.color}">${r.name}</div>`,
    `<p class="tdbook-text">${d.rar === "mh" ? "Encara no la tens." : tdForgedInto(id) ? `L'has convertida en ${TD_DEFENDERS[tdForgedInto(id)].name}: les còpies que en traus van a ella.` : "Encara no has invocat aquesta criatura."}</p><p class="tdbook-text muted">${d.rar === "mh" ? `Matrícula d'Honor: ${tdForgeHow(id)} (altar → Fusió).` : d.rar === "mitic" ? `És raríssima a l'altar; segura traent un ${TD_MYTHIC_GRADE} o més a l'examen final d'una assignatura de ${TD_SUBJECTS[d.subj].name} (${TD_SUBJECTS[d.subj].classes.join(", ")}).` : `Pot eixir a l'altar, amb pergamins de ${TD_SUBJECTS[d.subj].name}.`}</p>`];
  const st = tdStats(id), next = tdNextStar(id), cap = tdLevelCap(id);
  const cost = o.level < cap ? tdLevelCost(d.rar, o.level) : null;
  // millores de l'habilitat: per estreles i per nivell
  const steps = [...TD_ABILITY_LEVELS.map(l => [`Nv. ${l}`, o.level >= l]), ["★3", st.stars >= 3], ["★5", st.stars >= 5]];
  const lvlBtn = cost != null ? `<button data-lvl="${id}" ${td.saber < cost ? "disabled" : ""}>⬆ Nv. ${o.level + 1} · ✨ ${fmtNum(cost)}</button>`
    : `<button disabled>${o.level >= TD_LEVEL_MAX ? "Nivell màxim" : `Cal ★${st.stars + 1}`}</button>`;
  // pàgina esquerra: dalt (1/3) la fitxa (dibuix, nom, raresa, estreles, còpies); baix (2/3) el combat de demostració
  return [`<div class="tdbook-creature"><div class="tdbook-head">
      <div class="tdbook-art rar-${d.rar}${r.wound != null ? ` wounded ph${r.wound}` : ""}" style="${r.wound != null ? `--rc:${r.color}` : ""}">${tdCreatureSvg(id)}</div>
      <div class="tdbook-id"><h3 class="tdbook-name">${d.name}</h3>
        <div class="tdbook-rar t-${d.rar}" style="color:${r.color}">${r.name}</div><div class="tdbook-stars">${tdStarStr(st.stars)}</div>
        <div class="tdbook-prog" title="Còpies per a la següent estrela"><div style="transform:scaleX(${next ? Math.min(1, next.have / next.need) : 1})"></div>
          <span>${next ? `${next.have} / ${next.need}` : "MÀX"}</span></div>
        ${tdCanBuyCopy(id) ? `<button class="secondary small tdbook-buy" data-buy="${id}" ${(td.stelles[tdBase(tdModeOf(id))] || 0) < tdCopyPrice(id) ? "disabled" : ""} title="Tens ${td.stelles[tdBase(tdModeOf(id))] || 0} ${TD_POINTS[tdBase(tdModeOf(id))].name}">+1 còpia · ${TD_POINTS[tdBase(tdModeOf(id))].icon} ${tdCopyPrice(id)}</button>` : ""}
        ${next && next.have >= next.need ? `<button class="tdbook-ascend" data-ascend="${id}" ${td.saber < tdAscendCost(id) ? "disabled" : ""}>⭐ Pujar a ★${st.stars + 1} · ✨ ${fmtNum(tdAscendCost(id))}</button>` : ""}</div></div>
      <iframe class="tdbook-arena" src="tddemo.html?d=${id}${r.wound != null ? `&w=${r.wound}` : ""}" title="Demostració: ${d.name} en combat" tabindex="-1"></iframe></div>`,
    `<p class="tdbook-text">${d.desc}</p>${["tio", "estrellareis"].includes(id) && typeof tdFusioHtml === "function" ? tdFusioHtml() : ""}${d.rar === "mh" ? `<p class="tdbook-text muted">Matrícula d'Honor: ${tdForgeHow(id)}.</p>` : ""}${tdWoundHtml(id, r)}
     <table class="tdbook-stats"><tr><th>Nivell</th><td>${o.level} / ${cap}${cap < TD_LEVEL_MAX ? ` <span class="muted">(més amb ★${st.stars + 1})</span>` : ""}</td></tr><tr><th>Dany</th><td>${tdDmgText(id, st.dmg)}</td></tr>
       <tr><th>Velocitat</th><td>${st.rate.toFixed(2)} / s</td></tr><tr><th>Abast</th><td>${Math.round(st.range)}</td></tr><tr><th>Cost</th><td>🔮 ${d.cost}</td></tr>
       <tr><th>Element</th><td>${tdElemTag(d.el, d.el2)}</td></tr>
       ${d.special?.type === "align" ? `<tr><th>Paràlisi</th><td>${String(+(d.special.dur * st.ability).toFixed(1)).replace(".", ",")} s <span class="muted">(puja amb l'habilitat)</span></td></tr>` : ""}
       <tr><th>Habilitat</th><td>×${st.ability.toFixed(2).replace(".", ",")} <span class="tdbook-steps">${steps.map(([t, on]) => `<span class="${on ? "on" : ""}">${t}</span>`).join("")}</span></td></tr></table>
     <div class="tdbook-btns tdbook-fix">${lvlBtn}
       <button class="secondary" data-team="${id}" title="${tdInTeam(id) ? "Traure de l'equip" : "Posar a l'equip"}">${tdInTeam(id) ? "➖" : "➕"}<span class="lbl"> Equip</span></button>
       <button class="secondary tdbook-fav${td.favs.includes(id) ? " on" : ""}" data-fav="${id}" aria-pressed="${td.favs.includes(id)}" title="Preferida: ix primer a la llista de l'equip">${td.favs.includes(id) ? "★" : "☆"}<span class="lbl"> Preferida</span></button></div>`]; // (08/12: els botons de millorar, fixos baix de la pàgina: .tdbook-fix, sempre a la vista)
}
// Pàgines només de lectura (les criatures fusionades i el grimori de la nau): dibuix, combat de demostració, què fa i
// les dades. extra: més coses davall del nom (p. ex. la forma abissal d'una Matrícula)
function tdReadPages(id, { where = "", extra = "" } = {}) {
  const d = TD_DEFENDERS[id], o = td.owned[id], r = tdShownRar(id), into = !o && tdForgedInto(id);
  const st = o ? tdStats(id) : null;
  return [`<div class="tdbook-creature"><div class="tdbook-head">
      <div class="tdbook-art rar-${d.rar}${r.wound != null ? ` wounded ph${r.wound}` : ""}" style="${r.wound != null ? `--rc:${r.color}` : ""}">${tdCreatureSvg(id)}</div>
      <div class="tdbook-id"><h3 class="tdbook-name">${d.name}</h3><div class="tdbook-rar t-${d.rar}" style="color:${r.color}">${r.name}</div>
        ${st ? `<div class="tdbook-stars">${tdStarStr(st.stars)}</div>` : ""}${where ? `<div class="tdbook-where">${where}</div>` : ""}
        ${into ? `<div class="tdbook-fused">🎓 Fusionada en ${TD_DEFENDERS[into].name}</div>` : ""}${extra}</div></div>
      <iframe class="tdbook-arena" src="tddemo.html?d=${id}${r.wound != null ? `&w=${r.wound}` : ""}" title="Demostració: ${d.name} en combat" tabindex="-1"></iframe></div>`,
    `<p class="tdbook-text">${d.desc}</p>${into ? `<p class="tdbook-text muted">La vas fusionar per a fer ${TD_DEFENDERS[into].name}: ja no es pot portar a l'equip, però ací es queda escrita.</p>` : ""}
     <table class="tdbook-stats">${st ? `<tr><th>Nivell</th><td>${o.level}</td></tr>` : ""}<tr><th>Dany</th><td>${st ? tdDmgText(id, st.dmg) : d.dmg}</td></tr>
       <tr><th>Velocitat</th><td>${(st ? st.rate : d.rate).toFixed(2)} / s</td></tr><tr><th>Abast</th><td>${Math.round(st ? st.range : d.range)}</td></tr>
       <tr><th>Cost</th><td>🔮 ${d.cost}</td></tr><tr><th>Element</th><td>${tdElemTag(d.el, d.el2)}</td></tr></table>`];
}
// Índex del bestiari: introducció a l'esquerra i, a la dreta, les distraccions (les que no has vist, amb interrogants)
function tdBeastIndexPages(list, planet = "terra") {
  const seen = list.filter(id => td.seen.includes(id)).length;
  const row = (id, i) => {
    const e = tdEnemy(id), o = td.seen.includes(id);
    return `<li><button class="tdbook-idx${o ? "" : " unknown"}" data-goto="${i + 1}" style="--rc:${e.boss ? "#ff5a4a" : "#aab3c0"}">
      <span class="tdbook-idx-name">${o ? e.name : "???"}</span>${e.boss ? `<span class="tdbook-idx-rar">Cap</span>` : ""}
      <span class="tdbook-idx-dots"></span><span class="tdbook-idx-pg">${i + 2}</span></button></li>`;
  };
  if (planet === "nadal") return [`<div class="tdbook-intro"><div class="tdbook-intro-icon">🎄</div><h3 class="tdbook-name">Bestiari · Nadal</h3>
      <p class="tdbook-text">Els joguets que ningú recordava. L'Oblit els ha donat corda, però encara saben jugar.</p>
      <p class="tdbook-intro-count">N'has vist <strong>${seen}</strong> de <strong>${list.length}</strong></p></div>`, `<h3 class="tdbook-name">Índex</h3><ol class="tdbook-index">${list.map(row).join("")}</ol>`];
  const forest = tdBase(tdRoom) === "forestal", intro = { metropoli: "L'Obsolescència i la Ferralla: màquines fetes per a trencar-se i tot el que la ciutat llança. Ataquen les dues sales.",
    glacera: forest ? "El Desgel: el que ho fon tot. Quasi tot és de veres: passa ara mateix a la taigà, quan el gel del terra es desfà." : "El Zero Absolut: el que ho congela tot. Dades, pantalles i programes que es van quedar parats i no han tornat.",
    forja: forest ? "La Cendra: el que queda quan ho has cremat tot. Tapa el que volia tornar a créixer." : "El Sobreescalfament: màquines i programes que ja no saben parar. Són la cara de l'Oblit que crema el que més estima." }[planet];
  return [`<div class="tdbook-intro"><div class="tdbook-intro-icon">${planet === "terra" ? "🔔" : tdPlanetIcon(planet)}</div><h3 class="tdbook-name">Bestiari · ${tdPlanetName(planet)}</h3>
      <p class="tdbook-text">${intro || (planet === "abisme" ? (tdBase(tdRoom) === "forestal" ? "La Marea Negra: el petroli i el plàstic que ofeguen el bosc de kelp. Són la cara de l'Oblit que embruta el que toca." : "El Silenci: el que es menja el senyal dels cables submarins. Són la cara de l'Oblit que talla el que es diu.") : tdBase(tdRoom) === "forestal" ? "Les distraccions de sempre (notificacions, son, procrastinació…), però al bosc es disfressen de bestioles i plantes. Cada una té el seu truc." : "Les distraccions que intenten arribar al cristall mentre estudies: notificacions, son, procrastinació… Cada una té el seu truc.")}</p>
      <p class="tdbook-text muted">Una pàgina s'escriu sola la primera vegada que una t'ataca. Els caps apareixen a les onades 5 i 10 i deixen artefactes.</p>
      <p class="tdbook-intro-count">N'has vist <strong>${seen}</strong> de <strong>${list.length}</strong></p></div>`,
    `<h3 class="tdbook-name">Índex</h3><ol class="tdbook-index">${list.map(row).join("")}</ol>`];
}
function tdBeastPages(id) {
  const e = tdEnemy(id), seen = td.seen.includes(id);
  if (!seen) return [`<div class="tdbook-art locked">${tdEnemySvg(id)}</div><h3 class="tdbook-name">???</h3>`, `<p class="tdbook-text">Encara no t'ha atacat.</p>`];
  return [`<div class="tdbook-art">${tdEnemySvg(id)}</div><h3 class="tdbook-name">${e.name}</h3>${e.look ? `<div class="tdbook-rar look">${e.look}</div>` : ""}${e.boss ? '<div class="tdbook-rar boss">CAP</div>' : ""}`,
    `<p class="tdbook-text tdbook-lore">${e.lore || ""}</p><p class="tdbook-text"><strong>Habilitat:</strong> ${e.desc}${e.boss ? ` <strong>Si arriba al cristall, en lleva ${TD_IDLE.bossLives}.</strong>` : ""}</p><table class="tdbook-stats"><tr><th>Vida</th><td>${Math.round(e.hp * TD_DIFFICULTY.hp)} <span class="muted">(+${Math.round(TD_WAVE_HP * (e.boss ? 50 : 100))} % per onada)</span></td></tr>
      <tr><th>Velocitat</th><td>${e.speed}</td></tr><tr><th>Dany al cristall</th><td>${e.boss ? TD_IDLE.bossLives : e.lives}</td></tr>
      ${e.weak ? `<tr><th>Feble a</th><td>${tdElemTag(e.weak)} <span class="muted">×${String(TD_ELEM_WEAK).replace(".", ",")}</span></td></tr>` : ""}
      ${e.strong ? `<tr><th>Forta contra</th><td>${tdElemTag(e.strong)} <span class="muted">×${String(TD_ELEM_STRONG).replace(".", ",")}</span></td></tr>` : ""}</table>
      ${e.why ? `<p class="tdbook-text muted">${e.why}</p>` : ""}`];
}
function tdTeamPages() {
  const team = tdTeam(tdRoom), max = tdTeamMax(tdRoom), slots = Array.from({ length: max }, (_, i) => team[i] || null);
  // les preferides, primer; després, per assignatura i raresa
  const owned = Object.keys(TD_DEFENDERS).filter(id => td.owned[id] && tdModeOf(id) === tdRoom)
    .filter(id => tdTeamFilter === "all" || (tdTeamFilter === "fav" ? td.favs.includes(id) : TD_DEFENDERS[id].subj === tdTeamFilter))
    .sort((a, b) => (td.favs.includes(b) - td.favs.includes(a)) || TD_TEAM_SORTS[tdTeamSort][1](a, b) || TD_DEFENDERS[a].name.localeCompare(TD_DEFENDERS[b].name));
  if (!["all", "fav", ...tdFields()].includes(tdTeamFilter)) tdTeamFilter = "all";
  const filters = [["all", "Totes"], ["fav", "★ Preferides"], ...tdFields().map(s => [s, `${TD_SUBJECTS[s].icon} ${TD_SUBJECTS[s].short}`])];
  // a l'Abisme, un buit de més sempre ple: la Matrícula que t'has endut de la Terra, ferida (encara s'ha d'adaptar)
  const carry = TD_MODE_BASE[tdRoom] && typeof tdA2Carry === "function" ? tdA2Carry(tdBase(tdRoom)) : null;
  const carrySlot = carry ? `<div class="tdbook-tslot rar-mh wounded" title="${TD_DEFENDERS[carry].name}: la Matrícula d'Honor ${tdPlanetDe(TD_A2_PLANETS[TD_MODE_PLANET[tdRoom]].prev)}, ${tdShownRar(carry).name.toLowerCase()} ${tdPlanetA(TD_MODE_PLANET[tdRoom])} (fase ${tdShownRar(carry).wound ?? 4} de ${TD_MODE_PLANET[tdRoom] === "abisme" ? 4 : 3}). Sempre va a l'equip (no es pot traure).">${tdCreatureSvg(carry)}<span class="tdbook-wtag" style="color:${tdShownRar(carry).color}">🔧 ${tdShownRar(carry).name}</span></div>` : "";
  return [`<h3 class="tdbook-name">Equip</h3><p class="tdbook-text muted">Les ${max} criatures que portes al combat${carry ? `, més la Matrícula ${tdPlanetDe(TD_A2_PLANETS[TD_MODE_PLANET[tdRoom]].prev)} (ferida: sempre hi va)` : ""}. Toca'n una per a traure-la.</p>
      <div class="tdbook-team${slots.length + (carry ? 1 : 0) > 6 ? " many" : ""}">${carrySlot}${slots.map(id => id ? `<button class="tdbook-tslot rar-${TD_DEFENDERS[id].rar}" data-team="${id}" title="Traure ${TD_DEFENDERS[id].name} · ${TD_ELEMENTS[TD_DEFENDERS[id].el].name}">${tdElemDot(id)}${tdCreatureSvg(id)}<span>${TD_DEFENDERS[id].name}</span><span class="tdbook-cost">🔮 ${TD_DEFENDERS[id].cost}</span></button>`
        : `<div class="tdbook-tslot empty">+</div>`).join("")}</div>`,
    `<h3 class="tdbook-name">Les teues criatures</h3>
      <div class="tdbook-filters">${filters.map(([f, l]) => `<button class="tdbook-filter${tdTeamFilter === f ? " on" : ""}" data-filter="${f}">${l}</button>`).join("")}</div>
      <div class="tdbook-filters tdbook-sorts"><span class="muted">Ordenar:</span>${Object.entries(TD_TEAM_SORTS).map(([k, [l]]) => `<button class="tdbook-filter${tdTeamSort === k ? " on" : ""}" data-tsort="${k}" aria-pressed="${tdTeamSort === k}">${l}</button>`).join("")}</div>
      ${owned.length ? "" : `<p class="tdbook-text muted">${tdTeamFilter === "fav" ? "Encara no tens preferides: marca-les amb ☆ a les pàgines del grimori." : "No en tens cap d'aquest camp."}</p>`}
      <div class="tdbook-owned">${owned.map(id => `<button class="tdbook-mini rar-${TD_DEFENDERS[id].rar}${tdInTeam(id) ? " inteam" : ""}${td.favs.includes(id) ? " fav" : ""}" data-team="${id}" title="${TD_DEFENDERS[id].name} · ${TD_ELEMENTS[TD_DEFENDERS[id].el].name} · ${TD_DEFENDERS[id].cost} de maná">${tdElemDot(id)}${tdCreatureSvg(id)}<span class="tdbook-cost">🔮 ${TD_DEFENDERS[id].cost}</span></button>`).join("")}</div>`];
}
// Passar pàgina com en un llibre de veritat: la fulla gira sobre el llom (davant, la pàgina vella; darrere, la nova)
// i el que hi ha davall no canvia fins que la fulla cau. En mòbil (una pàgina damunt de l'altra), es fon.
function tdTurnPage(dir, to = null) {
  const spread = document.querySelector(".tdbook-spread");
  if (!spread) return;
  if (spread.dataset.turning) spread.tdEndTurn?.(); // un altre toc mentre gira: la fulla d'ara cau de colp i passa la següent
  if (to != null) { if (to === tdBook.page) return; dir = to > tdBook.page ? 1 : -1; }
  // les còpies de pàgina que fan la fulla no porten el combat de demostració (un iframe que es tornaria a carregar i
  // començaria de nou): un requadre quiet en el seu lloc. El de veritat només es carrega una vegada, al seu lloc final.
  const still = html => html.replace(/<iframe class="tdbook-arena"[^>]*><\/iframe>/g, '<div class="tdbook-arena still"></div>');
  const oldL = still(spread.querySelector(".left").innerHTML), oldR = still(spread.querySelector(".right").innerHTML);
  tdBook.page = to != null ? to : tdBook.page + dir;
  tdRenderPanel();
  const sp = document.querySelector(".tdbook-spread");
  if (getComputedStyle(sp).gridTemplateColumns.split(" ").length < 3 || matchMedia("(prefers-reduced-motion: reduce)").matches) { sp.classList.add("fade-in"); return; }
  sp.dataset.turning = "1";
  const under = sp.querySelector(dir > 0 ? ".left" : ".right"), newUnder = under.innerHTML;
  const newFace = still(newUnder);
  under.innerHTML = dir > 0 ? oldL : oldR; // davall, la pàgina vella fins que la tapa la fulla
  const leaf = document.createElement("div");
  leaf.className = `tdbook-leaf ${dir > 0 ? "next" : "prev"}`;
  leaf.innerHTML = `<div class="tdbook-page face front ${dir > 0 ? "right" : "left"}">${dir > 0 ? oldR : oldL}</div>
    <div class="tdbook-page face back ${dir > 0 ? "left" : "right"}">${newFace}</div>`;
  sp.appendChild(leaf);
  // en acabar de girar, la pàgina nova al seu lloc. També per temps: si l'animació no arriba a acabar (el llibre
  // amagat, el mòbil que no anima), la fulla vella es quedava damunt (amb l'índex d'abans, encara il·luminat)
  let done = false;
  const finish = () => { if (done) return; done = true; under.innerHTML = newUnder; leaf.remove(); delete sp.dataset.turning; sp.tdEndTurn = null; tdArenaWatch(); };
  sp.tdEndTurn = finish;
  leaf.addEventListener("animationend", ev => { if (ev.target === leaf) finish(); });
  setTimeout(finish, 500);
}
function tdToggleTeam(id) {
  if (!td.owned[id]) return;
  const mine = tdTeam(tdModeOf(id)), uq = tdUniq(id) ? (td.uniqTeam[tdRoom] ||= []) : null; // (les Úniques: l'equip d'esta sala)
  if (tdInTeam(id)) {
    if (mine.length <= 1) { toast("Cal almenys una criatura a l'equip", "bad"); return; }
    if (uq) td.uniqTeam[tdRoom] = uq.filter(t => t !== id); else td.team = td.team.filter(t => t !== id);
    if (tdb?.world.mode === tdModeOf(id)) tdbPruneTeam(); // si el món va sol, ix del camp ara
  } else {
    if (mine.length >= tdTeamMax(tdModeOf(id))) { toast(`L'equip ja té ${tdTeamMax(tdModeOf(id))} criatures: trau-ne una abans`, "bad"); return; }
    if (uq) uq.push(id); else td.team.push(id);
  }
  tdSave();
  tdRenderPanel();
}
// ---- registre (el llibre de la prestatgeria): tot el que s'ha apuntat per camp (activitats, pàgines, exàmens i notes)
let tdRecEdit = null; // (14/12) la nota que s'està corregint (la seua posició a td.record.exams)
function tdRecordHtml() {
  if (!tdFields().includes(tdSubj)) tdSubj = tdFields()[0];
  const R = td.record, f = tdSubj, F = TD_SUBJECTS[f], acts = R.acts[f] || {};
  const all = tdFields().reduce((n, s) => n + Object.values(R.acts[s] || {}).reduce((a, b) => a + b, 0), 0);
  const ex = R.exams.filter(e => e.f === f), avg = l => l.length ? (l.reduce((a, e) => a + e.nota, 0) / l.length) : null;
  const fmt = n => n == null ? "—" : n.toFixed(1).replace(".", ",");
  const byCls = F.classes.map(c => [c, ex.filter(e => e.cls === c)]).filter(([, l]) => l.length);
  const noCls = ex.filter(e => !e.cls);
  const date = t => t ? new Date(t).toLocaleDateString("ca", { day: "numeric", month: "short" }) : "";
  const grade = e => `<button class="td-rec-grade${e.nota >= 5 ? "" : " fail"}${e.final ? " final" : ""}${tdRecEdit === R.exams.indexOf(e) ? " editing" : ""}" data-recedit="${R.exams.indexOf(e)}" title="${e.final ? "Final" : "Parcial"} · ${date(e.t)} · toca per a corregir-la">${fmt(e.nota)}</button>`;
  const ed = R.exams[tdRecEdit]?.f === f ? R.exams[tdRecEdit] : null, edI = tdRecEdit;
  const editor = ed && !tdViewingOf ? `<div class="td-rec-edit"><strong>✏️ Corregir la nota del ${date(ed.t)}</strong>
      <label>Nota <input id="td-recnota" type="number" min="0" max="10" step="0.1" value="${ed.nota}"></label>
      <label><input id="td-recfinal" type="checkbox"${ed.final ? " checked" : ""}> Examen final</label>
      ${F.classes.length ? `<label>Assignatura <select id="td-reccls"><option value="">Sense assignatura</option>${F.classes.map(c => `<option${c === ed.cls ? " selected" : ""}>${c}</option>`).join("")}</select></label>` : ""}
      <div class="td-rec-edit-btns"><button class="primary small" data-recsave="${edI}">Desa</button><button class="secondary small" data-recdel="${edI}">Esborra-la</button><button class="secondary small" data-recx="1">Cancel·la</button></div>
      <small class="muted">Els pergamins de la diferència es sumen o es resten.</small></div>` : "";
  return `<div class="td-record"><button class="secondary small td-rec-back" data-go="study">← Prestatgeria</button>
    <div class="td-rec-sum"><span>📅 <strong>${R.days.length}</strong> dies estudiant</span><span>📚 <strong>${all}</strong> coses apuntades</span>
      <span>🎓 <strong>${R.exams.filter(e => tdFields().includes(e.f)).length}</strong> exàmens · mitjana <strong>${fmt(avg(R.exams.filter(e => tdFields().includes(e.f))))}</strong></span></div>
    ${tdSubjTabs()}
    <div class="td-rec-cols">
      <section><h4>${F.icon} Què has fet de ${F.name}</h4>
        <ul class="td-rec-acts">${TD_ACTIVITIES.map(a => `<li><span>${a.icon} ${a.name}</span><strong>${acts[a.id] || 0}</strong></li>`).join("")}</ul>
        <p class="muted">${acts.resum ? `📝 ${acts.resum} ${acts.resum === 1 ? "pàgina" : "pàgines"} de resum · ` : ""}✏️ ${(acts.exercici || 0) + (acts.llarg || 0)} fulls i problemes · 🏫 ${acts.classe || 0} classes</p></section>
      <section><h4>🎓 Notes</h4>
        ${byCls.length || noCls.length ? `<ul class="td-rec-exams">${byCls.map(([c, l]) => `<li><span>${c}</span><span class="td-rec-grades">${l.map(grade).join("")}</span><small>mitjana ${fmt(avg(l))}</small></li>`).join("")}
          ${noCls.length ? `<li><span>Sense assignatura</span><span class="td-rec-grades">${noCls.map(grade).join("")}</span><small>mitjana ${fmt(avg(noCls))}</small></li>` : ""}</ul>
          <p class="muted">Vora daurada: examen final. En roig: suspés. Toca una nota per a corregir-la o esborrar-la.</p>${editor}` : `<p class="muted">Encara no has apuntat cap examen de ${F.name}: es fa al llibre d'exàmens de la prestatgeria.</p>`}</section></div></div>`;
}

const tdBestiaryHtml = () => tdBookHtml("bestiary");
const tdGrimoriHtml = () => tdBookHtml("grimori");

// ---- portal (mons)
// La Matrícula d'Honor que dona el món a l'onada 100: la primera vegada, la recepta o la pedra; si ja la tens, una còpia
// cada vegada que el tornes a acabar (les còpies la pugen d'estrela)
// (20/12) el que dona acabar els mons que no donen Matrícula (es veu, com la Matrícula, quan ja l'has acabat)
const TD_WORLD_PRIZES = {
  5: ["∞", "Sense límit", "Al combat, després del ×2: totes les criatures iguals que vulgues"], 105: "5",
  6: ["👥", "Un buit més a l'equip", "I el Cor de la Terra: s'obri l'Abisme"], 106: "6",
  205: ["💎", "Gemma de l'Abisme", "A l'altar: imbuir la teua Matrícula"], 305: "205",
  206: ["🫀", "El Cor de l'Abisme", "S'obri la Metròpoli"], 306: "206",
  405: ["💎", "Gemma de neó", "A l'altar: imbuir la teua Matrícula"], 505: "405",
  406: ["💎", "Cristall unit", "Per a tots els planetes · +1 buit · +100.000 ✨"], 506: "406",
  605: ["💎", "Gemma d'aurora", "A l'altar: imbuir la teua Matrícula"], 705: "605",
  606: ["👕", "Armari d'aparença", "A l'estudiant: tria què es veu, sense perdre els efectes"], 706: "606",
};
function tdWorldPrizeHtml(w) {
  let P = TD_WORLD_PRIZES[w.id]; if (typeof P === "string") P = TD_WORLD_PRIZES[P]; if (!P) return "";
  const done = td.worlds[w.id]?.clears > 0;
  if (!done) return `<div class="td-world-mh secret" title="Acaba'l per a saber què dona"><span class="td-world-mh-art td-world-mh-q">?</span>
    <span class="td-world-mh-txt"><b>🎁 ???</b><span>Onada ${TD_IDLE.waves}: una sorpresa</span></span></div>`;
  return `<div class="td-world-mh own prize" title="${P[1]}: ${P[2]}"><span class="td-world-mh-art td-world-mh-ico">${P[0]}</span>
    <span class="td-world-mh-txt"><b>🎁 ${P[1]}</b><span>${P[2]}</span></span></div>`;
}
function tdWorldMhHtml(w) {
  const k = Object.keys(TD_FORGE).find(id => TD_FORGE[id].world === w.id);
  if (!k) return tdWorldPrizeHtml(w);
  const d = TD_DEFENDERS[k], o = td.owned[k], F = TD_FORGE[k];
  // (16/12) no es mostra què dona fins que s'acaba: abans, només un misteri (ho demana el Marc)
  if (!o && !td.forge.includes(k) && !(td.worlds[w.id]?.clears > 0)) return `<div class="td-world-mh secret" title="Acaba'l per a saber què dona"><span class="td-world-mh-art td-world-mh-q">?</span>
    <span class="td-world-mh-txt"><b>🎓 ???</b><span>Onada ${TD_IDLE.waves}: una sorpresa</span></span></div>`;
  const stars = o ? tdStars(k) : 0, next = o ? tdNextStar(k) : null; // les Matrícules: 1 còpia per estrela (tdStarCopies)
  const what = o ? (!next ? "★ màxim: cada passada, saber" : next.have >= next.need ? `Ja pots pujar-la a ★${stars + 1} (al grimori)` : `+1 còpia cada passada · ${next.have}/${next.need} per a ★${stars + 1}`)
    : td.forge.includes(k) ? (F.from ? "📜 Recepta a l'altar → Fusió" : "💎 Pedra a l'altar → Fusió") : `Onada ${TD_IDLE.waves}: ${F.from ? "📜 recepta" : "💎 pedra"}`;
  return `<div class="td-world-mh${o ? " own" : ""}" title="Matrícula d'Honor del món: ${d.name}. ${what}"><span class="td-world-mh-art">${tdCreatureSvg(k)}</span>
    <span class="td-world-mh-txt"><b>🎓 ${d.name}</b>${o ? ` <span class="td-world-mh-st">${"★".repeat(stars)}</span>` : ""}<span>${what}</span></span></div>`;
}
function tdWorldsHtml() {
  return `<div class="td-portal"><aside class="td-portal-team" aria-label="El teu equip"><h4>Equip</h4>
      ${tdDeck(tdRoom).map(id => { const d = TD_DEFENDERS[id], s = tdStats(id), lent = !td.owned[id];
        return `<div class="td-portal-mon rar-${d.rar}${lent ? " lent" : ""}" title="${d.name} · ${TD_ELEMENTS[d.el].name}${d.el2 ? " + " + TD_ELEMENTS[d.el2].name : ""}${lent ? " · prestada" : ""}">${tdElemDot(id)}<span class="td-portal-art">${tdCreatureSvg(id)}</span>
          <span class="td-portal-name">${d.name}${lent ? " 🤝" : ""}</span><span class="muted">Nv. ${s.level} ${"★".repeat(s.stars)} · 🔮 ${d.cost}</span></div>`; }).join("")}
      <button class="secondary small" data-go="grimori">📖 Canviar l'equip</button></aside>
    <div class="td-portal-main"><p class="td-hint">${TD_IDLE.waves} onades per món, i no es perd mai el que has fet: si una onada va mal, es torna a fer. El combat continua sol encara que te'n vages. A la 50, ×4, mapa més gran i el món següent.</p>
    <div class="td-worlds">${TD_WORLDS.filter(w => w.mode === tdRoom && !w.event && (!tdMonApart(w) || tdApartObert(w))).map(w => {
      const p = td.worlds[w.id] || { best: 0, clears: 0 }, shut = tdWorldShut(w), prev = shut && TD_WORLDS.find(o => o.id === w.needs);
      const run = p.run, live = tdb?.idle && (tdb.world.base || tdb.world).id === w.id, now = live ? Math.max(1, tdb.wave) : run?.snap?.wave;
      const pct = Math.round(100 * Math.min(p.best, tdWorldOnades(w)) / tdWorldOnades(w));
      return `<div class="td-world${w.soon || shut ? " locked" : ""}${live ? " live" : ""}">${tdWorldMhHtml(w)}<div class="td-world-info"><strong>${w.secret ? "🛰️" : w.primavera ? "🌱" : `${tdWorldNum(w)}.`} ${w.name}</strong> <span class="muted">· ${w.layout}</span>
        ${w.soon ? `<div class="muted">Pròximament</div>` : shut ? `<div class="muted">Arriba a l'onada ${TD_IDLE.openAt} de «${prev.name}» per a obrir-lo</div>`
          : `<div class="td-world-bar" title="Millor onada: ${p.best} / ${tdWorldOnades(w)}"><i style="width:${pct}%"></i><b>${p.best} / ${tdWorldOnades(w)}</b></div>
          <div class="muted">${live ? `⚔️ En marxa · onada ${now}` : now ? `En pausa a l'onada ${now}` : "Encara no hi has jugat"}${p.clears ? ` · acabat ${p.clears}×` : ""}</div>`}</div>
        ${w.soon || shut ? "<span>🔒</span>" : `<div class="td-world-btns"><button data-play="${w.id}">${live ? "👀 Mirar" : now ? "▶ Continuar" : "▶ Jugar"}</button>
          ${run?.tens || live && tdRun(w.id).run?.tens ? `<button class="secondary small" data-wreset="${w.id}:10" title="Torna a com començava l'onada ${(run?.tens || tdRun(w.id).run.tens).wave}, amb les criatures i el maná d'aquell moment">↺ A l'onada ${(run?.tens || tdRun(w.id).run.tens).wave}</button>` : ""}
          ${now ? `<button class="secondary small" data-wreset="${w.id}:0" title="Des de l'onada 1, sense criatures posades">⟲ Des de 0</button>` : ""}</div>`}</div>`;
    }).join("")}</div></div></div>`;
}

// ---- cristall (millores)
// Cristall al centre: cada millora comprada encén una faceta més i el fa brillar més
function tdCrystalSvg(frac) {
  const F = 16, lit = Math.round(frac * F);
  // facetes: dos anells de triangles al voltant de l'eix (part de dalt i de baix del cristall)
  const top = [0, -120], mid = [[-62, -14], [-34, -4], [0, 2], [34, -4], [62, -14]], bot = [0, 120];
  const mid2 = [[-62, -14], [-30, -26], [0, -30], [30, -26], [62, -14]];
  const tri = [];
  for (let i = 0; i < 4; i++) tri.push([top, mid2[i], mid2[i + 1]]);
  for (let i = 0; i < 4; i++) tri.push([mid2[i], mid2[i + 1], mid[i + 1]], [mid2[i], mid[i], mid[i + 1]]);
  for (let i = 0; i < 4; i++) tri.push([mid[i], mid[i + 1], bot]);
  const order = tri.map((_, i) => i).sort((a, b) => ((a * 7) % F) - ((b * 7) % F)); // s'encenen escampades
  const on = new Set(order.slice(0, lit));
  return `<svg viewBox="-110 -150 220 300" class="td-crys" style="--g:${(0.12 + 0.75 * frac).toFixed(2)}">
    <defs><radialGradient id="td-crys-glow"><stop offset="0" stop-color="#7fe8ff" stop-opacity="0.9"/><stop offset="1" stop-color="#7fe8ff" stop-opacity="0"/></radialGradient></defs>
    <ellipse class="td-crys-glow" rx="${100 + 30 * frac}" ry="${130 + 30 * frac}" fill="url(#td-crys-glow)"/>
    ${tri.slice(0, F).map((t, i) => `<polygon points="${t.map(p => p.join(",")).join(" ")}" class="td-facet${on.has(i) ? " on" : ""}"/>`).join("")}
    <path d="M0 -120 L-62 -14 L0 120 L62 -14 Z" fill="none" stroke="#7fe8ff" stroke-width="3" stroke-linejoin="round"/></svg>`;
}
// La versió del bosc: una pedra de jade arrodonida (com un ou), feta de grills que s'encenen amb les millores
function tdJadeSvg(frac) {
  const F = 16, lit = Math.round(frac * F), egg = "M0 -112 C62 -112 78 -30 74 20 C70 82 36 116 0 116 C-36 116 -70 82 -74 20 C-78 -30 -62 -112 0 -112 Z";
  // grills: dos anells de sectors al voltant d'un nucli
  const seg = (r0, r1, a0, a1) => { const p = (rr, a) => `${(Math.cos(a) * rr * 0.72).toFixed(1)},${(Math.sin(a) * rr + 4).toFixed(1)}`;
    return `M${p(r0, a0)} L${p(r1, a0)} A${r1 * 0.72} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0 * 0.72} ${r0} 0 0 0 ${p(r0, a0)} Z`; };
  const cells = [];
  for (let i = 0; i < 8; i++) cells.push(seg(30, 70, i * Math.PI / 4, (i + 1) * Math.PI / 4), seg(70, 125, i * Math.PI / 4 + 0.39, (i + 1) * Math.PI / 4 + 0.39));
  const on = new Set(cells.map((_, i) => i).sort((a, b) => ((a * 7) % F) - ((b * 7) % F)).slice(0, lit));
  return `<svg viewBox="-110 -150 220 300" class="td-crys td-jade" style="--g:${(0.12 + 0.75 * frac).toFixed(2)}">
    <defs><radialGradient id="td-jade-glow"><stop offset="0" stop-color="#9ff07a" stop-opacity="0.9"/><stop offset="1" stop-color="#9ff07a" stop-opacity="0"/></radialGradient>
      <radialGradient id="td-jade-body" cx="0.38" cy="0.3"><stop offset="0" stop-color="#4fae6a"/><stop offset="0.7" stop-color="#1f6a3e"/><stop offset="1" stop-color="#0f3a22"/></radialGradient>
      <clipPath id="td-jade-clip"><path d="${egg}"/></clipPath></defs>
    <ellipse class="td-crys-glow" rx="${110 + 30 * frac}" ry="${135 + 30 * frac}" fill="url(#td-jade-glow)"/>
    <path d="${egg}" fill="url(#td-jade-body)"/>
    <g clip-path="url(#td-jade-clip)">${cells.map((d, i) => `<path d="${d}" class="td-jcell${on.has(i) ? " on" : ""}"/>`).join("")}
      <ellipse cy="4" rx="21" ry="29" class="td-jcell${lit ? " on" : ""}"/></g>
    <path d="${egg}" fill="none" stroke="#9fe8b0" stroke-width="3"/>
    <ellipse cx="-26" cy="-58" rx="14" ry="26" fill="#fff" opacity="0.22" transform="rotate(-18 -26 -58)"/></svg>`;
}
// Quant millora el pròxim nivell respecte del total que ja dona el cristall (el saber, sobre el 100 % de base; la vida i
// el maná, sobre la vida i el maná inicials): cada nivell suma el mateix, però cada vegada es nota menys
function tdUpGain(id, lvl) {
  const base = { vida: TD_BATTLE.lives, mana: TD_BATTLE.startMana, saber: 100 }[id], step = { vida: 3, mana: 20, saber: 10 }[id];
  return String(+(100 * step / (base + step * lvl)).toFixed(1)).replace(".", ",");
}
function tdUpgradesHtml() {
  const ids = Object.keys(TD_UPGRADES);
  const total = ids.reduce((s, id) => s + td.upgrades[id], 0), max = ids.reduce((s, id) => s + tdUpMax(id), 0);
  const node = (id, i) => {
    const u = TD_UPGRADES[id], M = tdUpMax(id), lvl = td.upgrades[id], full = lvl >= M, cost = tdUpgradeCost(id);
    const jade = t => tdBase(tdRoom) === "forestal" ? t.replace(/Cristall/g, "Jade").replace(/cristall/g, "jade") : t; // al bosc, el cristall és el jade
    return `<div class="td-cnode td-cnode-${i}"><div class="td-cnode-head"><span class="td-up-icon">${tdBase(tdRoom) === "forestal" && u.icon === "💎" ? "🟢" : u.icon}</span><strong>${jade(u.name)}</strong></div>
      <div class="td-cnode-bar"><div style="width:${100 * lvl / M}%"></div><span>${lvl} / ${M}</span></div>
      <div class="muted">${jade(u.desc)}${lvl ? ` · ara ${jade(u.per(lvl))}` : ""}</div>
      ${full ? "" : `<div class="td-cnode-next">Següent: ${jade(u.per(lvl + 1))} <span title="Quant puja respecte del que ja tens: cada nivell suma el mateix, però com més en tens, menys es nota">(${lvl ? `+${tdUpGain(id, lvl)} % més` : "el primer"})</span></div>`}
      <button data-up="${id}" ${full || td.saber < cost ? "disabled" : ""}>${full ? "Màxim" : `✨ ${fmtNum(cost)}`}</button></div>`;
  };
  return `<p class="td-hint">Millores permanents amb el saber dels mons: cada una encén ${tdBase(tdRoom) === "forestal" ? "el jade" : "el cristall"}. Tens ✨ <strong>${fmtNum(Math.floor(td.saber))}</strong>.</p>
    <div class="td-crystal-menu">${node(ids[0], 0)}<div class="td-crystal-core">${(tdBase(tdRoom) === "forestal" ? tdJadeSvg : tdCrystalSvg)(total / max)}<div class="td-crystal-pct">${Math.round(100 * total / max)} %</div></div>${ids.slice(1).map((id, i) => node(id, i + 1)).join("")}</div>`;
}

// ---- correu (la bústia de cada sala): préstecs amb l'altra persona (js/td/share.js) i missatges de l'equip
function tdMailHtml() {
  const news = tdShareNews(), gifts = tdViewingOf ? 0 : tdMailNew().length;
  const tab = tdShareTab || (gifts && !news ? "mail" : "loans");
  const dot = n => n ? ` <span class="td-mail-dot">${n}</span>` : "";
  return `<div class="td-tabs td-mail-tabs"><button class="td-tab${tab === "loans" ? " on" : ""}" data-mtab="loans">🤝 Préstecs${dot(news)}</button>
    <button class="td-tab${tab === "mail" ? " on" : ""}" data-mtab="mail">✉️ Missatges${dot(gifts)}</button></div>${tab === "loans" ? tdShareHtml() : tdTeamMailHtml()}`;
}
// missatges de l'equip amb regals (es recullen una vegada)
let tdMailOpen = null; // el missatge obert del correu (els altres, plegats)
const tdMailHasGift = m => !!(tdMailScrolls(m).length || m.gift?.saber || (m.local && TD_DEFENDERS[m.gift?.creature]) || (m.local && m.gift?.stelles && Object.values(m.gift.stelles).some(n => n > 0)));
function tdTeamMailHtml() {
  const fields = Object.keys(TD_SUBJECTS).filter(s => tdFields().includes(s));
  const E = tdMailEsc; // els del núvol venen de la base de dades: sempre escapats
  // plegats: només el títol; en tocar-ne un s'obri (i, si no porta regal, ja queda llegit)
  const all = tdMailList();
  return `<div class="td-mail${all.length > 5 ? " many" : ""}">${all.map(m => { const got = td.mail.includes(m.id), open = tdMailOpen === m.id, gift = tdMailHasGift(m);
    return `<article class="td-mail-item${got ? " read" : ""}${open ? " open" : ""}">
    <button class="td-mail-head" data-mailopen="${E(m.id)}" aria-expanded="${open}"><span class="td-mail-ic">${got ? "📭" : "📬"}</span>
      <span class="td-mail-ttl"><strong>${E(m.title)}</strong><span class="muted">${E(m.from)} · ${E(m.date)}</span></span>
      ${!got ? `<span class="td-mail-new">${gift ? "🎁" : "Nou"}</span>` : ""}<span class="td-mail-arrow" aria-hidden="true">${open ? "▴" : "▾"}</span></button>
    ${open ? `<div class="td-mail-body"><p>${E(m.text).replace(/\n/g, "<br>")}</p>
    ${gift ? `<div class="td-mail-gift">🎁 ${[...tdMailScrolls(m).filter(([s]) => typeof m.gift.pergamins === "object" || fields.includes(s)).map(([s, n]) => `${tdScrollSvg(s)} ${n} de ${TD_SUBJECTS[s].short}`),
      ...(m.local && TD_DEFENDERS[m.gift.creature] ? [`${TD_DEFENDERS[m.gift.creature].name} (criatura Única, ★5)`] : []),
      ...(m.gift.saber ? [`✨ ${fmtNum(Math.round(Number(m.gift.saber) || 0))} de saber`] : []),
      ...(m.local && m.gift.stelles ? Object.entries(m.gift.stelles).filter(([k, n]) => TD_POINTS[k] && n > 0).map(([k, n]) => `${TD_POINTS[k].icon} ${n | 0} ${TD_POINTS[k].name}`) : [])].join(" · ")}</div>
    ${got ? `<div class="muted">✔ Recollit</div>` : tdViewingOf ? `<div class="muted">És la partida de l'altra persona</div>` : `<button data-mail="${E(m.id)}">Recollir</button>`}` : ""}</div>` : ""}</article>`; }).join("") || `<p class="muted">No tens cap missatge.</p>`}</div>`;
}

// ---- estudiant (artefactes)
let tdEquipSlot = ""; // espai triat a la finestra de l'estudiant (buit: el primer de la sala)
let tdLookTab = false; // la finestra de l'estudiant: l'equip (els efectes) o l'aparença (el que es veu)
function tdLookSideHtml(slot, own) { // el costat dret, a l'aparença
  const v = tdLookOf(slot.id), eq = td.equipped.find(id => tdArtSlot(id) === slot.id), posat = slot.id === "pell" && tdSuitOn();
  const it = (val, svg, name, sub, on) => `<button class="td-look${on ? " on" : ""}" data-look="${slot.id}|${val}" aria-pressed="${on}"><span class="td-look-mini">${svg}</span><strong>${name}</strong><small>${on ? "✔ Es veu" : sub}</small></button>`;
  return `<div class="td-looks">${it("", posat ? tdSuitSvg(posat) : tdStudentSvg(eq ? [tdDeMetall(eq)] : []), "Com l'equip", posat ? TD_SUITS[posat].name : eq ? TD_ARTIFACTS[eq].name : "Ara, res", !v)}${it("res", tdStudentSvg([]), slot.id === "pell" ? "La pell de sempre" : "Res a la vista", "", v === "res")}
    ${own.flatMap(id => [...(td.metall?.[id] ? [it(`m:${id}`, tdStudentSvg([`m:${id}`]), `⚒️ ${TD_ARTIFACTS[id].name}`, "De metall", v === `m:${id}`)] : []), it(id, tdStudentSvg([id]), TD_ARTIFACTS[id].name, td.metall?.[id] ? "Com era" : "", v === id)]).join("")}</div>
    <p class="td-hint">Ací només tries què es veu. Els efectes ixen del que portes a «Equip», encara que quede amagat.</p>`;
}
// els vestits dels esdeveniments, a l'aparença: ixen sempre, siga quin siga l'espai obert (29/12: només eren a la pell i no es trobaven)
function tdLookSuitsHtml() {
  const v = tdLookOf("pell"), on = tdSuitOn(), L = td.suits.got.filter(id => TD_SUITS[id]?.base === tdBase(tdRoom)); if (!L.length) return "";
  return `<section class="suits"><h3>🧥 Vestits</h3><div class="suits-row">${L.map(id => { const w = v === `v:${id}`; return `<button class="suit-item${w ? " on" : ""}" data-look="pell|v:${id}" aria-pressed="${w}"><span class="suit-mini">${tdSuitSvg(id)}</span><strong>${TD_SUITS[id].name}</strong><span class="muted">${w ? "✔ Es veu · toca per a llevar-lo" : on === id ? "Posat a l'equip" : "Toca per a vore'l"}</span></button>`; }).join("")}</div>
    <p class="td-hint">Només canvien el dibuix. El vestit posat a «Equip» continua donant el seu efecte, encara que ací en tries un altre o una pell.</p></section>`;
}
function tdStudentHtml() {
  const slots = tdEquipSlots(), slot = slots.find(x => x.id === tdEquipSlot) || slots[0];
  const worn = sid => td.equipped.find(id => tdArtSlot(id) === sid);
  const own = Object.keys(td.artifacts).filter(id => tdArtSlot(id) === slot.id);
  const cur = worn(slot.id), open = tdLookOpen(), look = open && tdLookTab;
  const seen = sid => { const v = tdLookOf(sid); return !v ? sid === "pell" && tdSuitOn() ? TD_SUITS[tdSuitOn()].icon : worn(sid) && TD_ARTIFACTS[worn(sid)].icon : v === "res" ? "🚫" : v.startsWith("v:") ? TD_SUITS[v.slice(2)]?.icon : TD_ARTIFACTS[tdSenseM(v)]?.icon; };
  return `<div class="td-inv">
    <div class="td-inv-left">${open ? `<div class="td-inv-tabs" role="group" aria-label="Què vols canviar">${[["", "⚔️ Equip", "els efectes"], ["1", "👕 Aparença", "el que es veu"]].map(([k, n, s]) => `<button data-looktab="${k}" aria-pressed="${!!k === look}">${n}<small>${s}</small></button>`).join("")}</div>` : ""}<div class="td-inv-stage${look ? " look" : ""}"><div class="td-inv-student">${tdStudentSvg(td.equipped)}</div>
      ${slots.map((x, i) => { const id = worn(x.id);
        return `<button class="td-inv-slot td-inv-slot-${i}${x.id === slot.id ? " selected" : ""}${(look ? seen(x.id) : id) ? "" : " empty"}" data-eslot="${x.id}">
          <span class="td-inv-slot-item">${(look ? seen(x.id) : id && TD_ARTIFACTS[id].icon) || x.icon}</span><span class="td-inv-slot-name">${x.name}</span></button>`; }).join("")}</div>${look ? tdLookSuitsHtml() : tdSuitsHtml()}</div>
    <div class="td-inv-side"><h3>${slot.icon} ${slot.name}</h3>
      ${look ? tdLookSideHtml(slot, own) + "</div></div>" : `${own.length ? `<div class="td-inv-items">${own.map(id => { const a = TD_ARTIFACTS[id], on = td.equipped.includes(id);
        return `<button class="td-inv-item${on ? " equipped" : ""}" data-equip="${id}" aria-pressed="${on}" title="${on ? "Llevar" : "Posar"}">
          <span class="td-inv-icon">${a.icon}</span><span><strong>${a.name}</strong> <span class="muted">Nv. ${td.artifacts[id]}</span>
          <span class="td-inv-desc">${a.desc(td.artifacts[id])}</span>${td.metall?.[id] ? '<span class="td-inv-away metall">⚒️ De metall: fa el mateix a tots els planetes</span>' : ""}${tdArtAway(id) ? `<span class="td-inv-away">${a.de ? "🪐 Fora dels seus planetes: fa un 25 % menys d'efecte" : `${tdArtHome(id) === "terra" ? "🌍" : "🌊"} Fora del seu planeta: fa la meitat d'efecte`}</span>` : ""}</span>${on ? `<span class="td-inv-check">✔ Posat</span>` : ""}</button>`; }).join("")}</div>`
        : `<p class="muted">Encara no tens res per a aquest espai.</p>`}
      ${cur ? "" : own.length ? `<p class="muted">Toca un artefacte per a posar-lo.</p>` : ""}${tdLookOf(slot.id) ? `<p class="muted">👕 En aquest espai, el que es veu el tries a «Aparença».</p>` : ""}
      <p class="td-hint">Els caps dels mons deixen artefactes; si en tornes a derrotar un, el seu puja de nivell (fins al 5). Milloren totes les criatures.</p></div></div>`}`;
}
function tdToggleEquip(id) {
  if (!td.artifacts[id]) return;
  if (td.equipped.includes(id)) td.equipped = td.equipped.filter(a => a !== id);
  else td.equipped = [...td.equipped.filter(a => tdArtSlot(a) !== tdArtSlot(id)), id]; // canvia el de l'espai
  tdSave();
  tdRenderPanel();
  // l'estudiant es canvia a l'acte (pell i peces), a la sala i al combat que va en marxa, sense haver de recarregar
  if (!$("td-lobby").hidden) tdRenderLobby();
  if (typeof tdbRedrawStudent === "function") tdbRedrawStudent();
}

// ---- rellotge de sorra (tornar a començar sense perdre el que has guanyat estudiant)
function tdAskRestart() {
  if (!confirm("Tornar a començar el joc d'estudi?\n\nEs conserven les criatures (còpies i estreles), els pergamins, els artefactes, l'equip, el que has apuntat i les notes del quadern.\nEs perden el saber, els nivells de les criatures, les millores del cristall i el progrés dels mons.")) return;
  tdStopBattle();
  tdRestart();
  tdRenderLobby();
  toast("⏳ Has tornat a començar. Les criatures continuen amb tu.", "good");
}

function initTdLobby() {
  tdLoad();
  const scene = $("td-lobby-scene");
  const activate = ev => { const s = ev.target.closest("[data-td]"); if (s) tdSpot(s.dataset.td); };
  hubBind(scene, tdSpot); // (js/zones.js)
  $("td-lobby-actions").addEventListener("click", activate);
  $("btn-td-home").addEventListener("click", () => { const r = tdRoom; tdCloseLobby(); tdLeaveRoom(r); });
  // (20/12) 🧭: a qualsevol altra sala (de la Terra o dels planetes on ja s'ha arribat; en proves, a totes); L: a l'autoescola
  $("btn-td-rooms").addEventListener("click", e => { e.stopPropagation(); const p = $("td-rooms-pop"); p.hidden = !p.hidden; if (!p.hidden) p.innerHTML = tdRoomsPopHtml(); });
  $("td-rooms-pop").addEventListener("click", e => { const b = e.target.closest("[data-room]"); if (!b) return; const r = b.dataset.room; $("td-rooms-pop").hidden = true;
    if (r === tdRoom) return; tdClosePanel(); tdFromShip = false; tdOnEarth = !TD_MODE_PLANET[r]; tdOpenLobby(r); });
  document.addEventListener("click", e => { if (!e.target.closest("#td-rooms-pop, #btn-td-rooms")) $("td-rooms-pop").hidden = true; });
  $("btn-td-dgt").addEventListener("click", () => { $("td-rooms-pop").hidden = true; tdCloseLobby(); goRoomSpot("dgt"); });
  $("td-card-close").addEventListener("click", tdClosePanel);
  $("td-dialog").addEventListener("click", ev => { if (ev.target === $("td-dialog")) tdClosePanel(); });
  $("td-summon").addEventListener("click", tdsTap);
  $("tds-skip").addEventListener("click", tdsSkip);
  $("tds-done").addEventListener("click", tdsClose);
  for (const t of ["click", "change", "input", "submit"]) $("td-dialog").addEventListener(t, ev => { // de visita, res que canvie la partida (abans que cap altre botó ho reba)
    if (!tdViewingOf) return; const b = ev.target.closest("#td-card-body button, #td-card-body input, #td-card-body select, #td-card-body form, #td-card-body [draggable]"); if (!b || (b.tagName === "BUTTON" && tdVisitaOk(b))) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); if (t === "click") tdVisitaNo(); }, true);
  $("td-card-body").addEventListener("click", ev => {
    const b = ev.target.closest("button");
    if (!b || b.disabled) return;
    const ds = b.dataset;
    if (ds.share) tdShareAction(b);
    else if (ds.atab) { tdAltarTab = ds.atab; tdRenderPanel(); }
    else if (ds.forgesel) { tdForgeSel = ds.forgesel; tdRenderPanel(); }
    else if (ds.forge) {
      const F = TD_FORGE[ds.forge], parts = tdForgeParts(ds.forge).map(id => TD_DEFENDERS[id].name).join(" i ");
      if (!confirm(F.from ? `Fusionar ${parts}? Les dues desapareixen i et queda ${TD_DEFENDERS[ds.forge].name}.` : `Evolucionar ${parts} amb la pedra? Es convertix en ${TD_DEFENDERS[ds.forge].name} (amb el seu nivell, estrelles i còpies).`)) return;
      tdForgeAnim(ds.forge);
    }
    else if (ds.mtab) { tdShareTab = ds.mtab; tdRenderPanel(); }
    else if (ds.subj) { tdSubj = ds.subj; tdRenderPanel(); }
    else if (ds.cls && !ds.act) { tdClass[tdSubj] = ds.cls; tdRenderPanel(); }
    else if (ds.bktab) { tdBook = { tab: ds.bktab, page: 0 }; tdRenderPanel(); }
    else if (ds.bk) tdTurnPage(ds.bk === "next" ? 1 : -1);
    else if (ds.goto != null) tdTurnPage(0, Number(ds.goto));
    else if (ds.filter) { tdTeamFilter = ds.filter; tdRenderPanel(); }
    else if (ds.tsort) { tdTeamSort = ds.tsort; tdRenderPanel(); }
    else if (ds.fav) { td.favs = td.favs.includes(ds.fav) ? td.favs.filter(f => f !== ds.fav) : [...td.favs, ds.fav]; tdSave(); tdRenderPanel(); }
    else if (ds.summon) tdDoSummon(Number(ds.summon));
    else if (ds.act) {
      const b = ev.target.closest("[data-act]");
      b.classList.add("taken");
      setTimeout(() => tdDoStudy(ds.act, ds.field), 380);
    }
    else if (ds.recbook) { b.classList.add("opening"); setTimeout(() => tdSpot("record"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 520); }
    else if (ds.exambook) { tdExamOpen = ds.exambook; tdRenderPanel(); setTimeout(() => $("td-nota")?.focus(), 350); }
    else if (ds.examclose) { tdExamOpen = null; tdRenderPanel(); }
    else if (ds.examcls) { tdExamClass[tdExamOpen] = ds.examcls; const v = $("td-nota")?.value; tdRenderPanel(); if (v) $("td-nota").value = v; }
    else if (ds.exam) tdDoExam(ds.exam);
    else if (ds.recedit) { tdRecEdit = tdRecEdit === Number(ds.recedit) ? null : Number(ds.recedit); tdRenderPanel(); }
    else if (ds.recx) { tdRecEdit = null; tdRenderPanel(); }
    else if (ds.recsave != null || ds.recdel != null) { // (14/12) corregir o esborrar una nota del registre
      if (tdViewingOf) { toast("👀 És la partida de l'altra persona: no es pot canviar", "bad"); return; }
      const t = Number(ds.recsave ?? ds.recdel);
      const r = ds.recdel != null ? tdEditExam(t, null) : tdEditExam(t, $("td-recnota")?.value, $("td-recfinal")?.checked, $("td-reccls")?.value || "");
      if (!r) { toast("La nota ha de ser entre 0 i 10", "bad"); return; }
      tdRecEdit = null;
      if (r.mythic) tdReveal([r.mythic]);
      toast(r.deleted ? "🗑️ Nota esborrada" : r.mythic ? `✨ Nota corregida i nova mítica: ${TD_DEFENDERS[r.mythic.id || r.mythic]?.name || ""}` : `✏️ Nota corregida${r.delta ? ` (${r.delta > 0 ? "+" : ""}${r.delta} pergamins)` : ""}`, "good");
      tdRenderPanel();
    }
    else if (ds.lvl) {
      if (tdLevelUp(ds.lvl)) {
        if (TD_ABILITY_LEVELS.includes(td.owned[ds.lvl].level)) toast(`✨ ${TD_DEFENDERS[ds.lvl].name}: l'habilitat especial millora!`, "good");
        tdRenderPanel();
      }
    }
    else if (ds.team) tdToggleTeam(ds.team);
    else if (ds.go) { tdSpot(ds.go); if (ds.go === "grimori") { tdBook = { tab: "team", page: 0 }; tdRenderPanel(); } }
    else if (ds.wreset) {
      const [id, tens] = ds.wreset.split(":").map(Number), w = TD_WORLDS.find(o => o.id === id), at = tdRun(id).run?.tens?.wave;
      if (!confirm(tens ? `Tornar «${w.name}» a l'onada ${at}, amb les criatures i el maná que hi havia?` : `Tornar a començar «${w.name}» des de l'onada 1? Les criatures es tornen a posar des de zero (el saber i el millor que has fet es queden).`)) return;
      tdResetWorld(id, !!tens); tdRenderPanel(); tdRenderLobby();
    }
    else if (ds.play) { tdClosePanel(); tdOpenBattle(Number(ds.play)); }
    else if (ds.up) { if (tdBuyUpgrade(ds.up)) { tdRenderPanel(); tdRenderLobby(); document.querySelector(".td-card .td-crys")?.classList.add("flash"); } }
    else if (ds.equip) tdToggleEquip(ds.equip);
    else if (ds.looktab != null) { tdLookTab = !!ds.looktab; tdRenderPanel(); document.querySelector(`.td-card [data-looktab="${ds.looktab}"]`)?.focus({ preventScroll: true }); }
    else if (ds.look != null) { tdSetLook(...ds.look.split("|")); document.querySelector(`.td-card [data-look="${ds.look}"]`)?.focus({ preventScroll: true }); }
    else if (ds.wear) { tdSuitWear(ds.wear, td.suits.on[tdBase(tdRoom)] !== ds.wear); tdRenderPanel(); tdRenderLobby(); } // (posar o llevar un vestit)
    else if (ds.wlvl != null && !cloudProd()) { tdA2TestLvl = Number(ds.wlvl); tdRenderPanel(); } // (proves: l'estat de la Matrícula ferida)
    else if (ds.imbue) { tdClosePanel(); tdA2Imbue(tdRoom); }
    else if (ds.wcarry && !cloudProd()) { ((td.a2.taken[TD_A2_PLANETS[TD_MODE_PLANET[tdRoom]].prev] ||= {})[tdBase(tdRoom)] = ds.wcarry); tdSave(); tdRenderPanel(); tdRenderLobby(); }
    else if (ds.buy) { const r = tdBuyCopy(ds.buy); if (r) { toast(`${TD_POINTS[tdBase(tdModeOf(ds.buy))].icon} +1 còpia de ${TD_DEFENDERS[ds.buy].name}${r.saber ? ` (al màxim: +${r.saber} ✨)` : ""}`, "good"); tdRenderPanel(); } }
    else if (ds.mailopen) {
      tdMailOpen = tdMailOpen === ds.mailopen ? null : ds.mailopen;
      const m = tdMailList().find(x => x.id === tdMailOpen);
      if (m && !tdViewingOf && !tdMailHasGift(m) && tdClaimMail(m.id)) { tdLobbyHud(); tdMailboxFlag(); } // sense regal: llegit en obrir-lo
      tdRenderPanel();
    }
    else if (ds.mail) { if (tdClaimMail(ds.mail)) { toast("🎁 Regal recollit!", "good"); tdRenderPanel(); tdLobbyHud(); tdMailboxFlag();
      const c = tdMailList().find(x => x.id === ds.mail)?.gift?.creature; if (c && TD_DEFENDERS[c]) tdReveal([{ id: c, isNew: true, stars: 5, saber: 0 }]); } } // (la criatura Única: es veu com quan ix a l'altar)
    else if (ds.ascend) { if (tdAscend(ds.ascend)) { toast(`⭐ ${TD_DEFENDERS[ds.ascend].name} puja a ★${tdStars(ds.ascend)}!`, "good"); tdRenderPanel(); } }
    else if (ds.eslot) { tdEquipSlot = ds.eslot; tdRenderPanel(); }
  });
  document.addEventListener("keydown", ev => {
    if (!tdLobbyOpen()) return;
    if ((ev.key === "ArrowRight" || ev.key === "ArrowLeft") && !$("td-dialog").hidden) {
      const b = document.querySelector(`.tdbook-turn.${ev.key === "ArrowRight" ? "next" : "prev"}`);
      if (b && !b.disabled) tdTurnPage(ev.key === "ArrowRight" ? 1 : -1);
      return;
    }
    if (ev.key !== "Escape") return;
    if (!$("td-summon").hidden) tdsClose();
    else if (!$("td-dialog").hidden) tdClosePanel();
  });
}

// ---- demostració al grimori: el combat de veritat (tddemo.html + js/td/demo.js) dins d'un iframe, amb un escenari
// fet perquè es veja bé l'arma. És el mateix codi i els mateixos efectes que al joc.

