// ===== ESTUDI: COMBAT · la qualitat automàtica =====
// (un tros de js/td/battle/). (22/12) Si el dispositiu no arriba a pintar el combat a uns 45 fotogrames per segon, es para el que només
// és adorn; si torna a anar sobrat, torna. Mai canvia res del joc: ni el mal, ni els tirs, ni els gestos d'atac.
//   0: tot · 1: sense els adorns (espurnes, neu, llumetes, finestres) · 2: a més, les criatures quietes fins que ataquen i menys números
//   3 (23/12): a més, les distraccions avancen sense balancejar-se i cap resplendor (en un mòbil lent, amb 55 distraccions: de 28 a 57 per segon)
// El nivell es recorda en este dispositiu (TDB_Q_KEY; no és a la partida).
const TDB_Q_KEY = "estudi-qualitat";
const TDB_Q_DEMO = /tddemo\.html/.test(location.pathname); // (la demostració del grimori sempre es veu sencera: són quatre distraccions, i ni hereta el nivell del combat ni el canvia)
let tdbQ = TDB_Q_DEMO ? 0 : (() => { try { return Math.max(0, Math.min(3, Number(localStorage.getItem(TDB_Q_KEY)) | 0)); } catch { return 0; } })();
const tdbFxMax = () => [60, 40, 24, 16][tdbQ];
const TDB_Q = { ms: 16, bad: 0, good: 0, wait: 12, next: 0, lock: false };
// adorns: animacions que no diuen res del combat
const TDB_ADORN = new Set(["td-spark", "td-twinkle", "tdb-snow", "plk", "tdb-bubble", "tdb-led", "tdb-neon", "tdb-pulse", "tdb-sonar", "mn-blink", "ci-win", "ci-light", "td-rune", "td-nrn", "heat-px", "acc-mag", "an-flick", "bw-neg", "vt-smoke", "mm2-blink", "gz-px", "gz-flama", "gz-vent", "gz-cool"]);
const TDB_CAMINA = new Set(["td-walk", "td-fly", "td-slug"]); // (les distraccions, que continuen caminant)
function tdbQSet(q) {
  if (q === tdbQ) return; tdbQ = q; try { localStorage.setItem(TDB_Q_KEY, String(q)); } catch { /* (sense memòria: comença de nou) */ }
  $("tdb-svg")?.classList.toggle("lleu", q > 0); $("td-battle")?.classList.toggle("lleu3", q > 2); if (!q) tdbQSweep(true);
}
// para (o torna a engegar) les animacions que toquen. Una animació parada no costa res; les d'un sol colp (tirs, gestos) no es toquen mai
function tdbQSweep(all = false) {
  const D = $("tdb-svg")?.ownerDocument; if (!D?.getAnimations) return;
  for (const a of D.getAnimations()) {
    const n = a.effect?.target; if (!a.animationName || !n?.closest || a.effect.getTiming().iterations !== Infinity) continue;
    const inn = n.closest("#tdb-svg, #tdb-bgsvg"); if (!inn) continue;
    const off = !all && (TDB_ADORN.has(a.animationName) || (tdbQ > 1 && (inn.id === "tdb-bgsvg" || !!n.closest(".tdb-tower, #tdb-snow, #tdb-dark, #tdb-student") || (!!n.closest(".tdb-enemy") && (tdbQ > 2 || !TDB_CAMINA.has(a.animationName))))));
    if (off) { if (a.playState === "running") { a.pause(); a.currentTime = 0; a.tdbQ = true; } }
    else if (a.tdbQ) { a.tdbQ = false; a.play(); }
  }
}
function tdbQTick(now, ms) { // (cada fotograma: la mitjana del que tarda, i una decisió per segon)
  if (TDB_Q_DEMO || !tdbSeen() || document.hidden || ms > 400 || ms <= 0) return;
  TDB_Q.ms += (ms - TDB_Q.ms) * 0.05;
  if (now < TDB_Q.next) return; TDB_Q.next = now + 1000;
  if (!TDB_Q.lock) {
    if (TDB_Q.ms > 22) { TDB_Q.good = 0; if (++TDB_Q.bad >= 2 && tdbQ < 3) { TDB_Q.bad = 0; if (TDB_Q.up) { TDB_Q.wait = Math.min(300, TDB_Q.wait * 3); TDB_Q.up = false; } tdbQSet(tdbQ + 1); } }
    else { TDB_Q.bad = 0; if (TDB_Q.ms < 17.6 && tdbQ && ++TDB_Q.good >= TDB_Q.wait) { TDB_Q.good = 0; TDB_Q.up = true; tdbQSet(tdbQ - 1); tdbQSweep(); } } // (si en tornar a pujar no aguanta, tarda més a tornar-ho a provar)
  }
  if (tdbQ) { $("tdb-svg").classList.add("lleu"); $("td-battle").classList.toggle("lleu3", tdbQ > 2); tdbQSweep(); }
}
