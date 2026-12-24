// ===== ESTUDI: COMBAT · els gestos de les Matrícules natives de la Glacera (24/12, Marc: «també les de les matrícules») =====
// Com els de les boreals (21-boreals-gestos.js): cada atac agafa impuls i solta, i les habilitats tenen el seu gest, més gran. El mal i el ritme no
// canvien. w: quan solta el tir · d: quant dura el gest · hw i hd: el mateix, en l'habilitat. Els moviments, a td/23-natives.css
Object.assign(TD_NAT_ACT, {
  guineuaurora: { w: 0.26, d: 0.95, hw: 0.4, hd: 1.5 },
  llopgel: { w: 0.28, d: 0.9, hw: 0.45, hd: 1.4 },
  canorails: { w: 0.35, d: 1.2, hw: 0.5, hd: 1.6 },
  granarxivera: { w: 0.22, d: 0.8, hw: 0.4, hd: 1.5 },
  drachivern: { w: 0.28, d: 0.95, hw: 0.45, hd: 1.5 },
  erugaexp: { w: 0.22, d: 0.8, hw: 0.2, hd: 1.2 },
  fenrir: { w: 0.16, d: 0.85, hw: 0.6, hd: 1 },
  parcgel: { w: 0.3, d: 0.9, hw: 0.45, hd: 1.3, k: t => t.shots % 2 },
});
const tdbNatAhi = t => tdbLive() && tdb.towers[t.slot] === t;
// un estel de quatre puntes, i les espurnes que ixen d'un colp
const gnEstel = (r, c = "#fff") => `<path d="M0 ${-r} L${r * 0.26} ${-r * 0.26} L${r} 0 L${r * 0.26} ${r * 0.26} L0 ${r} L${-r * 0.26} ${r * 0.26} L${-r} 0 L${-r * 0.26} ${-r * 0.26} Z" fill="${c}"/>`;
const tdbNatEspurnes = (e, cols, n = 7) => { if (!tdbFxOn()) return; const [x, y] = tdbHead(e); tdbGz("gb-esclat", x, y, Array.from({ length: n }, (_, i) => { const A = i / n * 6.28 + 0.4; return `<g class="es" style="--dx:${(Math.cos(A) * (44 + i % 3 * 12)).toFixed(0)}px;--dy:${(Math.sin(A) * (34 + i % 3 * 10)).toFixed(0)}px">${gnEstel(9 + i % 3 * 3, cols[i % cols.length])}</g>`; }).join(""), 620); };
{ const nat = (rol, abans, despres) => { const f0 = TDB_PARC[rol]; TDB_PARC[rol] = (t, e) => { if (t.skip) { t.skip = false; return; } if (e) tdbGmMira(t, e); abans?.(t, e); tdbNeoDo(t, "atk", e, o => { if (!o) return; f0(t, o); despres?.(t, o); }); }; };
  nat("rosa", null, (t, e) => { const [x, y] = tdbS(...tdbTPos(t)); tdbMtFly([x, y - 20], tdbHead(e), `<g class="gn-gira">${gnEstel(20)}${gnEstel(11, "#b46aff")}</g>`, 0.2, () => tdbNatEspurnes(e, ["#3dffa8", "#4ab4ff", "#ff9ae8"]), 0.05); });
  nat("branques", null, t => tdbGz("gn-udol", ...tdbGmPt(t, 14, 40), ["#3fdc8a", "#d8f6ff", "#ff8a6a"].map((c, i) => `<circle class="ud" style="animation-delay:calc(${i * 0.09}s / var(--tv, 1))" r="40" fill="none" stroke="${c}" stroke-width="${7 - i}"/>`).join(""), 760));
  nat("arxiu", null, (t, e) => tdbLater(0.3, () => tdbLive() && tdbNatEspurnes(e, ["#ffe27a", "#f4f0e2"], 5)));
  nat("ale", null, (t, e) => tdbLater(0.12, () => tdbLive() && tdbBorPunxes(e, 5, 48, ["#7cc8e6", "#eafaff"])));
  nat("eruga", t => t.er?.g && tdbNatEruga(t, "atk", 0.8), (t, e) => tdbLater(0.35, () => { if (tdbLive()) { const [x, y] = tdbPeu(e); tdbBorAnell(x, y, "#ff9a5a"); } }));
  nat("fenrir", null, (t, e) => tdbLater(0.2, () => { if (!tdbLive()) return; const [x, y] = tdbHead(e); tdbGz("gb-urpa", x, y, [-16, 0, 16].map((d, i) => `<path class="ur" style="animation-delay:calc(${i * 0.04}s / var(--tv, 1))" pathLength="1" d="M${d + 14} -30 Q${d + 4} 0 ${d - 12} 30" stroke="#5fe8d0" stroke-width="10" fill="none" stroke-linecap="round"/><path class="ur" style="animation-delay:calc(${i * 0.04}s / var(--tv, 1))" pathLength="1" d="M${d + 14} -30 Q${d + 4} 0 ${d - 12} 30" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`).join(""), 480); }));
  nat("parc", null, t => { const [x, y] = tdbS(...tdbTPos(t)); tdbBorAnell(x, y + 34, "#c98aff", 1.6); tdbShakeMap?.(1.5, 90); });
}
// el Canó: el gest ja du la càrrega (0,35 s) i, en soltar, l'anell de la boca
TDB_PARC.rail = (t, e) => { tdbGmMira(t, e); if (t.skip) { t.skip = false; return; } tdbNeoDo(t, "atk", e, o => { if (!o) return; tdbGmRaig(t, o, 1); tdbNatBoca(t, 1); tdbNatEspurnes(o, ["#fff", "#4ad8ff"], 6); }); };
function tdbNatBoca(t, s) { const [x, y] = tdbGmPt(t, 6, 40); tdbGz("gn-boca", x, y, `<g transform="scale(${t.mira ? -s : s} ${s}) rotate(13)"><ellipse class="bk" rx="14" ry="34" fill="none" stroke="#4ad8ff" stroke-width="6"/><ellipse class="bk b2" rx="10" ry="26" fill="none" stroke="#fff" stroke-width="4"/></g>`, 520); }
function tdbNatEruga(t, cls, dur) { const g = t.er.g; g.style.setProperty("--ns", (1 / Math.max(1, tdb.speed || 1)).toFixed(2)); tdbRestart(g, cls); const n = t.erN = (t.erN || 0) + 1; tdbLater(dur, () => { if (t.erN === n) g.classList.remove("atk", "hab"); }); }
// les habilitats: primer el gest (la del Canó i la de l'Eruga ja fan la seua espera)
for (const type of ["rosasencera", "rebase", "expedient", "nevada", "cacera", "permagel"]) { const fx = TD_SPECIAL_FX[type]; TD_SPECIAL_FX[type] = (t, s, target, ab, tx, ty) => { if (target) tdbGmMiraNat(t, target); tdbNeoDo(t, "hab", target, e => { if (!e) return; fx(t, s, e, ab, tx, ty); t.skip = false; }); t.skip = true; }; }
function tdbGmMiraNat(t, e) { if (t.svg?.querySelector(".dir")) tdbGmMira(t, e); }
{ const fx = TD_SPECIAL_FX.sobrecarrega; TD_SPECIAL_FX.sobrecarrega = (t, s, target, ab, tx, ty) => { tdbGmMira(t, target); fx(t, s, target, ab, tx, ty); t.svg?.classList.remove("carrega"); t.neoHab = tdb.time + 1.6; tdbNeoGest(t, "hab", 1.6); tdbLater(0.5, () => tdbNatAhi(t) && tdbNatBoca(t, 1.6)); };
  const fe = TD_SPECIAL_FX.llevaneus; TD_SPECIAL_FX.llevaneus = (t, ...a) => { fe(t, ...a); if (t.er?.g) tdbNatEruga(t, "hab", 1.2); }; }
