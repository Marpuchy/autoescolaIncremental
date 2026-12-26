// ===== ESTUDI: ELS NIVELLS SECRETS DE L'ESTACIÓ (26/12) =====
// Un nivell passa per estats, sempre en ordre, i tot es guarda a td.estacio (state.js):
//   res → pista (ha arribat la nota) → obert (l'has descobert) → peca (l'has guanyat) → muntada (tdPecaFeta: la següent)
// Afegir-ne un = una fitxa a TD_NIVELLS + els seus dos mons (js/td/data-estacio.js). Va després d'estacio.js.
/**
 * @typedef {Object} Nivell
 * @property {number} preu               saber que costa muntar la peça
 * @property {() => number} arribat      quan va arribar la pista (0: encara no)
 * @property {string} abans              què diu el plànol mentre no ha arribat
 * @property {Pista[]} pista             [Informàtica, Forestal]
 * @typedef {Object} Pista
 * @property {number} mon                el món normal on es descobrix
 * @property {number} onada              a partir de quina onada compta
 * @property {(ids: string[]) => boolean} val   si les criatures que hi ha posades en acabar l'onada la resolen
 * @property {string} frase              el que diu la nota
 * @property {string[]} mes              el que hi afig el remitent després d'uns dies o d'uns intents
 * @property {() => string} dibuix       el dibuix de la nota (320×200)
 */
const TDN_LLIBRE = (x, y, w, h, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect y="${-h}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect y="${-h * 0.82}" width="${w}" height="4" fill="#f0d9a0" opacity="0.8"/></g>`;
const TDN_FULLA = (x, y, c, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 20C-19 8 -17 -14 0 -26C17 -14 19 8 0 20ZM0 31V-14" fill="${c}" stroke="#4a3520" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const TD_NIVELLS = {
  1: { preu: 40000, arribat: () => td.npc.vist.tofol0 || 0, abans: "Tòfol en sap alguna cosa: parla amb ell.",
    pista: [
      { mon: 1, onada: 15, val: ids => ids.length > 0 && ids.length <= 3, frase: "Este prestatge només s'obri quan ningú crida.",
        mes: ["És a la Biblioteca Arcana. Quanta menys gent, menys soroll.", "Tres com a molt. I paciència, fins al número del prestatge."],
        // tots els llibres dormen, menys tres; el prestatge és el 15
        dibuix: () => `<path d="M30 168H290" stroke="#6a4a2c" stroke-width="9" stroke-linecap="round"/>${[[34, 150, 58], [34, 133, 50], [34, 116, 55], [224, 150, 60], [230, 133, 48]].map(([x, y, w], i) => `<rect x="${x}" y="${y - 3}" width="${w}" height="15" rx="2" fill="${["#8a7a64", "#9a8a72", "#7d6e5a"][i % 3]}"/><path d="M${x + 8} ${y - 3}v15" stroke="#5d5040" stroke-width="2"/>`).join("")}
          ${TDN_LLIBRE(112, 163, 22, 92, "#a8432f")}${TDN_LLIBRE(142, 163, 26, 106, "#2f6a5a")}${TDN_LLIBRE(178, 163, 20, 84, "#4a559a")}<rect x="138" y="172" width="44" height="24" rx="3" fill="#d9b04a" stroke="#6a4a2c" stroke-width="2.5"/><text x="160" y="190" text-anchor="middle" font-size="18" font-weight="800" fill="#4a3520">15</text>` },
      { mon: 101, onada: 15, val: ids => { const F = tdFieldsOf("forestal"); return ids.length === F.length && F.every(f => ids.some(id => TD_DEFENDERS[id].subj === f)); }, frase: "Un arbre sense nom és el primer que es talla.",
        mes: ["És a la Sendera de les Arrels. Cada fulla ve d'una banda diferent.", "Una de cada camp i cap més, fins al número de l'arbre."],
        // un arbre amb un 15 a la placa i quatre fulles als marges, una de cada camp (el seu símbol al costat)
        dibuix: () => `<path d="M146 186Q152 130 148 96H172Q168 130 176 186Z" fill="#7a5a38"/><path d="M160 14C118 12 100 44 112 66C92 84 112 112 140 106C152 116 170 116 182 106C210 112 228 84 208 66C220 44 202 12 160 14Z" fill="none" stroke="#6a8a4a" stroke-width="5" stroke-dasharray="9 7" stroke-linejoin="round"/><rect x="141" y="122" width="38" height="24" rx="3" fill="#e9d8b0" stroke="#4a3520" stroke-width="2.5"/><text x="160" y="140" text-anchor="middle" font-size="17" font-weight="800" fill="#4a3520">15</text>
          ${[[44, 48, "#5f9a4a", -24], [276, 48, "#d8a83a", 24], [44, 146, "#b5683a", -156], [276, 146, "#5a8ac0", 156]].map(([x, y, c, r], i) => `${TDN_FULLA(x, y, c, r)}<text x="${x + (i % 2 ? -36 : 36)}" y="${y + 7}" text-anchor="middle" font-size="20">${TD_SUBJECTS[tdFieldsOf("forestal")[i]]?.icon || ""}</text>`).join("")}` },
    ] },
};

// ---------------------------------------------------------------- en quin estat està
const tdNivellMeu = () => tdA2Room() === "forestal" ? 1 : 0;
const tdNivellEstat = n => { const E = td.estacio, L = TD_NIVELLS[n];
  return n <= E.fetes ? "muntada" : n > E.fetes + 1 || !L || !tdEstacioOberta() ? "res" : E.peca >= n ? "peca" : E.obert >= n ? "obert" : L.arribat() ? "pista" : "res"; };
const tdNivellMon = (n, meu = tdNivellMeu()) => TD_WORLDS.find(w => w.secret === n && w.mode && tdBase(w.mode) === ["informatic", "forestal"][meu]);
const tdPistaAjuda = n => { const E = td.estacio, dies = (Date.now() - (TD_NIVELLS[n]?.arribat() || Date.now())) / 864e5; return Math.min(2, Math.max(Math.floor(E.falla / 3), Math.floor(dies))); }; // quantes frases de més

// ---------------------------------------------------------------- la nota (als missatges de la nau)
for (const n of Object.keys(TD_NIVELLS).map(Number)) TD_MISSATGES[`pista${n}`] = {
  de: "Tòfol", titol: "Una nota vella", arribat: () => tdEstacioOberta() && (n <= td.estacio.fetes || !!TD_NIVELLS[n].arribat()), llegit: () => td.estacio.llegida >= n,
  cos: () => { const P = TD_NIVELLS[n].pista[tdNivellMeu()], k = n > td.estacio.fetes && td.estacio.obert < n ? tdPistaAjuda(n) : 0;
    if (td.estacio.llegida < n && !tdViewingOf) { td.estacio.llegida = n; tdSave(); }
    return `<div class="tdn-nota"><svg viewBox="0 0 320 204" aria-hidden="true">${P.dibuix()}</svg><p>«${P.frase}»</p>${k ? `<p class="tdn-mes">P. D.: ${P.mes.slice(0, k).join(" ")}</p>` : ""}</div>`; },
};

// en tancar un diàleg: si amb ell ha arribat la nota, s'avisa
function tdNivellAvisa() { const n = td.estacio.fetes + 1; if (tdNivellEstat(n) === "pista" && td.estacio.llegida < n) toast("📨 T'ha arribat una nota: és a la pantalla dels missatges", "good"); }

// ---------------------------------------------------------------- descobrir-lo: mentre jugues al món de la pista
const tdPistaAqui = W => { const n = td.estacio.fetes + 1; if (tdbViewing() || !tdb.idle || tdNivellEstat(n) !== "pista") return null; const P = TD_NIVELLS[n].pista.find(p => p.mon === W.id); return P && { n, P }; };
tdbSistema({
  nom: "pistes", quan: W => !!tdPistaAqui(W),
  acabada(W) {
    const q = tdPistaAqui(W); if (!q || tdb.wave < q.P.onada) return;
    if (q.P.val(Object.values(tdb.towers).map(t => t.id))) return tdNivellObri(q.n);
    if (!tdb.pistaFalla) { tdb.pistaFalla = true; td.estacio.falla++; } // (un intent per combat, no per onada)
  },
});
function tdNivellObri(n) {
  const w = tdNivellMon(n, tdBase(tdb.world.mode) === "forestal" ? 1 : 0); if (!w) return;
  td.estacio.obert = n; td.estacio.falla = 0; tdSave();
  if ($("td-battle").hidden) { toast(`🔓 Has descobert «${w.name}»: és al plànol de l'Estació`, "good"); return; }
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
  if (td.estacio.obert < w.secret || td.estacio.fetes >= w.secret) return [];
  td.estacio.peca = Math.max(td.estacio.peca, w.secret);
  return ["🛰️ Porta-la al plànol de l'Estació i munta-la"];
}
const tdNivellPeca = w => TD_ESTACIO[w.secret - 1].peca[tdBase(w.mode) === "forestal" ? 1 : 0];
function tdNivellMunta(n) {
  const L = TD_NIVELLS[n]; if (tdViewingOf || tdNivellEstat(n) !== "peca") return;
  if (td.saber < L.preu) { toast(`Et falten ${fmtNum(L.preu - td.saber)} de saber`, "bad"); return; }
  td.saber -= L.preu; td.estacio.falla = 0; const nous = tdPecaFeta(); // (guarda)
  tdPlanolOpen(`p${n - 1}`); $("ship-info").querySelector(`[data-estacio="p${n - 1}"]`)?.classList.add("nou");
  toast(`🛰️ ${TD_ESTACIO[n - 1].sala}: muntada. +1 ♥ amb ${TD_NPCS[TD_ESTACIO[n - 1].npc].nom}${nous.length ? ` · 💬 ${nous.map(id => TD_DIALEGS[id].nom).join(", ")}` : ""}`, "good");
}

// ---------------------------------------------------------------- què diu el plànol del tros que toca: [títol, text, botó]
function tdNivellPlanol(n) {
  const L = TD_NIVELLS[n], e = TD_ESTACIO[n - 1], on = { terra: "a la Terra", abisme: "a l'Abisme", metropoli: "a la Metròpoli", glacera: "a la Glacera" }[e.on], est = tdNivellEstat(n), w = tdNivellMon(n), T = "El tros que toca ara";
  if (est === "pista") return [T, "Ha arribat una nota. Diu on buscar, més o menys.", `<button data-missatge="pista${n}">📨 Llegir la nota</button>`];
  if (est === "obert") { const r = td.worlds[w.id], ara = r?.run?.snap?.wave; return [w.name, `${w.waves.length} onades. La peça és al fons.${ara > 1 ? ` Vas per la ${ara}.` : ""}`, `<button data-nivell="entra">⚔️ ${ara > 1 ? "Continuar" : "Entrar"}</button>`]; }
  if (est === "peca") return [tdNivellPeca(w), "Ja la tens. Només falta muntar-la.", `<button data-nivell="munta">🔧 Muntar · ✨ ${fmtNum(L.preu)}</button>`];
  return [T, `Falta una peça, i deu estar ${on}. ${L ? L.abans : "La pista encara no ha arribat."}`, ""];
}
document.addEventListener("click", ev => { const b = ev.target.closest?.("#ship-info [data-nivell]"); if (!b) return; const n = td.estacio.fetes + 1; if (b.dataset.nivell === "munta") tdNivellMunta(n); else tdNivellEntra(tdNivellMon(n)); });
