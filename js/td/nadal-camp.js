// ===== SALA DE NADAL · el camp de proves (tdnadal.html, dins d'un iframe de la sala de Nadal: js/td/nadal.js) =====
// El combat de veritat, en un món que ja has passat, amb les Matrícules d'Honor que has triat: Nv. 25, ★5, en la forma més
// forta (?m=id:fase,…) i ◆◆◆◆◆. Maná infinit, el cristall no es trenca i les onades no s'acaben mai. No guarda res: la
// partida és nova i en memòria (tdSave no fa res) i la pàgina no toca el núvol.

let tdRoom = "informatic";
let tdDevSpeed = 1;                       // (de la consola dev, que ací no es carrega)
tdSave = () => {};                        // no es guarda res
let tdSbToastT = 0;
function toast(msg) {                     // els avisos, en una etiqueta xicoteta a dalt
  let b = document.querySelector(".sb-toast");
  if (!b) { b = document.createElement("div"); b.className = "sb-toast"; document.body.appendChild(b); }
  b.textContent = String(msg); b.style.opacity = "1";
  clearTimeout(tdSbToastT); tdSbToastT = setTimeout(() => { b.style.opacity = "0"; }, 2200);
}
const TD_SB_Q = new URLSearchParams(location.search);
// les Matrícules (id o id:fase) i el món (el seu mapa i les seues distraccions)
const TD_SB_PICK = (TD_SB_Q.get("m") || "").split(",").map(s => s.split(":")).filter(([id]) => TD_DEFENDERS[id]?.rar === "mh").slice(0, TD_SB_Q.get("ev") ? 60 : 8);
const TD_SB_PHASE = Object.fromEntries(TD_SB_PICK.filter(([, p]) => p != null && p !== "").map(([id, p]) => [id, Math.max(0, Math.min(4, Number(p) | 0))]));
const TD_SB_DECK = TD_SB_PICK.map(([id]) => id);
// ?ev=id: l'esdeveniment de Nadal (js/td/nadal-mon.js): mateix lloc, però amb maná que compta, 24 onades i progrés de veritat
const TD_SB_EVENT = TD_WORLDS.find(w => w.event && w.id === Number(TD_SB_Q.get("ev"))) || null;
const tdXmasOn = () => true; // (la pàgina de fora ja ha mirat les dates)
const TD_SB_WORLD = TD_SB_EVENT || TD_WORLDS.find(w => w.id === Number(TD_SB_Q.get("w")) && !w.soon) || TD_WORLDS[0];

function tdSbBoot() {
  if (!TD_SB_DECK.length) return;
  tdRoom = TD_SB_WORLD.mode;
  td = tdNewState();
  td.owned = Object.fromEntries(TD_SB_DECK.map(id => [id, { copies: 99, level: TD_LEVEL_MAX, stars: 5 }]));
  td.team = TD_SB_DECK.slice();
  if (TD_SB_EVENT) { tdSbEvent(); return; }
  // el món: una còpia del de veritat (sense «necessita»), amb un id propi perquè no es barregen les dades
  const world = { ...TD_SB_WORLD, id: 998, needs: undefined, sandbox: true, name: `🎄 ${TD_SB_WORLD.name}` };
  TD_WORLDS.push(world);
  tdOpenBattle(998);
  if (!tdb) return;
  Object.assign(tdb, { god: true, mana: 1e9, up5: true, dbl: true, nolim: false });
  const keep = () => { if (!tdb) return; tdb.mana = 1e9; requestAnimationFrame(keep); };
  requestAnimationFrame(keep);
  tdbHud(); tdbRenderDeck();
  try { parent !== window && parent.postMessage({ tdSandbox: "ready" }, "*"); } catch (e) { /* (sense pare) */ }
}
// cada criatura que poses, ja potenciada del tot (◆◆◆◆◆)
const tdSbPlace0 = tdbPlace;
tdbPlace = (slot, id) => { const r = tdSbPlace0(slot, id); const t = tdb?.towers[slot];
  if (r !== false && t && !TD_SB_EVENT) for (let i = 0; i < 6 && tdbUpCost(t) != null; i++) tdbUpgrade(t);
  return r; };
// les onades no s'acaben: en lloc de la celebració de l'onada 100, la següent
if (!TD_SB_EVENT) tdbLevelCelebrate = () => { if (tdb) tdb.pause = 3; };
// el maná és infinit: es mostra ∞
const tdSbHud0 = tdbHud;
if (!TD_SB_EVENT) tdbHud = () => { tdSbHud0(); const m = $("tdb-mana"); if (m) m.textContent = "∞"; };
// la porta: torna a la sala de Nadal (la pàgina de fora tanca l'iframe)
tdCloseBattle = () => { try { parent.postMessage({ tdSandbox: "close" }, "*"); } catch (e) { /* (sense pare) */ } };
// ---- l'esdeveniment: el que s'ha de guardar ho diu a la pàgina de fora (tdXmasMonSave)
let tdSbWins = 0, tdSbLook = false; // (tdSbLook: porta l'aparença triada a l'armari, que tapa el vestit posat)
function tdSbEvent() {
  const id = TD_SB_EVENT.id, s = TD_SB_Q.get("s");
  if (TD_SUITS[s]) td.suits = { got: [s], on: { [TD_SUITS[s].base]: s } }; // (el vestit posat, amb la seua bonificació)
  try { const l = JSON.parse(TD_SB_Q.get("l") || "null"); if (l) { td.look = tdCleanLook({ informatic: l, forestal: l }); tdSbLook = true;
    for (const v of Object.values(l)) if (TD_ARTIFACTS[v]) td.artifacts[v] ||= 1; else if (TD_SUITS[String(v).slice(2)]) td.suits.got.push(v.slice(2)); } } catch { /* (com l'equip) */ }
  let snap = null; try { snap = JSON.parse(TD_SB_Q.get("r") || "null"); } catch { /* (des de zero) */ }
  if (snap && Number.isInteger(snap.wave) && snap.wave >= 1 && snap.wave <= TD_SB_EVENT.waves.length && Array.isArray(snap.towers))
    td.worlds[id] = { best: snap.wave - 1, clears: 0, run: { snap: { ...snap, mana: Math.max(0, +snap.mana || 0), towers: snap.towers.filter(t => Array.isArray(t) && TD_SB_DECK.includes(t[1])) }, speed: 1 } };
  tdSave = () => { const w = td.worlds[id]; if (!w || parent === window) return; const won = (w.clears || 0) > tdSbWins; tdSbWins = w.clears || 0;
    parent.postMessage({ tdSandbox: "mon", best: w.best, won, snap: w.run?.snap || null, saber: td.saber, seen: td.seen }, "*"); td.saber = 0; };
  tdOpenBattle(id);
  $("tdb-end-lobby").textContent = tdbEndBack = "🎄 Tornar a la sala de Nadal";
}
// la consola dev de la pàgina de fora (només en proves): guanyar l'onada
addEventListener("message", ev => { if (ev.source !== parent || ev.data?.tdSbDev !== "win" || !tdb) return;
  tdb.spawnQueue = []; for (const e of [...tdb.enemies]) if (e.hp > 0) tdbKill(e); });
initTdBattle();
tdSbBoot();
