#!/usr/bin/env node
// ===== LA NAU (generador) =====
// La base de l'acte 2 (js/td/ship.js): cada sala de la nau és una escena en perspectiva, com l'habitació, amb portes
// per a passar d'una a l'altra. Es descriu en metres amb tools/perspectiva.js i escriu js/data/ship-art.js.
// Ús: node tools/nau.js [--preview sala fitxer.svg]
//   control  (sala de control): finestral a l'espai, la consola i les dues pantalles (→ Informàtica)
//   estar    (sala d'estar): la gata, la torre, la motxilla (→ Forestal) i l'escotilla (→ mapa)
//   hivernacle: jardineres, llums de cultiu i un arbre jove
//   trofeus  (sala de trofeus): prestatges amb les Matrícules d'Honor (les posa ship.js als `slots`)
// Portes: control ⇄ estar ⇄ hivernacle ⇄ trofeus; dues més, tancades (control i trofeus).
const fs = require("fs"), path = require("path");
const { camera, r } = require("./perspectiva");

const cam = camera({ cx: 800, cy: 410, eye: 1.45, d: 3.1, f: 1150 });
const { P, poly, box, face, quad, shadow, figure, line, bbox } = cam;
const W = 2.0, H = 2.5, BACK = 3.4, Z = -2.6;

// la gata i la motxilla són les mateixes que a l'habitació (tools/habitacio.js)
const habit = fs.readFileSync(path.join(__dirname, "habitacio.js"), "utf8");
const GUPPY = habit.match(/const GUPPY = `([\s\S]*?)`;/)[1];
const BAG = habit.match(/const BAG = `([\s\S]*?)`;/)[1];

const METAL = { front: "#9aa4b4", side: "#7a8494", top: "#b8c0cc" };
const rect = (x0, y0, x1, y1, attrs, z = BACK) => { const [a, b] = P(x0, y1, z), [c, d] = P(x1, y0, z); return `<rect x="${r(a)}" y="${r(b)}" width="${r(c - a)}" height="${r(d - b)}" ${attrs}/>`; };

// ---- les quatre parets, el sostre i el terra, amb les costelles de la nau i les tires de llum
function shell(tint) {
  let s = "";
  s += poly([[-W, H, Z], [W, H, Z], [W, H, BACK], [-W, H, BACK]], `fill="#262b36"`);
  s += poly([[-W, 0, Z], [W, 0, Z], [W, 0, BACK], [-W, 0, BACK]], `fill="url(#sh-floor)"`);
  s += poly([[W, 0, Z], [W, 0, BACK], [W, H, BACK], [W, H, Z]], `fill="url(#sh-wall-r)"`);
  s += poly([[-W, 0, Z], [-W, 0, BACK], [-W, H, BACK], [-W, H, Z]], `fill="url(#sh-wall-l)"`);
  s += rect(-W, 0, W, H, `fill="url(#sh-wall-b)"`);
  // reixeta del terra i passadís central amb ratlles grogues
  for (let x = -1.6; x <= 1.6; x += 0.4) s += line([x, 0, Z], [x, 0, BACK], `stroke="#2a303c" stroke-width="1.5"`);
  for (let z = -0.4; z < BACK; z += 0.4) s += line([-W, 0, z], [W, 0, z], `stroke="#2a303c" stroke-width="1.5"`);
  for (let z = -0.6; z < BACK - 0.2; z += 0.5) s += poly([[-0.04, 0.002, z], [0.04, 0.002, z], [0.04, 0.002, z + 0.25], [-0.04, 0.002, z + 0.25]], `fill="#f2c200" opacity="0.7"`);
  // panells de les parets (línies horitzontals) i el sòcol
  for (const y of [0.25, 1.2, 2.1]) {
    s += line([-W, y, Z], [-W, y, BACK], `stroke="#6b7480" stroke-width="2" opacity="0.6"`) + line([W, y, Z], [W, y, BACK], `stroke="#6b7480" stroke-width="2" opacity="0.6"`);
    s += line([-W, y, BACK], [W, y, BACK], `stroke="#6b7480" stroke-width="2" opacity="0.6"`);
  }
  // costelles: un marc d'acer que dona la volta a la sala a cada metre i mig
  for (const z of [0.4, 1.9]) s += `<polyline points="${[[-W, 0, z], [-W, H - 0.25, z], [-W + 0.25, H, z], [W - 0.25, H, z], [W, H - 0.25, z], [W, 0, z]].map(p => P(...p).map(r).join(",")).join(" ")}" fill="none" stroke="#4b5361" stroke-width="${r(cam.scale(z) * 0.07)}" stroke-linejoin="round"/>`;
  // tires de llum al sostre (del color de la sala)
  for (const x of [-1.2, 1.2]) s += poly([[x - 0.05, H - 0.001, -0.6], [x + 0.05, H - 0.001, -0.6], [x + 0.05, H - 0.001, BACK - 0.1], [x - 0.05, H - 0.001, BACK - 0.1]], `fill="${tint}" opacity="0.9" class="sh-strip"`);
  s += poly([[-W, H, BACK], [W, H, BACK], [W, H - 0.04, BACK], [-W, H - 0.04, BACK]], `fill="${tint}" opacity="0.6"`);
  return s;
}

// ---- portes. side: "l" / "r" (paret esquerra o dreta, entre z0 i z1) o "b" (fons, entre x0 i x1). color: el del rètol de la sala on porta
function door(side, a0, a1, color, locked) {
  const h = 2.05;
  let s = "", corners;
  const pt = (u, y) => side === "b" ? [a0 + (a1 - a0) * u, y, BACK] : [side === "l" ? -W : W, y, side === "l" ? a1 - (a1 - a0) * u : a0 + (a1 - a0) * u];
  const q = (u0, y0, u1, y1, attrs) => poly([pt(u0, y1), pt(u1, y1), pt(u1, y0), pt(u0, y0)], attrs);
  s += q(-0.12, 0, 1.12, h + 0.14, `fill="#3a4250"`);                                  // marc
  s += q(-0.06, 0, 1.06, h + 0.07, `fill="#5a6270"`);
  s += q(0, 0, 0.5, h, `fill="url(#sh-door${side === "b" ? "" : "-s"})"`) + q(0.5, 0, 1, h, `fill="url(#sh-door${side === "b" ? "" : "-s"})"`); // dues fulles
  s += poly([pt(0.5, 0), pt(0.5, h)], `stroke="#2b313b" stroke-width="3"`).replace("<polygon", "<polyline");
  s += q(0.12, h * 0.55, 0.38, h * 0.85, `fill="#4ad8ff" opacity="0.35"`) + q(0.62, h * 0.55, 0.88, h * 0.85, `fill="#4ad8ff" opacity="0.35"`); // finestretes
  if (locked) for (let i = 0; i < 6; i++) s += q(0.02, 0.9 + i * 0.05, 0.98, 0.92 + i * 0.05, `fill="${i % 2 ? "#2b313b" : "#f2c200"}" opacity="0.85"`);
  s += q(0.3, h + 0.02, 0.7, h + 0.12, `fill="${locked ? "#e0514a" : color}" class="sh-sign"`); // rètol damunt (del color de l'altra sala)
  s += q(1.16, 1.0, 1.26, 1.2, `fill="#2b313b"`) + q(1.18, 1.05, 1.24, 1.15, `fill="${locked ? "#e0514a" : "#3cc46a"}" class="sh-led"`); // botó
  corners = [pt(-0.1, 0), pt(1.1, 0), pt(-0.1, h + 0.14), pt(1.1, h + 0.14)];
  return { svg: s, hit: bbox(corners) };
}

const rooms = {};
function room(id, name, tint, build) {
  const layers = [], add = (svg, spot) => layers.push({ svg, ...(spot || {}) }), extra = {}; // add torna quantes capes hi ha
  add(shell(tint));
  build(add, extra);
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#sh-vignette)" pointer-events="none"/>`);
  rooms[id] = { name, layers, ...extra };
}
const doorTo = (add, side, a0, a1, to, label, color) => { const d = door(side, a0, a1, color, false); add(d.svg, { spot: `go:${to}`, title: `Porta: ${label}`, hit: d.hit }); };
const doorLocked = (add, side, a0, a1) => { const d = door(side, a0, a1, "#e0514a", true); add(d.svg, { spot: "lock", title: "Porta tancada", hit: d.hit }); };
const C = { control: "#4aa8ff", estar: "#ffb36b", hivernacle: "#3cc46a", trofeus: "#f2c200" };

// ---------------------------------------------------------------- sala de control
room("control", "Sala de control", C.control, (add) => {
  // finestral al fons: l'espai, amb el planeta on som
  let s = rect(-1.45, 0.85, 1.45, 2.25, `fill="#3a4250"`) + rect(-1.38, 0.92, 1.38, 2.18, `fill="url(#sh-space)"`);
  const [wx0, wy0] = P(-1.38, 2.18, BACK), [wx1, wy1] = P(1.38, 0.92, BACK);
  for (let i = 0; i < 40; i++) s += `<circle cx="${r(wx0 + ((i * 97) % 100) / 100 * (wx1 - wx0))}" cy="${r(wy0 + ((i * 53) % 100) / 100 * (wy1 - wy0))}" r="${(0.6 + (i % 3) * 0.5).toFixed(1)}" fill="#fff" opacity="${0.3 + (i % 5) * 0.12}"/>`;
  const [px, py] = P(0.55, 1.6, BACK);
  s += `<circle cx="${r(px)}" cy="${r(py)}" r="58" fill="#0a2a52"/><circle cx="${r(px)}" cy="${r(py)}" r="48" fill="#0f3d70"/><path d="M${r(px - 58)} ${r(py + 6)} q29 -14 58 0 t58 0" stroke="#4ad8ff" stroke-width="3" fill="none" opacity="0.6"/><circle cx="${r(px)}" cy="${r(py)}" r="70" fill="#4ad8ff" opacity="0.1"/>`;
  for (const x of [-0.48, 0.48]) s += rect(x - 0.03, 0.92, x + 0.03, 2.18, `fill="#3a4250"`);
  add(s);
  // consola al llarg del fons, amb llumetes
  const k = { x0: -1.5, x1: 1.5, y0: 0, y1: 0.72, z0: BACK - 0.55, z1: BACK - 0.02 };
  let c = shadow(k, 0.04, 0.25) + box(k, { front: "#4b5361", side: "#3a4250", top: "#2b313b" });
  const top = face(k, "top");
  for (let i = 0; i < 14; i++) c += quad(top, 0.04 + i * 0.068, 0.25, 0.08 + i * 0.068, 0.38, `fill="${["#3cc46a", "#f2c200", "#4aa8ff", "#e0514a"][i % 4]}" class="sh-led" style="animation-delay:${(i * 0.37) % 2}s"`);
  const fr = face(k, "front");
  c += quad(fr, 0.05, 0.25, 0.95, 0.3, `fill="#2b313b"`);
  add(c);
  // les dues pantalles (→ sala d'estudi d'Informàtica)
  let pc = "";
  for (const [x, col] of [[-0.42, "#3f7ad8"], [0.18, "#2a3a55"]]) {
    const b = { x0: x, x1: x + 0.5, y0: 0.82, y1: 1.18, z0: BACK - 0.35, z1: BACK - 0.3 };
    pc += line([x + 0.25, 0.72, BACK - 0.32], [x + 0.25, 0.82, BACK - 0.32], `stroke="#2b2f35" stroke-width="6"`) + box(b, { front: "#16181c", side: "#101216", top: "#22262e" });
    pc += quad(face(b, "front"), 0.05, 0.08, 0.95, 0.92, `fill="${col}"`);
    pc += quad(face(b, "front"), 0.12, 0.25, 0.6, 0.32, `fill="#bfe4ff"`) + quad(face(b, "front"), 0.12, 0.45, 0.8, 0.52, `fill="#bfe4ff"`) + quad(face(b, "front"), 0.12, 0.65, 0.45, 0.72, `fill="#7fd49c"`);
  }
  add(pc, { spot: "pc", title: "Ordinador: sala d'estudi d'Informàtica", hit: bbox([[-0.45, 0.8, BACK - 0.35], [0.7, 1.2, BACK - 0.35]]) });
  // cadira del capità, d'esquena
  const cz = 2.5, cx = 1.05;
  let ch = shadow({ x0: cx - 0.3, x1: cx + 0.3, z0: cz - 0.3, z1: cz + 0.3 }, 0.02, 0.25);
  ch += box({ x0: cx - 0.03, x1: cx + 0.03, y0: 0, y1: 0.45, z0: cz - 0.03, z1: cz + 0.03 }, { front: "#9a9ea4" });
  ch += box({ x0: cx - 0.3, x1: cx + 0.3, y0: 0.45, y1: 0.55, z0: cz - 0.28, z1: cz + 0.22 }, { front: "#222428", side: "#1a1c20", top: "#2e3136" });
  ch += box({ x0: cx - 0.3, x1: cx + 0.3, y0: 0.55, y1: 1.25, z0: cz - 0.3, z1: cz - 0.22 }, { front: "#2e3a52", side: "#232c40", top: "#3a4a6a" });
  ch += quad(face({ x0: cx - 0.3, x1: cx + 0.3, y0: 0.55, y1: 1.25, z0: cz - 0.3, z1: cz - 0.22 }, "front"), 0.42, 0.1, 0.58, 0.9, `fill="#f2c200" opacity="0.7"`);
  add(ch);
  doorTo(add, "l", 0.9, 1.9, "estar", "sala d'estar", C.estar);
  doorLocked(add, "r", 0.9, 1.9);
});

// ---------------------------------------------------------------- sala d'estar: la gata, la motxilla i l'escotilla
room("estar", "Sala d'estar", C.estar, (add) => {
  // escotilla redona al fons (→ mapa del sistema solar)
  const [hx, hy] = P(0, 1.05, BACK), k = cam.scale(BACK) / 100;
  let h = `<circle cx="${r(hx)}" cy="${r(hy)}" r="${r(95 * k)}" fill="#3a4250"/><circle cx="${r(hx)}" cy="${r(hy)}" r="${r(84 * k)}" fill="url(#sh-door)"/>`;
  h += `<circle cx="${r(hx)}" cy="${r(hy)}" r="${r(30 * k)}" fill="url(#sh-space)" stroke="#2b313b" stroke-width="4"/>`;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; h += `<circle cx="${r(hx + Math.cos(a) * 72 * k)}" cy="${r(hy + Math.sin(a) * 72 * k)}" r="${r(5 * k)}" fill="#6b7480"/>`; }
  h += `<rect x="${r(hx - 46 * k)}" y="${r(hy - 4 * k)}" width="${r(92 * k)}" height="${r(8 * k)}" rx="3" fill="#f2c200" opacity="0.8"/>`;
  add(h, { spot: "exit", title: "Escotilla: tornar al mapa del sistema solar", hit: [r(hx - 95 * k), r(hy - 95 * k), r(190 * k), r(190 * k)] });
  // catifa redona
  const rug = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return P(-0.45 + Math.cos(a) * 0.75, 0.004, 1.6 + Math.sin(a) * 0.5).map(r).join(","); }).join(" ");
  add(`<polygon points="${rug}" fill="#c96a8a" opacity="0.85"/>`);
  // sofà contra la paret dreta
  const sofa = { x0: W - 0.7, x1: W - 0.02, y0: 0, y1: 0.42, z0: 1.2, z1: 2.8 };
  add(shadow(sofa, 0.04, 0.25) + box(sofa, { front: "#e08a4a", side: "#c8743a", top: "#f0a060" }) + box({ x0: W - 0.2, x1: W - 0.02, y0: 0.42, y1: 0.85, z0: 1.2, z1: 2.8 }, { front: "#d07a3a", side: "#b8662c", top: "#e89a5a" })
    + box({ x0: W - 0.7, x1: W - 0.02, y0: 0.42, y1: 0.62, z0: 1.2, z1: 1.32 }, { front: "#d07a3a", side: "#b8662c", top: "#e89a5a" }));
  // torre de la gata, al racó del fons a l'esquerra
  const PL = { front: "#efe6d4", side: "#ddd2be", top: "#f6efe0" };
  let t = box({ x0: -1.85, x1: -1.3, y0: 0, y1: 0.36, z0: BACK - 0.7, z1: BACK - 0.1 }, PL);
  t += box({ x0: -1.62, x1: -1.53, y0: 0.36, y1: 1.2, z0: BACK - 0.45, z1: BACK - 0.36 }, { front: "url(#sh-sisal)", side: "url(#sh-sisal)" });
  t += box({ x0: -1.85, x1: -1.3, y0: 0.72, y1: 0.77, z0: BACK - 0.66, z1: BACK - 0.14 }, PL) + box({ x0: -1.8, x1: -1.36, y0: 1.2, y1: 1.25, z0: BACK - 0.6, z1: BACK - 0.2 }, PL);
  add(t);
  // la gata (la Guppy), dormint en un coixí redó (→ ronca si la toques)
  const cushion = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return P(-0.5 + Math.cos(a) * 0.42, 0.06, 1.3 + Math.sin(a) * 0.26).map(r).join(","); }).join(" ");
  add(`<polygon points="${cushion}" fill="#7a5ab8"/>` + figure(`<g transform="scale(1.7)"><g class="sh-cat">${GUPPY}</g><text class="sh-zz" x="-8" y="-24" font-size="10" font-weight="800" fill="#bfe4ff">z</text></g>`, -0.5, 0.08, 1.3),
    { spot: "cat", title: "La gata", hit: bbox([[-0.95, 0, 1.3], [-0.05, 0.5, 1.3]]) });
  // la motxilla (→ sala del bosc de Forestal)
  add(figure(BAG, 0.55, 0, 1.0), { spot: "bag", title: "Motxilla: sala del bosc (Forestal)", hit: bbox([[0.35, 0, 1.0], [0.78, 0.62, 1.0]]) });
  doorTo(add, "l", 0.9, 1.9, "hivernacle", "hivernacle", C.hivernacle);
  doorTo(add, "r", 0.9, 1.9, "control", "sala de control", C.control);
});

// ---------------------------------------------------------------- hivernacle
room("hivernacle", "Hivernacle", C.hivernacle, (add) => {
  // barres de llum de cultiu (morades) penjades del sostre
  let l = "";
  for (const z of [0.6, 1.6, 2.6]) {
    l += line([-1.1, H, z], [-1.1, 2.15, z], `stroke="#6b7480" stroke-width="2"`) + line([1.1, H, z], [1.1, 2.15, z], `stroke="#6b7480" stroke-width="2"`);
    l += box({ x0: -1.2, x1: 1.2, y0: 2.1, y1: 2.16, z0: z - 0.05, z1: z + 0.05 }, { front: "#c89aff", bottom: "#e0c8ff" });
    l += poly([[-1.2, 2.1, z], [1.2, 2.1, z], [1.6, 0, z + 0.5], [-1.6, 0, z + 0.5]], `fill="#c89aff" opacity="0.05"`);
  }
  add(l);
  // jardineres als dos costats, amb plantes
  doorTo(add, "b", -0.5, 0.5, "trofeus", "sala de trofeus", C.trofeus);
  for (const side of [-1, 1]) {
    const bx = side < 0 ? { x0: -W, x1: -W + 0.55 } : { x0: W - 0.55, x1: W };
    const b = { ...bx, y0: 0, y1: 0.5, z0: side < 0 ? 0.2 : 2.1, z1: BACK - 0.2 };
    let s = shadow(b, 0.03, 0.2) + box(b, { front: "#6b4a2a", side: "#5a3a1e", top: "#3a2618" });
    for (let z = b.z0 + 0.2; z < BACK - 0.3; z += 0.42) s += figure(`<g class="sh-leaf"><path d="M0 0 V-30" stroke="#2c6e3a" stroke-width="3"/>${[[-11, -16, -30], [11, -20, 30], [-8, -30, -20], [8, -34, 24], [0, -40, 0]].map(([dx, dy, rr]) => `<ellipse cx="${dx}" cy="${dy}" rx="10" ry="5" fill="${["#3cc46a", "#7fd49c", "#4fa64d"][Math.round(z * 3) % 3]}" transform="rotate(${rr} ${dx} ${dy})"/>`).join("")}</g>`, side * (W - 0.27), 0.5, z);
    add(s);
  }
  // un arbre jove al mig, en un test gran
  const pot = { x0: -1.05, x1: -0.45, y0: 0, y1: 0.4, z0: 1.6, z1: 2.1 };
  let tr = shadow(pot, 0.05, 0.25) + box(pot, { front: "#b86a3a", side: "#9a5a2e", top: "#3a2618" });
  tr += figure(`<path d="M0 0 C-4 -40 6 -70 0 -110 M0 -70 C-20 -80 -30 -90 -34 -100 M2 -84 C20 -90 30 -100 32 -112" stroke="#6a4a2a" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g class="sh-leaf">${[[-36, -108, 26], [0, -130, 34], [34, -118, 28], [-14, -150, 26], [18, -150, 24], [-40, -134, 20], [40, -140, 20]].map(([x, y, rr], i) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${["#3cc46a", "#4fa64d", "#7fd49c"][i % 3]}"/>`).join("")}</g>`, -0.75, 0.4, 1.85);
  add(tr);
  doorTo(add, "r", 0.9, 1.9, "estar", "sala d'estar", C.estar);
});

// ---------------------------------------------------------------- sala de trofeus
room("trofeus", "Sala de trofeus", C.trofeus, (add, extra) => {
  // prestatges al fons: dos pisos de sis buits (ship.js hi posa les Matrícules d'Honor que tens)
  let s = rect(-1.8, 0.4, 1.8, 2.25, `fill="#2a2234" opacity="0.55"`);
  const slots = [];
  for (const y of [0.95, 1.65]) {
    s += box({ x0: -1.7, x1: 1.7, y0: y - 0.05, y1: y, z0: BACK - 0.35, z1: BACK }, { front: "#6b4a2a", side: "#5a3a1e", top: "#8a6438" });
    for (let j = 0; j < 6; j++) {
      const x = -1.42 + j * 0.57, [cx, cy] = P(x, y, BACK - 0.18), w = cam.scale(BACK - 0.18) * 0.5;
      slots.push([r(cx - w / 2), r(cy - w * 0.95), r(w)]);
      s += `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(w * 0.32)}" ry="${r(w * 0.06)}" fill="#f2c200" opacity="0.25"/>`;
    }
  }
  extra.slotsAt = add(s); // les Matrícules van just després dels prestatges (davant, la copa del pedestal)
  extra.slots = slots;
  // copa gran en un pedestal, al mig (la del planeta, quan se salve)
  const ped = { x0: -0.3, x1: 0.3, y0: 0, y1: 0.8, z0: 1.9, z1: 2.4 };
  add(shadow(ped, 0.05, 0.25) + box(ped, { front: "#3a4250", side: "#2b313b", top: "#4b5361" })
    + figure(`<path d="M-22 -60 h44 l-4 26 q-6 14 -18 16 v12 h12 v6 h-32 v-6 h12 v-12 q-12 -2 -18 -16 Z M-22 -56 q-14 0 -12 12 q2 10 12 8 M22 -56 q14 0 12 12 q-2 10 -12 8" fill="#f2c200" stroke="#c8963a" stroke-width="2"/><ellipse cx="-6" cy="-50" rx="5" ry="9" fill="#fff6c8" opacity="0.6"/>`, 0, 0.8, 2.15));
  doorTo(add, "l", 0.9, 1.9, "hivernacle", "hivernacle", C.hivernacle);
  doorLocked(add, "r", 0.9, 1.9);
});

// ---------------------------------------------------------------- definicions i eixida
const defs = `${cam.defs}
  <linearGradient id="sh-wall-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8d0dc"/><stop offset="1" stop-color="#aab3c0"/></linearGradient>
  <linearGradient id="sh-wall-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a94a4"/><stop offset="1" stop-color="#b8c0cc"/></linearGradient>
  <linearGradient id="sh-wall-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#8a94a4"/><stop offset="1" stop-color="#b8c0cc"/></linearGradient>
  <linearGradient id="sh-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4250"/><stop offset="1" stop-color="#4b5361"/></linearGradient>
  <linearGradient id="sh-door" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="#9aa4b4"/></linearGradient>
  <linearGradient id="sh-door-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8c0cc"/><stop offset="1" stop-color="#d8dee8"/></linearGradient>
  <radialGradient id="sh-space" cx="0.3" cy="0.3" r="1"><stop offset="0" stop-color="#1a2a5a"/><stop offset="1" stop-color="#05070f"/></radialGradient>
  <pattern id="sh-sisal" width="8" height="4" patternUnits="userSpaceOnUse"><rect width="8" height="4" fill="#d8c08f"/><rect y="2.6" width="8" height="1.4" fill="#b89c68"/></pattern>
  <linearGradient id="room-bag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#18181c"/><stop offset="0.6" stop-color="#2e2e34"/><stop offset="1" stop-color="#16161a"/></linearGradient>
  <radialGradient id="sh-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#05070f" stop-opacity="0"/><stop offset="0.85" stop-color="#05070f" stop-opacity="0.45"/></radialGradient>`;
const out = `// GENERAT per tools/nau.js (no l'edites a mà: canvia l'escena allà i torna a executar-lo)
// Sales de la nau (acte 2) en perspectiva. Cada capa amb \`spot\` és un punt (go:sala = porta). Els \`slots\` de la sala de
// trofeus són els buits [x, y, mida] on js/td/ship.js posa les Matrícules d'Honor.
const SHIP_ART = ${JSON.stringify({ defs, rooms }, null, 0)};
`;
fs.writeFileSync(path.join(__dirname, "..", "js", "data", "ship-art.js"), out);
console.log(`js/data/ship-art.js: ${Object.keys(rooms).length} sales, ${Math.round(out.length / 1024)} KB`);
const pi = process.argv.indexOf("--preview");
if (pi > 0) { const rm = rooms[process.argv[pi + 1]]; fs.writeFileSync(process.argv[pi + 2], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs>${defs}</defs>${rm.layers.map(l => l.svg).join("")}</svg>`); }
