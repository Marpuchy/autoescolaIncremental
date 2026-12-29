// ===== ESTUDI: COMBAT · la Forja (planeta 5): els mons 2 en avant, la mecànica i els fons (l'ordre dels <script> importa) =====
// ---- la Pluja de cendra (món 2): cau a estones i avisa abans. Mentre cau, a cap distracció se la pot alentir, parar ni espentar, menys si ho fa una criatura de
// foc o de magma, o una estructura (Contrafoc, Ecoducte…). tdbPermet(fn): el que faça fn sí que val.
// Com va: qui pot, apunta fins quan val el que ha fet (e.cenOk); a la resta, a cada pas se li lleva
function tdbPermet(fn) {
  if (!tdb.cendra) return fn(); const A = tdb.enemies.map(e => [e, e.slowT, e.stunT, e.revT || 0]), r = fn();
  for (const [e, a, b, c] of A) if (e.slowT > a || e.stunT > b || (e.revT || 0) > c) e.cenOk = Math.max(e.cenOk || 0, tdb.time + Math.max(e.slowT, e.stunT, e.revT || 0));
  return r;
}
if (tdForjaOn()) {
  const FOC = ["foc", "magma"], pot = t => { const D = t && TD_DEFENDERS[t.id]; return !!D && (FOC.includes(D.el) || FOC.includes(D.el2) || Object.values(TD_STRUCTS).some(S => S.match(D))); };
  // el que fa una criatura: si pot, val; si no, tampoc espenta arrere
  const passa = (t, fn) => { if (!tdb.cendra) return fn(); if (pot(t)) return tdbPermet(fn); const A = tdb.enemies.map(e => [e, e.dist]), r = fn(); for (const [e, d] of A) if (e.dist < d) e.dist = d; return r; };
  { const f = tdbFire, h = tdbHit, l = tdbLines, b = tdbBridges; tdbFire = t => passa(t, () => f(t)); tdbHit = (p, e) => passa(p.t, () => h(p, e)); tdbLines = dt => tdbPermet(() => l(dt)); tdbBridges = () => tdbPermet(b); }
  const capa = k => { const map = $("tdb-map"); let L = $("tdb-cendra"); if (!map || !tdbSeen()) return;
    if (!L) { if (!k) return; L = document.createElement("div"); L.id = "tdb-cendra"; L.innerHTML = '<i class="cel"></i><i class="vo a"></i><i class="vo b"></i><b></b>'; $("tdb-svg").after(L); void L.offsetWidth; }
    if (L.dataset.k !== k) { L.dataset.k = k; L.className = k; L.querySelector("b").textContent = k === "ve" ? "🌋 Ve cendra…" : k === "cau" ? "🌫️ Cau cendra: només el foc i el magma les frenen" : ""; if (!k) tdbT(() => { if (!L.dataset.k) L.remove(); }, 1200); } };
  tdbSistema({ nom: "pluja-cendra", abans: true, quan: W => W.pluja || tdb.cenT != null, tick: (dt, W) => {
    const R = W.pluja; if (!R) { tdb.cendra = false; tdb.cenT = null; return $("tdb-cendra")?.remove(); }
    if (tdb.enemies.length || tdb.spawnQueue.length) tdb.cenT = (tdb.cenT || 0) + dt * (tdb.cendra ? 1 : 1 + (tdb.plouK || 0)); else if (!tdb.cendra) return capa(""); // (el rellotge només corre amb distraccions al mapa)
    const q = (tdb.cenT || 0) % (R.cada + R.dur), cau = q >= R.cada; tdb.cendra = cau; capa(cau ? "cau" : q >= R.cada - R.avis ? "ve" : "");
    if (cau) for (const e of tdb.enemies) if (!(e.cenOk > tdb.time)) { e.stunT = 0; e.slowT = 0; e.slowMult = 1; if (e.revT > 0) e.revT = 0; }
  } });
  { const V = tdbBuildView; tdbBuildView = function () { $("tdb-cendra")?.remove(); $("tdb-batec")?.remove(); return V.apply(this, arguments); }; }

  // ---- les Encluses (món 3): cada distracció que cau a prop d'una enclusa la calfa, i les criatures del costat peguen més fort; es refreda a poc a poc
  // r: fins on arriba a les criatures · cau: des d'on compta una caiguda · puja: per caiguda (cap: per cada cap o gegant) · baixa: per segon · mes: quant de més, roent del tot
  const Q = { r: 205, cau: 350, puja: 0.1, cap: 0.4, baixa: 1 / 45, mes: 0.6 };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  { const f = tdbAuraMult; tdbAuraMult = t => f(t) * (1 + (t.encK || 0)) * (tdb.cendra ? 1 + (tdb.cenArt ??= tdArtBonus("cendra")) : 1) * (tdb.batArt && tdb.time < tdb.batFort ? 1 + tdb.batArt : 1); }
  const pintaEnc = (i, k, colp) => { const g = document.querySelector(`#tdb-bg .fj-enc[data-i="${i}"]`); if (!g) return; g.querySelector(".ro").style.opacity = k; if (colp && tdbFxOn()) tdbRestart(g, "colp"); };
  tdbSistema({ nom: "encluses", quan: W => W.encluses, tick: (dt, W) => {
    const E = tdb.enc ||= W.encluses.map(() => 0);
    E.forEach((v, i) => { if (v > 0) E[i] = Math.max(0, v - Q.baixa * (1 - (tdb.encArt ??= Math.min(0.8, tdArtBonus("enclusa")))) * dt); const k = Math.round(E[i] * 10) / 10; if ((tdb.encK ||= [])[i] !== k) { tdb.encK[i] = k; pintaEnc(i, k); } });
    for (const t of Object.values(tdb.towers)) { const S = tdb.world.slots[t.slot]; if (t.encS !== t.slot) { t.encS = t.slot; t.encI = W.encluses.findIndex(e => dist(e, S) <= Q.r); } t.encK = t.encI >= 0 ? E[t.encI] * Q.mes : 0; }
  }, mort: e => { const W = tdb.world.base || tdb.world; if (e.def.fake || !tdb.enc || !W.encluses) return; const q = tdbPos(e); W.encluses.forEach((p, i) => { if (dist(p, q) > Q.cau) return; tdb.enc[i] = Math.min(1, tdb.enc[i] + (e.def.boss || e.def.giant ? Q.cap : Q.puja)); pintaEnc(i, tdb.enc[i], true); if (tdbFxOn()) { const [x, y] = tdbS(...p); tdbBurst("brases", x, y - 40, 46, "#ff9a2e"); } }); } });

  // ---- el Batec (món 6): el Cor batega cada tant i canvia de lloc unes quantes criatures a l'atzar. Avisa abans. Cada onada en canvia més (2 a la primera, 20 a la 100) i
  // el colp es nota més. Cada una es queda on ha caigut fins al batec següent (també en guardar: el lloc és el buit de la criatura)
  const forca = () => Math.min(1, Math.max(0, (tdb.wave - 1) / 99)), quantes = () => Math.min(Object.keys(tdb.towers).length, Math.round(2 + 18 * forca()));
  const batecCapa = k => { const map = $("tdb-map"); let L = $("tdb-batec"); if (!map || !tdbSeen()) return;
    if (!L) { if (!k) return; L = document.createElement("div"); L.id = "tdb-batec"; L.innerHTML = "<i></i><b></b>"; $("tdb-svg").after(L); }
    if (L.dataset.k === k) return; L.dataset.k = k; L.className = k; L.style.setProperty("--f", (0.35 + 0.65 * forca()).toFixed(2));
    const n = quantes(); L.querySelector("b").textContent = k === "ve" ? `💓 El Cor bategarà: ${n > 1 ? `${n} criatures canviaran de lloc` : "calen dues criatures"}` : ""; document.querySelector("#tdb-bg .fj-cor")?.classList.toggle("avisa", k === "ve"); };
  function tdbBatega() {
    const f = forca(), T = Object.values(tdb.towers), n = quantes();
    for (let i = T.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [T[i], T[j]] = [T[j], T[i]]; }
    const M = T.slice(0, n), S = M.map(t => t.slot);
    if (n > 1) { M.forEach((t, i) => { t.slot = S[(i + 1) % n]; }); for (const t of M) tdb.towers[t.slot] = t; }
    M.forEach((t, i) => { if (n < 2 || !t.el) return; const [a, b] = tdbS(...tdb.world.slots[S[i]]), [x, y] = tdbS(...tdb.world.slots[t.slot]); t.el.dataset.slot = t.slot; t.el.setAttribute("transform", `translate(${x} ${y})`); t.throwAt = null;
      if (tdbJuiceOn() && t.fx == null) t.el.animate([{ transform: `translate(${a}px, ${b}px)` }, { transform: `translate(${(a + x) / 2}px, ${(b + y) / 2 - 130}px)`, easing: "ease-in" }, { transform: `translate(${x}px, ${y}px)` }], { duration: 620 / (tdb.speed || 1), easing: "ease-out" }); });
    if (n > 1) { tdbRelines(); tdbAuraMarks(); if (M.includes(tdb.selectedTower)) tdbCloseBottom(); }
    if (!tdbFxOn()) return; const c = (tdb.world.base || tdb.world).cor, g = document.querySelector("#tdb-bg .fj-cor"); tdbShakeMap(3 + 11 * f, 260 + 260 * f);
    if (g) { g.style.setProperty("--f", (0.06 + 0.12 * f).toFixed(2)); tdbRestart(g, "batega"); } if (c) { const [x, y] = tdbS(...c), R = 420 + 900 * f; tdbGz("fj-ona", x, y, `<circle r="${R}" fill="none" stroke="#ff5a3a" stroke-width="${(10 + 16 * f).toFixed(0)}"/>${f > 0.3 ? `<circle class="s" r="${R * 0.8}" fill="none" stroke="#ffb070" stroke-width="8"/>` : ""}`, 900, "tdb-lines"); }
  }
  tdbSistema({ nom: "batec", quan: W => W.batec, tick: (dt, W) => {
    const R = W.batec; if (!tdb.enemies.length && !tdb.spawnQueue.length) return batecCapa(tdb.time < (tdb.batFins || 0) ? "colp" : "");
    tdb.batT = (tdb.batT || 0) + dt; if (tdb.batT >= R.cada) { tdb.batT = 0; tdb.batFins = tdb.time + 0.9; tdb.batecs = (tdb.batecs || 0) + 1; tdb.batFort = tdb.time + 6; tdb.batArt ??= tdArtBonus("batec"); tdbBatega(); tdbForjaBatec?.(); }
    batecCapa(tdb.time < (tdb.batFins || 0) ? "colp" : tdb.batT >= R.cada - R.avis ? "ve" : "");
  } });

  // ---- els fons (del món 3 en avant: 33-forja-fons.js)
  const kit = (world, seed) => { const K = tdbGlacKit(world, seed), alt = h => (x, y) => [[0, 0, 32], [-46, -14, 22], [46, -14, 22], [0, -h * 0.5, 36], [0, -h, 24]].every(([a, b, m]) => K.fr(x, y, a, b, m)); return { ...K, posa: (n, art, m, h) => K.drets(n, art, m, alt(h)) }; };
  // 2 · la sala de les xemeneies: rajola roja bruta de sutge, forns redons amb la boca encesa, xemeneies altes i muntons de cendra
  TDB_FONS.xemeneies = world => {
    const K = kit(world, 802), { lines, rnd, f, pick, vx, vy, vw, vh } = K;
    let raj = ""; for (let j = 0; j < Math.ceil(vh / 62) + 5; j++) raj += `M${vx - 200} ${vy - 120 + j * 62}h${vw + 400}`; let jun = ""; for (let j = 0; j < Math.ceil(vh / 62) + 4; j++) for (let i = 0; i < Math.ceil(vw / 132) + 3; i++) jun += `M${vx - 200 + i * 132 + (j % 2) * 66} ${vy - 120 + j * 62}v62`;
    const xem = () => { const h = 190 + rnd() * 50, c = pick(["#7a3a2c", "#6a3428", "#844434"]); return `${TDB_OMB(74, 18)}<path d="M-52 8L-34 ${f(-h)}H34L52 8Q0 24 -52 8Z" fill="${c}"/><path d="M12 14L10 ${f(-h)}H34L52 8Q34 14 12 14Z" fill="#000" opacity="0.28"/><g stroke="#3a1a14" stroke-width="3" opacity="0.7">${Array.from({ length: 8 }, (_, i) => { const t = (i + 1) / 9, w = 50 - t * 16; return `<path d="M${f(-w)} ${f(8 - (h + 8) * t)}H${f(w)}"/>`; }).join("")}</g><path d="M-40 ${f(-h - 14)}H40V${f(-h + 4)}H-40Z" fill="#4a2820"/><ellipse cy="${f(-h - 14)}" rx="40" ry="9" fill="#1c1012"/><path d="M-22 10V-22Q-22 -44 0 -44T22 -22V10Q0 16 -22 10Z" fill="#1a0a08"/><path class="fj-boca" d="M-16 9V-20Q-16 -36 0 -36T16 -20V9Q0 13 -16 9Z" fill="#ff7a2a"/><path d="M-9 9Q-10 -8 0 -22Q10 -8 9 9Z" fill="#ffd25a"/>`; };
    const munt = () => `${TDB_OMB(56, 14)}<path d="M-58 8Q-40 -10 -26 -28Q-6 -46 14 -30Q34 -16 58 8Q0 20 -58 8Z" fill="#8a8088"/><path d="M-26 -28Q-6 -46 14 -30Q6 -18 -6 -20Q-18 -16 -26 -28Z" fill="#b4aab0"/>${rnd() < 0.5 ? `<path d="M20 -22L44 -66" stroke="#6a4a30" stroke-width="6"/><path d="M36 -62L56 -76L58 -52Z" fill="#8a8494"/>` : ""}`;
    const tub = () => `${TDB_OMB(66, 10)}<path d="M-64 -12H-20V-58H28" stroke="#4a2c18" stroke-width="24" fill="none" stroke-linejoin="round"/><path d="M-64 -12H-20V-58H28" stroke="#a8642e" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M-64 -16H-25V-62H28" stroke="#e0a050" stroke-width="3" fill="none"/><path d="M22 -72V-44H34V-72ZM-66 -26V2H-54V-26Z" fill="#6a4020"/>`;
    return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#4a2a26"/>${K.plaques(26, ["#54302a", "#3e2320", "#5a342c"], [130, 200], [46, 70], 'opacity="0.8"')}<path d="${raj}${jun}" stroke="#2c1614" stroke-width="5" fill="none" opacity="0.75"/>${K.plaques(20, ["#8a8088", "#6e646c"], [70, 150], [24, 44], 'opacity="0.35"')}
      ${lines(118, 'stroke="#000" opacity="0.35" transform="translate(5 10)"')}${lines(106, 'stroke="#241312"')}${lines(90, 'stroke="#7a7078"')}${lines(66, 'stroke="#8c828a"')}${lines(40, 'stroke="#9a9098" opacity="0.6"')}${lines(6, 'stroke="#b8aeb4" stroke-dasharray="3 30" stroke-linecap="round"')}
      ${K.posa(15, xem, 96, 215)}${K.posa(18, munt, 62, 44)}${K.posa(11, tub, 66, 66)}${K.paret("#6a4038", "#2c1816", "#140a0a", true)}`;
  };
  // 2 · les dunes de cendra: quasi sense llum. Ones grises, el que queda mig soterrat, i els fanals que algú va anar deixant per a no perdre's
  TDB_FONS.dunescendra = world => {
    const K = kit(world, 902), { lines, rnd, f, pick, vx, vy, vw, vh, spot } = K;
    const duna = (x, y) => { const w = 220 + rnd() * 240, h = 44 + rnd() * 34; return `<path d="M${f(x - w)} ${f(y)}Q${f(x - w * 0.4)} ${f(y - h * 1.7)} ${f(x + w * 0.15)} ${f(y - h)}Q${f(x + w * 0.6)} ${f(y - h * 0.4)} ${f(x + w)} ${f(y)}Q${f(x)} ${f(y + h * 0.5)} ${f(x - w)} ${f(y)}Z" fill="${pick(["#5e5a6a", "#565262", "#666272"])}"/><path d="M${f(x + w * 0.15)} ${f(y - h)}Q${f(x + w * 0.02)} ${f(y - h * 0.2)} ${f(x + w * 0.3)} ${f(y + h * 0.14)}Q${f(x + w * 0.7)} ${f(y + h * 0.1)} ${f(x + w)} ${f(y)}Q${f(x + w * 0.6)} ${f(y - h * 0.4)} ${f(x + w * 0.15)} ${f(y - h)}Z" fill="#3c3848"/>`; };
    const D = []; for (let j = 0; j < 13; j++) for (let i = 0; i < 9; i++) D.push([vx - 160 + i * vw / 7.4 + (j % 2) * 190 + rnd() * 90, vy + j * vh / 11 + rnd() * 50]);
    const ones = Array.from({ length: 70 }, () => { const x = vx + rnd() * vw, y = vy + rnd() * vh, w = 50 + rnd() * 70; return `M${f(x)} ${f(y)}q${f(w * 0.25)} -9 ${f(w * 0.5)} 0t${f(w * 0.5)} 0`; }).join("");
    const fanal = () => `${TDB_OMB(20, 6)}<path d="M-4 5L-1 -78H5L4 5Z" fill="#4a3a34"/><path d="M2 -76H26V-68" stroke="#4a3a34" stroke-width="5" fill="none"/><path d="M15 -68H37L34 -40H18Z" fill="#6a5040"/><path class="fj-fanal" d="M19 -64H33L31 -44H21Z" fill="#ffd27a"/><path d="M13 -68L26 -78L39 -68Z" fill="#6a5040"/>`;
    const branca = () => { const s = rnd() < 0.5 ? -1 : 1; return `<ellipse cx="4" cy="4" rx="38" ry="9" fill="#000" opacity="0.3"/><path d="M-6 6L${-4 * s} -50L${-22 * s} -78M${-4 * s} -44L${20 * s} -70L${18 * s} -92M${8 * s} -58L${34 * s} -60" stroke="#26222c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-34 8Q-10 -10 10 -6T38 8Q0 16 -34 8Z" fill="#6e6a7a"/>`; };
    const tanca = () => `<path d="M-58 4L-54 -42M-20 6L-22 -36M18 6L22 -30M54 6L62 -20" stroke="#5a4a40" stroke-width="9" stroke-linecap="round"/><path d="M-62 -30L66 -12M-60 -14L30 -4" stroke="#6e5a4c" stroke-width="6" stroke-linecap="round"/><path d="M-70 10Q-30 -8 4 0T72 10Q0 20 -70 10Z" fill="#666272"/>`;
    const brot = () => `<path d="M0 4V-14" stroke="#5a8a58" stroke-width="5"/><path d="M0 -8Q-15 -8 -17 -21Q-2 -22 0 -8M0 -11Q13 -11 16 -24Q1 -25 0 -11" fill="#7ab87a"/>`;
    return `<rect x="-4000" y="-3000" width="10000" height="8000" fill="#4e4a5a"/>${D.map(([x, y]) => duna(x, y)).join("")}<path d="${ones}" stroke="#7a7688" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.6"/>
      ${lines(120, 'stroke="#000" opacity="0.22" transform="translate(4 9)"')}${lines(106, 'stroke="#35313f"')}${lines(88, 'stroke="#7a7486"')}${lines(58, 'stroke="#878194" opacity="0.8"')}${lines(9, 'stroke="#5e586a" stroke-dasharray="11 34" stroke-linecap="round" transform="translate(-9 0)"')}${lines(9, 'stroke="#5e586a" stroke-dasharray="11 34" stroke-dashoffset="22" stroke-linecap="round" transform="translate(10 4)"')}
      ${K.posa(13, fanal, 44, 90)}${K.posa(17, branca, 56, 88)}${K.posa(9, tanca, 74, 40)}${K.posa(12, brot, 28, 20)}`;
  };
  if (typeof TDB_LLUMS !== "undefined") Object.assign(TDB_LLUMS, {
    802: { cami: 106, fosc: 0.5, to: "16,6,8", decorat: [{ q: ".fj-boca", r: 420, f: 0.75, c: "255,130,56" }] }, // les boques dels forns
    902: { cami: 106, fosc: 0.62, to: "8,6,20", decorat: [{ q: ".fj-fanal", r: 400, f: 0.85, c: "255,196,116" }] }, // només els fanals
  });
}
