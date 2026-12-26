// ===== ESTUDI: COMBAT · el silenci (nivell 1 de l'Estació, 26/12) =====
// Cada tir fa soroll i ompli una barra, que baixa sola a poc a poc. Quan està plena, les tres criatures que més n'han fet callen uns segons
// i es torna a començar: mentre callen, la barra no puja (mai en callen més de tres alhora) (Marc, 26/12: només tres, no totes). Les lentes i fortes en fan menys: un tir és un tir, pegue el que pegue.
// Les que no disparen (es carreguen, canten, són al camí…) no en fan. No cal tocar res durant l'onada.
const TD_SOROLL = { max: 45, baixa: 3, tir: 1, calla: 7, quantes: 3 };
const tdbSoroll = () => tdb.soroll ||= { v: 0 };
function tdbSorollMes(v) { if ((tdb.world.base || tdb.world).silenci && tdb.waveRunning && !(tdbSoroll().pausa > 0)) tdbSoroll().v += v; }
function tdbCallen() { // la barra és plena: a callar
  const S = tdbSoroll(); S.v = 0; S.pausa = TD_SOROLL.calla; S.vegades = (S.vegades || 0) + 1;
  const T = Object.values(tdb.towers), qui = T.filter(t => t.sorollN > 0 && tdbFree(t)).sort((a, b) => b.sorollN - a.sorollN).slice(0, TD_SOROLL.quantes);
  for (const t of T) t.sorollN = 0;
  for (const t of qui) { t.callT = TD_SOROLL.calla; const [x, y] = tdbS(...tdbTPos(t)); tdbNumber(x, y - 70, "Xsst!", "#e6d8ff", true); }
  const b = $("tdb-soroll"); if (b) tdbRestart(b, "ple");
}
function tdbSorollDraw() {
  if (!tdbSeen()) return;
  let b = $("tdb-soroll"); const v = Math.min(1, tdbSoroll().v / TD_SOROLL.max);
  if (!b) { b = document.createElement("div"); b.id = "tdb-soroll"; b.title = "El soroll: quan s'ompli, les tres criatures que més n'han fet callen uns segons"; b.innerHTML = '<span aria-hidden="true">🤫</span><i><b></b></i>'; $("tdb-map").append(b); }
  if (Math.abs(v - (b._v ?? -1)) < 0.004) return;
  b._v = v; b.querySelector("b").style.transform = `scaleX(${v.toFixed(3)})`; b.classList.toggle("alt", v > 0.75);
}
tdbSistema({
  nom: "silenci", quan: W => W.silenci,
  tir: t => { t.sorollN = (t.sorollN || 0) + TD_SOROLL.tir; tdbSorollMes(TD_SOROLL.tir); },
  tick(dt) {
    const S = tdbSoroll(); S.pausa = Math.max(0, (S.pausa || 0) - dt); S.v = Math.max(0, S.v - TD_SOROLL.baixa * dt);
    if (S.v >= TD_SOROLL.max) tdbCallen();
    for (const t of Object.values(tdb.towers)) if (t.el) tdbFlag(t, t.el, "calla", t.callT > 0);
    tdbSorollDraw();
  },
  onada() { if (tdb.soroll) tdb.soroll.v = 0; for (const t of Object.values(tdb.towers)) t.sorollN = 0; },
  enemic(e, d, dt) {
    if (d.soroll) tdbSorollMes(d.soroll * dt);
    if (d.crit && (e.critT = (e.critT ?? d.crit.every * (0.4 + (e.uid % 7) / 10)) - dt) <= 0) { e.critT = d.crit.every; tdbSorollMes(d.crit.soroll); const [x, y] = tdbS(...tdbPos(e)); tdbNumber(x, y - e.size - 6, "Cra!", "#d8ffc0"); }
    if (d.vibra && (e.vibT = (e.vibT ?? 3) - dt) <= 0) {
      e.vibT = e.hp < e.maxHp / 2 ? d.vibra.enfadat : d.vibra.every; tdbSorollMes(d.vibra.soroll);
      const [x, y] = tdbS(...tdbPos(e)); tdbFx("blast", x, y - e.size * 0.45, "#ff7ad0", d.vibra.radius); tdbNumber(x, y - e.size - 14, "BRRR", "#ffc0ea", true); tdbRestart(e.el, "vibrant");
    }
  },
});
