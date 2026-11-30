#!/usr/bin/env node
// ===== SALES DE L'ABISME (generador, acte 2) =====
// Les dues sales del planeta de l'Abisme, amb els mateixos punts i als mateixos llocs que les de la Terra (es fan servir
// igual): l'Estació del Silenci (Informàtica, Marc) i la Cúpula de kelp (Forestal, Alba). Escriu js/data/td-abyss-art.js,
// que pinta js/td/lobby.js. Ús: node tools/sala-abisme.js [--preview-i fitxer.svg] [--preview-f fitxer.svg]
// Sala: 9 m d'ample (x de -4.5 a 4.5), 4,5 m d'alt i 9 m de fons. Càmera a 1,7 m (la de tools/sala-estudi.js).
const fs = require("fs"), path = require("path");
const { camera, r } = require("./perspectiva");

const cam = camera({ cx: 800, cy: 380, eye: 1.7, d: 4, f: 1500 });
const { P, poly, box, face, quad, shadow, line, bbox, corners } = cam;
const W = 4.5, H = 4.5, BACK = 9;
const neon = (d, c, w = 4) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${c}" stroke-width="${w * 2.8}" opacity="0.16"/><path d="${d}" stroke="${c}" stroke-width="${w}"/><path d="${d}" stroke="#fff" stroke-width="${Math.max(1, w * 0.3)}" opacity="0.85"/></g>`;
const ellipseOnFloor = (x, z, rx, rz, n = 48, y = 0.005) => { const pts = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; pts.push(P(x + Math.cos(a) * rx, y, z + Math.sin(a) * rz)); } return "M" + pts.map(p => p.map(r).join(" ")).join(" L"); };
const wallRect = (x0, y0, x1, y1, attrs) => { const [a, b] = P(x0, y1, BACK), [c, d] = P(x1, y0, BACK); return `<rect x="${r(a)}" y="${r(b)}" width="${r(c - a)}" height="${r(d - b)}" ${attrs}/>`; };
// tub (cable, canonada) pel terra o per l'aire: una tira amb amplada real (m), en el pla horitzontal
function tube(pts, w, attrs) {
  const L = [], R = [];
  pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dz = b[2] - a[2], n = Math.hypot(dx, dz) || 1, ox = -dz / n * w / 2, oz = dx / n * w / 2;
    L.push([p[0] + ox, p[1], p[2] + oz]); R.push([p[0] - ox, p[1], p[2] - oz]); });
  return poly([...L, ...R.reverse()], attrs);
}
// corba de Bézier en 3D (punts per al tub)
const bez = (a, b, c, d, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t;
  return [0, 1, 2].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
// faristol o consola amb un pla inclinat de dalt (u d'esquerra a dreta, v de baix a dalt)
function slanted({ x, z, top = 1.0, w = 0.62, h = 0.44, tilt = 32 }) {
  const t = tilt * Math.PI / 180;
  return (u, v, lift = 0) => [x + (u - 0.5) * w, top + v * h * Math.sin(t) + lift, z - h * Math.cos(t) / 2 + v * h * Math.cos(t)];
}
const pathOn = (fn, pts) => "M" + pts.map(([u, v]) => P(...fn(u, v)).map(r).join(" ")).join(" L");

// =====================================================================================================================
// Estació del Silenci (Informàtica): una estació de cables enfonsada. Parets de xapa reblada, ulls de bou al fons i al
// costat amb l'aigua i peixos de llum, cables gruixuts pel terra, canonades al sostre. L'Oblit hi ha apagat llums.
function estacio() {
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const CY = "#4ad8ff", GR = "#3fdc8a", VI = "#c58cff", AM = "#ffc23f", RD = "#ff5a4a";
  // ---- sala
  {
    let s = "";
    s += poly([[-W, H, 0], [W, H, 0], [W, H, BACK], [-W, H, BACK]], `fill="#0a1220"`);
    s += poly([[-W, 0, 0], [-W, 0, BACK], [-W, H, BACK], [-W, H, 0]], `fill="url(#ab-wall-l)"`);
    s += poly([[W, 0, 0], [W, 0, BACK], [W, H, BACK], [W, H, 0]], `fill="url(#ab-wall-r)"`);
    s += wallRect(-W, 0, W, H, `fill="url(#ab-wall-b)"`);
    // planxes de xapa: juntes i reblons
    let j = "", rv = "";
    for (let y = 0.9; y < H; y += 0.9) { j += line([-W, y, BACK], [W, y, BACK]); j += line([-W, y, 0.3], [-W, y, BACK]); j += line([W, y, 0.3], [W, y, BACK]); }
    for (let x = -W + 1.5; x < W; x += 1.5) j += line([x, 0, BACK], [x, H, BACK]);
    for (let z = 1.5; z < BACK; z += 1.5) { j += line([-W, 0, z], [-W, H, z]); j += line([W, 0, z], [W, H, z]); }
    s += `<g stroke="#1c2c40" stroke-width="2" opacity="0.9">${j}</g>`;
    for (let x = -W + 1.5; x < W; x += 1.5) for (let y = 0.9; y < H; y += 0.9) for (const dx of [-0.08, 0.08]) { const [px, py] = P(x + dx, y + 0.06, BACK); rv += `<circle cx="${r(px)}" cy="${r(py)}" r="2.2"/>`; }
    s += `<g fill="#2c4058">${rv}</g>`;
    // franja d'avís groga i negra a baix de la paret del fons
    s += wallRect(-W, 0, W, 0.22, `fill="url(#ab-hazard)"`);
    // terra: planxes de reixeta amb juntes
    s += poly([[-W, 0, 0], [W, 0, 0], [W, 0, BACK], [-W, 0, BACK]], `fill="url(#ab-floor)"`);
    let f = "";
    for (let x = -W; x <= W + 0.01; x += 1.125) f += line([x, 0, 0.6], [x, 0, BACK]);
    for (let z = 1.2; z < BACK; z += 1.125) f += line([-W, 0, z], [W, 0, z]);
    s += `<g stroke="#1e2e44" stroke-width="2">${f}</g>`;
    let dots = "";
    for (let x = -W + 0.28; x < W; x += 0.56) for (let z = 1.4; z < BACK; z += 0.56) { const [px, py] = P(x, 0, z); dots += `<circle cx="${r(px)}" cy="${r(py)}" r="${r(cam.scale(z) * 0.012)}"/>`; }
    s += `<g fill="#0a1422" opacity="0.8">${dots}</g>`;
    // ulls de bou a la paret del fons (on hi havia les finestres): l'aigua fonda amb peixos de llum i bombolles
    for (const cx of [-3.0, 3.0]) {
      const [px, py] = P(cx, 2.7, BACK), rr = cam.scale(BACK) * 0.55;
      s += `<circle cx="${r(px)}" cy="${r(py)}" r="${r(rr * 1.25)}" fill="#2a3a50" stroke="#3a5068" stroke-width="3"/>`;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s += `<circle cx="${r(px + Math.cos(a) * rr * 1.12)}" cy="${r(py + Math.sin(a) * rr * 1.12)}" r="2.6" fill="#5a7088"/>`; }
      s += `<circle cx="${r(px)}" cy="${r(py)}" r="${r(rr)}" fill="url(#ab-deep)"/>`;
      s += `<g clip-path="url(#ab-clip${cx < 0 ? "l" : "r"})"><g class="ab-fish" style="animation-delay:${cx < 0 ? 0 : -5}s">${[0, 1, 2].map(i => `<path transform="translate(${r(px - rr + i * 22)} ${r(py - 10 + i * 12)})" d="M6 0 Q14 -5 22 0 Q14 5 6 0 Z M6 0 l-6 -4 v8 Z" fill="${i % 2 ? CY : VI}" opacity="0.7"/>`).join("")}</g>
        ${[0, 1, 2, 3].map(i => `<circle class="ab-bub" style="animation-delay:${-i * 1.1}s" cx="${r(px - rr * 0.5 + i * rr * 0.3)}" cy="${r(py + rr * 0.6)}" r="${2 + (i % 2)}" fill="none" stroke="#bff4ff" stroke-width="1.2"/>`).join("")}</g>`;
      s += `<path d="M${r(px - rr * 0.6)} ${r(py - rr * 0.55)} Q${r(px - rr * 0.2)} ${r(py - rr * 0.85)} ${r(px + rr * 0.3)} ${r(py - rr * 0.75)}" stroke="#fff" stroke-width="3" fill="none" opacity="0.25" stroke-linecap="round"/>`;
    }
    // un ull de bou més a la paret dreta (en perspectiva)
    {
      const fr = face({ x0: W, x1: W + 0.01, y0: 1.9, y1: 3.1, z0: 6.0, z1: 7.2 }, "left");
      const pts = Array.from({ length: 33 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.5, 0.5 + Math.sin(a) * 0.5]; });
      const ring = Array.from({ length: 33 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.62, 0.5 + Math.sin(a) * 0.62]; });
      s += `<path d="${pathOn(fr, ring)} Z" fill="#2a3a50" stroke="#3a5068" stroke-width="3"/><path d="${pathOn(fr, pts)} Z" fill="url(#ab-deep)"/>`;
    }
    // canonades al sostre (de davant cap al fons) amb abraçadores
    for (const [x, y, c] of [[-3.6, 4.15, "#3a4a5e"], [-3.2, 4.25, "#4a3a2a"], [3.4, 4.2, "#3a4a5e"]]) {
      s += box({ x0: x - 0.09, x1: x + 0.09, y0: y - 0.09, y1: y + 0.09, z0: 0.5, z1: BACK }, { front: c, side: c, bottom: "#1a2232" });
      for (let z = 1.5; z < BACK; z += 1.5) s += box({ x0: x - 0.12, x1: x + 0.12, y0: y - 0.12, y1: y + 0.12, z0: z, z1: z + 0.08 }, { front: "#5a6a7e", side: "#4a5a6e", bottom: "#2a3446" });
    }
    // llums de sostre: unes encara van, les altres les ha apagat l'Oblit (una parpelleja)
    for (const [x, z, st] of [[-1.6, 3, 1], [1.6, 3, 0], [-1.6, 6, 2], [1.6, 6, 1], [0, 8, 0]]) {
      const lb = { x0: x - 0.4, x1: x + 0.4, y0: H - 0.06, y1: H, z0: z - 0.12, z1: z + 0.12 };
      s += box(lb, { front: "#2a3446", side: "#2a3446", bottom: st ? "#dff6ff" : "#1a2230" });
      if (st) { const [lx, ly] = P(x, H - 0.1, z); s += `<ellipse class="${st === 2 ? "ab-flicker" : ""}" cx="${r(lx)}" cy="${r(ly + 20)}" rx="${r(cam.scale(z) * 0.7)}" ry="${r(cam.scale(z) * 0.3)}" fill="#bfe8ff" opacity="0.07"/>`; }
    }
    add(s);
  }
  // ---- cables submarins gruixuts pel terra: entren per la paret del fons i es perden pel davant
  {
    let s = "";
    const cables = [
      [[-3.2, 0.06, BACK], [-3.0, 0.06, 6.5], [-0.6, 0.06, 6.2], [-0.9, 0.06, 0.2], "#232a36", CY],
      [[3.6, 0.06, BACK], [3.4, 0.06, 6.0], [0.8, 0.06, 5.8], [1.0, 0.06, 0.2], "#2a2630", VI],
    ];
    for (const [a, b, c, d, col, glow] of cables) {
      const pts = bez(a, b, c, d, 30);
      s += tube(pts.map(([x, y, z]) => [x + 0.04, 0.001, z - 0.05]), 0.28, `fill="#000" opacity="0.35"`);
      s += tube(pts, 0.26, `fill="${col}"`);
      s += tube(pts.map(([x, y, z]) => [x, y + 0.01, z]), 0.1, `fill="#3a4454"`);
      // anelles de l'armadura del cable
      for (let i = 2; i < pts.length - 1; i += 2) { const [x, y, z] = pts[i], [x2, , z2] = pts[i + 1], dx = x2 - x, dz = z2 - z, n = Math.hypot(dx, dz) || 1;
        s += line([x - dz / n * 0.13, 0.07, z + dx / n * 0.13], [x + dz / n * 0.13, 0.07, z - dx / n * 0.13], `stroke="#11161e" stroke-width="2"`); }
      s += `<path class="ab-pulse" d="M${pts.map(p => P(p[0], 0.08, p[2]).map(r).join(" ")).join(" L")}" stroke="${glow}" stroke-width="3" fill="none" stroke-dasharray="26 600" stroke-linecap="round"/>`;
    }
    add(s);
  }
  // ---- escotilla d'eixida (paret esquerra, al fons): porta estanca amb volant
  {
    let s = "";
    const dB = { x0: -W - 0.01, x1: -W, y0: 0, y1: 2.3, z0: 6.6, z1: 7.8 };
    const df = face(dB, "right");
    const oval = (k) => Array.from({ length: 41 }, (_, i) => { const a = i / 40 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.5 * k, 0.5 + Math.sin(a) * 0.5 * k]; });
    s += `<path d="${pathOn(df, oval(1.14))} Z" fill="#2a3a4e"/><path d="${pathOn(df, oval(1))} Z" fill="url(#ab-hatch)" stroke="#5a7088" stroke-width="3"/>`;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, [bx, by] = P(...df(0.5 + Math.cos(a) * 0.54, 0.5 + Math.sin(a) * 0.54)); s += `<circle cx="${r(bx)}" cy="${r(by)}" r="2.6" fill="#7a90a8"/>`; }
    // volant
    const wh = Array.from({ length: 25 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.17, 0.48 + Math.sin(a) * 0.12]; });
    s += `<path d="${pathOn(df, wh)}" fill="none" stroke="${AM}" stroke-width="5"/>`;
    for (const a of [0, Math.PI / 2]) s += `<path d="${pathOn(df, [[0.5 + Math.cos(a) * 0.17, 0.48 + Math.sin(a) * 0.12], [0.5 - Math.cos(a) * 0.17, 0.48 - Math.sin(a) * 0.12]])}" stroke="${AM}" stroke-width="4"/>`;
    // cartell d'eixida verd, com el de la DGT
    const sp = (u, v) => P(...df(u, v));
    const SIGN = `<g transform="translate(34 14)"><rect x="-34" y="-14" width="68" height="28" rx="3" fill="#1e9e4a" stroke="#fff" stroke-width="1.5"/>
      <path d="M-26 0 H-12 M-17 -6 L-11 0 L-17 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="12" y="-10" width="14" height="20" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="2" cy="-6" r="3" fill="#fff"/>
      <path d="M1 -2 L-1 6 M-1 2 L-5 4 M1 0 L6 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
    s += `<g transform="${cam.affine(sp(0.12, -0.2), sp(0.88, -0.2), sp(0.12, -0.06), 68, 28)}">${SIGN}</g>`;
    add(s, { spot: "exit", title: "Escotilla: tornar", hit: bbox([...corners(dB), df(0.5, -0.2)]) });
  }
  // ---- portal dels mons: escotilla d'immersió oval a la paret del fons, amb l'aigua que brilla dins i la tapa oberta al costat
  {
    let s = "";
    const [cx, cy] = P(0, 2.05, BACK), sc = cam.scale(BACK), rx = sc * 1.05, ry = sc * 1.35;
    s += `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * 1.5)}" ry="${r(ry * 1.3)}" fill="url(#ab-portal-glow)"/>`;
    s += `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * 1.2)}" ry="${r(ry * 1.15)}" fill="#2a3a4e" stroke="#4a6078" stroke-width="4"/>`;
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<circle cx="${r(cx + Math.cos(a) * rx * 1.1)}" cy="${r(cy + Math.sin(a) * ry * 1.075)}" r="3.4" fill="#7a90a8"/>`; }
    s += `<ellipse class="sl-portal-fill" cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx)}" ry="${r(ry)}" fill="url(#ab-portal)"/>`;
    s += `<g class="sl-swirl" style="transform-origin:${r(cx)}px ${r(cy)}px">${[0.8, 0.58, 0.36].map((k, i) =>
      `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * k)}" ry="${r(ry * k)}" fill="none" stroke="${i % 2 ? "#bff4ff" : CY}" stroke-width="3" stroke-dasharray="${16 + i * 8} ${14 + i * 6}" opacity="0.7"/>`).join("")}</g>`;
    s += neon(`M${r(cx - rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx + rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx - rx)} ${r(cy)}`, CY, 4);
    // la tapa oberta, penjada de la frontissa de la dreta
    s += `<ellipse cx="${r(cx + rx * 1.55)}" cy="${r(cy)}" rx="${r(rx * 0.32)}" ry="${r(ry * 1.08)}" fill="#34465c" stroke="#5a7088" stroke-width="3"/>`;
    s += `<rect x="${r(cx + rx * 1.12)}" y="${r(cy - 8)}" width="${r(rx * 0.3)}" height="16" rx="4" fill="#5a7088"/>`;
    // llums d'immersió (verda: es pot baixar)
    for (const [dx, c] of [[-0.5, GR], [0.5, AM]]) s += `<circle cx="${r(cx + dx * rx)}" cy="${r(cy - ry * 1.28)}" r="7" fill="${c}"/>`;
    // escaló de metall
    s += box({ x0: -1.4, x1: 1.4, y0: 0, y1: 0.18, z0: BACK - 0.6, z1: BACK }, { front: "#2a3446", top: "#3a4a5e", side: "#222a38" });
    add(s, { spot: "worlds", title: "Escotilla d'immersió: anar a un món (combat)", hit: [r(cx - rx * 1.2), r(cy - ry * 1.2), r(rx * 2.4), r(ry * 2.4 + 20)], portal: [r(cx), r(cy), r(rx), r(ry)] });
  }
  // ---- cristall de les millores dins d'un tub de pressió (dreta, al fons)
  {
    let s = "";
    const pB = { x0: 2.6, x1: 3.3, y0: 0, y1: 0.5, z0: 6.8, z1: 7.5 }, tB = { x0: 2.6, x1: 3.3, y0: 2.45, y1: 2.65, z0: 6.8, z1: 7.5 };
    s += shadow(pB, 0.1, 0.35) + box(pB, { front: "#2a3446", side: "#222a38", top: "#3a4a5e" });
    s += quad(face(pB, "front"), 0.1, 0.3, 0.9, 0.4, `fill="${CY}" opacity="0.7"`);
    // vidre del tub (darrere i davant del cristall)
    const [gx0, gy0] = P(2.68, 2.45, 7.15), [gx1, gy1] = P(3.22, 0.5, 7.15);
    s += `<rect x="${r(gx0)}" y="${r(gy0)}" width="${r(gx1 - gx0)}" height="${r(gy1 - gy0)}" rx="${r((gx1 - gx0) / 2.4)}" fill="#4ad8ff" opacity="0.08" stroke="#9fe8ff" stroke-width="2" stroke-opacity="0.5"/>`;
    const [cx, cy] = P(2.95, 1.55, 7.15), k = cam.scale(7.15) / 110;
    s += `<g class="sl-crystal" transform="translate(${r(cx)} ${r(cy)}) scale(${k.toFixed(3)})"><g class="sl-bob">%CRYSTAL%</g></g>`;
    s += [0, 1, 2].map(i => `<circle class="ab-bub" style="animation-delay:${-i * 1.4}s" cx="${r(gx0 + (gx1 - gx0) * (0.3 + i * 0.2))}" cy="${r(gy1 - 10)}" r="3" fill="none" stroke="#bff4ff" stroke-width="1.2"/>`).join("");
    s += `<path d="M${r(gx0 + 8)} ${r(gy0 + 20)} V${r(gy1 - 20)}" stroke="#fff" stroke-width="3" opacity="0.2"/>`;
    s += box(tB, { front: "#2a3446", side: "#222a38", bottom: "#1a2230" });
    add(s, { spot: "upgrades", title: "Cristall en un tub de pressió: millores (vida, maná, saber)", hit: bbox([...corners(pB), [2.95, 2.7, 7.15]]) });
  }
  // ---- armari de discos i cintes (paret esquerra): apuntar el que has estudiat
  {
    let s = "";
    const shB = { x0: -W, x1: -W + 0.5, y0: 0, y1: 3.2, z0: 2.6, z1: 5.0 };
    s += box(shB, { front: "#222c3a", side: "#2a3646", top: "#3a4a5e" });
    const sf = face(shB, "right");
    s += quad(sf, 0.03, 0.03, 0.97, 0.97, `fill="#141c28"`);
    // files: bobines de cinta (cercles en perspectiva) i calaixos de discos amb llumetes (moltes apagades per l'Oblit)
    for (let row = 0; row < 5; row++) {
      const v0 = 0.06 + row * 0.185;
      s += quad(sf, 0.03, v0 + 0.16, 0.97, v0 + 0.175, `fill="#3a4a5e"`);
      if (row % 2 === 0) for (let i = 0; i < 4; i++) {
        const u = 0.14 + i * 0.235, c = (rr) => Array.from({ length: 25 }, (_, q) => { const a = q / 24 * Math.PI * 2; return [u + Math.cos(a) * rr * 0.55, v0 + 0.085 + Math.sin(a) * rr]; });
        s += `<path d="${pathOn(sf, c(0.07))} Z" fill="#2a3446" stroke="#5a7088" stroke-width="1.5"/><path d="${pathOn(sf, c(0.025))} Z" fill="#0e141e"/>`;
        s += `<path class="ab-reel" d="${pathOn(sf, c(0.05))}" fill="none" stroke="#6a5a3a" stroke-width="3" stroke-dasharray="6 8"/>`;
      } else for (let i = 0; i < 6; i++) {
        const u = 0.06 + i * 0.152, on = (i + row) % 3 !== 0;
        s += quad(sf, u, v0 + 0.03, u + 0.13, v0 + 0.14, `fill="#1e2836" stroke="#3a4a5e" stroke-width="1"`);
        const [lx, ly] = P(...sf(u + 0.1, v0 + 0.06));
        s += `<circle class="${on ? "tdb-led" : ""}" cx="${r(lx)}" cy="${r(ly)}" r="2.6" fill="${on ? [CY, GR, VI][(i + row) % 3] : "#222a36"}"/>`;
      }
    }
    // una tira de paper continu que ix de l'armari i brilla (l'apunt d'estudi)
    s += poly([sf(0.42, 0.47), sf(0.6, 0.47), sf(0.6, 0.62), sf(0.42, 0.62)], `fill="${GR}" opacity="0.18" filter="url(#ab-soft)"`);
    s += quad(sf, 0.44, 0.48, 0.58, 0.61, `fill="#e8f2ea"`);
    for (let i = 0; i < 4; i++) s += line(sf(0.46, 0.51 + i * 0.025), sf(0.46 + (i % 2 ? 0.07 : 0.1), 0.51 + i * 0.025), `stroke="#1f9e5c" stroke-width="1.6"`);
    add(s, { spot: "study", title: "Armari de cintes: apuntar el que has estudiat (pergamins d'invocació)", hit: bbox(corners(shB)) });
  }
  // ---- consola (esquerra, davant): el grimori de les criatures
  {
    let g = "";
    const x = -2.2, z = 2.3;
    g += shadow({ x0: x - 0.4, x1: x + 0.4, z0: z - 0.3, z1: z + 0.3 }, 0.1, 0.35);
    g += box({ x0: x - 0.36, x1: x + 0.36, y0: 0, y1: 0.95, z0: z - 0.22, z1: z + 0.26 }, { front: "#2a3446", side: "#222a38", top: "#3a4a5e" });
    g += quad(face({ x0: x - 0.36, x1: x + 0.36, y0: 0, y1: 0.95, z0: z - 0.22, z1: z + 0.26 }, "front"), 0.1, 0.15, 0.9, 0.22, `fill="${AM}" opacity="0.5"`);
    const pl = slanted({ x, z, top: 0.95, w: 0.66, h: 0.46, tilt: 40 });
    g += poly([pl(0, 0), pl(1, 0), pl(1, 1), pl(0, 1)], `fill="#3a4a5e"`);
    g += poly([pl(0.05, 0.08, 0.01), pl(0.95, 0.08, 0.01), pl(0.95, 0.92, 0.01), pl(0.05, 0.92, 0.01)], `fill="#08202a"`);
    // a la pantalla: el + d'una criatura i línies de text
    g += neon(pathOn(pl, [[0.28, 0.25], [0.28, 0.75]]), VI, 2.2) + neon(pathOn(pl, [[0.16, 0.5], [0.4, 0.5]]), VI, 2.2);
    for (let i = 0; i < 5; i++) g += `<path d="${pathOn(pl, [[0.52, 0.78 - i * 0.12], [0.52 + (i % 2 ? 0.2 : 0.32), 0.78 - i * 0.12]])}" stroke="${CY}" stroke-width="1.8" opacity="0.8"/>`;
    const [gx, gy] = P(x, 1.25, z), gk = cam.scale(z) / 100;
    g += `<ellipse cx="${r(gx)}" cy="${r(gy)}" rx="${r(66 * gk)}" ry="${r(34 * gk)}" fill="${VI}" opacity="0.14"/>`;
    g += `<g class="sl-float" transform="translate(${r(gx)} ${r(gy - 30 * gk)}) scale(${gk.toFixed(3)})" font-family="ui-monospace, monospace" font-weight="700" font-size="13">
      <text class="sl-glyph" x="-22" y="-4" fill="${VI}">+</text><text class="sl-glyph" x="2" y="-12" fill="${GR}">;</text><text class="sl-glyph" x="20" y="-2" fill="${CY}">∫</text></g>`;
    add(g, { spot: "grimori", title: "Consola: les teues criatures i l'equip", hit: bbox([[x - 0.4, 0, z - 0.2], [x + 0.4, 0, z + 0.3], [x, 1.6, z]]) });
  }
  // ---- sonar (dreta): el bestiari, amb l'escombrada i els punts de les distraccions
  {
    let s = "";
    const x = 3.7, z = 4.6;
    s += shadow({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.25, z1: z + 0.25 }, 0.1, 0.35);
    s += box({ x0: x - 0.07, x1: x + 0.07, y0: 0, y1: 1.0, z0: z - 0.06, z1: z + 0.06 }, { front: "#2a3446", side: "#222a38" });
    s += box({ x0: x - 0.25, x1: x + 0.25, y0: 0, y1: 0.06, z0: z - 0.2, z1: z + 0.2 }, { front: "#2a3446", side: "#222a38", top: "#3a4a5e" });
    const pl = slanted({ x, z, top: 1.0, w: 0.58, h: 0.5, tilt: 55 });
    s += poly([pl(0, 0), pl(1, 0), pl(1, 1), pl(0, 1)], `fill="#3a4a5e"`);
    // la pantalla es dibuixa en un quadrat de 100 × 100 posat damunt del pla inclinat: així l'escombrada gira dins del
    // cercle (en perspectiva) i no se n'ix
    const A = cam.affine(P(...pl(0, 1, 0.01)), P(...pl(1, 1, 0.01)), P(...pl(0, 0, 0.01)), 100, 100);
    s += `<g transform="${A}"><circle cx="50" cy="50" r="40" fill="#06201a" stroke="${GR}" stroke-width="2"/>
      <circle cx="50" cy="50" r="26.4" fill="none" stroke="${GR}" stroke-width="1.2" opacity="0.5"/><circle cx="50" cy="50" r="13.2" fill="none" stroke="${GR}" stroke-width="1.2" opacity="0.5"/>
      <path d="M50 10 V90 M10 50 H90" stroke="${GR}" stroke-width="0.8" opacity="0.35"/>
      <g><path d="M50 50 L50 10 A40 40 0 0 1 78.3 21.7 Z" fill="${GR}" opacity="0.18"/><path d="M50 50 L50 10" stroke="${GR}" stroke-width="2.4" stroke-linecap="round"/>
        <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="3s" repeatCount="indefinite"/></g>
      ${[[32, 38], [66, 64], [58, 30]].map(([u, v]) => `<circle cx="${u}" cy="${v}" r="3.2" fill="${RD}"/>`).join("")}</g>`;
    add(s, { spot: "bestiary", title: "Sonar: les distraccions que has vist", hit: bbox([[x - 0.3, 0, z - 0.2], [x + 0.3, 0, z + 0.2], [x, 1.6, z]]) });
  }
  // ---- esfera de fibra (centre del terra): invocar criatures. Anells al terra i una esfera de cables de llum que sura
  {
    let s = "";
    const z = 4.3;
    s += `<path d="${ellipseOnFloor(0, z, 1.25, 0.6)}" fill="${CY}" opacity="0.07"/>`;
    s += `<g class="sl-runes">${neon(ellipseOnFloor(0, z, 1.25, 0.6), CY, 3)}${neon(ellipseOnFloor(0, z, 0.85, 0.4), VI, 2)}</g>`;
    // vuit connectors al voltant (on arriben les fibres)
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; s += box({ x0: Math.cos(a) * 1.25 - 0.06, x1: Math.cos(a) * 1.25 + 0.06, y0: 0, y1: 0.1, z0: z + Math.sin(a) * 0.6 - 0.05, z1: z + Math.sin(a) * 0.6 + 0.05 }, { front: "#3a4a5e", side: "#2a3446", top: "#5a7088" }); }
    const [px, py] = P(0, 0.75, z), k = cam.scale(z) / 100;
    const sph = `<circle r="34" fill="${CY}" opacity="0.12"/><circle r="24" fill="#0a2030" stroke="${CY}" stroke-width="1.6"/>
      ${[0, 40, 80, 120, 160].map(a => `<ellipse rx="24" ry="8" transform="rotate(${a})" fill="none" stroke="${a % 80 ? VI : CY}" stroke-width="1.3" opacity="0.85"/>`).join("")}
      <circle r="6" fill="#fff" opacity="0.9"/><circle r="10" fill="${CY}" opacity="0.4"/>`;
    s += `<g transform="translate(${r(px)} ${r(py)}) scale(${k.toFixed(3)})"><g class="sl-bob"><g class="ab-spin">${sph}</g></g></g>`;
    add(s, { spot: "gacha", title: "Esfera de fibra: invocar criatures amb pergamins", hit: bbox([[-1.25, 0, z - 0.6], [1.25, 0, z + 0.6], [0, 1.5, z]]) });
  }
  // ---- l'estudiant (dreta, davant) damunt d'una planxa
  {
    const X0 = 1.35, X1 = 2.45, Z0 = 2.0, Z1 = 2.85, y = 0.006;
    let rug = poly([[X0, y, Z0], [X1, y, Z0], [X1, y, Z1], [X0, y, Z1]], `fill="#2a3446" stroke="${AM}" stroke-width="2"`);
    for (let i = 1; i < 6; i++) { const x = X0 + i * (X1 - X0) / 6; rug += line([x - 0.06, y, Z0 + 0.05], [x + 0.06, y, Z1 - 0.05], `stroke="${AM}" stroke-width="3" opacity="0.35"`); }
    const [sx, sy] = P(1.9, 0, 2.4), k = cam.scale(2.4) / 100;
    rug += `<ellipse cx="${r(sx)}" cy="${r(sy)}" rx="${r(46 * k)}" ry="${r(10 * k)}" fill="#000" opacity="0.35"/>`;
    add(`${rug}<g transform="translate(${r(sx)} ${r(sy)}) scale(${k.toFixed(3)})"><g transform="translate(-50 -101)">%STUDENT%</g></g>`,
      { spot: "student", title: "Estudiant: artefactes", hit: [r(sx - 60 * k), r(sy - 112 * k), r(120 * k), r(120 * k)] });
  }
  // ---- boia de missatges (esquerra, davant): correu i préstecs. Una boia de senyals de debò: el flotador redó a franges
  // damunt del terra, la torreta de tres potes i el llum de dalt. El llum (td-mailbox-flag + ab-lamp) s'encén quan hi ha
  // correu nou i la carta (td-mailbox-letter) treu el cap per la trapa del flotador
  {
    let s = "";
    const x = -1.43, z = 1.8, R0 = 0.2, N = 18;
    s += shadow({ x0: x - 0.26, x1: x + 0.26, z0: z - 0.22, z1: z + 0.22 }, 0.06, 0.35);
    // franja de flotador: anell entre y0 i y1 amb radis r0 (baix) i r1 (dalt); només la meitat de davant (es veu)
    const ring = (y0, y1, r0, r1, c) => { let t = "";
      for (let i = 0; i < N; i++) { const a0 = Math.PI * i / N, a1 = Math.PI * (i + 1) / N, lit = 0.35 + 0.55 * Math.sin((a0 + a1) / 2 + 0.5);
        const q = (a, yy, rr) => [x - rr * Math.cos(a), yy, z - rr * Math.sin(a)];
        const pts = [q(a0, y0, r0), q(a1, y0, r0), q(a1, y1, r1), q(a0, y1, r1)];
        t += poly(pts, `fill="${c}" stroke="${c}" stroke-width="0.8"`) + poly(pts, `fill="#fff" opacity="${(lit * 0.2).toFixed(2)}"`); }
      return t; };
    // el flotador: més ample al mig, com una boia de veres
    s += ring(0, 0.08, 0.14, R0, "#a83a14") + ring(0.08, 0.2, R0, R0, "#e8641e") + ring(0.2, 0.3, R0, R0, "#f0ece0") + ring(0.3, 0.38, R0, 0.13, "#e8641e");
    const [tx, ty] = P(x, 0.38, z), [tx2] = P(x + 0.13, 0.38, z);
    s += `<ellipse cx="${r(tx)}" cy="${r(ty)}" rx="${r(tx2 - tx)}" ry="${r((tx2 - tx) * 0.3)}" fill="#c8501a"/>`;
    // trapa de la carta, al davant del flotador (a la franja blanca), i la carta que en trau el cap
    const fr = face({ x0: x - 0.08, x1: x + 0.08, y0: 0.215, y1: 0.285, z0: z - R0 - 0.004, z1: z - R0 }, "front");
    s += quad(fr, 0, 0, 1, 1, `fill="#2a3446" stroke="#5a7088" stroke-width="1.2"`) + quad(fr, 0.12, 0.35, 0.88, 0.6, `fill="#0e141e"`);
    const cf = face({ x0: x - 0.06, x1: x + 0.06, y0: 0.25, y1: 0.33, z0: z - R0 - 0.008, z1: z - R0 - 0.005 }, "front"), cp = (u, v) => P(...cf(u, v)).map(r).join(" ");
    s += `<g class="td-mailbox-letter">${quad(cf, 0, 0, 1, 1, `fill="#fffaf0" stroke="#c9b48a" stroke-width="1"`)}<path d="M${cp(0, 0)} L${cp(0.5, 0.55)} L${cp(1, 0)}" fill="none" stroke="#c9b48a" stroke-width="1.2"/></g>`;
    // torreta: tres potes que s'ajunten davall del llum, amb un anell a mitja altura
    const top = 0.95;
    for (const a of [Math.PI * 0.15, Math.PI * 0.5, Math.PI * 0.85]) s += line([x - 0.11 * Math.cos(a), 0.38, z - 0.11 * Math.sin(a)], [x - 0.035 * Math.cos(a), top, z - 0.035 * Math.sin(a)], `stroke="#c8501a" stroke-width="${r(cam.scale(z) * 0.018)}" stroke-linecap="round"`);
    const mid = Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return P(x - 0.075 * Math.cos(a), 0.66, z - 0.075 * Math.sin(a)); });
    s += `<polyline points="${mid.map(p => p.map(r).join(",")).join(" ")}" fill="none" stroke="#e8641e" stroke-width="${r(cam.scale(z) * 0.014)}"/>`;
    // llum: carcassa i vidre; el vidre és el que s'encén (ab-lamp) quan hi ha correu
    const [lx, ly] = P(x, top + 0.06, z), lk = cam.scale(z);
    s += `<rect x="${r(lx - lk * 0.05)}" y="${r(ly + lk * 0.02)}" width="${r(lk * 0.1)}" height="${r(lk * 0.04)}" rx="2" fill="#2a3446"/>`;
    s += `<g class="td-mailbox-flag ab-lamp"><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.12)}" fill="${RD}" opacity="0.22"/><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.045)}" fill="${RD}"/>
      <circle cx="${r(lx - lk * 0.015)}" cy="${r(ly - lk * 0.015)}" r="${r(lk * 0.012)}" fill="#fff" opacity="0.8"/></g>`;
    s += `<rect x="${r(lx - lk * 0.035)}" y="${r(ly - lk * 0.07)}" width="${r(lk * 0.07)}" height="${r(lk * 0.025)}" rx="2" fill="#2a3446"/>`;
    add(s, { spot: "mail", title: "Boia de missatges: correu i préstecs", hit: bbox([[x - 0.26, 0, z - 0.22], [x + 0.26, 1.1, z - 0.22], [x - 0.26, 1.1, z], [x + 0.26, 0, z + 0.22]]) });
  }
  const [cl] = [P(-3.0, 2.7, BACK)], [cr] = [P(3.0, 2.7, BACK)], rr = cam.scale(BACK) * 0.55;
  const defs = `
    <filter id="ab-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
    <clipPath id="ab-clipl"><circle cx="${r(cl[0])}" cy="${r(cl[1])}" r="${r(rr)}"/></clipPath><clipPath id="ab-clipr"><circle cx="${r(cr[0])}" cy="${r(cr[1])}" r="${r(rr)}"/></clipPath>
    <linearGradient id="ab-wall-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a2a"/><stop offset="1" stop-color="#18263a"/></linearGradient>
    <linearGradient id="ab-wall-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a1220"/><stop offset="1" stop-color="#142034"/></linearGradient>
    <linearGradient id="ab-wall-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0a1220"/><stop offset="1" stop-color="#142034"/></linearGradient>
    <linearGradient id="ab-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a28"/><stop offset="1" stop-color="#1a2638"/></linearGradient>
    <linearGradient id="ab-hatch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4e66"/><stop offset="1" stop-color="#2a3a50"/></linearGradient>
    <pattern id="ab-hazard" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="28" height="28" fill="#1a1a1a"/><rect width="14" height="28" fill="#c8a020"/></pattern>
    <radialGradient id="ab-deep" cx="0.4" cy="0.35"><stop offset="0" stop-color="#1a5a7a"/><stop offset="0.7" stop-color="#062236"/><stop offset="1" stop-color="#020c16"/></radialGradient>
    <radialGradient id="ab-portal"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="0.25" stop-color="#7fe8ff"/><stop offset="0.7" stop-color="#0a4a7a"/><stop offset="1" stop-color="#021428"/></radialGradient>
    <radialGradient id="ab-portal-glow"><stop offset="0" stop-color="#4ad8ff" stop-opacity="0.3"/><stop offset="1" stop-color="#4ad8ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="ab-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="#000814" stop-opacity="0.6"/></radialGradient>`;
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#ab-vignette)" pointer-events="none"/>`);
  return { defs, layers };
}

const rooms = { i: estacio() };
const out = `// GENERAT per tools/sala-abisme.js (no l'edites a mà: canvia l'escena allà i torna a executar-lo)
// Sales de l'Abisme (acte 2), amb els mateixos punts que les de la Terra. %STUDENT% i %CRYSTAL%: com a td-lobby-art.js.
const TD_ABYSS_I_ART = ${JSON.stringify(rooms.i)};
${rooms.f ? `const TD_ABYSS_F_ART = ${JSON.stringify(rooms.f)};` : "const TD_ABYSS_F_ART = null; // encara per dibuixar"}
`;
fs.writeFileSync(path.join(__dirname, "..", "js", "data", "td-abyss-art.js"), out);
for (const k of ["i", "f"]) {
  const pi = process.argv.indexOf("--preview-" + k);
  if (pi > 0 && rooms[k]) fs.writeFileSync(process.argv[pi + 1], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs>${rooms[k].defs}</defs>${rooms[k].layers.map(l => l.svg.replace("%STUDENT%", '<rect width="100" height="108" fill="#3fdc8a" opacity="0.5"/>').replace("%CRYSTAL%", '<path d="M0 -40 L20 0 L0 40 L-20 0 Z" fill="#4ad8ff"/>')).join("")}</svg>`);
}
console.log(`js/data/td-abyss-art.js: ${Object.keys(rooms).map(k => `${k} ${rooms[k].layers.length} capes`).join(", ")}, ${(out.length / 1024).toFixed(0)} KB`);
