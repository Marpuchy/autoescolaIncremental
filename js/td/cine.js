// ===== ESTUDI: EL CINE DE LA NAU (23/12, ho va demanar Marc) =====
// Una sala de la nau (tools/nau.js) per a tornar a vore les animacions que ja has vist: els còmics dels Cors, les invocacions
// mítiques, les fusions i les gemmes. No guarda res: el que s'ha vist es dedueix de la partida. L'escenari (#td-cine) té les
// cortines i, a dins, la mateixa animació de sempre (lobby.js, act2.js, cerimonia.js). Estils: td/19-cerimonia.css
// (26/12, ho va demanar Marc) Dues cartelleres. Els còmics, en desplegables per planeta i per personatge. Les criatures (mítiques, fusions, Úniques i
// gemmes, juntes), en desplegables per planeta i amb filtres; també per l'última vegada que les has vistes (td.cine[peça] = quan)
const TD_CINE = { comics: ["📖", "Còmics"], criatures: ["🐾", "Criatures"] };
const TD_CINE_SEC = { mitics: ["🌟", "Invocació"], fusions: ["🎓", "Fusió"], uniques: ["🎁", "Única"], gemmes: ["💎", "Gemma"] };
const tdCineF0 = () => ({ sec: "", rar: "", el: "", camp: "", pl: "", q: "", ord: "lloc" });
let tdCineTab = "comics", tdCineF = tdCineF0(), tdCineOb = null; // tdCineOb: els desplegables oberts (null: el primer)
const tdCineTot = typeof DEV_ENABLED !== "undefined" && DEV_ENABLED; // (en mode desenvolupador ixen totes, de les dues carreres, vistes o no)
// les pel·lícules de cada secció: { id, name, art, seen, play }. A la cartellera només ixen les vistes. Només les de la carrera de qui juga
function tdCineList(tab) {
  const room = tdA2Room(), mine = id => (tdCineTot || tdBase(tdModeOf(id)) === room) && TD_ART[id] && (tdGlacOn() || tdPlanetOf(tdModeOf(id)) !== "glacera");
  const byPlace = (a, b) => tdShipPlace(a) - tdShipPlace(b);
  if (tab === "comics") return tdComicKeys().filter(k => { const pl = tdComicPl(k); if ((TD_COMICS[k].npc || TD_COMICS[k].estacio) && !tdEstacioOn()) return false; if (tdCineTot) return true; if (TD_COMICS[k].quan) return !!td.comics[k]; return pl === "glacera" && !tdGlacOn() ? false : TD_A2_PLANETS[pl] ? tdA2Unlocked(pl) || tdHeartHave(pl) : true; }).map(k => ({ id: k, name: TD_COMICS[k].title, where: tdComicPl(k), art: TD_COMICS[k].part ? cmThumb(k) : `<svg viewBox="-60 -60 120 120" aria-hidden="true">${cmIds(tdHeartSvg(k))}</svg>`, seen: !!td.comics[k] || (!!TD_COMICS[k].part && !TD_COMICS[k].quan && tdComicOver(k)), play: () => tdComicOpen(k) })); // (els capítols d'un planeta ja acabat, tots)
  if (tab === "mitics") return Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].rar === "mitic" && mine(id)).sort(byPlace).map(id => ({ id, name: TD_DEFENDERS[id].name, where: tdPlanetOf(tdModeOf(id)), art: tdCreatureSvg(id), seen: tdKnown(id) || !!TD_MERGED[id], play: () => tdCineStage((host, done) => {
    const box = $("td-summon"), home = box.parentNode, next = box.nextSibling; host.append(box); tdReveal([{ id, stars: 1, after: () => { home.insertBefore(box, next); done(); } }]); }) }));
  if (tab === "uniques") return Object.keys(TD_DEFENDERS).filter(id => tdUniq(id) && TD_MUNTES[id] && (!TD_DEFENDERS[id].estacio || tdEstacioOn() || td.owned[id])).map(id => ({ id, name: TD_DEFENDERS[id].name, where: "", art: tdCreatureSvg(id), seen: !!td.owned[id] || (["tio", "estrellareis"].includes(id) && !!td.owned.tioreis), play: () => tdCineStage((host, done) => { if (TD_DEFENDERS[id].estacio) return void tdEscenaSol(host, done);
    const box = $("td-summon"), home = box.parentNode, next = box.nextSibling; host.append(box); tdReveal([{ id, stars: 5, after: () => { home.insertBefore(box, next); done(); } }]); }) })); // (24/12) els regals, el premi i la seua fusió
  if (tab === "fusions") return Object.keys(TD_FORGE).filter(id => TD_DEFENDERS[id]?.rar === "mh" && mine(id)).sort(byPlace).map(id => ({ id, name: TD_DEFENDERS[id].name, where: tdPlanetOf(tdModeOf(id)), art: tdCreatureSvg(id), seen: tdKnown(id), play: () => tdCineStage((host, done) => tdForgeAnim(id, { host, done })) }));
  if (tdCineTot) return Object.keys(TD_A2_GEM).flatMap(pl => Object.keys(TD_FORGE).filter(id => TD_DEFENDERS[id]?.rar === "mh" && TD_ART[id] && tdPlanetOf(tdModeOf(id)) === TD_A2_PLANETS[pl].prev).map(id => { const mode = TD_A2_PLANETS[pl].rooms[tdBase(tdModeOf(id))], name = ({ abisme: TD_MH_ABYSS, metropoli: TD_MH_METRO_DATA, glacera: TD_MH_GLAC_DATA })[pl][id]?.name || TD_DEFENDERS[id].name;
    return { id, name, where: pl, art: tdFormSvg(id, 4), seen: true, play: () => tdCineStage((host, done) => tdImbueShow(id, mode, done, name)) }; }));
  return Object.keys(TD_A2_GEM).filter(tdA2Unlocked).map(pl => { const mode = TD_A2_PLANETS[pl].rooms[room], id = tdA2Carry(room, pl), form = id && (TD_MH_GLAC_DATA[id]?.name || TD_MH_METRO_DATA[id]?.name || TD_MH_ABYSS[id]?.name || TD_DEFENDERS[id].name);
    return { id: pl, name: form || TD_A2_GEM[pl].name, where: pl, art: id ? tdFormSvg(id, 4) : "", seen: !!(id && td.a2?.imbued?.[mode]), play: () => tdCineStage((host, done) => tdImbueShow(id, mode, done, form)) }; });
}
// (les Matrícules, amb la forma de la Terra mentre s'és al cine, com al grimori de la nau)
const tdCineWith = fn => { const keep = tdRoom; tdRoom = tdA2Room(); tdMhApply(); try { return fn(); } finally { tdRoom = keep; tdMhApply(); } };
const tdCineClau = m => `${m.sec || "comics"}:${m.id}:${m.where || ""}`.replace(/[^a-zA-Z0-9:]/g, "").slice(0, 60);
const tdCineVist = m => td.cine?.[tdCineClau(m)] || (m.sec ? 0 : td.comics[m.id] > 1e6 ? td.comics[m.id] : 0); // quan es va vore per última vegada (0: no se sap)
const tdCineSec = sec => tdCineWith(() => tdCineList(sec)).filter(m => m.seen || tdCineTot);
// totes les peces d'una cartellera, amb el que cal per a filtrar
const tdCinePeces = () => tdCineTab === "comics" ? tdCineSec("comics") : Object.keys(TD_CINE_SEC).flatMap(sec => tdCineSec(sec).map(m => { const id = TD_DEFENDERS[m.id] ? m.id : tdA2Carry(tdA2Room(), m.id), d = TD_DEFENDERS[id]; return { ...m, sec, rar: d?.uniq ? "unica" : d?.rar || "mh", el: d?.el || "", camp: d && !d.uniq ? d.subj : "" }; }));
const tdCineQuan = t => { if (!t) return ""; const d = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5 + 0.5); return d <= 0 ? "Vista hui" : d === 1 ? "Vista ahir" : d < 30 ? `Fa ${d} dies` : `Vista el ${new Date(t).toLocaleDateString("ca", { day: "numeric", month: "short", year: "numeric" })}`; };
// en quin desplegable va un còmic: el del seu personatge, l'Estació o el planeta
const tdCineGrup = m => { const C = TD_COMICS[m.id]; return tdCineTab === "comics" && C?.npc ? `npc:${C.npc}` : tdCineTab === "comics" && (C?.estacio || /^estacio/.test(m.id)) ? "estacio" : m.where || "terra-reis"; };
const tdCineGrupNom = g => g.startsWith("npc:") ? ["💬", TD_NPCS[g.slice(4)]?.nom || g] : g === "estacio" ? ["🛰️", "L'Estació"] : g === "terra-reis" ? ["🎁", "Regals i premis"] : g === "ara" ? ["🕘", "Les últimes que has vist"] : g === "mai" ? ["✨", "Encara no les has tornat a vore"] : g === "tot" ? ["🔤", "Totes, per nom"] : g.startsWith("rar:") ? ["◆", TD_RARITIES[g.slice(4)]?.name || g] : [tdPlanetIcon(g), tdPlanetName(g)];
const TD_CINE_ORDE = ["terra", "abisme", "metropoli", "glacera", "terra-reis", "estacio", "npc:tofol", "npc:ona", "npc:set", "npc:filo", "npc:baga", "rar:mitic", "rar:mh", "rar:unica", "ara", "mai", "tot"];
let tdCineL = []; // el que hi ha pintat, per a saber què s'ha triat
function tdCineOpen(tab = tdCineTab) {
  if (TD_CINE_SEC[tab]) { tdCineF = { ...tdCineF0(), sec: tab }; tab = "criatures"; tdCineOb = null; } // (els cartells de la sala porten cada u a la seua secció)
  if (tab !== tdCineTab) tdCineOb = null;
  tdCineTab = TD_CINE[tab] ? tab : "comics"; const box = $("ship-info"), nou = !box.querySelector(".cine-card") || box.hidden;
  if (nou) box.innerHTML = `<div class="td-card cine-card" role="dialog" aria-label="La cartellera del cine"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button><h3>🎬 La cartellera</h3><div class="td-tabs cine-tabs"></div><div class="cine-fil"></div><div class="cine-cos"></div></div>`;
  box.querySelector(".cine-tabs").innerHTML = Object.entries(TD_CINE).map(([k, [ic, n]]) => `<button class="td-tab${k === tdCineTab ? " on" : ""}" data-cinetab="${k}" aria-pressed="${k === tdCineTab}">${ic} ${n}</button>`).join("");
  tdCineFiltres(); tdCinePinta(); box.hidden = false;
}
function tdCineFiltres() {
  const c = $("ship-info").querySelector(".cine-fil"); if (tdCineTab === "comics") { c.innerHTML = ""; return; }
  const T = tdCinePeces(), hi = (k, noms) => { const V = [...new Set(T.map(m => m[k]))].filter(Boolean); return Object.keys(noms).filter(v => V.includes(v)).map(v => [v, noms[v]]); };
  const sel = (k, nom, L, tots = "Totes") => `<label>${nom}<select data-cinef="${k}">${tots ? `<option value="">${tots}</option>` : ""}${L.map(([v, n]) => `<option value="${v}"${tdCineF[k] === v ? " selected" : ""}>${n}</option>`).join("")}</select></label>`;
  const nom = (O, f = "name") => Object.fromEntries(Object.entries(O).map(([k, v]) => [k, v[f] || v]));
  c.innerHTML = `<label class="cine-q">Buscar<input type="search" data-cinef="q" value="${tdCineF.q.replace(/"/g, "&quot;")}" placeholder="Nom de la criatura"></label>${sel("ord", "Ordenar", [["lloc", "Per planeta"], ["vist", "Última vegada vista"], ["rar", "Per raresa"], ["nom", "Per nom"]], "")}${sel("sec", "Animació", Object.entries(TD_CINE_SEC).map(([k, [i, n]]) => [k, `${i} ${n}`]))}${sel("rar", "Raresa", hi("rar", nom(TD_RARITIES)))}${sel("el", "Tipus", hi("el", nom(TD_ELEMENTS)), "Tots")}${sel("camp", "Camp", hi("camp", nom(TD_SUBJECTS)), "Tots")}${sel("where", "Planeta", hi("where", Object.fromEntries(TD_PLANETS.map(p => [p.id, p.name]))), "Tots").replace('data-cinef="where"', 'data-cinef="pl"').replace(`value="${tdCineF.pl}"`, `value="${tdCineF.pl}"${tdCineF.pl ? " selected" : ""}`)}<button class="secondary small" data-cinef0="1">Llevar filtres</button>`;
}
function tdCinePinta() {
  const F = tdCineF, com = tdCineTab === "comics", net = t => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(), q = net(F.q.trim());
  let L = tdCinePeces(); if (!com) L = L.filter(m => (!F.sec || m.sec === F.sec) && (!F.rar || m.rar === F.rar) && (!F.el || m.el === F.el) && (!F.camp || m.camp === F.camp) && (!F.pl || m.where === F.pl) && (!q || net(m.name).includes(q)));
  L = L.map(m => ({ ...m, vist: tdCineVist(m) })); if (!com && F.ord === "vist") L.sort((a, b) => b.vist - a.vist || a.name.localeCompare(b.name, "ca")); if (!com && F.ord === "nom") L.sort((a, b) => a.name.localeCompare(b.name, "ca"));
  const G = new Map(); for (const m of L) { const g = com || F.ord === "lloc" ? tdCineGrup(m) : F.ord === "vist" ? (m.vist ? "ara" : "mai") : F.ord === "rar" ? `rar:${m.rar}` : "tot"; G.has(g) ? G.get(g).push(m) : G.set(g, [m]); }
  const K = [...G.keys()].sort((a, b) => TD_CINE_ORDE.indexOf(a) - TD_CINE_ORDE.indexOf(b)); tdCineL = K.flatMap(g => G.get(g)); let i = 0;
  const filtrat = !com && (F.sec || F.rar || F.el || F.camp || F.pl || q), ob = g => K.length === 1 || (tdCineOb ? tdCineOb.has(g) : filtrat || g === K[0]);
  $("ship-info").querySelector(".cine-cos").innerHTML = `<p class="muted cine-n">${L.length ? `${L.length === 1 ? "1 animació" : `${L.length} animacions`}. Tria'n una i s'apaguen els llums.` : filtrat ? "Cap animació amb estos filtres." : "Encara no n'has vist cap. Quan en veges una, la podràs repetir ací."}</p>
    ${K.map(g => { const [ic, n] = tdCineGrupNom(g), P = G.get(g); return `<details class="cine-grup" data-cineg="${g}"${ob(g) ? " open" : ""}><summary><span aria-hidden="true">${ic}</span> <b>${n}</b> <small>${P.length}</small></summary><div class="cine-grid">${P.map(m => `<button class="cine-film" data-cine="${i++}"><span class="cine-art">${m.art}</span><b>${m.name}</b><small>${[m.sec ? `${TD_CINE_SEC[m.sec][0]} ${TD_CINE_SEC[m.sec][1]}` : "", tdCineQuan(m.vist)].filter(Boolean).join(" · ") || (com ? "Còmic" : "")}</small></button>`).join("")}</div></details>`; }).join("")}`;
}
function tdCinePlay(i) { const m = tdCineL[i]; if (!m) return; if (!tdViewingOf) { (td.cine ||= {})[tdCineClau(m)] = Date.now(); tdSave(); } m.play(); }
// l'escenari: s'apaguen els llums, s'obrin les cortines i, en acabar, es tanquen
function tdCineStage(run) {
  const old = document.getElementById("td-cine"); if (old && !old.classList.contains("eixida")) return; old?.remove(); // (si encara s'obrien les cortines d'eixida, comença la nova)
  const el = document.createElement("div"), keep = tdRoom, calm = matchMedia("(prefers-reduced-motion: reduce)").matches; el.id = "td-cine"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Sessió de cine");
  el.innerHTML = `<div class="cine-host"></div><div class="cine-cort l"></div><div class="cine-cort r"></div>`; document.body.append(el);
  tdRoom = tdA2Room(); tdMhApply();
  // en acabar: les cortines es tanquen damunt de la pantalla en negre; ja tancades, darrere es posa la cartellera, i es tornen a obrir
  const done = () => { el.classList.remove("obert"); el.classList.add("fi"); setTimeout(() => { el.classList.add("eixida"); tdRoom = keep; tdMhApply(); tdCineOpen(); void el.offsetWidth; setTimeout(() => el.classList.add("obert"), calm ? 0 : 180); setTimeout(() => el.remove(), calm ? 0 : 1000); }, calm ? 0 : 800); };
  setTimeout(() => { el.classList.add("obert"); run(el.querySelector(".cine-host"), done); }, calm ? 0 : 750);
}
document.addEventListener("click", ev => { const t = ev.target.closest?.("#ship-info :is([data-cinetab], [data-cine], [data-cinef0])"); if (!t) return; if (t.dataset.cinetab) tdCineOpen(t.dataset.cinetab); else if (t.dataset.cinef0) { tdCineF = tdCineF0(); tdCineOb = null; tdCineFiltres(); tdCinePinta(); } else tdCinePlay(+t.dataset.cine); });
document.addEventListener("input", ev => { const k = ev.target.dataset?.cinef; if (!k) return; tdCineF[k] = ev.target.value; tdCineOb = null; tdCinePinta(); });
document.addEventListener("toggle", ev => { const g = ev.target.dataset?.cineg; if (!g) return; const T = [...document.querySelectorAll("#ship-info .cine-grup")]; tdCineOb = new Set(T.filter(d => d.open).map(d => d.dataset.cineg)); }, true);
