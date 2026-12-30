// ===== ESTUDI: ELS NIVELLS SECRETS DE L'ESTACIÓ (26/12) =====
// Com va (Marc, 26/12): al pedestal del plànol, algú ha deixat una nota de paper → els personatges estan amagats als planetes d'abans → en trobar-ne un us
// presenteu i et dona les notes de les seues peces → cada nota porta a un nivell → guanyes la peça i la muntes. En l'orde que es vulga, menys l'última.
// Una peça passa per estats (tdNivellEstat): res → pista (tens la nota) → obert (l'has descobert) → peca (l'has guanyat) → muntada.
// Afegir-ne una = una fitxa a TD_NIVELLS + els seus dos mons (js/td/data-estacio.js). Va després d'estacio.js.
/**
 * @typedef {Object} Nivell
 * @property {Pista[]} pista             [Informàtica, Forestal]
 * @typedef {Object} Pista
 * @property {number} mon                el món normal on es descobrix
 * @property {number} onada              a partir de quina onada compta
 * @property {(ids: string[], B) => boolean} val   si les criatures que hi ha posades en acabar l'onada (i el combat, B) la resolen
 * @property {string} frase              el que diu la nota
 * @property {string} clau               la pista clara, davall de l'endevinalla: en què t'has de fixar (30/12)
 * @property {string|(() => string)} sol la solució sencera (el botó «Veure la solució»)
 * @property {string} [quan]             com es diu l'onada, si el número no ho explica
 * @property {string[]} mes              el que et diu qui te la va donar si li demanes ajuda (dues vegades)
 * @property {() => string} dibuix       el dibuix de la nota (320×200)
 */
const TDN_LLIBRE = (x, y, w, h, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect y="${-h}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect y="${-h * 0.82}" width="${w}" height="4" fill="#f0d9a0" opacity="0.8"/></g>`;
const TDN_FULLA = (x, y, c, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 20C-19 8 -17 -14 0 -26C17 -14 19 8 0 20ZM0 31V-14" fill="${c}" stroke="#4a3520" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const TD_NIVELLS = {
  1: {
    pista: [
      { mon: 1, onada: 15, clau: "No importa quines criatures poses: importa quantes.",
        sol: "Acaba l'onada 15, o una de després, amb 3 criatures o menys al mapa.", val: ids => ids.length > 0 && ids.length <= 3, frase: "Este prestatge només s'obri quan ningú crida.",
        mes: ["És a la Biblioteca Arcana. Quanta menys gent, menys soroll.", "Tres com a molt. I paciència, fins al número del prestatge."],
        // tots els llibres dormen, menys tres; el prestatge és el 15
        dibuix: () => `<path d="M30 168H290" stroke="#6a4a2c" stroke-width="9" stroke-linecap="round"/>${[[34, 150, 58], [34, 133, 50], [34, 116, 55], [224, 150, 60], [230, 133, 48]].map(([x, y, w], i) => `<rect x="${x}" y="${y - 3}" width="${w}" height="15" rx="2" fill="${["#8a7a64", "#9a8a72", "#7d6e5a"][i % 3]}"/><path d="M${x + 8} ${y - 3}v15" stroke="#5d5040" stroke-width="2"/>`).join("")}
          ${TDN_LLIBRE(112, 163, 22, 92, "#a8432f")}${TDN_LLIBRE(142, 163, 26, 106, "#2f6a5a")}${TDN_LLIBRE(178, 163, 20, 84, "#4a559a")}<rect x="138" y="172" width="44" height="24" rx="3" fill="#d9b04a" stroke="#6a4a2c" stroke-width="2.5"/><text x="160" y="190" text-anchor="middle" font-size="18" font-weight="800" fill="#4a3520">15</text>` },
      { mon: 101, onada: 15, clau: "Els símbols de les fulles són els camps de les teues criatures.",
        sol: "Acaba l'onada 15, o una de després, amb 4 criatures justes: una de Gestió de monts, una de Quadern de camp, una de Fauna i una de Conservació.", val: ids => { const F = tdFieldsOf("forestal"); return ids.length === F.length && F.every(f => ids.some(id => TD_DEFENDERS[id].subj === f)); }, frase: "Un arbre sense nom és el primer que es talla.",
        mes: ["És a la Sendera de les Arrels. Cada fulla ve d'una banda diferent.", "Una de cada camp i cap més, fins al número de l'arbre."],
        // un arbre amb un 15 a la placa i quatre fulles als marges, una de cada camp (el seu símbol al costat)
        dibuix: () => `<path d="M146 186Q152 130 148 96H172Q168 130 176 186Z" fill="#7a5a38"/><path d="M160 14C118 12 100 44 112 66C92 84 112 112 140 106C152 116 170 116 182 106C210 112 228 84 208 66C220 44 202 12 160 14Z" fill="none" stroke="#6a8a4a" stroke-width="5" stroke-dasharray="9 7" stroke-linejoin="round"/><rect x="141" y="122" width="38" height="24" rx="3" fill="#e9d8b0" stroke="#4a3520" stroke-width="2.5"/><text x="160" y="140" text-anchor="middle" font-size="17" font-weight="800" fill="#4a3520">15</text>
          ${[[44, 48, "#5f9a4a", -24], [276, 48, "#d8a83a", 24], [44, 146, "#b5683a", -156], [276, 146, "#5a8ac0", 156]].map(([x, y, c, r], i) => `${TDN_FULLA(x, y, c, r)}<text x="${x + (i % 2 ? -36 : 36)}" y="${y + 7}" text-anchor="middle" font-size="20">${TD_SUBJECTS[tdFieldsOf("forestal")[i]]?.icon || ""}</text>`).join("")}` },
    ] },
};

// el que costa muntar una peça: com que l'orde és lliure, depén de quantes n'hi ha ja (saber)
const TD_PECES_PREU = [120000, 150000, 180000, 225000, 270000, 330000, 450000];
const tdNivellPreu = () => TD_PECES_PREU[Math.min(6, tdPecesFetes())];

// ---------------------------------------------------------------- en quin estat està
const tdNivellMeu = () => tdA2Room() === "forestal" ? 1 : 0;
const tdNivellNpc = n => TD_ESTACIO[n - 1].npc;
const tdNivellEstat = n => { if (!tdEstacioOberta()) return "res"; const e = td.estacio.niv[n]?.e || 0; if (e) return ["", "obert", "peca", "muntada"][e];
  return TD_NIVELLS[n] && tdNpcConegut(tdNivellNpc(n)) && (n < 7 || tdPecesFetes() === 6) ? "pista" : "res"; };
const tdNivellMon = (n, meu = tdNivellMeu()) => TD_WORLDS.find(w => w.secret === n && w.mode && tdBase(w.mode) === ["informatic", "forestal"][meu]);
// apuntar alguna cosa a la teua partida, també de visita: llavors es torna a apuntar en eixir-ne (cloudTdLeave), perquè en visita no es guarda res
const tdMeuPendent = [];
function tdMeuFes(f) { f(tdMeu()); if (tdViewingOf) tdMeuPendent.push(f); else tdSave(); }
function tdVisitaTorna() { if (!tdMeuPendent.length) return; for (const f of tdMeuPendent.splice(0)) f(td); tdSave(); }

// ---------------------------------------------------------------- la nota del plànol: amb ella comença tot
const TDN_PAPER = `<g class="tdn-paper" transform="translate(16 -152) rotate(-9) scale(0.6)"><path d="M-31 -40H22L31 -31V6H-31Z" fill="#000" opacity="0.35" transform="translate(5 6)"/><path d="M-31 -40H22L31 -31V6H-31Z" fill="#efe2c2"/><path d="M22 -40L31 -31H22Z" fill="#cdb98a"/><path d="M-22 -28H12M-22 -19H20M-22 -10H8" stroke="#7a5c3c" stroke-width="3.5" stroke-linecap="round"/></g>`;
const tdNotaPosada = () => tdEstacioOberta() && !!td.comics.estacio1 && !td.estacio.nota && !tdViewingOf;
const TDN_PLANOL = "Set peces, i cap és ací. Es van quedar als planetes on ja heu estat. Torneu-hi i busqueu bé: hi ha qui encara està amagat.";
function tdNotaPlanolObri() {
  const box = $("ship-info");
  box.innerHTML = `<div class="td-card tde-card" role="dialog" aria-label="Una nota de paper"><h3>Algú ha deixat això ací</h3><div class="tdn-nota"><p>«${TDN_PLANOL}»</p></div><div class="tde-bot"><button data-paper="1">📔 Guardar-la al quadern</button></div></div>`;
  box.hidden = false; box.querySelector("button").focus({ preventScroll: true });
}
document.addEventListener("click", ev => { if (!ev.target.closest?.("#ship-info [data-paper]")) return; td.estacio.nota = Date.now(); tdSave(); tdShipGo(tdShipRoom); tdPlanolOpen(); toast("📔 Nota guardada. Al mapa dels planetes, un ❔ marca on hi ha algú", "good"); });

// ---------------------------------------------------------------- on està cada personatge
// lloc: { sala, on (com es diu), hit, dibuix(estat: "amagat" | "obri" | "fora") } a l'escena 1600×900 de la sala. Sense lloc, encara no s'ha fet el seu amagatall
const TD_NPC_LLOC = {
  tofol: { sala: "informatic", on: "a la sala d'estudi d'Informàtica", nom: "Una rajola mal posada", hit: [540, 640, 230, 200], amagat: [525, 730, 235, 135], dibuix: est => `<g transform="translate(640 800)"><ellipse cy="6" rx="92" ry="20" fill="#000" opacity="0.5"/><path d="M-80 4Q-60 -22 -30 -14Q0 -34 34 -16Q64 -22 82 4Q40 22 0 20T-80 4Z" fill="#6b4a30"/><path d="M-50 0Q-20 -14 8 -8T56 2" stroke="#8a6444" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${est === "amagat" ? "" : `<clipPath id="npc-forat"><path d="M-140 -220H140V4Q40 24 0 20T-80 4H-140Z"/></clipPath><g clip-path="url(#npc-forat)"><g class="npc-puja${est === "obri" ? " ara" : ""}"><svg x="-74" y="-146" width="148" height="150" viewBox="46 14 148 150">${tdNpcSvg("tofol", est === "obri" ? "sorpres" : "normal").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg></g></g><path d="M-80 4Q-50 -6 -20 0T40 -2T82 4Q40 24 0 22T-80 4Z" fill="#5a3d27"/>`}
    <g class="npc-rajola${est === "amagat" ? "" : " treta"}"><g class="npc-mou"><path d="M-64 -10L-22 14V20L-64 -4Z" fill="#171228"/><path d="M-64 -10L36 -34L84 -14L-22 14Z" fill="#241d3c" stroke="#5a4a90" stroke-width="3" stroke-linejoin="round"/></g></g>${est === "amagat" ? '<g class="npc-ulls"><circle cx="-34" cy="8" r="5" fill="#bff2ff"/><circle cx="-16" cy="14" r="5" fill="#bff2ff"/></g>' : ""}</g>` },
  // a l'altra banda del vidre de la Cúpula: primer, només el fanal
  ona: { sala: "abf", on: "a la Cúpula de kelp, a l'altra banda del vidre", nom: "Una llumeta a l'altra banda del vidre", hit: [790, 200, 190, 200], amagat: [830, 270, 130, 125], dibuix: est => `<clipPath id="npc-vidre"><rect x="803" y="211" width="167" height="180"/></clipPath><g clip-path="url(#npc-vidre)">${est === "amagat"
    ? '<g class="npc-mou"><circle cx="900" cy="345" r="40" fill="#ffd98a" opacity="0.16"/><circle cx="900" cy="345" r="20" fill="#ffd98a" opacity="0.3"/><circle class="npc-ulls" cx="900" cy="345" r="8" fill="#fff0b8"/></g><circle cx="866" cy="312" r="5" fill="none" stroke="#c8fff0" stroke-width="2"/><circle cx="858" cy="290" r="3.5" fill="none" stroke="#c8fff0" stroke-width="2"/>'
    : `<g class="npc-puja${est === "obri" ? " ara" : ""}"><g class="npc-sura"><svg x="803" y="214" width="167" height="178" viewBox="0 0 240 256">${tdNpcDins("ona", est)}</svg></g></g>`}<rect x="803" y="211" width="167" height="180" fill="#2a8a80" opacity="0.2"/><path d="M812 300L870 214H890L812 330Z" fill="#fff" opacity="0.08"/></g>` },
  // dins d'una caixa de cartó
  set: { sala: "mti", on: "al gratacel", nom: "Una caixa que diu «RES»", hit: [600, 640, 330, 220], amagat: [605, 722, 200, 140], dibuix: est => `<g transform="translate(700 850)"><ellipse cy="2" rx="96" ry="13" fill="#000" opacity="0.45"/>${est === "amagat" ? "" : `<clipPath id="npc-terra"><path d="M-160 -260H160V6H-160Z"/></clipPath><g clip-path="url(#npc-terra)"><g class="npc-puja${est === "obri" ? " ara" : ""}"><svg x="-88" y="-186" width="176" height="188" viewBox="0 0 240 256">${tdNpcDins("set", est)}</svg></g></g>`}
    <g class="npc-rajola${est === "amagat" ? "" : " treta"}"><g class="npc-mou"><path d="M-66 -92L-50 -110H82L66 -92Z" fill="#8a6238"/><path d="M66 -92L82 -110V-16L66 0Z" fill="#94683c"/><path d="M-66 -92H66V0H-66Z" fill="#c0925a"/><path d="M-11 -92H11V-62L0 -68L-11 -62Z" fill="#e2c894"/><path d="M-32 -48H32V-34H-32Z" fill="#33220f"/>${est === "amagat" ? '<g class="npc-ulls"><circle cx="-14" cy="-41" r="5" fill="#6af0ff"/><circle cx="14" cy="-41" r="5" fill="#6af0ff"/></g>' : ""}<text y="-10" text-anchor="middle" font-size="20" font-weight="800" fill="#7a5228">RES</text></g></g></g>` },
  // penjada del sostre: primer, només un cabdell
  filo: { sala: "glf", on: "a la cabanya de la taigà, penjada del sostre", nom: "Un cabdell que penja del sostre", hit: [1005, 30, 185, 240], amagat: [1035, 60, 120, 110], dibuix: est => est === "amagat"
    ? '<path d="M1095 0V80" stroke="#f4e6d0" stroke-width="2.5"/><g class="npc-gronxa"><path d="M1095 60V84" stroke="#c9483a" stroke-width="3"/><circle cx="1095" cy="108" r="25" fill="#c9483a"/><path d="M1074 98Q1095 82 1116 100M1071 110Q1095 94 1119 112M1078 124Q1097 108 1114 122M1084 88Q1078 108 1088 130M1104 86Q1114 108 1102 131" stroke="#e8806a" stroke-width="3" fill="none" stroke-linecap="round"/></g>'
    : `<clipPath id="npc-sostre"><path d="M900 14H1290V420H900Z"/></clipPath><g clip-path="url(#npc-sostre)"><g class="npc-baixa${est === "obri" ? " ara" : ""}"><path d="M1095 -300V70" stroke="#f4e6d0" stroke-width="2.5"/><svg x="1007" y="58" width="176" height="188" viewBox="0 0 240 256">${tdNpcDins("filo", est)}</svg></g></g>` },
};
function tdNpcDins(w, est) { return tdNpcSvg(w, est === "obri" ? "sorpres" : "normal").replace(/^<svg[^>]*>|<\/svg>$/g, ""); }
const tdNpcPosat = w => tdEstacioOberta() && !!tdMeu().estacio.nota && !tdNpcViu(w) && !(w === "set" && /^amaga/.test(tdMissioBusca("set") || "")); // ja és al seu lloc: algú ha llegit la nota i encara no s'ha mudat a l'estació
const tdNpcAci = sala => Object.keys(TD_NPC_LLOC).filter(w => TD_NPC_LLOC[w].sala === sala && tdNpcPosat(w) && typeof TD_ESTACIO_ART !== "undefined");
let tdNpcObri = null; // el que s'està destapant ara
const tdNpcSala = sala => tdNpcAci(sala).map(w => { const Q = TD_NPC_LLOC[w], con = tdNpcConegut(w), [x, y, a, b] = con ? Q.hit : Q.amagat;
  return `<g class="npc-sala" id="npc-${w}">${Q.dibuix(tdNpcObri === w ? "obri" : con ? "fora" : "amagat")}</g><rect class="hub-hit" data-td="npc:${w}" tabindex="0" role="button" aria-label="${con ? TD_NPCS[w].nom : Q.nom}" x="${x}" y="${y}" width="${a}" height="${b}" fill="transparent"></rect>`; }).join("") + tdObjSvg(sala);
function tdNpcToca(w) {
  if (tdlg || tdNpcObri) return;
  if (tdNpcConegut(w)) return tdXarra(w);
  tdNpcObri = w; tdRenderLobby();
  setTimeout(() => { if (tdLobbyOpen()) tdDialegObri(TD_NPCS[w].trobat); tdNpcObri = null; }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 60 : 1150);
}
// us acabeu de presentar: et dona les notes de les seues peces
function tdNpcAcabatTrobar(w) {
  if (tdLobbyOpen()) tdRenderLobby();
  const n = Object.keys(TD_NIVELLS).map(Number).filter(q => tdNivellNpc(q) === w); if (n.length && tdNotaTens(n[0])) tdNotaDona(...n);
}
// darrere d'un diàleg en una sala, la mateixa sala
const tdSalaDarrere = () => { const g = document.createElement("div"); g.innerHTML = document.querySelector("#td-lobby-scene svg")?.innerHTML || ""; g.querySelectorAll(".hub-hit, .npc-sala, .td-egg, #td-art-student").forEach(n => n.remove()); return `${g.innerHTML}<rect width="1600" height="900" fill="#070b18" opacity="0.45"/>`; };
// al mapa dels planetes: un interrogant on hi ha algú per trobar i, quan el coneixes, la seua cara. A la fitxa, on està
const tdPlanetaNpc = pl => { const w = TD_ESTACIO.find(e => e.on === pl)?.npc; return w && tdNpcPosat(w) ? w : null; };
const tdPlanetaFalta = pl => { const w = tdPlanetaNpc(pl); return !!w && !tdNpcConegut(w); };
const tdPlanetaLloc = pl => pl === "glacera" && tdEstacioAlMapa() ? ' transform="translate(4 -18)"' : ""; // (per fora de l'anell de l'Estació)
const tdPlanetaGent = pl => { const w = tdPlanetaNpc(pl); if (!w) return ""; if (tdNpcConegut(w)) return typeof TD_ESTACIO_ART === "undefined" ? "" : `<g class="tdsp-npc"${tdPlanetaLloc(pl)}>${tdNpcCap(w, 32, -30, 17)}</g>`;
  return `<g class="tdsp-npc"${tdPlanetaLloc(pl)}><circle cx="32" cy="-30" r="15" fill="#1c1838" stroke="#ffd27a" stroke-width="3"/><text x="32" y="-23" text-anchor="middle" font-size="21" font-weight="800" fill="#ffd27a">?</text></g>`; };
const tdPlanetaOn = pl => { const w = tdPlanetaNpc(pl); return w ? `<p class="tdsp-on">${tdNpcConegut(w) ? `<b>${TD_NPCS[w].nom}</b> està ${TD_NPC_LLOC[w]?.on || "ací"}.` : "❔ Hi ha algú amagat."}</p>` : ""; };

// ---------------------------------------------------------------- les notes de paper, al quadern (js/td/notes.js)
// (Marc, 30/12) De primeres, només l'endevinalla. Les pistes es demanen una a una (niv[n].clau: 0, 1 on és, 2 en què t'has de fixar); quan ho has provat prou, la solució
const TDN_INTENTS = 3, tdDeNom = w => (/^[AEIOUÀÈÉÍÒÓÚ]/.test(TD_NPCS[w].nom) ? "d'" : "de ") + TD_NPCS[w].nom;
const tdNotaClau = (P, k) => { if (!k) return ""; const w = TD_WORLDS.find(o => o.id === P.mon), pl = TD_PLANETS.find(o => o.id === tdPlanetOf(w.mode)); return `<div class="tdn-clau"><p>📍 <b>${w.name}</b> · ${pl.name}, món ${w.id % 100} · ${P.quan || `onada ${P.onada}`}</p>${k > 1 ? `<p>💡 ${P.clau}</p>` : ""}</div>`; };
const tdNotaPista = n => { const k = td.estacio.niv[n]?.clau || 0; return tdViewingOf || tdNivellEstat(n) !== "pista" || k > 1 ? "" : `<button class="secondary tdn-ajuda" data-pista="${n}">💡 ${k ? "Una altra pista" : "Una pista"}</button>`; };
function tdNotaSol(n) {
  if (tdViewingOf || tdNivellEstat(n) !== "pista") return ""; const f = td.estacio.niv[n]?.falla || 0;
  return tdAjudaToca(n) === 2 ? `<button class="secondary tdn-ajuda" data-solucio="${n}">👁️ Veure la solució</button>` : (td.estacio.niv[n]?.clau || 0) < 2 ? "" : `<p class="tdn-espera">👁️ La solució, ${n === 7 ? "demà" : `després de ${TDN_INTENTS} combats provant-ho (en portes ${f}) o demà`}.</p>`;
}
const tdNotaCos = (n, S = tdMeu()) => { const P = TD_NIVELLS[n].pista[tdNivellMeu()], k = S.estacio.niv[n]?.ajuda || 0;
  return `<div class="tdn-nota"><svg viewBox="0 0 320 204" aria-hidden="true">${P.dibuix()}</svg><p>«${P.frase}»</p></div>${tdNotaClau(P, S.estacio.niv[n]?.clau || 0)}${k ? `<p class="tdn-dit"><b>${TD_NPCS[tdNivellNpc(n)].nom}:</b> ${P.mes.slice(0, k).join(" ")}</p>` : ""}`; };
const tdNotaTens = n => { const S = tdMeu(); return tdEstacioOberta() && (n < 7 || tdPecesFetes() >= 6) && (tdNpcConegut(tdNivellNpc(n)) || (S.estacio.niv[n]?.e || 0) > 0); };
// es pot demanar ajuda mentre no l'has resolta
const tdNotaAjuda = n => !tdViewingOf && tdNivellEstat(n) === "pista" ? `<button class="tdn-ajuda" data-ajuda="${n}">💬 Demanar ajuda a ${TD_NPCS[tdNivellNpc(n)].nom}</button>` : "";
function tdPaperets() {
  const S = tdMeu(); if (!tdEstacioOberta() || !S.estacio.nota) return [];
  return [{ id: "planol", html: `<article class="nt-entry"><h4>La nota del plànol</h4><div class="tdn-nota"><p>«${TDN_PLANOL}»</p></div></article>` },
    ...Object.keys(TD_NIVELLS).map(Number).filter(tdNotaTens).map(n => ({ id: "n" + n, html: `<article class="nt-entry" id="nota-${n}"><h4>La nota ${tdDeNom(tdNivellNpc(n))}${(S.estacio.niv[n]?.e || 0) > 0 ? " ✓" : ""}</h4>${tdNotaCos(n, S)}${tdNotaPista(n)}${tdNotaAjuda(n)}${tdNotaSol(n)}</article>` }))];
}
function tdNotaObri(n) { tdNotesOpen("estacio"); requestAnimationFrame(() => document.getElementById(`nota-${n}`)?.scrollIntoView({ block: "start" })); }
function tdNotaDona(n, ...mes) { // acabada de rebre: es veu sola (si n'hi ha més d'una, la resta ja són al quadern)
  const d = tdNotesBox(), w = tdNivellNpc(n); tdNotesBack ||= document.activeElement;
  d.innerHTML = `<div class="nt-note new" role="dialog" aria-modal="true" aria-label="La nota ${tdDeNom(w)}" style="--nc:#c08a30"><p class="nt-kicker">${TD_NPCS[w].nom} t'ha donat ${mes.length ? `${mes.length + 1} notes · són` : "una nota · és"} al quadern</p>${tdNotaCos(n)}<div class="nt-btns"><button class="secondary" data-notes="book" data-place="estacio">📔 Obrir el quadern</button><button data-notes="close">Tancar</button></div></div>`;
  d.hidden = false; d.querySelector('[data-notes="close"]').focus({ preventScroll: true });
}
// Demanar ajuda: si veu que no te'n surts, t'ho diu més clar (dues vegades). Ho veu pels combats que has provat i pel temps que fa que tens la nota
const tdAjudaToca = n => { const f = td.estacio.niv[n]?.falla || 0, h = (Date.now() - (td.npc.vist[TD_NPCS[tdNivellNpc(n)].trobat] || Date.now())) / 36e5; return f >= TDN_INTENTS || h >= 24 ? 2 : f >= 1 || h >= 1 ? 1 : 0; };
const TD_AJUDA = { tofol: {
  encara: [["enfadat", "Ja? Si encara no ho has provat! Els rellotges tampoc s'arreglen mirant-los."], ["normal", "Torna a llegir-la. I mira bé el dibuix, que l'Elna no feia ni una ratlla de més."]],
  si: [["pensa", "No et surt, eh? A vore… què deia ella, d'això…"]], // (després ve la frase de la pista)
  tot: [["preocupat", "Ja t'he dit tot el que sé. A vore si ara ho entens tu i m'ho expliques a mi."]] } };
function tdAjudaDemana(n) {
  const w = tdNivellNpc(n), T = TD_AJUDA[w] || TD_AJUDA.tofol, v = tdNiv(n), P = TD_NIVELLS[n].pista[tdNivellMeu()], dona = v.ajuda < 2 && tdAjudaToca(n) > v.ajuda, lin = dona ? [...T.si, ["normal", P.mes[v.ajuda]]] : v.ajuda >= 2 ? T.tot : T.encara;
  if (dona) { v.ajuda++; tdSave(); }
  tdNotesClose(); tdDialegObri("ajuda", { qui: [w], nom: "Ajuda", lin: lin.map(l => [w, ...l]), despres: () => tdNotaObri(n) });
}
document.addEventListener("click", ev => { const b = ev.target.closest?.("#notes-dialog [data-ajuda]"); if (b) tdAjudaDemana(+b.dataset.ajuda);
  const q = ev.target.closest?.("#notes-dialog [data-pista]"); if (q) { const n = +q.dataset.pista, v = tdNiv(n), a = q.closest("article"); v.clau = Math.min(2, (v.clau || 0) + 1); tdSave(); a.outerHTML = tdPaperets().find(o => o.id === `n${n}`).html; const c = document.querySelector(`#nota-${n} .tdn-clau p:last-child`); if (c) { c.tabIndex = -1; c.focus({ preventScroll: true }); } return; }
  const s = ev.target.closest?.("#notes-dialog [data-solucio]"); if (s) { const { sol } = TD_NIVELLS[+s.dataset.solucio].pista[tdNivellMeu()], p = document.createElement("p"); p.className = "tdn-sol"; p.tabIndex = -1; p.innerHTML = `<b>La solució:</b> ${typeof sol === "function" ? sol() : sol}`; s.replaceWith(p); p.focus({ preventScroll: true }); } });

// ---------------------------------------------------------------- descobrir-lo: mentre jugues al món de la pista
const tdPistaAqui = W => { if (tdbViewing() || !tdb.idle) return null; for (const n of Object.keys(TD_NIVELLS).map(Number)) { const P = tdNivellEstat(n) === "pista" && TD_NIVELLS[n].pista.find(p => p.mon === W.id); if (P) return { n, P }; } return null; };
// el que cal haver vist mentre jugaves: si has anat ràpid, quantes onades fa que no toques res, quantes de seguides amb una de nova, i si has passat una nit desperta
const tdPistaFirma = () => Object.values(tdb.towers).map(t => `${t.slot}:${t.realId || t.id}:${t.up}`).sort().join();
const tdPistaS = () => tdb.pis ||= { rapid: false, quietes: 0, noves: 0, vistes: new Set(), firma: null, nit: false, fosc: 0 };
tdbSistema({
  nom: "pistes", quan: W => !!tdPistaAqui(W),
  tick() {
    const S = tdPistaS(); if (tdb.speed > 1 && tdb.waveRunning) S.rapid = true;
    if (tdbNiv().blackout) { const f = tdbBlackOn(), T = Object.values(tdb.towers); if (f) { if (!S.fosc) S.fosc = 1; if (!T.length || T.some(t => t.sleepT > 0 && !tdbPowered(...tdbXY(t)))) S.fosc = 2; /* (compta el buit: algunes, com l'Ailant, se'n van a créixer a un altre lloc) */; } else { if (S.fosc === 1) S.nit = true; S.fosc = 0; } }
  },
  acabada(W) {
    const q = tdPistaAqui(W), S = tdPistaS(), ids = Object.values(tdb.towers).map(t => t.realId || t.id); if (!q) return;
    const f = tdPistaFirma(); S.quietes = f === S.firma ? S.quietes + 1 : 0; S.firma = f; S.noves = ids.some(id => !S.vistes.has(id)) ? S.noves + 1 : 0; for (const id of ids) S.vistes.add(id);
    if (tdb.wave < q.P.onada) return;
    if (q.P.val(ids, tdb)) return tdNivellObri(q.n);
    if (q.n !== 7 && !tdb.pistaFalla) { tdb.pistaFalla = true; tdNiv(q.n).falla++; } // (un intent per combat, no per onada)
  },
});
function tdNivellObri(n) {
  const w = tdNivellMon(n); if (!w) return;
  tdNiv(n).e = 1; tdSave();
  if ($("td-battle").hidden || !tdb) { toast(`🔓 Has descobert «${w.name}»: és al plànol de l'Estació`, "good"); return; }
  tdNivellClivell(w);
}
// el mapa es clavilla i per la clavilla ix llum: darrere hi ha un altre lloc. El combat s'espera
function tdNivellClivell(w) {
  $("tdn-clivell")?.remove(); const box = document.createElement("div"), v = tdb.speed, B = tdb; box.id = "tdn-clivell"; tdb.speed = 0;
  const raig = [[-22, -178, 40], [34, -150, 26], [150, -64, 34], [172, 44, 22], [58, 150, 40], [-48, 164, 24], [-160, 70, 36], [-170, -40, 22]];
  box.innerHTML = `<svg viewBox="-200 -200 400 400" aria-hidden="true"><g class="tdn-cl">${raig.map(([x, y, k], i) => `<path pathLength="1" style="--i:${i}" d="M0 0L${x * 0.3 + k * 0.4} ${y * 0.3 - k * 0.3}L${x * 0.62 - k * 0.4} ${y * 0.62 + k * 0.2}L${x} ${y}"/>`).join("")}</g><path class="tdn-forat" d="M-8 -64L16 -40L40 -46L36 -8L58 16L26 30L18 62L-10 42L-40 50L-36 14L-60 -6L-30 -22Z"/></svg>
    <div class="tdn-txt" role="dialog" aria-label="Has descobert un lloc"><b>${w.name}</b><span>Darrere del mapa n'hi havia un altre.</span><div><button data-tdn="entra">🚪 Entrar</button><button class="secondary" data-tdn="no">Després</button></div></div>`;
  $("td-battle").append(box); box.querySelector("button").focus({ preventScroll: true });
  box.addEventListener("click", ev => { const b = ev.target.closest("[data-tdn]"); if (!b) return; box.remove(); if (tdb === B) tdb.speed = v || 1; if (b.dataset.tdn === "entra") tdNivellEntra(w); else toast("🛰️ El tens al plànol de l'Estació i a la llista de mons", "good"); });
}
function tdNivellEntra(w) {
  if (!w || tdWorldShut(w)) return;
  if (!$("ship").hidden) { tdFromShip = true; tdCloseShip(false); }
  tdOpenLobby(w.mode); tdOpenBattle(w.id);
}

// ---------------------------------------------------------------- guanyar-lo i muntar la peça
// (la crida tdbFinish) el que diu la targeta del final
function tdNivellGuanyat(w) {
  const v = tdNiv(w.secret); if (v.e !== 1 && v.e !== 2) return [];
  v.e = 2; tdFet("secret", String(w.id));
  return ["🛰️ Porta-la al plànol de l'Estació i munta-la"];
}
const tdNivellPeca = w => TD_ESTACIO[w.secret - 1].peca[tdBase(w.mode) === "forestal" ? 1 : 0];
function tdNivellMunta(n) {
  const preu = tdNivellPreu(); if (tdViewingOf || tdNivellEstat(n) !== "peca") return;
  if (td.saber < preu) { toast(`Et falten ${fmtNum(preu - td.saber)} de saber`, "bad"); return; }
  td.saber -= preu; const nous = tdPecaFeta(n); // (guarda)
  if (tdPecesFetes() === 6) setTimeout(() => toast(tdNpcConegut("filo") ? "📔 Filomena ha deixat una nota al teu quadern" : "❔ Només en falta una, i és a la Glacera", "good"), 1800);
  tdPlanolOpen(`p${n - 1}`); $("ship-info").querySelector(`[data-estacio="p${n - 1}"]`)?.classList.add("nou");
  toast(`🛰️ ${TD_ESTACIO[n - 1].sala}: muntada. +3 ♥ amb ${TD_NPCS[TD_ESTACIO[n - 1].npc].nom}${nous.length ? ` · 💬 ${nous.map(id => TD_DIALEGS[id].nom).join(", ")}` : ""}`, "good");
}

// ---------------------------------------------------------------- què diu el plànol del tros que toca: [títol, text, botó]
function tdNivellPlanol(n) {
  const e = TD_ESTACIO[n - 1], on = { terra: "a la Terra", abisme: "a l'Abisme", metropoli: "a la Metròpoli", glacera: "a la Glacera" }[e.on], est = tdNivellEstat(n), w = tdNivellMon(n), T = "Un tros per descobrir";
  if (est === "pista") return [T, n === 7 && td.estacio.niv[7]?.dia ? `Tens la nota de Filomena. La teua agulla es va fer el ${td.estacio.niv[7].dia.split("-").reverse().slice(0, 2).join("/")}; cal que les dues siguen del mateix dia.` : `Tens la nota ${tdDeNom(e.npc)}. Diu on buscar, més o menys.`, `<button data-nota="${n}">📔 Llegir la nota</button>`];
  if (est === "obert") { const r = td.worlds[w.id], ara = r?.run?.snap?.wave; return [w.name, `${w.waves.length} onades. La peça és al fons.${ara > 1 ? ` Vas per la ${ara}.` : ""}`, `<button data-nivell="entra" data-n="${n}">⚔️ ${ara > 1 ? "Continuar" : "Entrar"}</button>`]; }
  if (est === "peca") return [tdNivellPeca(w), "Ja la tens. Només falta muntar-la.", `<button data-nivell="munta" data-n="${n}">🔧 Muntar · ✨ ${fmtNum(tdNivellPreu())}</button>`];
  if (n === 7 && tdPecesFetes() < 6) return [T, "És l'última. Abans falten les altres sis.", ""];
  return [T, `Falta una peça, i deu estar ${on}. ${tdNpcConegut(e.npc) ? "Encara no en saps res més." : "Allí hi ha algú amagat."}`, ""];
}
document.addEventListener("click", ev => { const b = ev.target.closest?.("#ship-info :is([data-nivell], [data-nota])"); if (!b) return; if (b.dataset.nota) return tdNotaObri(+b.dataset.nota); const n = +b.dataset.n; if (b.dataset.nivell === "munta") tdNivellMunta(n); else tdNivellEntra(tdNivellMon(n)); });
