#!/usr/bin/env node
// ===== SALES DE LA GLACERA (generador, acte 2, planeta 4) =====
// El planeta de gel i aurora. L'Oblit hi té dues cares contràries: el Zero Absolut (ho congela tot, Informàtica) i el Desgel
// (ho fon tot, Forestal). Tres escenes amb el motor de perspectiva i els mateixos punts que les altres sales:
//  - l'Arxiu polar (Informàtica, Marc): una cova dins del gel on es guarden les dades del món; per la boca es veu l'aurora;
//  - la Cabana de la taigà (Forestal, Alba): de troncs, amb la llar de foc, el banc de llavors i un finestral a la neu
//    (cada sala té la distribució de les del seu jugador: el portal d'Alba, al fons a l'esquerra; l'arxiu, a la dreta);
//  - el Vestíbul: la vall nevada de nit, amb l'entrada de la mina de gel, la cabana i el raig de la nau.
// (28/12) La Glacera reviu amb els dies de veres (js/td/primavera.js), quan l'anell de l'Estació es tanca. Ací es diu què canvia:
//  - una capa amb gd: "herba" | "roca" | "serra" | "neu" (només el que és blanc) es torna d'eixe color a poc a poc (els colors en MAJÚSCULES no es toquen); amb nou, només ix si ha reviscut;
//  - marques dins de les opacitats: ~b:dia~ (se'n va eixe dia), ~v:dia~ (apareix), ~c:dia~ (clapa de neu, fins eixe dia), ~p:n~ (la casa n del poble),
//    ~d~ (llum de dia), ~n~ (nit) i ~x~ (la vinyeta).
// Escriu js/data/td-glacera-art.js. Ús: node tools/sala-glacera.js [--preview-i f.svg] [--preview-f f.svg] [--preview-h f.svg]
const fs = require("fs"), path = require("path");
const { camera, r } = require("./perspectiva");

const cam = camera({ cx: 800, cy: 380, eye: 1.7, d: 4, f: 1500 });
const { P, poly, box, face, quad, shadow, line, bbox, corners } = cam;
const W = 4.5, H = 4.5, BACK = 9;
const CY = "#7fe8ff", GR = "#5cf0a8", VI = "#a78bff", AM = "#ffc86a", RO = "#ff7a6a";
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let seedN = 5; const rn = () => (seedN = (seedN * 16807) % 2147483647) / 2147483647; // (l'atzar del que és nou: el dibuix de sempre no canvia)
const pt = (...a) => P(...a).map(r).join(" ");
const pathOn = (fn, pts) => "M" + pts.map(([u, v]) => pt(...fn(u, v))).join(" L");
const glow = (d, c, w = 4) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${c}" stroke-width="${w * 2.8}" opacity="0.16"/><path d="${d}" stroke="${c}" stroke-width="${w}"/></g>`;
const ring = (x, z, rx, rz, n = 48, y = 0.005) => "M" + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return pt(x + Math.cos(a) * rx, y, z + Math.sin(a) * rz); }).join(" L") + " Z";
const mix = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const ramp = (cs, t) => { t = Math.max(0, Math.min(0.999, t)) * (cs.length - 1); const i = Math.floor(t); return mix(cs[i], cs[i + 1], t - i); };
const SIGN_EXIT = `<rect width="68" height="28" rx="3" fill="#1e9e4a" stroke="#fff" stroke-width="1.5"/><path d="M8 14 H22 M17 8 L23 14 L17 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="46" y="4" width="14" height="20" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="36" cy="8" r="3" fill="#fff"/><path d="M35 12 L33 20 M33 16 L29 18 M35 14 L40 16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;

const FLORS = ["#FF9AD0", "#FFE27A", "#FFFFFF", "#C98AFF", "#FF7A6A"];
// una flor o una mata d'herba (en cm, origen als peus); el dia que ix, a la marca
const flor = (x, z, d, c, h = 14) => at(`<g opacity="~v:${d.toFixed(1)}~"><path d="M0 0 Q2 ${-h * 0.5} 0 ${-h} M0 -3 q6 -5 8 -9" stroke="#3F8A48" stroke-width="2.4" fill="none" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(a => `<ellipse transform="translate(0 ${-h}) rotate(${a})" cy="-3.6" rx="2.6" ry="3.8" fill="${c}"/>`).join("")}<circle cy="${-h}" r="2.2" fill="#FFC23F"/></g>`, x, z);
const mata = (x, z, d, k = 1) => at(`<g opacity="~v:${d.toFixed(1)}~"><path d="M-10 0 Q-12 ${-12 * k} -16 ${-18 * k} M-4 0 Q-4 ${-16 * k} -6 ${-26 * k} M3 0 Q4 ${-14 * k} 6 ${-23 * k} M9 0 Q12 ${-10 * k} 17 ${-15 * k}" stroke="#4F9A48" stroke-width="3" fill="none" stroke-linecap="round"/></g>`, x, z);
// el cel de dia: el blau, el sol i dos núvols, damunt del de nit
const dia = (x, y, w, h, sx, sy, k = 1) => `<g opacity="~d~"><rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="url(#gl-dia)"/><circle cx="${r(sx)}" cy="${r(sy)}" r="${r(120 * k)}" fill="#FFF4C8" opacity="0.3"/><circle cx="${r(sx)}" cy="${r(sy)}" r="${r(52 * k)}" fill="#FFF0B0"/>${[[-300, -30, 1.2], [340, 46, 0.9], [620, -70, 1.4]].map(([a, b, q]) => `<g class="gl-nuvol" transform="translate(${r(sx + a * k)} ${r(sy + b * k)}) scale(${r(q * k)})" fill="#FFFFFF" opacity="0.9"><ellipse rx="70" ry="18"/><ellipse cx="-16" cy="-14" rx="34" ry="20"/><ellipse cx="22" cy="-10" rx="26" ry="15"/></g>`).join("")}</g>`;
// heura que penja, amb flors
const heura = (x, y, l, d, w = 5) => { let q = `M${r(x)} ${r(y)}`, f = ""; for (let i = 1; i <= 5; i++) { const a = x + Math.sin(i * 1.9 + x) * w * 1.6, b = y + l * i / 5; q += ` L${r(a)} ${r(b)}`; f += `<ellipse cx="${r(a + (i % 2 ? w : -w))}" cy="${r(b)}" rx="${r(w * 1.3)}" ry="${r(w * 0.75)}" fill="${i % 2 ? "#5FAA50" : "#4A9044"}" transform="rotate(${i % 2 ? 28 : -28} ${r(a)} ${r(b)})"/>${i % 2 ? "" : `<circle cx="${r(a)}" cy="${r(b)}" r="${r(w * 0.62)}" fill="${FLORS[(i + Math.round(x)) % 5]}"/>`}`; }
  return `<g opacity="~v:${d.toFixed(1)}~"><path d="${q}" stroke="#4A8A44" stroke-width="${r(w * 0.6)}" fill="none" stroke-linejoin="round"/>${f}</g>`; };
// ---- el cel de nit amb l'aurora: cortines verticals que onegen (gl-aur: només canvia l'opacitat)
function aurora(x0, y0, w, h, n = 3) {
  // (tires verticals, cada una amb el seu degradat: així la vora de baix ondula i es fon, i els plecs es veuen com raigs)
  const L = [["gl-a1", 0.2, 0.5, 0.95], ["gl-a2", 0.02, 0.44, 0.75], ["gl-a1", 0.36, 0.34, 0.5]];
  return L.slice(0, n).map(([g, dy, hk, op], k) => {
    const N = w > 2000 ? 110 : 40; let q = "";
    const X = u => x0 + w * u + Math.sin(u * 9 + k * 1.7) * w * 0.03, Y = u => y0 + h * (dy + hk + Math.sin(u * 7 + k * 2.1) * 0.08 + Math.sin(u * 17 + k) * 0.025);
    for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1.25) / N, t = h * hk * (0.72 + 0.28 * Math.sin(a * 23 + k * 3) + (i % 3) * 0.05), sl = w * 0.02;
      q += `<path d="M${r(X(a))} ${r(Y(a))} L${r(X(b))} ${r(Y(b))} L${r(X(b) + sl)} ${r(Y(b) - t)} L${r(X(a) + sl)} ${r(Y(a) - t)} Z" opacity="${(0.55 + 0.45 * Math.abs(Math.sin(i * 1.9 + k))).toFixed(2)}"/>`; }
    return `<g class="gl-aur" style="animation-delay:${-k * 3}s" opacity="${op}" fill="url(#${g})">${q}</g>`;
  }).join("");
}
const stars = (x0, y0, w, h, n) => Array.from({ length: n }, () => `<circle cx="${r(x0 + rnd() * w)}" cy="${r(y0 + rnd() * h)}" r="${r(0.8 + rnd() * 1.3)}" fill="#e8f6ff" opacity="${(0.3 + rnd() * 0.6).toFixed(2)}"/>`).join("");
// una serralada nevada: el perfil i, de cada cim, la cara clara
function mountains(x0, x1, base, hh, n, dark, lit) {
  let s = "", w = (x1 - x0) / n;
  for (let i = -0.5; i < n + 0.5; i++) {
    const cx = x0 + (i + 0.5 + rnd() * 0.4) * w, h = hh * (0.55 + rnd() * 0.45), a = w * (0.8 + rnd() * 0.3), b = w * (0.8 + rnd() * 0.3);
    s += `<path d="M${r(cx - a)} ${r(base)} L${r(cx - a * 0.4)} ${r(base - h * 0.55)} L${r(cx)} ${r(base - h)} L${r(cx + b * 0.35)} ${r(base - h * 0.6)} L${r(cx + b)} ${r(base)} Z" fill="${dark}"/>`;
s += `<path d="M${r(cx)} ${r(base - h)} L${r(cx - a * 0.4)} ${r(base - h * 0.55)} L${r(cx - a * 0.62)} ${r(base - h * 0.34)} L${r(cx - a * 0.4)} ${r(base - h * 0.4)} L${r(cx - a * 0.3)} ${r(base - h * 0.26)} L${r(cx - a * 0.12)} ${r(base - h * 0.42)} L${r(cx + b * 0.06)} ${r(base - h * 0.3)} L${r(cx - b * 0.02)} ${r(base - h * 0.62)} Z" fill="${lit}"/><path d="M${r(cx)} ${r(base - h)} L${r(cx + b * 0.35)} ${r(base - h * 0.6)} L${r(cx + b * 0.2)} ${r(base - h * 0.56)} L${r(cx + b * 0.06)} ${r(base - h * 0.3)} L${r(cx - b * 0.02)} ${r(base - h * 0.62)} Z" fill="${mix(lit, dark, 0.45)}"/>`;
  }
  return s;
}
// una pícea amb neu (en cm, origen als peus); lean: tomba (els «arbres borratxos» del permafrost que es desfà)
function spruce(h = 300, snow = 1, lean = 0) {
  let s = `<rect x="-6" y="${-h * 0.14}" width="12" height="${h * 0.14}" fill="#3a2a24"/>`;
  const n = 5;
  for (let i = 0; i < n; i++) {
    const y = -h * (0.1 + i * 0.165), w = h * (0.25 - i * 0.04), t = y - h * 0.27;
    s += `<path d="M0 ${r(t)} L${r(w)} ${r(y)} Q${r(w * 0.5)} ${r(y - 8)} 0 ${r(y + 6)} Q${r(-w * 0.5)} ${r(y - 8)} ${r(-w)} ${r(y)} Z" fill="${i % 2 ? "#1d4a48" : "#173e40"}"/>`;
    if (snow) s += `<path d="M0 ${r(t)} L${r(w * 0.62)} ${r(y - h * 0.1)} Q${r(w * 0.3)} ${r(y - h * 0.13)} ${r(w * 0.1)} ${r(y - h * 0.07)} Q${r(-w * 0.2)} ${r(y - h * 0.14)} ${r(-w * 0.62)} ${r(y - h * 0.1)} Z" fill="#d4ebf6"/>`;
  }
  return `<g transform="rotate(${lean})">${s}</g>`;
}
const at = (svg, x, z, y = 0) => { const [a, b] = P(x, y, z); return `<g transform="translate(${r(a)} ${r(b)}) scale(${(cam.scale(z) / 100).toFixed(3)})">${svg}</g>`; };
// un munt de neu al terra
const drift = (x, z, w, h, c = "#cfe6f4", d = "#9cc4de") => at(`<path d="M${-w} 4 Q${-w * 0.7} ${-h * 0.7} ${-w * 0.2} ${-h} Q${w * 0.35} ${-h * 1.1} ${w * 0.6} ${-h * 0.5} Q${w * 0.85} ${-h * 0.2} ${w} 4 Z" fill="${d}"/><path d="M${-w * 0.85} 0 Q${-w * 0.6} ${-h * 0.72} ${-w * 0.2} ${-h} Q${w * 0.2} ${-h * 1.05} ${w * 0.3} ${-h * 0.8} Q${-w * 0.1} ${-h * 0.4} ${-w * 0.85} 0 Z" fill="${c}"/>`, x, z);
const skyDefs = `<linearGradient id="gl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060b22"/><stop offset="0.55" stop-color="#0d2446"/><stop offset="1" stop-color="#1e5470"/></linearGradient>
  <linearGradient id="gl-dia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F94E8"/><stop offset="1" stop-color="#D8F0FF"/></linearGradient>
  <linearGradient id="gl-a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5cff" stop-opacity="0"/><stop offset="0.35" stop-color="#6a7cff" stop-opacity="0.28"/><stop offset="0.8" stop-color="#4cf0a0" stop-opacity="0.7"/><stop offset="1" stop-color="#9affc8" stop-opacity="0"/></linearGradient>
  <linearGradient id="gl-a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6ad0" stop-opacity="0"/><stop offset="0.45" stop-color="#a86aff" stop-opacity="0.35"/><stop offset="0.85" stop-color="#4adcf0" stop-opacity="0.6"/><stop offset="1" stop-color="#a0f0ff" stop-opacity="0"/></linearGradient>
  <filter id="gl-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="pv-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>`;
const vignette = (id, c) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="${c}" stop-opacity="0.6"/></radialGradient>`;
const vigRect = id => `<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#${id})" opacity="~x~" pointer-events="none"/>`;
const PORTAL = () => { const [cx, cy] = P(0, 2.05, BACK - 0.05), sc = cam.scale(BACK); return { cx: r(cx), cy: r(cy), rx: r(sc * 1.05), ry: r(sc * 1.35) }; };
const portalIn = (o, id, cs) => `<ellipse class="sl-portal-fill" cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}" fill="url(#${id})"/>
  <g class="sl-swirl" style="transform-origin:${o.cx}px ${o.cy}px">${[0.84, 0.62, 0.4].map((k, i) => `<ellipse cx="${o.cx}" cy="${o.cy}" rx="${r(o.rx * k)}" ry="${r(o.ry * k)}" fill="none" stroke="${cs[i % cs.length]}" stroke-width="2.6" stroke-dasharray="${26 - i * 6} ${12 + i * 5}" stroke-linecap="round" opacity="0.7"/>`).join("")}</g>`;
const student = (add, rug, x = 1.9, z = 2.4) => { const [sx, sy] = P(x, 0, z), k = cam.scale(z) / 100;
  add(`${rug}<ellipse cx="${r(sx)}" cy="${r(sy)}" rx="${r(46 * k)}" ry="${r(10 * k)}" fill="#04101c" opacity="0.35"/><g transform="translate(${r(sx)} ${r(sy)}) scale(${k.toFixed(3)})"><g transform="translate(-50 -101)">%STUDENT%</g></g>`,
    { spot: "student", title: "Estudiant: artefactes", hit: [r(sx - 60 * k), r(sy - 112 * k), r(120 * k), r(120 * k)] }); };
const glyphs = (x, y, z, a) => { const [gx, gy] = P(x, y, z), gk = cam.scale(z) / 100;
  return `<g class="sl-float" transform="translate(${r(gx)} ${r(gy)}) scale(${gk.toFixed(3)})" font-family="ui-monospace, monospace" font-weight="700" font-size="13">${a.map(([t, c], i) => `<text class="sl-glyph" x="${-26 + i * 21}" y="${i === 1 ? -9 : 0}" fill="${c}">${t}</text>`).join("")}</g>`; };
const letter = (x0, x1, y0, y1, z) => { const cf = face({ x0, x1, y0, y1, z0: z, z1: z }, "front"), cp = (u, v) => pt(...cf(u, v));
  return `<g class="td-mailbox-letter">${quad(cf, 0, 0, 1, 1, `fill="#fffaf0" stroke="#c9b48a" stroke-width="1"`)}<path d="M${cp(0, 0)} L${cp(0.5, 0.55)} L${cp(1, 0)}" fill="none" stroke="#c9b48a" stroke-width="1.2"/></g>`; };

// =====================================================================================================================
// L'Arxiu polar (Informàtica): una cova de gel tallada en cares (triangles ombrejats segons on els pega la llum), amb marcs
// d'acer de mina, i la boca al fons. El Zero Absolut hi ha anat entrant: gebre, caramells i coses atrapades dins del gel.
function arxiu() {
  seed = 11;
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const ICE = ["#081a36", "#0f3158", "#1c5684", "#3f8fb8", "#9ad8ec"];
  const ST = { front: "#33475c", side: "#23344a", top: "#4a6178", bottom: "#1a2a3c" };
  {
    let s = "";
    // el que es veu per la boca de la cova
    const [ax, ay] = P(-W, H + 0.4, BACK), [bx, by] = P(W, 0, BACK), w = bx - ax, h = by - ay;
    s += `<rect x="${r(ax)}" y="${r(ay)}" width="${r(w)}" height="${r(h)}" fill="url(#gl-sky)"/>` + `<g opacity="~n~">${stars(ax, ay, w, h * 0.6, 50)}${aurora(ax, ay, w, h * 0.95)}</g>` + dia(ax, ay, w, h, ax + w * 0.24, ay + h * 0.36, 0.7);
    add(s); s = mountains(ax, bx, by - 8, h * 0.4, 5, "#23507a", "#8FBCD8"); add(s, { gd: "serra" }); s = mountains(ax, bx, by, h * 0.17, 8, "#3a7298", "#d4ebf6");
    s += `<rect x="${r(ax)}" y="${r(by - 16)}" width="${r(w)}" height="20" fill="#cfe6f4"/>`; add(s, { gd: "herba" }); s = "";
    // la cova: anells d'un perfil arredonit, de la boca cap a la càmera
    const NA = 16, zs = [-1.6, 1.1, 2.2, 3.3, 4.4, 5.5, 6.6, 7.8, BACK], G = zs.map((z, j) => Array.from({ length: NA + 1 }, (_, i) => {
      const a = Math.PI * i / NA, c = Math.cos(a), sn = Math.sin(a), low = sn < 0.75;
      const k = low ? 1 + (rnd() - 0.2) * 0.02 : 1 - rnd() * 0.12;
      return [-Math.sign(c) * Math.abs(c) ** 0.5 * (W + 0.1) * k, i === 0 || i === NA ? 0 : Math.abs(sn) ** 0.75 * (H + 0.35) * k, z + (j && j < zs.length - 1 ? (rnd() - 0.5) * 0.7 : 0)];
    }));
    const tri = (a, b, c) => { const u = b.map((v, i) => v - a[i]), v = c.map((q, i) => q - a[i]);
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(q => q / l);
      const m = [0, 1, 2].map(i => (a[i] + b[i] + c[i]) / 3), L = [0 - m[0], 2.4 - m[1], 9.6 - m[2]], d = Math.hypot(...L);
      const k = Math.abs(n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / d, t = 0.08 + k * 0.5 * (4.2 / (d + 1.6)) + (rnd() - 0.5) * 0.1 + (m[2] / BACK) * 0.16, col = ramp(ICE, t);
      return poly([a, b, c], `fill="${col}" stroke="${col}" stroke-width="1"`); };
    for (let j = zs.length - 2; j >= 0; j--) for (let i = 0; i < NA; i++) { const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i], d = G[j + 1][i + 1];
      s += (i + j) % 2 ? tri(a, b, c) + tri(b, d, c) : tri(a, b, d) + tri(a, d, c); }
    // la vora de la boca: un marc de gel gros i irregular, més clar per dins
    const rim = Array.from({ length: 23 }, (_, i) => { const a = Math.PI * i / 22, k = 0.86 + rnd() * 0.09; return [-Math.cos(a) * W * k, Math.max(0, Math.sin(a) ** 0.8 * H * k), BACK]; });
    const O = rim.map((p, i) => { const a = Math.PI * i / 22; return [-Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.5 * (W + 0.35), Math.sin(a) ** 0.6 * (H + 0.75), BACK]; });
    for (let i = 0; i < 22; i++) for (const t of [[rim[i], rim[i + 1], O[i]], [rim[i + 1], O[i + 1], O[i]]]) { const c = ramp(ICE, 0.42 + rnd() * 0.24); s += poly(t, `fill="${c}" stroke="${c}"`); }
    s += `<path d="M${rim.map(p => pt(...p)).join(" L")}" fill="none" stroke="#a8e4f4" stroke-width="5" stroke-linejoin="round" opacity="0.75"/>`;
    // el terra: gel polit en lloses irregulars, amb la llum de la boca
    s += poly([[-W - 0.5, 0, -1.6], [W + 0.5, 0, -1.6], [W + 0.5, 0, BACK], [-W - 0.5, 0, BACK]], `fill="url(#gi-floor)"`);
    const FX = 7, FZ = 7, F = Array.from({ length: FZ + 1 }, (_, j) => Array.from({ length: FX + 1 }, (_, i) => [-W + i * 2 * W / FX + (i && i < FX ? (rnd() - 0.5) * 0.7 : 0), 0, j * BACK / FZ + (j && j < FZ ? (rnd() - 0.5) * 0.6 : 0)]));
    for (let j = 0; j < FZ; j++) for (let i = 0; i < FX; i++) if (rnd() < 0.7) s += poly([F[j][i], F[j][i + 1], F[j + 1][i + 1], F[j + 1][i]], `fill="${rnd() < 0.5 ? "#bfeeff" : "#04142c"}" opacity="${(0.04 + rnd() * 0.09).toFixed(2)}"`);
    s += `<path d="M${pt(-1.2, 0.002, BACK)} L${pt(1.2, 0.002, BACK)} L${pt(1.9, 0.002, 3)} L${pt(-1.9, 0.002, 3)} Z" fill="url(#gi-refl)"/>`;
    // clivells al gel del terra
    for (const pts of [[[-3.4, 2.2], [-2.9, 2.9], [-3.1, 3.6], [-2.4, 4.4]], [[3.4, 6.6], [2.6, 5.9], [2.7, 5.2], [1.9, 4.9]], [[-0.6, 1.3], [0.1, 1.7], [0.5, 1.5], [1.0, 1.8]]])
      s += `<path d="M${pts.map(([x, z]) => pt(x, 0.003, z)).join(" L")}" fill="none" stroke="#d8f6ff" stroke-width="2.2" stroke-linejoin="round" opacity="0.45"/>`;
    add(s, { gd: "roca" });
    { // l'heura que entra per la boca, i les flors del llindar
      let q = ""; for (let i = 2; i < 21; i++) if (i % 2 === 0) { const [a, b] = P(...rim[i]); q += heura(a, b, 60 + rn() * 100, 6 + rn() * 14, 7); }
      for (let i = 0; i < 46; i++) { const e = i % 2 ? 1 : -1, x = e * (1.7 + rn() * 2.4), z = i % 3 ? 7.4 + rn() * 1.5 : 4.6 + rn() * 3; q += i % 3 ? flor(x, z, 6 + rn() * 22, FLORS[i % 5], 12 + rn() * 8) : mata(x, z, 4 + rn() * 8); }
      add(q, { nou: true }); }
  }
  // marcs d'acer de la mina, amb una llum penjada, i neu entrada pels costats
  {
    let s = "";
    for (const z of [7.9, 5.7]) {
      s += box({ x0: -4.0, x1: 4.0, y0: 3.72, y1: 3.92, z0: z, z1: z + 0.16 }, ST);
      for (const x of [-3.95, 3.8]) s += box({ x0: x, x1: x + 0.16, y0: 0, y1: 3.75, z0: z, z1: z + 0.16 }, ST);
      for (const sx of [-1, 1]) s += line([sx * 3.8, 3.2, z], [sx * 3.2, 3.74, z], `stroke="#33475c" stroke-width="${z > 6 ? 7 : 9}"`);
      // neu i caramells damunt i davall de la biga
      const edge = Array.from({ length: 17 }, (_, i) => pt(-4 + i * 0.5, 3.92 + (i % 2 ? 0.09 : 0.03), z)).join(" L");
      s += `<path d="M${pt(-4, 3.9, z)} L${edge} L${pt(4, 3.9, z)} Z" fill="#dff2fb"/>`;
      for (let i = 0; i < 15; i++) { const x = -3.7 + i * 0.52 + rnd() * 0.2, l = 0.1 + rnd() * 0.34; if (Math.abs(x) < 0.35) continue; s += `<path d="M${pt(x - 0.045, 3.72, z)} L${pt(x + 0.045, 3.72, z)} L${pt(x, 3.72 - l, z)} Z" fill="#C4ECFA" opacity="~b:${(2 + i * 0.45).toFixed(1)}~"/>`; }
    }
    for (const [x, on] of [[-2.4, 1], [2.4, 1]]) { const [lx, ly] = P(x, 3.3, 5.7), k = cam.scale(5.7) / 100;
      s += `<path d="M${pt(x, 3.74, 5.7)} L${r(lx)} ${r(ly)}" stroke="#23344a" stroke-width="3"/><circle cx="${r(lx)}" cy="${r(ly + 10 * k)}" r="${r(70 * k)}" fill="url(#gi-lamp)" class="ab-lamp"/><path d="M${r(lx - 15 * k)} ${r(ly + 8 * k)} L${r(lx - 7 * k)} ${r(ly - 4 * k)} H${r(lx + 7 * k)} L${r(lx + 15 * k)} ${r(ly + 8 * k)} Z" fill="#4a6178"/><rect x="${r(lx - 9 * k)}" y="${r(ly + 8 * k)}" width="${r(18 * k)}" height="${r(5 * k)}" rx="2" fill="#fff2cf"/>`; }
    s += drift(-3.5, 8.5, 90, 34) + drift(3.5, 8.6, 100, 40) + drift(4.1, 5.5, 50, 26) + drift(-3.7, 5.6, 46, 22);
    add(s, { gd: "neu" });
  }
  // ---- eixida (paret esquerra, al fons): la porta de l'arxiu, d'acer amb gebre
  {
    let s = "";
    const dB = { x0: -W + 0.12, x1: -W + 0.2, y0: 0, y1: 2.4, z0: 6.5, z1: 7.7 }, df = face(dB, "right");
    s += box({ x0: -W - 0.1, x1: -W + 0.16, y0: 0, y1: 2.62, z0: 6.32, z1: 7.86 }, ST);
    s += quad(df, 0, 0, 1, 1, `fill="url(#gi-steel)" stroke="#12202e" stroke-width="2"`) + quad(df, 0.12, 0.1, 0.88, 0.42, `fill="#1b2c3e"`) + quad(df, 0.12, 0.5, 0.88, 0.94, `fill="#1b2c3e"`);
    s += quad(df, 0.24, 0.15, 0.76, 0.34, `fill="#ffe2a0" opacity="0.9"`) + `<path d="${pathOn(df, [[0.08, 0.46], [0.92, 0.46]])}" stroke="#9fb4c6" stroke-width="5" stroke-linecap="round"/>`;
    s += `<path d="${pathOn(df, [[0, 1], [0, 0.78], [0.12, 0.88], [0.3, 0.92], [0.55, 0.97], [1, 0.93], [1, 1]])} Z" fill="#dff2fb" opacity="~b:5~"/>`;
    const sp = (u, v) => P(...df(u, v));
    s += `<g transform="${cam.affine(sp(0.12, -0.21), sp(0.88, -0.21), sp(0.12, -0.07), 68, 28)}">${SIGN_EXIT}</g>`;
    add(s, { spot: "exit", title: "Porta de l'arxiu: tornar", hit: bbox([...corners(dB), df(0.5, -0.22)]) });
  }
  // ---- portal dels mons: la porta redona de la cambra cuirassada de l'arxiu, oberta a l'aurora
  {
    const o = PORTAL(); let s = "";
    s += `<ellipse cx="${o.cx}" cy="${o.cy}" rx="${r(o.rx * 1.6)}" ry="${r(o.ry * 1.35)}" fill="url(#gi-pglow)"/>`;
    s += `<ellipse cx="${o.cx}" cy="${o.cy}" rx="${r(o.rx * 1.24)}" ry="${r(o.ry * 1.18)}" fill="#22364a"/><ellipse cx="${o.cx}" cy="${o.cy}" rx="${r(o.rx * 1.17)}" ry="${r(o.ry * 1.13)}" fill="none" stroke="#5c7890" stroke-width="7"/>`;
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<circle cx="${r(o.cx + Math.cos(a) * o.rx * 1.17)}" cy="${r(o.cy + Math.sin(a) * o.ry * 1.13)}" r="4.4" fill="#a9c0d2"/>`; }
    s += portalIn(o, "gi-portal", [CY, GR, VI]) + `<ellipse cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}" fill="none" stroke="${CY}" stroke-width="4"/>`;
    // gebre que li creix per la vora, en dues taques (dalt a la dreta i baix a l'esquerra)
    let ic = ""; for (const [a0, a1, n] of [[-1.45, -0.25, 9], [2.0, 2.95, 7]]) { const p = (q, k) => `${r(o.cx + Math.cos(q) * o.rx * k)} ${r(o.cy + Math.sin(q) * o.ry * k)}`, O = [], I = [];
      for (let i = 0; i <= n * 2; i++) { const q = a0 + (a1 - a0) * i / (n * 2), m = Math.sin(Math.PI * i / (n * 2)); O.push(p(q, 1 + 0.2 * m)); I.push(p(q, 1 - m * (i % 2 ? 0.07 : 0.02) - m * rnd() * 0.05)); }
      ic += `<path d="M${O.join(" L")} L${I.reverse().join(" L")} Z" fill="#d8f4fd" opacity="~b:9~"/>`; }
    s += ic + box({ x0: -1.5, x1: 1.5, y0: 0, y1: 0.18, z0: BACK - 0.7, z1: BACK }, ST) + `<path d="M${pt(-1.5, 0.18, BACK - 0.7)} Q${pt(-0.9, 0.3, BACK - 0.7)} ${pt(-0.3, 0.19, BACK - 0.7)} T${pt(1.5, 0.18, BACK - 0.7)}" stroke="#dff2fb" stroke-width="7" fill="none" stroke-linecap="round" opacity="~b:6~"/>`;
    add(s, { spot: "worlds", title: "Cambra cuirassada oberta a l'aurora: anar a un món (combat)", hit: [r(o.cx - o.rx * 1.24), r(o.cy - o.ry * 1.18), r(o.rx * 2.48), r(o.ry * 2.36)], portal: [o.cx, o.cy, o.rx, o.ry] });
  }
  // ---- cristall de les millores: dins d'un bloc de gel tallat, damunt d'un peu d'acer
  {
    let s = ""; const x = 2.95, z = 7.0, pB = { x0: x - 0.36, x1: x + 0.36, y0: 0, y1: 0.42, z0: z - 0.3, z1: z + 0.3 };
    s += shadow(pB, 0.1, 0.35) + box(pB, ST);
    const [cx, cy] = P(x, 1.5, z), k = cam.scale(z) / 100;
    s += `<g transform="translate(${r(cx)} ${r(cy)}) scale(${k.toFixed(3)})"><ellipse rx="90" ry="130" fill="url(#gi-pglow)" opacity="0.7"/><path d="M-36 108 L-46 34 L-38 -62 L-14 -112 L20 -104 L44 -50 L46 40 L34 108 Z" fill="url(#gi-block)" stroke="#eafaff" stroke-width="2.6" stroke-linejoin="round"/></g>`;
    s += `<g class="sl-crystal" transform="translate(${r(cx)} ${r(cy)}) scale(${(k * 0.92).toFixed(3)})"><g class="sl-bob">%CRYSTAL%</g></g>`;
    s += `<g transform="translate(${r(cx)} ${r(cy)}) scale(${k.toFixed(3)})" fill="none" stroke="#f0fcff" stroke-linejoin="round"><path d="M-38 -62 L-8 -48 L-14 -112 M-8 -48 L44 -50 M-8 -48 L-20 60 L-46 34 M-20 60 L-36 108 M-20 60 L46 40" stroke-width="1.4" opacity="0.4"/><path d="M-32 -50 L-37 20" stroke-width="5" opacity="0.6" stroke-linecap="round"/></g>`;
    add(s, { spot: "upgrades", title: "Cristall dins d'un bloc de gel: millores (vida, maná, saber)", hit: bbox([...corners(pB), [x, 2.7, z]]) });
  }
  // ---- arxiu de pel·lícules (paret esquerra): capses redones i cartutxos, amb gebre
  {
    let s = ""; const shB = { x0: -W + 0.1, x1: -W + 0.6, y0: 0, y1: 3.1, z0: 2.6, z1: 5.0 }, sf = face(shB, "right");
    s += box(shB, { front: "#23344a", side: "#3b5066", top: "#4a6178" }) + quad(sf, 0.03, 0.03, 0.97, 0.97, `fill="#0b1826"`);
    for (let row = 0; row < 5; row++) {
      const v0 = 0.04 + row * 0.19, v1 = v0 + 0.165;
      for (let i = 0; i < 9; i++) {
        const u = 0.05 + i * 0.1, m = (i * 5 + row * 3) % 7;
        if (row === 2 && i > 2 && i < 6) continue; // (el buit de la fitxa)
        if (m < 3) { const c = ["#c9a24a", "#8fb0c4", "#b8604e"][m]; // una capsa redona de pel·lícula, de cara
          const [px, py] = P(...sf(u + 0.047, v0 + 0.1)), [, qy] = P(...sf(u + 0.047, v0 + 0.165)), [qx] = P(...sf(u + 0.093, v0 + 0.1)), ry = Math.abs(qy - py), rx = Math.abs(qx - px);
          s += `<ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(rx)}" ry="${r(ry)}" fill="${c}" stroke="#0b1826" stroke-width="1.4"/><ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(rx * 0.32)}" ry="${r(ry * 0.32)}" fill="#0b1826"/>`; }
        else s += quad(sf, u, v0 + 0.02 + (m % 2) * 0.015, u + 0.085, v1, `fill="${["#2f6f92", "#466a86", "#27506e", "#5f8aa6"][m - 3]}" stroke="#0b1826" stroke-width="1.2"`) + quad(sf, u + 0.015, v0 + 0.08, u + 0.07, v0 + 0.11, `fill="#e4eef4"`);
      }
      s += quad(sf, 0.03, v1, 0.97, v1 + 0.016, `fill="#5c7890"`);
      s += `<path d="${pathOn(sf, [[0.03, v1], [0.03, v1 + 0.03], [0.1, v1 + 0.02], [0.17, v1 + 0.045], [0.24, v1 + 0.016], [0.6, v1 + 0.012], [0.7, v1 + 0.04], [0.78, v1 + 0.016], [0.97, v1 + 0.02], [0.97, v1]])} Z" fill="#dff2fb" opacity="~b:${3 + row}~"/>`;
    }
    s += quad(sf, 0.37, 0.43, 0.62, 0.585, `fill="#fdf6e2"`) + [0, 1, 2, 3].map(i => line(sf(0.41, 0.46 + i * 0.03), sf(i % 2 ? 0.53 : 0.58, 0.46 + i * 0.03), `stroke="#2f7fb0" stroke-width="2"`)).join("");
    add(s, { spot: "study", title: "Prestatges de l'arxiu: apuntar el que has estudiat (pergamins d'invocació)", hit: bbox(corners(shB)) });
  }
  // ---- consola de l'arxiu (esquerra, davant): el grimori
  {
    let g = ""; const x = -2.2, z = 2.3;
    g += shadow({ x0: x - 0.5, x1: x + 0.5, z0: z - 0.3, z1: z + 0.3 }, 0.1, 0.35);
    g += box({ x0: x - 0.5, x1: x + 0.5, y0: 0, y1: 0.7, z0: z - 0.16, z1: z + 0.26 }, ST) + box({ x0: x - 0.54, x1: x + 0.54, y0: 0.7, y1: 0.78, z0: z - 0.22, z1: z + 0.28 }, { front: "#5c7890", side: "#33475c", top: "#7894aa" });
    const cf = face({ x0: x - 0.5, x1: x + 0.5, y0: 0, y1: 0.7, z0: z - 0.16, z1: z }, "front");
    for (const u of [0.08, 0.38, 0.68]) g += quad(cf, u, 0.16, u + 0.24, 0.84, `fill="#23344a" stroke="#5c7890" stroke-width="1.5"`) + quad(cf, u + 0.07, 0.24, u + 0.17, 0.3, `fill="#a9c0d2"`);
    // el monitor de tub, amb un llibre de gel a la pantalla
    const mB = { x0: x - 0.27, x1: x + 0.27, y0: 0.8, y1: 1.22, z0: z - 0.02, z1: z + 0.22 }, mf = face(mB, "front");
    g += box(mB, { front: "#d8dcd2", side: "#a9aea6", top: "#eef0e8" }) + quad(mf, 0.08, 0.1, 0.92, 0.84, `fill="#072434"`);
    g += `<path d="${pathOn(mf, [[0.5, 0.28], [0.34, 0.22], [0.2, 0.28], [0.2, 0.68], [0.34, 0.62], [0.5, 0.68], [0.66, 0.62], [0.8, 0.68], [0.8, 0.28], [0.66, 0.22], [0.5, 0.28], [0.5, 0.68]])}" fill="${CY}" fill-opacity="0.18" stroke="${CY}" stroke-width="3" stroke-linejoin="round"/>`;
    const [lx, ly] = P(...mf(0.86, 0.92)); g += `<circle class="tdb-led" cx="${r(lx)}" cy="${r(ly)}" r="3" fill="${GR}"/>`;
    g += box({ x0: x - 0.24, x1: x + 0.18, y0: 0.78, y1: 0.81, z0: z - 0.18, z1: z - 0.05 }, { front: "#a9aea6", side: "#8a9088", top: "#eef0e8" });
    // la neu que li ha caigut damunt
    g += `<path d="M${pt(x - 0.28, 1.21, z)} Q${pt(x - 0.2, 1.33, z)} ${pt(x - 0.04, 1.28, z)} T${pt(x + 0.28, 1.21, z)} Z" fill="#eaf7fd" opacity="~b:3~"/>`;
    g += glyphs(x, 1.48, z, [["π", VI], ["{}", GR], ["∀", CY]]);
    add(g, { spot: "grimori", title: "Consola de l'arxiu: les teues criatures i l'equip", hit: bbox([[x - 0.54, 0, z - 0.2], [x + 0.54, 0, z + 0.3], [x, 1.65, z]]) });
  }
  // ---- llosa de gel amb coses atrapades (dreta): el bestiari
  {
    let s = ""; const x = 3.6, z = 4.6, B = { x0: x - 0.42, x1: x + 0.42, y0: 0.12, y1: 1.75, z0: z - 0.14, z1: z + 0.14 }, f = face(B, "front");
    s += shadow({ x0: x - 0.45, x1: x + 0.45, z0: z - 0.25, z1: z + 0.25 }, 0.1, 0.35) + box({ x0: x - 0.5, x1: x + 0.5, y0: 0, y1: 0.12, z0: z - 0.22, z1: z + 0.22 }, ST);
    s += `<path d="M${pt(x - 0.42, 0.12, z + 0.14)} L${pt(x - 0.4, 1.7, z + 0.14)} L${pt(x - 0.38, 1.72, z - 0.14)} L${pt(x - 0.42, 0.12, z - 0.14)} Z" fill="#2f7ba6"/>`;
    s += `<path d="${pathOn(f, [[0, 1], [0.04, 0.06], [0.3, 0], [0.62, 0.05], [0.96, 0.01], [1, 0.4], [0.97, 1]])} Z" fill="url(#gi-slab)" stroke="#dcf7ff" stroke-width="2.4" stroke-linejoin="round"/>`;
    const q = (u, v, d) => { const [a, b] = P(...f(u, v)); return `<g transform="translate(${r(a)} ${r(b)}) scale(${(cam.scale(z) / 100).toFixed(3)})" fill="#0d3352">${d}</g>`; };
    // el telèfon, la campana, el comandament i el sobre: ombres dins del gel
    s += q(0.28, 0.24, `<rect x="-10" y="-17" width="20" height="34" rx="4" transform="rotate(-14)"/>`) + q(0.7, 0.3, `<path d="M-14 10 Q-10 6 -10 -4 Q-9 -16 0 -16 Q9 -16 10 -4 Q10 6 14 10 Z M-4 13 a4 4 0 0 0 8 0 Z" transform="rotate(12)"/>`)
      + q(0.32, 0.66, `<g transform="rotate(8)"><path d="M-13 -10 H13 Q20 -10 22 0 Q25 14 18 14 Q14 14 10 6 H-10 Q-14 14 -18 14 Q-25 14 -22 0 Q-20 -10 -13 -10 Z"/><path d="M-16 -2 H-8 M-12 -6 V2" stroke="#7cc4de" stroke-width="2.6"/><circle cx="10" cy="-4" r="2" fill="#7cc4de"/><circle cx="14" cy="0" r="2" fill="#7cc4de"/></g>`) + q(0.72, 0.7, `<g transform="rotate(-10)"><rect x="-16" y="-11" width="32" height="22" rx="2"/><path d="M-15 -10 L0 3 L15 -10" fill="none" stroke="#7cc4de" stroke-width="2.4"/></g>`);
    s += `<path d="${pathOn(f, [[0.12, 0.12], [0.1, 0.55]])}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.6"/><path d="${pathOn(f, [[0.5, 0.02], [0.46, 0.4], [0.56, 0.52], [0.5, 1]])}" stroke="#eafaff" stroke-width="1.6" fill="none" opacity="0.5"/>`;
    add(s, { spot: "bestiary", title: "Llosa de gel: les distraccions que has vist, congelades", hit: bbox([[x - 0.46, 0, z - 0.2], [x + 0.46, 0, z + 0.2], [x, 1.8, z]]) });
  }
  // ---- cercle de perforació (centre): invocar. Un testimoni de gel que sura, amb els anys en capes
  {
    let s = ""; const z = 4.3;
    s += `<path d="${ring(0, z, 1.25, 0.6)}" fill="${CY}" opacity="0.1"/><g class="sl-runes">${glow(ring(0, z, 1.25, 0.6), CY, 3)}${glow(ring(0, z, 0.88, 0.42), VI, 2)}</g>`;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, c = Math.cos(a), n = Math.sin(a); s += `<path d="M${pt(c * 0.95, 0.006, z + n * 0.45)} L${pt(c * 1.16, 0.006, z + n * 0.555)}" stroke="${CY}" stroke-width="2.4" opacity="0.6"/>`; }
    s += `<path d="${ring(0, z, 0.36, 0.17)}" fill="#03101f" stroke="#c8f0fc" stroke-width="4"/>`;
    const bands = [["#dff7ff", 20], ["#9adcf0", 13], ["#c8f0fc", 17], ["#5fb4d6", 9], ["#d4f5ff", 22], ["#7cc8e4", 12], ["#eafbff", 15]]; let y = -108, c = "";
    for (const [col, h] of bands) { c += `<path d="M-17 ${y} V${y + h} A17 5.4 0 0 0 17 ${y + h} V${y} A17 5.4 0 0 1 -17 ${y} Z" fill="${col}"/>`; y += h; }
    c += `<ellipse cy="-108" rx="17" ry="5.4" fill="#fff"/><path d="M-11 -96 V-10" stroke="#fff" stroke-width="3.4" opacity="0.65" stroke-linecap="round"/>`;
    s += at(`<path d="M-24 0 L-40 -128 H40 L24 0 Z" fill="${CY}" opacity="0.09"/><g class="sl-bob"><g transform="translate(0 -14)">${c}</g></g>`, 0, z);
    add(s, { spot: "gacha", title: "Cercle de perforació: invocar criatures amb pergamins", hit: bbox([[-1.25, 0, z - 0.6], [1.25, 0, z + 0.6], [0, 1.4, z]]) });
  }
  { // l'estudiant, damunt d'una planxa d'acer amb la neu apartada
    const y = 0.006; let rug = poly([[1.28, y, 1.95], [2.52, y, 1.95], [2.52, y, 2.9], [1.28, y, 2.9]], `fill="#2a3e54" stroke="#7894aa" stroke-width="3"`);
    for (let i = 1; i < 8; i++) for (let j = 1; j < 5; j++) { const [a, b] = P(1.28 + i * 0.155, y, 1.95 + j * 0.19); rug += `<ellipse cx="${r(a)}" cy="${r(b)}" rx="7" ry="2.4" fill="#4a6178"/>`; }
    student(add, rug);
  }
  // ---- correu: el tub pneumàtic de l'estació, amb la càpsula i la carta
  {
    let s = ""; const x = -1.43, z = 1.8;
    s += shadow({ x0: x - 0.22, x1: x + 0.22, z0: z - 0.2, z1: z + 0.2 }, 0.06, 0.35) + box({ x0: x - 0.2, x1: x + 0.2, y0: 0, y1: 0.07, z0: z - 0.16, z1: z + 0.16 }, ST);
    s += box({ x0: x - 0.05, x1: x + 0.05, y0: 0.07, y1: 0.6, z0: z - 0.05, z1: z + 0.05 }, { front: "#5c7890", side: "#33475c" });
    const B = { x0: x - 0.2, x1: x + 0.2, y0: 0.6, y1: 0.98, z0: z - 0.14, z1: z + 0.14 }, f = face(B, "front");
    s += box(B, { front: "#c8453a", side: "#8e2c26", top: "#e06a5a" }) + quad(f, 0.14, 0.2, 0.86, 0.44, `fill="#3a100e"`) + quad(f, 0.14, 0.62, 0.86, 0.84, `fill="#f4ead6"`);
    const [tx, ty] = P(...f(0.5, 0.76)); s += `<text x="${r(tx)}" y="${r(ty + 3)}" text-anchor="middle" font-size="15" font-weight="800" fill="#8e2c26">CORREU</text>`;
    s += letter(x - 0.13, x + 0.13, 0.82, 0.96, z - 0.15);
    s += `<path d="M${pt(x - 0.21, 0.97, z - 0.14)} Q${pt(x - 0.15, 1.09, z)} ${pt(x + 0.02, 1.05, z)} T${pt(x + 0.21, 0.97, z - 0.14)} Z" fill="#eaf7fd"/>`;
    const [lx, ly] = P(x + 0.15, 1.13, z), lk = cam.scale(z); s += `<path d="M${pt(x + 0.15, 0.98, z)} L${r(lx)} ${r(ly)}" stroke="#33475c" stroke-width="5"/><g class="td-mailbox-flag ab-lamp"><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.1)}" fill="${AM}" opacity="0.25"/><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.038)}" fill="${AM}"/></g>`;
    add(s, { spot: "mail", title: "Bústia de l'estació: correu i préstecs", hit: bbox([[x - 0.24, 0, z - 0.2], [x + 0.24, 1.2, z - 0.2], [x - 0.24, 1.2, z], [x + 0.24, 0, z + 0.2]]) });
  }
  const defs = `${skyDefs}
    <linearGradient id="gi-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f88ae"/><stop offset="0.25" stop-color="#1c4f78"/><stop offset="1" stop-color="#0c2646"/></linearGradient>
    <linearGradient id="gi-refl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ff0c8" stop-opacity="0.4"/><stop offset="1" stop-color="#7ff0c8" stop-opacity="0"/></linearGradient>
    <linearGradient id="gi-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b5066"/><stop offset="0.5" stop-color="#5c7890"/><stop offset="1" stop-color="#33475c"/></linearGradient>
    <linearGradient id="gi-slab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8ecfa"/><stop offset="0.5" stop-color="#5fb2d4"/><stop offset="1" stop-color="#8fd8ee"/></linearGradient>
    <radialGradient id="gi-block"><stop offset="0" stop-color="#0f3a5e" stop-opacity="0.85"/><stop offset="0.7" stop-color="#2f86ae" stop-opacity="0.85"/><stop offset="1" stop-color="#8fdcf4" stop-opacity="0.85"/></radialGradient>
    <radialGradient id="gi-lamp"><stop offset="0" stop-color="#ffe2a0" stop-opacity="0.5"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
    <radialGradient id="gi-portal"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="0.28" stop-color="#9af5e0"/><stop offset="0.65" stop-color="#2a7ab8"/><stop offset="1" stop-color="#1a1e6a"/></radialGradient>
    <radialGradient id="gi-pglow"><stop offset="0" stop-color="#7fe8ff" stop-opacity="0.4"/><stop offset="1" stop-color="#7fe8ff" stop-opacity="0"/></radialGradient>${vignette("gi-vig", "#020a18")}`;
  add(vigRect("gi-vig"));
  return { defs, layers };
}

// =====================================================================================================================
// La Cabana de la taigà (Forestal): parets de troncs, la llar de pedra al mig (el portal), dues finestres a la neu, el banc
// de llavors a la paret i goteres: el Desgel ja entra pel sostre.
function cabana() {
  seed = 23;
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const WD = { front: "#8a5a34", side: "#6a4226", top: "#a87244", bottom: "#4a2c18" }, DK = { front: "#5c3a22", side: "#452a18", top: "#7a4e2e", bottom: "#2c1a0e" };
  const LOG = 0.375, HX = -2.48, HZ = 7.55; // (la llar: al fons a l'esquerra, com el portal de les altres sales d'Alba)
  {
    let s = "";
    s += poly([[-W, H, -1.6], [W, H, -1.6], [W, H, BACK], [-W, H, BACK]], `fill="#33200f"`);
    // troncs: a cada paret, una banda per tronc amb llum dalt i ombra baix
    for (let y = 0; y < H - 0.01; y += LOG) for (const [a, b, c, o] of [[0, 0.16, "#4a2e1a", 1], [0.16, 0.8, "#7a5030", 1], [0.8, 1, "#8e6040", 1]]) {
      const y0 = y + LOG * a, y1 = y + LOG * b;
      for (const sx of [-1, 1]) s += poly([[sx * W, y0, -1.6], [sx * W, y0, BACK], [sx * W, y1, BACK], [sx * W, y1, -1.6]], `fill="${mix(c, "#1a0e06", 0.3)}" stroke="${mix(c, "#1a0e06", 0.3)}"`);
      s += poly([[-W, y0, BACK], [W, y0, BACK], [W, y1, BACK], [-W, y1, BACK]], `fill="${c}" stroke="${c}"`);
    }
    // nucs i vetes, poques
    for (let i = 0; i < 16; i++) { const x = -W + rnd() * 2 * W, y = (Math.floor(rnd() * 11) + 0.5) * LOG; if (x < 2.6) continue; const [a, b] = P(x, y, BACK); s += `<ellipse cx="${r(a)}" cy="${r(b)}" rx="7" ry="4" fill="#5c3a22"/>`; }
    // les bigues del sostre
    for (const z of [1.6, 3.6, 5.6, 7.6]) s += box({ x0: -W, x1: W, y0: H - 0.28, y1: H, z0: z, z1: z + 0.26 }, { front: "#5c3a22", bottom: "#3a2414" });
    // el terra de taulons
    s += poly([[-W, 0, -1.6], [W, 0, -1.6], [W, 0, BACK], [-W, 0, BACK]], `fill="url(#gf-floor)"`);
    for (let i = 1; i < 15; i++) { const x = -W + i * 2 * W / 15; s += line([x, 0, -1.6], [x, 0, BACK], `stroke="#3a2414" stroke-width="2.4"`); for (let k = 0; k < 2; k++) { const z = rnd() * 8.5; s += line([x, 0, z], [x + 2 * W / 15, 0, z], `stroke="#3a2414" stroke-width="2"`); } }
    // la llum de la llar al terra
    s += `<path d="${ring(HX + 0.3, 6.0, 2.6, 1.7)}" fill="url(#gf-fire)"/>`;
    add(s);
  }
  // el finestral, amb la taigà i l'aurora, i la neu apilada a l'ampit
  {
    let s = ""; const x0 = -0.75, x1 = 2.15, y0 = 1.25, y1 = 3.45, [a, b] = P(x0, y1, BACK), [c, d] = P(x1, y0, BACK), w = c - a, h = d - b;
    s += `<clipPath id="gf-w"><rect x="${r(a)}" y="${r(b)}" width="${r(w)}" height="${r(h)}"/></clipPath><g clip-path="url(#gf-w)"><rect x="${r(a)}" y="${r(b)}" width="${r(w)}" height="${r(h)}" fill="url(#gl-sky)"/><g opacity="~n~">${stars(a, b, w, h * 0.6, 26)}${aurora(a - w * 0.1, b - h * 0.1, w * 1.2, h * 0.9, 3)}</g>${dia(a, b, w, h, a + w * 0.72, b + h * 0.24, 0.5)}`;
    s += mountains(a, c, d - h * 0.13, h * 0.3, 4, "#23507a", "#a4cce2") + `<rect x="${r(a)}" y="${r(d - h * 0.19)}" width="${r(w)}" height="${r(h * 0.2)}" fill="#cfe6f4"/>`;
    for (const [u, hh, ln] of [[0.08, 190, 0], [0.25, 130, 5], [0.45, 105, -8], [0.62, 160, 15], [0.8, 120, -13], [0.94, 200, 9]]) s += `<g transform="translate(${r(a + w * u)} ${r(d - 4)}) scale(0.84)">${spruce(hh, 1, ln)}</g>`;
    s += Array.from({ length: 14 }, (_, i) => `<circle cx="${r(a + w * (0.04 + i * 0.07))}" cy="${r(d - 10 - (i * 7) % 22)}" r="5" fill="${FLORS[i % 5]}" opacity="~v:${(7 + i * 1.4).toFixed(1)}~"/>`).join("") + `</g>`;
    const fr = (u0, v0, u1, v1) => `<rect x="${r(a + w * u0)}" y="${r(b + h * v0)}" width="${r(w * (u1 - u0))}" height="${r(h * (v1 - v0))}" fill="#c08a56"/>`;
    s += fr(-0.035, -0.05, 1.035, 0.008) + fr(-0.055, 0.99, 1.055, 1.07) + fr(-0.035, -0.05, 0.006, 1) + fr(0.994, -0.05, 1.035, 1) + fr(0.322, 0, 0.345, 1) + fr(0.655, 0, 0.678, 1) + fr(0, 0.36, 1, 0.395);
    for (const u of [0.006, 0.345, 0.678]) s += `<path d="M${r(a + w * u)} ${r(d - h * 0.01)} v${r(-h * 0.11)} q${r(w * 0.04)} ${r(h * 0.07)} ${r(w * 0.12)} ${r(h * 0.075)} q${r(w * 0.12)} ${r(h * 0.01)} ${r(w * 0.196)} ${r(h * 0.035)} Z" fill="#eaf7fd" opacity="~b:5~"/>`;
    for (const [u, dd, c] of [[0.1, 6, 0], [0.22, 8, 1], [0.45, 10, 3], [0.8, 12, 4], [0.9, 15, 2]]) s += `<g opacity="~v:${dd}~"><path d="M${r(a + w * u - 13)} ${r(d - 24)} h26 l-4 24 h-18 Z" fill="#B8603A"/><path d="M${r(a + w * u)} ${r(d - 24)} v-22 M${r(a + w * u)} ${r(d - 28)} q-14 -4 -16 -16 M${r(a + w * u)} ${r(d - 28)} q14 -4 16 -16" stroke="#4F9A48" stroke-width="4" fill="none" stroke-linecap="round"/>${[[0, -50], [-16, -44], [16, -44]].map(([p, q]) => `<circle cx="${r(a + w * u + p)}" cy="${r(d + q)}" r="7.5" fill="${FLORS[c]}"/><circle cx="${r(a + w * u + p)}" cy="${r(d + q)}" r="2.8" fill="#FFC23F"/>`).join("")}</g>`;
    // unes raquetes de neu penjades, a la dreta
    for (const [dx, rot] of [[-0.02, 24], [0.02, -24]]) s += `<g transform="translate(${pt(3.35 + dx, 2.75, BACK).replace(" ", ",")}) rotate(${rot})"><path d="M0 62 V44 Q-24 30 -24 -8 Q-24 -46 0 -46 Q24 -46 24 -8 Q24 30 0 44" fill="none" stroke="#d8a468" stroke-width="6"/><path d="M-22 -20 L18 20 M22 -20 L-18 20 M-24 2 L8 34 M24 2 L-8 34 M-12 -40 L22 -4 M12 -40 L-22 -4" stroke="#e8d4a8" stroke-width="1.8"/><path d="M-24 -4 H24" stroke="#c8453a" stroke-width="6"/></g>`;
    // la gotera (el Desgel): gotes que cauen a un poal
    const [gx, gy] = P(3.55, 0, 6.4), [, ty] = P(3.55, H - 0.3, 6.4);
    s += `<path d="M${r(gx - 24)} ${r(ty)} q24 16 48 0" fill="#2c1a0e"/><g opacity="~b:12~">${[0, 1].map(i => `<path class="gl-drip" style="animation-delay:${-i * 1.1}s" d="M${r(gx)} ${r(ty + 14)} q-6 10 0 14 q6 -4 0 -14 Z" fill="#9ADCF0"/>`).join("")}</g>`;
    s += at(`<path d="M-20 -32 L-15 0 H15 L20 -32 Z" fill="#8FA4B4"/><ellipse cy="-32" rx="20" ry="5.5" fill="#5FB4D6" stroke="#C4D4DE" stroke-width="2.4"/>`, 3.55, 6.4);
    add(s, { gd: "herba" });
    // el sol que entra per la finestra
    add(`<path d="M${pt(-0.75, 0.01, 7.6)} L${pt(2.15, 0.01, 7.6)} L${pt(1.3, 0.01, 3.6)} L${pt(-2.0, 0.01, 3.6)} Z" fill="#FFF2C0" opacity="~l~"/>`, { nou: true });
  }
  // ---- eixida (paret esquerra, al fons): la porta de taulons
  {
    let s = ""; const dB = { x0: -W, x1: -W + 0.04, y0: 0, y1: 2.35, z0: 4.3, z1: 5.5 }, df = face(dB, "right");
    s += quad(df, -0.1, -0.07, 1.1, 1, `fill="#4a2c18"`);
    for (let i = 0; i < 5; i++) s += quad(df, i / 5, 0, (i + 1) / 5, 1, `fill="${i % 2 ? "#a4683a" : "#96602f"}" stroke="#5c3a22" stroke-width="1.6"`);
    for (const v of [0.16, 0.8]) s += quad(df, 0, v, 1, v + 0.07, `fill="#6a4226"`);
    const [kx, ky] = P(...df(0.14, 0.52)); s += `<circle cx="${r(kx)}" cy="${r(ky)}" r="5" fill="#e4c070"/>`;
    s += `<path d="${pathOn(df, [[0, 1], [0.05, 0.95], [0.3, 0.965], [0.6, 0.93], [0.9, 0.97], [1, 1]])} Z" fill="#eaf7fd" opacity="~b:4~"/>`;
    const sp = (u, v) => P(...df(u, v)); s += `<g transform="${cam.affine(sp(0.12, -0.23), sp(0.88, -0.23), sp(0.12, -0.09), 68, 28)}">${SIGN_EXIT}</g>`;
    add(s, { spot: "exit", title: "Porta de la cabana: tornar", hit: bbox([...corners(dB), df(0.5, -0.24)]) });
  }
  // ---- la llar de pedra: el portal dels mons (el foc s'hi ha tornat aurora)
  {
    const [ox, oy] = P(HX, 1.68, HZ), sc = cam.scale(HZ), o = { cx: r(ox), cy: r(oy), rx: r(sc * 0.86), ry: r(sc * 1.16) }; let s = "";
    const x0 = HX - 1.3, x1 = HX + 1.3, z = HZ, T = 3.25, A = P(x0, T, z), B = P(x1, 0, z);
    s += poly([[x0 - 0.1, 0, z - 0.1], [x1 + 0.5, 0, z - 0.1], [x1 + 0.5, 0, BACK], [x0 - 0.1, 0, BACK]], `fill="#1a0e06" opacity="0.35"`);
    s += box({ x0: HX - 0.75, x1: HX + 0.75, y0: T, y1: H, z0: z + 0.3, z1: BACK }, { front: "#4a5058", side: "#50565e" }) + box({ x0, x1, y0: 0, y1: T, z0: z, z1: BACK }, { side: "#50565e" });
    for (let y = 0.3; y < T; y += 0.3) s += line([x1, y, z], [x1, y, BACK], `stroke="#3a4048" stroke-width="2"`);
    s += `<rect x="${r(A[0])}" y="${r(A[1])}" width="${r(B[0] - A[0])}" height="${r(B[1] - A[1])}" fill="#4a5058"/>`;
    // pedres en filades (i la xemeneia)
    const stones = (sx0, sx1, sy0, sy1, rh, z) => { let q = "", row = 0; for (let y = sy0; y < sy1 - 0.02; y += rh, row++) { let x = sx0 - (row % 2 ? 0.2 : 0); while (x < sx1) { const w = 0.34 + rnd() * 0.24, a = Math.max(sx0, x), b = Math.min(sx1, x + w); if (b - a > 0.06) { const [p, t] = P(a + 0.018, Math.min(sy1, y + rh) - 0.018, z), [u, v] = P(b - 0.018, y + 0.018, z); q += `<rect x="${r(p)}" y="${r(t)}" width="${r(u - p)}" height="${r(v - t)}" rx="7" fill="${["#7c838c", "#8d949c", "#6d747e", "#999fa5"][Math.floor(rnd() * 4)]}"/>`; } x += w; } } return q; };
    s += stones(HX - 0.75, HX + 0.75, T, H, 0.3, z + 0.3) + stones(x0, x1, 0, T, 0.29, z);
    s += `<ellipse cx="${o.cx}" cy="${o.cy}" rx="${r(o.rx * 1.12)}" ry="${r(o.ry * 1.09)}" fill="#2a2e34"/>` + portalIn(o, "gf-portal", [GR, CY, VI]) + `<ellipse cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}" fill="none" stroke="${GR}" stroke-width="4" opacity="0.9"/>`;
    // les dovelles: l'anell de pedres clares al voltant
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, b = a + Math.PI * 2 / 22 - 0.03, p = (q, k) => `${r(o.cx + Math.cos(q) * o.rx * k)} ${r(o.cy + Math.sin(q) * o.ry * (1 + (k - 1) * 0.8))}`; s += `<path d="M${p(a, 1.05)} L${p(b, 1.05)} L${p(b, 1.24)} L${p(a, 1.24)} Z" fill="${i % 3 ? "#a9aeb2" : "#bcc0c2"}" stroke="#4a5058" stroke-width="2" stroke-linejoin="round"/>`; }
    // la lleixa, amb pinyes i un ciri; i la llosa de davant
    s += box({ x0: x0 - 0.14, x1: x1 + 0.14, y0: T - 0.06, y1: T + 0.08, z0: z - 0.22, z1: z + 0.3 }, WD);
    for (const x of [HX - 1.15, HX - 0.92, HX + 1.12]) s += at(`<path d="M0 -24 Q12 -14 9 -2 Q0 4 -9 -2 Q-12 -14 0 -24 Z" fill="#6a4226"/><path d="M-9 -8 Q0 -2 9 -8 M-8 -14 Q0 -8 8 -14" stroke="#a87244" stroke-width="2" fill="none"/>`, x, z - 0.18, T + 0.08);
    s += box({ x0: x0 - 0.05, x1: x1 + 0.05, y0: 0, y1: 0.12, z0: z - 0.45, z1: z }, { front: "#6d747e", top: "#999fa5", side: "#5c636c" });
    add(s, { spot: "worlds", title: "Llar de foc amb l'aurora dins: anar a un món (combat)", hit: [r(o.cx - o.rx * 1.24), r(o.cy - o.ry * 1.19), r(o.rx * 2.48), r(o.ry * 2.38)], portal: [o.cx, o.cy, o.rx, o.ry] });
  }
  // ---- cristall de les millores: davall d'una campana de vidre amb molsa, damunt d'una soca
  {
    let s = ""; const x = 2.6, z = 7.4;
    s += at(`<ellipse cy="2" rx="50" ry="11" fill="#1a0e06" opacity="0.4"/><path d="M-36 -52 L-40 -6 Q-52 2 -58 4 Q0 18 58 4 Q50 2 40 -6 L36 -52 Z" fill="#6a4226"/><path d="M-20 -44 L-22 4 M4 -44 V8 M22 -44 L26 2" stroke="#4a2c18" stroke-width="3"/><ellipse cy="-52" rx="36" ry="10" fill="#c89a64"/><ellipse cy="-52" rx="22" ry="6" fill="none" stroke="#96602f" stroke-width="2"/><ellipse cy="-55" rx="30" ry="7.5" fill="#4a8a4c"/>`, x, z);
    const [cx, cy] = P(x, 1.38, z), k = cam.scale(z) / 100;
    s += `<g class="sl-crystal" transform="translate(${r(cx)} ${r(cy)}) scale(${(k * 0.86).toFixed(3)})"><g class="sl-bob">%CRYSTAL%</g></g>`;
    s += at(`<path d="M-34 -56 V-158 A34 40 0 0 1 34 -158 V-56 Z" fill="#cff4ff" fill-opacity="0.12" stroke="#e8faff" stroke-width="2.4"/><circle cy="-203" r="6" fill="#e8faff"/><path d="M-25 -70 V-155" stroke="#fff" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`, x, z);
    add(s, { spot: "upgrades", title: "Cristall davall d'una campana de vidre: millores (vida, maná, saber)", hit: bbox([[x - 0.45, 0, z], [x + 0.45, 0, z], [x, 2.15, z]]) });
  }
  // ---- el banc de llavors (paret dreta): calaixets i pots
  {
    let s = ""; const shB = { x0: W - 0.55, x1: W, y0: 0, y1: 2.95, z0: 3.0, z1: 6.0 }, sf = face(shB, "left");
    s += box(shB, DK) + quad(sf, 0.02, 0.02, 0.98, 0.98, `fill="#3a2414"`);
    for (let row = 0; row < 4; row++) for (let i = 0; i < 6; i++) { const u = 0.04 + i * 0.156, v = 0.52 + row * 0.115;
      s += quad(sf, u, v, u + 0.145, v + 0.102, `fill="${(i + row) % 2 ? "#a87244" : "#9a6638"}" stroke="#5c3a22" stroke-width="1.6"`) + quad(sf, u + 0.035, v + 0.02, u + 0.11, v + 0.05, `fill="#f4ead6"`); const [a, b] = P(...sf(u + 0.072, v + 0.075)); s += `<circle cx="${r(a)}" cy="${r(b)}" r="3" fill="#e4c070"/>`; }
    for (let row = 0; row < 2; row++) { const base = 0.25 + row * 0.23;
      for (let i = 0; i < 5; i++) { if (row && (i === 1 || i === 2)) continue; const u = 0.06 + i * 0.185, c = ["#c8453a", "#e0a83a", "#6a9a4a", "#8a5a34", "#d4c8a0"][(i + row * 2) % 5];
        s += quad(sf, u, base - 0.15, u + 0.12, base, `fill="#dff2f6" opacity="0.35"`) + quad(sf, u + 0.01, base - 0.085, u + 0.11, base - 0.004, `fill="${c}"`) + quad(sf, u - 0.005, base - 0.172, u + 0.125, base - 0.145, `fill="#e4c070"`); }
      s += quad(sf, 0.02, base, 0.98, base + 0.02, `fill="#a87244"`); }
    s += quad(sf, 0.25, 0.33, 0.52, 0.475, `fill="#fdf6e2"`) + [0, 1, 2, 3].map(i => line(sf(0.285, 0.355 + i * 0.03), sf(i % 2 ? 0.43 : 0.48, 0.355 + i * 0.03), `stroke="#4a8a4c" stroke-width="2"`)).join("");
    add(s, { spot: "study", title: "Banc de llavors: apuntar el que has estudiat (pergamins d'invocació)", hit: bbox(corners(shB)) });
  }
  // ---- taula amb el grimori i un fanal d'oli
  {
    let g = ""; const x = -2.3, z = 2.5;
    g += shadow({ x0: x - 0.5, x1: x + 0.5, z0: z - 0.3, z1: z + 0.3 }, 0.1, 0.35);
    for (const dx of [-0.46, 0.4]) for (const dz of [0.2, -0.2]) g += box({ x0: x + dx, x1: x + dx + 0.07, y0: 0, y1: 0.7, z0: z + dz, z1: z + dz + 0.06 }, DK);
    g += box({ x0: x - 0.54, x1: x + 0.54, y0: 0.7, y1: 0.77, z0: z - 0.24, z1: z + 0.28 }, WD);
    // el llibre obert
    const bk = (u, v, l = 0) => [x - 0.36 + u * 0.56, 0.785 + l + v * 0.13, z - 0.2 + v * 0.32];
    g += `<path d="M${pt(...bk(-0.03, 0))} L${pt(...bk(1.03, 0))} L${pt(...bk(1.03, 1))} L${pt(...bk(-0.03, 1))} Z" fill="#2f6a4a"/>`;
    for (const [a, b] of [[0, 0.5], [0.5, 1]]) { const m = (a + b) / 2; g += `<path d="M${pt(...bk(a, 0, 0.01))} Q${pt(...bk(m, 0, 0.05))} ${pt(...bk(b, 0, 0.01))} L${pt(...bk(b, 1, 0.01))} Q${pt(...bk(m, 1, 0.05))} ${pt(...bk(a, 1, 0.01))} Z" fill="#fdf6e2" stroke="#d4c49a" stroke-width="1.4"/>`; for (let i = 0; i < 4; i++) g += line(bk(a + 0.08, 0.25 + i * 0.18, 0.03), bk(b - 0.09, 0.25 + i * 0.18, 0.03), `stroke="#b8a67c" stroke-width="2"`); }
    g += at(`<circle cy="-26" r="52" fill="url(#gf-lamp)" class="ab-lamp"/><path d="M-11 0 H11 L9 -7 H-9 Z M-9 -36 H9 L5 -43 H-5 Z" fill="#c8453a"/><rect x="-10" y="-36" width="20" height="29" rx="6" fill="#ffe9b8" opacity="0.55"/><path d="M0 -29 Q7 -18 0 -11 Q-7 -18 0 -29 Z" fill="#ff9a3a"/><path d="M-10 -40 Q0 -62 10 -40" stroke="#8e2c26" stroke-width="2.4" fill="none"/>`, x + 0.4, z, 0.77);
    g += glyphs(x - 0.08, 1.24, z, [["🍃", GR], ["✦", AM], ["❄", CY]]);
    add(g, { spot: "grimori", title: "Taula amb el grimori: les teues criatures i l'equip", hit: bbox([[x - 0.54, 0, z - 0.2], [x + 0.54, 0, z + 0.3], [x, 1.45, z]]) });
  }
  // ---- cavallet amb el mapa de rastres (dreta, davant): el bestiari
  {
    let s = ""; const x = 3.0, z = 2.7, B = { x0: x - 0.38, x1: x + 0.38, y0: 0.72, y1: 1.56, z0: z - 0.04, z1: z }, f = face(B, "front");
    s += shadow({ x0: x - 0.4, x1: x + 0.4, z0: z - 0.25, z1: z + 0.25 }, 0.1, 0.35);
    for (const [a, b] of [[-0.36, -0.12], [0.36, 0.12]]) s += line([x + a, 0, z - 0.12], [x + b, 1.68, z + 0.05], `stroke="#6a4226" stroke-width="11" stroke-linecap="round"`);
    s += box(B, WD) + quad(f, 0.05, 0.05, 0.95, 0.95, `fill="#eadfc4"`);
    const trk = (u, v, rot, d, c) => { const [a, b] = P(...f(u, v)); return `<g transform="translate(${r(a)} ${r(b)}) rotate(${rot}) scale(${(cam.scale(z) / 100).toFixed(3)})" fill="${c}">${d}</g>`; };
    const paw = `<ellipse cy="3" rx="6" ry="5"/><circle cx="-7" cy="-4" r="2.6"/><circle cx="-2.6" cy="-7.4" r="2.6"/><circle cx="2.6" cy="-7.4" r="2.6"/><circle cx="7" cy="-4" r="2.6"/>`, hoof = `<path d="M-1.4 -8 Q-7 -4 -5.4 6 Q-2 7 -1.2 3 Z M1.4 -8 Q7 -4 5.4 6 Q2 7 1.2 3 Z"/>`, bird = `<path d="M0 8 V-8 M0 2 L-7 -6 M0 2 L7 -6" stroke="#8e2c26" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
    for (let i = 0; i < 4; i++) s += trk(0.16 + i * 0.13, 0.76 - i * 0.16 + (i % 2) * 0.08, 38, paw, "#6a4226");
    for (let i = 0; i < 3; i++) s += trk(0.56 + i * 0.13, 0.8 - i * 0.12, 60, hoof, "#3a6a8a");
    s += trk(0.2, 0.22, -20, bird, "") + trk(0.38, 0.16, -10, bird, "");
    const [px, py] = P(...f(0.8, 0.22)); s += `<circle cx="${r(px)}" cy="${r(py)}" r="13" fill="none" stroke="#c8453a" stroke-width="3.4"/><text x="${r(px)}" y="${r(py + 6)}" text-anchor="middle" font-size="17" font-weight="800" fill="#c8453a">?</text>`;
    add(s, { spot: "bestiary", title: "Mapa de rastres: les distraccions que has vist", hit: bbox([[x - 0.44, 0, z - 0.15], [x + 0.44, 0, z + 0.15], [x, 1.85, z]]) });
  }
  // ---- cercle de fanalets de gel damunt de l'estora: invocar
  {
    let s = ""; const z = 4.6;
    s += `<path d="${ring(0, z, 1.42, 0.72)}" fill="#8e2c26"/><path d="${ring(0, z, 1.3, 0.65)}" fill="none" stroke="#f4ead6" stroke-width="4"/><path d="${ring(0, z, 0.96, 0.47)}" fill="#a83c32" stroke="#f4ead6" stroke-width="3"/>`;
    // el dibuix de l'estora: un floc de neu
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, q = (d, b) => pt(Math.cos(a + b) * d * 0.86, 0.007, z + Math.sin(a + b) * d * 0.42); s += `<path d="M${pt(0, 0.007, z)} L${q(0.96, 0)} M${q(0.78, 0.26)} L${q(0.56, 0)} L${q(0.78, -0.26)}" stroke="#f4ead6" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }
    s += `<g class="sl-runes">${glow(ring(0, z, 1.13, 0.56), GR, 2.4)}</g>`;
    const lamps = Array.from({ length: 8 }, (_, i) => { const a = (i + 0.5) / 8 * Math.PI * 2; return [Math.cos(a) * 1.3, z + Math.sin(a) * 0.64, i]; }).sort((a, b) => b[1] - a[1]);
    for (const [x, zz, i] of lamps) s += at(`<circle cy="-9" r="24" fill="url(#gf-lamp)" class="ab-lamp" style="animation-delay:${-i * 0.7}s"/><path d="M-9 0 L-10 -17 L-4 -20 L5 -19 L10 -15 L8 0 Z" fill="#bfeefa" opacity="0.85" stroke="#eafaff" stroke-width="1.4"/><path d="M0 -14 Q4 -8 0 -3 Q-4 -8 0 -14 Z" fill="#ff9a3a"/>`, x, zz);
    s += at(`<g class="sl-bob"><path d="M0 -92 Q24 -66 0 -34 Q-24 -66 0 -92 Z" fill="#4ac88a"/><path d="M0 -92 Q24 -66 0 -34 Z" fill="#7cf0b4"/><path d="M0 -84 V-34" stroke="#1f7a50" stroke-width="2.4"/><circle class="sl-spark" cx="-24" cy="-50" r="3" fill="${AM}"/><circle class="sl-spark" cx="24" cy="-80" r="3" fill="${CY}"/></g>`, 0, z);
    add(s, { spot: "gacha", title: "Cercle de fanals de gel: invocar criatures amb pergamins", hit: bbox([[-1.42, 0, z - 0.7], [1.42, 0, z + 0.7], [0, 1.1, z]]) });
  }
  { // l'estudiant, damunt d'una manta de quadres
    const y = 0.006, X0 = 0.9, X1 = 2.1, Z0 = 1.86, Z1 = 2.78; let rug = poly([[X0, y, Z0], [X1, y, Z0], [X1, y, Z1], [X0, y, Z1]], `fill="#2f6a4a"`);
    for (let i = 0; i < 4; i++) { const a = X0 + (i + 0.3) * (X1 - X0) / 4, b = a + 0.12, c = Z0 + (i + 0.3) * (Z1 - Z0) / 4, d = c + 0.09; rug += poly([[a, y, Z0], [b, y, Z0], [b, y, Z1], [a, y, Z1]], `fill="#f4ead6" opacity="0.4"`) + poly([[X0, y, c], [X1, y, c], [X1, y, d], [X0, y, d]], `fill="#c8453a" opacity="0.55"`); }
    student(add, rug, 1.5, 2.3);
  }
  // ---- correu: el trineu amb la saca
  {
    let s = ""; const x = -1.43, z = 1.8;
    s += at(`<ellipse cy="3" rx="42" ry="8" fill="#1a0e06" opacity="0.4"/>
      <path d="M-36 0 H26 Q40 0 40 -14 Q40 -22 33 -22" stroke="#e4c070" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-26 0 V-16 M14 0 V-16" stroke="#6a4226" stroke-width="5"/><rect x="-36" y="-22" width="64" height="7" rx="3" fill="#a87244"/>
      <path d="M-27 -22 Q-36 -52 -21 -70 Q-6 -78 10 -70 Q26 -50 19 -22 Z" fill="#c9a878"/><path d="M-27 -22 Q-36 -52 -21 -70 Q-14 -74 -10 -74 Q-24 -50 -16 -22 Z" fill="#a88858"/><path d="M-21 -70 Q-6 -62 10 -70" stroke="#8e2c26" stroke-width="5" fill="none" stroke-linecap="round"/>`, x, z);
    s += letter(x - 0.13, x + 0.09, 0.66, 0.84, z - 0.02) + at(`<path d="M-23 -68 Q-6 -60 11 -68 L13 -58 Q-6 -48 -26 -58 Z" fill="#c9a878"/><path d="M-22 -67 Q-6 -59 10 -67" stroke="#8e2c26" stroke-width="5" fill="none" stroke-linecap="round"/>`, x, z);
    const [lx, ly] = P(x + 0.34, 0.4, z), lk = cam.scale(z); s += `<g class="td-mailbox-flag ab-lamp"><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.12)}" fill="${AM}" opacity="0.25"/><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.042)}" fill="${AM}"/></g><path d="M${pt(x + 0.33, 0.22, z)} L${r(lx)} ${r(ly + 14)}" stroke="#8e2c26" stroke-width="4"/>`;
    add(s, { spot: "mail", title: "Trineu del correu: correu i préstecs", hit: bbox([[x - 0.38, 0, z], [x + 0.44, 0.92, z]]) });
  }
  const defs = `${skyDefs}
    <linearGradient id="gf-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#5c3a22"/></linearGradient>
    <radialGradient id="gf-fire"><stop offset="0" stop-color="#7cf0b4" stop-opacity="0.35"/><stop offset="1" stop-color="#7cf0b4" stop-opacity="0"/></radialGradient>
    <radialGradient id="gf-lamp"><stop offset="0" stop-color="#ffc86a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffc86a" stop-opacity="0"/></radialGradient>
    <radialGradient id="gf-portal"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="0.25" stop-color="#b4ffd8"/><stop offset="0.62" stop-color="#2a9a7a"/><stop offset="1" stop-color="#123a5a"/></radialGradient>${vignette("gf-vig", "#120804")}`;
  add(vigRect("gf-vig"));
  return { defs, layers };
}

// =====================================================================================================================
// El Vestíbul: la vall, de nit. A l'esquerra, on mana el Zero Absolut, la paret del glaciar amb l'entrada de la mina; a la
// dreta, on mana el Desgel, la cabana entre arbres que tomben i basses. Al mig, el raig de la nau.
// el prat del vestíbul: les clapes de neu que queden, el rierol amb el pont, l'herba i les flors, la roba estesa i les papallones. Cada cosa té el seu dia
function prat(zB, hz) {
  seedN = 77; let s = "";
  // el rierol, de la cascada cap a l'esquerra
  const C = [[-1.15, zB], [-1.35, 7.5], [-2.0, 6.7], [-3.1, 6.0], [-4.4, 5.6], [-6.4, 5.0], [-9, 4.6]], E = k => C.map(([x, z], i) => pt(x + k * (0.1 + i * 0.05) * (i < 2 ? 1 : 0.4), 0.004, z + k * (i < 2 ? 0 : 0.14 + i * 0.03)));
  const suau = L => { const Q = L.map(p => p.split(" ").map(Number)); let d = `${Q[0][0]} ${Q[0][1]}`; for (let i = 1; i < Q.length - 1; i++) d += ` Q${Q[i][0]} ${Q[i][1]} ${r((Q[i][0] + Q[i + 1][0]) / 2)} ${r((Q[i][1] + Q[i + 1][1]) / 2)}`; return `${d} L${Q.at(-1)[0]} ${Q.at(-1)[1]}`; };
  s += `<g opacity="~v:3~"><path d="M${suau(E(1.35))} L${suau(E(-1.35).reverse())} Z" fill="#8A7A58"/><path d="M${suau(E(1))} L${suau(E(-1).reverse())} Z" fill="#4AB0E0"/><path class="gl-cascada" d="M${suau(E(0.2))}" stroke="#DFF6FF" stroke-width="3" stroke-dasharray="30 44" fill="none" stroke-linecap="round" opacity="0.8"/></g>`;
  const riu = s; s = "";
  // clapes de neu
  for (let i = 0; i < 42; i++) { const z = 1.2 + rn() * 8.6, x = (rn() - 0.5) * (z * 1.15 + 3); s += `<path d="${ring(x, z, 0.25 + rn() * 0.7, 0.09 + rn() * 0.2, 14)}" fill="#F0F8FD" opacity="~c:${(2 + rn() * 11).toFixed(1)}~"/>`; }
  // el pont, on el camí de l'arxiu creua l'aigua
  s += `<g opacity="~v:5~">${Array.from({ length: 7 }, (_, i) => poly([[-2.95, 0.05, 5.5 + i * 0.19], [-1.85, 0.05, 5.62 + i * 0.19], [-1.85, 0.05, 5.77 + i * 0.19], [-2.95, 0.05, 5.65 + i * 0.19]], `fill="${i % 2 ? "#A87244" : "#96602F"}" stroke="#5C3A22" stroke-width="1.6"`)).join("")}${[[-2.95, 5.5, 6.75], [-1.85, 5.62, 6.87]].map(([x, a, b]) => line([x, 0.55, a], [x, 0.55, b], 'stroke="#8A5A34" stroke-width="6" stroke-linecap="round"') + [a, (a + b) / 2, b].map(z => line([x, 0, z], [x, 0.58, z], 'stroke="#6A4226" stroke-width="7" stroke-linecap="round"')).join("")).join("")}</g>`;
  // l'herba i les flors, de lluny a prop
  const F = []; for (let i = 0; i < 260; i++) { const z = 1.15 + rn() ** 1.5 * 8.2, x = (rn() - 0.5) * (z * 1.25 + 3.4), cami = Math.abs(x - (-0.55 + (-2.5 + 0.55) * ((z - 1.6) / 6.2))) < 0.42 || Math.abs(x - (0.6 + (2.25 - 0.6) * ((z - 1.6) / 6.2))) < 0.42, aigua = z > 4.3 && z < zB && C.some(([a, b], k) => k < 6 && Math.hypot(x - a, (z - b) * 1.6) < 0.7), bassa = [[3.2, 6.3, 1.1, 0.6], [2.5, 4.3, 0.85, 0.45], [4.1, 5, 0.8, 0.45]].some(([a, b, p, q]) => ((x - a) / p) ** 2 + ((z - b) / q) ** 2 < 1), nau = Math.abs(x) < 0.9 && z > 7; if (cami || aigua || bassa || nau || (z > zB - 0.5)) continue; F.push([z, x, i]); }
  F.sort((a, b) => b[0] - a[0]).forEach(([z, x, i]) => { s += i % 3 === 0 ? mata(x, z, 3 + rn() * 9, 0.8 + rn() * 0.5) : flor(x, z, 4 + rn() ** 0.8 * 26, FLORS[Math.floor(rn() * 5)], 12 + rn() * 9); });
  // canyes a les basses
  for (const [px, pz, a] of [[3.2, 6.3, 0.85], [4.1, 5.0, 0.55]]) for (let i = 0; i < 7; i++) s += at(`<g opacity="~v:${(8 + i).toFixed(0)}~"><path d="M0 0 Q3 -28 ${i % 2 ? 6 : -5} -58" stroke="#5A8A48" stroke-width="2.4" fill="none"/><path d="M${i % 2 ? 5 : -4} -50 L${i % 2 ? 7 : -6} -64" stroke="#7A4824" stroke-width="4.6" stroke-linecap="round"/></g>`, px + a * (0.75 + (i % 3) * 0.12), pz + 0.3 - i * 0.1);
  // la roba estesa, al costat de la cabana
  s += `<g opacity="~v:21~">${at('<path d="M0 0 V-150" stroke="#6A4226" stroke-width="9" stroke-linecap="round"/>', 4.75, 6.9) + at('<path d="M0 0 V-150" stroke="#6A4226" stroke-width="9" stroke-linecap="round"/>', 6.6, 6.4)}${(() => { const [a, b] = P(4.75, 1.45, 6.9), [c, d] = P(6.6, 1.45, 6.4); return `<path d="M${r(a)} ${r(b)} Q${r((a + c) / 2)} ${r((b + d) / 2 + 20)} ${r(c)} ${r(d)}" stroke="#FFF4E0" stroke-width="3" fill="none"/>${["#C9483A", "#FFD27A", "#3F8A7A", "#D8C8F0"].map((q, i) => { const t = 0.16 + i * 0.22, x = a + (c - a) * t, y = b + (d - b) * t + 40 * t * (1 - t); return `<g class="gl-roba" style="animation-delay:${-i * 0.6}s"><path d="M${r(x - 17)} ${r(y)} H${r(x + 17)} L${r(x + 26)} ${r(y + 14)} L${r(x + 15)} ${r(y + 20)} V${r(y + 46)} H${r(x - 15)} V${r(y + 20)} L${r(x - 26)} ${r(y + 14)} Z" fill="${q}"/></g>`; }).join("")}`; })()}</g>`;
  // papallones
  s += [[-3.1, 3.4, "#FF9A3A", 11], [1.6, 3.2, "#7AB8FF", 14], [3.6, 5.6, "#FFE27A", 18], [-1.2, 5.2, "#FF9AD0", 23]].map(([x, z, c, d], i) => { const [a, b] = P(x, 0.7, z); return `<g opacity="~v:${d}~"><g class="gl-pap" style="animation-delay:${-i * 2.3}s"><g transform="translate(${r(a)} ${r(b)})"><path d="M0 0 Q-14 -16 -20 -4 Q-18 6 0 2 Q-12 14 -7 16 Q0 14 0 4 Q0 14 7 16 Q12 14 0 2 Q18 6 20 -4 Q14 -16 0 0 Z" fill="${c}"/><path d="M0 -5 V9" stroke="#3A2414" stroke-width="3" stroke-linecap="round"/></g></g></g>`; }).join("");
  return [riu, s];
}
function vestibul() {
  seed = 31;
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const [, hz] = P(0, 0, BACK + 3), zB = BACK - 0.4;
  {
    let s = `<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#gv-sky)"/>` + `<g opacity="~n~">${stars(-600, -500, 2800, hz + 380, 170)}${aurora(-700, -330, 3000, 900)}</g>` + dia(-1600, -900, 4800, hz + 910, 905, 70);
    add(s); s = "";
    s += mountains(-900, 2500, hz + 10, 300, 11, "#235078", "#8FBCD8"); add(s, { gd: "serra" }); s = mountains(-900, 2500, hz + 14, 120, 19, "#3a7298", "#cfe6f2"); add(s, { gd: "herba" }); s = "%CASES%"; add(s, { nou: true }); s = `<linearGradient id="gv-snow" gradientUnits="userSpaceOnUse" x1="0" y1="${r(hz)}" x2="0" y2="1000"><stop offset="0" stop-color="#b8d8ea"/><stop offset="0.4" stop-color="#8ab6d2"/><stop offset="1" stop-color="#4f82a8"/></linearGradient>`;
    // el terra nevat, amb un llac gelat al mig
    s += `<path d="M-1600 ${r(hz)} H3200 V1800 H-1600 Z" fill="url(#gv-snow)"/>`;
    s += `<path d="${ring(0.2, 10.4, 5.2, 1.5)}" fill="#4F9CC0" opacity="0.75"/><path d="${ring(0.2, 10.4, 3.4, 0.8)}" fill="#9AF0D0" opacity="0.3"/>`;
    // pícees al fons
    for (const [x, z, h, l] of [[-7.4, 12, 300, 0], [-6.2, 11, 260, 0], [5.6, 12, 320, 8], [6.9, 11.4, 280, -12], [7.8, 12.4, 330, 14], [4.4, 12.6, 240, -7], [-8.6, 11.6, 320, 0]]) s += at(spruce(h, 1, l), x, z);
    add(s, { gd: "herba" });
  }
  // la paret del glaciar (esquerra), en cares, amb la mina
  {
    let s = "";
    const X = [-9.5, -7.6, -5.9, -4.5, -3.2, -2.1, -0.95], T = [5.3, 6.2, 5.2, 5.9, 4.6, 3.6, 1.7], ICE = ["#123a62", "#2a6e9a", "#5fb0d0", "#b4e6f4"];
    const top = X.map((x, i) => [x, T[i], zB + 0.6 + (i % 2) * 0.3]), mid = X.map((x, i) => [x + (rnd() - 0.5) * 0.5, T[i] * (0.42 + rnd() * 0.16), zB + (i % 2 ? 0.35 : 0)]), low = X.map((x, i) => [x + (i === 6 ? 0.3 : 0), 0, zB + 0.05]);
    for (let i = 0; i < X.length - 1; i++) for (const [a, b, c, d, t] of [[top[i], top[i + 1], mid[i], mid[i + 1], 0.55], [mid[i], mid[i + 1], low[i], low[i + 1], 0.25]]) {
      const c1 = ramp(ICE, t + (rnd() - 0.4) * 0.35), c2 = ramp(ICE, t + (rnd() - 0.5) * 0.35); s += poly([a, b, c], `fill="${c1}" stroke="${c1}"`) + poly([b, d, c], `fill="${c2}" stroke="${c2}"`); }
    add(s, { gd: "roca" }); s = `<path d="M${top.map(p => pt(...p)).join(" L")}" fill="none" stroke="#eaf8fd" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`;
    add(s, { gd: "herba" });
    { // el que reviu a la roca: la cascada, la molsa i l'heura
      const alt = x => { const k = top.findIndex((p, i) => i && p[0] >= x) || 1, [a, b] = [top[k - 1], top[k]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
      const [cx, cy] = P(-1.45, alt(-1.45), zB), [, cb] = P(-1.15, 0, zB), salt = (w, c, at = "") => `<path d="M${r(cx - w * 0.35)} ${r(cy - 2)} L${r(cx + w * 0.35)} ${r(cy + 5)} C${r(cx + w * 0.7)} ${r(cy + 50)} ${r(cx + 12 + w * 0.6)} ${r(cb - 80)} ${r(cx + 14 + w * 0.75)} ${r(cb + 3)} H${r(cx + 14 - w * 0.75)} C${r(cx + 8 - w * 0.6)} ${r(cb - 80)} ${r(cx - w * 0.5)} ${r(cy + 50)} ${r(cx - w * 0.35)} ${r(cy - 2)} Z" fill="${c}" ${at}/>`;
      let q = `<g opacity="~v:2~">${salt(17, "#A8DCF4")}${salt(9, "#D8F2FC")}<path class="gl-cascada" d="M${r(cx)} ${r(cy + 6)} C${r(cx + 2)} ${r(cy + 60)} ${r(cx + 12)} ${r(cb - 80)} ${r(cx + 14)} ${r(cb)}" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="18 26" fill="none" stroke-linecap="round"/><ellipse cx="${r(cx + 14)}" cy="${r(cb + 3)}" rx="30" ry="7" fill="#FFFFFF" opacity="0.8"/></g>`;
      // les enfiladisses que pengen de dalt
      for (let i = 0; i < 13; i++) { const x = -5.6 + i * 0.3 + rn() * 0.12, [a, b] = P(x, alt(x), zB); q += heura(a, b - 2, 50 + rn() * 120, 5 + (i * 7) % 13 + rn(), 6); }
      add(q, { nou: true });
    }
  }
  {
    let s = ""; const x = -2.5, dB = { x0: x - 0.85, x1: x + 0.85, y0: 0, y1: 2.5, z0: zB - 0.1, z1: zB }, df = face(dB, "front"), ST = { front: "#4a6178", side: "#33475c", top: "#7894aa", bottom: "#23344a" };
    s += `<path d="${pathOn(df, [[0, 1], [0, 0.18], [0.14, 0], [0.86, 0], [1, 0.18], [1, 1]])} Z" fill="url(#gv-mine)"/>`;
    // dins, els marcs que se'n van cap al fons i la llum blava
    for (const k of [0.78, 0.58, 0.42]) { const [cx, cy] = P(...df(0.5, 0.52)), q = (u, v) => { const [a, b] = P(...df(u, v)); return `${r(cx + (a - cx) * k)} ${r(cy + (b - cy) * k)}`; }; s += `<path d="M${q(0.04, 1)} L${q(0.04, 0.16)} L${q(0.16, 0.04)} L${q(0.84, 0.04)} L${q(0.96, 0.16)} L${q(0.96, 1)}" fill="none" stroke="${mix("#5c7890", "#7fe8ff", 1 - k)}" stroke-width="${r(9 * k)}"/>`; }
    for (const a of [x - 0.98, x + 0.84]) s += box({ x0: a, x1: a + 0.14, y0: 0, y1: 2.55, z0: zB - 0.3, z1: zB - 0.1 }, ST);
    s += box({ x0: x - 1.08, x1: x + 1.08, y0: 2.5, y1: 2.7, z0: zB - 0.32, z1: zB - 0.08 }, ST);
    for (let i = 0; i < 11; i++) { const a = x - 0.95 + i * 0.19, l = 0.1 + rnd() * 0.3; s += `<path d="M${pt(a - 0.04, 2.5, zB - 0.32)} L${pt(a + 0.04, 2.5, zB - 0.32)} L${pt(a, 2.5 - l, zB - 0.32)} Z" fill="#dff6ff" opacity="~b:${(2.5 + i * 0.5).toFixed(1)}~"/>`; }
    const [lx, ly] = P(x, 2.92, zB - 0.3); s += `<rect x="${r(lx - 58)}" y="${r(ly - 15)}" width="116" height="28" rx="4" fill="#0d2a44" stroke="${CY}" stroke-width="2.4"/><text x="${r(lx)}" y="${r(ly + 5)}" text-anchor="middle" font-size="16" font-weight="800" letter-spacing="1.5" fill="#dff6ff">ARXIU</text>`;
    const [vx0, vy0] = P(x - 1.05, 2.66, zB - 0.34), [vx1] = P(x + 1.05, 2.66, zB - 0.34); s += [[0, 150, 9], [16, 90, 11], [34, 50, 14]].map(([a, l, d]) => heura(vx0 + a, vy0, l, d) + heura(vx1 - a, vy0, l * 0.9, d + 1.5)).join("");
    s += `<g opacity="~b:7~">${drift(x - 1.15, zB - 0.4, 50, 34, "#e4f3fb", "#a4cce2") + drift(x + 1.1, zB - 0.4, 36, 24, "#e4f3fb", "#a4cce2")}</g>`;
    add(s, { spot: "sala:gli", title: "Entrada de la mina de gel: l'arxiu polar (Informàtica)", hit: bbox([...corners(dB), df(0.5, -0.2)]) });
  }
  // la cabana (dreta)
  {
    let s = ""; const x = 2.6, x0 = 1.35, x1 = 4.6, z = zB, y1 = 2.35, B = { x0, x1, y0: 0, y1, z0: z, z1: z + 2.2 };
    s += box(B, { side: "#4a2e1a" });
    for (let y = 0; y < y1 - 0.01; y += 0.336) for (const [a, b, c] of [[0, 0.18, "#4a2e1a"], [0.18, 0.8, "#8a5a34"], [0.8, 1, "#b07c4c"]]) { s += poly([[x0, y + 0.336 * a, z], [x1, y + 0.336 * a, z], [x1, y + 0.336 * b, z], [x0, y + 0.336 * b, z]], `fill="${c}"`) + poly([[x0, y + 0.336 * a, z], [x0, y + 0.336 * a, z + 2.2], [x0, y + 0.336 * b, z + 2.2], [x0, y + 0.336 * b, z]], `fill="${mix(c, "#120804", 0.4)}"`); }
    // els caps dels troncs a la cantonada
    for (let y = 0.17; y < y1; y += 0.336) for (const cx of [x0, x1]) { const [a, b] = P(cx, y, z - 0.04); s += `<circle cx="${r(a)}" cy="${r(b)}" r="${r(cam.scale(z) * 0.15)}" fill="#c89a64" stroke="#6a4226" stroke-width="2"/>`; }
    // xemeneia amb fum, teulada amb un gruix de neu
    s += box({ x0: 3.6, x1: 4.05, y0: 2.6, y1: 4.35, z0: z + 0.7, z1: z + 1.1 }, { front: "#7c838c", side: "#5c636c" });
    const [sx, sy] = P(3.82, 4.4, z + 0.9); s += `<g opacity="~b:21~"><g class="gl-smoke">${[[0, -14, 13], [10, -44, 19], [28, -82, 26], [52, -128, 34]].map(([a, b, c], i) => `<circle cx="${r(sx + a)}" cy="${r(sy + b)}" r="${c}" fill="#cfe0ec" opacity="${0.42 - i * 0.09}"/>`).join("")}</g></g>`;
    const rf = (a, b, c) => pt(a, b, c), m = (x0 + x1) / 2;
    s += poly([[x0 - 0.1, y1 - 0.1, z], [x1 + 0.1, y1 - 0.1, z], [m + 0.05, 3.95, z], [m - 0.05, 3.95, z]], `fill="#6a4226"`) + `<path d="M${rf(m - 0.5, 2.75, z)} L${rf(m + 0.5, 2.75, z)} L${rf(m, 3.3, z)} Z" fill="#8a5a34"/>`;
    add(s, { also: "sala:glf" }); s = "";
    s += poly([[x0 - 0.35, y1 - 0.3, z - 0.25], [m, 3.85, z - 0.25], [m, 3.85, z + 2.2], [x0 - 0.35, y1 - 0.3, z + 2.2]], `fill="#b4d4e6"`);
    s += `<path d="M${rf(x0 - 0.45, 1.98, z - 0.25)} L${rf(m, 3.72, z - 0.25)} L${rf(x1 + 0.45, 1.98, z - 0.25)} L${rf(x1 + 0.42, 2.3, z - 0.25)} Q${rf(x1 - 0.5, 3.1, z - 0.25)} ${rf(m, 4.1, z - 0.25)} Q${rf(x0 + 0.5, 3.1, z - 0.25)} ${rf(x0 - 0.42, 2.3, z - 0.25)} Z" fill="#f0f9fe"/><path d="M${rf(x0 - 0.45, 1.98, z - 0.25)} L${rf(m, 3.72, z - 0.25)} L${rf(x1 + 0.45, 1.98, z - 0.25)}" fill="none" stroke="#a8cadf" stroke-width="6" stroke-linejoin="round"/>`; add(s, { gd: "herba" });
    { let q = ""; for (let i = 0; i < 16; i++) { const e = i % 2 ? 1 : -1, t = 0.08 + rn() * 0.8, [a, b] = P(m + e * t * 2, 3.86 - t * 1.5, z - 0.26), c = FLORS[i % 5]; q += `<g opacity="~v:${(8 + i).toFixed(0)}~"><circle cx="${r(a)}" cy="${r(b)}" r="6.5" fill="${c}"/><circle cx="${r(a)}" cy="${r(b)}" r="2.4" fill="#FFC23F"/></g>`; } add(q, { nou: true }); }
    s = "";
    // la porta i la finestra encesa
    const dB = { x0: 1.7, x1: 2.75, y0: 0, y1: 1.98, z0: z - 0.05, z1: z }, df = face(dB, "front"), wf = face({ x0: 3.15, x1: 4.2, y0: 0.95, y1: 1.85, z0: z - 0.05, z1: z }, "front");
    s += quad(df, -0.09, -0.05, 1.09, 1, `fill="#4a2c18"`); for (let i = 0; i < 4; i++) s += quad(df, i / 4, 0, (i + 1) / 4, 1, `fill="${i % 2 ? "#c8453a" : "#b63c32"}"`);
    s += quad(df, 0.27, 0.14, 0.73, 0.4, `fill="#ffd98a"`) + `<path d="${pathOn(df, [[0.5, 0.14], [0.5, 0.4]])}" stroke="#8e2c26" stroke-width="4"/>`; const [kx, ky] = P(...df(0.86, 0.56)); s += `<circle cx="${r(kx)}" cy="${r(ky)}" r="4.4" fill="#ffe2a0"/>`;
    s += quad(wf, -0.09, -0.1, 1.09, 1.12, `fill="#5c3a22"`) + quad(wf, 0, 0, 1, 1, `fill="#ffd98a"`) + `<path d="${pathOn(wf, [[0.5, 0], [0.5, 1]])} ${pathOn(wf, [[0, 0.5], [1, 0.5]])}" stroke="#5c3a22" stroke-width="5"/><path d="${pathOn(wf, [[-0.1, 1.12], [-0.06, 0.98], [0.3, 0.9], [0.7, 0.96], [1.06, 0.98], [1.1, 1.12]])} Z" fill="#f0f9fe" opacity="~b:4~"/>`;
    { const [a, b] = P(...wf(-0.12, 1.02)), [c] = P(...wf(1.12, 1.02)); s += `<g opacity="~v:6~"><rect x="${r(a)}" y="${r(b)}" width="${r(c - a)}" height="17" rx="3" fill="#8A5A34" stroke="#4A2C18" stroke-width="2.4"/></g>` + Array.from({ length: 9 }, (_, i) => { const q = a + 8 + i * (c - a - 16) / 8; return `<g opacity="~v:${(6 + i * 0.6).toFixed(1)}~"><path d="M${r(q)} ${r(b + 2)} v-10" stroke="#4F9A48" stroke-width="4"/><circle cx="${r(q)}" cy="${r(b - 12)}" r="8" fill="${FLORS[(i * 2) % 5]}"/><circle cx="${r(q)}" cy="${r(b - 12)}" r="3" fill="#FFC23F"/></g>`; }).join(""); }
    s += `<path d="M${pt(3.0, 0.004, z - 0.1)} L${pt(4.35, 0.004, z - 0.1)} L${pt(4.9, 0.004, z - 2)} L${pt(3.0, 0.004, z - 2)} Z" fill="#ffc86a" opacity="0.22"/>`;
    const [lx, ly] = P(2.22, 2.3, z - 0.3); s += `<path d="M${r(lx - 34)} ${r(ly - 30)} V${r(ly - 14)} M${r(lx + 34)} ${r(ly - 30)} V${r(ly - 14)}" stroke="#4a2c18" stroke-width="3"/><rect x="${r(lx - 52)}" y="${r(ly - 15)}" width="104" height="28" rx="4" fill="#8a5a34" stroke="#4a2c18" stroke-width="3"/><text x="${r(lx)}" y="${r(ly + 5)}" text-anchor="middle" font-size="16" font-weight="800" letter-spacing="1.5" fill="#fff3d8">TAIGÀ</text>`;
    add(s, { spot: "sala:glf", title: "Porta de la cabana: la taigà (Forestal)", hit: bbox([...corners(dB), df(0.5, -0.2)]) });
  }
  // el terra de davant: les petjades cap a cada porta, i les basses del desgel a la dreta
  {
    let s = "";
    for (const [px, pz, a, b] of [[3.2, 6.3, 0.85, 0.36], [2.5, 4.3, 0.6, 0.24], [4.1, 5.0, 0.55, 0.22]]) s += `<path d="${ring(px, pz, a, b)}" fill="#2F7FAA" stroke="#e8f6fc" stroke-width="5"/><path d="${ring(px - a * 0.15, pz + b * 0.1, a * 0.55, b * 0.45)}" fill="#8AF0C8" opacity="0.4"/>`;
    const trail = (to, from, foot) => { for (let i = 0; i < 13; i++) { const t = i / 12, z = 1.6 + t * (zB - 2.4), x = from + (to - from) * (t * t * (3 - 2 * t)) + (i % 2 ? 0.13 : -0.13); s += at(foot, x, z, 0.004); } };
    trail(-2.5, -0.55, `<path d="M-6 0 Q-7 -5 0 -5 Q7 -5 6 0 Q0 4 -6 0 Z M-4 4 H4 V6 H-4 Z" fill="#6fa4c4"/>`);
    trail(2.25, 0.6, `<ellipse rx="10" ry="4.6" fill="none" stroke="#6fa4c4" stroke-width="2"/><path d="M-8 0 H8 M0 -4 V4" stroke="#6fa4c4" stroke-width="1.4"/>`);
    s += drift(-2.6, 1.1, 150, 34, "#d8edf8", "#94bfd8") + drift(2.9, 1.2, 170, 30, "#d8edf8", "#94bfd8");
    s += drift(-4.2, 5.2, 120, 46, "#e4f3fb", "#a4cce2") + drift(-3.4, 3.4, 80, 26, "#e4f3fb", "#a4cce2") + drift(4.6, 3.6, 90, 28, "#e4f3fb", "#a4cce2");
    add(s, { gd: "herba" }); s = "";
    const [riu, camp] = prat(zB, hz); add(riu, { nou: true });
    // blocs de gel a l'esquerra i arbres borratxos a la dreta
    s += at(`<path d="M-44 4 L-50 -40 L-22 -78 L8 -60 L12 4 Z" fill="#4f9cc0"/><path d="M-50 -40 L-22 -78 L-14 -30 Z" fill="#c4ecfa"/><path d="M-22 -78 L8 -60 L-14 -30 Z" fill="#8fd0e8"/><path d="M4 4 L0 -28 L24 -46 L42 -18 L40 4 Z" fill="#3f8ab0"/><path d="M0 -28 L24 -46 L20 -14 Z" fill="#a4e0f2"/>`, -3.7, 4.6); add(s, { gd: "roca" }); s = "";
    s += at(spruce(330, 1, 0), -5.2, 6.6) + at(spruce(300, 1, 13), 5.6, 7.2) + at(spruce(340, 1, -15), 5.0, 4.4); add(s, { gd: "herba" }); add(camp, { nou: true }); s = "";
    // la neu que cau, poca
    for (let i = 0; i < 26; i++) s += `<circle class="gl-flake" style="animation-delay:${(-rnd() * 14).toFixed(1)}s;animation-duration:${(11 + rnd() * 7).toFixed(1)}s" cx="${r(-200 + rnd() * 2000)}" cy="-40" r="${r(2 + rnd() * 2.6)}" fill="#f0f9fe" opacity="~b:1~"/>`;
    add(s);
  }
  // el raig de la nau
  {
    let s = ""; const z = zB - 0.7, ty = 70;
    s += `<path d="${ring(0, z, 0.75, 0.36)}" fill="${AM}" opacity="0.3"/>` + glow(ring(0, z, 0.75, 0.36), AM, 2.4);
    const [bx0, by] = P(-0.7, 0, z), [bx1] = P(0.7, 0, z), [tx] = P(0, H, z);
    s += `<path d="M${r(tx - 30)} ${ty} L${r(bx0)} ${r(by)} L${r(bx1)} ${r(by)} L${r(tx + 30)} ${ty} Z" fill="url(#gv-beam)"/>`;
    s += `<g transform="translate(${r(tx)} ${ty})"><ellipse rx="90" ry="20" fill="#3a3f52" stroke="#6b7480" stroke-width="3"/><path d="M-78 -8 Q0 -30 78 -8 Q0 -17 -78 -8 Z" fill="#f0f9fe"/><ellipse ry="9" rx="40" cy="2" fill="${AM}" opacity="0.8"/>${[-60, 60].map(x => `<circle class="tdb-led" cx="${x}" cy="6" r="3" fill="#5ff0ff"/>`).join("")}</g>`;
    s += `<g class="av-up">${[0, 1, 2].map(i => { const [ax, ay] = P(0, 1.0 + i * 0.6, z); return `<path d="M${r(ax - 14)} ${r(ay + 8)} L${r(ax)} ${r(ay - 6)} L${r(ax + 14)} ${r(ay + 8)}" stroke="${AM}" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${-i * 0.4}s"/>`; }).join("")}</g>`;
    add(s, { spot: "go:control", title: "El raig de la nau: pujar-hi", hit: [r(bx0 - 10), r(P(0, 3.4, z)[1]), r(bx1 - bx0 + 20), r(by - P(0, 3.4, z)[1] + 10)] });
  }
  const defs = `${skyDefs}<linearGradient id="gv-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="${r(hz)}"><stop offset="0" stop-color="#060b22"/><stop offset="0.6" stop-color="#0d2446"/><stop offset="1" stop-color="#256080"/></linearGradient>
    <linearGradient id="gv-mine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081a30"/><stop offset="1" stop-color="#1f6a94"/></linearGradient>
    <linearGradient id="gv-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a" stop-opacity="0.4"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0.12"/></linearGradient>${vignette("gv-vig", "#020a18").replace('stop-opacity="0.6"', 'stop-opacity="0.35"')}`;
  add(vigRect("gv-vig"));
  return { name: "Vestíbul de la Glacera", defs, layers };
}

// (els degradats comuns, amb un nom diferent a cada escena: si el vestíbul està amagat a la mateixa pàgina, un id repetit no es pinta)
// les cases del poble (~p:n~: la n-èsima ja hi és), al peu de les serres
const casetes = () => { const [, hz] = P(0, 0, BACK + 3); return [[-0.95, 13.6], [1.0, 14.2], [0.35, 13.2], [-0.35, 14.6], [6.3, 13.8], [7.4, 14.4], [-9.4, 13], [8.6, 13.4]].map(([x, z], i) => at(`<g opacity="~p:${i}~"><path d="M22 -58 V-92 H34 V-46 Z" fill="#6A4A38"/><path d="M-38 0 V-46 H38 V0 Z" fill="${["#D8A860", "#C98A5A", "#E0C088", "#B8785A"][i % 4]}"/><path d="M-48 -42 L0 -84 L48 -42 Z" fill="${["#A8432F", "#8A4A6A", "#3F7A7A"][i % 3]}"/><path d="M-10 0 V-28 H8 V0 Z" fill="#5A3A24"/><path d="M16 -34 H30 V-18 H16 Z M-30 -34 H-18 V-18 H-30 Z" fill="#FFE08A"/></g>`, x, z)).join(""); };
const own = (o, k) => JSON.parse(JSON.stringify(o).replace(/\b(gl-(?:sky|dia|a1|a2|soft)|pv-soft)\b/g, `$1-${k}`));
const rooms = { i: own(arxiu(), "i"), f: own(cabana(), "f"), h: JSON.parse(JSON.stringify(own(vestibul(), "h")).replace("%CASES%", () => JSON.stringify(casetes()).slice(1, -1))) };
const out = `// GENERAT per tools/sala-glacera.js (no l'edites a mà: canvia l'escena allà i torna a executar-lo)
// Sales de la Glacera (acte 2, planeta 4), amb els mateixos punts que les altres. %STUDENT% i %CRYSTAL%: com a td-lobby-art.js.
const TD_GLAC_I_ART = ${JSON.stringify(rooms.i)};
const TD_GLAC_F_ART = ${JSON.stringify(rooms.f)};
// el vestíbul es pinta com una sala més de la nau (js/td/ship.js, «glacera»)
const TD_GLAC_HALL_ART = ${JSON.stringify(rooms.h)};
`;
fs.writeFileSync(path.join(__dirname, "..", "js", "data", "td-glacera-art.js"), out);
for (const k of ["i", "f", "h"]) {
  const pi = process.argv.indexOf("--preview-" + k);
  if (pi > 0) fs.writeFileSync(process.argv[pi + 1], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs>${rooms[k].defs}</defs>${rooms[k].layers.map(l => l.svg.replace("%STUDENT%", '<rect width="100" height="108" rx="30" fill="#3fdc8a" opacity="0.5"/>').replace("%CRYSTAL%", '<path d="M0 -46 L22 0 L0 46 L-22 0 Z" fill="#a98bff"/>')).join("")}</svg>`);
}
console.log(`js/data/td-glacera-art.js: ${Object.keys(rooms).map(k => `${k} ${rooms[k].layers.length} capes`).join(", ")}, ${(out.length / 1024).toFixed(0)} KB`);
