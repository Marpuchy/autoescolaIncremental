#!/usr/bin/env node
// ===== SALES DE LA METRÒPOLI (generador, acte 2, planeta 3) =====
// El planeta ciutat-màquina, on l'Oblit és l'Obsolescència i la Ferralla. Tres escenes amb el motor de perspectiva i els
// mateixos punts (i als mateixos llocs) que les sales de l'Abisme, perquè es fan servir igual:
//  - el Gratacel (Informàtica, Marc): la sala de control dalt d'un gratacel, amb la ciutat de neó pel finestral;
//  - el Parc (Forestal, Alba): un parc abandonat entre edificis, que la natura torna a guanyar a l'asfalt;
//  - el Vestíbul: la plaça del peu de les torres, on es baixa de la nau. Dues portes (el gratacel i la reixa del parc) i
//    el raig de la nau per a tornar-hi.
// Escriu js/data/td-metro-art.js. Ús: node tools/sala-metropoli.js [--preview-i f.svg] [--preview-f f.svg] [--preview-h f.svg]
// Sala: 9 m d'ample (x de -4.5 a 4.5), 4,5 m d'alt i 9 m de fons. Càmera a 1,7 m (la de les altres sales d'estudi).
const fs = require("fs"), path = require("path");
const { camera, r } = require("./perspectiva");

const cam = camera({ cx: 800, cy: 380, eye: 1.7, d: 4, f: 1500 });
const { P, poly, box, face, quad, shadow, line, bbox, corners } = cam;
const W = 4.5, H = 4.5, BACK = 9;
const neon = (d, c, w = 4) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${c}" stroke-width="${w * 2.8}" opacity="0.16"/><path d="${d}" stroke="${c}" stroke-width="${w}"/><path d="${d}" stroke="#fff" stroke-width="${Math.max(1, w * 0.35)}" opacity="0.7"/></g>`;
const ellipseOnFloor = (x, z, rx, rz, n = 48, y = 0.005) => { const pts = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; pts.push(P(x + Math.cos(a) * rx, y, z + Math.sin(a) * rz)); } return "M" + pts.map(p => p.map(r).join(" ")).join(" L") + " Z"; };
const wallRect = (x0, y0, x1, y1, attrs) => { const [a, b] = P(x0, y1, BACK), [c, d] = P(x1, y0, BACK); return `<rect x="${r(a)}" y="${r(b)}" width="${r(c - a)}" height="${r(d - b)}" ${attrs}/>`; };
function slanted({ x, z, top = 1.0, w = 0.62, h = 0.44, tilt = 32 }) {
  const t = tilt * Math.PI / 180;
  return (u, v, lift = 0) => [x + (u - 0.5) * w, top + v * h * Math.sin(t) + lift, z - h * Math.cos(t) / 2 + v * h * Math.cos(t)];
}
const pathOn = (fn, pts) => "M" + pts.map(([u, v]) => P(...fn(u, v)).map(r).join(" ")).join(" L");
const oval = (k, cy = 0.5, ky = 1) => Array.from({ length: 41 }, (_, i) => { const a = i / 40 * Math.PI * 2; return [0.5 + Math.cos(a) * 0.5 * k, cy + Math.sin(a) * 0.5 * k * ky]; });
let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const SIGN_EXIT = `<g transform="translate(34 14)"><rect x="-34" y="-14" width="68" height="28" rx="3" fill="#1e9e4a" stroke="#fff" stroke-width="1.5"/>
  <path d="M-26 0 H-12 M-17 -6 L-11 0 L-17 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="12" y="-10" width="14" height="20" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="2" cy="-6" r="3" fill="#fff"/>
  <path d="M1 -2 L-1 6 M-1 2 L-5 4 M1 0 L6 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;

// Un perfil de ciutat de nit (gratacels amb finestres, antenes amb llumeta, neons i drons), dins d'un rectangle de pantalla
function skyline(x0, y0, x1, y1, n = 14, tone = 1) {
  let s = `<rect x="${r(x0)}" y="${r(y0)}" width="${r(x1 - x0)}" height="${r(y1 - y0)}" fill="url(#mt-sky)"/>`;
  // la lluna i la boira de neó
  s += `<circle cx="${r(x0 + (x1 - x0) * 0.78)}" cy="${r(y0 + (y1 - y0) * 0.2)}" r="${r((y1 - y0) * 0.07)}" fill="#ffe8c8" opacity="0.8"/>`;
  for (const [layer, c, hk] of [[0, "#1a1430", 0.75], [1, "#120e22", 0.9]]) {
    let x = x0 - 10;
    while (x < x1) {
      const w = (x1 - x0) / n * (0.6 + rnd() * 0.8), h = (y1 - y0) * hk * (0.35 + rnd() * 0.6), top = y1 - h;
      s += `<rect x="${r(x)}" y="${r(top)}" width="${r(w)}" height="${r(h)}" fill="${c}"/>`;
      if (layer) { // finestres enceses
        for (let yy = top + 8; yy < y1 - 6; yy += 12) for (let xx = x + 4; xx < x + w - 5; xx += 10) if (rnd() < 0.22 * tone)
          s += `<rect x="${r(xx)}" y="${r(yy)}" width="4" height="5" fill="${rnd() < 0.7 ? "#ffd27a" : rnd() < 0.5 ? "#5ff0ff" : "#ff6ec7"}" opacity="${(0.5 + rnd() * 0.5).toFixed(2)}"/>`;
        if (rnd() < 0.45) { const ax = x + w / 2; s += `<path d="M${r(ax)} ${r(top)} v-${r(h * 0.12)}" stroke="#2a2440" stroke-width="2"/><circle class="tdb-led" cx="${r(ax)}" cy="${r(top - h * 0.12)}" r="2.4" fill="#ff4a4a"/>`; }
        if (rnd() < 0.3) s += `<rect x="${r(x + w * 0.15)}" y="${r(top + h * 0.12)}" width="${r(w * 0.7)}" height="${r(Math.min(14, h * 0.06))}" rx="3" fill="${rnd() < 0.5 ? "#ff4fa8" : "#4ad8ff"}" opacity="0.75"/>`;
      }
      x += w + 2;
    }
  }
  s += `<rect x="${r(x0)}" y="${r(y1 - (y1 - y0) * 0.25)}" width="${r(x1 - x0)}" height="${r((y1 - y0) * 0.25)}" fill="url(#mt-haze)"/>`;
  // drons que passen (llumetes que parpellegen)
  for (let i = 0; i < 4; i++) { const dx = x0 + rnd() * (x1 - x0), dy = y0 + (y1 - y0) * (0.1 + rnd() * 0.35);
    s += `<g class="mt-drone" style="animation-delay:${(-rnd() * 12).toFixed(1)}s"><rect x="${r(dx - 6)}" y="${r(dy)}" width="12" height="3" rx="1.5" fill="#3a3456"/><circle class="tdb-led" cx="${r(dx)}" cy="${r(dy + 4)}" r="1.8" fill="${i % 2 ? "#5ff0ff" : "#ff4a4a"}"/></g>`; }
  return s;
}

// =====================================================================================================================
// El Gratacel (Informàtica): la sala de control a l'últim pis. Paret del fons de vidre amb la ciutat de nit; parets
// laterals de panells foscos amb tires de neó cian i magenta; terra tècnic de rajoles amb llums. L'Obsolescència hi ha
// deixat màquines velles apagades i cables penjant.
function gratacel() {
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const CY = "#4ad8ff", MG = "#ff4fa8", AM = "#ffc23f", GR = "#3fdc8a", VI = "#a98bff";
  {
    let s = "";
    // la ciutat pel finestral (tota la paret del fons)
    const [ax, ay] = P(-W, H, BACK), [bx, by] = P(W, 0, BACK);
    s += skyline(ax, ay, bx, by, 16);
    // muntants i travessers del finestral
    let m = "";
    for (let x = -W; x <= W + 0.01; x += 1.5) m += line([x, 0, BACK], [x, H, BACK], `stroke="#1a1c2a" stroke-width="7"`);
    for (const y of [0.35, 3.1]) m += line([-W, y, BACK], [W, y, BACK], `stroke="#1a1c2a" stroke-width="6"`);
    s += m + wallRect(-W, 0, W, 0.35, `fill="#14161f"`);
    s += `<path d="M${r(ax + 40)} ${r(ay + 30)} L${r(ax + 180)} ${r(by - 30)}" stroke="#fff" stroke-width="10" opacity="0.04"/>`;
    // sostre, parets i terra
    s += poly([[-W, H, 0], [W, H, 0], [W, H, BACK], [-W, H, BACK]], `fill="#0c0e16"`);
    s += poly([[-W, 0, 0], [-W, 0, BACK], [-W, H, BACK], [-W, H, 0]], `fill="url(#mt-wall-l)"`) + poly([[W, 0, 0], [W, 0, BACK], [W, H, BACK], [W, H, 0]], `fill="url(#mt-wall-r)"`);
    let j = "";
    for (let z = 1.5; z < BACK; z += 1.5) { j += line([-W, 0, z], [-W, H, z]); j += line([W, 0, z], [W, H, z]); }
    for (const y of [1.2, 2.6]) { j += line([-W, y, 0.3], [-W, y, BACK]); j += line([W, y, 0.3], [W, y, BACK]); }
    s += `<g stroke="#1e2232" stroke-width="2">${j}</g>`;
    // tires de neó a les parets (cian a l'esquerra, magenta a la dreta) i al sostre
    s += neon(`M${P(-W + 0.01, 3.9, 0.4).map(r).join(" ")} L${P(-W + 0.01, 3.9, BACK).map(r).join(" ")}`, CY, 3);
    s += neon(`M${P(W - 0.01, 3.9, 0.4).map(r).join(" ")} L${P(W - 0.01, 3.9, BACK).map(r).join(" ")}`, MG, 3);
    s += poly([[-W, 0, 0], [W, 0, 0], [W, 0, BACK], [-W, 0, BACK]], `fill="url(#mt-floor)"`);
    let f = "";
    for (let x = -W; x <= W + 0.01; x += 0.75) f += line([x, 0, 0.6], [x, 0, BACK]);
    for (let z = 0.9; z < BACK; z += 0.75) f += line([-W, 0, z], [W, 0, z]);
    s += `<g stroke="#20243a" stroke-width="1.6">${f}</g>`;
    // reflex de la ciutat al terra brillant
    s += poly([[-W + 0.3, 0.002, BACK - 2.2], [W - 0.3, 0.002, BACK - 2.2], [W - 0.3, 0.002, BACK], [-W + 0.3, 0.002, BACK]], `fill="url(#mt-refl)" opacity="0.5"`);
    // rajoles amb llum (algunes apagades per l'Obsolescència)
    for (const [x, z, on] of [[-0.375, 1.3, 1], [0.375, 2.8, 0], [-0.375, 5.8, 1], [0.375, 7.3, 1], [-2.6, 6.6, 0], [2.6, 6.6, 1]]) {
      s += poly([[x - 0.3, 0.003, z - 0.3], [x + 0.3, 0.003, z - 0.3], [x + 0.3, 0.003, z + 0.3], [x - 0.3, 0.003, z + 0.3]], `fill="${on ? CY : "#1a1e2c"}" opacity="${on ? 0.18 : 0.8}"`); }
    // llums de sostre: barres de neó
    for (const [x, z, st] of [[-1.6, 3, 1], [1.6, 3, 2], [-1.6, 6.2, 1], [1.6, 6.2, 0]]) {
      s += box({ x0: x - 0.6, x1: x + 0.6, y0: H - 0.05, y1: H, z0: z - 0.05, z1: z + 0.05 }, { front: "#1a1c2a", side: "#1a1c2a", bottom: st ? "#e8f8ff" : "#1a1c2a" });
      if (st) { const [lx, ly] = P(x, H - 0.1, z); s += `<ellipse class="${st === 2 ? "ab-flicker" : ""}" cx="${r(lx)}" cy="${r(ly + 24)}" rx="${r(cam.scale(z) * 0.9)}" ry="${r(cam.scale(z) * 0.25)}" fill="#bfe8ff" opacity="0.07"/>`; }
    }
    // cables penjant del sostre (l'Obsolescència: el falç sostre obert)
    s += poly([[2.2, H - 0.001, 1.6], [3.4, H - 0.001, 1.6], [3.4, H - 0.001, 2.4], [2.2, H - 0.001, 2.4]], `fill="#05060a"`);
    for (const [x, c, len] of [[2.5, "#3a3a46", 0.9], [2.8, "#5a2a3a", 1.3], [3.1, "#2a3a46", 0.7]]) {
      const [p0x, p0y] = P(x, H, 2.0), [p1x, p1y] = P(x + 0.15, H - len, 2.0);
      s += `<path d="M${r(p0x)} ${r(p0y)} Q${r(p0x - 6)} ${r((p0y + p1y) / 2)} ${r(p1x)} ${r(p1y)}" stroke="${c}" stroke-width="4" fill="none"/><circle class="tdb-led" cx="${r(p1x)}" cy="${r(p1y)}" r="2.6" fill="${AM}" opacity="0.8"/>`;
    }
    add(s);
  }
  // ---- porta d'eixida (paret esquerra, al fons): l'ascensor de l'edifici, amb les portes d'acer i el cartell verd
  {
    let s = "";
    const dB = { x0: -W - 0.01, x1: -W, y0: 0, y1: 2.4, z0: 6.5, z1: 7.8 };
    const df = face(dB, "right");
    s += quad(df, -0.1, -0.08, 1.1, 1, `fill="#2a2e40"`);
    s += quad(df, 0, 0, 0.495, 1, `fill="url(#mt-steel)"`) + quad(df, 0.505, 0, 1, 1, `fill="url(#mt-steel)"`);
    s += neon(pathOn(df, [[-0.05, 1], [-0.05, -0.04], [1.05, -0.04], [1.05, 1]]), CY, 2.4);
    // botonera
    const bp = face({ x0: -W - 0.01, x1: -W, y0: 1.0, y1: 1.4, z0: 6.2, z1: 6.36 }, "right");
    s += quad(bp, 0, 0, 1, 1, `fill="#1a1c2a" stroke="#5a6078" stroke-width="1.5"`);
    for (const v of [0.3, 0.7]) { const [bx, by] = P(...bp(0.5, v)); s += `<circle cx="${r(bx)}" cy="${r(by)}" r="3.4" fill="${v < 0.5 ? CY : "#3a3f52"}"/>`; }
    const sp = (u, v) => P(...df(u, v));
    s += `<g transform="${cam.affine(sp(0.12, -0.2), sp(0.88, -0.2), sp(0.12, -0.06), 68, 28)}">${SIGN_EXIT}</g>`;
    add(s, { spot: "exit", title: "Ascensor de l'edifici: tornar", hit: bbox([...corners(dB), df(0.5, -0.2)]) });
  }
  // ---- portal dels mons: la pantalla gegant de la ciutat, un oval hologràfic al mig del finestral
  {
    let s = "";
    const [cx, cy] = P(0, 2.05, BACK - 0.05), sc = cam.scale(BACK), rx = sc * 1.05, ry = sc * 1.35;
    s += `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * 1.55)}" ry="${r(ry * 1.3)}" fill="url(#mt-portal-glow)"/>`;
    s += `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * 1.15)}" ry="${r(ry * 1.1)}" fill="#14162a" stroke="#3a3f5c" stroke-width="5"/>`;
    s += `<ellipse class="sl-portal-fill" cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx)}" ry="${r(ry)}" fill="url(#mt-portal)"/>`;
    // dins: el plànol de la ciutat (carrers en quadrícula) que gira
    s += `<g class="sl-swirl" style="transform-origin:${r(cx)}px ${r(cy)}px">${[0.82, 0.6, 0.38].map((k, i) =>
      `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * k)}" ry="${r(ry * k)}" fill="none" stroke="${i % 2 ? MG : CY}" stroke-width="2.6" stroke-dasharray="${10 + i * 6} ${8 + i * 6}" opacity="0.75"/>`).join("")}</g>`;
    let grid = "";
    for (let i = -3; i <= 3; i++) grid += `<path d="M${r(cx + i * rx * 0.2)} ${r(cy - ry * 0.55)} V${r(cy + ry * 0.55)} M${r(cx - rx * 0.55)} ${r(cy + i * ry * 0.16)} H${r(cx + rx * 0.55)}" stroke="${CY}" stroke-width="1" opacity="0.3"/>`;
    s += `<g clip-path="url(#mt-portal-clip)">${grid}</g>`;
    s += neon(`M${r(cx - rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx + rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx - rx)} ${r(cy)}`, CY, 4);
    for (const [dx, c] of [[-0.5, GR], [0.5, MG]]) s += `<circle cx="${r(cx + dx * rx)}" cy="${r(cy - ry * 1.22)}" r="7" fill="${c}"/>`;
    s += box({ x0: -1.4, x1: 1.4, y0: 0, y1: 0.16, z0: BACK - 0.6, z1: BACK }, { front: "#1a1c2a", top: "#2a2e40", side: "#14161f" });
    s += neon(pathOn((u, v) => [-1.4 + u * 2.8, 0.17, BACK - 0.6 + v * 0.6], [[0, 0], [1, 0]]), CY, 2);
    add(s, { spot: "worlds", title: "Pantalla de la ciutat: anar a un món (combat)", hit: [r(cx - rx * 1.2), r(cy - ry * 1.2), r(rx * 2.4), r(ry * 2.4 + 20)], portal: [r(cx), r(cy), r(rx), r(ry)] });
  }
  // ---- cristall de les millores, dins d'una càpsula de refrigeració (dreta, al fons)
  {
    let s = "";
    const pB = { x0: 2.6, x1: 3.3, y0: 0, y1: 0.5, z0: 6.8, z1: 7.5 }, tB = { x0: 2.6, x1: 3.3, y0: 2.45, y1: 2.65, z0: 6.8, z1: 7.5 };
    s += shadow(pB, 0.1, 0.35) + box(pB, { front: "#1a1c2a", side: "#14161f", top: "#2a2e40" });
    s += quad(face(pB, "front"), 0.1, 0.3, 0.9, 0.4, `fill="${MG}" opacity="0.7"`);
    const [gx0, gy0] = P(2.68, 2.45, 7.15), [gx1, gy1] = P(3.22, 0.5, 7.15);
    s += `<rect x="${r(gx0)}" y="${r(gy0)}" width="${r(gx1 - gx0)}" height="${r(gy1 - gy0)}" rx="${r((gx1 - gx0) / 2.4)}" fill="#9fe8ff" opacity="0.08" stroke="#cfefff" stroke-width="2" stroke-opacity="0.5"/>`;
    const [cx, cy] = P(2.95, 1.55, 7.15), k = cam.scale(7.15) / 110;
    s += `<g class="sl-crystal" transform="translate(${r(cx)} ${r(cy)}) scale(${k.toFixed(3)})"><g class="sl-bob">%CRYSTAL%</g></g>`;
    // vapor fred que baixa
    s += [0, 1, 2].map(i => `<circle class="ab-bub" style="animation-delay:${-i * 1.4}s" cx="${r(gx0 + (gx1 - gx0) * (0.3 + i * 0.2))}" cy="${r(gy1 - 10)}" r="3" fill="#e8f8ff" opacity="0.5"/>`).join("");
    s += `<path d="M${r(gx0 + 8)} ${r(gy0 + 20)} V${r(gy1 - 20)}" stroke="#fff" stroke-width="3" opacity="0.2"/>`;
    s += box(tB, { front: "#1a1c2a", side: "#14161f", bottom: "#0c0e16" });
    s += neon(`M${r(gx0)} ${r(gy0 - 4)} H${r(gx1)}`, MG, 2);
    add(s, { spot: "upgrades", title: "Cristall en una càpsula de refrigeració: millores (vida, maná, saber)", hit: bbox([...corners(pB), [2.95, 2.7, 7.15]]) });
  }
  // ---- arxiu de discs durs (paret esquerra): apuntar el que has estudiat. Calaixos amb llumetes, uns quants apagats
  // (l'Obsolescència) i, al mig, una tira de paper que n'ix
  {
    let s = "";
    const shB = { x0: -W, x1: -W + 0.5, y0: 0, y1: 3.2, z0: 2.6, z1: 5.0 };
    s += box(shB, { front: "#1a1c2a", side: "#22263a", top: "#2a2e40" });
    const sf = face(shB, "right");
    s += quad(sf, 0.03, 0.03, 0.97, 0.97, `fill="#0e1018"`);
    for (let row = 0; row < 8; row++) {
      const v0 = 0.05 + row * 0.115;
      for (let i = 0; i < 4; i++) {
        const u = 0.05 + i * 0.235, on = (i * 3 + row) % 5 !== 0;
        s += quad(sf, u, v0, u + 0.21, v0 + 0.095, `fill="#1e2236" stroke="#3a3f5c" stroke-width="1"`);
        s += quad(sf, u + 0.02, v0 + 0.035, u + 0.12, v0 + 0.06, `fill="#0a0c14"`);
        const [lx, ly] = P(...sf(u + 0.17, v0 + 0.05));
        s += `<circle class="${on ? "tdb-led" : ""}" cx="${r(lx)}" cy="${r(ly)}" r="2.4" fill="${on ? [CY, GR, MG][(i + row) % 3] : "#262a3a"}" style="animation-delay:${((i + row * 3) % 7) * 0.3}s"/>`;
      }
    }
    s += poly([sf(0.42, 0.44), sf(0.6, 0.44), sf(0.6, 0.6), sf(0.42, 0.6)], `fill="${GR}" opacity="0.18" filter="url(#mt-soft)"`);
    s += quad(sf, 0.44, 0.45, 0.58, 0.59, `fill="#e8f2ea"`);
    for (let i = 0; i < 4; i++) s += line(sf(0.46, 0.48 + i * 0.025), sf(0.46 + (i % 2 ? 0.07 : 0.1), 0.48 + i * 0.025), `stroke="#1f9e5c" stroke-width="1.6"`);
    add(s, { spot: "study", title: "Arxiu de discs durs: apuntar el que has estudiat (pergamins d'invocació)", hit: bbox(corners(shB)) });
  }
  // ---- escriptori de control (esquerra, davant): el grimori. Tres pantalles corbes i, damunt, els glifs que suren
  {
    let g = "";
    const x = -2.2, z = 2.3;
    g += shadow({ x0: x - 0.5, x1: x + 0.5, z0: z - 0.3, z1: z + 0.3 }, 0.1, 0.35);
    g += box({ x0: x - 0.5, x1: x + 0.5, y0: 0.72, y1: 0.78, z0: z - 0.22, z1: z + 0.26 }, { front: "#2a2e40", side: "#1a1c2a", top: "#3a3f5c" });
    for (const dx of [-0.44, 0.44]) g += box({ x0: x + dx - 0.03, x1: x + dx + 0.03, y0: 0, y1: 0.72, z0: z, z1: z + 0.05 }, { front: "#3a3f5c", side: "#2a2e40" });
    // pantalles
    for (const [dx, tilt] of [[-0.34, 1], [0, 0], [0.34, -1]]) {
      const sB = { x0: x + dx - 0.16, x1: x + dx + 0.16, y0: 0.84, y1: 1.12, z0: z + 0.12 - tilt * 0.02, z1: z + 0.14 };
      g += box(sB, { front: "#14161f", side: "#0c0e16", top: "#2a2e40" });
      g += quad(face(sB, "front"), 0.06, 0.08, 0.94, 0.92, `fill="#08141e"`);
      for (let i = 0; i < 4; i++) g += quad(face(sB, "front"), 0.12, 0.72 - i * 0.16, 0.12 + (i % 2 ? 0.4 : 0.65), 0.78 - i * 0.16, `fill="${dx < 0 ? CY : dx > 0 ? MG : GR}" opacity="0.7"`);
    }
    const [gx, gy] = P(x, 1.3, z), gk = cam.scale(z) / 100;
    g += `<ellipse cx="${r(gx)}" cy="${r(gy)}" rx="${r(66 * gk)}" ry="${r(34 * gk)}" fill="${VI}" opacity="0.14"/>`;
    g += `<g class="sl-float" transform="translate(${r(gx)} ${r(gy - 30 * gk)}) scale(${gk.toFixed(3)})" font-family="ui-monospace, monospace" font-weight="700" font-size="13">
      <text class="sl-glyph" x="-22" y="-4" fill="${VI}">π</text><text class="sl-glyph" x="2" y="-12" fill="${GR}">{}</text><text class="sl-glyph" x="22" y="-2" fill="${CY}">∀</text></g>`;
    add(g, { spot: "grimori", title: "Escriptori de control: les teues criatures i l'equip", hit: bbox([[x - 0.5, 0, z - 0.2], [x + 0.5, 0, z + 0.3], [x, 1.6, z]]) });
  }
  // ---- mur de càmeres (dreta): el bestiari. Monitors de vigilància amb les distraccions captades
  {
    let s = "";
    const x = 3.7, z = 4.6;
    s += shadow({ x0: x - 0.4, x1: x + 0.4, z0: z - 0.25, z1: z + 0.25 }, 0.1, 0.35);
    s += box({ x0: x - 0.06, x1: x + 0.06, y0: 0, y1: 0.95, z0: z - 0.05, z1: z + 0.05 }, { front: "#2a2e40", side: "#1a1c2a" });
    s += box({ x0: x - 0.3, x1: x + 0.3, y0: 0, y1: 0.05, z0: z - 0.2, z1: z + 0.2 }, { front: "#2a2e40", side: "#1a1c2a", top: "#3a3f5c" });
    const mB = { x0: x - 0.42, x1: x + 0.42, y0: 0.95, y1: 1.62, z0: z - 0.04, z1: z };
    s += box(mB, { front: "#14161f", side: "#0c0e16", top: "#2a2e40" });
    const mf = face(mB, "front");
    [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j], n) => {
      const u0 = 0.05 + i * 0.47, v0 = 0.06 + j * 0.47;
      s += quad(mf, u0, v0, u0 + 0.43, v0 + 0.42, `fill="#0a1a14"`);
      s += quad(mf, u0, v0 + 0.3, u0 + 0.43, v0 + 0.32, `fill="${GR}" opacity="0.25" class="mt-scan" style="animation-delay:${-n * 0.6}s"`);
      const [px, py] = P(...mf(u0 + 0.2, v0 + 0.2)); s += `<circle cx="${r(px)}" cy="${r(py)}" r="4" fill="#ff5a4a"/>`;
      const [tx, ty] = P(...mf(u0 + 0.04, v0 + 0.38)); s += `<text x="${r(tx)}" y="${r(ty)}" font-size="7" fill="${GR}" font-family="monospace">CAM ${n + 1}</text>`;
    });
    const [rx, ry] = P(...mf(0.94, 0.95)); s += `<circle class="tdb-led" cx="${r(rx)}" cy="${r(ry)}" r="3" fill="#ff4a4a"/>`;
    add(s, { spot: "bestiary", title: "Mur de càmeres: les distraccions que has vist", hit: bbox([[x - 0.42, 0, z - 0.2], [x + 0.42, 0, z + 0.2], [x, 1.7, z]]) });
  }
  // ---- projector hologràfic (centre del terra): invocar criatures. Un anell de llum al terra i una ciutat-holograma girant
  {
    let s = "";
    const z = 4.3;
    s += `<path d="${ellipseOnFloor(0, z, 1.25, 0.6)}" fill="${CY}" opacity="0.07"/>`;
    s += `<g class="sl-runes">${neon(ellipseOnFloor(0, z, 1.25, 0.6), CY, 3)}${neon(ellipseOnFloor(0, z, 0.85, 0.4), MG, 2)}</g>`;
    s += box({ x0: -0.3, x1: 0.3, y0: 0, y1: 0.14, z0: z - 0.15, z1: z + 0.15 }, { front: "#2a2e40", side: "#1a1c2a", top: "#3a3f5c" });
    // el con de llum i, dins, un gratacel de filferro que gira
    const [bx, by] = P(0, 0.14, z), [tx, ty] = P(0, 1.45, z), k = cam.scale(z) / 100;
    s += `<path d="M${r(bx - 10 * k)} ${r(by)} L${r(tx - 60 * k)} ${r(ty)} L${r(tx + 60 * k)} ${r(ty)} L${r(bx + 10 * k)} ${r(by)} Z" fill="${CY}" opacity="0.08"/>`;
    const tower = `<g fill="none" stroke="${CY}" stroke-width="1.4" opacity="0.9"><rect x="-14" y="-46" width="28" height="60"/><path d="M-14 -46 L0 -54 L14 -46 M0 -54 V-66"/>
      ${[-36, -26, -16, -6, 4].map(y => `<path d="M-14 ${y} H14"/>`).join("")}<path d="M-5 -46 V14 M5 -46 V14" opacity="0.5"/></g><circle cy="-66" r="2.6" fill="${MG}"/>
      <rect x="-30" y="-20" width="12" height="34" fill="none" stroke="${MG}" stroke-width="1.2" opacity="0.7"/><rect x="18" y="-28" width="14" height="42" fill="none" stroke="${MG}" stroke-width="1.2" opacity="0.7"/>`;
    s += `<g transform="translate(${r(bx)} ${r(by - 22 * k)}) scale(${k.toFixed(3)})"><g class="sl-bob"><g class="mt-holo">${tower}</g></g></g>`;
    add(s, { spot: "gacha", title: "Projector hologràfic: invocar criatures amb pergamins", hit: bbox([[-1.25, 0, z - 0.6], [1.25, 0, z + 0.6], [0, 1.5, z]]) });
  }
  // ---- l'estudiant (dreta, davant), damunt d'una estora antiestàtica
  {
    const X0 = 1.35, X1 = 2.45, Z0 = 2.0, Z1 = 2.85, y = 0.006;
    let rug = poly([[X0, y, Z0], [X1, y, Z0], [X1, y, Z1], [X0, y, Z1]], `fill="#1e2236" stroke="${CY}" stroke-width="2"`);
    for (let i = 1; i < 6; i++) { const x = X0 + i * (X1 - X0) / 6; rug += line([x, y, Z0 + 0.05], [x, y, Z1 - 0.05], `stroke="${CY}" stroke-width="1.5" opacity="0.25"`); }
    const [sx, sy] = P(1.9, 0, 2.4), k = cam.scale(2.4) / 100;
    rug += `<ellipse cx="${r(sx)}" cy="${r(sy)}" rx="${r(46 * k)}" ry="${r(10 * k)}" fill="#000" opacity="0.35"/>`;
    add(`${rug}<g transform="translate(${r(sx)} ${r(sy)}) scale(${k.toFixed(3)})"><g transform="translate(-50 -101)">%STUDENT%</g></g>`,
      { spot: "student", title: "Estudiant: artefactes", hit: [r(sx - 60 * k), r(sy - 112 * k), r(120 * k), r(120 * k)] });
  }
  // ---- la base dels drons de missatgeria (esquerra, davant): correu i préstecs. Un pal amb una plataforma; el dron hi
  // descansa amb la carta penjant, i la llum del pal (td-mailbox-flag) s'encén quan hi ha correu nou
  {
    let s = "";
    const x = -1.43, z = 1.8;
    s += shadow({ x0: x - 0.26, x1: x + 0.26, z0: z - 0.22, z1: z + 0.22 }, 0.06, 0.35);
    s += box({ x0: x - 0.2, x1: x + 0.2, y0: 0, y1: 0.06, z0: z - 0.18, z1: z + 0.18 }, { front: "#2a2e40", side: "#1a1c2a", top: "#3a3f5c" });
    s += box({ x0: x - 0.035, x1: x + 0.035, y0: 0.06, y1: 0.8, z0: z - 0.035, z1: z + 0.035 }, { front: "#3a3f5c", side: "#2a2e40" });
    const pad = { x0: x - 0.24, x1: x + 0.24, y0: 0.8, y1: 0.85, z0: z - 0.2, z1: z + 0.2 };
    s += box(pad, { front: "#2a2e40", side: "#1a1c2a", top: "#3a3f5c" });
    s += `<path d="${ellipseOnFloor(x, z, 0.16, 0.12, 32, 0.852)}" fill="none" stroke="${AM}" stroke-width="2"/>`;
    // el dron (vist de cara): cos, quatre braços amb hèlixs
    const [dx, dy] = P(x, 0.98, z), k = cam.scale(z) / 100;
    s += `<g transform="translate(${r(dx)} ${r(dy)}) scale(${k.toFixed(3)})">
      <path d="M-34 -2 H34" stroke="#3a3f5c" stroke-width="5" stroke-linecap="round"/>
      ${[-34, 34].map(px => `<ellipse class="mt-rotor" cx="${px}" cy="-6" rx="14" ry="2.6" fill="#8a90a8" opacity="0.6"/>`).join("")}
      <rect x="-14" y="-10" width="28" height="16" rx="6" fill="#2a2e40" stroke="#5a6078" stroke-width="2"/><circle cx="0" cy="-2" r="4" fill="${CY}"/></g>`;
    // la carta que porta, penjada sota el dron
    const cf = face({ x0: x - 0.06, x1: x + 0.06, y0: 0.86, y1: 0.93, z0: z - 0.21, z1: z - 0.2 }, "front"), cp = (u, v) => P(...cf(u, v)).map(r).join(" ");
    s += `<g class="td-mailbox-letter">${quad(cf, 0, 0, 1, 1, `fill="#fffaf0" stroke="#c9b48a" stroke-width="1"`)}<path d="M${cp(0, 1)} L${cp(0.5, 0.45)} L${cp(1, 1)}" fill="none" stroke="#c9b48a" stroke-width="1.2"/></g>`;
    // llum del pal
    const [lx, ly] = P(x, 0.62, z - 0.04), lk = cam.scale(z);
    s += `<g class="td-mailbox-flag ab-lamp"><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.1)}" fill="${MG}" opacity="0.22"/><circle cx="${r(lx)}" cy="${r(ly)}" r="${r(lk * 0.035)}" fill="${MG}"/></g>`;
    add(s, { spot: "mail", title: "Base dels drons de missatgeria: correu i préstecs", hit: bbox([[x - 0.3, 0, z - 0.2], [x + 0.3, 1.15, z - 0.2], [x - 0.3, 1.15, z], [x + 0.3, 0, z + 0.2]]) });
  }
  const [pc] = [P(0, 2.05, BACK - 0.05)], prx = cam.scale(BACK) * 1.05, pry = cam.scale(BACK) * 1.35;
  const defs = `
    <filter id="mt-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
    <clipPath id="mt-portal-clip"><ellipse cx="${r(pc[0])}" cy="${r(pc[1])}" rx="${r(prx)}" ry="${r(pry)}"/></clipPath>
    <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080616"/><stop offset="0.6" stop-color="#1e0f3a"/><stop offset="1" stop-color="#4a1a4a"/></linearGradient>
    <linearGradient id="mt-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4fa8" stop-opacity="0"/><stop offset="1" stop-color="#ff4fa8" stop-opacity="0.22"/></linearGradient>
    <linearGradient id="mt-wall-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a0b12"/><stop offset="1" stop-color="#161a28"/></linearGradient>
    <linearGradient id="mt-wall-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0a0b12"/><stop offset="1" stop-color="#161a28"/></linearGradient>
    <linearGradient id="mt-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1020"/><stop offset="1" stop-color="#1a1e30"/></linearGradient>
    <linearGradient id="mt-refl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4fa8" stop-opacity="0"/><stop offset="1" stop-color="#ff4fa8" stop-opacity="0.25"/></linearGradient>
    <linearGradient id="mt-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a5068"/><stop offset="0.5" stop-color="#6a7088"/><stop offset="1" stop-color="#3a3f52"/></linearGradient>
    <radialGradient id="mt-portal"><stop offset="0" stop-color="#ffffff" stop-opacity="0.85"/><stop offset="0.25" stop-color="#7fe8ff"/><stop offset="0.7" stop-color="#2a1a6a"/><stop offset="1" stop-color="#0a0620"/></radialGradient>
    <radialGradient id="mt-portal-glow"><stop offset="0" stop-color="#4ad8ff" stop-opacity="0.3"/><stop offset="1" stop-color="#4ad8ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="mt-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="#05030c" stop-opacity="0.6"/></radialGradient>`;
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#mt-vignette)" pointer-events="none"/>`);
  return { defs, layers };
}

// =====================================================================================================================
// El Parc (Forestal): amb la mateixa distribució que les sales d'Alba d'abans (la Cúpula de kelp i el bosc): l'arc dels
// mons al fons a l'esquerra, el cristall al fons a la dreta, estudiar a la paret dreta, el bestiari davant a la dreta.
// Un parc abandonat entre edificis, a l'hora blava. No té sostre: el cel entre les façanes. Terra
// d'asfalt esquerdat amb herba i arrels que el trenquen, un camí de rajoles, bancs vells; la Ferralla s'hi amuntega
// (pneumàtics, llaunes) però la natura torna a guanyar.
function parc() {
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const LEAF = "#5ab04a", LEAF_D = "#3a7a34", AM = "#ffc23f", CY = "#7fe8ff", PK = "#ff8ab8", RU = "#a0522d";
  seed = 11;
  {
    let s = `<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#mp-sky)"/>`;
    // estreles i la lluna
    for (let i = 0; i < 40; i++) s += `<circle cx="${r(-200 + rnd() * 2000)}" cy="${r(-200 + rnd() * 380)}" r="${(0.6 + rnd()).toFixed(1)}" fill="#fff" opacity="${(0.3 + rnd() * 0.5).toFixed(2)}"/>`;
    s += `<circle cx="1180" cy="40" r="34" fill="#ffeec8" opacity="0.85"/>`;
    // façanes del fons i dels costats (els edificis que envolten el parc), amb finestres i un neó
    const [ax] = P(-W, 0, BACK), [bx, by] = P(W, 0, BACK), [, hy] = P(0, H + 1, BACK);
    const fac = [[0, 0.22, 1.15], [0.24, 0.42, 1.35], [0.44, 0.58, 0.95], [0.6, 0.8, 1.25], [0.82, 1, 1.1]];
    fac.forEach(([u0, u1, hk], i) => { const x0 = ax + u0 * (bx - ax), w = (u1 - u0) * (bx - ax), h = (by - hy) * hk;
      s += `<rect x="${r(x0)}" y="${r(by - h)}" width="${r(w)}" height="${r(h)}" fill="${["#2a2440", "#241e38", "#2e2846"][i % 3]}"/>`;
      for (let yy = by - h + 14; yy < by - 30; yy += 30) for (let xx = x0 + 10; xx < x0 + w - 16; xx += 24) if (rnd() < 0.45)
        s += `<rect x="${r(xx)}" y="${r(yy)}" width="11" height="15" fill="${rnd() < 0.8 ? "#ffd27a" : "#7fe8ff"}" opacity="${(0.35 + rnd() * 0.5).toFixed(2)}"/>`;
    });
    s += `<rect x="${r(ax + (bx - ax) * 0.64)}" y="${r(by - (by - hy) * 1.15)}" width="90" height="22" rx="5" fill="#ff4fa8" opacity="0.6"/>`;
    // les parets laterals: maons, amb heura que hi puja i un grafit
    s += poly([[-W, 0, 0], [-W, 0, BACK], [-W, H + 1, BACK], [-W, H + 1, 0]], `fill="url(#mp-brick-l)"`) + poly([[W, 0, 0], [W, 0, BACK], [W, H + 1, BACK], [W, H + 1, 0]], `fill="url(#mp-brick-r)"`);
    let b = "";
    for (let y = 0.25; y < H + 1; y += 0.25) { b += line([-W, y, 0.2], [-W, y, BACK]); b += line([W, y, 0.2], [W, y, BACK]); }
    s += `<g stroke="#2a1a1a" stroke-width="1" opacity="0.5">${b}</g>`;
    // grafit (a la dreta): un cor i unes lletres
    const gf = face({ x0: -W - 0.01, x1: -W, y0: 1.4, y1: 2.4, z0: 6.2, z1: 7.8 }, "right");
    s += `<path d="${pathOn(gf, [[0.1, 0.5], [0.3, 0.2], [0.5, 0.45], [0.7, 0.15], [0.9, 0.5], [0.5, 0.9], [0.1, 0.5]])}" fill="none" stroke="${PK}" stroke-width="4" opacity="0.7"/>`;
    s += `<path d="${pathOn(gf, [[0.15, 0.95], [0.85, 0.95]])}" stroke="${CY}" stroke-width="5" opacity="0.5"/>`;
    // heura que puja per les parets
    for (const [side, z0] of [[-1, 1.0], [-1, 5.6], [1, 6.2], [1, 0.8]]) {
      const xw = side * (W - 0.02);
      let iv = "";
      for (let i = 0; i < 14; i++) { const [px, py] = P(xw, 0.1 + i * 0.22, z0 + Math.sin(i) * 0.25), k = cam.scale(z0) / 100;
        iv += `<ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(7 * k)}" ry="${r(4.5 * k)}" fill="${i % 2 ? LEAF : LEAF_D}" transform="rotate(${i % 2 ? 30 : -30} ${r(px)} ${r(py)})"/>`; }
      s += iv;
    }
    // el terra: asfalt amb esquerdes, clapes d'herba i un camí de rajoles cap al fons
    s += poly([[-W, 0, 0], [W, 0, 0], [W, 0, BACK], [-W, 0, BACK]], `fill="url(#mp-asphalt)"`);
    for (let i = 0; i < 18; i++) { const x = -W + 0.5 + rnd() * (2 * W - 1), z = 0.6 + rnd() * 7.8; if (Math.abs(x) < 1.4 && Math.abs(z - 4.6) < 0.8) continue;
      s += `<path d="${ellipseOnFloor(x, z, 0.3 + rnd() * 0.6, 0.15 + rnd() * 0.25, 20, 0.003)}" fill="${rnd() < 0.5 ? "#3f6e30" : "#4a7a3a"}" opacity="0.85"/>`; }
    let cr = "";
    for (let i = 0; i < 12; i++) { let x = -W + rnd() * 2 * W, z = 0.5 + rnd() * 8, pts = [];
      for (let k = 0; k < 6; k++) { pts.push(P(x, 0.004, z)); x += (rnd() - 0.5) * 0.6; z += 0.2 + rnd() * 0.3; }
      cr += `<polyline points="${pts.map(p => p.map(r).join(",")).join(" ")}" fill="none" stroke="#14121a" stroke-width="2"/>`; }
    s += cr;
    for (let z = 0.4, i = 0; z < BACK - 0.6; z += 0.55, i++) { const x = (i % 2 ? 0.05 : -0.05);
      s += poly([[x - 0.32, 0.005, z], [x + 0.32, 0.005, z], [x + 0.32, 0.005, z + 0.42], [x - 0.32, 0.005, z + 0.42]], `fill="${i % 3 ? "#6a6070" : "#5a5262"}" stroke="#3a3442" stroke-width="1.5"`); }
    // arrels que trenquen l'asfalt (la natura que guanya)
    for (const [x0, z0, dir] of [[-3.2, 7.0, 1], [3.4, 6.0, -1], [-3.8, 3.4, 1]]) {
      const pts = Array.from({ length: 8 }, (_, i) => P(x0 + dir * i * 0.22, 0.02, z0 - i * 0.12 + Math.sin(i) * 0.08));
      s += `<polyline points="${pts.map(p => p.map(r).join(",")).join(" ")}" fill="none" stroke="#6a4a2a" stroke-width="7" stroke-linecap="round"/>`;
    }
    // fanals (un apagat, l'altre parpelleja)
    for (const [x, z, st] of [[-3.6, 6.4, 2], [-3.6, 3.2, 1]]) {
      s += box({ x0: x - 0.04, x1: x + 0.04, y0: 0, y1: 3.2, z0: z - 0.04, z1: z + 0.04 }, { front: "#2a2a34", side: "#1e1e28" });
      s += box({ x0: x - 0.16, x1: x + 0.16, y0: 3.1, y1: 3.3, z0: z - 0.12, z1: z + 0.12 }, { front: "#2a2a34", side: "#1e1e28", bottom: st ? "#ffe8a8" : "#3a3a44" });
      const [lx, ly] = P(x, 3.0, z);
      s += `<ellipse class="${st === 2 ? "ab-flicker" : ""}" cx="${r(lx)}" cy="${r(ly + 30)}" rx="${r(cam.scale(z) * 0.35)}" ry="${r(cam.scale(z) * 0.45)}" fill="#ffe8a8" opacity="0.08"/>`;
    }
    // la Ferralla: un pneumàtic i llaunes per terra
    { const [tx, ty] = P(1.0, 0, 8.0), k = cam.scale(8.0) / 100;
      s += `<g transform="translate(${r(tx)} ${r(ty)}) scale(${k.toFixed(3)})"><ellipse cx="0" cy="-12" rx="30" ry="12" fill="#1a1a1e" stroke="#2a2a30" stroke-width="6"/><ellipse cx="0" cy="-12" rx="14" ry="5" fill="#3a4a2a"/></g>`;
      for (const [x, z] of [[-2.6, 2.0], [2.2, 5.4], [-1.6, 7.6]]) { const [cx, cy] = P(x, 0, z), kk = cam.scale(z) / 100;
        s += `<g transform="translate(${r(cx)} ${r(cy)}) scale(${kk.toFixed(3)}) rotate(80)"><rect x="-6" y="-10" width="12" height="20" rx="2" fill="#b0b8c4"/><rect x="-6" y="-4" width="12" height="7" fill="#d04040"/></g>`; } }
    add(s);
  }
  // ---- porta d'eixida: la reixa rovellada de l'entrada del parc (paret esquerra, al mig)
  {
    let s = "";
    const dB = { x0: -W - 0.01, x1: -W, y0: 0.05, y1: 2.3, z0: 4.3, z1: 5.5 };
    const df = face(dB, "right");
    s += quad(df, -0.1, -0.06, 1.1, 1, `fill="#140e18"`);
    for (let i = 0; i <= 10; i++) s += `<path d="${pathOn(df, [[i / 10, 0.02], [i / 10, 1]])}" stroke="#5a3a24" stroke-width="4"/>`;
    for (const v of [0.12, 0.55, 0.96]) s += `<path d="${pathOn(df, [[0, v], [1, v]])}" stroke="#6a4a2a" stroke-width="5"/>`;
    // puntes de llança dalt
    for (let i = 0; i <= 10; i++) { const [px, py] = P(...df(i / 10, -0.02)); s += `<path d="M${r(px - 4)} ${r(py + 6)} L${r(px)} ${r(py - 6)} L${r(px + 4)} ${r(py + 6)} Z" fill="#6a4a2a"/>`; }
    // heura per la reixa
    for (let i = 0; i < 9; i++) { const [px, py] = P(...df(0.1 + rnd() * 0.8, 0.3 + rnd() * 0.65)), k = cam.scale(5) / 100; s += `<ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(8 * k)}" ry="${r(5 * k)}" fill="${LEAF}"/>`; }
    const sp = (u, v) => P(...df(u, v));
    s += `<g transform="${cam.affine(sp(0.12, -0.22), sp(0.88, -0.22), sp(0.12, -0.08), 68, 28)}">${SIGN_EXIT}</g>`;
    add(s, { spot: "exit", title: "Reixa del parc: tornar", hit: bbox([...corners(dB), df(0.5, -0.22)]) });
  }
  // ---- portal dels mons: l'arc vell de pedra de l'antiga entrada del parc, dret al fons a l'esquerra, on gira el corrent
  // (l'aigua que torna); heura i flors per l'arc i un monticle d'herba i runa davall
  {
    let s = "";
    const PX = -2.5, PZ = 7.7, [cx, cy] = P(PX, 2.9 * 0.48, PZ), sc = cam.scale(PZ), rx = 0.72 * sc, ry = 2.9 * 0.42 * sc;
    s += `<path d="${ellipseOnFloor(PX, PZ, 1.1, 0.35)}" fill="#000" opacity="0.25"/>`;
    s += `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * 1.5)}" ry="${r(ry * 1.3)}" fill="url(#mp-portal-glow)"/>`;
    const [gx, gy] = P(PX, 0, PZ);
    s += `<path d="M${r(cx - rx * 1.35)} ${r(gy)} V${r(cy)} A${r(rx * 1.35)} ${r(ry * 1.2)} 0 0 1 ${r(cx + rx * 1.35)} ${r(cy)} V${r(gy)} H${r(cx + rx * 1.02)} V${r(cy)} A${r(rx * 1.02)} ${r(ry * 1.0)} 0 0 0 ${r(cx - rx * 1.02)} ${r(cy)} V${r(gy)} Z" fill="#6a6474" stroke="#4a4454" stroke-width="3"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; s += `<path d="M${r(cx + Math.cos(a) * rx * 1.02)} ${r(cy + Math.sin(a) * ry * 1.0)} L${r(cx + Math.cos(a) * rx * 1.35)} ${r(cy + Math.sin(a) * ry * 1.2)}" stroke="#4a4454" stroke-width="2"/>`; }
    for (const yy of [0.25, 0.5, 0.75]) for (const sx of [-1, 1]) s += `<path d="M${r(cx + sx * rx * 1.02)} ${r(cy + (gy - cy) * yy)} H${r(cx + sx * rx * 1.35)}" stroke="#4a4454" stroke-width="2"/>`;
    s += `<ellipse class="sl-portal-fill" cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx)}" ry="${r(ry)}" fill="url(#mp-portal)"/>`;
    s += `<g class="sl-swirl" style="transform-origin:${r(cx)}px ${r(cy)}px">${[0.8, 0.58, 0.36].map((k, i) =>
      `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * k)}" ry="${r(ry * k)}" fill="none" stroke="${i % 2 ? "#bfffd8" : LEAF}" stroke-width="3" stroke-dasharray="${16 + i * 8} ${14 + i * 6}" opacity="0.7"/>`).join("")}</g>`;
    for (let i = 0; i < 18; i++) { const a = Math.PI + 0.1 + i / 17 * (Math.PI - 0.2), px = cx + Math.cos(a) * rx * 1.2, py = cy + Math.sin(a) * ry * 1.12;
      s += `<ellipse cx="${r(px)}" cy="${r(py)}" rx="6" ry="4" fill="${i % 2 ? LEAF : LEAF_D}" transform="rotate(${(a * 57).toFixed(0)} ${r(px)} ${r(py)})"/>${i % 4 === 1 ? `<circle cx="${r(px)}" cy="${r(py - 3)}" r="3" fill="${PK}"/>` : ""}`; }
    const bw = rx * 1.6, bh = ry * 0.22;
    s += `<path d="M${r(gx - bw)} ${r(gy)} Q${r(gx - bw * 0.6)} ${r(gy - bh * 1.2)} ${r(gx)} ${r(gy - bh)} Q${r(gx + bw * 0.6)} ${r(gy - bh * 1.3)} ${r(gx + bw)} ${r(gy)} Z" fill="#3f6e30"/>`;
    for (const [u, c] of [[-0.6, "#6a6474"], [0.1, "#5a5262"], [0.7, "#6a6474"]]) s += `<ellipse cx="${r(gx + bw * u)}" cy="${r(gy - bh * 0.4)}" rx="${r(sc * 0.12)}" ry="${r(sc * 0.07)}" fill="${c}"/>`;
    s += neon(`M${r(cx - rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx + rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx - rx)} ${r(cy)}`, "#7fe8c8", 3);
    add(s, { spot: "worlds", title: "L'arc vell del parc: anar a un món (combat)", hit: [r(cx - rx * 1.3), r(cy - ry * 1.2), r(rx * 2.6), r(ry * 2.4 + 20)], portal: [r(cx), r(cy), r(rx), r(ry)] });
  }
  // ---- cristall de les millores: dins del fanal vell que ja no fa llum (dreta, al fons)
  {
    let s = "";
    const x = 2.6, z = 7.4;
    s += shadow({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.25, z1: z + 0.25 }, 0.08, 0.35);
    s += box({ x0: x - 0.22, x1: x + 0.22, y0: 0, y1: 0.3, z0: z - 0.22, z1: z + 0.22 }, { front: "#2a2a34", side: "#1e1e28", top: "#3a3a44" });
    s += box({ x0: x - 0.05, x1: x + 0.05, y0: 0.3, y1: 1.0, z0: z - 0.05, z1: z + 0.05 }, { front: "#2a2a34", side: "#1e1e28" });
    const [gx0, gy0] = P(x - 0.3, 2.3, z), [gx1, gy1] = P(x + 0.3, 1.0, z);
    s += `<path d="M${r(gx0 + 6)} ${r(gy1)} L${r(gx0)} ${r(gy0)} L${r(gx1)} ${r(gy0)} L${r(gx1 - 6)} ${r(gy1)} Z" fill="#7fe8a8" opacity="0.1" stroke="#2a2a34" stroke-width="5"/>`;
    s += `<path d="M${r(gx0 - 8)} ${r(gy0)} L${r((gx0 + gx1) / 2)} ${r(gy0 - 26)} L${r(gx1 + 8)} ${r(gy0)} Z" fill="#2a2a34"/>`;
    const [cx, cy] = P(x, 1.65, z), k = cam.scale(z) / 110;
    s += `<g class="sl-crystal" transform="translate(${r(cx)} ${r(cy)}) scale(${k.toFixed(3)})"><g class="sl-bob">%CRYSTAL%</g></g>`;
    // heura que puja pel peu del fanal
    for (let i = 0; i < 6; i++) { const [px, py] = P(x + (i % 2 ? 0.06 : -0.06), 0.35 + i * 0.12, z - 0.06), kk = cam.scale(z) / 100; s += `<ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(6 * kk)}" ry="${r(4 * kk)}" fill="${LEAF}"/>`; }
    add(s, { spot: "upgrades", title: "Cristall dins del fanal vell: millores (vida, maná, saber)", hit: bbox([[x - 0.35, 0, z], [x + 0.35, 0, z], [x, 2.4, z]]) });
  }
  // ---- quiosc de diaris abandonat (paret esquerra): apuntar el que has estudiat. La persiana mig alçada i, dins,
  // revistes i un quadern obert
  {
    let s = "";
    const shB = { x0: W - 0.8, x1: W, y0: 0, y1: 2.6, z0: 3.0, z1: 6.3 };
    s += box(shB, { front: "#2a5a3a", side: "#356a46", top: "#1e4a2e" });
    const sf = face(shB, "left");
    s += quad(sf, 0.05, 0.35, 0.95, 0.82, `fill="#140e18"`);
    s += quad(sf, 0.05, 0.62, 0.95, 0.82, `fill="#8a8a94"`); // la persiana mig alçada
    for (let i = 0; i < 6; i++) s += line(sf(0.05, 0.64 + i * 0.03), sf(0.95, 0.64 + i * 0.03), `stroke="#6a6a74" stroke-width="1.4"`);
    // revistes de colors
    for (let i = 0; i < 6; i++) s += quad(sf, 0.1 + i * 0.14, 0.38, 0.22 + i * 0.14, 0.56, `fill="${["#e05050", "#4a8ae0", "#e0c040", "#5ab04a", "#d070c0", "#40c0c0"][i]}" opacity="0.85"`);
    s += quad(sf, 0.05, 0.86, 0.95, 0.97, `fill="#1e4a2e"`);
    const [tx, ty] = P(...sf(0.2, 0.92)); s += `<text x="${r(tx)}" y="${r(ty)}" font-size="13" font-weight="800" fill="#e8f2ea" transform="skewY(-8 )">QUIOSC</text>`;
    // el quadern obert que brilla
    s += poly([sf(0.38, 0.24), sf(0.66, 0.24), sf(0.66, 0.34), sf(0.38, 0.34)], `fill="${LEAF}" opacity="0.2" filter="url(#mp-soft)"`);
    s += quad(sf, 0.4, 0.25, 0.64, 0.33, `fill="#f4f0e0"`);
    for (let i = 0; i < 3; i++) s += line(sf(0.42, 0.27 + i * 0.02), sf(0.42 + (i % 2 ? 0.08 : 0.16), 0.27 + i * 0.02), `stroke="#3a7a34" stroke-width="1.4"`);
    add(s, { spot: "study", title: "Quiosc abandonat: apuntar el que has estudiat (pergamins d'invocació)", hit: bbox(corners(shB)) });
  }
  // ---- banc de pedra amb el grimori obert (esquerra, davant)
  {
    let g = "";
    const x = -2.3, z = 2.5;
    g += shadow({ x0: x - 0.55, x1: x + 0.55, z0: z - 0.2, z1: z + 0.2 }, 0.1, 0.35);
    g += box({ x0: x - 0.55, x1: x + 0.55, y0: 0.38, y1: 0.48, z0: z - 0.18, z1: z + 0.18 }, { front: "#7a7484", side: "#6a6474", top: "#8a8494" });
    for (const dx of [-0.45, 0.45]) g += box({ x0: x + dx - 0.07, x1: x + dx + 0.07, y0: 0, y1: 0.38, z0: z - 0.14, z1: z + 0.14 }, { front: "#6a6474", side: "#5a5464" });
    // molsa a les potes
    for (const dx of [-0.45, 0.45]) { const [mx, my] = P(x + dx, 0.05, z - 0.15); g += `<ellipse cx="${r(mx)}" cy="${r(my)}" rx="10" ry="4" fill="${LEAF}"/>`; }
    const pl = slanted({ x, z: z + 0.02, top: 0.49, w: 0.5, h: 0.34, tilt: 18 });
    g += poly([pl(0, 0), pl(0.49, 0), pl(0.49, 1), pl(0, 1)], `fill="#f4ecd8"`) + poly([pl(0.51, 0), pl(1, 0), pl(1, 1), pl(0.51, 1)], `fill="#ece2c8"`);
    for (let i = 0; i < 4; i++) g += `<path d="${pathOn(pl, [[0.08, 0.78 - i * 0.16], [0.4, 0.78 - i * 0.16]])}" stroke="#7a6a4a" stroke-width="1.4"/><path d="${pathOn(pl, [[0.6, 0.78 - i * 0.16], [0.92, 0.78 - i * 0.16]])}" stroke="#7a6a4a" stroke-width="1.4"/>`;
    const [gx, gy] = P(x, 0.95, z), gk = cam.scale(z) / 100;
    g += `<ellipse cx="${r(gx)}" cy="${r(gy)}" rx="${r(60 * gk)}" ry="${r(30 * gk)}" fill="${LEAF}" opacity="0.14"/>`;
    g += `<g class="sl-float" transform="translate(${r(gx)} ${r(gy - 20 * gk)}) scale(${gk.toFixed(3)})"><text class="sl-glyph" x="-20" y="-4" font-size="15" fill="${LEAF}">🍃</text><text class="sl-glyph" x="6" y="-12" font-size="13" fill="${AM}">✦</text></g>`;
    add(g, { spot: "grimori", title: "Banc del parc amb el grimori: les teues criatures i l'equip", hit: bbox([[x - 0.55, 0, z - 0.2], [x + 0.55, 0, z + 0.2], [x, 1.3, z]]) });
  }
  // ---- tauler d'anuncis del parc (dreta): el bestiari. Cartells clavats amb xinxetes (les distraccions «buscades»)
  {
    let s = "";
    const x = 3.0, z = 2.7;
    s += shadow({ x0: x - 0.4, x1: x + 0.4, z0: z - 0.15, z1: z + 0.15 }, 0.08, 0.35);
    for (const dx of [-0.36, 0.36]) s += box({ x0: x + dx - 0.04, x1: x + dx + 0.04, y0: 0, y1: 1.7, z0: z - 0.04, z1: z + 0.04 }, { front: "#5a3a24", side: "#4a2e1c" });
    const bB = { x0: x - 0.42, x1: x + 0.42, y0: 0.85, y1: 1.65, z0: z - 0.03, z1: z };
    s += box(bB, { front: "#8a6a44", side: "#6a4e30", top: "#9a7a54" });
    const bf = face(bB, "front");
    s += quad(bf, 0.04, 0.05, 0.96, 0.95, `fill="#b08a5a"`);
    [[0.08, 0.5, "#f4ecd8"], [0.52, 0.55, "#ffe8a8"], [0.3, 0.1, "#f4ecd8"], [0.62, 0.12, "#d8f0e0"]].forEach(([u, v, c], i) => {
      s += quad(bf, u, v, u + 0.36, v + 0.38, `fill="${c}"`);
      const [px, py] = P(...bf(u + 0.18, v + 0.2)); s += `<circle cx="${r(px)}" cy="${r(py)}" r="5" fill="#ff5a4a" opacity="0.8"/>`;
      const [qx, qy] = P(...bf(u + 0.18, v + 0.36)); s += `<circle cx="${r(qx)}" cy="${r(qy)}" r="2.4" fill="${["#d04040", "#4a8ae0", "#e0a040", "#5ab04a"][i]}"/>`;
    });
    add(s, { spot: "bestiary", title: "Tauler d'anuncis del parc: les distraccions que has vist", hit: bbox([[x - 0.42, 0, z - 0.15], [x + 0.42, 0, z + 0.15], [x, 1.7, z]]) });
  }
  // ---- el cercle de flors (centre): invocar criatures. Flors que trenquen l'asfalt en rodona i, al mig, una llavor de llum
  {
    let s = "";
    const z = 4.6;
    s += `<path d="${ellipseOnFloor(0, z, 1.25, 0.6)}" fill="#3f6e30" opacity="0.6"/>`;
    s += `<g class="sl-runes">${neon(ellipseOnFloor(0, z, 1.25, 0.6), LEAF, 3)}${neon(ellipseOnFloor(0, z, 0.85, 0.4), AM, 2)}</g>`;
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, [fx, fy] = P(Math.cos(a) * 1.25, 0, z + Math.sin(a) * 0.6), k = cam.scale(z + Math.sin(a) * 0.6) / 100;
      s += `<g transform="translate(${r(fx)} ${r(fy)}) scale(${k.toFixed(3)})"><path d="M0 0 V-16" stroke="${LEAF_D}" stroke-width="2"/>${[0, 72, 144, 216, 288].map(d => `<ellipse cx="0" cy="-20" rx="3" ry="6" fill="${[PK, AM, "#fff", CY][i % 4]}" transform="rotate(${d} 0 -16)"/>`).join("")}<circle cx="0" cy="-16" r="2.4" fill="${AM}"/></g>`; }
    const [px, py] = P(0, 0.75, z), k = cam.scale(z) / 100;
    s += `<g transform="translate(${r(px)} ${r(py)}) scale(${k.toFixed(3)})"><g class="sl-bob"><circle r="30" fill="${LEAF}" opacity="0.14"/>
      <path d="M0 -22 C14 -14 16 8 0 22 C-16 8 -14 -14 0 -22 Z" fill="#2a5a2a" stroke="${LEAF}" stroke-width="2"/><path d="M0 -18 V18" stroke="#bff7a0" stroke-width="1.5"/>
      <circle r="6" fill="#fff" opacity="0.8"/><g class="ab-spin">${[0, 120, 240].map(d => `<circle cx="0" cy="-30" r="2.6" fill="${AM}" transform="rotate(${d})"/>`).join("")}</g></g></g>`;
    add(s, { spot: "gacha", title: "Cercle de flors: invocar criatures amb pergamins", hit: bbox([[-1.25, 0, z - 0.6], [1.25, 0, z + 0.6], [0, 1.5, z]]) });
  }
  // ---- l'estudiant (dreta, davant), damunt d'una manta de pícnic a quadres
  {
    const X0 = 0.95, X1 = 2.05, Z0 = 1.9, Z1 = 2.75, y = 0.006;
    let rug = poly([[X0, y, Z0], [X1, y, Z0], [X1, y, Z1], [X0, y, Z1]], `fill="#c84a4a"`);
    for (let i = 1; i < 6; i++) { const x = X0 + i * (X1 - X0) / 6; rug += line([x, y, Z0], [x, y, Z1], `stroke="#f4ecd8" stroke-width="3" opacity="0.6"`); }
    for (let i = 1; i < 4; i++) { const z = Z0 + i * (Z1 - Z0) / 4; rug += line([X0, y, z], [X1, y, z], `stroke="#f4ecd8" stroke-width="3" opacity="0.6"`); }
    const [sx, sy] = P(1.5, 0, 2.3), k = cam.scale(2.3) / 100;
    rug += `<ellipse cx="${r(sx)}" cy="${r(sy)}" rx="${r(46 * k)}" ry="${r(10 * k)}" fill="#000" opacity="0.3"/>`;
    add(`${rug}<g transform="translate(${r(sx)} ${r(sy)}) scale(${k.toFixed(3)})"><g transform="translate(-50 -101)">%STUDENT%</g></g>`,
      { spot: "student", title: "Estudiant: artefactes", hit: [r(sx - 60 * k), r(sy - 112 * k), r(120 * k), r(120 * k)] });
  }
  // ---- la bústia roja del parc (esquerra, davant): correu i préstecs. La banderola (td-mailbox-flag) s'alça quan hi ha correu
  {
    let s = "";
    const x = -1.43, z = 1.8;
    s += shadow({ x0: x - 0.2, x1: x + 0.2, z0: z - 0.15, z1: z + 0.15 }, 0.06, 0.35);
    s += box({ x0: x - 0.03, x1: x + 0.03, y0: 0, y1: 0.75, z0: z - 0.03, z1: z + 0.03 }, { front: "#2a2a34", side: "#1e1e28" });
    const mB = { x0: x - 0.16, x1: x + 0.16, y0: 0.75, y1: 1.0, z0: z - 0.2, z1: z + 0.2 };
    s += box(mB, { front: "#c83a2a", side: "#a02a1e", top: "#d84a3a" });
    const mf = face(mB, "front");
    s += quad(mf, 0.2, 0.35, 0.8, 0.5, `fill="#3a1410"`);
    const cf = face({ x0: x - 0.06, x1: x + 0.06, y0: 0.86, y1: 0.93, z0: z - 0.205, z1: z - 0.2 }, "front"), cp = (u, v) => P(...cf(u, v)).map(r).join(" ");
    s += `<g class="td-mailbox-letter">${quad(cf, 0, 0, 1, 1, `fill="#fffaf0" stroke="#c9b48a" stroke-width="1"`)}<path d="M${cp(0, 0)} L${cp(0.5, 0.55)} L${cp(1, 0)}" fill="none" stroke="#c9b48a" stroke-width="1.2"/></g>`;
    const [fx, fy] = P(x + 0.17, 0.95, z), k = cam.scale(z) / 100;
    s += `<g class="td-mailbox-flag"><g transform="translate(${r(fx)} ${r(fy)}) scale(${k.toFixed(3)})"><rect x="0" y="-22" width="3" height="24" fill="#2a2a34"/><rect x="3" y="-22" width="14" height="9" fill="${AM}"/></g></g>`;
    add(s, { spot: "mail", title: "Bústia del parc: correu i préstecs", hit: bbox([[x - 0.2, 0, z - 0.2], [x + 0.2, 1.05, z - 0.2], [x - 0.2, 1.05, z], [x + 0.2, 0, z + 0.2]]) });
  }
  const defs = `
    <filter id="mp-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
    <linearGradient id="mp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1030"/><stop offset="0.5" stop-color="#2a2a5a"/><stop offset="1" stop-color="#5a3a6a"/></linearGradient>
    <linearGradient id="mp-brick-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a1e1e"/><stop offset="1" stop-color="#5a2e28"/></linearGradient>
    <linearGradient id="mp-brick-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#3a1e1e"/><stop offset="1" stop-color="#5a2e28"/></linearGradient>
    <linearGradient id="mp-asphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a34"/><stop offset="1" stop-color="#3a3a46"/></linearGradient>
    <radialGradient id="mp-portal"><stop offset="0" stop-color="#ffffff" stop-opacity="0.85"/><stop offset="0.25" stop-color="#bfffd8"/><stop offset="0.7" stop-color="#2a6a4a"/><stop offset="1" stop-color="#0a2a1e"/></radialGradient>
    <radialGradient id="mp-portal-glow"><stop offset="0" stop-color="#5ab04a" stop-opacity="0.3"/><stop offset="1" stop-color="#5ab04a" stop-opacity="0"/></radialGradient>
    <radialGradient id="mp-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="#06040c" stop-opacity="0.55"/></radialGradient>`;
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#mp-vignette)" pointer-events="none"/>`);
  return { defs, layers };
}

// =====================================================================================================================
// El Vestíbul de la Metròpoli: la plaça del peu de les torres, de nit. Al fons, dues entrades: la porta giratòria del
// gratacel (cian, Informàtica) i la reixa del parc (verda, Forestal); al mig, el raig de llum de la nau que baixa per a
// pujar-hi. Línies de colors al terra porten a cada porta.
function vestibul() {
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) });
  const CY = "#4ad8ff", GR = "#5ab04a", MG = "#ff4fa8", AM = "#ffc23f";
  seed = 21;
  {
    let s = "";
    const [ax, ay] = P(-W, H + 2.5, BACK), [bx, by] = P(W, 0, BACK);
    s += `<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#mt-sky)"/>`;
    s += skyline(-200, -60, 1800, by, 20, 1);
    // les dues façanes del fons (el gratacel a l'esquerra, que puja fora de la vista, i un edifici de maons amb el parc a la dreta)
    s += poly([[-W, 0, BACK], [-0.4, 0, BACK], [-0.4, H + 6, BACK], [-W, H + 6, BACK]], `fill="#14162a"`);
    s += neon(`M${P(-W + 0.3, 3.3, BACK).map(r).join(" ")} L${P(-0.7, 3.3, BACK).map(r).join(" ")}`, CY, 3);
    for (let y = 3.6; y < H + 6; y += 0.45) for (let x = -W + 0.25; x < -0.6; x += 0.5) if (rnd() < 0.55) s += poly([[x, y, BACK], [x + 0.3, y, BACK], [x + 0.3, y + 0.25, BACK], [x, y + 0.25, BACK]], `fill="${rnd() < 0.8 ? "#5ff0ff" : "#ffd27a"}" opacity="${(0.25 + rnd() * 0.4).toFixed(2)}"`);
    s += poly([[0.4, 0, BACK], [W, 0, BACK], [W, 3.6, BACK], [0.4, 3.6, BACK]], `fill="#4a2a28"`);
    for (let y = 0.2; y < 3.6; y += 0.2) s += line([0.4, y, BACK], [W, y, BACK], `stroke="#2a1a1a" stroke-width="1" opacity="0.5"`);
    // heura a la façana del parc
    for (let i = 0; i < 26; i++) { const [px, py] = P(0.6 + rnd() * 3.6, 2.4 + rnd() * 1.2, BACK), k = cam.scale(BACK) / 100; s += `<ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(8 * k)}" ry="${r(5 * k)}" fill="${i % 2 ? GR : "#3a7a34"}"/>`; }
    // les parets laterals: aparadors apagats (l'Obsolescència) amb cartells de neó trencats
    s += poly([[-W, 0, 0], [-W, 0, BACK], [-W, H + 4, BACK], [-W, H + 4, 0]], `fill="url(#mv-wall-l)"`) + poly([[W, 0, 0], [W, 0, BACK], [W, H + 4, BACK], [W, H + 4, 0]], `fill="url(#mv-wall-r)"`);
    for (const side of [-1, 1]) for (let y = 3.2; y < H + 4; y += 0.7) for (let z = 0.8; z < BACK - 0.3; z += 1.1) if (rnd() < 0.5) {
      const fr = face({ x0: side * W, x1: side * W + 0.01, y0: y, y1: y + 0.4, z0: z, z1: z + 0.6 }, side < 0 ? "right" : "left");
      s += quad(fr, 0, 0, 1, 1, `fill="${rnd() < 0.8 ? "#ffd27a" : "#5ff0ff"}" opacity="${(0.3 + rnd() * 0.4).toFixed(2)}"`); }
    for (const [side, z0, c] of [[-1, 1.5, MG], [-1, 5.0, CY], [1, 1.5, AM], [1, 5.0, MG]]) {
      const fr = face({ x0: side * W, x1: side * W + 0.01, y0: 0.4, y1: 2.6, z0, z1: z0 + 2.4 }, side < 0 ? "right" : "left");
      s += quad(fr, 0, 0, 1, 1, `fill="#101420" stroke="#3a3f5c" stroke-width="4"`) + quad(fr, 0.05, 0.6, 0.95, 0.95, `fill="${c}" opacity="0.06"`);
      s += `<path d="${pathOn(fr, [[0.15, -0.12], [0.85, -0.12]])}" stroke="${c}" stroke-width="6" opacity="0.55" class="${side * z0 > 3 ? "ab-flicker" : ""}"/>`;
    }
    // terra: llambordes de la plaça i un embornal
    s += poly([[-W, 0, 0], [W, 0, 0], [W, 0, BACK], [-W, 0, BACK]], `fill="url(#mv-floor)"`);
    let f = "";
    for (let x = -W; x <= W + 0.01; x += 0.6) f += line([x, 0, 0.6], [x, 0, BACK]);
    for (let z = 0.9; z < BACK; z += 0.6) f += line([-W, 0, z], [W, 0, z]);
    s += `<g stroke="#20222e" stroke-width="1.6">${f}</g>`;
    // tolls on es reflecteix el neó
    for (const [x, z, c] of [[-2.6, 2.6, MG], [2.8, 5.6, CY], [-1.2, 6.8, AM]]) s += `<path d="${ellipseOnFloor(x, z, 0.6, 0.22, 24, 0.003)}" fill="${c}" opacity="0.12"/>`;
    // línies de colors del terra: del davant cap a cada porta
    const lane = (x1, c) => { const pts = Array.from({ length: 25 }, (_, i) => { const t = i / 24; return P(x1 * (3 * t * t - 2 * t * t * t), 0.004, 0.4 + t * (BACK - 0.6)); });
      return `<polyline points="${pts.map(p => p.map(r).join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="5" opacity="0.6"/>`; };
    s += lane(-2.4, CY) + lane(2.4, GR);
    // fanals de la plaça i un banc
    for (const [x, z] of [[-3.6, 3.4], [3.6, 3.4], [-3.6, 7.0], [3.6, 7.0]]) {
      s += box({ x0: x - 0.04, x1: x + 0.04, y0: 0, y1: 3.0, z0: z - 0.04, z1: z + 0.04 }, { front: "#2a2a34", side: "#1e1e28" });
      s += box({ x0: x - 0.14, x1: x + 0.14, y0: 2.9, y1: 3.08, z0: z - 0.1, z1: z + 0.1 }, { front: "#2a2a34", side: "#1e1e28", bottom: "#ffe8a8" });
      s += `<path d="${ellipseOnFloor(x, z, 0.7, 0.3, 24, 0.004)}" fill="#ffe8a8" opacity="0.08"/>`; }
    s += box({ x0: 2.6, x1: 3.6, y0: 0.4, y1: 0.48, z0: 1.6, z1: 1.95 }, { front: "#5a3a24", side: "#4a2e1c", top: "#6a4a2a" });
    for (const x of [2.7, 3.5]) s += box({ x0: x - 0.04, x1: x + 0.04, y0: 0, y1: 0.4, z0: 1.7, z1: 1.85 }, { front: "#2a2a34", side: "#1e1e28" });
    add(s);
  }
  // l'entrada del gratacel (esquerra del fons): porta de vidre amb marc de neó cian
  {
    let s = "";
    const x = -2.4, dB = { x0: x - 0.8, x1: x + 0.8, y0: 0, y1: 2.6, z0: BACK - 0.02, z1: BACK };
    const df = face(dB, "front");
    s += quad(df, -0.1, -0.08, 1.1, 1, `fill="#1a1c2a"`);
    s += quad(df, 0, 0, 1, 1, `fill="#0a2030" opacity="0.9"`);
    for (const u of [0.33, 0.66]) s += `<path d="${pathOn(df, [[u, 0], [u, 1]])}" stroke="#3a3f5c" stroke-width="3"/>`;
    s += `<path d="${pathOn(df, [[0.08, 0.05], [0.25, 0.9]])}" stroke="#fff" stroke-width="3" opacity="0.15"/>`;
    s += neon(pathOn(df, [[-0.05, 1], [-0.05, -0.04], [1.05, -0.04], [1.05, 1]]), CY, 3);
    // rètol damunt
    const [lx, ly] = P(...df(0.5, -0.16));
    s += `<rect x="${r(lx - 70)}" y="${r(ly - 14)}" width="140" height="24" rx="4" fill="#0a0c14" stroke="${CY}" stroke-width="2"/><text x="${r(lx)}" y="${r(ly + 4)}" text-anchor="middle" font-size="14" font-weight="800" fill="${CY}" font-family="ui-monospace, monospace">GRATACEL</text>`;
    // pictograma: un xip
    const [px, py] = P(...df(0.5, 0.45)), k = cam.scale(BACK) / 100;
    s += `<g transform="translate(${r(px)} ${r(py)}) scale(${(k * 0.9).toFixed(2)})"><rect x="-14" y="-14" width="28" height="28" rx="3" fill="none" stroke="${CY}" stroke-width="3"/><rect x="-6" y="-6" width="12" height="12" fill="${CY}"/>
      <path d="M-8 -14 v-6 M0 -14 v-6 M8 -14 v-6 M-8 14 v6 M0 14 v6 M8 14 v6 M-14 -8 h-6 M-14 0 h-6 M-14 8 h-6 M14 -8 h6 M14 0 h6 M14 8 h6" stroke="${CY}" stroke-width="2.4"/></g>`;
    add(s, { spot: "sala:mti", title: "Porta del gratacel: la sala de control (Informàtica)", hit: bbox([...corners(dB), df(0.5, -0.2)]) });
  }
  // l'entrada del parc (dreta del fons): reixa de ferro oberta, amb heura i el rètol verd
  {
    let s = "";
    const x = 2.4, dB = { x0: x - 0.8, x1: x + 0.8, y0: 0, y1: 2.6, z0: BACK - 0.02, z1: BACK };
    const df = face(dB, "front");
    s += quad(df, 0, 0, 1, 1, `fill="#0e1a14"`);
    // dins es veu el parc: un arbre
    const [tx, ty] = P(...df(0.5, 0.0)), k = cam.scale(BACK) / 100;
    s += `<g transform="translate(${r(tx)} ${r(ty)}) scale(${k.toFixed(3)})"><rect x="-6" y="40" width="12" height="80" fill="#4a2e1c"/><circle cx="0" cy="30" r="46" fill="#2f6a2a"/><circle cx="-24" cy="50" r="28" fill="#3a7a34"/><circle cx="26" cy="46" r="30" fill="#3a7a34"/></g>`;
    // les dues fulles de la reixa obertes
    for (const [u0, u1] of [[-0.02, 0.18], [0.82, 1.02]]) { for (let i = 0; i <= 4; i++) { const u = u0 + i * (u1 - u0) / 4; s += `<path d="${pathOn(df, [[u, 0.02], [u, 1]])}" stroke="#5a3a24" stroke-width="4"/>`; }
      for (const v of [0.15, 0.95]) s += `<path d="${pathOn(df, [[u0, v], [u1, v]])}" stroke="#6a4a2a" stroke-width="4"/>`; }
    // arc de ferro amb el rètol
    const [lx, ly] = P(...df(0.5, -0.16));
    s += `<path d="${pathOn(df, [[-0.02, -0.02], [0.2, -0.18], [0.5, -0.24], [0.8, -0.18], [1.02, -0.02]])}" stroke="#6a4a2a" stroke-width="5" fill="none"/>`;
    s += `<rect x="${r(lx - 50)}" y="${r(ly - 14)}" width="100" height="24" rx="4" fill="#1e3a1e" stroke="${GR}" stroke-width="2"/><text x="${r(lx)}" y="${r(ly + 4)}" text-anchor="middle" font-size="14" font-weight="800" fill="#cfffb8">PARC</text>`;
    for (let i = 0; i < 14; i++) { const [px, py] = P(...df(rnd() < 0.5 ? rnd() * 0.2 : 0.8 + rnd() * 0.2, 0.1 + rnd() * 0.9)), kk = cam.scale(BACK) / 100; s += `<ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(8 * kk)}" ry="${r(5 * kk)}" fill="${GR}"/>`; }
    s += neon(pathOn(df, [[-0.05, 1], [-0.05, -0.04]]), GR, 2) + neon(pathOn(df, [[1.05, 1], [1.05, -0.04]]), GR, 2);
    add(s, { spot: "sala:mtf", title: "Reixa del parc: el parc abandonat (Forestal)", hit: bbox([...corners(dB), df(0.5, -0.2)]) });
  }
  // el raig de la nau (al mig del fons): un con de llum que baixa del cel, amb fletxes que pugen
  {
    let s = "";
    const z = BACK - 0.8;
    s += `<path d="${ellipseOnFloor(0, z, 0.75, 0.36)}" fill="${AM}" opacity="0.18"/>` + neon(ellipseOnFloor(0, z, 0.75, 0.36), AM, 2.4);
    const [bx0, by] = P(-0.7, 0, z), [bx1] = P(0.7, 0, z), [tx] = P(0, H, z), ty = 70;
    s += `<path d="M${r(tx - 30)} ${r(ty)} L${r(bx0)} ${r(by)} L${r(bx1)} ${r(by)} L${r(tx + 30)} ${r(ty)} Z" fill="url(#mv-beam)"/>`;
    // la panxa de la nau, dalt
    s += `<g transform="translate(${r(tx)} ${r(ty)})"><ellipse rx="90" ry="20" fill="#3a3f52" stroke="#6b7480" stroke-width="3"/><ellipse ry="9" rx="40" fill="${AM}" opacity="0.8"/>${[-60, -20, 20, 60].map(x => `<circle class="tdb-led" cx="${x}" cy="10" r="3" fill="#5ff0ff"/>`).join("")}</g>`;
    s += `<g class="av-up">${[0, 1, 2].map(i => { const [ax, ay] = P(0, 1.0 + i * 0.6, z); return `<path d="M${r(ax - 14)} ${r(ay + 8)} L${r(ax)} ${r(ay - 6)} L${r(ax + 14)} ${r(ay + 8)}" stroke="${AM}" stroke-width="4" fill="none" stroke-linecap="round" style="animation-delay:${-i * 0.4}s"/>`; }).join("")}</g>`;
    add(s, { spot: "go:control", title: "El raig de la nau: pujar-hi", hit: [r(bx0 - 10), r(P(0, 3.4, z)[1]), r(bx1 - bx0 + 20), r(by - P(0, 3.4, z)[1] + 10)] });
  }
  const defs = `<linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080616"/><stop offset="0.6" stop-color="#1e0f3a"/><stop offset="1" stop-color="#4a1a4a"/></linearGradient>
    <linearGradient id="mt-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4fa8" stop-opacity="0"/><stop offset="1" stop-color="#ff4fa8" stop-opacity="0.22"/></linearGradient>
    <linearGradient id="mt-wall-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a0b12"/><stop offset="1" stop-color="#161a28"/></linearGradient>
    <linearGradient id="mt-wall-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0a0b12"/><stop offset="1" stop-color="#161a28"/></linearGradient>
    <linearGradient id="mv-wall-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14162a"/><stop offset="1" stop-color="#22263c"/></linearGradient>
    <linearGradient id="mv-wall-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#14162a"/><stop offset="1" stop-color="#22263c"/></linearGradient>
    <linearGradient id="mv-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16182a"/><stop offset="1" stop-color="#262838"/></linearGradient>
    <linearGradient id="mv-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a" stop-opacity="0.35"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0.08"/></linearGradient>
    <radialGradient id="mv-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="#05030c" stop-opacity="0.6"/></radialGradient>`;
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#mv-vignette)" pointer-events="none"/>`);
  return { name: "Vestíbul de la Metròpoli", defs, layers };
}

const rooms = { i: gratacel(), f: parc(), h: vestibul() };
const out = `// GENERAT per tools/sala-metropoli.js (no l'edites a mà: canvia l'escena allà i torna a executar-lo)
// Sales de la Metròpoli (acte 2, planeta 3), amb els mateixos punts que les altres. %STUDENT% i %CRYSTAL%: com a td-lobby-art.js.
const TD_METRO_I_ART = ${JSON.stringify(rooms.i)};
const TD_METRO_F_ART = ${JSON.stringify(rooms.f)};
// el vestíbul es pinta com una sala més de la nau (js/td/ship.js, «metropoli»)
const TD_METRO_HALL_ART = ${JSON.stringify(rooms.h)};
`;
fs.writeFileSync(path.join(__dirname, "..", "js", "data", "td-metro-art.js"), out);
for (const k of ["i", "f", "h"]) {
  const pi = process.argv.indexOf("--preview-" + k);
  if (pi > 0) fs.writeFileSync(process.argv[pi + 1], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs>${rooms[k].defs}</defs>${rooms[k].layers.map(l => l.svg.replace("%STUDENT%", '<rect width="100" height="108" fill="#3fdc8a" opacity="0.5"/>').replace("%CRYSTAL%", '<circle r="30" fill="#a98bff"/>')).join("")}</svg>`);
}
console.log(`js/data/td-metro-art.js: ${Object.keys(rooms).map(k => `${k} ${rooms[k].layers.length} capes`).join(", ")}, ${(out.length / 1024).toFixed(0)} KB`);
