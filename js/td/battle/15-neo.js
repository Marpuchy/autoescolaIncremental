// ===== ESTUDI: COMBAT · els gestos de les formes de neó (la 5a forma de les Matrícules a la Metròpoli) =====
// (un tros de js/td/battle/: l'ordre dels <script> importa; va després de 14-uniques.js). El dibuix articulat, a
// js/td/art/15-neo-precisa.js (forma 4); els moviments, a td/15-neo.css; els tirs i els especials, a 12-mh-metro.js.
// (22/12) Cada atac té dos temps: agafar impuls i soltar. tdbNeoDo posa el gest i, al cap de w segons de combat, fa el tir, que ix
// de la peça que toca (boca). Les formes 0-3 no en tenen: el tir ix com sempre, de seguida.

const tdbNeoCostat = (t, e) => e && tdbS(...tdbPos(e))[0] >= tdbS(...tdbTPos(t))[0] ? 1 : 0;
// w: quan ix el tir; d: quant dura el gest (hw i hd, els de l'habilitat); k: quina peça ataca (data-k); boca: d'on ix
const TD_NEO_ACT = {
  espiral: { w: 0.24, d: 0.9, hw: 0.45, hd: 1.3, k: tdbNeoCostat, boca: k => k ? ".ar" : ".al", hboca: ".head" },
  crancreial: { w: 0.22, d: 0.95, hw: 0.46, hd: 1.4, k: tdbNeoCostat, boca: k => `.g${k} .cubo`, hboca: ".fem" },
  dijkstra: { w: 0.18, d: 0.7, hw: 0.48, hd: 1.4, k: t => t.neoN = ((t.neoN ?? -1) + 1) % 5, boca: k => `.fi${k}`, hboca: ".tren" },
  anell: { w: 0.13, d: 0.6, hw: 0.52, hd: 1.2, boca: () => ".ai1", hboca: ".balisa" },
  geotermica: { w: 0.17, d: 0.6, hw: 0.5, hd: 1.5, boca: () => ".nuc", hboca: ".nuc" },
  balenaremoli: { w: 0.3, d: 0.85, hw: 0.5, hd: 1.7, hboca: ".tusk" },
  observatori: { w: 0.19, d: 0.75, hw: 0.5, hd: 1.7, boca: () => ".lens", hboca: ".lens" },
  tonyines: { w: 0.24, d: 0.7, hw: 0.5, hd: 1.9, boca: () => ".ull4", hboca: ".banc4" },
  clinica: { w: 0.21, d: 0.85, hw: 0.25, hd: 1.5, k: tdbNeoCostat, boca: k => `.pin${k}`, hboca: ".led4" },
  hidra: { w: 0.17, d: 0.6, hw: 0.52, hd: 1.5, hboca: ".lure1" },
  reservafosa: { w: 0.23, d: 0.95, hw: 0.5, hd: 1.7, k: (t, e) => { t.neoN = !t.neoN; return tdbNeoCostat(t, e) ? (t.neoN ? 4 : 2) : (t.neoN ? 3 : 1); }, boca: k => `.cs${k}`, hboca: ".aigua" },
  boscsubmari: { w: 0.24, d: 0.95, hw: 0.5, hd: 1.6, k: tdbNeoCostat, boca: k => `.tr${k}`, hboca: ".copes" },
};
const TD_BOR_ACT = {}; // (les formes boreals: 21-boreals-gestos.js)
const TD_NAT_ACT = {}; // (les natives de la Glacera: 23-natives-gestos.js)
const tdbBor = t => !!t.svg?.classList.contains("bor4");
const tdbNeo = t => t.svg?.classList.contains("neo4") ? TD_NEO_ACT[t.id] : tdbBor(t) ? TD_BOR_ACT[t.id] : TD_NAT_ACT[t.id] || null;
// posa el gest (es lleva sol en acabar; el de l'habilitat no el tapa un atac)
function tdbNeoGest(t, cls, dur, k) {
  const svg = t.svg; svg.style.setProperty("--ns", (1 / Math.max(1, tdb.speed || 1)).toFixed(2));
  if (k != null) svg.dataset.k = k;
  if (cls === "hab") svg.classList.remove("atk");
  tdbRestart(svg, cls);
  const G = t.neoG ||= {}, n = G[cls] = (G[cls] || 0) + 1;
  tdbLater(dur, () => { if (G[cls] === n) svg.classList.remove(cls); });
}
// fes: el tir o l'especial de veritat, amb la distracció (si la triada ha caigut mentre agafava impuls, la següent)
function tdbNeoDo(t, cls, e, fes) {
  const A = tdbNeo(t); if (!A) { fes(e); return; }
  const hab = cls === "hab", k = !hab && A.k ? A.k(t, e) : null, boca = hab ? A.hboca : A.boca?.(k);
  if (t.id === "observatori" && e) { // el reflector es tomba cap a la distracció
    const [x0, y0] = tdbS(...tdbTPos(t)), [x1, y1] = tdbHead(e), a = Math.atan2(x1 - x0, y0 - 20 - y1) * 180 / Math.PI;
    t.svg.style.setProperty("--aim", `${Math.max(-66, Math.min(66, a)).toFixed(0)}deg`);
  }
  if (hab) t.neoHab = tdb.time + A.hd;
  if (hab || !(t.neoHab > tdb.time)) tdbNeoGest(t, cls, hab ? A.hd : A.d, k);
  tdbLater(hab ? A.hw : A.w, () => {
    if (!tdb || tdb.over || tdb.towers[t.slot] !== t) return;
    if (e && e.hp <= 0) e = tdbTargets(t, 1)[0] || (hab ? null : e);
    t.boca = boca; t.bocaK = k; t.neoK = cls; // (la peça s'ha mogut: es recorda a part, mesurada en l'instant del colp)
    try { fes(e); } finally { t.boca = t.neoK = null; }
  });
}
// un punt del dibuix, al mapa
const tdbNeoPt = (t, sel) => tdbS(...tdbThrowFrom(t, "c", sel));

// les habilitats: primer el gest i, quan el cos arriba al punt, l'efecte de sempre
for (const type of ["rotonda", "cubgegant", "horapunta", "curtcircuit", "reaccio", "pluja", "senyal", "murmuri", "guardia", "raigcombinat", "jardineres", "selva"]) {
  const fx = TD_SPECIAL_FX[type];
  TD_SPECIAL_FX[type] = (t, s, target, ab, tx, ty) => tdbNeoDo(t, "hab", target, e => fx(t, s, e, ab, tx, ty));
}
