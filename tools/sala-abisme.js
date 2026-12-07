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

// =====================================================================================================================
// Cúpula de kelp (Forestal): una cúpula de vidre posada al fons de la mar. Les parets i el sostre són vidre amb nervis de
// metall verdós; a fora, el bosc de kelp es mou, entren raigs de sol i passa un banc de peixos. Terra d'arena amb
// ones, roques i petxines. L'Oblit hi ha deixat taques de petroli al vidre.
function cupula() {
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const LEAF = "#5ab04a", KELP = "#6a8a2a", SAND = "#d8c08a", CO = "#ff7a6a", AM = "#ffc23f", CY = "#7fe8ff", PK = "#ff8ab8";
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // ---- l'aigua de fora (tot el fons), el kelp, els raigs i els peixos: es veu a través del vidre
  {
    let s = `<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#ak-water)"/>`;
    s += [-200, 300, 760, 1180, 1650].map((x, i) => `<path class="ab-ray" style="animation-delay:${-i * 1.7}s" d="M${x - 50} -100 L${x + 50} -100 L${x + 280} 900 L${x + 40} 900 Z" fill="#e8ffd8" opacity="0.07"/>`).join("");
    // kelp llunyà (petit, fosc) i pròxim (gran, als costats)
    const stalk = (x, y0, h, w, c, op) => { const d = `M${r(x)} ${r(y0)} C${r(x - 30)} ${r(y0 - h * 0.33)} ${r(x + 30)} ${r(y0 - h * 0.66)} ${r(x - 8)} ${r(y0 - h)}`;
      let t = `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${op}"/>`;
      for (let k = 1; k < 7; k++) { const yy = y0 - h * k / 7, side = k % 2 ? 1 : -1; t += `<path d="M${r(x)} ${r(yy)} q${r(side * w * 3)} ${r(-w * 1.5)} ${r(side * w * 5)} ${r(-w * 4)}" stroke="${c}" stroke-width="${r(w * 0.9)}" fill="none" stroke-linecap="round" opacity="${op}"/>`; }
      return `<g class="ab-kelp" style="animation-delay:${(-rnd() * 6).toFixed(1)}s; transform-origin:${r(x)}px ${r(y0)}px">${t}</g>`; };
    for (let i = 0; i < 16; i++) s += stalk(380 + i * 55 + rnd() * 30, 640, 260 + rnd() * 200, 4, "#2a5a3a", 0.6);
    for (const [x, h] of [[60, 900], [200, 760], [1400, 820], [1540, 940], [-60, 700], [1660, 700]]) s += stalk(x, 960, h, 10, KELP, 0.85);
    s += `<g class="ab-school">${Array.from({ length: 12 }, (_, i) => `<path transform="translate(${r((i % 4) * 26 + rnd() * 10)} ${r(Math.floor(i / 4) * 18 + rnd() * 8)})" d="M6 0 Q14 -5 22 0 Q14 5 6 0 Z M6 0 l-6 -4 v8 Z" fill="#d8f0e8" opacity="0.6"/>`).join("")}</g>`;
    add(s);
  }
  // ---- la cúpula: vidre (parets i sostre) amb nervis, sòcol de metall i terra d'arena
  {
    let s = "";
    const glass = `fill="#bff4ff" opacity="0.05"`;
    s += poly([[-W, H, 0], [W, H, 0], [W, H, BACK], [-W, H, BACK]], glass) + poly([[-W, 0, 0], [-W, 0, BACK], [-W, H, BACK], [-W, H, 0]], glass) + poly([[W, 0, 0], [W, 0, BACK], [W, H, BACK], [W, H, 0]], glass) + wallRect(-W, 0, W, H, glass);
    // taques de petroli damunt del vidre (l'Oblit), amb el reflex irisat
    for (const [x, y, k] of [[-2.4, 3.6, 1], [3.6, 3.9, 0.8], [1.4, 4.2, 0.6]]) { const [px, py] = P(x, y, BACK), sc = cam.scale(BACK) * k;
      s += `<path transform="translate(${r(px)} ${r(py)})" d="M${r(-sc * 0.5)} 0 Q${r(-sc * 0.45)} ${r(-sc * 0.3)} 0 ${r(-sc * 0.28)} Q${r(sc * 0.5)} ${r(-sc * 0.32)} ${r(sc * 0.45)} ${r(sc * 0.05)} Q${r(sc * 0.3)} ${r(sc * 0.4)} ${r(-sc * 0.1)} ${r(sc * 0.3)} Q${r(-sc * 0.55)} ${r(sc * 0.25)} ${r(-sc * 0.5)} 0 Z" fill="#0c0a08" opacity="0.8"/>
        <path transform="translate(${r(px)} ${r(py)})" d="M${r(-sc * 0.3)} ${r(-sc * 0.05)} Q0 ${r(-sc * 0.16)} ${r(sc * 0.3)} 0" stroke="url(#ak-sheen)" stroke-width="3" fill="none" opacity="0.6"/>
        <path transform="translate(${r(px + sc * 0.2)} ${r(py + sc * 0.3)})" d="M0 0 q-3 ${r(sc * 0.2)} 0 ${r(sc * 0.3)}" stroke="#0c0a08" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`; }
    // nervis: verticals i horitzontals al fons i als costats, i arcs al sostre
    const rib = `stroke="#4a7a6a" stroke-width="5" stroke-linecap="round"`, rib2 = `stroke="#8ac8b0" stroke-width="1.5" opacity="0.6"`;
    let n = "";
    for (let x = -W; x <= W + 0.01; x += 1.5) n += line([x, 0, BACK], [x, H, BACK], rib) + line([x, H, BACK], [x, H, 0.2], rib);
    for (const y of [1.6, 3.2]) n += line([-W, y, BACK], [W, y, BACK], rib) + line([-W, y, 0.2], [-W, y, BACK], rib) + line([W, y, 0.2], [W, y, BACK], rib);
    for (let z = 1.5; z < BACK; z += 1.5) n += line([-W, 0, z], [-W, H, z], rib) + line([W, 0, z], [W, H, z], rib) + line([-W, H, z], [W, H, z], rib);
    s += n + `<g ${rib2}>${n.replace(/stroke="[^"]*" stroke-width="5"/g, "")}</g>`;
    // sòcol de metall al voltant (on el vidre toca terra)
    s += box({ x0: -W, x1: W, y0: 0, y1: 0.3, z0: BACK - 0.08, z1: BACK }, { front: "#2a4a44", top: "#3a6a5e" });
    s += box({ x0: -W, x1: -W + 0.08, y0: 0, y1: 0.3, z0: 0.3, z1: BACK }, { side: "#2a4a44", top: "#3a6a5e" }) + box({ x0: W - 0.08, x1: W, y0: 0, y1: 0.3, z0: 0.3, z1: BACK }, { side: "#2a4a44", top: "#3a6a5e" });
    // terra d'arena amb ones, roquetes i petxines
    s += poly([[-W + 0.08, 0.001, 0], [W - 0.08, 0.001, 0], [W - 0.08, 0.001, BACK - 0.08], [-W + 0.08, 0.001, BACK - 0.08]], `fill="url(#ak-sand)"`);
    let w = "";
    for (let z = 1.0; z < BACK - 0.3; z += 0.55) { const pts = Array.from({ length: 31 }, (_, i) => { const x = -W + 0.1 + i * (2 * W - 0.2) / 30; return P(x, 0.002, z + Math.sin(x * 2.2 + z) * 0.08); });
      w += `<polyline points="${pts.map(p => p.map(r).join(",")).join(" ")}" fill="none" stroke="#b89a62" stroke-width="${r(cam.scale(z) * 0.012)}" opacity="0.6"/>`; }
    s += w;
    // (revisió 07/12) la llum ve de dalt, a través de l'aigua: el fons i les vores del terra més foscos i tenyits de
    // verd-blau, i taques de llum (càustiques) per a que l'arena no semble un pla de color
    s += poly([[-W + 0.08, 0.002, 0], [W - 0.08, 0.002, 0], [W - 0.08, 0.002, BACK - 0.08], [-W + 0.08, 0.002, BACK - 0.08]], `fill="url(#ak-sand-depth)"`);
    for (const [x0, x1] of [[-W + 0.08, -W + 1.1], [W - 1.1, W - 0.08]]) { const left = x0 < 0;
      s += poly([[x0, 0.003, 0], [x1, 0.003, 0], [x1, 0.003, BACK - 0.08], [x0, 0.003, BACK - 0.08]], `fill="url(#ak-sand-side-${left ? "l" : "r"})"`); }
    s += poly([[-W + 0.08, 0.003, BACK - 1.2], [W - 0.08, 0.003, BACK - 1.2], [W - 0.08, 0.003, BACK - 0.08], [-W + 0.08, 0.003, BACK - 0.08]], `fill="url(#ak-sand-back)"`);
    for (let i = 0; i < 14; i++) { const x = -W + 0.6 + rnd() * (2 * W - 1.2), z = 0.6 + rnd() * 7.4;
      s += `<path d="${ellipseOnFloor(x, z, 0.35 + rnd() * 0.5, 0.12 + rnd() * 0.16, 24, 0.004)}" fill="#e8fff4" opacity="${(0.07 + rnd() * 0.07).toFixed(2)}"/>`; }
    for (let i = 0; i < 26; i++) { const x = -W + 0.4 + rnd() * (2 * W - 0.8), z = 0.8 + rnd() * 7.6, [px, py] = P(x, 0, z), k = cam.scale(z) / 100;
      if (Math.abs(x) < 1.5 && Math.abs(z - 4.6) < 0.9) continue;
      s += i % 3 ? `<ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(k * (6 + rnd() * 8))}" ry="${r(k * 3)}" fill="#8a8470" opacity="0.8"/>`
        : `<path transform="translate(${r(px)} ${r(py)}) scale(${(k / 3).toFixed(2)})" d="M0 0 L-6 -8 Q0 -12 6 -8 Z" fill="#f0d8c8" stroke="#c8a088" stroke-width="1"/>`; }
    add(s);
  }
  // ---- compoa d'eixida (paret esquerra, al mig, on era la porta de la sala del bosc): porta redona de la cúpula amb un ull de bou
  {
    let s = "";
    const dB = { x0: -W - 0.01, x1: -W, y0: 0.05, y1: 2.3, z0: 4.3, z1: 5.5 };
    const df = face(dB, "right");
    const oval = k => Array.from({ length: 41 }, (_, i) => { const a = i / 40 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.5 * k, 0.5 + Math.sin(a) * 0.5 * k]; });
    s += `<path d="${pathOn(df, oval(1.15))} Z" fill="#2a4a44"/><path d="${pathOn(df, oval(1))} Z" fill="url(#ak-door)" stroke="#8ac8b0" stroke-width="3"/>`;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, [bx, by] = P(...df(0.5 + Math.cos(a) * 0.55, 0.5 + Math.sin(a) * 0.55)); s += `<circle cx="${r(bx)}" cy="${r(by)}" r="2.6" fill="#c8a050"/>`; }
    const win = Array.from({ length: 25 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.16, 0.32 + Math.sin(a) * 0.1]; });
    s += `<path d="${pathOn(df, win)} Z" fill="#3a8a8a" stroke="#c8a050" stroke-width="3"/>`;
    s += `<path d="${pathOn(df, [[0.38, 0.62], [0.62, 0.62]])}" stroke="#c8a050" stroke-width="6" stroke-linecap="round"/>`;
    const sp = (u, v) => P(...df(u, v));
    const SIGN = `<g transform="translate(34 14)"><rect x="-34" y="-14" width="68" height="28" rx="3" fill="#1e9e4a" stroke="#fff" stroke-width="1.5"/>
      <path d="M-26 0 H-12 M-17 -6 L-11 0 L-17 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="12" y="-10" width="14" height="20" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="2" cy="-6" r="3" fill="#fff"/>
      <path d="M1 -2 L-1 6 M-1 2 L-5 4 M1 0 L6 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
    s += `<g transform="${cam.affine(sp(0.12, -0.2), sp(0.88, -0.2), sp(0.12, -0.06), 68, 28)}">${SIGN}</g>`;
    add(s, { spot: "exit", title: "Compoa de la cúpula: tornar", hit: bbox([...corners(dB), df(0.5, -0.2)]) });
  }
  // ---- portal dels mons: un arc de corall a la paret del fons, amb la corrent que gira dins
  {
    let s = "";
    const PX = -2.5, PZ = 7.7, [cx, cy] = P(PX, 2.9 * 0.48, PZ), sc = cam.scale(PZ), rx = 0.72 * sc, ry = 2.9 * 0.42 * sc;
    s += `<path d="${ellipseOnFloor(PX, PZ, 1.1, 0.35)}" fill="#000" opacity="0.25"/>`;
    { // monticle de roca davall de l'arc (toca el terra), amb taques de corall
      const [bx, by] = P(PX, 0, PZ - 0.15), bw = rx * 1.35, bh = ry * 0.32;
      s += `<path d="M${r(bx - bw)} ${r(by)} Q${r(bx - bw * 0.8)} ${r(by - bh * 1.1)} ${r(bx - bw * 0.3)} ${r(by - bh)} Q${r(bx)} ${r(by - bh * 1.5)} ${r(bx + bw * 0.35)} ${r(by - bh * 0.95)} Q${r(bx + bw * 0.85)} ${r(by - bh * 1.05)} ${r(bx + bw)} ${r(by)} Z" fill="#3a5a56" stroke="#24403c" stroke-width="2"/>`
        + `<path d="M${r(bx - bw * 0.7)} ${r(by - bh * 0.4)} Q${r(bx)} ${r(by - bh * 0.9)} ${r(bx + bw * 0.6)} ${r(by - bh * 0.45)}" stroke="#5a7a74" stroke-width="2" fill="none" opacity="0.6"/>`
        + [[-0.75, 0.25, CO], [-0.2, 0.55, PK], [0.5, 0.35, "#ffa24a"], [0.85, 0.15, CO]].map(([u, v, col]) => `<circle cx="${r(bx + bw * u)}" cy="${r(by - bh * v)}" r="${r(sc * 0.07)}" fill="${col}"/>`).join("");
    }
    s += `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * 1.5)}" ry="${r(ry * 1.3)}" fill="url(#ak-portal-glow)"/>`;
    s += `<ellipse class="sl-portal-fill" cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx)}" ry="${r(ry)}" fill="url(#ak-portal)"/>`;
    s += `<g class="sl-swirl" style="transform-origin:${r(cx)}px ${r(cy)}px">${[0.8, 0.58, 0.36].map((k, i) =>
      `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * k)}" ry="${r(ry * k)}" fill="none" stroke="${i % 2 ? "#e6fff4" : "#7fe8c8"}" stroke-width="3" stroke-dasharray="${16 + i * 8} ${14 + i * 6}" opacity="0.7"/>`).join("")}</g>`;
    // el marc: boles i branques de corall de tres colors al voltant (de baix a dalt, fins a l'arc)
    let c = "";
    for (let i = 0; i <= 26; i++) { const a = Math.PI * (0.5 + i / 26 * 2), x = cx + Math.cos(a) * rx * 1.08, y = cy + Math.sin(a) * ry * 1.05, col = [CO, PK, "#ffa24a"][i % 3], rr = sc * (0.13 + (i % 4) * 0.025);
      c += `<circle cx="${r(x)}" cy="${r(y)}" r="${r(rr)}" fill="${col}"/><circle cx="${r(x - rr * 0.3)}" cy="${r(y - rr * 0.3)}" r="${r(rr * 0.35)}" fill="#fff" opacity="0.25"/>`;
      if (i % 5 === 2) c += `<path d="M${r(x)} ${r(y)} q${r(Math.cos(a) * sc * 0.4)} ${r(Math.sin(a) * sc * 0.3)} ${r(Math.cos(a) * sc * 0.55)} ${r(Math.sin(a) * sc * 0.5 - sc * 0.15)}" stroke="${col}" stroke-width="${r(sc * 0.07)}" fill="none" stroke-linecap="round"/>`; }
    s += c + neon(`M${r(cx - rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx + rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx - rx)} ${r(cy)}`, "#7fe8c8", 3);
    add(s, { spot: "worlds", title: "Arc de corall: anar a un món (combat)", hit: [r(cx - rx * 1.2), r(cy - ry * 1.2), r(rx * 2.4), r(ry * 2.4 + 20)], portal: [r(cx), r(cy), r(rx), r(ry)] });
  }
  // ---- cristall de les millores dins d'una cloïssa gegant oberta (dreta, al fons)
  {
    let s = "";
    const x = 2.6, z = 7.4, k = cam.scale(z) / 100, [bx, by] = P(x, 0, z);
    s += `<ellipse cx="${r(bx)}" cy="${r(by)}" rx="${r(64 * k)}" ry="${r(14 * k)}" fill="#000" opacity="0.3"/>`;
    // valva de dalt (oberta, darrere), valva de baix (davant), amb les costelles
    const shell = (flip) => { const d = flip ? "M-56 0 Q-58 -60 0 -78 Q58 -60 56 0 Z" : "M-56 0 Q-50 30 0 34 Q50 30 56 0 Z";
      let t = `<path d="${d}" fill="${flip ? "#c8a8d8" : "#e8d0e8"}" stroke="#8a6a9a" stroke-width="2"/>`;
      for (let i = -3; i <= 3; i++) t += flip ? `<path d="M0 -6 L${i * 16} ${-62 + Math.abs(i) * 8}" stroke="#8a6a9a" stroke-width="1.6" opacity="0.6"/>` : `<path d="M0 30 L${i * 15} ${2}" stroke="#8a6a9a" stroke-width="1.6" opacity="0.6"/>`;
      return t; };
    s += `<g transform="translate(${r(bx)} ${r(by - 30 * k)}) scale(${k.toFixed(3)})">${shell(true)}<ellipse cx="0" cy="-2" rx="50" ry="10" fill="#f6eaf2"/></g>`;
    const [cx, cy] = P(x, 1.0, z), kk = cam.scale(z) / 110;
    s += `<ellipse cx="${r(cx)}" cy="${r(cy + 10 * k)}" rx="${r(50 * k)}" ry="${r(60 * k)}" fill="${LEAF}" opacity="0.12"/>`;
    s += `<g class="sl-crystal" transform="translate(${r(cx)} ${r(cy)}) scale(${kk.toFixed(3)})"><g class="sl-bob">%CRYSTAL%</g></g>`;
    s += `<g transform="translate(${r(bx)} ${r(by - 30 * k)}) scale(${k.toFixed(3)})">${shell(false)}</g>`;
    add(s, { spot: "upgrades", title: "Cristall de la cloïssa: millores (vida, maná, saber)", hit: bbox([[x - 0.6, 0, z], [x + 0.6, 0, z], [x, 2.3, z]]) });
  }
  // ---- roca de les petxines (paret dreta, on era la prestatgeria del bosc): apuntar el que has estudiat. Nínxols amb petxines i farcells d'algues
  {
    let s = "";
    const shB = { x0: W - 0.55, x1: W, y0: 0, y1: 3.2, z0: 3.0, z1: 6.3 };
    const sf = face(shB, "left");
    const rock = [[0, 1], [0.02, 0.5], [0.1, 0.18], [0.3, 0.04], [0.55, 0], [0.8, 0.08], [0.95, 0.3], [1, 0.65], [0.98, 1]];
    s += `<path d="${pathOn(sf, rock)} Z" fill="#4a5a58" stroke="#2a3836" stroke-width="3"/>`;
    s += `<path d="${pathOn(sf, [[0.08, 0.3], [0.3, 0.12], [0.55, 0.08]])}" stroke="#6a7a76" stroke-width="5" fill="none" opacity="0.6"/>`;
    // algues que pengen de dalt de la roca
    for (const u of [0.2, 0.45, 0.7]) s += `<path class="ab-kelp" style="transform-origin:${r(P(...sf(u, 0.08))[0])}px ${r(P(...sf(u, 0.08))[1])}px" d="${pathOn(sf, [[u, 0.08], [u + 0.03, 0.16], [u - 0.01, 0.24]])}" stroke="${LEAF}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const niches = [[0.12, 0.3], [0.42, 0.24], [0.7, 0.32], [0.14, 0.58], [0.44, 0.62], [0.72, 0.58], [0.2, 0.84], [0.52, 0.86], [0.78, 0.84]];
    niches.forEach(([u, v], i) => {
      s += `<path d="${pathOn(sf, Array.from({ length: 17 }, (_, q) => { const a = q / 16 * Math.PI * 2; return [u + 0.09 + Math.cos(a) * 0.09, v + Math.sin(a) * 0.07]; }))} Z" fill="#1e2a28"/>`;
      if (i === 4) return; // aquest nínxol té l'apunt que brilla (davall)
      const [px, py] = P(...sf(u + 0.09, v + 0.04)), k = cam.scale(4.6) / 100;
      s += i % 3 === 0 ? `<g transform="translate(${r(px)} ${r(py)}) scale(${(k * 0.9).toFixed(2)})"><path d="M0 0 L-12 -14 Q0 -22 12 -14 Z" fill="#f0d8c8" stroke="#c8a088" stroke-width="1.4"/><path d="M0 0 L-6 -16 M0 0 L0 -19 M0 0 L6 -16" stroke="#c8a088" stroke-width="1"/></g>`
        : i % 3 === 1 ? `<g transform="translate(${r(px)} ${r(py)}) scale(${(k * 0.9).toFixed(2)})"><path d="M-10 0 Q-12 -14 0 -18 Q12 -14 10 0 Z" fill="#e8b0a0"/><path d="M-6 -4 Q0 -14 6 -4" stroke="#c87a6a" stroke-width="1.4" fill="none"/></g>`
        : `<g transform="translate(${r(px)} ${r(py - 6 * k)}) scale(${(k * 0.9).toFixed(2)})"><path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill="#ff8a5a" stroke="#c8582a" stroke-width="1.4"/></g>`;
    });
    // l'apunt d'estudi: una pissarreta de busseig que brilla al nínxol del mig
    const [u, v] = niches[4];
    s += poly([sf(u - 0.01, v - 0.08), sf(u + 0.19, v - 0.08), sf(u + 0.19, v + 0.08), sf(u - 0.01, v + 0.08)], `fill="${LEAF}" opacity="0.25" filter="url(#ab-soft)"`);
    s += quad(sf, u + 0.02, v - 0.05, u + 0.16, v + 0.05, `fill="#f4f4ec"`);
    for (let i = 0; i < 3; i++) s += line(sf(u + 0.04, v - 0.03 + i * 0.025), sf(u + 0.04 + (i % 2 ? 0.06 : 0.09), v - 0.03 + i * 0.025), `stroke="#1f9e5c" stroke-width="1.6"`);
    add(s, { spot: "study", title: "Roca de les petxines: apuntar el que has estudiat (pergamins d'invocació)", hit: bbox(corners(shB)) });
  }
  // ---- faristol de fusta de naufragi (esquerra, davant): el grimori
  {
    let g = "";
    const x = -2.3, z = 2.5;
    g += shadow({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.25, z1: z + 0.25 }, 0.1, 0.3);
    g += box({ x0: x - 0.07, x1: x + 0.07, y0: 0, y1: 0.95, z0: z - 0.06, z1: z + 0.06 }, { front: "#7a6a52", side: "#5a4e3c" });
    g += box({ x0: x - 0.26, x1: x + 0.18, y0: 0, y1: 0.07, z0: z - 0.18, z1: z + 0.16 }, { front: "#7a6a52", side: "#5a4e3c", top: "#9a8a6a" });
    const [hx, hy] = P(x + 0.07, 0.5, z - 0.06); g += `<circle cx="${r(hx)}" cy="${r(hy)}" r="3" fill="#3a2a1a"/>`; // un clau rovellat
    const pl = slanted({ x, z, top: 0.95, w: 0.62, h: 0.44, tilt: 32 });
    g += poly([pl(0, 0, -0.02), pl(1, 0, -0.02), pl(1, 1, -0.02), pl(0, 1, -0.02)], `fill="#9a8a6a"`);
    g += poly([pl(0.08, 0.1), pl(0.92, 0.1), pl(0.92, 0.9), pl(0.08, 0.9)], `fill="#2a5a3a"`);
    g += poly([pl(0.1, 0.13, 0.015), pl(0.495, 0.13, 0.02), pl(0.495, 0.87, 0.02), pl(0.1, 0.87, 0.015)], `fill="#efe6d0"`);
    g += poly([pl(0.505, 0.13, 0.02), pl(0.9, 0.13, 0.015), pl(0.9, 0.87, 0.015), pl(0.505, 0.87, 0.02)], `fill="#efe6d0"`);
    // a la pàgina esquerra, un cavallet de mar i una petxina dibuixats a tinta (les criatures del grimori)
    const ink = (pts, w = 2.4, c = "#2a6a5a") => `<path d="${pathOn(pl, pts.map(([u, v]) => [u, v]))}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    g += ink([[0.26, 0.8], [0.3, 0.82], [0.33, 0.78], [0.3, 0.72], [0.27, 0.62], [0.29, 0.5], [0.33, 0.42], [0.32, 0.33], [0.28, 0.28], [0.25, 0.32], [0.28, 0.36]]); // cavallet
    g += ink([[0.26, 0.8], [0.2, 0.79]], 2) + ink([[0.3, 0.6], [0.34, 0.62], [0.33, 0.55]], 1.6);
    g += ink([[0.36, 0.22], [0.4, 0.32], [0.44, 0.22], [0.36, 0.22]], 2, "#a8603a") + ink([[0.4, 0.22], [0.4, 0.3]], 1.4, "#a8603a"); // petxina
    for (let i = 0; i < 6; i++) g += `<path d="${pathOn(pl, [[0.56, 0.78 - i * 0.1], [0.56 + (i % 3 === 2 ? 0.2 : 0.3), 0.78 - i * 0.1]])}" stroke="#8a9a7a" stroke-width="1.6"/>`;
    const [gx, gy] = P(x, 1.2, z), gk = cam.scale(z) / 100;
    g += `<ellipse cx="${r(gx)}" cy="${r(gy)}" rx="${r(62 * gk)}" ry="${r(34 * gk)}" fill="${LEAF}" opacity="0.14"/>`;
    add(g, { spot: "grimori", title: "Grimori: les teues criatures i l'equip", hit: bbox([[x - 0.3, 0, z - 0.2], [x + 0.3, 0, z + 0.2], [x, 1.6, z]]) });
  }
  // ---- pissarra de busseig clavada en un pal (dreta): el bestiari, amb el dibuix d'una bossa de plàstic i un llapis
  {
    let s = "";
    const x = 3.0, z = 2.7;
    s += shadow({ x0: x - 0.2, x1: x + 0.2, z0: z - 0.15, z1: z + 0.15 }, 0.06, 0.3);
    s += box({ x0: x - 0.05, x1: x + 0.05, y0: 0, y1: 1.05, z0: z - 0.04, z1: z + 0.04 }, { front: "#7a6a52", side: "#5a4e3c" });
    s += `<path d="${ellipseOnFloor(x, z, 0.2, 0.12)}" fill="#b89a62" opacity="0.6"/>`;
    const pl = slanted({ x, z, top: 0.95, w: 0.46, h: 0.56, tilt: 70 });
    const A = cam.affine(P(...pl(0, 1)), P(...pl(1, 1)), P(...pl(0, 0)), 100, 120);
    s += `<g transform="${A}"><rect x="0" y="0" width="100" height="120" rx="8" fill="#f4f4ec" stroke="#ffb020" stroke-width="5"/><circle cx="50" cy="10" r="4" fill="#c8c8c0"/>
      <path d="M30 40 Q28 70 36 92 Q50 98 64 92 Q72 70 70 40 Q50 46 30 40 Z M36 40 Q34 28 42 26 M64 40 Q66 28 58 26" fill="none" stroke="#2a4a6a" stroke-width="3"/>
      <path d="M38 96 q-2 10 2 16 M50 98 v14 M62 96 q2 10 -2 16" stroke="#2a4a6a" stroke-width="2.4" fill="none"/>
      <path d="M14 20 h20 M14 28 h14" stroke="#8a8a80" stroke-width="2.4"/><path d="M80 100 l10 -10 M78 102 l3 -1 -1 3" stroke="#c84a2a" stroke-width="4" stroke-linecap="round"/></g>`;
    const [px, py] = P(...pl(1, 0.1)); s += `<path d="M${r(px)} ${r(py)} q12 30 2 60" stroke="#e8e0c8" stroke-width="2" fill="none"/>`;
    add(s, { spot: "bestiary", title: "Pissarra de busseig: les distraccions que has vist", hit: bbox([[x - 0.3, 0, z - 0.2], [x + 0.3, 0, z + 0.2], [x, 1.6, z]]) });
  }
  // ---- cercle d'anemones (centre): invocar criatures. Les anemones fan rotlle i al mig sura una bombolla de llum
  {
    let s = "";
    const z = 4.6;
    s += `<path d="${ellipseOnFloor(0, z, 1.25, 0.6)}" fill="${PK}" opacity="0.08"/>`;
    s += `<g class="sl-runes">${neon(ellipseOnFloor(0, z, 1.05, 0.5), PK, 2)}</g>`;
    // anemona: peu curt i ample, i una corona de tentacles que s'obrin cap als costats i cap amunt (es mouen)
    const anem = (col) => `<ellipse cx="0" cy="0" rx="11" ry="3.6" fill="#000" opacity="0.25"/><path d="M-7 0 Q-8 -3 -6 -6 H6 Q8 -3 7 0 Z" fill="${col}"/><ellipse cx="0" cy="-6" rx="6" ry="2" fill="#5a1a2a" opacity="0.5"/>
      <g class="ab-anem">${Array.from({ length: 15 }, (_, i) => { const a = -Math.PI * (0.06 + i * 0.063), L = 9 + (i % 3) * 2, ex = Math.cos(a) * L, ey = -6 + Math.sin(a) * L * 0.8;
        return `<path d="M${r(Math.cos(a) * 3)} -6 Q${r(ex * 0.6)} ${r(ey - 3)} ${r(ex)} ${r(ey)}" stroke="${col}" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="${r(ex)}" cy="${r(ey)}" r="1.1" fill="#fff" opacity="0.6"/>`; }).join("")}</g>`;
    const ring = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return [Math.cos(a) * 1.15, z + Math.sin(a) * 0.55, i]; }).sort((p, q) => q[1] - p[1]);
    for (const [x, zz, i] of ring) { const [px, py] = P(x, 0, zz), k = cam.scale(zz) / 100; s += `<g transform="translate(${r(px)} ${r(py)}) scale(${(k * 1.5).toFixed(2)})"><g style="animation-delay:${-i * 0.4}s">${anem([PK, "#ff9a5a", "#c58cff", CO][i % 4])}</g></g>`; }
    const [px, py] = P(0, 0.75, z), k = cam.scale(z) / 100;
    s += `<g transform="translate(${r(px)} ${r(py)}) scale(${k.toFixed(3)})"><g class="sl-bob"><circle class="ab-orb-glow" r="38" fill="${PK}" opacity="0.14"/>
      <g class="ab-orb"><circle r="22" fill="#bff4ff" opacity="0.18" stroke="#e6fff4" stroke-width="1.6"/><path d="M-10 -12 Q-4 -18 4 -16" stroke="#fff" stroke-width="3" fill="none" opacity="0.6" stroke-linecap="round"/>
        <g class="ab-orb-ring"><ellipse rx="27" ry="7" fill="none" stroke="${PK}" stroke-width="1.6" stroke-dasharray="10 8" opacity="0.8"/></g>
        <circle r="8" fill="#f6eaf2"/><circle cx="-2.5" cy="-2.5" r="2.6" fill="#fff"/><circle r="8" fill="none" stroke="${PK}" stroke-width="1.2" opacity="0.6"/></g>
      ${[-12, 2, 14].map((xx, i) => `<circle class="ab-bub" style="animation-delay:${-i * 1.3}s" cx="${xx}" cy="-24" r="${2 + (i % 2)}" fill="none" stroke="#e6fff4" stroke-width="1"/>`).join("")}</g></g>`;
    add(s, { spot: "gacha", title: "Cercle d'anemones: invocar criatures amb pergamins", hit: bbox([[-1.25, 0, z - 0.6], [1.25, 0, z + 0.6], [0, 1.5, z]]) });
  }
  // ---- l'estudiant (dreta, davant), damunt d'una clapa d'arena fina amb petxines
  {
    const [sx, sy] = P(1.5, 0, 2.3), k = cam.scale(2.3) / 100;
    let rug = `<path d="${ellipseOnFloor(1.5, 2.32, 0.6, 0.4)}" fill="#e8d6a8"/>`;
    for (const [dx, dz] of [[-0.45, -0.1], [0.42, 0.18], [0.3, -0.3]]) { const [qx, qy] = P(1.5 + dx, 0, 2.32 + dz); rug += `<path transform="translate(${r(qx)} ${r(qy)}) scale(${(k / 2.2).toFixed(2)})" d="M0 0 L-8 -10 Q0 -16 8 -10 Z" fill="#f6dccc" stroke="#c8a088" stroke-width="1.2"/>`; }
    rug += `<ellipse cx="${r(sx)}" cy="${r(sy)}" rx="${r(46 * k)}" ry="${r(10 * k)}" fill="#000" opacity="0.3"/>`;
    add(`${rug}<g transform="translate(${r(sx)} ${r(sy)}) scale(${k.toFixed(3)})"><g transform="translate(-50 -101)">%STUDENT%</g></g>`,
      { spot: "student", title: "Estudiant: artefactes", hit: [r(sx - 60 * k), r(sy - 112 * k), r(120 * k), r(120 * k)] });
  }
  // ---- nansa de pescador (esquerra, davant): correu i préstecs. Una nansa de vímet damunt d'una roca; la carta treu el
  // cap per la boca i la boieta del pal (td-mailbox-flag) s'alça quan hi ha correu nou
  {
    let s = "";
    const x = -1.43, z = 1.8;
    s += shadow({ x0: x - 0.32, x1: x + 0.32, z0: z - 0.22, z1: z + 0.22 }, 0.06, 0.3);
    s += box({ x0: x - 0.3, x1: x + 0.3, y0: 0, y1: 0.16, z0: z - 0.2, z1: z + 0.2 }, { front: "#5a6662", side: "#4a5652", top: "#6a7672" });
    // la nansa, en perspectiva: cercles de vímet de davant (boca) cap al fons, una mica més estreta al darrere
    // l'eix va en diagonal (la boca mira cap a nosaltres i una mica a la dreta) perquè es veja el cos de la nansa
    const Y = 0.36, ZA = z - 0.24, ZB = z + 0.42, XA = x + 0.14, XB = x - 0.22, RA = 0.19, RB = 0.13, N = 14;
    const ringAt = t => { const zz = ZA + (ZB - ZA) * t, rr = RA + (RB - RA) * t, [px, py] = P(XA + (XB - XA) * t, Y, zz), sc = cam.scale(zz); return { px, py, R: rr * sc, zz }; };
    const rings = Array.from({ length: N }, (_, i) => ringAt(1 - i / (N - 1))); // del fons cap al davant
    // ombra i cos: cercles plens del fons cap al davant (fan el volum), amb les vores de vímet
    for (const [i, q] of rings.entries()) s += `<circle cx="${r(q.px)}" cy="${r(q.py)}" r="${r(q.R)}" fill="${i % 2 ? "#a8824a" : "#b8925a"}"/>`;
    // vergues llargues (del fons fins a la boca), només les de dalt i els costats (les de baix no es veuen)
    const back = rings[0], front = rings[N - 1];
    for (let j = 0; j < 12; j++) { const a = Math.PI * (1.05 + j / 11 * 0.9) - Math.PI / 2 - Math.PI / 2;
      s += `<path d="M${r(back.px + Math.cos(a) * back.R)} ${r(back.py + Math.sin(a) * back.R)} L${r(front.px + Math.cos(a) * front.R)} ${r(front.py + Math.sin(a) * front.R)}" stroke="#7a5a2a" stroke-width="1.6" opacity="0.8"/>`; }
    // cèrcols (anelles) de la nansa
    for (const t of [0.15, 0.55, 0.95]) { const q = ringAt(t); s += `<path d="M${r(q.px - q.R)} ${r(q.py)} A${r(q.R)} ${r(q.R)} 0 0 1 ${r(q.px + q.R)} ${r(q.py)}" stroke="#d8b27a" stroke-width="${r(q.R * 0.09)}" fill="none"/>`; }
    // la boca: anell gruixut i l'embut que s'enfonsa cap dins (cercles cada vegada més menuts i foscos)
    const mouth = ringAt(0);
    s += `<circle cx="${r(mouth.px)}" cy="${r(mouth.py)}" r="${r(mouth.R)}" fill="#8a6a3a" stroke="#d8b27a" stroke-width="${r(mouth.R * 0.1)}"/>`;
    for (const [t, k2, c] of [[0.1, 0.75, "#6a4a22"], [0.22, 0.52, "#4a3216"], [0.34, 0.3, "#2a1c0c"]]) { const q = ringAt(t); s += `<circle cx="${r(q.px)}" cy="${r(q.py)}" r="${r(q.R * k2)}" fill="${c}"/>`; }
    for (let j = 0; j < 10; j++) { const a = j / 10 * Math.PI * 2, q = ringAt(0.34); s += `<path d="M${r(mouth.px + Math.cos(a) * mouth.R * 0.95)} ${r(mouth.py + Math.sin(a) * mouth.R * 0.95)} L${r(q.px + Math.cos(a) * q.R * 0.3)} ${r(q.py + Math.sin(a) * q.R * 0.3)}" stroke="#c8a060" stroke-width="1.3" opacity="0.8"/>`; }
    // la carta, que treu el cap per la boca
    const lk = mouth.R / 20;
    s += `<g class="td-mailbox-letter"><g transform="translate(${r(mouth.px)} ${r(mouth.py - mouth.R * 0.35)}) scale(${lk.toFixed(3)})"><rect x="-8" y="-11" width="16" height="11" fill="#fffaf0" stroke="#c9b48a" stroke-width="1"/><path d="M-8 -11 L0 -5 L8 -11" fill="none" stroke="#c9b48a" stroke-width="1.2"/></g></g>`;
    // la corda de la boieta
    s += `<path d="M${r(mouth.px + mouth.R * 0.7)} ${r(mouth.py - mouth.R * 0.7)} Q${r(mouth.px + mouth.R * 1.3)} ${r(mouth.py - mouth.R * 1.6)} ${r(P(x + 0.28, 0.8, z)[0])} ${r(P(x + 0.28, 0.8, z)[1])}" stroke="#e8e0c8" stroke-width="1.6" fill="none"/>`;
    // pal i boieta (es plega quan no hi ha res; s'alça amb correu nou)
    const [fx, fy] = P(x + 0.28, 0.16, z);
    s += `<g class="td-mailbox-flag" style="transform-origin:${r(fx)}px ${r(fy)}px">` + box({ x0: x + 0.27, x1: x + 0.29, y0: 0.16, y1: 0.85, z0: z - 0.01, z1: z + 0.01 }, { front: "#c8b080", side: "#a89060" });
    const [bx, by] = P(x + 0.28, 0.85, z), bk = cam.scale(z);
    s += `<ellipse cx="${r(bx)}" cy="${r(by)}" rx="${r(bk * 0.06)}" ry="${r(bk * 0.075)}" fill="#ff6a2a" stroke="#c8501a" stroke-width="2"/><path d="M${r(bx - bk * 0.04)} ${r(by - bk * 0.05)} Q${r(bx)} ${r(by - bk * 0.1)} ${r(bx + bk * 0.04)} ${r(by - bk * 0.05)}" fill="#7a2a10"/><ellipse cx="${r(bx - bk * 0.02)}" cy="${r(by - bk * 0.02)}" rx="${r(bk * 0.012)}" ry="${r(bk * 0.02)}" fill="#fff" opacity="0.5"/></g>`;
    add(s, { spot: "mail", title: "Nansa: correu i préstecs", hit: bbox([[x - 0.32, 0, z - 0.2], [x + 0.32, 0.95, z - 0.2], [x - 0.32, 0.95, z], [x + 0.32, 0, z + 0.2]]) });
  }
  const defs = `<filter id="ab-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter><linearGradient id="ak-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7a7a"/><stop offset="0.6" stop-color="#14504e"/><stop offset="1" stop-color="#0a3030"/></linearGradient>
    <linearGradient id="ak-sand-depth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e4a44" stop-opacity="0.55"/><stop offset="0.55" stop-color="#1a5a50" stop-opacity="0.18"/><stop offset="1" stop-color="#1a5a50" stop-opacity="0.05"/></linearGradient>
    <linearGradient id="ak-sand-side-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#062a26" stop-opacity="0.45"/><stop offset="1" stop-color="#062a26" stop-opacity="0"/></linearGradient>
    <linearGradient id="ak-sand-side-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#062a26" stop-opacity="0.45"/><stop offset="1" stop-color="#062a26" stop-opacity="0"/></linearGradient>
    <linearGradient id="ak-sand-back" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#062a26" stop-opacity="0.4"/><stop offset="1" stop-color="#062a26" stop-opacity="0"/></linearGradient>
    <linearGradient id="ak-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8a072"/><stop offset="1" stop-color="${SAND}"/></linearGradient>
    <linearGradient id="ak-door" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a6a5e"/><stop offset="1" stop-color="#2a4a44"/></linearGradient>
    <linearGradient id="ak-sheen" x1="0" x2="1"><stop offset="0" stop-color="#4ad8ff"/><stop offset="0.5" stop-color="#c89aff"/><stop offset="1" stop-color="#7fd49c"/></linearGradient>
    <radialGradient id="ak-portal"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="0.25" stop-color="#9ff0d8"/><stop offset="0.7" stop-color="#1a7a6a"/><stop offset="1" stop-color="#06302c"/></radialGradient>
    <radialGradient id="ak-portal-glow"><stop offset="0" stop-color="#7fe8c8" stop-opacity="0.3"/><stop offset="1" stop-color="#7fe8c8" stop-opacity="0"/></radialGradient>
    <radialGradient id="ak-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="#021412" stop-opacity="0.55"/></radialGradient>`;
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#ak-vignette)" pointer-events="none"/>`);
  return { defs, layers };
}

// =====================================================================================================================
// Vestíbul de l'Abisme: on s'arriba en baixar de la nau i des d'on es viatja. Al fons, dues portes estanques: la morada
// (Estació del Silenci, Informàtica) i la verda (Cúpula de kelp, Forestal); al mig, el tub de l'ascensor que puja a la
// nau. Dues línies de colors al terra porten a cada porta. Ulls de bou amb l'aigua i peixos als costats.
function vestibul() {
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const VI = "#9d6bff", GR = "#3fdc8a", CY = "#4ad8ff", AM = "#ffc23f";
  {
    let s = "";
    s += poly([[-W, H, 0], [W, H, 0], [W, H, BACK], [-W, H, BACK]], `fill="#0a1220"`);
    s += poly([[-W, 0, 0], [-W, 0, BACK], [-W, H, BACK], [-W, H, 0]], `fill="url(#av-wall-s)"`) + poly([[W, 0, 0], [W, 0, BACK], [W, H, BACK], [W, H, 0]], `fill="url(#av-wall-s)"`);
    s += wallRect(-W, 0, W, H, `fill="url(#av-wall-b)"`);
    let j = "";
    for (let y = 0.9; y < H; y += 0.9) { j += line([-W, y, BACK], [W, y, BACK]); j += line([-W, y, 0.3], [-W, y, BACK]); j += line([W, y, 0.3], [W, y, BACK]); }
    for (let z = 1.5; z < BACK; z += 1.5) { j += line([-W, 0, z], [-W, H, z]); j += line([W, 0, z], [W, H, z]); }
    s += `<g stroke="#1c2c40" stroke-width="2">${j}</g>`;
    s += poly([[-W, 0, 0], [W, 0, 0], [W, 0, BACK], [-W, 0, BACK]], `fill="url(#av-floor)"`);
    let f = "";
    for (let x = -W; x <= W + 0.01; x += 1.125) f += line([x, 0, 0.6], [x, 0, BACK]);
    for (let z = 1.2; z < BACK; z += 1.125) f += line([-W, 0, z], [W, 0, z]);
    s += `<g stroke="#1e2e44" stroke-width="2">${f}</g>`;
    // ulls de bou a les parets laterals, amb l'aigua i peixos
    for (const [side, z0] of [[-1, 2.6], [-1, 5.2], [1, 2.6], [1, 5.2]]) {
      const fr = face({ x0: side * W, x1: side * W + 0.01, y0: 1.7, y1: 2.9, z0, z1: z0 + 1.2 }, side < 0 ? "right" : "left");
      const c = k => Array.from({ length: 33 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.5 * k, 0.5 + Math.sin(a) * 0.5 * k]; });
      s += `<path d="${pathOn(fr, c(1.25))} Z" fill="#2a3a50" stroke="#3a5068" stroke-width="3"/><path d="${pathOn(fr, c(1))} Z" fill="url(#ab-deep)"/>`;
      const [fx, fy] = P(...fr(0.5, 0.5)), k = cam.scale(z0 + 0.6) / 100;
      s += `<g transform="translate(${r(fx)} ${r(fy)}) scale(${k.toFixed(2)})"><path class="ab-fishbob" d="M-6 0 Q2 -5 10 0 Q2 5 -6 0 Z M-6 0 l-6 -4 v8 Z" fill="${CY}" opacity="0.6" transform="scale(${side})"/></g>`;
    }
    // línies de colors del terra: del davant cap a cada porta
    const lane = (x1, c) => tube(bez([0, 0.004, 0.4], [x1 * 0.2, 0.004, 3], [x1, 0.004, 5], [x1, 0.004, BACK - 0.1], 24), 0.18, `fill="${c}" opacity="0.55"`);
    s += lane(-1.9, VI) + lane(1.9, GR);
    // llums del sostre (una l'ha apagada l'Oblit)
    for (const [x, z, on] of [[-1.6, 3, 1], [1.6, 3, 1], [0, 6, 0], [-1.6, 7.5, 1], [1.6, 7.5, 1]]) {
      s += box({ x0: x - 0.4, x1: x + 0.4, y0: H - 0.06, y1: H, z0: z - 0.12, z1: z + 0.12 }, { front: "#2a3446", side: "#2a3446", bottom: on ? "#dff6ff" : "#1a2230" });
    }
    add(s);
  }
  // les dues portes estanques del fons; cadascuna amb el seu color, un pictograma i la llum del marc
  const doorAt = (x, c, pict, spot, title) => {
    let s = "";
    const dB = { x0: x - 0.7, x1: x + 0.7, y0: 0, y1: 2.5, z0: BACK - 0.02, z1: BACK };
    const df = face(dB, "front");
    s += quad(df, -0.08, -0.06, 1.08, 1, `fill="#2a3446"`);
    s += neon(pathOn(df, [[-0.04, 1], [-0.04, -0.03], [1.04, -0.03], [1.04, 1]]), c, 3);
    s += quad(df, 0, 0, 0.495, 1, `fill="url(#av-door)"`) + quad(df, 0.505, 0, 1, 1, `fill="url(#av-door)"`);
    s += quad(df, 0, 0.42, 1, 0.5, `fill="${c}" opacity="0.85"`); // franja de color
    for (const v of [0.12, 0.88]) for (const u of [0.06, 0.94]) { const [bx, by] = P(...df(u, v)); s += `<circle cx="${r(bx)}" cy="${r(by)}" r="3" fill="#7a90a8"/>`; }
    // ull de bou de la porta, amb el pictograma
    const win = Array.from({ length: 33 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.2, 0.24 + Math.sin(a) * 0.11]; });
    s += `<path d="${pathOn(df, win)} Z" fill="#081422" stroke="${c}" stroke-width="3"/>`;
    const [wx, wy] = P(...df(0.5, 0.24)), k = cam.scale(BACK) / 100;
    s += `<g transform="translate(${r(wx)} ${r(wy)}) scale(${(k * 0.9).toFixed(2)})">${pict}</g>`;
    // llum damunt de la porta
    const [lx, ly] = P(...df(0.5, -0.06));
    s += `<rect x="${r(lx - 22)}" y="${r(ly - 7)}" width="44" height="10" rx="5" fill="${c}"/><rect x="${r(lx - 40)}" y="${r(ly - 4)}" width="80" height="34" fill="${c}" opacity="0.08"/>`;
    add(s, { spot, title, hit: bbox([...corners(dB)]) });
  };
  doorAt(-1.9, VI, `<rect x="-14" y="-14" width="28" height="28" rx="3" fill="none" stroke="${VI}" stroke-width="3"/><rect x="-6" y="-6" width="12" height="12" fill="${VI}"/>
    <path d="M-8 -14 v-6 M0 -14 v-6 M8 -14 v-6 M-8 14 v6 M0 14 v6 M8 14 v6 M-14 -8 h-6 M-14 0 h-6 M-14 8 h-6 M14 -8 h6 M14 0 h6 M14 8 h6" stroke="${VI}" stroke-width="2.4"/>`,
    "sala:abi", "Porta morada: l'Estació del Silenci (Informàtica)");
  doorAt(1.9, GR, `<path d="M0 22 C-2 8 -14 0 -10 -16 C0 -10 6 -4 4 8 M0 22 C4 10 14 6 12 -8 C4 -4 0 2 2 14" fill="none" stroke="${GR}" stroke-width="3" stroke-linecap="round"/>
    <path d="M-10 -16 q4 12 4 24 M12 -8 q-4 10 -8 20" stroke="${GR}" stroke-width="1.6" fill="none" opacity="0.7"/>`,
    "sala:abf", "Porta verda: la Cúpula de kelp (Forestal)");
  // el tub de l'ascensor (al mig del fons): puja a la nau
  {
    let s = "";
    const z = BACK - 0.6, x0 = -0.55, x1 = 0.55;
    s += `<path d="${ellipseOnFloor(0, z, 0.7, 0.35)}" fill="${CY}" opacity="0.12"/>`;
    s += box({ x0: -0.65, x1: 0.65, y0: 0, y1: 0.15, z0: z - 0.4, z1: z + 0.4 }, { front: "#2a3446", side: "#222a38", top: "#3a4a5e" });
    const [gx0, gy0] = P(x0, H, z), [gx1, gy1] = P(x1, 0.15, z);
    s += `<rect x="${r(gx0)}" y="${r(gy0)}" width="${r(gx1 - gx0)}" height="${r(gy1 - gy0)}" fill="${CY}" opacity="0.07" stroke="#9fe8ff" stroke-width="2" stroke-opacity="0.5"/>`;
    // la càpsula, esperant
    const [cx, cy] = P(0, 1.1, z), k = cam.scale(z) / 100;
    s += `<g transform="translate(${r(cx)} ${r(cy)}) scale(${k.toFixed(3)})"><rect x="-42" y="-90" width="84" height="150" rx="38" fill="#3a4a5e" stroke="#5a7088" stroke-width="3"/>
      <rect x="-28" y="-70" width="56" height="70" rx="26" fill="#081422" stroke="${CY}" stroke-width="2"/><path d="M-28 -36 h56" stroke="${CY}" stroke-width="1" opacity="0.5"/>
      <rect x="-42" y="20" width="84" height="8" fill="${AM}" opacity="0.7"/></g>`;
    // fletxes que pugen (cap a la nau)
    s += `<g class="av-up">${[0, 1, 2].map(i => { const [ax, ay] = P(0, 2.6 + i * 0.5, z); return `<path d="M${r(ax - 14)} ${r(ay + 8)} L${r(ax)} ${r(ay - 6)} L${r(ax + 14)} ${r(ay + 8)}" stroke="${CY}" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${-i * 0.4}s"/>`; }).join("")}</g>`;
    s += `<path d="M${r(gx0 + 6)} ${r(gy0 + 20)} V${r(gy1 - 10)}" stroke="#fff" stroke-width="3" opacity="0.2"/>`;
    add(s, { spot: "go:control", title: "Ascensor: pujar a la nau", hit: [r(gx0 - 10), r(P(0, 3.6, z)[1]), r(gx1 - gx0 + 20), r(gy1 - P(0, 3.6, z)[1])] });
  }
  const defs = `<linearGradient id="av-wall-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a2a"/><stop offset="1" stop-color="#18263a"/></linearGradient>
    <linearGradient id="av-wall-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1626"/><stop offset="1" stop-color="#142034"/></linearGradient>
    <linearGradient id="av-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a28"/><stop offset="1" stop-color="#1a2638"/></linearGradient>
    <linearGradient id="av-door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a4e66"/><stop offset="1" stop-color="#2c3c52"/></linearGradient>
    <radialGradient id="ab-deep" cx="0.4" cy="0.35"><stop offset="0" stop-color="#1a5a7a"/><stop offset="0.7" stop-color="#062236"/><stop offset="1" stop-color="#020c16"/></radialGradient>
    <radialGradient id="av-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="#000814" stop-opacity="0.6"/></radialGradient>`;
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#av-vignette)" pointer-events="none"/>`);
  return { name: "Vestíbul de l'Abisme", defs, layers };
}

const rooms = { i: estacio(), f: cupula(), h: vestibul() };
const out = `// GENERAT per tools/sala-abisme.js (no l'edites a mà: canvia l'escena allà i torna a executar-lo)
// Sales de l'Abisme (acte 2), amb els mateixos punts que les de la Terra. %STUDENT% i %CRYSTAL%: com a td-lobby-art.js.
const TD_ABYSS_I_ART = ${JSON.stringify(rooms.i)};
const TD_ABYSS_F_ART = ${JSON.stringify(rooms.f)};
// el vestíbul es pinta com una sala més de la nau (js/td/ship.js, «abisme»)
const TD_ABYSS_HALL_ART = ${JSON.stringify(rooms.h)};
`;
fs.writeFileSync(path.join(__dirname, "..", "js", "data", "td-abyss-art.js"), out);
for (const k of ["i", "f", "h"]) {
  const pi = process.argv.indexOf("--preview-" + k);
  if (pi > 0 && rooms[k]) fs.writeFileSync(process.argv[pi + 1], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs>${rooms[k].defs}</defs>${rooms[k].layers.map(l => l.svg.replace("%STUDENT%", '<rect width="100" height="108" fill="#3fdc8a" opacity="0.5"/>').replace("%CRYSTAL%", '<path d="M0 -40 L20 0 L0 40 L-20 0 Z" fill="#4ad8ff"/>')).join("")}</svg>`);
}
console.log(`js/data/td-abyss-art.js: ${Object.keys(rooms).map(k => `${k} ${rooms[k].layers.length} capes`).join(", ")}, ${(out.length / 1024).toFixed(0)} KB`);
