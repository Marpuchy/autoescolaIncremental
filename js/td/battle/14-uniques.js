// ===== ESTUDI: COMBAT · les criatures Úniques (regals del correu: la Granoteta reina i el Tió) =====
// (un tros de js/td/battle/: l'ordre dels <script> importa; va després de 13-mh-noves.js). Els dibuixos, a
// js/td/art/12-uniques.js; les dades, a TD_DEFENDERS (uniq: true); els gestos i els efectes, a td/14-uniques.css.
// (22/12) El tir té tres temps: agafar impuls, soltar i arribar. El que vola el porta tdbUqTick fotograma a fotograma (no
// <animateMotion>): seguix la distracció, es para amb la pausa i va a la velocitat del combat.

const tdbUqSpd = () => Math.max(1, tdb.speed || 1);
// un gest del cos: la classe, amb la durada segons la velocitat del combat (--uqs). En acabar es lleva: si es quedara posada,
// taparia el gest següent (el decret tapava el del ceptre) i les animacions de repòs
const TD_UQ_ACTS = { nit: 1.5, cast: 0.62, decret: 1.02, kick: 0.72, pop: 0.15, caga: 1.92 };
function tdbUqAct(t, cls, ...remove) {
  if (!t.svg) return;
  t.svg.style.setProperty("--uqs", (1 / tdbUqSpd()).toFixed(2)); tdbRestart(t.svg, cls, ...remove);
  const A = t.uqActs ||= {}, n = A[cls] = (A[cls] || 0) + 1, svg = t.svg;
  tdbLater(TD_UQ_ACTS[cls], () => { if (A[cls] === n) svg.classList.remove(cls); });
}
// es gira cap on llança (el dibuix mira a la dreta; prop de la vertical es queda com estava)
function tdbUqTurn(t, e) {
  if (t.uqStill > tdb.time) return; // (mentre fa el «Caga tió» no es gira)
  const dx = tdbS(...tdbPos(e))[0] - tdbS(...tdbTPos(t))[0];
  if (Math.abs(dx) <= 30 || !t.svg || t.svg.classList.contains("left") === dx < 0) return;
  t.svg.style.setProperty("--uqs", (1 / tdbUqSpd()).toFixed(2)); t.svg.classList.toggle("left", dx < 0); t.throwAt = null; // (les peces han canviat de costat)
}
// un objecte que vola: from i to són funcions (el punt pot moure's); arc: l'alçada de la corba (− per baix); spin: voltes/s
function tdbUqFly(o) {
  const g = tdbSeen() ? el("g", { class: "uq-fly" }, $("tdb-fx")) : null;
  if (g) g.innerHTML = o.art;
  (tdb.uqFly ||= []).push({ arc: 40, spin: 0, scale: 1, k: 0, tr: 0, ...o, el: g, a: o.from() });
}
function tdbUqTick(dt) {
  if (tdb.uqFly?.length) {
    const done = [];
    for (const F of tdb.uqFly) {
      F.k = Math.min(1, F.k + dt / F.dur);
      const k = F.ease ? F.ease(F.k) : F.k, [x0, y0] = F.a, [x1, y1] = F.to(), x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * F.arc;
      if (F.el) {
        F.rot = F.face ? Math.atan2(y - (F.py ?? y0), x - (F.px ?? x0)) * 180 / Math.PI : (F.rot || 0) + F.spin * 360 * dt; // (face: mira cap on va)
        F.px = x; F.py = y;
        F.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${F.rot.toFixed(0)}) scale(${F.scale})`);
        if (F.trail && (F.tr -= dt) <= 0) { F.tr = 0.03 * tdbUqSpd(); const n = F.n = (F.n || 0) + 1; // el rastre: gotes i espurnes d'or
          tdbUqBit(`<circle class="uq-tr" cx="${(x + (n % 3 - 1) * 5).toFixed(0)}" cy="${(y + (n % 2 ? 5 : -5)).toFixed(0)}" r="${n % 3 ? 3 : 4.2}" fill="${F.trail[n % F.trail.length]}"/>`, 480); }
      }
      if (F.k >= 1) done.push(F);
    }
    if (done.length) { tdb.uqFly = tdb.uqFly.filter(F => F.k < 1); for (const F of done) { F.el?.remove(); F.end?.(); } }
  }
  if (tdb.uqCrowns?.length) tdb.uqCrowns = tdb.uqCrowns.filter(([o, g]) => { if (o.buff && tdb.towers[o.slot] === o) return true; g.classList.add("out"); setTimeout(() => g.remove(), 350); return false; });
}
// un tros d'efecte curt (sense res si no es mira el combat)
function tdbUqBit(html, ms, layer = "tdb-fx") {
  if (!tdbSeen()) return null;
  const g = el("g", { class: "uq-fx" }, $(layer)); g.style.setProperty("--uqs", (1 / tdbUqSpd()).toFixed(2)); g.innerHTML = html;
  setTimeout(() => g.remove(), ms / tdbUqSpd() + 60); return g;
}
const tdbUqAt = (x, y, html) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${html}</g>`;
// trossets que ixen disparats i cauen (--x, --y: fins on; --r: quant giren)
const tdbUqFling = (n, R, piece, up = 0.7) => Array.from({ length: n }, (_, i) => { const a = (i + Math.random() * 0.7) / n * Math.PI * 2, d = R * (0.5 + Math.random() * 0.5);
  return `<g class="uq-fling" style="--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d * 0.6 - R * up * 0.5).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg">${piece(i)}</g>`; }).join("");
// la distracció on arriba: la triada o, si ha caigut pel camí, la més pròxima al lloc
function tdbUqLand(e, last, R = 110) {
  if (e.hp > 0) return e;
  return tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)).map(o => [o, Math.hypot(tdbHead(o)[0] - last[0], tdbHead(o)[1] - last[1])]).filter(q => q[1] <= R).sort((a, b) => a[1] - b[1])[0]?.[0] || null;
}
const tdbUqAim = e => { let last = tdbHead(e); return () => (e.hp > 0 ? last = tdbHead(e) : last); }; // (seguix la distracció; si cau, es queda on era)

// ---- els efectes
// la corona d'aigua: l'esquitx de la gota, que puja en cinc puntes
const tdbUqSplash = (x, y) => tdbUqBit(tdbUqAt(x, y, `<ellipse class="uq-ring" rx="34" ry="13" cy="12" fill="none" stroke="#7fe3ff" stroke-width="3"/>
  <path class="uq-wcrown" d="M-24 14 L-32 -14 L-15 0 L-13 -26 L0 -4 L13 -26 L15 0 L32 -14 L24 14 Q0 22 -24 14 Z" fill="#35b8f0" fill-opacity="0.75" stroke="#d8f8ff" stroke-width="2" stroke-linejoin="round"/>
  ${tdbUqFling(8, 46, i => `<path d="M0 -5 C-3 -1 -3 3 0 4 C3 3 3 -1 0 -5 Z" fill="${i % 3 ? "#7fe3ff" : "#ffe28a"}"/>`, 1)}`), 700);
// el regal que s'obri: la tapa vola, ixen serpentines, estreles i confeti
const TD_UQ_GIFT = [["#ef4048", "#ffd45a"], ["#38c468", "#fff1d0"], ["#5a96ff", "#fff"]];
function tdbUqGiftBurst(x, y, r, c = 0, few = false) {
  const [col, rib] = TD_UQ_GIFT[c], P = ["#ff4a4a", "#ffc23f", "#4ae08a", "#4ab8ff", "#ff9fd0", "#fff"];
  tdbUqBit(tdbUqAt(x, y, `<ellipse class="uq-ring" rx="${r.toFixed(0)}" ry="${(r * 0.5).toFixed(0)}" fill="${col}" fill-opacity="0.12" stroke="${rib}" stroke-width="3"/>
    <circle class="uq-flash" r="22" fill="#fff6c8"/><g class="uq-lid"><g transform="scale(1.5)">${TD_ART.tio.lid(col, rib)}</g></g>
    ${tdbUqFling(few ? 9 : 15, r, i => i % 5 === 4 ? `<path d="M0 -6 Q0 0 6 0 Q0 0 0 6 Q0 0 -6 0 Q0 0 0 -6 Z" fill="#ffe28a"/>`
      : i % 5 === 3 ? `<path d="M-8 0 q3 -5 5 0 t5 0 t5 0" fill="none" stroke="${P[i % 6]}" stroke-width="2.2" stroke-linecap="round"/>` : `<rect x="-3.5" y="-2" width="7" height="4" rx="1" fill="${P[i % 6]}"/>`)}`), 950);
}
// El regal del Tió: esclata en confeti i fa mal al voltant (giftBlast; des de tdbHit)
function tdbUqGiftHit(p, e, dmg) {
  const D = TD_DEFENDERS[p.t.id].giftBlast, [ex, ey] = tdbPos(e), [sx, sy] = tdbS(ex, ey - e.size * 0.4);
  tdbUqGiftBurst(sx, sy, tdbS(ex + D.radius, ey)[0] - tdbS(ex, ey)[0], p.part === "r" ? 1 : 0);
  for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.def.pile && tdbDistTo(o, ex, ey) <= D.radius) tdbDamage(o, dmg * D.k, p.t);
}

// el que llança el ceptre (l'ordre, el de TD_ART.granreina.cast): colors, corba, voltes i què passa on arriba
const TDB_UQ_CAST = [
  { c: "#7fe3ff", trail: ["#7fe3ff", "#c8f6ff", "#35b8f0"], arc: 26, spin: 0, hit: tdbUqSplash },
  // la flor s'obri: una corona de pètals grans i pètals que volen
  { c: "#ffb6d9", trail: ["#ffb6d9", "#f57fb8", "#fff"], arc: 58, spin: 1.1, hit: (x, y) => tdbUqBit(tdbUqAt(x, y, `<g class="uq-bloom">${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) =>
    `<path transform="rotate(${a})" d="M0 -4 C-11 -14 -9 -30 0 -40 C9 -30 11 -14 0 -4 Z" fill="${i % 2 ? "#f57fb8" : "#ffb6d9"}" stroke="#ffe0f0" stroke-width="1.4"/>`).join("")}<circle r="8" fill="#ffc84a"/></g>
    ${tdbUqFling(9, 54, i => `<path d="M0 6 C-5 2 -4 -5 0 -8 C4 -5 5 2 0 6 Z" fill="${["#f57fb8", "#ffb6d9", "#ffe0f0"][i % 3]}"/>`, 1)}`), 950) },
  // la coroneta: un esclat d'or amb estreles
  { c: "#ffe28a", trail: ["#ffe28a", "#ffc23f", "#fffbe0"], arc: 74, spin: 1.4, hit: (x, y) => tdbUqBit(tdbUqAt(x, y, `<ellipse class="uq-ring" rx="40" ry="40" fill="#ffc23f" fill-opacity="0.18" stroke="#ffe28a" stroke-width="3"/>
    <g class="uq-beams">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M-4 -12 L0 -46 L4 -12 Z" fill="#ffe28a"/>`).join("")}</g>
    ${tdbUqFling(10, 58, i => i % 3 ? `<path d="M0 -7 Q0 0 7 0 Q0 0 0 7 Q0 0 -7 0 Q0 0 0 -7 Z" fill="${i % 2 ? "#ffe28a" : "#fffbe0"}"/>` : `<circle r="3" fill="#ff9fd0"/>`, 1)}`), 950) },
];

// ---- els tirs (des de tdbFire0: uqShot). El mal, per tdbHit, com qualsevol projectil
const TDB_UQ_SHOT = {
  // Granoteta reina: apunta amb el ceptre com una vareta i de la gota ixen, per torns, una gota d'aigua, una flor de lotus i
  // una coroneta d'or (fan el mateix mal; canvia el que es veu)
  ceptre(t, e) {
    const d = TD_DEFENDERS[t.id], aim = tdbUqAim(e), mine = () => tdb && !tdb.over && tdb.towers[t.slot] === t;
    // la punta del ceptre: dret (dx 35, dy −45) o apuntant (el braç girat, com a uq-point)
    const tip = (dx, dy) => { const [x, y] = tdbS(...tdbTPos(t)); return [x + (t.svg?.classList.contains("left") ? -1 : 1) * dx, y + dy - (t.alt || 0)]; };
    const k = t.uqCast = ((t.uqCast ?? -1) + 1) % 3;
    const land = () => { const o = tdbUqLand(e, aim()); TDB_UQ_CAST[k].hit(...(o ? tdbHead(o) : aim())); if (o) tdbHit({ t, d, dmg: t.stats.dmg, part: "l" }, o); };
    tdbUqTurn(t, e);
    if (t.uqBusy > tdb.time) { // (mentre fa el decret no apunta: en pegar el colp, de la gota ix un raig)
      tdbLater(t.uqBusy - tdb.time, () => { if (mine()) { tdbBolt(tip(35, -45), aim(), "#ffe28a"); land(); } });
      return;
    }
    tdbUqAct(t, "cast", "decret");
    tdbLater(Math.min(0.2, 0.3 / t.stats.rate), () => {
      if (!mine()) return;
      const from = tip(53, -31), [tx, ty] = aim(), D = Math.hypot(tx - from[0], ty - from[1]), S = TDB_UQ_CAST[k];
      tdbUqBit(tdbUqAt(...from, `<circle class="uq-flash" r="20" fill="${S.c}"/><ellipse class="uq-ring" rx="24" ry="24" fill="none" stroke="#fff" stroke-width="2.5"/>`), 480);
      // la gota va de punta (es gira cap on vola); la flor i la corona, donant voltes
      tdbUqFly({ art: TD_ART.granreina.cast[k], from: () => from, to: aim, dur: Math.min(0.5, 0.18 + D / 1000), arc: S.arc, spin: S.spin, face: k === 0, trail: S.trail, end: land });
    });
  },
  // Estrella dels Reis: carrega la llum i un raig cau del cel damunt de la més forta de l'abast (i un poc a les del costat)
  estel(t, e) {
    tdbUqAct(t, "cast");
    tdbLater(Math.min(0.2, 0.3 / t.stats.rate), () => { if (!tdb || tdb.over || tdb.towers[t.slot] !== t) return;
      const o = tdbUqStrongest(tdbInRange(t)) || (e.hp > 0 ? e : null); if (o) tdbUqRay(t, o, t.stats.dmg); });
  },
  // Tió: alça el cul, pega un colp i el regal del costat ix botant
  regal(t, e, part) {
    const d = TD_DEFENDERS[t.id], art = part === "r" ? TD_ART[t.id].projR : TD_ART[t.id].proj, wind = Math.min(0.2, 0.3 / t.stats.rate);
    tdbUqTurn(t, e); tdbUqAct(t, "kick", "pop");
    tdbLater(wind, () => {
      if (!tdb || tdb.over || tdb.towers[t.slot] !== t) return;
      const at = tdbS(...tdbThrowFrom(t, part)), aim = tdbUqAim(e), D = Math.hypot(aim()[0] - at[0], aim()[1] - at[1]);
      tdbPartOut(t, part);
      tdbUqBit(tdbUqAt(at[0], at[1] + 6, `<g class="uq-dust">${[[-12, 5], [0, 6.5], [12, 5]].map(([x, r]) => `<ellipse cx="${x}" cy="0" rx="${r * 1.3}" ry="${r * 0.7}" fill="#e8f0ff" opacity="0.55"/>`).join("")}</g>`), 420);
      tdbUqFly({ art, from: () => at, to: aim, dur: Math.min(0.55, 0.26 + D / 1100), arc: 60 + D * 0.12, spin: 1.8, scale: 1.05, end: () => { const o = tdbUqLand(e, aim()); if (o) tdbHit({ t, d, dmg: t.stats.dmg, part }, o); else tdbUqGiftBurst(...aim(), 40, part === "r" ? 1 : 0, true);
        if (d.giftStar && tdb.towers[t.slot] === t) { const q = tdbUqStrongest(tdbInRange(t)); if (q) tdbUqRay(t, q, t.stats.dmg * d.giftStar); } } }); // (Tió dels Reis: el regal porta un estel)
    });
  },
};

// la distracció amb més vida d'una llista (la que tria l'estel)
const tdbUqStrongest = L => L.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)).sort((a, b) => b.hp - a.hp)[0] || null;
// el raig de llum: baixa del cel i, a terra, un estel que s'obri
function tdbUqRay(t, e, dmg, big = false) {
  const S = TD_DEFENDERS[t.id].star, [wx, wy] = tdbPos(e), [x, y] = tdbS(wx, wy), w = big ? 17 : 12;
  tdbUqBit(tdbUqAt(x, y, `<g class="uq-ray"><path d="M${-w * 0.5} -760H${w * 0.5}L${w * 1.5} 0H${-w * 1.5}Z" fill="#ffe27a" opacity="0.4"/><path d="M${-w * 0.2} -760H${w * 0.2}L${w * 0.6} 0H${-w * 0.6}Z" fill="#fffbe6"/></g>
    <ellipse class="uq-ring" rx="${w * 3.6}" ry="${w * 1.7}" fill="#ffe27a" fill-opacity="0.2" stroke="#fff3b8" stroke-width="3"/><g transform="translate(0 ${(-e.size * 0.4).toFixed(0)})"><g class="uq-beams">${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<path transform="rotate(${a})" d="M-4 -6L0 ${i % 2 ? -26 : -44}L4 -6Z" fill="${i % 2 ? "#ffd65a" : "#fff3b8"}"/>`).join("")}</g></g>
    ${tdbUqFling(big ? 7 : 5, 50, i => `<path d="M0 -6Q0 0 6 0Q0 0 0 6Q0 0 -6 0Q0 0 0 -6Z" fill="${["#ffe27a", "#fff", "#c9a6ff"][i % 3]}"/>`, 1)}`), 760);
  if (S.radius) for (const o of tdb.enemies) if (o !== e && o.hp > 0 && !o.def.pile && tdbDistTo(o, wx, wy) <= S.radius) tdbDamage(o, dmg * S.k, t);
  tdbDamage(e, dmg, t, big);
}
// n raigs per tot el mapa, un darrere de l'altre, començant per les més fortes
function tdbUqNight(t, n, dmg, wait = 0.35) {
  for (let i = 0; i < n; i++) tdbLater(wait + i * 0.13, () => { if (!tdb || tdb.over || tdb.towers[t.slot] !== t) return;
    const L = tdb.enemies.filter(o => o.hp > 0 && !o.def.pile && tdbVisible(o)).sort((a, b) => b.hp - a.hp); if (L.length) tdbUqRay(t, L[i % Math.min(L.length, n)], dmg, true); });
}
Object.assign(TD_SPECIAL_FX, {
  // Estrella dels Reis: «Nit d'estels»
  nitestels: (t, s, target, ab) => { const [x, y] = tdbMtTop(t); tdbUqAct(t, "nit", "cast"); tdbNumber(x, y - 60, "🌟 nit d'estels!", "#ffe27a", true); tdbUqNight(t, s.n, t.stats.dmg * s.mult * ab); },
  // Tió dels Reis: «Nit de Reis»: caga regals, i del cel cauen raigs
  nitreis: (t, s, target, ab) => { TD_SPECIAL_FX.cagatio(t, { ...s, say: "👑 nit de Reis!" }, target, ab); tdbUqNight(t, s.rays, t.stats.dmg * s.mult * ab, 0.7); },
  // Granoteta reina: «Decret reial». S'arrupix, alça el ceptre i pega un colp a terra: una ona d'or recorre el mapa i a cada
  // criatura li cau una coroneta, que porta posada mentre li dura la millora de dany
  decret: (t, s, target, ab) => {
    const [x, y] = tdbS(...tdbTPos(t));
    tdbUqAct(t, "decret", "cast"); t.uqBusy = tdb.time + 0.43;
    tdbNumber(x, y - 150, "👑 decret reial!", "#ffc23f", true);
    tdbLater(0.42, () => {
      if (!tdb || tdb.over || tdb.towers[t.slot] !== t) return;
      tdbUqBit(tdbUqAt(x, y + 34, [0, 1, 2].map(i => `<ellipse class="uq-wave" style="animation-delay:calc(${i * 0.12}s * var(--uqs, 1))" rx="620" ry="260" fill="${i ? "none" : "#ffc23f"}" fill-opacity="0.07" stroke="${["#ffe28a", "#ffc23f", "#7fe3ff"][i]}" stroke-width="${7 - i * 2}"/>`).join("")), 1300, "tdb-lines");
      tdbUqBit(tdbUqAt(x, y - 20, `<g class="uq-beams">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M-5 -46 L0 -118 L5 -46 Z" fill="#ffe28a" opacity="${i % 2 ? 0.35 : 0.6}"/>`).join("")}</g>
        ${tdbUqFling(12, 95, i => `<path d="M0 6 C-5 2 -4 -5 0 -8 C4 -5 5 2 0 6 Z" fill="${["#f57fb8", "#ffb6d9", "#ffe28a"][i % 3]}"/>`, 1)}`), 1000);
      for (const o of Object.values(tdb.towers)) {
        const [ox, oy] = tdbS(...tdbTPos(o)), far = Math.min(0.5, Math.hypot(ox - x, oy - y) / 1400); // (l'ona hi arriba segons la distància)
        o.buff = { kind: "dany", left: s.dur * Math.min(1.5, ab) }; tdbApplyBuff(o);
        if (o === t || !tdbSeen()) continue;
        tdbLater(far, () => { if (!o.el || !o.buff || tdb.towers[o.slot] !== o) return;
          o.el.querySelector(".uq-crownlet")?.remove();
          const g = el("g", { class: "uq-crownlet" }, o.el); g.innerHTML = `<g transform="translate(0 ${-80 - (o.alt || 0)}) scale(0.95)">${TD_ART.granreina.crown}</g>`;
          (tdb.uqCrowns ||= []).push([o, g]); });
      }
    });
  },
  // Tió: «Caga tió». Fa força (roig i suant), alça la manta i caga regals pel cul (el final del tronc, .butt): cada un li dona
  // una sacsejada, volen en arc fins a les distraccions de l'abast i s'obrin. I dona maná
  cagatio: (t, s, target, ab) => {
    const pool = tdbInRange(t).filter(o => !o.def.pile), [x, y] = tdbMtTop(t);
    if (target) tdbUqTurn(t, target);
    tdbUqAct(t, "caga", "kick"); t.uqStill = tdb.time + 1.9;
    tdbNumber(x, y - 70, s.say || "🎁 caga tió!", "#ff6a5a", true);
    tdb.mana += s.mana; tdbNumber(x, y - 40, `+${s.mana} maná`, "#e8c070");
    if (!pool.length) return;
    const A = TD_ART.tio, arts = [A.proj, A.projR, A.projB], D = TD_DEFENDERS.tio.giftBlast;
    for (let i = 0; i < s.n; i++) {
      tdbLater(0.55 + i * 0.15, () => {
        if (!tdb || tdb.over || tdb.towers[t.slot] !== t) return;
        let e = pool[i % pool.length]; // (si ja ha caigut mentre feia força, a una altra de l'abast)
        if (e.hp <= 0) { const live = tdbInRange(t).filter(o => o.hp > 0 && !o.def.pile); e = live[i % live.length]; }
        if (!e) return;
        const at = tdbS(...tdbThrowFrom(t, "c", ".butt")), dir = t.svg?.classList.contains("left") ? -1 : 1, aim = tdbUqAim(e);
        tdbUqAct(t, "pop");
        tdbUqBit(tdbUqAt(...at, `<g transform="scale(${dir} 1)"><g class="uq-puff">${[[4, 0, 9], [13, -6, 7], [13, 6, 6], [22, 0, 5]].map(([dx, dy, r]) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="#f4e8d2" opacity="0.8"/>`).join("")}</g></g>`), 520);
        tdbUqFly({ art: arts[i % 3], from: () => at, to: aim, dur: 0.62, arc: 90 + (i % 4) * 22, spin: dir * 1.6, scale: 1.4, trail: ["#ffe28a"], end: () => {
          const o0 = tdbUqLand(e, aim()); if (!o0) { tdbUqGiftBurst(...aim(), 40, i % 3, true); return; }
          const [wx, wy] = tdbPos(o0);
          tdbUqGiftBurst(...tdbS(wx, wy - o0.size * 0.4), tdbS(wx + D.radius, wy)[0] - tdbS(wx, wy)[0], i % 3, true);
          for (const o of tdb.enemies) if (o.hp > 0 && !o.def.pile && tdbDistTo(o, wx, wy) <= D.radius) tdbDamage(o, t.stats.dmg * s.mult * (o === o0 ? 1 : D.k), t, true);
        } });
      });
    }
  },
});
