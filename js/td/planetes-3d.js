// Els cossos en 3D del mapa dels planetes (Marc, 28/12: que giren sobre si mateixos de veres). Sense llibreries: els punts es calculen en 3D i es pinten amb els mateixos
// camins SVG de sempre, així que mantenen l'estil pla, la llum del sol (planetes-llum.js), el toc i la fitxa.
// Un model (planetes-dibuix.js, planetes-nous.js) es registra amb tdCos3(nom, { tomba, svg(r), mou(g, q) }); tdMou3(t) els gira tots.
//   (el que tarda una volta: dia, a TD_PLANETS) · tomba: quant es mira des de dalt, en graus · q: { ang, punt, llum }
// El que va damunt d'una bola: p3 (enganxat a la superfície), d3 (dret, com un arbre), r3 (una línia que la recorre) i c3 (una taca gran). lon i lat, en graus: 0,0 és al davant.
const TD_COSSOS3 = {};
const tdCos3 = (nom, M) => { TD_COSSOS3[nom] = M; };
const tdSvg3 = (nom, r) => `<g class="t3" data-m="${nom}"><g transform="scale(${r})">${TD_COSSOS3[nom].svg()}</g></g>`;
const td3 = (() => {
  const G = Math.PI / 180, f = v => v.toFixed(3);
  const p3 = (lon, lat, k, art) => `<g class="p3" data-p="${lon},${lat},${k}">${art}</g>`, d3 = (lon, lat, k, art) => `<g class="d3" data-p="${lon},${lat},${k}">${art}</g>`;
  const r3 = (L, estils) => `<g class="r3" data-l="${L.map(l => l.join(" ")).join(";")}">${estils.map(([c, w, o = 1]) => `<path stroke="${c}" stroke-width="${w}" opacity="${o}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>`, c3 = (L, at) => `<path class="c3" data-l="${L.map(l => l.join(" ")).join(";")}" ${at}/>`;
  const anell = (lat, ona = 0, n = 3, fase = 0) => Array.from({ length: 48 }, (_, i) => [i * 7.5, +(lat + ona * Math.sin(i * 7.5 * G * n + fase)).toFixed(1)]); // (una línia de latitud, amb ones)
  // de la bola a la pantalla: [x, y (cap avall), z (cap a qui mira)]
  const vista = (ang, tomba) => { const c = Math.cos(tomba), s = Math.sin(tomba), T = ([x, y, z]) => [x, y * c + z * s, z * c - y * s];
    return { T, punt: (lon, lat) => { const a = lon * G + ang, b = lat * G, k = Math.cos(b); return T([k * Math.sin(a), -Math.sin(b), k * Math.cos(a)]); },
      base: (lon, lat) => { const a = lon * G + ang, b = lat * G, s_ = Math.sin(b); return [T([Math.cos(a), 0, -Math.sin(a)]), T([s_ * Math.sin(a), Math.cos(b), s_ * Math.cos(a)])]; } }; }; // (cap a la dreta i cap avall, damunt de la superfície)
  const nums = s => s.split(";").map(l => l.split(" ").map(Number));
  // mou tot el que va enganxat a una bola. forma: com es deforma la bola en pantalla ([x, y] → [x, y, kx, ky]); des: on té el centre
  function enganxa(g, V, { forma = null, des = [0, 0] } = {}) {
    const R = g._r3 ||= { p: [...g.querySelectorAll(".p3")].map(e => [e, e.dataset.p.split(",").map(Number)]), d: [...g.querySelectorAll(".d3")].map(e => [e, e.dataset.p.split(",").map(Number)]), r: [...g.querySelectorAll(".r3")].map(e => [[...e.children], nums(e.dataset.l)]), c: [...g.querySelectorAll(".c3")].map(e => [e, nums(e.dataset.l)]), T: g.querySelector(".t3-darrere"), D: g.querySelector(".t3-davant") };
    const W = (x, y) => { const q = forma ? forma(x, y) : [x, y, 1, 1]; return [q[0] + des[0], q[1] + des[1], q[2], q[3]]; };
    for (const [e, [lon, lat, k]] of R.p) { const [x, y, z] = V.punt(lon, lat), v = z > 0.02; if (e._v !== v) e.style.display = (e._v = v) ? "" : "none"; if (!v) continue; const [a, b] = V.base(lon, lat), [X, Y, kx, ky] = W(x, y); e.setAttribute("transform", `matrix(${f(a[0] * k * kx)} ${f(a[1] * k * ky)} ${f(b[0] * k * kx)} ${f(b[1] * k * ky)} ${f(X)} ${f(Y)})`); }
    for (const [e, [lon, lat, k]] of R.d) { const [x, y, z] = V.punt(lon, lat), P = z >= -0.12 ? R.D : R.T, h = Math.hypot(x, y); if (P && e.parentNode !== P) P.append(e); const [X, Y] = W(x, y); e.setAttribute("transform", `translate(${f(X)} ${f(Y)}) rotate(${(Math.atan2(x, -y) / G).toFixed(1)}) scale(${f(k)} ${f(k * Math.max(0.55, h))})`); }
    const vora = ([x, y, z]) => { if (z >= 0) return [x, y]; const h = Math.hypot(x, y) || 1; return [x / h, y / h]; };
    for (const [E, L] of R.r) { let d = "", dins = false; for (const [lon, lat] of L) { if (Number.isNaN(lat)) { dins = false; continue; } const q = V.punt(lon, lat); if (q[2] < 0) { dins = false; continue; } const [X, Y] = W(q[0], q[1]); d += `${dins ? "L" : "M"}${f(X)} ${f(Y)}`; dins = true; } for (const e of E) e.setAttribute("d", d); }
    for (const [e, L] of R.c) { let v = false; const d = L.map(([lon, lat]) => { const q = V.punt(lon, lat); v ||= q[2] > 0; const [X, Y] = W(...vora(q)); return `${f(X)} ${f(Y)}`; }).join("L"); e.setAttribute("d", v ? `M${d}Z` : ""); }
  }
  // línies que recorren la bola: es parteixen en trossets perquè es corben. Una llista de línies; entre dues, un tall
  const linies = LL => LL.flatMap(L => [...L.flatMap(([a, b], i) => { if (!i) return [[a, b]]; const [c, d] = L[i - 1], n = Math.max(1, Math.ceil(Math.hypot(a - c, b - d) / 9)); return Array.from({ length: n }, (_, k) => [+(c + (a - c) * (k + 1) / n).toFixed(1), +(d + (b - d) * (k + 1) / n).toFixed(1)]); }), ["x", "x"]]);

  // ---- roques: una malla de cares planes. Cada cara agafa el to segons com li pega el sol
  const atzar = llavor => { let s = llavor; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
  function malla(llavor, forma, rugos) {
    const t = (1 + Math.sqrt(5)) / 2, V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]], q = atzar(llavor), u = v => { const h = Math.hypot(...v); return v.map(a => a / h); }, mig = {};
    const F0 = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    const M = (a, b) => mig[a < b ? `${a},${b}` : `${b},${a}`] ??= V.push(V[a].map((v, i) => (v + V[b][i]) / 2)) - 1, F = F0.flatMap(([a, b, c]) => { const x = M(a, b), y = M(b, c), z = M(c, a); return [[a, x, z], [b, y, x], [c, z, y], [x, y, z]]; });
    return { V: V.map(v => { const k = 1 - rugos * q(); return u(v).map((a, i) => a * k * forma[i]); }), F };
  }
  const creu = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = v => { const h = Math.hypot(...v) || 1; return v.map(a => a / h); }, punt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), tons = (L, n) => Array.from({ length: n }, (_, i) => { const x = i / (n - 1) * (L.length - 1), k = Math.min(L.length - 2, Math.floor(x)), a = hex(L[k]), b = hex(L[k + 1]); return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * (x - k))).join()})`; });
  const pathsMalla = (T, g = 0.014) => T.map(c => `<path fill="${c}" stroke="${c}" stroke-width="${g}" stroke-linejoin="round"/>`).join("");
  // P: els punts ja girats; pal: on comença la paleta de cada cara; n: tons per paleta
  function pintaMalla(E, P, F, llum, n, pal = () => 0) {
    const D = E.map(() => ""); F.forEach((c, i) => { if (!c) return; const [a, b, d] = c.map(k => P[k]), N = unit(creu([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [d[0] - a[0], d[1] - a[1], d[2] - a[2]])), s = punt(N, a) < 0 ? -1 : 1; if (N[2] * s <= 0) return;
      const l = Math.max(0, Math.min(0.999, 0.34 + 0.62 * punt(N, llum) * s + 0.1 * N[2] * s)); D[pal(i) + Math.floor(l * n)] += `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}L${f(d[0])} ${f(d[1])}Z`; }); E.forEach((e, i) => { if (e._d !== D[i]) e.setAttribute("d", e._d = D[i]); });
  }
  const contorn = P => { const S = P.map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), z = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), m = L => { const H = []; for (const p of L) { while (H.length > 1 && z(H.at(-2), H.at(-1), p) <= 0) H.pop(); H.push(p); } H.pop(); return H; }; return [...m(S), ...m(S.reverse())]; };
  const pol = L => L.length ? `M${L.map(p => `${f(p[0])} ${f(p[1])}`).join("L")}Z` : "";
  // la capa de llum d'un planeta, amb la silueta d'ara
  const silueta = (g, d, vora = d) => { const L = g._ll ||= [...(g.closest(".tdsp-planet, .tdsp-retrat")?.querySelectorAll(".tdsp-ll > path") || [])]; L.forEach((e, i) => e.setAttribute("d", i === 2 ? vora : d)); };
  return { G, f, p3, d3, r3, c3, anell, vista, enganxa, linies, malla, atzar, creu, unit, punt, tons, pathsMalla, pintaMalla, contorn, pol, silueta };
})();
const TD_LLUM3 = td3.unit([-0.55, -0.5, 0.67]); // (a la fitxa, la llum ve de dalt a l'esquerra)
const td3Quiet = matchMedia("(prefers-reduced-motion: reduce)");
// t: segons. Giren a poc a poc: amb un de cada dos quadres en tenen prou, i així mai es calculen tots alhora
let td3Quadre = 0;
function tdMou3(t, tots = false) {
  const n = td3Quadre++; document.querySelectorAll("#space:not([hidden]) .t3, #ship:not([hidden]) .t3").forEach((g, i) => { if (!tots && g._fet && (i + n) % 2) return; const M = TD_COSSOS3[g.dataset.m]; if (!M || (td3Quiet.matches && g._fet)) return; g._fet = true;
    const ang = (td3Quiet.matches ? 0 : t / tdDiaDe(g.dataset.m) * 2 * Math.PI) + (M.fase || 0); M.mou(g, { t, ang, V: td3.vista(ang, (M.tomba || 0) * td3.G), llum: g._llum || TD_LLUM3 }); });
}
// on li ve el sol a un planeta del mapa (x, y, z: tdOrbitAt)
const tdLlum3 = (g, x, y, z) => { const e = g.querySelector(".t3"); if (e) e._llum = td3.unit([800 - x, 450 - y, Math.max(-300, -z * 2300) + 350]); };
