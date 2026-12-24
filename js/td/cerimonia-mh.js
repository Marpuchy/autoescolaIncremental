// ===== ESTUDI: CERIMÒNIES · les Matrícules de la Glacera, cada una a la seua manera (Marc, 24/12) =====
// Les huit natives es munten en fusionar-les (TD_MUNTES, com les mítiques de cerimonia.js) i les huit de la Metròpoli, en rebre la Gemma
// d'aurora (TD_MUNTES_BOR). Cada funció rep on es dibuixa i el grup amb el dibuix acabat, i torna quant tarda (ms).
const TD_MUNTES_BOR = {};
const tdMhQ = (g, s) => [...g.querySelectorAll(s)];
const tdMhRest = (p, no = ".rune") => [...p.children].filter(n => !["defs", "style", "clipPath"].includes(n.tagName) && !n.matches(no)); // el que no és una peça amb nom
// apareix: es mou per les posicions T (un text o [text, moment]) i, al principi, es fa visible (sense tocar l'opacitat que ja té el dibuix)
function tdMhV(n, x, y, T, at, d, e = "ease-out", fade = 180) {
  if (!n) return; if (Array.isArray(n)) { n.forEach(m => tdMhV(m, x, y, T, at, d, e, fade)); return; }
  tdMuA(n, x, y, [{ opacity: 0, offset: 0 }], at, fade, "linear");
  if (T) tdMuA(n, x, y, T.map(t => Array.isArray(t) ? { transform: t[0], offset: t[1] } : { transform: t }), at, d, e);
}
const tdMhMou = (n, x, y, T, at, d, e = "ease-in-out") => n && tdMuA(n, x, y, T.map(t => ({ transform: t })), at, d, e, "none"); // (un gest, i es queda com estava)
const tdMhFora = (n, at, d = 400) => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: d, delay: at, fill: "forwards" });
const tdMhLinia = (d, c = "#fff", w = 1.6) => `<path pathLength="1" stroke-dasharray="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tdMhTraça = (n, at, d) => { n.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: d, delay: at, fill: "both", easing: "ease-out" }); n.animate([{ opacity: 0, offset: 0 }], { duration: 1, delay: at, fill: "both" }); };
// on està una peça, en coordenades del dibuix
const tdMhCaixa = (svg, n) => { const m = svg.getScreenCTM().inverse(), b = n.getBoundingClientRect(), y = b.top * m.d + m.f; return { x: (b.left + b.width / 2) * m.a + m.e, y: y + b.height * m.d / 2, dalt: y, baix: y + b.height * m.d, h: b.height * m.d }; };
// trossets que ixen disparats des d'un punt i cauen
function tdMhEsclat(svg, x, y, at, { n = 10, c = ["#fff", "#c8f0ff"], r = 40, s = 3 } = {}) {
  const G = tdMuG(svg, Array.from({ length: n }, (_, i) => `<g><path d="M0 ${-s} L${s * 0.9} ${s * 0.5} L${-s * 0.7} ${s * 0.8} Z" fill="${c[i % c.length]}"/></g>`).join(""));
  [...G.children].forEach((g, i) => { const a = i / n * 6.283 + 0.4, k = r * (0.6 + (i * 37 % 50) / 100), X = Math.cos(a) * k, Y = Math.sin(a) * k * 0.8 - 8;
    g.animate([{ transform: `translate(${x}px, ${y}px)`, opacity: 0 }, { transform: `translate(${x}px, ${y}px) scale(1.4)`, opacity: 1, offset: 0.05 }, { transform: `translate(${x + X}px, ${y + Y}px) rotate(${i * 70}deg)`, opacity: 1, offset: 0.55 }, { transform: `translate(${x + X * 1.25}px, ${y + Y + 24}px) rotate(${i * 120}deg) scale(0.4)`, opacity: 0 }], { duration: 750, delay: at, easing: "ease-out", fill: "both" }); });
}
// un bloc de gel fet de trossos que tapa el dibuix: [grup, x, y] de cada un
function tdMhBloc(svg, X, Y, cols, op = 0.93) {
  const m = X.length - 1, k = Y.length - 1, pt = (i, j) => [X[i] + (i > 0 && i < m ? ((i * 7 + j * 5) % 9) - 4 : 0), Y[j] + (j > 0 && j < k ? ((i * 5 + j * 3) % 9) - 4 : 0)], T = [];
  for (let j = 0; j < k; j++) for (let i = 0; i < m; i++) T.push([pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]);
  const G = tdMuG(svg, T.map((q, i) => `<g><path d="M${q.map(p => p.join(" ")).join(" L")} Z" fill="${cols[(i * 5 + (i / m | 0)) % cols.length]}" fill-opacity="${op}" stroke="#f0fcff" stroke-width="1" stroke-linejoin="round"/></g>`).join(""));
  return { G, L: [...G.children].map((g, i) => [g, (T[i][0][0] + T[i][2][0]) / 2, (T[i][0][1] + T[i][2][1]) / 2]) };
}

Object.assign(TD_MUNTES, {
  // Guineu de l'aurora: s'encenen les estreles, s'unixen en una constel·lació, la nit l'ompli i les cues s'obrin d'una en una
  guineuaurora(svg, g) {
    const P = [[40, 19], [53, 37], [67, 37], [80, 19], [88, 55], [60, 73], [32, 55], [48, 79], [73, 79], [41, 91], [60, 89], [79, 91]], L = [[0, 1, 2, 3, 4, 5, 6, 0], [5, 7, 9], [5, 8, 11], [7, 10, 8]];
    const W = tdMuG(svg, `<g>${L.map(l => tdMhLinia("M" + l.map(i => P[i].join(" ")).join(" L"), "#c8b8ff", 1.5)).join("")}</g>${P.map(([x, y], i) => `<g><path transform="translate(${x} ${y}) scale(${i % 3 ? 1 : 1.4})" d="M0 -4.5 L1.1 -1.1 L4.5 0 L1.1 1.1 L0 4.5 L-1.1 1.1 L-4.5 0 L-1.1 -1.1 Z" fill="#fff"/></g>`).join("")}`), [lin, ...est] = W.children;
    est.forEach((n, i) => tdMhV(n, ...P[i], ["scale(0) rotate(-90deg)", ["scale(1.7)", 0.6], "none"], 250 + i * 110, 420)); [...lin.children].forEach((n, i) => tdMhTraça(n, 1500 + i * 330, i ? 420 : 1000));
    const cues = g.querySelector(".cues"), cap = g.querySelector(".cap"), ulls = tdMhQ(cap, ".ulls"), cons = g.querySelector(".cons"), cos = tdMhRest(g, ".rune, .cues, .cap, .cons");
    tdMhV(cos[0], 60, 106, ["translateY(12px) scale(0.8)", "none"], 200, 600); tdMhV(cos.slice(1), 0, 0, null, 2650, 0, "", 900); tdMhV(cap, 0, 0, null, 2650, 0, "", 900); tdMhV(cons, 0, 0, null, 3300, 0, "", 500); tdMhV(tdMhQ(g, ":scope > .rune"), 0, 0, null, 2600, 0, "", 600);
    const A = [-101, 101, -69, 69, -36, 36, 0]; [6, 4, 5, 2, 3, 0, 1].forEach((k, i) => tdMhV(cues.children[k], 60, 78, [`rotate(${-A[k]}deg) scale(0.15)`, [`rotate(${A[k] * 0.09}deg) scale(1.06)`, 0.72], "none"], 3500 + i * 260, 620));
    ulls.forEach(n => tdMhV(n, 0, 0, null, 3500, 0, "", 250)); tdMhFora(W, 3500, 900);
    return 5900;
  },
  // Llop del gel: un bloc de gel tallat a colps, de fora cap a dins, fins que ix el llop
  llopgel(svg, g) {
    const { G, L } = tdMhBloc(svg, [-3, 14, 33, 52, 71, 90, 109, 123], [-4, 14, 36, 58, 80, 109], ["#a8dcf2", "#c8ecfa", "#8fcde8", "#dff6ff"]);
    tdMhV(G, 60, 108, ["translateY(-60px)", ["translateY(3px)", 0.7], "none"], 0, 650, "ease-in"); tdMuA(g, 0, 0, [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], 0, 660, "linear");
    for (const i of [6, 0]) L.splice(i, 1)[0][0].remove(); // (els cantons de dalt, llimats)
    L.sort((a, b) => Math.hypot((b[1] - 62) * 0.8, b[2] - 62) - Math.hypot((a[1] - 62) * 0.8, a[2] - 62)); const H = 7, m = Math.ceil(L.length / H);
    for (let h = 0; h < H; h++) { const at = 1100 + h * 500, S = L.slice(h * m, h * m + m); if (!S.length) break; const [, x, y] = S[0];
      const f = tdMuG(svg, `<g transform="translate(${x} ${y})"><path d="M0 -15 L3 -3 L15 0 L3 3 L0 15 L-3 3 L-15 0 L-3 -3 Z" fill="#fff"/></g>`); tdMuA(f, x, y, [{ transform: "scale(0.2)", opacity: 0 }, { transform: "scale(1.2) rotate(20deg)", opacity: 1, offset: 0.4 }, { transform: "scale(0.4) rotate(50deg)", opacity: 0 }], at - 60, 300);
      S.forEach(([n, X, Y], i) => { const a = Math.atan2(Y - 60, X - 62), d = 26 + i * 7; tdMuA(n, X, Y, [{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d - 10}px) rotate(${(i % 2 ? 1 : -1) * 50}deg) scale(0.7)`, opacity: 1, offset: 0.55 }, { transform: `translate(${Math.cos(a) * d * 1.5}px, ${Math.sin(a) * d + 26}px) rotate(${(i % 2 ? 1 : -1) * 120}deg) scale(0.3)`, opacity: 0 }], at + i * 25, 800); });
      tdMhMou(g, 60, 106, ["none", `translate(${x < 60 ? 2 : -2}px, 1px)`, "none"], at, 140); }
    tdMhMou(g, 90, 106, ["none", "rotate(0)", "rotate(6deg) translateY(-2px)", "rotate(6deg) translateY(-2px)", "none"], 4750, 900); // i alça el cap
    return 5750;
  },
  // Canó de raïls: el suport, els raïls que arriben pels dos costats, les bobines una a una, i es carrega
  canorails(svg, g) {
    const dir = g.querySelector(".dir"), rec = g.querySelector(".rec"), tub = g.querySelector(".tub"), bobs = tdMhQ(tub, ".bob"), rails = tdMhRest(tub, ".bob, .bala");
    tdMhV(tdMhRest(dir, ".rec, .boira"), 60, 106, ["translateY(24px) scale(0.8)", ["translateY(-2px)", 0.75], "none"], 100, 700);
    rails.forEach((n, i) => { const s = i % 2 ? 1 : -1; tdMhV(n, 60, 50, [`translate(${s * 105}px, ${s * 18}px)`, [`translate(${-s * 2}px, 0)`, 0.85], "none"], 750 + i * 62, 620); });
    bobs.forEach((n, i) => tdMhV(n, 60, 40, ["translateY(-75px) rotate(20deg)", ["translateY(3px)", 0.7], "none"], 2750 + i * 330, 480, "ease-in"));
    tdMhV(tub.querySelector(".bala"), 40, 48, ["translate(-40px, -8px)", "none"], 3850, 350);
    bobs.forEach((n, i) => [0, 1, 2].forEach(k => n.animate([{ opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], { duration: 200, delay: 4300 + k * 330 - i * 90 + 180 })));
    const F = tdMuG(svg, `<circle cx="1" cy="46" r="17" fill="#eafcff"/><circle cx="1" cy="46" r="26" fill="none" stroke="#6fd0ff" stroke-width="3"/>`); tdMuA(F, 1, 46, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(0.8)", opacity: 1, offset: 0.6 }, { transform: "scale(1.9)", opacity: 0 }], 4500, 1050);
    tdMhMou(rec, 60, 70, ["none", "translate(9px, 2px)", "translate(-1px, 0)", "none"], 5100, 420, "ease-out"); tdMhV(tdMhQ(dir, ".boira"), 100, 80, ["scale(0.3)", "none"], 5150, 500);
    return 5800;
  },
  // Gran Arxivera: fitxes i papers que volen i es posen on van les ales i el cos
  granarxivera(svg, g) {
    const C = ["#ff9ad0", "#ffd86a", "#8affc0", "#8fd4ff", "#c8a8ff", "#ff9a7a"], T = [];
    for (const s of [-1, 1]) for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const a = -0.75 + i * 0.3, R = 32 + r * 14; T.push([60 + s * (8 + Math.cos(a) * R), 52 + Math.sin(a) * R, s * (a * 57 + 90)]); }
    for (let i = 0; i < 10; i++) T.push([51 + (i % 2) * 18, 20 + (i >> 1) * 15, (i * 23 % 30) - 15]);
    const W = tdMuG(svg, T.map((_, i) => `<g><rect x="-7" y="-5" width="14" height="10" rx="1.4" fill="#f4faff" stroke="#e8c060" stroke-width="0.8"/><path d="M-4.6 -1 H4.6 M-4.6 2 H2" stroke="#9fb4cc" stroke-width="1"/><rect x="-5.5" y="-8" width="6" height="3.4" rx="0.8" fill="${C[i % 6]}"/></g>`).join(""));
    [...W.children].forEach((n, i) => { const [x, y, r] = T[i], a = i * 2.4, p = (k, R, q) => `translate(${(60 + Math.cos(a + k) * R).toFixed(1)}px, ${(54 + Math.sin(a + k) * R * 0.75).toFixed(1)}px) rotate(${q}deg)`;
      n.animate([{ transform: p(0, 120, i * 40), opacity: 0 }, { transform: p(1.3, 78, i * 40 + 160), opacity: 1, offset: 0.25 }, { transform: p(2.6, 60, i * 40 + 300), opacity: 1, offset: 0.5 }, { transform: p(3.7, 44, r + 380), opacity: 1, offset: 0.7 }, { transform: `translate(${x}px, ${y}px) rotate(${r + 360}deg)`, opacity: 1 }], { duration: 2300, delay: 100 + i * 32, easing: "ease-in-out", fill: "both" });
      n.firstElementChild.parentNode.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, delay: (i < 24 ? 3650 + (i % 12) * 30 : 3250), fill: "forwards" }); });
    const cosa = g.querySelector(".cosa"), cap = g.querySelector(".cap"), alas = tdMhQ(g, ".ala");
    tdMhV(tdMhRest(g, ":has(.ala), .cosa, .cap"), 60, 106, null, 3300, 0, "", 500); tdMhV(cosa, 60, 80, ["scale(0.8)", "none"], 3200, 500, "ease-out", 400);
    alas.forEach(n => tdMhV(n, 43, 60, ["scale(0.75) rotate(14deg)", ["scale(1.05) rotate(-7deg)", 0.6], "none"], 3600, 800, "ease-out", 400));
    tdMhV(cap, 60, 48, ["translateY(20px) scale(0.6)", ["translateY(-3px)", 0.7], "none"], 4150, 550); tdMhV(tdMhQ(cap, ".ulls"), 60, 27, ["scale(1, 0)", "none"], 4750, 260, "ease-out", 60);
    return 5250;
  },
  // Drac de l'hivern: brota un arbre, neva damunt i l'arbre es desplega: era un drac
  drachivern(svg, g) {
    const BR = ["M60 70 C50 58 38 56 26 44", "M61 62 C70 50 84 48 96 34", "M59 50 C54 38 44 30 40 16", "M60 44 C66 34 74 26 76 10", "M34 52 C30 50 22 52 16 50", "M86 44 C94 44 102 48 108 44"], neu = [[26, 42, 9], [96, 32, 9], [40, 14, 8], [76, 8, 8], [60, 32, 10], [15, 48, 7], [109, 42, 7], [44, 56, 8], [80, 48, 8]];
    const W = tdMuG(svg, `<g><path d="M52 107 C56 90 55 70 58 30 L62 30 C64 70 64 90 69 107 Z" fill="#f2ece0" stroke="#8fe4ff" stroke-width="1.6"/><path d="M56 92 h6 M60 80 h5 M57 68 h5 M59 54 h4" stroke="#2c2019" stroke-width="2" stroke-linecap="round"/></g><g>${BR.map(d => tdMhLinia(d, "#f2ece0", 4.4)).join("")}</g><g>${neu.map(([x, y, r]) => `<g><path d="M${x - r} ${y + 3} C${x - r} ${y - r * 0.8} ${x + r} ${y - r * 0.8} ${x + r} ${y + 3} Z" fill="#fff" stroke="#bfe8f8" stroke-width="1"/></g>`).join("")}</g><g>${Array.from({ length: 16 }, (_, i) => `<circle r="${1.3 + i % 3 * 0.5}" fill="#fff"/>`).join("")}</g>`), [tr, br, nv, fl] = W.children;
    tdMhV(tr, 60, 107, ["scale(0.3, 0)", ["scale(0.8, 1.05)", 0.8], "none"], 200, 1100); [...br.children].forEach((n, i) => tdMhTraça(n, 1050 + i * 110, 500));
    [...fl.children].forEach((n, i) => { const x = i * 53 % 124, a = 1500 + i * 70; n.animate([{ transform: `translate(${x}px, -14px)`, opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: `translate(${x + 8}px, ${60 + i * 7 % 44}px)`, opacity: 0 }], { duration: 1300, delay: a, fill: "both" }); });
    [...nv.children].forEach((n, i) => tdMhV(n, neu[i][0], neu[i][1] + 3, ["scale(0.4, 0)", "none"], 1850 + i * 100, 550));
    tdMhMou(W, 60, 107, ["none", "rotate(-2.5deg)", "rotate(3deg)", "rotate(-3.5deg)", "rotate(3deg)", "none"], 3100, 650); tdMhFora(W, 3750, 700);
    const d = g.querySelector(".dir"), k = c => d.querySelector(c); tdMhV(tdMhQ(g, ":scope > .rune"), 0, 0, null, 3300, 0, "", 500);
    tdMhV(tdMhRest(d, ".ala, .coll, .cap, .cua, .ale"), 64, 104, ["scale(0.45, 0.8)", ["scale(1.03)", 0.75], "none"], 3700, 800, "ease-out", 450);
    tdMhV(k(".cua"), 100, 98, ["scale(0.1) rotate(60deg)", "none"], 4050, 900); tdMhV(k(".coll"), 60, 80, ["rotate(70deg) scale(0.5)", "none"], 4050, 800); tdMhV(k(".cap"), 55, 45, ["translate(14px, 34px) rotate(50deg) scale(0.5)", ["rotate(-6deg)", 0.8], "none"], 4100, 900);
    tdMhV(k(".ala.far"), 74, 40, ["scale(0.1) rotate(60deg)", ["scale(1.05)", 0.75], "none"], 4700, 700); tdMhV(k(".ala.prop"), 78, 44, ["scale(0.1) rotate(80deg)", ["scale(1.07) rotate(-5deg)", 0.7], "none"], 4800, 800); tdMhV(k(".ale"), 14, 38, ["translate(12px, 0) scale(0.2)", "none"], 5650, 500);
    tdMhEsclat(svg, 60, 50, 3750, { n: 12, r: 60 }); return 6200;
  },
  // Fenrir: encadenat; estira una vegada, i una altra, i a la tercera trenca les cadenes
  fenrir(svg, g) {
    const b = g.querySelector(".bestia"), ll = g.querySelector(".lluna"), E = [[-6, -8, 40, 50], [126, -8, 88, 48], [-6, 104, 40, 78], [126, 104, 92, 84]], W = tdMuG(svg, E.map(([x, y, X, Y]) => { const mx = (x + X) / 2, my = (y + Y) / 2, l = (x0, y0, x1, y1) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 6.4), r = Math.atan2(y1 - y0, x1 - x0) * 57.3; return `<g>${Array.from({ length: n }, (_, i) => `<ellipse transform="translate(${(x0 + (x1 - x0) * (i + 0.5) / n).toFixed(1)} ${(y0 + (y1 - y0) * (i + 0.5) / n).toFixed(1)}) rotate(${r.toFixed(0)})" rx="4.6" ry="${i % 2 ? 1 : 2.9}" fill="none" stroke="${i % 2 ? "#dfe8ee" : "#8fa0ae"}" stroke-width="2"/>`).join("")}</g>`; }; return l(x, y, mx, my) + l(mx, my, X, Y); }).join(""));
    tdMhV(ll, 80, 50, ["translateY(60px)", "none"], 100, 1300, "ease-out", 500); tdMhV(tdMhRest(g.querySelector(".dir"), ".bestia"), 60, 106, null, 100, 0, "", 400); tdMhV(tdMhQ(g, ":scope > .rune"), 0, 0, null, 100, 0, "", 400); tdMhV(b, 60, 104, null, 800, 0, "", 900);
    [...W.children].forEach((n, i) => { const o = i % 2, k = i >> 1, [x, y] = E[k], s = x < 60 ? 1 : -1, v = y < 50 ? 1 : -1; tdMhV(n, x, y, [`translate(${-s * 50}px, ${-v * 45}px)`, "none"], 900 + k * 130, 450);
      tdMuA(n, o ? E[k][2] : x, o ? E[k][3] : y, [{ transform: "none", opacity: 1 }, { transform: o ? `translate(${s * -4}px, 14px) rotate(${s * 90}deg) scale(0.7)` : `translate(${-s * 34}px, ${-v * 26}px) rotate(${-s * v * 30}deg)`, opacity: 0 }], 4150, 520, "ease-out", "forwards"); });
    [[2050, 5], [2800, 8], [3550, 13]].forEach(([at, k], i) => { tdMhMou(b, 90, 104, ["none", `translateX(${k * 0.35}px) scale(0.98)`, `translateX(${-k}px) rotate(${-k * 0.25}deg)`, `translateX(${-k * 0.9}px) rotate(${-k * 0.2}deg)`, "none"], at, i < 2 ? 620 : 700); tdMhMou(W, 60, 60, ["none", "scale(1.01)", `translateX(${-k * 0.35}px)`, `translateX(${-k * 0.3}px) scale(1.01)`, "none"], at, 620); });
    E.forEach(([x, y, X, Y], i) => tdMhEsclat(svg, (x + X) / 2, (y + Y) / 2, 4120 + i * 30, { n: 6, c: ["#b8c8d4", "#fff", "#ffd86a"], r: 26 }));
    tdMhMou(b, 60, 104, ["none", "translate(5px, 2px) scale(1.02, 0.95)", "translate(-9px, -15px) rotate(5deg)", "translate(-3px, 1px) scale(1.03, 0.96)", "none"], 4400, 900); tdMhEsclat(svg, 60, 104, 5080, { n: 12, r: 60 });
    return 5900;
  },
  // Parc de gel: el gebre creix de terra, com a falagueres, i el va dibuixant
  parcgel(svg, g) {
    const F = Array.from({ length: 11 }, (_, i) => { const x = 4 + i * 11.4, h = 42 + (i * 37 % 46), w = (i % 2 ? 1 : -1) * 7, p = k => [x + w * Math.sin(k * 2.2), 108 - h * k]; let t = ""; for (let k = 2; k < 8; k++) { const [a, b] = p(k / 9), l = 11 * (1 - k / 10); t += `M${a.toFixed(1)} ${b.toFixed(1)} l${l.toFixed(1)} ${(-l * 0.8).toFixed(1)} M${a.toFixed(1)} ${b.toFixed(1)} l${(-l).toFixed(1)} ${(-l * 0.8).toFixed(1)} `; } return [`M${x} 108 Q${p(0.5).map(v => v.toFixed(1)).join(" ")} ${p(1).map(v => v.toFixed(1)).join(" ")}`, t]; });
    const W = tdMuG(svg, F.map(([a, b]) => tdMhLinia(a, "#eafcff", 1.8) + tdMhLinia(b, "#a8e4ff", 1.2)).join("")), k = c => g.querySelector(c);
    [...W.children].forEach((n, i) => tdMhTraça(n, 150 + (i >> 1) * 130 + (i % 2) * 380, i % 2 ? 1100 : 1200));
    tdMhV(tdMhQ(g, ":scope > .rune"), 0, 0, null, 900, 0, "", 600); const surt = ["scale(0.92, 0)", ["scale(1.01, 1.05)", 0.8], "none"], bl = k(".bloc");
    tdMhV(bl, 60, 108, surt, 1300, 900, "ease-out", 300); tdMhV(k(".mamut"), 60, 98, null, 2300, 0, "", 900); tdMhV(k(".ren"), 80, 78, surt, 2300, 1000, "ease-out", 500); tdMhV(k(".bou"), 30, 86, surt, 2900, 1000, "ease-out", 500);
    [...k(".flors").children].forEach((n, i) => tdMhV(n, 90, 86, ["scale(1, 0)", "none"], 3850 + (i >> 1) * 200, 420)); tdMhFora(W, 3300, 1200);
    return 5000;
  },
  // Eruga expedicionària: s'acosta per davall de la neu, el munt creix i ix trencant-lo
  erugaexp(svg, g) {
    const N = [[60, 84, 34], [22, 92, 24], [98, 92, 24], [42, 72, 24], [80, 70, 25], [60, 58, 22], [8, 100, 16], [114, 100, 16], [30, 60, 17], [96, 52, 18], [60, 38, 16], [76, 40, 15]];
    const W = tdMuG(svg, `<g>${N.map(([x, y, r], i) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 === 1 ? "#d3e7f2" : "#f2fafd"}"/><path d="M${x - r * 0.6} ${y - r * 0.4} A${r * 0.75} ${r * 0.75} 0 0 1 ${x + r * 0.1} ${y - r * 0.74}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`).join("")}</g>`), M = W.firstChild, ca = g.querySelector(".cotxe"), rd = g.querySelector(".rodades");
    tdMhV(tdMhRest(g, ".rune, .cotxe, .rodades"), 60, 106, null, 100, 0, "", 400); tdMhV(rd, 0, 0, null, 3300, 0, "", 500);
    tdMhV(W, 60, 108, ["translateX(100px) scale(0.3, 0.12)", ["translateX(62px) scale(0.42, 0.22)", 0.3], ["translateX(50px) scale(0.4, 0.17)", 0.45], ["translateX(8px) scale(0.6, 0.3)", 0.85], "scale(0.7, 0.32)"], 200, 1900, "ease-in-out");
    tdMuA(M, 60, 108, [{ transform: "none" }, { transform: "scale(1.45, 3.15)" }], 2100, 1000, "cubic-bezier(0.5, 0, 0.3, 1)");
    [0, 1, 2].forEach(i => tdMhEsclat(svg, 116 - i * 30, 98, 500 + i * 480, { n: 6, r: 20, s: 2.4 }));
    N.forEach(([x, y], i) => { const n = M.children[i], s = x < 60 ? -1 : 1; tdMuA(n, x, y, [{ transform: "none", opacity: 1 }, { transform: `translate(${s * (22 + i * 5 % 18)}px, ${-16 - i * 5 % 14}px) scale(0.7)`, opacity: 1, offset: 0.4 }, { transform: `translate(${s * (44 + i * 7 % 26)}px, ${(108 - y) * 0.6}px) scale(0.2)`, opacity: 0 }], 3250 + i * 18, 750, "ease-out"); });
    tdMhV(ca, 60, 104, ["translate(16px, 26px) scale(0.72) rotate(-4deg)", ["translate(-5px, -9px) rotate(5deg)", 0.45], ["translate(-2px, 2px) rotate(-1deg)", 0.75], "none"], 3220, 950, "ease-out", 120); tdMhEsclat(svg, 60, 70, 3250, { n: 16, r: 70, s: 4 });
    tdMhV(ca.querySelector(".sonda"), 45, 42, ["scale(1, 0)", ["scale(1, 1.1)", 0.75], "none"], 4250, 550); tdMhV(tdMhQ(ca, ".fum"), 108, 22, ["translateY(10px) scale(0.3)", "none"], 4500, 700);
    return 5400;
  },
});

// ---- les formes boreals, quan reben la Gemma d'aurora
Object.assign(TD_MUNTES_BOR, {
  // Palau de glaç: la torre gran puja de terra i, de darrere, van eixint les altres, de dins cap a fora
  gratacel(svg, g) {
    const b = g.querySelector(".b"), cel = g.querySelector(".cel"), P = tdPeces(b, 11, 7), R = b.getBoundingClientRect(), m = R.left + R.width / 2, r = b.querySelector(".roda");
    tdMhV(tdMhRest(g, ".cel, .b, .rune, g"), 60, 106, null, 0, 0, "", 500); tdMhV(tdMhQ(g, ":scope > g[transform]"), 60, 106, ["scale(1, 0)", ["scale(1, 1.12)", 0.75], "none"], 300, 700);
    P.sort((a, c) => (Math.abs(a.x - m) - a.a / 60) - (Math.abs(c.x - m) - c.a / 60)).forEach((p, i) => { p.g.style.transformBox = "fill-box"; p.g.style.transformOrigin = "50% 100%"; const s = Math.abs(p.x - m) < 4 ? 0 : p.x < m ? 1 : -1, o = { duration: 850, delay: i ? 1350 + i * 250 : 650, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)", fill: "both" };
      p.g.animate(i ? [{ transform: `translate(${s * 20}px, 34px) scale(0.8, 0.5)` }, { transform: "translateY(-3px)", offset: 0.75 }, { transform: "none" }] : [{ transform: "scale(0.9, 0)" }, { transform: "scale(1.01, 1.07)", offset: 0.75 }, { transform: "none" }], o); p.g.animate([{ opacity: 0, offset: 0 }], { ...o, duration: 200 }); });
    const T = 1350 + (P.length - 1) * 250 + 850; tdMhMou(r, 60, 64, ["rotate(0)", "rotate(180deg)", "rotate(360deg)"], T - 300, 1100); tdMhV([cel, ...tdMhQ(g, ".fl")], 60, 0, ["scale(1, 0.1)", "none"], T - 500, 1200, "ease-out", 800); tdMhEsclat(svg, 60, 0, T - 200, { n: 10, r: 40, c: ["#fff", "#ffb8ec", "#a8ecff"] });
    return T + 850;
  },
  // Trencaglaç: ve de lluny, xoca contra la placa de gel i la trenca
  nauping(svg, g) {
    const fly = g.querySelector(".fly"), W = tdMuG(svg, [[-6, 24], [18, 46], [42, 70], [66, 96], [92, 126]].map(([a, b], i) => `<g><path d="M${a} ${84 + i % 2 * 2} L${b} ${85 - i % 2 * 2} L${b + 2} 98 L${(a + b) / 2} ${103 + i % 2 * 3} L${a - 1} 97 Z" fill="${i % 2 ? "#dff6ff" : "#bfe8f8"}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></g>`).join("")), L = [...W.children];
    tdMhV(L, 60, 94, null, 0, 0, "", 350); tdMhV(fly.querySelector(".trencat"), 0, 0, null, 3000, 0, "", 600); tdMhV(tdMhQ(fly, ".sonar"), 75, 96, ["scale(0.1)", "none"], 3800, 600);
    tdMhV(fly, 60, 96, ["translateX(-150px)", ["translateX(-92px) rotate(0)", 0.3], ["translateX(-96px) rotate(-1deg)", 0.37], ["translateX(-52px) rotate(-4deg)", 0.56], ["translateX(-48px) rotate(2deg)", 0.64], ["translateX(2px) rotate(-2deg)", 0.93], "none"], 200, 3400, "ease-in-out", 100);
    L.forEach((n, i) => { const at = 1250 + i * 430, x = 8 + i * 25; tdMuA(n, x, 94, [{ transform: "none", opacity: 1 }, { transform: `translate(4px, -7px) rotate(${i % 2 ? -22 : 24}deg)`, opacity: 1, offset: 0.35 }, { transform: `translate(8px, 22px) rotate(${i % 2 ? -50 : 55}deg) scale(0.6)`, opacity: 0 }], at, 800); tdMhEsclat(svg, x, 88, at, { n: 7, r: 24 }); });
    return 4500;
  },
  // Gòlem de gel: l'aigua es congela peça a peça i, al final, tanca els punys
  mecha(svg, g) {
    const b = g.querySelector(".b"), k = c => b.querySelector(c), O = [[".tors", 60, 80], [".armL", 28, 60], [".armR", 92, 60], [".muscles", 60, 40], [".testa", 60, 22], [".ring", 60, 54]];
    tdMhV(tdMhRest(g, ".b"), 60, 106, null, 0, 0, "", 400);
    O.forEach(([c, x, y], i) => { const at = 350 + i * 520, W = tdMuG(svg, `<g><ellipse cx="${x}" cy="${y}" rx="22" ry="20" fill="#5fc8ff" opacity="0.6"/></g><g>${Array.from({ length: 8 }, (_, j) => `<path transform="translate(${x} ${y}) rotate(${j * 45})" d="M0 -14 V-30 M0 -24 l-4 -5 M0 -24 l4 -5" stroke="#eafcff" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("")}</g>`);
      tdMuA(W.children[0], x, y, [{ transform: "translateY(60px) scale(0.2, 0.5)", opacity: 0 }, { transform: "translateY(-3px) scale(0.8, 1.1)", opacity: 1, offset: 0.7 }, { transform: "scale(1.3, 1)", opacity: 0 }], at - 250, 620); tdMuA(W.children[1], x, y, [{ transform: "scale(0.3)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: 0.4 }, { transform: "scale(1.35)", opacity: 0 }], at + 100, 600);
      tdMhV(k(c), x, y, ["scale(0.4, 0.6)", ["scale(1.06)", 0.6], "none"], at + 80, 480); });
    const T = 3650; tdMhV(tdMhQ(b, ".ale"), 0, 0, null, T + 200, 0, "", 500); tdMhV(tdMhQ(b, ".visor"), 58, 22, ["scale(1, 0)", "none"], T - 200, 200, "ease-out", 60);
    for (const [c, x, s] of [[".armL", 28, 1], [".armR", 92, -1]]) tdMhMou(k(c), x, 45, ["none", `translateY(-5px) rotate(${s * 16}deg)`, `translateY(-7px) rotate(${s * 20}deg)`, `translateY(-6px) rotate(${s * 18}deg)`, "none"], T + 100, 1000);
    tdMhMou(k(".muscles"), 60, 40, ["none", "scale(1.07)", "scale(1.1)", "scale(1.08)", "none"], T + 100, 1000); tdMhMou(k(".testa"), 60, 34, ["none", "translateY(-3px)", "translateY(-4px)", "none"], T + 100, 1000); tdMhEsclat(svg, 28, 78, T + 450, { n: 8, r: 24 }); tdMhEsclat(svg, 92, 78, T + 450, { n: 8, r: 24 });
    return T + 1200;
  },
  // Ciutat en una bola de neu: la ciutat puja, la bola es tanca, algú la sacseja i neva
  ciutatintel(svg, g) {
    const neva = g.querySelector(".neva"), glob = neva.parentNode, cel = glob.querySelector(".cel"), b = glob.querySelector(".b"), arrel = g.querySelector(".bola") || g, fora = tdMhRest(arrel, ".rune").filter(n => n !== glob), vidre = n => tdMhCaixa(svg, n).dalt < 72, vid = [...tdMhRest(glob, ".cel, .neva, :has(.b)"), ...fora.filter(vidre)];
    const C = "fill=\"#8fdcff\" fill-opacity=\"0.22\" stroke=\"#f4fdff\" stroke-width=\"3\"", W = tdMuG(svg, `<g><path d="M60 -6 A52 52 0 0 0 30 88 H60 Z" ${C}/></g><g><path d="M60 -6 A52 52 0 0 1 90 88 H60 Z" ${C}/></g>`), B2 = tdMuG(svg, Array.from({ length: 34 }, (_, i) => `<circle r="${1.2 + i % 4 * 0.5}" fill="#fff"/>`).join(""));
    tdMhV(fora.filter(n => !vid.includes(n)), 60, 106, ["translateY(14px)", "none"], 0, 500); tdMhV(b, 60, 84, ["scale(0.9, 0)", ["scale(1, 1.06)", 0.8], "none"], 500, 950);
    [...W.children].forEach((n, i) => tdMhV(n, 60, 46, [`translate(${i ? 75 : -75}px, -8px) rotate(${i ? 40 : -40}deg)`, [`translateX(${i ? 14 : -14}px)`, 0.7], "none"], 1450, 950, "ease-in")); tdMhFora(W, 2500, 350);
    tdMhV([...vid, cel], 0, 0, null, 2400, 0, "", 350); const F = tdMuG(svg, `<circle cx="60" cy="46" r="52" fill="none" stroke="#fff" stroke-width="4"/>`); tdMuA(F, 60, 46, [{ transform: "none", opacity: 0 }, { transform: "none", opacity: 1, offset: 0.2 }, { transform: "scale(1.2)", opacity: 0 }], 2350, 550);
    const sac = [0, -9, 10, -11, 11, -9, 7, -3, 0].map(r => `rotate(${r}deg) translateX(${r * 0.5}px)`); tdMhMou(g, 60, 106, sac, 2900, 1150); // (la neu, dins de la bola)
    [...B2.children].forEach((n, i) => { const a = i * 2.4, r = 14 + i * 13 % 30, p = (k, R = r) => `translate(${(60 + Math.cos(a + k) * R).toFixed(1)}px, ${(44 + Math.sin(a + k) * R).toFixed(1)}px)`, x = 60 + Math.cos(a) * r; n.animate([{ transform: p(0, r * 0.7), opacity: 0 }, { transform: p(1.2), opacity: 1, offset: 0.12 }, { transform: p(2.6), offset: 0.28 }, { transform: p(3.8, r * 0.9), opacity: 1, offset: 0.42 }, { transform: `translate(${x.toFixed(1)}px, ${76 + i % 4}px)`, opacity: 0 }], { duration: 2400, delay: 2950, easing: "linear", fill: "both" }); });
    tdMhV(neva, 0, 0, null, 4300, 0, "", 700);
    return 5450;
  },
  // Antena d'aurores: l'aurora baixa del cel, toca la punta i l'antena s'encén
  parallamps(svg, g) {
    const cels = tdMhQ(g, ".cel"), punta = g.querySelector(".punta"), an = g.querySelector(".anells"), raigs = tdMhQ(g, ".raigs"), b = g.querySelector(".b");
    tdMhV(tdMhRest(g, ".cel, .raigs, .punta, .anells"), 60, 106, null, 0, 0, "", 500);
    cels.forEach((n, i) => tdMhV(n, 60, -10, ["translateY(-50px) scale(1, 0.3)", ["translateY(0) scale(1, 1.25)", 0.75], "none"], 600 + i * 450, 1500, "ease-in-out", 700)); tdMhV(raigs, 60, -10, ["scale(1, 0)", "none"], 1700, 700);
    tdMhV(punta, 60, 20, ["translateY(-46px) rotate(180deg) scale(0.5)", ["translateY(2px)", 0.8], "none"], 1500, 900, "ease-in"); [...an.children].forEach((n, i, L) => tdMhV(n, 60, 40 - i * 2, ["scale(2.4)", "none"], 2350 + (L.length - i) * 90, 420));
    const W = tdMuG(svg, `<path d="M52 -10 L68 -10 L62 12 L58 12 Z" fill="#8affd4"/><path d="M58.5 10 H61.5 L66 90 H54 Z" fill="#c8ffea"/><circle cx="60" cy="8" r="20" fill="none" stroke="#8affd4" stroke-width="3"/>`), [h1, h2, on] = W.children;
    tdMuA(h1, 60, -10, [{ transform: "scale(1, 0)", opacity: 0 }, { transform: "none", opacity: 0.95, offset: 0.4 }, { transform: "none", opacity: 0 }], 2900, 900); tdMuA(h2, 60, 10, [{ transform: "scale(1, 0)", opacity: 0 }, { transform: "none", opacity: 0.8, offset: 0.4 }, { transform: "none", opacity: 0 }], 3200, 800); tdMuA(on, 60, 8, [{ transform: "scale(0.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: 0.3 }, { transform: "scale(3)", opacity: 0 }], 3150, 1000);
    [0, 1].forEach(k => b.animate([{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }], { duration: 160, delay: 3400 + k * 220 })); tdMhMou(punta, 60, 15, ["none", "scale(1.3)", "none"], 3150, 500); tdMhEsclat(svg, 60, 6, 3200, { n: 12, c: ["#8affd4", "#c58bff", "#fff"], r: 46 });
    return 4500;
  },
  // Els gats de Freyja: la caixa del carreró es fa carro de fusta; la fusta, or; i s'obrin les ales de falcó
  gatscarrer(svg, g) {
    const M = tdMhGlac().gatscarrer, W = tdMuG(svg, `<g>${M.f2}</g><g>${M.f3}</g>`, g), [c1, c2] = W.children, b = g.querySelector(".b"), ales = g.querySelector(".ales"), base = tdMhRest(g, ".b");
    tdMhV(base, 60, 106, null, 0, 0, "", 400); base.forEach(n => svg.insertBefore(n, W)); // (el terra, davall de tot)
    tdMhV(c1, 60, 104, ["translateY(8px) scale(0.9)", "none"], 100, 500, "ease-out", 400); tdMhMou(c1, 60, 104, ["none", "rotate(-3deg)", "rotate(3deg)", "rotate(-4deg)", "rotate(3deg)", "none"], 1000, 600);
    tdMhV(c2, 60, 104, ["translateY(-3px) scale(1.04)", "none"], 1600, 350, "ease-out", 300); tdMhFora(c1, 1650, 300); tdMhQ(c2, ".wheel").forEach((n, i) => { const x = i ? 94 : 26; tdMhMou(n, x, 72, ["rotate(0)", "rotate(-360deg)"], 1700, 1100); });
    tdMhMou(c2, 60, 104, ["none", "translateX(4px)", "translateX(-3px)", "none"], 1900, 700); [32, 60, 88].forEach((x, i) => tdMhEsclat(svg, x, 60, 1600 + i * 60, { n: 6, c: ["#c8925a", "#fff"], r: 30 }));
    tdMhV(b, 60, 104, null, 2900, 0, "", 600); tdMhFora(c2, 3500, 200); tdMhEsclat(svg, 60, 44, 2900, { n: 16, c: ["#ffcf5a", "#fff3c0"], r: 60 });
    tdMhV(ales, 60, 50, ["scale(0.08, 0.5)", ["scale(1.05, 1.08)", 0.6], ["scale(0.97, 0.88)", 0.8], "none"], 3450, 1100, "ease-out");
    tdMhQ(b, ".gat").forEach((n, i) => tdMhMou(n, i ? 90 : 30, 104, ["none", "scale(1.04, 0.93)", "translateY(-11px)", "scale(1.03, 0.95)", "none"], 4350 + i * 160, 520)); // (un bot cada una)
    return 5250;
  },
  // Riu del desgel: el gel que el tapa s'agrieta, es trenca i ix l'aigua
  riurenat(svg, g) {
    const gels = tdMhQ(g, ".gel"), cel = tdMhQ(g, ".cel"), b = g.querySelector(".b"), fl = b.querySelector(".flow"), viu = [...tdMhQ(b, ".reeds, .fly"), ...tdMhQ(g, ".sparks")];
    tdMhV(tdMhRest(g, ".gel, .cel, .sparks"), 60, 106, null, 0, 0, "", 500); fl.animate([{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], { duration: 2300, fill: "both" });
    const T = [[[45, 57], [62, 57], [59, 72], [41, 70]], [[62, 57], [76, 57], [80, 72], [59, 72]], [[41, 70], [59, 72], [62, 88], [37, 86]], [[59, 72], [80, 72], [84, 87], [62, 88]], [[37, 86], [62, 88], [58, 109], [32, 109]], [[62, 88], [84, 87], [89, 109], [58, 109]]];
    const W = tdMuG(svg, `<g>${T.map((q, i) => `<g><path d="M${q.map(p => p.join(" ")).join(" L")} Z" fill="${i % 2 ? "#e4f7ff" : "#cdeefb"}" stroke="${i % 2 ? "#e4f7ff" : "#cdeefb"}" stroke-width="0.8"/></g>`).join("")}</g><g>${["M60 80 L59 72 L62 57", "M60 80 L41 70 M59 72 L80 72", "M60 80 L62 88 L58 109", "M62 88 L37 86 M62 88 L84 87"].map(d => tdMhLinia(d, "#1f6f9c", 1.7)).join("")}</g>`), [pl, cr] = W.children;
    tdMhV(pl, 60, 106, null, 0, 0, "", 450); [...cr.children].forEach((n, i) => tdMhTraça(n, 900 + i * 320, 380)); [900, 1500, 2050].forEach(at => tdMhMou(W, 60, 80, ["none", "translate(1.6px, -1px)", "translate(-1.4px, 1px)", "none"], at, 180)); tdMhFora(cr, 2300, 80);
    [...pl.children].forEach((n, i) => { const x = T[i].reduce((s, p) => s + p[0], 0) / 4, y = T[i].reduce((s, p) => s + p[1], 0) / 4, s = x < 60 ? -1 : 1; tdMuA(n, x, y, [{ transform: "none", opacity: 1 }, { transform: `translate(${s * 8}px, -14px) rotate(${s * 18}deg)`, opacity: 1, offset: 0.35 }, { transform: `translate(${s * 12}px, 14px) rotate(${s * 40}deg) scale(0.6)`, opacity: 0 }], 2300 + (i >> 1) * 70, 750); });
    const J = tdMuG(svg, Array.from({ length: 9 }, (_, i) => { const x = 44 + i * 4, h = 26 + i * 17 % 26; return `<g><path d="M${x} 82 C${x - 4} ${82 - h * 0.6} ${x - 2} ${82 - h} ${x} ${80 - h} C${x + 2} ${82 - h} ${x + 4} ${82 - h * 0.6} ${x} 82 Z" fill="${i % 2 ? "#5fd0ff" : "#c8f4ff"}"/></g>`; }).join("")); // (el doll)
    [...J.children].forEach((n, i) => tdMuA(n, 60, 84, [{ transform: "scale(0.6, 0)", opacity: 0 }, { transform: `translateX(${(i - 4) * 2}px) scale(1, 1.15)`, opacity: 1, offset: 0.4 }, { transform: `translateX(${(i - 4) * 7}px) scale(0.8, 0.1)`, opacity: 0 }], 2320 + i * 40, 900)); tdMhEsclat(svg, 60, 80, 2300, { n: 14, c: ["#5fd0ff", "#fff"], r: 50 });
    tdMhQ(g, ".gel").forEach((n, i) => tdMhV(n, 60, 70 + i * 9, ["translateY(-34px) scale(0.5)", ["translateY(4px)", 0.6], ["translateY(-2px)", 0.8], "none"], 2900 + i * 170, 700)); tdMhMou(fl, 60, 60, ["translateY(-10px)", "translateY(4px)", "none"], 2300, 900);
    tdMhV(viu, 60, 95, ["scale(1, 0.3)", "none"], 3700, 700); tdMhV(cel, 60, 0, ["scale(1, 0.1)", "none"], 3500, 1200, "ease-out", 800);
    return 5100;
  },
  // Nidhogg: s'obri l'ull de les arrels, el drac s'hi enrosca, es menja la copa a mossos i desplega les ales
  selvaurbana(svg, g) {
    const W = tdMuG(svg, tdMhGlac().selvaurbana.phases[3], g), q = c => g.querySelector(c), ull = W.querySelector(".ull"), { x: ux, y: uy } = tdMhCaixa(svg, ull);
    const D = q(".volta").parentNode, colls = q(".colls"), nus = tdMhRest(D, ".ala, .volta, .cua, .colls"), copa = [...tdMhQ(W, ".copa, .mons"), ...tdMhRest(W.querySelector(".copa").parentNode, ".copa, .mons").filter(n => tdMhCaixa(svg, n).baix < 34)], U = tdMuG(svg, `<g>${ull.outerHTML}</g>`);
    tdMuA(U.firstChild, ux, uy, [{ transform: "none", opacity: 1 }, { transform: "scale(1.2, 0.1)", offset: 0.12 }, { transform: "scale(1.9)", offset: 0.3, easing: "ease-in-out" }, { transform: "scale(1.9) translateX(-1.5px)", offset: 0.55 }, { transform: "scale(1.9) translateX(1.5px)", offset: 0.8, opacity: 1 }, { transform: "scale(0.4)", opacity: 0 }], 250, 1500); ull.style.opacity = 0;
    [600, 1200].forEach(at => tdMhMou(W, 60, 104, ["none", "rotate(-1.4deg)", "rotate(1.4deg)", "none"], at, 380));
    tdMhV(nus, 0, 0, null, 3950, 0, "", 700); tdMhV(tdMhQ(g, ":scope > .rune"), 0, 0, null, 0, 0, "", 200);
    tdMhV(q(".volta"), 60, 92, ["translateY(34px) rotate(-150deg) scale(0.3)", ["rotate(8deg) scale(1.03)", 0.8], "none"], 1450, 1100, "ease-out", 350); tdMhV(q(".cua"), 60, 104, ["translate(40px, 26px) rotate(60deg) scale(0.4)", "none"], 1750, 1000, "ease-out", 350);
    tdMhV(colls, 100, 92, ["translate(10px, 70px) rotate(50deg) scale(0.5)", ["rotate(7deg)", 0.75], "none"], 2200, 1000, "ease-out", 350);
    [3250, 3800, 4350].forEach((at, i) => { tdMhMou(colls, 104, 80, ["none", "rotate(9deg) translate(3px, -3px)", "rotate(-9deg) translate(-3px, 3px)", "none"], at, 480); tdMhEsclat(svg, 46, 38 - i * 4, at + 240, { n: 9, c: ["#3dbb6a", "#8affd4", "#6b4326"], r: 34 }); });
    copa.forEach(n => tdMuA(n, 44, 44, [{ transform: "none", opacity: 1 }, { transform: "none", offset: 0.12, easing: "ease-in" }, { transform: "scale(0.68)", offset: 0.2 }, { transform: "scale(0.68)", offset: 0.5, easing: "ease-in" }, { transform: "scale(0.36)", offset: 0.58 }, { transform: "scale(0.36)", offset: 0.88, easing: "ease-in" }, { transform: "scale(0)", opacity: 1 }], 3300, 1420, "linear"));
    tdMhFora(W, 4150, 700); tdMhV(q(".ala.far"), 50, 26, ["scale(0.08) rotate(-50deg)", ["scale(1.06)", 0.7], "none"], 4950, 750); tdMhV(q(".ala.prop"), 98, 45, ["scale(0.08) rotate(60deg)", ["scale(1.07)", 0.7], "none"], 5050, 750);
    tdMhMou(D, 60, 104, ["none", "scale(1.03)", "translateX(1.5px) scale(1.04)", "translateX(-1.5px) scale(1.04)", "none"], 5750, 650);
    return 6500;
  },
});

// la fusió (tdForgeAnim, lobby.js): el dibuix es posa en un svg niat, amb les mateixes coordenades que la invocació
function tdMuntaMH(stage, nova, id) {
  const html = nova.innerHTML, s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  for (const [k, v] of Object.entries({ x: -6, y: -10, width: 132, height: 132, viewBox: "-6 -10 132 132", overflow: "visible" })) s.setAttribute(k, v);
  g.innerHTML = html; s.append(g); nova.replaceChildren(s); nova.classList.add("mu-peces");
  const T = TD_MUNTES[id](s, g), end = () => { if (!s.isConnected) return; nova.classList.remove("mu-peces"); nova.innerHTML = html; };
  stage.tdMuntaEnd = end; setTimeout(end, T); return T;
}
// la gemma (tdImbueShow, act2.js): quan toca la d'abans, esta s'esvaïx i la nova es munta. Un toc al dibuix se la salta
function tdImbueMunta(ov, id) {
  if (!TD_MUNTES_BOR[id] || matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const svg = ov.querySelector(".tdim-new svg"), html = svg.innerHTML; ov.classList.add("munta"); svg.style.visibility = "hidden";
  const end = () => { if (ov.classList.contains("fet")) return; ov.classList.add("fet"); svg.classList.remove("mu-peces"); svg.innerHTML = html; svg.style.visibility = ""; tdCereGest(svg, id, 150); setTimeout(() => ov.querySelector(".tdim-ok")?.focus(), 400); };
  setTimeout(() => { if (!svg.isConnected || ov.classList.contains("fet")) return; svg.style.visibility = ""; const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); while (svg.firstChild) g.append(svg.firstChild); svg.append(g); svg.classList.add("mu-peces"); setTimeout(end, TD_MUNTES_BOR[id](svg, g)); }, 1650);
  ov.querySelector(".tdim-stage").addEventListener("click", end); return true;
}
