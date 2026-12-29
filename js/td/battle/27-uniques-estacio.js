// ===== ESTUDI: COMBAT · les Úniques de l'Estació: el Falcó solar (Marc) i la Manta de l'alba (Alba) (26/12; refetes el 28/12) =====
// Les dues ixen volant del seu lloc i hi tornen. El vol és un camí en funció del temps de joc (tdbVola): el mal es fa en passar, es mire o no el combat.
// Falcó: es carrega mentre espera (solar) i cau en picat damunt de la més forta. Manta: plana per damunt del camí i toca totes les que hi troba.
// El dibuix és un esquelet (art/24-estacio-uniques.js, TD_VIU): cada vol diu quina postura té en cada moment (posa). Els efectes: es- a td/24-estacio.css.
const tdbUqCasa = t => { const [x, y] = tdbS(...tdbTPos(t)); return [x, y - 14 - (t.alt || 0)]; };
const { suau: tdbSuau, lim: tdbLim, mix: tdbMix } = TD_VIU;
const tdbBez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
// una capa entre les distraccions i els que volen: el cel que es fa fosc, el sol que s'obri…
function tdbUqCel(html, ms) { if (!tdbSeen()) return null; const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "es-cel"); g.style.setProperty("--uqs", (1 / tdbUqSpd()).toFixed(2)); g.innerHTML = html; $("tdb-over").before(g); setTimeout(() => g.remove(), ms / tdbUqSpd()); return g; }
/** on(k): el punt de la pantalla quan va per k (0-1) · passa(k, x, y): el que fa pel camí · posa(k): la postura (P de TD_VIU) · mida(k): com de gran · cap(k): cap on mira ([dx, dy]), si no és cap on va · gira: volta sencer (la Manta) */
function tdbVola(t, o) { (tdb.vols ||= []).push({ t, k: 0, n: 0, des: t.svg?.classList.contains("fora") ? null : t.svg?.querySelector(".viu")?._on, ...o }); /* (des: la Manta ix d'on nadava, no del seu lloc; només el dibuix) */ t.svg?.classList.add("fora"); }
tdbSistema({ nom: "vols", quan: tdbHiHa("vols"), tick(dt) {
  for (const V of tdb.vols) {
    const t = V.t, viu = tdb.towers[t.slot] === t; V.k = Math.min(1, V.k + dt / V.dur); if (!viu) { V.k = 1; t.vol?.remove(); t.vol = null; V.fi?.(); continue; }
    let [x, y] = V.on(V.k); V.passa?.(V.k, x, y); if (!tdb) return; if (V.des) { const q = 1 - tdbSuau(tdbLim(V.k / 0.2)); x += V.des[0] * q; y += V.des[1] * q; }
    if (tdbSeen()) {
      t.svg?.classList.add("fora"); let g = t.vol; if (!g?.isConnected || g.parentNode !== $("tdb-over")) { g?.remove(); g = t.vol = el("g", { class: "uq-vol" }, $("tdb-over")); g.innerHTML = `<g class="es-cuafoc"><path fill="#ff6a1a" opacity=".45"/><path fill="#ffb02a" opacity=".7"/><path fill="#fff6d0" opacity=".9"/></g>${tdIdsUnics(TD_ART[t.id].vol)}`; g._v = g.querySelector(".viu"); g._v._ma = true; }
      const [dx, dy] = V.cap?.(V.k, x, y) || [x - (V.px ?? x), y - (V.py ?? y)], M = t.volR ||= { esq: t.svg?.classList.contains("left"), a: 0 };
      if (Math.hypot(dx, dy) > 0.4) { if (!V.gira && Math.abs(dx) > 1.5) M.esq = dx < 0; const a = V.gira ? Math.atan2(dy, dx) * 180 / Math.PI : tdbLim(Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI, -58, 82), d = ((a - M.a + 540) % 360) - 180, q = V.prim ? 1 : 1 - Math.exp(-dt * (V.gir || 15)); M.a += d * q; M.g = tdbMix(M.g || 0, tdbLim(d / 40, -1, 1), 0.2); V.prim = false; }
      g.style.visibility = ""; g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${M.esq && !V.gira ? "scale(-1 1) " : ""}rotate(${M.a.toFixed(1)}) scale(${(V.mida?.(V.k) ?? 1).toFixed(3)})`);
      const ara = performance.now(); if (ara - (g._q || 0) > 26) { g._q = ara; const P = V.posa(V.k), r = (M.a + 90) * Math.PI / 180; if (V.gira) { P.amunt = [-Math.sin(r), -Math.cos(r)]; P.gir = M.g || 0; } TD_VIU[t.id].posa(g._v, { t: ara / 1000, ...P }); tdbCuaFoc(g.firstChild, P.cua || 0, ara / 1000); }
      if ((V.n += dt) > 0.045 * tdbUqSpd()) { V.n = 0; const j = (V.j = (V.j || 0) + 1) % 3; tdbUqBit(`<circle class="uq-tr" cx="${(x + (j - 1) * 9).toFixed(0)}" cy="${(y + (j % 2 ? 9 : -7)).toFixed(0)}" r="${((V.r || 5) * (j ? 0.6 : 1)).toFixed(1)}" fill="${j ? V.c || "#ffe28a" : "#fffbe6"}"/>`, 480); }
    }
    V.px = x; V.py = y; if (V.k >= 1) V.fi?.();
  }
  const acaben = tdb.vols.filter(V => V.k >= 1).map(V => V.t); tdb.vols = tdb.vols.filter(V => V.k < 1);
  for (const t of acaben) if (!tdb.vols.some(V => V.t === t)) { if (!(t.volFins > tdb.time)) { t.svg?.classList.remove("fora"); const v = t.svg?.querySelector(".viu"); if (v) v._t0 = performance.now() / 1000; TD_VIU.mira(); } if (t.vol) t.vol.style.visibility = "hidden"; t.volR = null; }
} });
// la flamarada que deixa darrere quan cau (en les coordenades del que vola: mira a la dreta)
function tdbCuaFoc(g, k, t) { [...g.children].forEach((p, i) => { const L = [250, 180, 100][i] * k, h = [44, 28, 14][i] * k, o = q => Math.sin(t * 31 + q + i) * 9 * k; const d = k > 0.02 ? `M34 ${(-h * 0.6).toFixed(0)}C0 ${(-h * 1.3 + o(1)).toFixed(0)} ${(-L * 0.45).toFixed(0)} ${(-h * 0.8 + o(2)).toFixed(0)} ${(-L).toFixed(0)} ${o(3).toFixed(0)}C${(-L * 0.5).toFixed(0)} ${(h * 0.5 + o(4)).toFixed(0)} 0 ${(h * 1.3).toFixed(0)} 34 ${(h * 0.6).toFixed(0)}Q64 0 34 ${(-h * 0.6).toFixed(0)}Z` : "M0 0"; if (p._d !== d) p.setAttribute("d", p._d = d); }); }

// ---- com es formen en posar-les al mapa (Marc, 28/12: «es formen en el seu lloc, amb rajos que dibuixen el cos»)
function tdbForma(t) {
  const manta = t.id === "mantalba", D = 2.1; t.cd += D; const v = t.svg?.querySelector(".viu"); if (!v || !tdbSeen() || tdbCalm?.matches) return;
  const [x, y] = tdbUqCasa(t), t0 = performance.now(), ms = D * 1000 / tdbUqSpd(), cy = y - 8, C = manta ? ["#ffd0a0", "#ff9ab0", "#fff2c4"] : ["#ffc23f", "#ff9a2a", "#fff6d0"];
  v._viu = () => { const q = (performance.now() - t0) / ms; if (q >= 1.25) { v._viu = null; v._t0 = performance.now() / 1000; } const c = tdbLim(1.6 - q * 1.2); return manta ? { cercle: null, corba: 0, gir: 0, estira: 0, amunt: [0, -1], neix: Math.min(1, q), llum: 0.3 + c, amp: 0.2 + 0.9 * Math.max(0, Math.sin((q - 0.75) * Math.PI * 2)) * (q > 0.75 ? 1 : 0), w: q * 7, pols: q * 2.4 } : { bat: tdbLim((q - 0.9) / 0.35), neix: Math.min(1, q), carrega: q > 0.6 ? c : 0, obri: q > 0.8 ? Math.sin(tdbLim((q - 0.8) / 0.45) * Math.PI) : 0, foc: q > 0.8 ? Math.sin(tdbLim((q - 0.8) / 0.45) * Math.PI) : 0 }; };
  v._viu(); TD_VIU[t.id].posa(v, { t: 0, neix: 0 }); TD_VIU.mira();
  setTimeout(() => { if (v.isConnected && typeof v._viu === "function") { v._viu = null; TD_VIU[t.id].posa(v, { t: 0 }); } }, ms * 1.6); // (passe el que passe, acaba sencera)
  // els rajos: cada un ve d'un punt distint del cel i toca un tros distint del cos
  const raigs = Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, r = 14 + 34 * Math.sqrt(i / 16), px = x + Math.cos(a) * r * 1.15, py = cy + Math.sin(a) * r, sx = x + (px - x) * 5 + ((i * 97) % 160 - 80), sy = y - 620; return `<g class="es-raig" style="--i:${i}"><path d="M${(sx - 9).toFixed(0)} ${sy.toFixed(0)}L${px.toFixed(0)} ${py.toFixed(0)}L${(sx + 9).toFixed(0)} ${sy.toFixed(0)}Z" fill="${C[i % 3]}"/><circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="6" fill="#fff"/></g>`; }).join("");
  tdbUqBit(`<ellipse class="es-terra" cx="${x}" cy="${y + 46}" rx="78" ry="24" fill="${C[0]}"/><path class="es-columna" d="M${x - 70} ${y - 640}L${x - 40} ${y + 46}H${x + 40}L${x + 70} ${y - 640}Z" fill="${C[2]}"/>${raigs}`, D * 1000);
  tdbLater(D * 0.86, () => { if (tdb?.towers[t.slot] !== t) return; tdbUqBit(tdbUqAt(x, cy, `<circle class="uq-flash" r="58" fill="${C[2]}"/><circle class="es-ona" r="70" fill="none" stroke="${C[0]}" stroke-width="7"/><circle class="es-ona b" r="70" fill="none" stroke="#fff" stroke-width="3"/><g class="uq-beams">${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5})" d="M-4 -52L0 ${i % 2 ? -112 : -150}L4 -52Z" fill="${C[i % 3]}" opacity=".85"/>`).join("")}</g>${tdbUqFling(16, 110, i => manta ? `<circle r="${3 + i % 3}" fill="${C[i % 3]}"/>` : `<path d="M-9 0Q0 -5 10 0Q0 5 -9 0Z" fill="${i % 2 ? "#ffc23f" : "#4a7ab0"}" stroke="#fff0b8" stroke-width="1"/>`, 1.2)}`), 1000); });
}
TDB_FORMA.falcosolar = TDB_FORMA.mantalba = tdbForma;

// ---- Falcó solar
// la càrrega: cada segon que passa sense tirar, un poc més de mal (fins al màxim). Les plaques s'encenen del cos a les puntes i, a ple sol, li ix la corona de foc
tdbSistema({ nom: "falco-solar", tick(dt) { for (const t of Object.values(tdb.towers)) { const C = TD_DEFENDERS[t.id].carrega; if (!C) continue; t.solar = Math.min(C.max, (t.solar || 0) + dt); if (!t.el) continue; const ple = t.solar >= C.max * 0.9; tdbFlag(t, t.el, "ple", ple);
  if (!t.viuG?.isConnected) t.viuG = t.svg?.querySelector(".viu"); const v = t.viuG; if (v && typeof v._viu !== "function") { t.corona = tdbLim((t.corona || 0) + (ple ? dt * 1.8 : -dt * 5)); v._viu = { carrega: t.solar / C.max, foc: tdbSuau(t.corona) }; } } } });
// on cau: la terra es clavilla i crema (només es veu: no fa més mal)
function tdbCrater(x, y, gran) {
  const k = gran ? 1.35 : 1, C = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 6.283 + 0.3, r = (44 + (i * 37) % 34) * k; return `M${(Math.cos(a) * 12).toFixed(0)} ${(Math.sin(a) * 6).toFixed(0)}L${(Math.cos(a + 0.12) * r * 0.55).toFixed(0)} ${(Math.sin(a + 0.12) * r * 0.28).toFixed(0)}L${(Math.cos(a - 0.05) * r).toFixed(0)} ${(Math.sin(a - 0.05) * r * 0.5).toFixed(0)}`; }).join("");
  tdbUqBit(tdbUqAt(x, y + 16, `<g class="es-crater"><ellipse rx="${62 * k}" ry="${30 * k}" fill="#1a0a04" opacity=".55"/><ellipse class="es-brasa" rx="${50 * k}" ry="${23 * k}" fill="#ff6a1a" opacity=".5"/><path d="${C}" stroke="#ff8a2a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${C}" stroke="#fff0b0" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[[-34, 4, 0.8], [-12, -8, 1.1], [14, 2, 0.95], [36, -4, 0.75], [2, 12, 0.7]].map(([a, b, s], i) => `<g transform="translate(${a * k} ${b * k}) scale(${s * k})"><path class="es-flama" style="--i:${i}" d="M0 -40C10 -24 15 -14 9 -2Q0 6 -9 -2C-15 -13 -5 -18 0 -40Z" fill="#ff8a2a"/><path class="es-flama" style="--i:${i + 2}" d="M0 -24C6 -14 8 -8 5 -1Q0 3 -5 -1C-8 -8 -3 -11 0 -24Z" fill="#ffe27a"/></g>`).join("")}</g>`), 2000, "tdb-lines");
  tdbUqBit(tdbUqAt(x, y, `<circle class="uq-flash" r="${gran ? 64 : 42}" fill="#fffbe0"/><g class="uq-beams">${Array.from({ length: 14 }, (_, i) => `<path transform="rotate(${i * 25.7})" d="M-6 -30L0 ${-(i % 2 ? 84 : 126) * k}L6 -30Z" fill="${i % 2 ? "#ffc23f" : "#fff0b0"}"/>`).join("")}</g><ellipse class="es-ona" rx="${76 * k}" ry="${36 * k}" cy="16" fill="none" stroke="#ffb02a" stroke-width="9"/><ellipse class="es-ona b" rx="${76 * k}" ry="${36 * k}" cy="16" fill="none" stroke="#fffbe0" stroke-width="3"/>${tdbUqFling(gran ? 16 : 10, 100 * k, i => i % 3 ? `<path d="M-10 0Q0 -5 11 0Q0 5 -10 0Z" fill="${i % 2 ? "#ffc23f" : "#4a7ab0"}" stroke="#fff0b8" stroke-width="1"/>` : `<circle r="4" fill="#ff8a2a"/>`, 1.2)}`), 1000);
}
/** el picat. o: { de, a } (d'on ix i on torna; de sèrie, el seu lloc), sol: ix de dins del sol, sense pujar primer */
function tdbPicat(t, e, k = 1, para = 0, o = {}) {
  const casa = tdbUqCasa(t), de = o.de || casa, on1 = o.a || casa, aim = tdbUqAim(e), C = TD_DEFENDERS[t.id].carrega, mal = t.stats.dmg * (1 + C.per * (t.solar || 0)) * k, c0 = o.sol ? 1 : (t.solar || 0) / C.max, ple = c0 >= 0.9; t.solar = 0; t.corona = 0; let fet = false, cau = null;
  const [A, B, X] = o.sol ? [0, 0.06, o.a ? 0.42 : 0.26] : [0.23, 0.33, 0.46], s = aim()[0] < de[0] ? -1 : 1, dalt = o.sol ? de : [de[0] - s * 44, de[1] - 128]; if (!o.sol) tdbUqTurn(t, e);
  tdbVola(t, { dur: o.dur || 1.2, c: ple ? "#ffe9a0" : "#ffc23f", r: ple ? 8 : 6, gir: 18,
    on: q => { if (q < A) { const u = q / A, v = 1 - (1 - u) ** 2; return [tdbMix(de[0], dalt[0], v), tdbMix(de[1], dalt[1], v)]; } if (q < B) { const u = (q - A) / (B - A); return [dalt[0], dalt[1] - 8 * Math.sin(u * Math.PI)]; }
      if (q < X) { const [x1, y1] = aim(), u = ((q - B) / (X - B)) ** 2.1; return [tdbMix(dalt[0], x1, u), tdbMix(dalt[1], y1, u)]; } cau ||= aim(); const u = (q - X) / (1 - X); return tdbBez(cau, [cau[0] + s * 150, cau[1] - 10], [on1[0] + s * 120, on1[1] - 150], on1, tdbMix(u, tdbSuau(u), 0.6)); },
    cap: (q, x, y) => q >= A * 0.8 && q < X ? [aim()[0] - x, aim()[1] - y] : q > 0.9 && !o.a ? [s * 10, -1] : null,
    mida: q => o.sol && q < 0.12 ? 0.35 + 0.65 * q / 0.12 : o.a && q > 0.86 ? 1 - (q - 0.86) / 0.14 * 0.6 : 1 + (q > A && q < X ? 0.18 : 0),
    posa: q => { const cc = q < X ? c0 : c0 * tdbLim(1 - (q - X) * 5); if (q < A) return { bat: 1, w: 3.6 + q / A * 5.6, carrega: cc, foc: ple ? 1 - q / A * 0.3 : 0, estira: 0.4 }; if (q < B) return { obri: 1, bat: 0.12, carrega: Math.max(cc, 0.7), foc: ple ? 0.8 : 0.35, estira: 0.6 };
      if (q < X) { const u = (q - B) / (X - B); return { plega: tdbLim(u * 3.2), estira: 1, vent: 1, carrega: Math.max(cc, 0.55 + 0.45 * u), cap: 6, cua: tdbSuau(u * 1.4) * (ple ? 1.15 : 0.85) }; } const u = (q - X) / (1 - X), f = tdbLim(1 - u * 5); return { plega: f, obri: u < 0.3 ? 0.6 : 0.2 + 0.6 * tdbLim((u - 0.75) * 4), bat: tdbLim(u * 4 - 0.5), w: 0.4 + u * 15, estira: tdbLim(1.2 - u * 1.1), vent: f, carrega: cc, cua: f * 0.7 }; },
    passa: (q, x, y) => { if (fet || q < X) return; fet = true; const L = tdbUqLand(e, aim()); if (tdbFxOn()) tdbCrater(x, y, ple); if (L) { if (para) tdbHold(L, para); tdbHit({ t, d: TD_DEFENDERS[t.id], dmg: mal, part: "c" }, L); } } });
}
TDB_UQ_SHOT.picat = (t, e) => tdbPicat(t, tdbUqStrongest(tdbInRange(t)) || e);
// el sol que s'obri dalt de tot, i la nit que fa al voltant. fi: quan es tanca (s)
function tdbSolObert(x, y, fi) {
  const [vx, vy, vw, vh] = tdb.view, R = 74, raig = (n, a, b, w, c, o) => `<g>${Array.from({ length: n }, (_, i) => `<path transform="rotate(${(i * 360 / n).toFixed(1)})" d="M${-w} ${-a}L0 ${-(b * (i % 2 ? 0.72 : 1)).toFixed(0)}L${w} ${-a}Z" fill="${c}" opacity="${o}"/>`).join("")}</g>`;
  return tdbUqCel(`<rect class="es-nit" x="${vx - 900}" y="${vy - 900}" width="${vw + 1800}" height="${vh + 1800}" fill="#0a0412"/><g transform="translate(${x} ${y})"><g class="es-sol" style="--fi:${fi}s"><circle r="330" fill="#ff8a2a" opacity=".07"/><circle r="220" fill="#ff9a3a" opacity=".1"/><circle r="145" fill="#ffb04a" opacity=".18"/><g class="es-volta">${raig(18, R, 330, 11, "#ffb04a", 0.28)}</g><g class="es-volta r">${raig(12, R, 230, 9, "#fff0b0", 0.4)}</g>
    <g class="es-volta"><path d="${TD_VIU.corona(R, 40, 19, 1)}" fill="#ff6a1a"/></g><g class="es-volta r"><path d="${TD_VIU.corona(R, 24, 19, 2, 1)}" fill="#ffc23f"/></g><circle r="${R + 2}" fill="#ffe27a"/><circle r="${R - 14}" fill="#fff6d0"/><circle r="${R - 34}" fill="#fff"/></g></g>`, (fi + 0.5) * 1000);
}
// «Migdia»: es fa de nit, s'obri un sol, hi entra i en cau tres vegades, a les tres més fortes del mapa, a plena càrrega i les deixa parades un moment
TD_SPECIAL_FX.migdia = (t, s, target, ab) => {
  const casa = tdbUqCasa(t), [vx, vy, vw] = tdb.view, sol = [vx + vw / 2, vy + 130], pas = 0.62, T0 = 0.85, fi = T0 + (s.n - 1) * pas + 1; t.cd = Math.max(t.cd, fi + 0.3); t.volFins = tdb.time + fi; t.solar = 0;
  tdbNumber(casa[0], casa[1] - 70, "☀️ migdia!", "#ffe28a", true); tdbSolObert(...sol, T0 + (s.n - 1) * pas + 0.5); const d = sol[0] < casa[0] ? -1 : 1;
  tdbVola(t, { dur: T0, c: "#ffe28a", r: 7, on: q => tdbBez(casa, [casa[0] - d * 90, casa[1] - 60], [sol[0] - d * 60, sol[1] + 240], sol, tdbMix(q, q * q, 0.5)), mida: q => 1 + 0.25 * Math.sin(q * Math.PI) - (q > 0.82 ? (q - 0.82) / 0.18 * 0.85 : 0), posa: q => ({ bat: 1, w: 3.4 + q * 17, carrega: q, foc: q, estira: 0.7, obri: 0.3 }) });
  for (let i = 0; i < s.n; i++) tdbLater(T0 + i * pas, () => { if (!tdbLive() || tdb.towers[t.slot] !== t) return; const L = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)).sort((a, b) => b.hp - a.hp), ult = i === s.n - 1; if (!L.length) { t.volFins = 0; t.svg?.classList.remove("fora"); return; } t.solar = TD_DEFENDERS[t.id].carrega.max; tdbPicat(t, L[i % Math.min(s.n, L.length)], s.mult * ab, s.stun, { sol: true, de: sol, a: ult ? null : sol, dur: ult ? 1 : pas }); });
};

// ---- Manta de l'alba
// l'estela: una matinada pintada a terra, per on ha passat
function tdbEstela(gran) { const g = tdbSeen() ? el("g", { class: "es-estela" }, $("tdb-lines")) : null; if (!g) return null; g.innerHTML = [["#7a4ac0", 92, 0.22], ["#e0567a", 70, 0.3], ["#ffa24a", 46, 0.42], ["#ffe9a0", 22, 0.6], ["#fffdf0", 6, 0.95]].map(([c, w, o]) => `<path stroke="${c}" stroke-width="${w * (gran ? 1.15 : 0.9)}" opacity="${o}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
  let d = "", u = null; return { va(x, y) { if (u && Math.hypot(x - u[0], y - u[1]) < 9) return; d += `${d ? "L" : "M"}${x.toFixed(0)} ${y.toFixed(0)}`; u = [x, y]; if (g.isConnected) for (const p of g.children) p.setAttribute("d", d); }, fi() { g.style.setProperty("--uqs", (1 / tdbUqSpd()).toFixed(2)); g.classList.add("fi"); setTimeout(() => g.remove(), 1500 / tdbUqSpd()); } }; }
// el que toca: una flor de llum que s'obri
const tdbFlorLlum = (x, y) => tdbUqBit(tdbUqAt(x, y, `<g class="es-flor">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 0C-11 -13 -8 -28 0 -38C8 -28 11 -13 0 0Z" fill="${i % 2 ? "#ffb06a" : "#ffe9a0"}" opacity=".8"/>`).join("")}<circle r="8" fill="#fff"/></g>`), 560);
// plana des d'un punt del camí cap a l'entrada: a cada distracció que té davall, li fa mal i la banya de llum (frena un poc). sencer: tot el camí, amb una ona de llum davant
function tdbPlana(t, P, d1, llarg, k = 1, slow = null, dur = 1.5) {
  const casa = tdbUqCasa(t), D = TD_DEFENDERS[t.id].plana, L = Math.min(llarg, d1), ja = new Set(), gran = !!slow, A = gran ? 0.2 : 0.24, B = gran ? 0.84 : 0.78, terra = u => tdbS(...P.at(Math.max(0, d1 - L * u))), on = u => { const [x, y] = terra(u); return [x, y - (gran ? 46 : 34)]; }, u_ = q => tdbLim((q - A) / (B - A));
  let E = null, O = null; const [p0, p1] = [on(0), on(0.04)], n0 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, v0 = [(p1[0] - p0[0]) / n0, (p1[1] - p0[1]) / n0], [q0, q1] = [on(0.96), on(1)], n1 = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1, v1 = [(q1[0] - q0[0]) / n1, (q1[1] - q0[1]) / n1];
  tdbVola(t, { dur, gira: true, prim: true, c: "#ffcf9a", r: gran ? 8 : 6, gir: 11, mida: q => 1 + (gran ? 0.55 : 0.12) * Math.sin(tdbLim(q * 1.05) * Math.PI),
    // entra al camí ja en la direcció bona, i en ix fent una volta ampla
    on: q => { if (q < A) return tdbBez(casa, [casa[0], casa[1] - 130], [p0[0] - v0[0] * 130, p0[1] - v0[1] * 130 - 30], p0, tdbSuau(q / A) * 0.7 + 0.3 * (q / A)); if (q < B) return on(u_(q)); return tdbBez(q1, [q1[0] + v1[0] * 130, q1[1] + v1[1] * 130], [casa[0], casa[1] - 170], casa, tdbSuau((q - B) / (1 - B)) * 0.6 + 0.4 * (q - B) / (1 - B)); },
    posa: q => { const dins = q > A && q < B; return { volta: q < A && q > 0.01 ? 6.2832 * tdbSuau(q / A) : 0, amp: dins ? 0.75 : 1, w: q * dur * 7.5, pols: q * dur * 1.5, llum: dins ? 1 : 0.6, estira: 0.35 + 0.5 * Math.sin(q * Math.PI) }; },
    fi: () => { E?.fi(); E = null; O?.remove(); O = null; },
    passa: q => { if (q < A || q > B + 0.02) { if (q > B && E) { E.fi(); E = null; O?.classList.add("fi"); } return; } const u = u_(q), d = d1 - L * u, [gx, gy] = terra(u);
      if (tdbSeen()) { E ||= tdbEstela(gran); E?.va(gx, gy); if (gran) { const [hx, hy] = terra(Math.min(1, u + 0.012)), a = Math.atan2(hy - gy, hx - gx) * 180 / Math.PI; if (!O) { O = el("g", { class: "es-onallum" }, $("tdb-over")); $("tdb-over").prepend(O); O.innerHTML = [["#e0567a", 1.25, 0.35], ["#ffa24a", 1.1, 0.55], ["#ffe9a0", 0.95, 0.8], ["#fff", 0.62, 0.95]].map(([c, s, o]) => `<path d="M-16 -74C44 -56 74 -26 78 0C74 26 44 56 -16 74C16 44 28 18 28 0C28 -18 16 -44 -16 -74Z" transform="scale(${s})" fill="${c}" opacity="${o}"/>`).join("") + Array.from({ length: 9 }, (_, i) => `<circle class="es-escuma" style="--i:${i}" cx="${(74 - Math.abs(i - 4) ** 1.6 * 9).toFixed(0)}" cy="${(i - 4) * 17}" r="${4 + (i * 5) % 4}" fill="#fffdf0"/>`).join(""); } if (u < 0.995) O.setAttribute("transform", `translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${(0.6 + 0.4 * tdbLim(u * 8)).toFixed(2)})`); } }
      for (const e of [...tdb.enemies]) if (e.hp > 0 && !e.def.pile && !ja.has(e.uid) && tdbP(e) === P && e.dist >= d - 45 && e.dist <= d1 + 70 && tdbSeeable(e)) { ja.add(e.uid); const s = slow || D.slow; e.slowT = Math.max(e.slowT, s.dur); e.slowMult = Math.min(e.slowMult || 1, 1 - s.k); const [x, y] = tdbHead(e);
        if (ja.size < 11) tdbFlorLlum(x, y); tdbHit({ t, d: TD_DEFENDERS[t.id], dmg: t.stats.dmg * k, part: "c" }, e); if (!tdb) return; } } });
}
TDB_UQ_SHOT.plana = (t, e) => { tdbUqTurn(t, e); const P = tdbP(e); tdbPlana(t, P, Math.min(P.total - 10, e.dist + 40), TD_DEFENDERS[t.id].plana.len); };
// «Primera llum»: es fa clar, i recorre un camí sencer, del cristall a l'entrada, damunt d'una ona de llum
TD_SPECIAL_FX.primerallum = (t, s, target, ab) => { const P = target?.hp > 0 ? tdbP(target) : tdb.paths[0], [x, y] = tdbUqCasa(t), [vx, vy, vw, vh] = tdb.view, dur = 3.2; t.cd = Math.max(t.cd, dur + 0.5); tdbNumber(x, y - 70, "🌅 primera llum!", "#ffe28a", true);
  tdbUqCel(`<rect class="es-alba" x="${vx - 900}" y="${vy - 900}" width="${vw + 1800}" height="${vh + 1800}" fill="#ff9a5a"/>`, 3700);
  tdbLater(0.15, () => { if (tdbLive() && tdb.towers[t.slot] === t) { tdb.vols = (tdb.vols || []).filter(V => V.t !== t || (V.fi?.(), false)); t.volR = null; tdbPlana(t, P, P.total - 10, P.total, s.mult * ab, s.slow, dur); } }); };
