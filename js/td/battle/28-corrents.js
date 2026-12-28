// ===== ESTUDI: COMBAT · els nivells de la primavera (28/12): l'aigua del camí, les habilitats de les seues distraccions i els dos fons =====
// Tot passiu. L'aigua (W.corrents) són trossos del camí: a la corrent (rap) s'hi va més de pressa i al remolí (len), més a poc a poc.
// La Bomba ho gira tot uns segons (tdb.xuclaT) i el Castor deixa una corrent feta remolí per a la resta de l'onada (tdb.rescloses).
const TD_CORRENT = { rap: 1.65, len: 0.6 };
// els trossos de cada camí que van per aigua, una vegada per camí: [{ de, fins, rap, i }] (i: quin tros és, per al dibuix)
function tdbAigua(P) {
  if (P.aigua) return P.aigua;
  const C = tdbNiv().corrents, L = [...C.rap.map((t, i) => [t, true, `r${i}`]), ...C.len.map((t, i) => [t, false, `l${i}`])], out = [];
  const prop = (T, x, y) => T.some((a, i) => { const b = T[i + 1]; if (!b) return false; const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y) < 12; });
  for (const [T, rap, i] of L) { let de = null; for (let d = 0; d <= P.total; d += 10) { const on = prop(T, ...P.at(d)); if (on && de == null) de = d; if (de != null && (!on || d + 10 > P.total)) { out.push({ de, fins: d, rap, i }); de = null; } } }
  return P.aigua = out;
}
const tdbDinsAigua = e => tdbAigua(tdbP(e)).find(a => e.dist >= a.de && e.dist <= a.fins);
const tdbRapid = a => (a.rap && !tdb.rescloses?.includes(a.i)) !== (tdb.xuclaT > tdb.time); // (ara mateix, s'hi corre?)
// el dibuix diu el mateix que fa l'aigua: cada tros porta les fletxes i els remolins, i ací es tria què es veu
function tdbAiguaPinta() {
  if (!tdbSeen()) return; const g = tdb.xuclaT > tdb.time, clau = `${g}${tdb.rescloses || ""}`, F = document.querySelectorAll("#td-battle .co-tros"); if (!F.length || (clau === tdb.aiguaK && F[0]._k === clau)) return; tdb.aiguaK = clau;
  for (const n of F) { const i = n.dataset.i, tap = !!tdb.rescloses?.includes(i); n.classList.toggle("rap", (i[0] === "r" && !tap) !== g); n.classList.toggle("tapat", tap); }
  F[0]._k = clau;
}
tdbSistema({
  nom: "corrents", quan: W => W.corrents,
  velocitat: e => { if (e.def.seca) return 1; const a = tdbDinsAigua(e); return a ? (tdbRapid(a) ? TD_CORRENT.rap : TD_CORRENT.len) : 1; },
  tick: tdbAiguaPinta,
  onada() { tdb.rescloses = null; tdb.xuclaT = 0; tdbAiguaPinta(); },
}, {
  nom: "primavera-bitxos",
  velocitat: e => e.net ? e.def.fang.pressa : 1,
  enemic(e, d, dt) {
    if (d.escampa) { // l'eixam: a cada quart de vida se n'escapa un
      const q = Math.min(d.escampa.trams - 1, Math.floor((1 - Math.max(0, e.hp) / e.maxHp) * d.escampa.trams)); while ((e.escN || 0) < q) { e.escN = (e.escN || 0) + 1; tdbSpawn(d.escampa.type, e.dist + 14 * e.escN, false, tdbP(e)); tdbTellE(e, "nyiii", "#ffc0e0"); }
    }
    if (d.fang && !e.net) { const aigua = tdbNiv().corrents && tdbDinsAigua(e); if (aigua || e.hp <= e.maxHp * d.fang.at) {
      e.net = true; if (aigua) e.hp = Math.max(1, e.hp - e.maxHp * d.fang.neteja); tdbCanviaArt(e, "botaneta"); e.hpBar?.setAttribute("width", String(Math.max(1, 50 * e.hp / e.maxHp))); const [x, y] = tdbS(...tdbPos(e)); tdbFx("pop", x, y - 20, aigua ? "#6ad0ff" : "#8a5a38"); tdbTellE(e, aigua ? "xof!" : "xap!", aigua ? "#bfeaff" : "#d8a878"); } }
    if (d.xucla && tdbNiv().corrents && tdbCada(e, "xucT", d.xucla.every, dt, 6)) { tdb.xuclaT = tdb.time + d.xucla.dur; tdbTellE(e, "GLUP GLUP!", "#8fe0ff"); const [x, y] = tdbS(...tdbPos(e)); tdbFx("ring", x, y - e.size * 0.4, "#6ad0ff", 220); tdbRestart(e.el, "vibrant"); }
    if (d.resclosa) { const q = Math.min(d.resclosa.trams - 1, Math.floor((1 - Math.max(0, e.hp) / e.maxHp) * d.resclosa.trams)); if ((e.resN || 0) < q) { e.resN = (e.resN || 0) + 1; // (el màxim que ha perdut: en refer-se no en torna a fer)
      e.hp = Math.min(e.maxHp, e.hp + e.maxHp * d.resclosa.cura); const A = tdbNiv().corrents && [...tdbAigua(tdbP(e)), ...tdb.paths.filter(P => P !== tdbP(e)).flatMap(tdbAigua)].filter(a => a.rap && !tdb.rescloses?.includes(a.i)).sort((a, b) => Math.abs(a.de - e.dist) - Math.abs(b.de - e.dist))[0];
      if (A) (tdb.rescloses ||= []).push(A.i); tdbHold(e, 1.6); tdbRestart(e.el, "capgira"); tdbTellE(e, A ? "resclosa!" : "crec, crec!", "#ffd8a0"); tdbAiguaPinta(); } }
  },
  mort(e) {
    const X = e.def.esternut; if (!X) return; const [x, y] = tdbS(...tdbPos(e)); tdbFx("blast", x, y - 24, "#ffe07a", X.radius);
    for (const t of tdbNearT(e, X.radius)) if (!(t.protectUntil > tdb.time)) { t.lagT = X.dur; t.lagMult = X.mult; const [a, b] = tdbS(...tdbTPos(t)); tdbNumber(a, b - 70, "atxim!", "#ffe9a8"); }
  },
});

// ---------------------------------------------------------------- els fons (TDB_FONS; el kit, de 18-glacera-fons.js)
const TDB_FLORS = ["#ff9ad0", "#ffe27a", "#ffffff", "#c98aff", "#ff7a6a"];
// el camí amb l'aigua: cada tros, amb les dues cares (la corrent i el remolí) i els troncs de la resclosa
function tdbCamiAigua(K, W, vora, cos, mig) {
  const { lines } = K, pl = (T, w, at) => `<polyline points="${T.map(q => q.join(",")).join(" ")}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${at}/>`;
  const tros = (T, i) => {
    let rap = ["", "", ""], len = ""; for (let k = 0; k + 1 < T.length; k++) { const [a, b] = [T[k], T[k + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, en = q => `translate(${(a[0] + (b[0] - a[0]) * q).toFixed(0)} ${(a[1] + (b[1] - a[1]) * q).toFixed(0)}) rotate(${g.toFixed(0)})`;
      const n = Math.floor(L / 78), m = Math.max(1, Math.floor(L / 112));
      for (let j = 0; j < n; j++) rap[j % 3] += `<path transform="${en((j + 0.5) / n)}" d="M-14 -20L10 0L-14 20"/>`;
      for (let j = 0; j < m; j++) len += `<path transform="${en((j + 0.5) / m)}" d="M20 0A20 20 0 1 1 0 -20A13 13 0 1 1 -9 7"/>`; }
    const q = T[Math.floor((T.length - 1) / 2)], r = T[Math.floor((T.length - 1) / 2) + 1], X = (q[0] + r[0]) / 2, Y = (q[1] + r[1]) / 2, g = Math.atan2(r[1] - q[1], r[0] - q[0]) * 180 / Math.PI;
    return `<g class="co-tros${i[0] === "r" ? " rap" : ""}" data-i="${i}">${pl(T, 92, 'stroke="#dff4ff" opacity="0.55"')}<g class="co-r">${pl(T, 80, 'stroke="#2f9fe0"')}<g stroke="#dff6ff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round">${rap.map((s, k) => `<g class="co-f k${k}">${s}</g>`).join("")}</g></g><g class="co-l">${pl(T, 80, 'stroke="#1f5f8a"')}<g class="co-e" stroke="#8fd0ea" stroke-width="7" fill="none" stroke-linecap="round">${len}</g></g>
      ${i[0] === "r" ? `<g class="co-d" transform="translate(${X.toFixed(0)} ${Y.toFixed(0)}) rotate(${g.toFixed(0)})">${[[-22, 0, "#7a4a2c"], [0, 6, "#8f5a36"], [22, -4, "#6a3f24"]].map(([x, o, c]) => `<rect x="${x - 10}" y="${-58 + o}" width="20" height="112" rx="9" fill="${c}" stroke="#e8b888" stroke-width="3"/><path d="M${x - 3} ${-40 + o}V${20 + o}M${x + 4} ${-10 + o}V${38 + o}" stroke="#4a2a16" stroke-width="3" stroke-linecap="round"/>`).join("")}<path d="M-30 -30L30 20M-30 24L30 -26" stroke="#d8b878" stroke-width="7" stroke-linecap="round"/></g>` : ""}</g>`; };
  return `<style>.tdb-slot:not(.picking) .tdb-slot-ring { stroke: #ffffff; fill: #ffffff30; } .tdb-slot .tdb-slot-ring2 { stroke: #2a3a2a; }</style>${lines(116, 'stroke="#000" opacity="0.3" transform="translate(5 9)"')}${lines(108, `stroke="${vora}"`)}${lines(92, `stroke="${cos}"`)}${lines(42, `stroke="${mig}" stroke-dasharray="40 26" style="stroke-linecap:butt"`)}${W.corrents.rap.map((T, i) => tros(T, `r${i}`)).join("")}${W.corrents.len.map((T, i) => tros(T, `l${i}`)).join("")}`;
}
const tdbFlorsArt = (K, n, m = 24) => K.spot(n, m, () => true, 1.1).map(([x, y], i) => `<g transform="${K.dr(x, y)} scale(1.3)"><path d="M0 0V-22M0 -6q-10 -2 -13 -12M0 -8q9 -2 12 -11" stroke="#2f7a3c" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(0 -26)">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cy="-7" rx="5" ry="7" fill="${TDB_FLORS[i % 5]}"/>`).join("")}<circle r="4.5" fill="#ffc23f"/></g></g>`).join("");
const tdbVinyeta = (K, c, o) => `<radialGradient id="tdb-vig" gradientUnits="userSpaceOnUse" cx="${K.vx + K.vw / 2}" cy="${K.vy + K.vh / 2}" r="${K.f(K.vw * 0.72)}"><stop offset="0.5" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity="${o}"/></radialGradient><rect x="-4000" y="-3000" width="10000" height="8000" fill="url(#tdb-vig)" pointer-events="none"/>`;
// Marc: el cim de l'antena, el jardí de dins l'Arxiu i la mina inundada, d'esquerra a dreta
TDB_FONS.antena = world => {
  const W = world.base || world, K = tdbGlacKit(world, 621), { rnd, f, vx, vy, vw, vh, cx, cy, dr } = K, A = [-560, 800];
  const vora = x => { let d = ""; for (let y = vy - 700; y <= vy + vh + 700; y += 90) d += `L${f(x + (rnd() - 0.5) * 120)} ${f(y)} `; return d; };
  const roques = Array.from({ length: 46 }, () => { const x = vx - 60 + rnd() * 1080, y = vy + rnd() * vh, w = 60 + rnd() * 90; return `<path d="M${f(x - w)} ${f(y)}L${f(x - w * 0.3)} ${f(y - w * 0.5)}L${f(x + w * 0.7)} ${f(y - w * 0.3)}L${f(x + w)} ${f(y + w * 0.2)}L${f(x)} ${f(y + w * 0.45)}Z" fill="${K.pick(["#9c998a", "#7f7c70", "#a6a392", "#76866a"])}" opacity="0.7"/>`; }).join("");
  const herba = Array.from({ length: 60 }, () => `<ellipse cx="${f(430 + rnd() * 850)}" cy="${f(vy + rnd() * vh)}" rx="${f(50 + rnd() * 80)}" ry="${f(22 + rnd() * 28)}" fill="${K.pick(["#4a7044", "#33543a", "#557d48"])}" opacity="0.6"/>`).join("");
  const ones = Array.from({ length: 46 }, () => `<path d="M${f(1400 + rnd() * 860)} ${f(vy + rnd() * vh)}q30 -14 60 0t60 0" stroke="${K.pick(["#2f6a80", "#3f8aa0", "#24505f"])}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>`).join("");
  const lluny = (x, y) => Math.hypot(x - A[0], (y - A[1] + 110) * 0.7) > 190, alt = (h, w) => (x, y) => lluny(x, y) && [0, -h / 2, -h].every(b => K.fr(x, y, 0, b, 26) && K.fr(x, y, -w, b, 14) && K.fr(x, y, w, b, 14));
  const posa = (n, m, x0, x1, test, art, sep) => K.spot(n, m, (x, y) => x > x0 && x < x1 && test(x, y), sep).map(([x, y]) => `<g transform="${dr(x, y)}">${art()}</g>`).join("");
  const roca = () => `<ellipse cx="8" cy="6" rx="52" ry="13" fill="#000" opacity="0.2"/><path d="M-46 6L-38 -36L-8 -62L26 -44L46 6Z" fill="#6a675c"/><path d="M-38 -36L-8 -62L-2 -20L-20 6H-46Z" fill="#a8a594"/><path d="M-20 -52Q-6 -70 10 -53Q-4 -46 -20 -52Z" fill="#fff"/>`;
  const prest = () => `<ellipse cx="8" cy="8" rx="70" ry="14" fill="#000" opacity="0.28"/><rect x="-60" y="-112" width="120" height="118" rx="5" fill="#33475c"/>${[0, 1, 2].map(q => [0, 1, 2, 3, 4].map(c => `<rect x="${-52 + c * 21}" y="${-104 + q * 36}" width="17" height="27" rx="2" fill="${["#c9a24a", "#8fb0c4", "#b8604e", "#5f8aa6"][(c + q * 2) % 4]}"/>`).join("")).join("")}<path d="M-64 -112q14 -16 30 -6q18 -14 36 0q16 -12 30 2q18 -8 32 6q-8 8 -22 6l-3 34l-7 -34q-34 6 -60 0l-5 48l-7 -50q-16 2 -24 -6Z" fill="#5faa50"/><circle cx="-40" cy="-114" r="6" fill="#ff9ad0"/><circle cx="6" cy="-116" r="6" fill="#ffe27a"/><circle cx="44" cy="-112" r="6" fill="#fff"/>`;
  const vago = () => `<ellipse cy="12" rx="80" ry="15" fill="#5fc0dc" opacity="0.5"/><path d="M-50 -46H50L38 4H-38Z" fill="#6a7886" stroke="#1c2a36" stroke-width="5"/><path d="M-44 -46q10 -24 26 -14q12 -18 28 -2q18 -8 32 16Z" fill="#7fdcf0"/><circle cx="-22" cy="8" r="11" fill="#33404e"/><circle cx="22" cy="8" r="11" fill="#33404e"/><path d="M-70 12q18 -9 35 0t35 0t35 0t35 0" stroke="#bff0ff" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const puntal = () => `<circle cy="-64" r="78" fill="#ffc86a" opacity="0.16"/><path d="M-44 6V-104M44 6V-104M-58 -106H58" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><path d="M0 -104V-84" stroke="#33404e" stroke-width="4"/><path d="M-12 -84H12L9 -54H-9Z" fill="#ffe08a" stroke="#5a3a22" stroke-width="4"/>`;
  const antena = `<g transform="${dr(...A)}"><ellipse cx="14" cy="8" rx="96" ry="20" fill="#000" opacity="0.28"/><path d="M-60 6L-8 -190M60 6L8 -190M-44 -56H44M-28 -116H28M-60 6L44 -56L-28 -116L14 -180M60 6L-44 -56L28 -116L-14 -180" stroke="#5a6470" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-70 -236Q0 -170 70 -236Q40 -186 0 -184Q-40 -186 -70 -236Z" fill="#dfe6ec" stroke="#5a6470" stroke-width="6"/><path d="M0 -196V-250" stroke="#5a6470" stroke-width="7"/><circle cy="-254" r="11" fill="#ff5a4a"/><path class="co-f k0" d="M-34 -278Q0 -304 34 -278M-54 -300Q0 -340 54 -300" stroke="#ffd27a" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#8d8a7c"/>${roques}<path d="M360 ${vy - 700}${vora(360)}L6000 ${vy + vh + 700}L6000 ${vy - 700}Z" fill="#3a5a3a"/>${herba}<path d="M1300 ${vy - 700}${vora(1300)}L6000 ${vy + vh + 700}L6000 ${vy - 700}Z" fill="#17313f"/>${ones}<circle cx="${cx}" cy="${cy}" r="300" fill="#7fd0ff" opacity="0.14"/>
    ${tdbCamiAigua(K, W, "#d8c9a4", "#8a7455", "#9c8565")}${posa(12, 40, vx - 20, 290, alt(50, 40), roca)}${posa(8, 62, 440, 1220, alt(100, 56), prest)}${posa(5, 56, 1400, 2260, alt(100, 44), puntal)}${posa(6, 62, 1400, 2260, alt(40, 50), vago)}${antena}${tdbFlorsArt({ ...K, spot: (n, m, t, s) => K.spot(n, m, (x, y) => x < 1250 && lluny(x, y), s) }, 60)}${tdbVinyeta(K, "#0a1a14", 0.42)}`;
};
// Alba: el riu del desgel dalt, amb clapes de neu; el prat, i el poble baix, al voltant del cristall
TDB_FONS.desgel = world => {
  const W = world.base || world, K = tdbGlacKit(world, 721), { rnd, f, vx, vy, vw, vh, cx, cy, dr } = K;
  const claps = Array.from({ length: 80 }, () => `<ellipse cx="${f(vx - 100 + rnd() * (vw + 200))}" cy="${f(vy - 60 + rnd() * (vh + 120))}" rx="${f(90 + rnd() * 130)}" ry="${f(30 + rnd() * 34)}" fill="${K.pick(["#8cc46a", "#6ba351", "#94c974"])}" opacity="0.55"/>`).join("");
  const neu = Array.from({ length: 24 }, () => `<ellipse cx="${f(vx + rnd() * vw)}" cy="${f(vy - 30 + rnd() * 520)}" rx="${f(70 + rnd() * 100)}" ry="${f(20 + rnd() * 18)}" fill="#f4faff" opacity="0.85"/>`).join("");
  const alt = (h, w) => (x, y) => [0, -h / 2, -h].every(b => K.fr(x, y, 0, b, 24) && K.fr(x, y, -w, b, 14) && K.fr(x, y, w, b, 14)), posa = (n, m, test, art) => K.spot(n, m, test).map(([x, y], i) => `<g transform="${dr(x, y)}">${art(i)}</g>`).join("");
  const CA = [["#d8a860", "#a8432f"], ["#c98a5a", "#3f7a7a"], ["#e0c088", "#8a4a6a"], ["#b8785a", "#a8432f"], ["#e8d0a0", "#3f7a7a"], ["#d8a860", "#8a4a6a"]];
  const casa = i => `<g transform="scale(1.45)"><ellipse cx="6" cy="4" rx="60" ry="12" fill="#000" opacity="0.2"/><path d="M26 -58V-96H40V-46Z" fill="#6a4a38"/><path d="M-42 4V-48H42V4Z" fill="${CA[i % 6][0]}"/><path d="M-54 -44L0 -92L54 -44Z" fill="${CA[i % 6][1]}"/><path d="M-10 4V-30H10V4Z" fill="#5a3a24"/><path d="M18 -36H33V-20H18ZM-33 -36H-18V-20H-33Z" fill="#ffe08a"/></g>`;
  const pi = () => `<g transform="scale(${(0.85 + rnd() * 0.35).toFixed(2)})"><ellipse cx="10" cy="4" rx="46" ry="12" fill="#000" opacity="0.2"/><path d="M-7 4V-24H7V4Z" fill="#6a4630"/><path d="M0 -150L26 -96H12L40 -54H18L50 -14H-50L-18 -54H-40L-12 -96H-26Z" fill="#3f8a50"/><path d="M0 -150L26 -96H12L40 -54H18L50 -14H6Z" fill="#2f6f44"/></g>`;
  const rusc = () => `<ellipse cy="6" rx="46" ry="11" fill="#000" opacity="0.2"/><path d="M-34 0V-22H34V0ZM-30 -26V-46H30V-26ZM-40 -50L0 -74L40 -50Z" fill="#f0c860" stroke="#8a5a24" stroke-width="4"/><path d="M-9 -8H9" stroke="#5a3a14" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="-58" r="5" fill="#ffd23f" stroke="#33241a" stroke-width="2.5"/><circle cx="-52" cy="-34" r="5" fill="#ffd23f" stroke="#33241a" stroke-width="2.5"/>`;
  return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#7ab35c"/>${claps}${neu}<ellipse cx="${cx}" cy="${cy + 10}" rx="640" ry="240" fill="#c9b487" opacity="0.55"/><circle cx="${cx}" cy="${cy}" r="300" fill="#fff2b0" opacity="0.16"/>
    ${tdbCamiAigua(K, W, "#efe0b8", "#a3835a", "#b5956a")}${posa(6, 74, (x, y) => y > 890 && x > 120 && x < 1480 && alt(120, 62)(x, y), casa)}${posa(26, 44, (x, y) => (y < 640 || x < -150 || x > 1750) && alt(140, 36)(x, y), pi)}${posa(4, 50, (x, y) => y > 540 && y < 1060 && alt(60, 44)(x, y), rusc)}${tdbFlorsArt({ ...K, spot: (n, m, t, s) => K.spot(n, m, (x, y) => y > 260, s) }, 90)}${tdbVinyeta(K, "#123a22", 0.4)}`;
};
