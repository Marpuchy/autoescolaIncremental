// ===== ESTUDI: COMBAT · els gestos i els tirs de les formes boreals (24/12, Marc: «les animacions d'atac i de repòs són molt pobres») =====
// Com les de neó (15-neo.js): cada atac agafa impuls i solta (tdbNeoDo: .atk i, en l'habilitat, .hab), i el tir ix de la peça que toca. Ací, els
// temps de cada una i el que es veu de cada tir. El mal no canvia. Els moviments, a td/22-boreals.css; les peces, al final de l'art 20.
Object.assign(TD_BOR_ACT, {
  gratacel: { w: 0.24, d: 0.8, hw: 0.45, hd: 1.4, boca: () => ".roda", hboca: ".roda" },
  nauping: { w: 0.2, d: 0.9, hw: 0.4, hd: 1.4, boca: () => ".ping", hboca: ".rotor" },
  mecha: { w: 0.26, d: 0.95, hw: 0.42, hd: 1.3, boca: () => ".fist", hboca: ".tors" },
  ciutatintel: { w: 0.22, d: 0.8, hw: 0.4, hd: 1.5 },
  parallamps: { w: 0.3, d: 0.95, hw: 0.5, hd: 1.6, boca: () => ".punta", hboca: ".punta" },
  gatscarrer: { w: 0.18, d: 0.95, hw: 0.45, hd: 1.2, k: tdbNeoCostat, boca: k => `.gg${k}`, hboca: ".mir" },
  riurenat: { w: 0.1, d: 0.6, hw: 0.4, hd: 1.4 },
  selvaurbana: { w: 0.38, d: 1.1, hw: 0.3, hd: 1.5, boca: () => ".gola", hboca: ".gola" },
});
const tdbPeu = e => tdbS(...tdbPos(e));
// punxes de gel que ixen de terra (n, de colors cols, fins a h d'altes)
function tdbBorPunxes(e, n = 5, h = 46, cols = ["#66bfe0", "#d8f6ff", "#2f86b0"], w = 9) {
  const [x, y] = tdbPeu(e); tdbGz("gb-punxes", x, y + 8, Array.from({ length: n }, (_, i) => { const k = n > 1 ? i / (n - 1) * 2 - 1 : 0, H = h * (1 - Math.abs(k) * 0.45), X = k * n * w * 0.62; return `<g transform="translate(${X.toFixed(0)} ${(-Math.abs(k) * 4).toFixed(0)}) rotate(${(k * 26).toFixed(0)})"><g class="px" style="animation-delay:calc(${(Math.abs(k) * 0.07).toFixed(2)}s / var(--tv, 1))"><path d="M${-w} 0 L${-w * 0.5} ${-H * 0.7} L0 ${-H} L${w * 0.7} ${-H * 0.6} L${w} 0 Z" fill="${cols[0]}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M${-w} 0 L${-w * 0.5} ${-H * 0.7} L0 ${-H} L${-w * 0.1} 0 Z" fill="${cols[1]}"/></g></g>`; }).join(""), 850);
}
const tdbBorAnell = (x, y, c, r = 1) => tdbGz("gb-anell", x, y, `<g transform="scale(${r})"><ellipse class="an" rx="46" ry="20" fill="none" stroke="${c}" stroke-width="6"/><ellipse class="an a2" rx="46" ry="20" fill="none" stroke="#fff" stroke-width="3"/></g>`, 620);
Object.assign(MN_ART, {
  bolaNeu: `<circle r="17" fill="#dff2fc"/><circle r="17" fill="none" stroke="#8fd0ee" stroke-width="2.4"/><path d="M-12 -7 A14 14 0 0 1 3 -14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="6" cy="5" r="2.6" fill="#a8d8ee"/><circle cx="-5" cy="8" r="2" fill="#a8d8ee"/><circle cx="8" cy="-6" r="1.8" fill="#a8d8ee"/>`,
  // un dels gats negres de Freyja, botant (mira a +x)
  gatF: `<g transform="translate(-2 2)"><path d="M-30 -2 C-42 -6 -46 -18 -40 -26" stroke="#5fe8d0" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="M-30 -2 C-42 -6 -46 -18 -40 -26" stroke="#0d171e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M-32 0 C-30 -14 -14 -17 0 -14 C10 -16 16 -20 20 -24 L22 -32 L28 -26 L35 -31 L36 -22 C42 -18 42 -10 36 -7 C30 -4 26 -4 22 -2 C30 2 38 4 46 2 L48 7 C38 12 26 11 14 6 C2 9 -12 8 -20 6 C-26 12 -36 18 -46 18 L-47 12 C-40 10 -34 6 -32 0 Z" fill="#0d171e" stroke="#5fe8d0" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M14 -14 C18 -8 22 -5 27 -4 C22 2 14 2 8 -2 Z" fill="#c8efe8"/><path d="M12 -13 Q18 -5 26 -3" stroke="#ffcf5a" stroke-width="3.4" fill="none"/><path d="M27 -19 Q31 -23 36 -20 Q32 -15 27 -19 Z" fill="#ffe14a"/><path d="M46 2 l5 -1 M47 5 l5 1 M-46 15 l-4 2" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`,
});
const tdbBorTir = (nom, nou) => { const f0 = TDB_MT_SHOT[nom]; TDB_MT_SHOT[nom] = (t, L, D) => tdbBor(t) ? nou(t, L, D, () => f0(t, L, D)) : f0(t, L, D); };
// Palau de glaç: del floc de la torre ix una llança de gel, i davall de la distracció broten agulles
tdbBorTir("fractal", (t, [e], D, vell) => { const a = tdbMtTop(t), b = tdbHead(e), A = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(A), ny = Math.cos(A), q = (p, w) => `${(p[0] + nx * w).toFixed(0)} ${(p[1] + ny * w).toFixed(0)}`, m = [a[0] + (b[0] - a[0]) * 0.18, a[1] + (b[1] - a[1]) * 0.18];
  tdbMtFx(`<path d="M${q(a, 0)} L${q(m, 15)} L${q(b, 0)} L${q(m, -15)} Z" fill="#7a8cff" opacity="0.45"/><path d="M${q(a, 0)} L${q(m, 8)} L${q(b, 0)} L${q(m, -8)} Z" fill="#a8ecff"/><path d="M${q(a, 0)} L${q(m, 3)} L${q(b, 0)} L${q(m, -3)} Z" fill="#fff"/>`, 360, "flash");
  vell(); tdbBorPunxes(e, 5, 58, ["#8fa8ff", "#e8f0ff"]); });
// Trencaglaç: el ping puja i, del cel, cau un bloc de gel damunt de la distracció
tdbBorTir("pingcel", (t, [e], D, vell) => { vell(); const [ax, ay] = tdbTPos(t), [ex, ey] = tdbPos(e), at = 0.22 + Math.hypot(ex - ax, ey - ay) / 3000;
  tdbLater(Math.max(0, at - 0.2), () => { if (!tdbLive() || e.hp <= 0) return; const [x, y] = tdbHead(e); tdbGz("gb-cau", x, y, `<g class="bl"><path d="M-22 -10 L-10 -26 L12 -24 L24 -6 L16 16 L-8 20 L-22 8 Z" fill="#66bfe0" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M-22 -10 L-10 -26 L12 -24 L-2 -4 Z" fill="#d8f6ff"/><path d="M-22 -10 L-2 -4 L-8 20 L-22 8 Z" fill="#a6e4f8"/><path d="M0 -40 V-130 M-14 -36 V-90 M14 -36 V-96" stroke="#dff8ff" stroke-width="4" stroke-linecap="round" opacity="0.7"/></g>`, 330); });
  tdbLater(at, () => { if (!tdbLive()) return; const [x, y] = tdbHead(e), [px, py] = tdbPeu(e); tdbBurst("gelcrac", x, y, 74, "#a8ecff"); tdbBorAnell(px, py, "#5fe8a0"); }); });
// Gòlem de gel: on pega el puny, el terra s'alça en punxes
tdbBorTir("puny", (t, [e], D, vell) => { vell(); tdbLater(0.32, () => { if (!tdbLive()) return; const [px, py] = tdbPeu(e); tdbBorPunxes(e, 7, 50); tdbBorAnell(px, py, "#4ac0ff", 1.3); }); });
// Antena d'aurores: la punta s'encén i, damunt de la distracció, cau una columna d'aurora; salta a una altra
tdbBorTir("llamp", (t, [e], D) => { const cau = (o, k) => { if (o.hp <= 0) return; const [x, y] = tdbHead(o), [px, py] = tdbPeu(o), top = -230;
    tdbGz("gb-columna", x, y, `<g class="cl"><path d="M-30 26 C-18 18 -8 34 4 26 C14 20 22 32 30 24 L22 ${top} C12 ${top - 12} 4 ${top + 8} -8 ${top} C-14 ${top - 6} -20 ${top + 4} -24 ${top} Z" fill="#3dffa8" opacity="0.55"/><path d="M-16 22 L-10 ${top} H12 L18 22 Q0 34 -16 22 Z" fill="#b46aff" opacity="0.5"/><path d="M-5 24 L-3 ${top} H4 L6 24 Z" fill="#f0fff8"/></g>`, 520);
    tdbBorAnell(px, py, "#3dffa8", 1.1); tdbBurst("rafega", x, y, 34, "#8affd4"); tdbDamage(o, t.stats.dmg * k, t); };
  const a = tdbMtTop(t); tdbBolt([a[0], a[1] - 150], a, "#8affd4"); cau(e, 1);
  const o = tdbMtNear(e, D.arc2.jump, new Set([e]))[0]; if (o) { tdbBolt(tdbHead(e), tdbHead(o), "#c58bff"); tdbLater(0.12, () => tdbLive() && cau(o, D.arc2.k)); } });
// Els gats de Freyja: el gat d'eixe costat bota, esgarrapa i torna al carro
tdbBorTir("gat", (t, [e], D) => { const a = tdbMtTop(t), b = tdbHead(e), r = b[0] >= a[0], art = r ? MN_ART.gatF : `<g transform="scale(1 -1)">${MN_ART.gatF}</g>`, art2 = r ? `<g transform="scale(1 -1)">${MN_ART.gatF}</g>` : MN_ART.gatF;
  tdbMtFly(a, b, art, 0.36, () => { if (e.hp > 0) { const [x, y] = tdbHead(e), met = (e.gats ||= new Set()), first = !met.has(t.uid); met.add(t.uid); tdbDamage(e, t.stats.dmg * (first ? D.ambush : 1), t); tdbMnClaw(t, e);
      tdbGz("gb-urpa", x, y, [-17, 0, 17].map((d, i) => `<path class="ur" style="animation-delay:calc(${i * 0.04}s / var(--tv, 1))" pathLength="1" d="M${d + 15} -30 Q${d + 4} 0 ${d - 13} 30" stroke="#5fe8d0" stroke-width="11" fill="none" stroke-linecap="round"/><path class="ur" style="animation-delay:calc(${i * 0.04}s / var(--tv, 1))" pathLength="1" d="M${d + 15} -30 Q${d + 4} 0 ${d - 13} 30" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`).join(""), 480); if (first) tdbNumber(x, y - 34, "😼 emboscada ×2", TD_GLOW.fau); }
    tdbMtFly(b, a, art2, 0.34, null, 0.35); }, 0.45); });
// Ciutat en una bola de neu: una bola de neu com un cap, que creix pel camí i esclata
TDB_MT_SHOT.globus = (t, [e]) => { const a = tdbMtTop(t); tdbMtFly([a[0], a[1] - 6], tdbHead(e), `<g class="gb-creix">${MN_ART.bolaNeu}</g>`, 0.46, () => { const [x, y] = tdbHead(e), [px, py] = tdbPeu(e); if (e.hp > 0) tdbDamage(e, t.stats.dmg, t);
    tdbGz("gb-esclat", x, y, Array.from({ length: 11 }, (_, i) => { const A = i / 11 * 6.28; return `<g class="es" style="--dx:${(Math.cos(A) * (40 + i % 3 * 14)).toFixed(0)}px;--dy:${(Math.sin(A) * (30 + i % 3 * 10) - 12).toFixed(0)}px"><circle r="${5 + i % 3 * 2.4}" fill="${i % 3 ? "#fff" : "#cfeaf8"}"/></g>`; }).join(""), 620); tdbBorAnell(px, py, "#ffe14a", 0.9); }, 0.45, true); };
// Nidhogg: allarga el coll i tira un doll d'alé negre i blau que travessa tot el que hi ha fins a la distracció (ale.w: mig ample · ale.k: el mal a les altres)
const tdbNidDoll = (L, w, ph) => { const n = 9, m = s => Array.from({ length: n + 1 }, (_, i) => { const k = i / n; return [L * k, s * (w * (0.14 + 0.86 * Math.pow(k, 0.75)) + Math.sin(i * 2.3 + ph + (s > 0 ? 1.4 : 0)) * w * 0.2 * k)]; }), corba = p => p.slice(1, -1).map((q, i) => `Q${q.map(v => v.toFixed(0)).join(" ")} ${((q[0] + p[i + 2][0]) / 2).toFixed(0)} ${((q[1] + p[i + 2][1]) / 2).toFixed(0)}`).join(""), a = m(-1), b = m(1).reverse(), e = b[0];
  return `M0 ${a[0][1].toFixed(0)}${corba(a)}Q${(L + w * 0.9).toFixed(0)} ${(-w * 0.5).toFixed(0)} ${(L + w * 0.5).toFixed(0)} ${(Math.sin(ph) * w * 0.2).toFixed(0)}Q${(L + w * 1.1).toFixed(0)} ${(w * 0.5).toFixed(0)} ${e[0].toFixed(0)} ${e[1].toFixed(0)}${corba(b)}L0 ${b[n][1].toFixed(0)}Z`; };
TDB_MT_SHOT.alenegre = (t, [e], D) => { const a = tdbMtTop(t), b = tdbHead(e), A = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.max(60, Math.hypot(b[0] - a[0], b[1] - a[1])), W = D.ale, c = Math.cos(A), s = Math.sin(A);
  const capa = (w, col, at = "") => [0, 2.2].map(ph => `<path class="on" d="${tdbNidDoll(L, w, ph)}" fill="${col}" ${at}/>`).join("");
  tdbGz("gb-doll", ...a, `<g transform="rotate(${(A * 180 / Math.PI).toFixed(1)})"><g class="dl"><g>${capa(37, "#0a1024", 'stroke="#4a9cff" stroke-width="4" stroke-linejoin="round"')}</g><g>${capa(25, "#1b48b0")}</g><g>${capa(14, "#58b4ff")}</g><g>${capa(6, "#eafaff")}</g></g>
    ${Array.from({ length: 9 }, (_, i) => `<g class="gl" style="--dx:${(L * (0.75 + i % 4 * 0.12)).toFixed(0)}px;--dy:${((i % 3 - 1) * 30).toFixed(0)}px;animation-delay:calc(${(i * 0.035).toFixed(3)}s / var(--tv, 1))"><circle r="${7 + i % 3 * 3}" fill="${["#0a1024", "#1f55c8", "#bfeaff"][i % 3]}" stroke="#8fd8ff" stroke-width="2"/></g>`).join("")}</g>`, 720);
  tdbLater(0.13, () => { if (!tdbLive()) return; const [hx, hy] = tdbHead(e); tdbBurst("gelcrac", hx, hy, 58, "#8fd0ff"); if (e.hp > 0) tdbDamage(e, t.stats.dmg, t);
    for (const o of [...tdb.enemies]) { if (o === e || o.hp <= 0 || o.def.pile || !tdbVisible(o)) continue; const [x, y] = tdbHead(o), u = (x - a[0]) * c + (y - a[1]) * s, v = Math.abs((y - a[1]) * c - (x - a[0]) * s); if (u > 0 && u < L + 50 && v <= W.w * (0.35 + 0.65 * u / L)) tdbDamage(o, t.stats.dmg * W.k, t); } }); };
// abans d'agafar impuls, Nidhogg es gira cap a la distracció (.dir, com les natives)
const tdbNeoDo0 = tdbNeoDo;
tdbNeoDo = (t, cls, e, fes) => { if (e && t.id === "selvaurbana" && tdbBor(t)) { tdbGmMira(t, e); const [x0, y0] = tdbGmPt(t, 45, 45), [x1, y1] = tdbHead(e); t.svg.style.setProperty("--mira", cls === "hab" ? "0deg" : `${Math.max(-34, Math.min(58, Math.atan2(y0 - y1, Math.abs(x1 - x0)) * 180 / Math.PI + 8)).toFixed(0)}deg`); } tdbNeoDo0(t, cls, e, fes); };
// les habilitats: primer el gest
for (const type of ["palauglac", "trencaglac", "potadagel", "bolaneu", "tempestasolar2", "carrofreyja", "engolix"]) { const fx = TD_SPECIAL_FX[type]; TD_SPECIAL_FX[type] = (t, s, target, ab, tx, ty) => { tdbNeoDo(t, "hab", target, e => { if (!e) return; fx(t, s, e, ab, tx, ty); t.skip = false; }); t.skip = true; }; }
