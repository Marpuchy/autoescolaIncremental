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
// (amb ids propis, sh-*: si es feren servir els de l'habitació, que està amagada, no es pintarien)
const BAG = habit.match(/const BAG = `([\s\S]*?)`;/)[1].replaceAll("url(#room-bag)", "url(#sh-bag)");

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
  // memo(planeta, fn): les capes que pinta fn són un record d'aquell planeta (ship.js només les mostra si en tens el Cor)
  const memo = (pl, fn) => { const n = layers.length; fn(); for (let i = n; i < layers.length; i++) layers[i].memo = pl; };
  add(shell(tint));
  build(add, extra, memo);
  add(`<rect x="-1600" y="-900" width="4800" height="2700" fill="url(#sh-vignette)" pointer-events="none"/>`);
  rooms[id] = { name, layers, ...extra };
}
const doorTo = (add, side, a0, a1, to, label, color) => { const d = door(side, a0, a1, color, false); add(d.svg, { spot: `go:${to}`, title: `Porta: ${label}`, hit: d.hit }); };
const doorLocked = (add, side, a0, a1) => { const d = door(side, a0, a1, "#e0514a", true); add(d.svg, { spot: "lock", title: "Porta tancada", hit: d.hit }); };
const SHIP_PLANT_NAMES = { carrasca: "Carrasca", pi: "Pi blanc", margallo: "Margalló", romer: "Romer", farigola: "Farigola", llentiscle: "Llentiscle", kelp: "Kelp gegant" };
const C = { control: "#4aa8ff", servidors: "#c89aff", hivernacle: "#3cc46a", trofeus: "#f2c200", cine: "#e0364a" };

// ---------------------------------------------------------------- sala de control
// el faristol amb el grimori de totes les criatures (→ ship.js obri el grimori de la nau). theme: el color de la sala
// (Informàtica, lila i cian, amb circuits; Botànica, verd i fusta, amb una fulla). Un llibre gros obert damunt d'un
// tauler inclinat: tapa que sobreïx, les dues piles de pàgines corbades, el gruix de les pàgines, la cinta i un brill
const LECTERN = {
  info: { wood: ["#2a2f45", "#20243a", "#3a4060"], metal: "#6a74a0", cover: "#5a2aa8", coverEdge: "#c89aff", page: "#eef0ff", ink: "#7a5ad8", glow: "#c89aff", ribbon: "#5ff0ff" },
  bota: { wood: ["#6b4a2a", "#5a3a1e", "#8a6038"], metal: "#a08048", cover: "#2f6a34", coverEdge: "#8ad06a", page: "#f6f0dc", ink: "#4a8a3e", glow: "#8ad06a", ribbon: "#e0a040" },
};
function lectern(add, x, z, k = 1, theme = "info") {
  const T = LECTERN[theme], W3 = { front: T.wood[0], side: T.wood[1], top: T.wood[2] };
  let l = shadow({ x0: x - 0.26 * k, x1: x + 0.26 * k, z0: z - 0.2 * k, z1: z + 0.2 * k }, 0.03, 0.3);
  // peu: una base esglaonada i una columna amb dues anelles
  l += box({ x0: x - 0.24 * k, x1: x + 0.24 * k, y0: 0, y1: 0.04, z0: z - 0.18 * k, z1: z + 0.18 * k }, W3);
  l += box({ x0: x - 0.15 * k, x1: x + 0.15 * k, y0: 0.04, y1: 0.08, z0: z - 0.11 * k, z1: z + 0.11 * k }, W3);
  l += box({ x0: x - 0.045 * k, x1: x + 0.045 * k, y0: 0.08, y1: 0.86 * k, z0: z - 0.045 * k, z1: z + 0.045 * k }, W3);
  for (const y of [0.2, 0.74]) l += box({ x0: x - 0.065 * k, x1: x + 0.065 * k, y0: y * k, y1: (y + 0.03) * k, z0: z - 0.065 * k, z1: z + 0.065 * k }, { front: T.metal, side: T.metal, top: T.metal });
  // tauler inclinat (cap a nosaltres) amb un llistó davant perquè el llibre no caiga
  const f0 = [x - 0.34 * k, 0.84 * k, z + 0.2 * k], f1 = [x + 0.34 * k, 0.84 * k, z + 0.2 * k], b1 = [x + 0.34 * k, 1.06 * k, z - 0.12 * k], b0 = [x - 0.34 * k, 1.06 * k, z - 0.12 * k];
  l += poly([f0, f1, b1, b0], `fill="${T.wood[2]}" stroke="${T.wood[1]}" stroke-width="2"`);
  l += poly([f0, f1, [f1[0], f1[1] - 0.04, f1[2]], [f0[0], f0[1] - 0.04, f0[2]]], `fill="${T.wood[0]}"`);
  // punt del tauler (u de 0 a 1 d'esquerra a dreta, v de 0 davant a 1 darrere), alçat `h` (cap amunt)
  const M = (u, v, h = 0) => { const a = f0.map((q, i) => q + (f1[i] - q) * u), b = b0.map((q, i) => q + (b1[i] - q) * u); const p = a.map((q, i) => q + (b[i] - q) * v); return [p[0], p[1] + h, p[2] - h * 0.4]; };
  // la tapa (sobreïx un poc per tots els costats)
  l += poly([M(0.04, 0.06, 0.01), M(0.96, 0.06, 0.01), M(0.96, 0.94, 0.01), M(0.04, 0.94, 0.01)], `fill="${T.cover}" stroke="${T.coverEdge}" stroke-width="2"`);
  // les dues piles de pàgines: la part de dalt corbada (més alta a la vora i baixa al llom), i el gruix de davant
  const curve = (u0, u1, v, lift) => Array.from({ length: 9 }, (_, i) => { const u = u0 + (u1 - u0) * i / 8, t = Math.abs((u - 0.5) / 0.44); return M(u, v, lift * (0.35 + 0.65 * Math.sin(Math.min(1, t) * Math.PI * 0.85))); });
  for (const [u0, u1] of [[0.07, 0.49], [0.51, 0.93]]) {
    const front = curve(u0, u1, 0.1, 0.05), back = curve(u0, u1, 0.9, 0.05);
    l += poly([...front.map((p, i) => [p[0], p[1] - 0.035 * (1 - Math.abs(i - 4) / 6), p[2]]), ...front.slice().reverse()], `fill="#d8d0bc"`); // gruix (davant)
    l += poly([...front, ...back.slice().reverse()], `fill="${T.page}" stroke="#bfb69c" stroke-width="1"`);
    for (const v of [0.3, 0.42, 0.54, 0.66, 0.78]) { const row = curve(u0 + 0.05, u1 - 0.05, v, 0.05); l += `<polyline points="${row.map(p => P(...p).map(r).join(",")).join(" ")}" fill="none" stroke="${T.ink}" stroke-width="1.3" opacity="0.55"/>`; }
  }
  // al llom, ombra; a la pàgina esquerra, el símbol (circuit o fulla)
  l += line(M(0.5, 0.1, 0.02), M(0.5, 0.9, 0.02), `stroke="#8a7f66" stroke-width="2"`);
  const [sx, sy] = P(...M(0.28, 0.55, 0.06)), sc = cam.scale(z) / 100 * k * 0.55;
  l += theme === "info" ? `<g transform="translate(${r(sx)} ${r(sy)}) scale(${sc.toFixed(3)})" opacity="0.8"><path d="M-8 4 H0 V-4 H8 M0 4 V8" stroke="${T.ink}" stroke-width="1.6" fill="none"/><circle cx="-8" cy="4" r="1.6" fill="${T.ink}"/><circle cx="8" cy="-4" r="1.6" fill="${T.ink}"/></g>`
    : `<g transform="translate(${r(sx)} ${r(sy)}) scale(${sc.toFixed(3)})" opacity="0.85"><path d="M0 8 C-8 2 -6 -6 0 -9 C6 -6 8 2 0 8 Z" fill="${T.ink}"/><path d="M0 8 V-7" stroke="#e8f0d8" stroke-width="0.8"/></g>`;
  // la cinta que penja per davant
  const [rx, ry] = P(...M(0.62, 0.1, 0.03));
  l += `<path d="M${r(rx)} ${r(ry)} q2 6 -1 ${r(sc * 22)} l3 3 l2 -4" fill="none" stroke="${T.ribbon}" stroke-width="${(2.2 * sc + 1).toFixed(1)}" stroke-linecap="round"/>`;
  // brill i guspires que suren
  const [gx, gy] = P(...M(0.5, 0.5, 0.08));
  l += `<ellipse cx="${r(gx)}" cy="${r(gy)}" rx="${r(cam.scale(z) * 0.34 * k)}" ry="${r(cam.scale(z) * 0.2 * k)}" fill="${T.glow}" opacity="0.16" class="sh-glow"/>`;
  l += [[-0.16, 0.2], [0.12, 0.28], [0.22, 0.14], [-0.05, 0.34]].map(([dx, dy], i) => { const [px, py] = P(x + dx * k, (1.08 + dy) * k, z); return `<circle cx="${r(px)}" cy="${r(py)}" r="${(1.5 + (i % 2)).toFixed(1)}" fill="${T.glow}" class="sh-spark" style="animation-delay:-${i * 0.6}s"/>`; }).join("");
  add(l, { spot: "grimori", title: "Grimori de la nau: totes les criatures de tots els mons", hit: bbox([[x - 0.34 * k, 0, z], [x + 0.34 * k, 1.2 * k, z]]) });
}
// la gata (la Guppy), dormint en un coixí redó (→ ronca si la toques)
function cat(add, x, z) {
  const cushion = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return P(x + Math.cos(a) * 0.42, 0.06, z + Math.sin(a) * 0.26).map(r).join(","); }).join(" ");
  add(`<polygon points="${cushion}" fill="#7a5ab8"/>` + figure(`<g transform="scale(1.7)"><g class="sh-cat">${GUPPY}</g><text class="sh-zz" x="-8" y="-24" font-size="10" font-weight="800" fill="#bfe4ff">z</text></g>`, x, 0.08, z),
    { spot: "cat", title: "La gata", hit: bbox([[x - 0.45, 0, z], [x + 0.45, 0.5, z]]) });
}
// les dues pantalles de l'ordinador (→ la sala d'estudi d'Informàtica de l'últim planeta)
function pcs(add, x0, y0, z) {
  let pc = "";
  for (const [dx, col] of [[0, "#3f7ad8"], [0.6, "#2a3a55"]]) {
    const x = x0 + dx, b = { x0: x, x1: x + 0.5, y0: y0 + 0.1, y1: y0 + 0.46, z0: z - 0.05, z1: z };
    pc += line([x + 0.25, y0, z - 0.02], [x + 0.25, y0 + 0.1, z - 0.02], `stroke="#2b2f35" stroke-width="6"`) + box(b, { front: "#16181c", side: "#101216", top: "#22262e" });
    pc += quad(face(b, "front"), 0.05, 0.08, 0.95, 0.92, `fill="${col}"`);
    pc += quad(face(b, "front"), 0.12, 0.25, 0.6, 0.32, `fill="#bfe4ff"`) + quad(face(b, "front"), 0.12, 0.45, 0.8, 0.52, `fill="#bfe4ff"`) + quad(face(b, "front"), 0.12, 0.65, 0.45, 0.72, `fill="#7fd49c"`);
  }
  add(pc, { spot: "pc", title: "Ordinador: la sala d'estudi d'Informàtica (de l'últim planeta)", hit: bbox([[x0 - 0.03, y0 + 0.08, z], [x0 + 1.13, y0 + 0.48, z]]) });
}
room("control", "Sala de control", C.control, (add) => {
  // finestral al fons: l'espai, amb el planeta on som
  let s = rect(-1.45, 0.85, 1.45, 2.25, `fill="#3a4250"`) + rect(-1.38, 0.92, 1.38, 2.18, `fill="url(#sh-space)"`);
  const [wx0, wy0] = P(-1.38, 2.18, BACK), [wx1, wy1] = P(1.38, 0.92, BACK);
  for (let i = 0; i < 40; i++) s += `<circle cx="${r(wx0 + ((i * 97) % 100) / 100 * (wx1 - wx0))}" cy="${r(wy0 + ((i * 53) % 100) / 100 * (wy1 - wy0))}" r="${(0.6 + (i % 3) * 0.5).toFixed(1)}" fill="#fff" opacity="${0.3 + (i % 5) * 0.12}"/>`;
  const [px, py] = P(0.55, 1.6, BACK);
  s += `<circle cx="${r(px)}" cy="${r(py)}" r="58" fill="#0a2a52"/><circle cx="${r(px)}" cy="${r(py)}" r="48" fill="#0f3d70"/><path d="M${r(px - 58)} ${r(py + 6)} q29 -14 58 0 t58 0" stroke="#4ad8ff" stroke-width="3" fill="none" opacity="0.6"/>`;
  for (const x of [-0.48, 0.48]) s += rect(x - 0.03, 0.92, x + 0.03, 2.18, `fill="#3a4250"`);
  s += rect(-1.38, 2.1, 1.38, 2.18, `fill="#f2c200" opacity="0.55" class="sh-sign"`); // franja groga: per ací s'ix
  add(s, { spot: "exit", title: "Finestral: eixir al mapa del sistema solar", hit: bbox([[-1.45, 0.85, BACK], [1.45, 2.25, BACK]]) }); // per la finestra, a l'espai
  // consola al llarg del fons, amb llumetes
  const k = { x0: -1.5, x1: 1.5, y0: 0, y1: 0.72, z0: BACK - 0.55, z1: BACK - 0.02 };
  let c = shadow(k, 0.04, 0.25) + box(k, { front: "#4b5361", side: "#3a4250", top: "#2b313b" });
  const top = face(k, "top");
  for (let i = 0; i < 14; i++) c += quad(top, 0.04 + i * 0.068, 0.25, 0.08 + i * 0.068, 0.38, `fill="${["#3cc46a", "#f2c200", "#4aa8ff", "#e0514a"][i % 4]}" class="sh-led" style="animation-delay:${(i * 0.37) % 2}s"`);
  c += quad(face(k, "front"), 0.05, 0.25, 0.95, 0.3, `fill="#2b313b"`);
  add(c, { also: "exit" }); // (la consola: com la finestra, el mapa)
  // cadira del capità, d'esquena, davant de la consola
  const cz = 2.3, cx = 0.1;
  let ch = shadow({ x0: cx - 0.3, x1: cx + 0.3, z0: cz - 0.3, z1: cz + 0.3 }, 0.02, 0.25);
  ch += box({ x0: cx - 0.03, x1: cx + 0.03, y0: 0, y1: 0.45, z0: cz - 0.03, z1: cz + 0.03 }, { front: "#9a9ea4" });
  ch += box({ x0: cx - 0.3, x1: cx + 0.3, y0: 0.45, y1: 0.55, z0: cz - 0.28, z1: cz + 0.22 }, { front: "#222428", side: "#1a1c20", top: "#2e3136" });
  ch += box({ x0: cx - 0.3, x1: cx + 0.3, y0: 0.55, y1: 1.25, z0: cz - 0.3, z1: cz - 0.22 }, { front: "#2e3a52", side: "#232c40", top: "#3a4a6a" });
  ch += quad(face({ x0: cx - 0.3, x1: cx + 0.3, y0: 0.55, y1: 1.25, z0: cz - 0.3, z1: cz - 0.22 }, "front"), 0.42, 0.1, 0.58, 0.9, `fill="#f2c200" opacity="0.7"`);
  add(ch);
  // la gata, dormint al costat de la cadira
  cat(add, -0.9, 1.3);
  // les dues portes: a l'esquerra, Botànica; a la dreta, Informàtica (i de totes dues, a la sala de trofeus). A cada sala,
  // la porta per on entres queda a l'altre costat: si hi vas per la dreta, en entrar la tens a l'esquerra
  doorTo(add, "l", 0.9, 1.9, "hivernacle", "hivernacle de Botànica", C.hivernacle);
  doorTo(add, "r", 1.72, 2.6, "cine", "el cine", C.cine); // (al fons; la d'Informàtica, un poc més avant)
  doorTo(add, "r", 0.5, 1.42, "servidors", "sala d'Informàtica", C.servidors);
});

// ---------------------------------------------------------------- sala d'Informàtica: un laboratori de hacker
// Terra fosc amb circuits que brillen (lila i cian), cables per les parets i una pantalla gran de codi al fons. Els
// ordinadors i el grimori hi són sempre; els records de cada planeta apareixen quan en tens el Cor (`memo`, ship.js):
// de la Terra, un rack del món 3 (la sala de servidors); de l'Abisme, un tros de cable submarí amb la fibra que brilla.
const lin = (pts, attrs) => `<polyline points="${pts.map(p => P(...p).map(r).join(",")).join(" ")}" fill="none" ${attrs}/>`;
room("servidors", "Sala d'Informàtica", C.servidors, (add, extra, memo) => {
  // el terra i les parets, foscos (tapen la xapa de la nau)
  let s = poly([[-W, 0, Z], [W, 0, Z], [W, 0, BACK], [-W, 0, BACK]], `fill="#10131c"`);
  s += poly([[-W, 0, Z], [-W, 0, BACK], [-W, H, BACK], [-W, H, Z]], `fill="#1a1d2a"`) + poly([[W, 0, Z], [W, 0, BACK], [W, H, BACK], [W, H, Z]], `fill="#1a1d2a"`);
  s += poly([[-W, 0, BACK], [W, 0, BACK], [W, H, BACK], [-W, H, BACK]], `fill="#161926"`) + poly([[-W, H, Z], [W, H, Z], [W, H, BACK], [-W, H, BACK]], `fill="#0d0f17"`);
  // panells de les parets (quadrícula fina)
  for (const y of [0.6, 1.2, 1.8]) s += lin([[-W, y, Z], [-W, y, BACK], [W, y, BACK], [W, y, Z]], `stroke="#262a3c" stroke-width="2"`);
  for (let z = -0.4; z < BACK; z += 0.75) s += lin([[-W, 0, z], [-W, H, z]], `stroke="#262a3c" stroke-width="2"`) + lin([[W, 0, z], [W, H, z]], `stroke="#262a3c" stroke-width="2"`);
  // els circuits del terra: pistes en angle recte amb nodes, que s'encenen a polsos
  const TR = [[[-1.7, -0.6], [-1.7, 0.6], [-1.1, 1.2], [-1.1, 2.6]], [[-0.25, -0.8], [-0.25, 1.0], [-0.6, 1.4], [-0.6, 2.8]], [[0.25, -0.8], [0.25, 0.9], [0.7, 1.35], [0.7, 2.8]],
    [[1.7, -0.6], [1.7, 0.4], [1.2, 0.9], [1.2, 2.5]], [[-1.1, 2.0], [-1.9, 2.0]], [[1.2, 1.7], [1.95, 1.7]], [[-0.6, 2.2], [0.7, 2.2]]];
  TR.forEach((t, i) => { const col = i % 2 ? "#5ff0ff" : "#c89aff", pts = t.map(([x, z]) => [x, 0.003, z]);
    s += lin(pts, `stroke="${col}" stroke-width="5" opacity="0.18"`) + lin(pts, `stroke="${col}" stroke-width="2" opacity="0.85" class="sh-led" style="animation-delay:-${(i * 0.43).toFixed(2)}s"`);
    for (const p of [pts[0], pts[pts.length - 1]]) { const [px, py] = P(...p); s += `<circle cx="${r(px)}" cy="${r(py)}" r="${r(cam.scale(p[2]) * 0.035)}" fill="#10131c" stroke="${col}" stroke-width="2"/>`; } });
  add(s);
  // feixos de cables per les parets (penjant entre suports) i pel sostre
  let cb = "";
  for (const [x, cols] of [[-W + 0.01, ["#c89aff", "#3a6a9a", "#5ff0ff"]], [W - 0.01, ["#5ff0ff", "#6a4a9a", "#c89aff"]]])
    cols.forEach((col, j) => { const y = 2.25 - j * 0.07; cb += lin(Array.from({ length: 25 }, (_, i) => { const z = -0.8 + i * 0.17, k = (i % 6) / 6; return [x, y - Math.sin(k * Math.PI) * 0.12, z]; }), `stroke="${col}" stroke-width="3" opacity="0.8"`); });
  for (const x of [-0.6, -0.3, 0.3, 0.6]) cb += line([x, H - 0.02, -0.5], [x, H - 0.02, BACK], `stroke="${x < 0 ? "#3a6a9a" : "#6a4a9a"}" stroke-width="3" opacity="0.7"`);
  add(cb);
  // la pantalla gran del fons, amb codi que corre
  let sc = rect(-0.9, 1.15, 0.9, 2.1, `fill="#2b313b"`) + rect(-0.85, 1.2, 0.85, 2.05, `fill="#06140e"`);
  for (let i = 0; i < 11; i++) { const w = [1.1, 0.7, 1.3, 0.5, 0.9, 1.2, 0.4, 1.0, 0.8, 1.25, 0.6][i]; sc += rect(-0.78 + (i % 3) * 0.08, 1.96 - i * 0.07, -0.78 + (i % 3) * 0.08 + w, 1.99 - i * 0.07, `fill="${i % 4 === 2 ? "#c89aff" : "#3cff8a"}" opacity="0.75" class="sh-led" style="animation-delay:-${(i * 0.3).toFixed(1)}s"`); }
  sc += rect(-0.85, 1.2, 0.85, 2.05, `fill="#3cff8a" opacity="0.05"`);
  add(sc, { also: "pc" }); // (la pantalla gran i la taula també són l'ordinador)
  // al fons, al mig, la taula amb els dos ordinadors
  const t = { x0: -0.65, x1: 0.65, y0: 0.72, y1: 0.78, z0: BACK - 0.6, z1: BACK - 0.1 };
  add(shadow(t, 0.03, 0.2) + box({ x0: -0.6, x1: -0.55, y0: 0, y1: 0.72, z0: BACK - 0.55, z1: BACK - 0.5 }, METAL) + box({ x0: 0.55, x1: 0.6, y0: 0, y1: 0.72, z0: BACK - 0.55, z1: BACK - 0.5 }, METAL) + box(t, { front: "#2b313b", side: "#20242c", top: "#3a4250" }), { also: "pc" });
  pcs(add, -0.58, 0.78, BACK - 0.3);
  // ---- records
  // la Terra: un rack del món 3, amb les llumetes, al fons a l'esquerra (es pot tocar)
  memo("terra", () => {
    const b = { x0: -1.75, x1: -1.05, y0: 0, y1: 2.0, z0: BACK - 0.6, z1: BACK - 0.02 };
    let s = shadow(b, 0.03, 0.25) + box(b, { front: "#20242c", side: "#1a1d24", top: "#2b313b" });
    const f = face(b, "front");
    for (let i = 0; i < 9; i++) { s += quad(f, 0.06, 0.06 + i * 0.1, 0.94, 0.13 + i * 0.1, `fill="#2b313b"`);
      for (let j = 0; j < 5; j++) s += quad(f, 0.1 + j * 0.06, 0.08 + i * 0.1, 0.13 + j * 0.06, 0.11 + i * 0.1, `fill="${["#3cc46a", "#4aa8ff", "#3cc46a", "#f2c200", "#c89aff"][(i + j) % 5]}" class="sh-led" style="animation-delay:${((i * 7 + j * 3) % 13) / 6}s"`);
      s += quad(f, 0.55, 0.085 + i * 0.1, 0.9, 0.1 + i * 0.1, `fill="#141820"`); }
    s += quad(f, 0.2, 0.935, 0.8, 0.98, `fill="#3cc46a" opacity="0.9"`); // placa verda: de la Terra
    add(s, { spot: "memo:rack", title: "Record de la Terra: un rack del món 3", hit: bbox([[b.x0, 0, b.z0], [b.x1, 2.0, b.z0]]) });
  });
  // l'Abisme: un tros de cable submarí, de través damunt de dos suports al fons a la dreta, tallat per l'extrem que mira
  // al passadís: es veuen les capes (acer, coure, gel) i, al mig, les fibres que brillen
  memo("abisme", () => {
    const y = 0.62, z = 2.75, x0 = 0.85, x1 = 1.85, R = 0.16;
    let s = shadow({ x0, x1, z0: z - R, z1: z + R }, 0.03, 0.3);
    for (const x of [x0 + 0.2, x1 - 0.2]) s += box({ x0: x - 0.06, x1: x + 0.06, y0: 0, y1: y - R + 0.03, z0: z - 0.16, z1: z + 0.16 }, { front: "#3a4250", side: "#2b313b", top: "#4b5361" });
    s += poly([[x0, y + R, z], [x1, y + R, z], [x1, y - R, z], [x0, y - R, z]], `fill="#363c4a" stroke="#14161c" stroke-width="2"`); // el cos
    s += poly([[x0, y + R * 0.75, z], [x1, y + R * 0.75, z], [x1, y + R * 0.45, z], [x0, y + R * 0.45, z]], `fill="#3a3f4a" opacity="0.8"`); // brill
    for (let i = 1; i < 9; i++) { const x = x0 + i * (x1 - x0) / 9; s += line([x, y + R, z], [x + 0.07, y - R, z], `stroke="#22262e" stroke-width="3"`); } // l'armadura, en espiral
    // la tallada: un oval (el veiem de biaix) amb les capes
    const [cx, cy] = P(x0, y, z), ry = cam.scale(z) * R, rx = ry * 0.62;
    const ring = (k, fill, extra = "") => `<ellipse rx="${r(rx * k)}" ry="${r(ry * k)}" fill="${fill}" ${extra}/>`;
    s += `<g transform="translate(${r(cx)} ${r(cy)})">${ring(1, "#6b7480")}${ring(0.8, "#c07a3a")}${ring(0.62, "#e8d870", 'opacity="0.85"')}${ring(0.44, "#0a1a2a")}
      ${[[0, 0], [-0.2, -0.18], [0.2, -0.14], [-0.18, 0.18], [0.18, 0.2], [0, -0.3], [0, 0.3]].map(([dx, dy], i) => `<circle cx="${r(dx * rx)}" cy="${r(dy * ry)}" r="${(ry * 0.06 + 0.8).toFixed(1)}" fill="#5ff0ff" class="sh-led" style="animation-delay:-${i * 0.25}s"/>`).join("")}
      ${ring(0.5, "#5ff0ff", 'opacity="0.2" class="sh-glow"')}
      ${[[-1, 0.9], [-0.6, 1.3], [-1.3, 0.3]].map(([dx, dy], i) => `<path d="M0 0 q${r(dx * rx * 1.5)} ${r(-dy * ry)} ${r(dx * rx * 2.6)} ${r(-dy * ry * 0.2)}" stroke="#5ff0ff" stroke-width="2" fill="none" opacity="0.85" class="sh-led" style="animation-delay:-${i * 0.5}s"/>`).join("")}</g>`;
    s += quad(face({ x0: x1 - 0.26, x1: x1 - 0.14, y0: 0, y1: y - R + 0.03, z0: z - 0.16, z1: z + 0.16 }, "front"), 0.1, 0.5, 0.9, 0.75, `fill="#4ad8ff" opacity="0.9"`); // placa blava: de l'Abisme
    add(s, { spot: "memo:cable", title: "Record de l'Abisme: un tros de cable submarí", hit: bbox([[x0 - 0.1, 0, z], [x1, y + R, z]]) });
  });
  // la Metròpoli: un rètol de neó rescatat, penjat a la paret del fons damunt del cable (la B fa pampallugues, com allà)
  memo("metropoli", () => {
    const [cx, cy] = P(1.41, 1.7, BACK), k = (cam.scale(BACK) / 158).toFixed(4), T = [["O", -48], ["B", -25], ["E", -3], ["R", 20], ["T", 43]];
    const cel = `<path d="M-52 28 C-34 14 -20 40 0 26 S36 14 52 28" fill="none"`;
    add(`<g transform="translate(${r(cx)} ${r(cy)}) scale(${k})"><path d="M-40 -34 V-58 M40 -34 V-58 M66 8 q14 30 4 86" stroke="#0a0c12" stroke-width="3" fill="none"/><rect x="-70" y="-34" width="140" height="74" rx="10" fill="#0c0e18" stroke="#3a4250" stroke-width="3"/><rect class="sh-glow" x="-76" y="-40" width="152" height="86" rx="16" fill="#ff4ad8" opacity="0.18"/><rect x="-63" y="-27" width="126" height="60" rx="7" fill="none" stroke="#5ff0ff" stroke-width="2.6"/>
      ${T.map(([l, x], i) => `<g${i === 1 ? ' class="sh-led"' : ""}><text x="${x}" y="9" text-anchor="middle" font-size="31" font-weight="900" font-family="system-ui" fill="none" stroke="#ff4ad8" stroke-width="5" opacity="0.45">${l}</text><text x="${x}" y="9" text-anchor="middle" font-size="31" font-weight="900" font-family="system-ui" fill="#ffd8f6" stroke="#ff4ad8" stroke-width="1.4">${l}</text></g>`).join("")}
      ${cel} stroke="#ffd23f" stroke-width="6" opacity="0.35"/>${cel} stroke="#fff0b0" stroke-width="2.4"/></g>`,
      { spot: "memo:neo", title: "Record de la Metròpoli: un rètol de neó", hit: bbox([[0.94, 1.42, BACK], [1.88, 1.96, BACK]]) });
  });
  lectern(add, -1.0, 1.3, 1, "info"); // el grimori, al passadís (davant dels records)
  doorTo(add, "l", 0.9, 1.9, "control", "sala de control", C.control);
  doorTo(add, "r", 0.9, 1.9, "trofeus", "sala de trofeus", C.trofeus);
  // la Glacera: una bobina de l'arxiu polar, gebrada, damunt de la seua caixa (davant a l'esquerra, per damunt de tot)
  memo("glacera", () => {
    const x = -1.1, z = 0.3, c = { x0: x - 0.2, x1: x + 0.2, y0: 0, y1: 0.17, z0: z - 0.13, z1: z + 0.13 }, f = face(c, "front");
    add(shadow(c, 0.03, 0.35) + box(c, { front: "#3d5f7c", side: "#2c4860", top: "#dff4ff" }) + quad(f, 0.08, 0.16, 0.92, 0.84, `fill="none" stroke="#7fb8d8" stroke-width="3"`) + quad(f, 0.3, 0.36, 0.7, 0.66, `fill="#7fe8ff"`)
      + figure(`<g transform="scale(0.62)"><g transform="translate(0 -31)"><circle r="32" fill="#c84a3a" stroke="#4a1a14" stroke-width="2.4"/><circle r="26" fill="none" stroke="#e8786a" stroke-width="2"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="14s" repeatCount="indefinite"/>${[0, 120, 240].map(a => `<circle transform="rotate(${a}) translate(0 -16)" r="7.6" fill="#141c2a" stroke="#4a1a14" stroke-width="1.6"/>`).join("")}</g><circle r="5" fill="#dfe8f2" stroke="#4a1a14" stroke-width="1.6"/>
        <path d="M28 14 q14 10 10 18 q-6 8 -18 0" stroke="#2a1c14" stroke-width="3" fill="none"/><path d="M-31 -9 A32 32 0 0 1 25 -20 L20 -13 L15 -19 L9 -12 L2 -20 L-5 -13 L-12 -18 L-18 -9 L-24 -13 Z" fill="#f2fbff" stroke="#a8d8ee" stroke-width="1.4" stroke-linejoin="round"/></g><path d="M-24 1 l5 -8 l4 8 Z M14 1 l4 -10 l6 10 Z" fill="#c8f0ff" stroke="#7fb8d8" stroke-width="1"/></g>`, x, 0.17, z),
      { spot: "memo:bobina", title: "Record de la Glacera: una bobina de l'arxiu polar", hit: bbox([[x - 0.22, 0, z], [x + 0.24, 0.58, z]]) });
  });
});

// ---------------------------------------------------------------- hivernacle
// Plantes de veritat que es poden tocar (ship.js mostra la seua fitxa: SHIP_PLANTS): espècies de la serra (les de Forestal)
// i, en un tanc d'aigua, el kelp de l'Abisme. Cada una dibuixada en centímetres i escalada per la profunditat.
const PLANTS = {
  carrasca: `<path d="M0 0 C-3 -30 5 -60 0 -95 M0 -60 C-18 -70 -26 -80 -30 -92 M2 -72 C18 -78 26 -88 28 -100" stroke="#6a6a62" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g class="sh-leaf">${[[-34, -100, 24], [0, -122, 32], [32, -110, 26], [-14, -142, 24], [18, -142, 22], [-40, -124, 18], [40, -130, 18]].map(([x, y, rr], i) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${["#2f6b3a", "#3a7a42", "#4a8a4e"][i % 3]}"/>`).join("")}
    ${[[-30, -96], [20, -106], [-6, -130], [34, -124]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="3" ry="4.5" fill="#8a5a2a"/><path d="M-3.4 -3 h6.8 v-2 h-6.8 Z" fill="#6a4a2a"/></g>`).join("")}</g>`,
  pi: `<path d="M0 0 V-150" stroke="#7a5a3a" stroke-width="7" stroke-linecap="round"/><path d="M0 -60 l-30 -16 M0 -90 l26 -18 M0 -120 l-22 -14" stroke="#7a5a3a" stroke-width="4" stroke-linecap="round"/>
    <g class="sh-leaf">${[[-32, -80, 22, 12], [28, -112, 24, 12], [-24, -132, 20, 11], [0, -156, 26, 14], [10, -96, 18, 10]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#4a7a3a"/><path d="M${x - rx} ${y} h${rx * 2} M${x - rx + 4} ${y - 4} h${rx * 2 - 8}" stroke="#6a9a4a" stroke-width="1.4"/>`).join("")}
    <g transform="translate(16 -84)"><ellipse rx="5" ry="8" fill="#a8743a"/><path d="M-5 -2 h10 M-4 3 h8" stroke="#7a5a2a" stroke-width="1.2"/></g></g>`,
  margallo: `<path d="M0 0 V-22" stroke="#7a6a4a" stroke-width="9"/><g class="sh-leaf">${[-70, -40, -12, 12, 40, 70].map(a => `<g transform="translate(0 -22) rotate(${a})"><path d="M0 0 V-34" stroke="#4a7a3a" stroke-width="2"/>${[-26, -13, 0, 13, 26].map(f => `<path d="M0 -32 l${f * 0.6} -22" stroke="#5a9a4a" stroke-width="4" stroke-linecap="round"/>`).join("")}</g>`).join("")}</g>`,
  romer: `<g class="sh-leaf">${[-14, -7, 0, 7, 14].map((x, i) => `<path d="M${x} 0 q${x * 0.4} -24 ${x * 0.6} -${42 + (i % 2) * 8}" stroke="#4a6a3a" stroke-width="2.4" fill="none"/>${[10, 20, 30].map(h => `<path d="M${x + x * 0.2} -${h} l-4 -3 M${x + x * 0.2} -${h} l4 -3" stroke="#6a8a5a" stroke-width="1.6"/>`).join("")}<circle cx="${x * 1.6}" cy="-${44 + (i % 2) * 8}" r="2.6" fill="#8aa8ff"/>`).join("")}</g>`,
  farigola: `<g class="sh-leaf"><ellipse cx="0" cy="-8" rx="20" ry="10" fill="#6a8a5a"/><ellipse cx="-6" cy="-12" rx="12" ry="7" fill="#7a9a6a"/>${[[-14, -14], [-4, -18], [6, -16], [14, -10], [0, -10], [-10, -6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#e8a8d8"/>`).join("")}</g>`,
  llentiscle: `<g class="sh-leaf"><path d="M0 0 q-4 -20 -16 -34 M0 0 q4 -22 14 -36 M0 0 V-40" stroke="#6a5a3a" stroke-width="3" fill="none"/>${[[-16, -34], [14, -36], [0, -40], [-8, -22], [8, -24]].map(([x, y]) => `<ellipse cx="${x - 5}" cy="${y}" rx="6" ry="3" fill="#2f6b3a"/><ellipse cx="${x + 5}" cy="${y}" rx="6" ry="3" fill="#3a7a42"/><circle cx="${x}" cy="${y + 5}" r="2.4" fill="#d83a3a"/>`).join("")}</g>`,
  kelp: `<g class="sh-kelp">${[-18, 0, 18].map((x, i) => `<path d="M${x} 0 C${x - 14} -40 ${x + 14} -80 ${x - 6} -${130 + i * 10}" stroke="#8a6a2a" stroke-width="3" fill="none"/>${[30, 60, 90, 115].map((h, j) => `<ellipse cx="${x + (j % 2 ? 10 : -10)}" cy="-${h + i * 4}" rx="9" ry="4" fill="#b8902a" transform="rotate(${j % 2 ? 30 : -30} ${x + (j % 2 ? 10 : -10)} -${h + i * 4})"/><circle cx="${x}" cy="-${h + i * 4 - 6}" r="2.6" fill="#d8b04a"/>`).join("")}`).join("")}</g>`,
};
// l'hivernacle de Botànica: un racó de bosc dins de la nau. Terra de terra amb molsa i pedres, parets de roca amb heura
// i molsa, i una claraboia. Només les portes són de la nau. Les plantes (es poden tocar) són records de cada planeta
// i apareixen quan en tens el Cor (`memo`): de la Terra, les de la serra; de l'Abisme, el tanc del kelp. Hi ha lloc per a més.
const rnd = (i, k = 1) => (Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + (Math.sin(i * 12.9898 + k * 78.233) < 0 ? 1 : 0);
const blob = (x, y, z, rx, rz, n, seed, attrs) => poly(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 0.8 + rnd(i, seed) * 0.35; return [x + Math.cos(a) * rx * k, y, z + Math.sin(a) * rz * k]; }), attrs);
const wallBlob = (side, y, z, ry, rz, n, seed, attrs) => { const xw = side === "r" ? W - 0.002 : side === "l" ? -W + 0.002 : null;
  return poly(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 0.75 + rnd(i, seed) * 0.4; return xw != null ? [xw, y + Math.sin(a) * ry * k, z + Math.cos(a) * rz * k] : [z + Math.cos(a) * rz * k, y + Math.sin(a) * ry * k, BACK - 0.002]; }), attrs); };
room("hivernacle", "Hivernacle de Botànica", C.hivernacle, (add, extra, memo) => {
  // les parets: roca, amb pedres que sobreïxen, vetes de molsa i heura que penja
  let s = poly([[-W, 0, Z], [-W, 0, BACK], [-W, H, BACK], [-W, H, Z]], `fill="#6a5f52"`) + poly([[W, 0, Z], [W, 0, BACK], [W, H, BACK], [W, H, Z]], `fill="#6a5f52"`);
  s += poly([[-W, 0, BACK], [W, 0, BACK], [W, H, BACK], [-W, H, BACK]], `fill="#7a6e60"`) + poly([[-W, H, Z], [W, H, Z], [W, H, BACK], [-W, H, BACK]], `fill="#3e362e"`);
  for (let i = 0; i < 26; i++) { const side = ["l", "r", "b"][i % 3], y = 0.2 + rnd(i, 2) * 2.1, z = side === "b" ? -1.8 + rnd(i, 3) * 3.6 : -0.6 + rnd(i, 3) * 3.9, rr = 0.14 + rnd(i, 4) * 0.2;
    s += wallBlob(side, y, z, rr * 0.8, rr, 9, i, `fill="${["#7d7062", "#5a5046", "#8a7d6c", "#665a4c"][i % 4]}" stroke="#4a4238" stroke-width="1.5"`); }
  for (let i = 0; i < 14; i++) { const side = ["l", "r", "b"][i % 3], y = rnd(i, 5) < 0.5 ? 0.25 + rnd(i, 6) * 0.5 : 1.4 + rnd(i, 6) * 0.9, z = side === "b" ? -1.7 + rnd(i, 7) * 3.4 : -0.4 + rnd(i, 7) * 3.6;
    s += wallBlob(side, y, z, 0.12 + rnd(i, 8) * 0.12, 0.25 + rnd(i, 9) * 0.3, 10, i + 40, `fill="${["#4a7a3a", "#3a6a34", "#5a8a42"][i % 3]}" opacity="0.9"`); }
  // la claraboia del sostre: llum de dia que cau en un raig
  s += poly([[-0.7, H - 0.001, 0.9], [0.7, H - 0.001, 0.9], [0.7, H - 0.001, 2.2], [-0.7, H - 0.001, 2.2]], `fill="#cfe8ff" stroke="#4b5361" stroke-width="5"`);
  s += line([0, H - 0.002, 0.9], [0, H - 0.002, 2.2], `stroke="#4b5361" stroke-width="3"`);
  // el terra: terra marró, amb clapes de molsa, herba i un camí de lloses al mig
  s += poly([[-W, 0, Z], [W, 0, Z], [W, 0, BACK], [-W, 0, BACK]], `fill="#5a4630"`);
  for (let i = 0; i < 16; i++) s += blob(-1.8 + rnd(i, 10) * 3.6, 0.002, -0.4 + rnd(i, 11) * 3.6, 0.25 + rnd(i, 12) * 0.35, 0.18 + rnd(i, 13) * 0.25, 14, i, `fill="${["#3f6e30", "#4a7a3a", "#36602c", "#557f3c"][i % 4]}"`);
  for (let z = -0.5, i = 0; z < BACK - 0.3; z += 0.42, i++) s += blob((i % 2 ? 0.06 : -0.06), 0.004, z, 0.17, 0.12, 9, i + 70, `fill="#a89c88" stroke="#6a5f52" stroke-width="1.5"`);
  for (let i = 0; i < 40; i++) { const x = -1.9 + rnd(i, 14) * 3.8, z = -0.5 + rnd(i, 15) * 3.8; if (Math.abs(x) < 0.3) continue; const [px, py] = P(x, 0, z), k = cam.scale(z) / 100;
    s += `<path d="M${r(px)} ${r(py)} l${r(-3 * k)} ${r(-9 * k)} M${r(px)} ${r(py)} l${r(1 * k)} ${r(-12 * k)} M${r(px)} ${r(py)} l${r(4 * k)} ${r(-8 * k)}" stroke="#6aa04a" stroke-width="${(1.4 * k + 0.4).toFixed(1)}"/>`; }
  s += poly([[-0.7, 0.003, 0.9], [0.7, 0.003, 0.9], [1.0, 0.003, 2.5], [-1.0, 0.003, 2.5]], `fill="#fff6c8" opacity="0.08"`); // la llum de la claraboia, a terra
  add(s);
  // pedres grans per terra (unes poques)
  let st = "";
  for (const [x, z, w, h] of [[-1.75, 0.2, 0.35, 0.22], [1.7, 0.4, 0.3, 0.18], [-0.35, 2.9, 0.25, 0.14], [1.75, 1.95, 0.22, 0.12]]) {
    st += shadow({ x0: x - w / 2, x1: x + w / 2, z0: z - w / 3, z1: z + w / 3 }, 0.03, 0.3);
    const [px, py] = P(x, 0, z), sc = cam.scale(z);
    st += `<path d="M${r(px - sc * w / 2)} ${r(py)} q${r(sc * w * 0.05)} ${r(-sc * h * 1.2)} ${r(sc * w * 0.45)} ${r(-sc * h)} q${r(sc * w * 0.35)} ${r(-sc * h * 0.1)} ${r(sc * w * 0.55)} ${r(sc * h)} Z" fill="#8a7d6c" stroke="#5a5046" stroke-width="2"/>`;
    st += `<path d="M${r(px - sc * w * 0.3)} ${r(py - sc * h * 0.85)} q${r(sc * w * 0.25)} ${r(-sc * h * 0.3)} ${r(sc * w * 0.5)} ${r(-sc * h * 0.05)}" stroke="#5a8a42" stroke-width="${r(sc * 0.05)}" fill="none" stroke-linecap="round"/>`; // molsa per damunt
  }
  add(st);
  // l'heura que penja del sostre: fixada dalt, creix i s'encongix (la tija es dibuixa i es desdibuixa amb
  // stroke-dashoffset, .sh-vine); les fulles de dalt queden sempre i les de baix ixen i se'n van quan hi arriba la punta
  let iv = "";
  for (let i = 0; i < 9; i++) { const side = i % 2 ? "r" : "l", xw = side === "r" ? W - 0.02 : -W + 0.02, z = -0.3 + i * 0.42, len = 0.5 + rnd(i, 20) * 0.8, d = (rnd(i, 21) * 7).toFixed(1);
    const pts = Array.from({ length: 13 }, (_, j) => [xw, H - j * len / 12, z + Math.sin(j * 0.9) * 0.06]);
    iv += `<polyline points="${pts.map(p => P(...p).map(r).join(",")).join(" ")}" pathLength="1" class="sh-vine" style="animation-delay:-${d}s" fill="none" stroke="#3a6a34" stroke-width="2" stroke-linecap="round"/>`;
    for (let j = 2; j < 13; j += 2) { const [px, py] = P(...pts[j]), k = cam.scale(z) / 100, f = j / 12, n = f <= 0.45 ? 0 : Math.min(4, Math.ceil((f - 0.45) / 0.1375));
      iv += `<ellipse cx="${r(px + (j % 4 ? 4 : -4) * k)}" cy="${r(py)}" rx="${r(5 * k)}" ry="${r(3 * k)}" fill="${j % 4 ? "#4a8a3e" : "#5a9a4a"}"${n ? ` class="sh-vleaf${n}" style="animation-delay:-${d}s"` : ""}/>`; } }
  add(iv);
  doorTo(add, "b", -0.5, 0.5, "trofeus", "sala de trofeus", C.trofeus);
  doorTo(add, "r", 0.9, 1.9, "control", "sala de control", C.control); // abans de les plantes: el margalló hi queda davant
  // les plantes, a terra damunt d'un monticle de molsa
  const mound = (x, z, w) => shadow({ x0: x - w / 2, x1: x + w / 2, z0: z - w / 3, z1: z + w / 3 }, 0.03, 0.25) + blob(x, 0.01, z, w / 2, w / 3, 12, Math.round(x * 10 + z * 7), `fill="#3f6e30" stroke="#2f5a26" stroke-width="1.5"`);
  const plant = (id, x, z, k = 1) => add(mound(x, z, 0.45 * k) + figure(`<g transform="scale(${k})">${PLANTS[id]}</g>`, x, 0.02, z), { spot: `plant:${id}`, title: SHIP_PLANT_NAMES[id], hit: bbox([[x - 0.25 * k, 0, z], [x + 0.25 * k, 0.5 * k, z]]) });
  // la Terra: les plantes de la serra, repartides (la carrasca al fons a l'esquerra, el margalló al fons a la
  // dreta i les mates al davant a l'esquerra)
  memo("terra", () => {
    plant("carrasca", -1.15, 2.95, 1.25);
    plant("llentiscle", -1.5, 1.35, 1.3);
    plant("romer", -1.55, 0.55, 1.5);
    plant("farigola", -1.0, 0.05, 1.5);
  });
  // l'Abisme: el tanc del kelp, al fons a la dreta, darrere de la motxilla (aigua blava i bambolles)
  memo("abisme", () => {
    const tk = { x0: 0.95, x1: 1.6, y0: 0, y1: 1.9, z0: BACK - 0.7, z1: BACK - 0.1 };
    add(shadow(tk, 0.04, 0.25) + box({ ...tk, y1: 0.25 }, { front: "#3a4250", side: "#2b313b", top: "#4b5361" }) + box({ ...tk, y0: 0.25, y1: 1.85 }, { front: "#0f3d70", side: "#0a2a52", top: "#4ad8ff" }, `opacity="0.75"`)
      + box({ ...tk, y0: 1.85 }, { front: "#3a4250", side: "#2b313b", top: "#4b5361" }));
    add(figure(`<g transform="scale(1.05)">${PLANTS.kelp}</g>${[[-10, -40], [8, -80], [-4, -120], [12, -150]].map(([x, y], i) => `<circle class="tdsp-bub" cx="${x}" cy="${y}" r="${3 + i % 2}" fill="none" stroke="#bfefff" stroke-width="1.4"/>`).join("")}`, 1.27, 0.25, BACK - 0.4),
      { spot: "plant:kelp", title: SHIP_PLANT_NAMES.kelp, hit: bbox([[0.95, 0.25, BACK - 0.4], [1.6, 1.85, BACK - 0.4]]) });
  });
  memo("terra", () => plant("margallo", 1.55, 2.2, 1.2)); // el margalló, davant del tanc i de la porta
  // la Metròpoli: un hort dins d'una caixa de repartiment; la Glacera: un fanal amb un tros d'aurora, penjat del sostre
  memo("metropoli", () => {
    const x = 1.2, z = 0.55, c = { x0: x - 0.32, x1: x + 0.32, y0: 0, y1: 0.24, z0: z - 0.2, z1: z + 0.2 }, f = face(c, "front");
    const mata = (dx, g) => `<g transform="translate(${dx} 2)"><g class="sh-leaf">${g}</g></g>`, tija = (h, fu) => `<path d="M0 0 V-${h}" stroke="#3f7a34" stroke-width="2.6"/>${fu}`;
    add(shadow(c, 0.04, 0.35) + box(c, { front: "#c98f56", side: "#a87340", top: "#4a3320" }) + quad(f, 0, 0.42, 1, 0.54, `fill="#e8cfa0" opacity="0.85"`) + quad(f, 0.68, 0.1, 0.94, 0.36, `fill="#fff6dc"`) + quad(f, 0.72, 0.16, 0.86, 0.2, `fill="#6a4a2a"`) + quad(f, 0.72, 0.25, 0.9, 0.29, `fill="#6a4a2a"`) + quad(f, 0.08, 0.66, 0.4, 0.9, `fill="#ff4ad8" opacity="0.85"`) + quad(f, 0.13, 0.75, 0.35, 0.81, `fill="#fff"`)
      + figure(`${mata(-22, tija(40, `<path d="M0 -12 q-14 -3 -15 -13 q12 -1 15 9 M0 -20 q13 -4 14 -14 q-12 0 -14 10 M0 -31 q-11 -3 -12 -12 q10 0 12 9" fill="#5fae4a" stroke="#2f6a2a" stroke-width="1.2"/><circle cx="-9" cy="-11" r="5.4" fill="#e8402a"/><circle cx="9" cy="-19" r="5.4" fill="#e8402a"/><circle cx="-6" cy="-34" r="4.4" fill="#ffb03a"/>`))}
        ${mata(1, `<path d="M0 0 C-19 -4 -20 -19 -10 -22 C-9 -31 9 -31 10 -22 C20 -19 19 -4 0 0 Z" fill="#8fd06a" stroke="#3f7a34" stroke-width="1.6"/><path d="M0 -2 V-22 M-1 -10 l-8 -6 M1 -12 l8 -6" stroke="#d6f5b0" stroke-width="1.8" fill="none"/>`)}
        ${mata(23, tija(34, `<path d="M0 -8 q-12 -2 -13 -11 q11 0 13 8 M0 -13 q11 -2 12 -11 q-10 0 -12 8" fill="#4f9a48" stroke="#2f6a2a" stroke-width="1.2"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse transform="translate(0 -38) rotate(${a}) translate(0 -6)" rx="3.6" ry="5.6" fill="#ff8ae8" stroke="#a83a8a" stroke-width="0.8"/>`).join("")}<circle cy="-38" r="3.6" fill="#ffd23f"/>`))}`, x, 0.23, z),
      { spot: "memo:hort", title: "Record de la Metròpoli: un hort en una caixa de repartiment", hit: bbox([[x - 0.36, 0, z], [x + 0.36, 0.8, z]]) });
  });
  memo("glacera", () => {
    const x = -1.12, z = 1.75, id = "sh-aur";
    add(line([x, H, z], [x, 2.02, z], `stroke="#2a221a" stroke-width="3"`) + figure(`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#7a5cff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#4af0b8"/><stop offset="1" stop-color="#4af0b8" stop-opacity="0.1"/></linearGradient></defs>
      <radialGradient id="sh-aur2"><stop stop-color="#5affc8" stop-opacity="0.5"/><stop offset="1" stop-color="#5affc8" stop-opacity="0"/></radialGradient><circle cy="-24" r="62" fill="url(#sh-aur2)"/><path d="M0 -62 a6 6 0 1 1 0.1 0" fill="none" stroke="#c98a2a" stroke-width="3"/><path d="M-20 -48 L-9 -60 H9 L20 -48 Z" fill="#c98a2a" stroke="#4a3010" stroke-width="2" stroke-linejoin="round"/><path d="M-18 -48 H18 L21 -6 H-21 Z" fill="#0c1c3a" stroke="#4a3010" stroke-width="2"/>
      <path d="M-16 -36 Q-9 -46 -3 -37 T9 -38 T16 -36 L17 -14 Q10 -22 4 -13 T-8 -14 T-17 -13 Z" fill="url(#${id})"/>${[[-10, -42], [8, -43], [13, -28], [-12, -20]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.2" fill="#fff"/>`).join("")}<path d="M-6 -48 L-7 -6 M6 -48 L7 -6" stroke="#c98a2a" stroke-width="2"/><path d="M-23 -6 H23 L19 3 H-19 Z" fill="#c98a2a" stroke="#4a3010" stroke-width="2" stroke-linejoin="round"/><path d="M-20 -48 L-9 -60 H9 L20 -48 q-6 5 -10 1 q-5 6 -10 0 q-5 6 -10 0 q-5 4 -10 -1 Z" fill="#f2fbff" stroke="#a8d8ee" stroke-width="1"/>`, x, 1.4, z),
      { spot: "memo:fanal", title: "Record de la Glacera: un fanal amb un tros d'aurora", hit: bbox([[x - 0.25, 1.36, z], [x + 0.25, 2.1, z]]) });
  });
  // la motxilla (→ la sala de Forestal de l'últim planeta), a terra, amb molsa que se la menja per baix
  const MOSS = `<g transform="scale(1.15)">${[[-12, -1, 7, 4], [-4, -2, 8, 5], [6, -1, 8, 4.5], [13, 0, 5, 3], [-8, -6, 5, 3.4], [4, -7, 6, 3.6], [10, -5, 4, 3]].map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${["#3a7a3a", "#4a8a3e", "#2f6a34"][i % 3]}"/>`).join("")}
    ${[[-10, -8], [-2, -12], [8, -10], [12, -6], [-6, -16]].map(([x, y]) => `<path d="M${x} ${y + 6} q-2 -4 0 -${6 + (x % 3)}" stroke="#5aa04a" stroke-width="1.6" fill="none"/><circle cx="${x}" cy="${y - 1}" r="1.4" fill="#8ad06a"/>`).join("")}</g>`;
  const [bx, bz] = [0.75, 1.5];
  add(`<ellipse cx="${r(P(bx, 0, bz)[0])}" cy="${r(P(bx, 0, bz)[1])}" rx="${r(cam.scale(bz) * 0.3)}" ry="${r(cam.scale(bz) * 0.07)}" fill="#3cc46a" opacity="0.22"/>`
    + figure(`<g transform="scale(1.3)">${BAG}${MOSS}</g>`, bx, 0, bz), { spot: "bag", title: "Motxilla: la sala de Forestal (de l'últim planeta)", hit: bbox([[bx - 0.3, 0, bz], [bx + 0.3, 0.75, bz]]) });
  lectern(add, -0.6, 1.05, 0.95, "bota"); // el grimori, entre les plantes
});

// ---------------------------------------------------------------- sala de trofeus
room("trofeus", "Sala de trofeus", C.trofeus, (add, extra) => {
  // vitrines al llarg de la sala, una per planeta (en l'ordre de TD_PLANETS): s'hi guarda el Cor de cada planeta que salves
  // (el de la Terra te'l confien els savis en acabar-la). ship.js el posa entre el pedestal i el vidre (`slotAfter`)
  const PLANETS = ["terra", "abisme", "p3", "p4", "p5", "invasio"], COL = ["#3cc46a", "#4ad8ff", "#6b7480", "#6b7480", "#6b7480", "#6b7480"];
  const spots = { terra: [-1.45, 2.7], abisme: [1.45, 2.7], p3: [-1.45, 1.7], p4: [1.45, 1.7], p5: [-1.45, 0.7], invasio: [1.45, 0.7] };
  const order = PLANETS.map((id, k) => ({ id, k, x: spots[id][0], z: spots[id][1] })).sort((a, b) => b.z - a.z || Math.abs(b.x) - Math.abs(a.x));
  // les portes, al fons (les parets dels costats són per a les vitrines)
  doorTo(add, "b", -1.25, -0.35, "hivernacle", "hivernacle de Botànica", C.hivernacle);
  doorTo(add, "b", 0.35, 1.25, "servidors", "sala d'Informàtica", C.servidors);
  extra.slots = [];
  for (const v of order) {
    const w = 0.5, ped = { x0: v.x - w / 2, x1: v.x + w / 2, y0: 0, y1: 0.75, z0: v.z - w / 2, z1: v.z + w / 2 };
    const gl = { ...ped, y0: 0.75, y1: 1.5 };
    // llum del sostre i pedestal amb la placa del color del planeta
    let s = poly([[v.x - 0.08, H, v.z], [v.x + 0.08, H, v.z], [v.x + 0.32, 0.75, v.z], [v.x - 0.32, 0.75, v.z]], `fill="#fff6c8" opacity="0.07"`);
    s += box({ x0: v.x - 0.1, x1: v.x + 0.1, y0: H - 0.05, y1: H, z0: v.z - 0.1, z1: v.z + 0.1 }, { front: "#4b5361", bottom: "#fff6c8" });
    s += shadow(ped, 0.04, 0.3) + box(ped, { front: "#2b313b", side: "#232830", top: "#4b5361" });
    const inner = face(ped, v.x < 0 ? "right" : "left"); // la placa mira al passadís
    s += quad(inner, 0.2, 0.25, 0.8, 0.42, `fill="${COL[v.k]}" opacity="0.85"`) + quad(face(ped, "front"), 0, 0, 1, 0.05, `fill="#f2c200"`) + quad(inner, 0, 0, 1, 0.05, `fill="#f2c200"`);
    s += box({ ...gl, y1: 0.77 }, { top: "#3a4250" });
    const [cx, cy] = P(v.x, 0.77, v.z), sz = cam.scale(v.z) * 0.44;
    extra.slots[v.k] = [r(cx - sz / 2), r(cy - sz * 0.98), r(sz)];
    const n = add(s, { spot: `case:${v.id}`, title: "Vitrina del Cor del planeta", hit: bbox([[v.x - w / 2, 0, v.z], [v.x + w / 2, 1.5, v.z]]) });
    layersSlot(extra, n, v.k);
    // el vidre, damunt de la criatura (i el sostre de la vitrina)
    let g = box(gl, { front: "#bfefff", side: "#9ad0f0" }, `opacity="0.13"`) + box({ ...gl, y0: 1.48 }, { front: "#3a4250", side: "#2b313b", top: "#4b5361" });
    for (const [x, z] of [[gl.x0, gl.z0], [gl.x1, gl.z0]]) g += line([x, 0.77, z], [x, 1.48, z], `stroke="#dfe8f2" stroke-width="2" opacity="0.6"`);
    g += quad(face(gl, "front"), 0.1, 0.1, 0.22, 0.7, `fill="#fff" opacity="0.18"`);
    add(g);
  }
});
// ---------------------------------------------------------------- el cine (23/12, ho va demanar Marc): per a tornar a vore les
// animacions que ja has vist (js/td/cine.js). La pantalla gran i els quatre cartells de les parets porten a la cartellera
room("cine", "Cine", C.cine, (add) => {
  const side = (x, y0, z0, y1, z1, attrs) => poly([[x, y1, z0], [x, y1, z1], [x, y0, z1], [x, y0, z0]], attrs);
  // parets de vellut, terra de moqueta amb el passadís i el sostre fosc amb estels
  let s = poly([[-W, 0, Z], [W, 0, Z], [W, 0, BACK], [-W, 0, BACK]], `fill="#2a0e16"`) + poly([[-W, 0, Z], [-W, 0, BACK], [-W, H, BACK], [-W, H, Z]], `fill="#3d1220"`) + poly([[W, 0, Z], [W, 0, BACK], [W, H, BACK], [W, H, Z]], `fill="#3d1220"`);
  s += poly([[-W, 0, BACK], [W, 0, BACK], [W, H, BACK], [-W, H, BACK]], `fill="#1c0a10"`) + poly([[-W, H, Z], [W, H, Z], [W, H, BACK], [-W, H, BACK]], `fill="#12070c"`);
  for (const x of [-W, W]) { for (let z = -0.6; z < BACK; z += 0.4) s += line([x, 0.42, z], [x, H - 0.12, z], `stroke="#5a1c2e" stroke-width="3"`); s += side(x, 0, Z, 0.4, BACK, `fill="#241018"`) + side(x, 0.4, Z, 0.45, BACK, `fill="#d8a848"`) + side(x, H - 0.14, Z, H - 0.09, BACK, `fill="#d8a848"`); }
  s += poly([[-0.3, 0.003, Z], [0.3, 0.003, Z], [0.3, 0.003, BACK - 0.3], [-0.3, 0.003, BACK - 0.3]], `fill="#8a1c30"`);
  for (const x of [-0.3, 0.3]) { s += poly([[x - 0.02, 0.004, Z], [x + 0.02, 0.004, Z], [x + 0.02, 0.004, BACK - 0.3], [x - 0.02, 0.004, BACK - 0.3]], `fill="#d8a848"`); for (let z = -0.4; z < BACK - 0.4; z += 0.45) { const [px, py] = P(x * 1.12, 0.01, z); s += `<circle cx="${r(px)}" cy="${r(py)}" r="${r(cam.scale(z) * 0.014 + 1)}" fill="#ffe9a0" class="sh-led" style="animation-delay:-${(z + 1).toFixed(1)}s"/>`; } }
  for (let i = 0; i < 34; i++) { const [px, py] = P(-1.8 + rnd(i, 21) * 3.6, H - 0.002, 0 + rnd(i, 22) * 3.3); s += `<circle cx="${r(px)}" cy="${r(py)}" r="${(1 + rnd(i, 23) * 1.6).toFixed(1)}" fill="#fff" opacity="${(0.35 + rnd(i, 24) * 0.5).toFixed(2)}"/>`; }
  add(s);
  // la pantalla, amb el compte arrere de les pel·lícules velles
  let sc = rect(-1.42, 0.62, 1.42, 2.22, `fill="#0a0508"`) + rect(-1.34, 0.7, 1.34, 2.14, `fill="#e9e4d4"`);
  const [cx, cy] = P(0, 1.42, BACK), k = cam.scale(BACK);
  sc += `<g stroke="#6a6458" fill="none"><path d="M${r(cx - 1.34 * k)} ${r(cy)} H${r(cx + 1.34 * k)} M${r(cx)} ${r(cy - 0.72 * k)} V${r(cy + 0.72 * k)}" stroke-width="2"/><circle cx="${r(cx)}" cy="${r(cy)}" r="${r(0.6 * k)}" stroke-width="4"/><circle cx="${r(cx)}" cy="${r(cy)}" r="${r(0.5 * k)}" stroke-width="3"/></g><g class="cine-agulla" style="transform-origin:${r(cx)}px ${r(cy)}px"><path d="M${r(cx)} ${r(cy)} V${r(cy - 0.72 * k)}" stroke="#4a4438" stroke-width="4"/></g><text x="${r(cx)}" y="${r(cy + 0.2 * k)}" text-anchor="middle" font-size="${r(0.58 * k)}" font-weight="900" font-family="Georgia, serif" fill="#2a2620">3</text>`;
  add(sc, { spot: "cine", title: "La pantalla: la cartellera", hit: bbox([[-1.42, 0.62, BACK], [1.42, 2.22, BACK]]) });
  // cortines i bambolina
  const fold = (x0, x1, y0, y1, n, z) => Array.from({ length: n }, (_, i) => poly([[x0 + (x1 - x0) * i / n, y1, z], [x0 + (x1 - x0) * (i + 1) / n, y1, z], [x0 + (x1 - x0) * (i + 1) / n, y0, z], [x0 + (x1 - x0) * i / n, y0, z]], `fill="${["#a81c34", "#7e1226", "#c42a44"][i % 3]}"`)).join("");
  let co = fold(-1.98, -1.34, 0.02, 2.36, 7, BACK - 0.08) + fold(1.34, 1.98, 0.02, 2.36, 7, BACK - 0.08);
  for (const s0 of [-1, 1]) { const [a, b] = P(s0 * 1.98, 1.02, BACK - 0.09), [c, d] = P(s0 * 1.34, 0.94, BACK - 0.09); co += `<path d="M${r(a)} ${r(b)} Q${r((a + c) / 2)} ${r(d + 18)} ${r(c)} ${r(d)}" stroke="#e8b84a" stroke-width="7" fill="none"/>`; }
  for (let i = 0; i < 9; i++) { const x0 = -1.98 + i * 0.44, [a, b] = P(x0, 2.44, BACK - 0.1), [c] = P(x0 + 0.44, 2.44, BACK - 0.1), [, d] = P(x0, 2.18, BACK - 0.1); co += `<path d="M${r(a)} ${r(b)} H${r(c)} V${r((b + d) / 2)} Q${r((a + c) / 2)} ${r(d + 14)} ${r(a)} ${r((b + d) / 2)} Z" fill="${i % 2 ? "#a81c34" : "#8e162c"}" stroke="#e8b84a" stroke-width="2.5"/>`; }
  add(co);
  // el raig del projector, que ix de darrere nostre
  add(`<g class="cine-raig" pointer-events="none">${poly([[-0.05, 2.42, -0.4], [0.05, 2.42, -0.4], [1.34, 2.14, BACK], [1.34, 0.7, BACK], [-1.34, 0.7, BACK], [-1.34, 2.14, BACK]], `fill="#fff6d8" opacity="0.07"`)}</g>` + box({ x0: -0.17, x1: 0.17, y0: 2.3, y1: 2.5, z0: 0.35, z1: 0.8 }, { front: "#2b2f38", bottom: "#1c2028" }));
  // els quatre cartells, dos a cada paret: cada un, una secció de la cartellera
  const ART = { comics: ["#ffd23f", "Còmics", `<path d="M-26 -34 H-3 V-6 H-26 Z M3 -34 H26 V-18 H3 Z M3 -12 H26 V22 H3 Z M-26 0 H-3 V22 H-26 Z" fill="#fff" stroke="#1a1016" stroke-width="3"/><path d="M8 -4 L14 6 L10 6 L15 16" stroke="#e0364a" stroke-width="3" fill="none"/>`],
    mitics: ["#ff5ab0", "Mítiques", `<path d="M0 -38 L8 -12 L34 -12 L13 4 L21 30 L0 14 L-21 30 L-13 4 L-34 -12 L-8 -12 Z" fill="#fff0f8" stroke="#6a0a3a" stroke-width="3"/>`],
    fusions: ["#ff3b4e", "Fusions", `<circle cx="-11" cy="-8" r="19" fill="#ffd23f" stroke="#4a0a12" stroke-width="3"/><circle cx="11" cy="-8" r="19" fill="#4ad8ff" fill-opacity="0.85" stroke="#4a0a12" stroke-width="3"/><path d="M-14 24 L0 14 L14 24 L0 32 Z" fill="#fff"/>`],
    gemmes: ["#5ff0ff", "Gemmes", `<path d="M0 -36 L24 -10 L0 30 L-24 -10 Z" fill="#a98bff" stroke="#10203a" stroke-width="3"/><path d="M-24 -10 H24 M0 -36 L-8 -10 L0 30 L8 -10 Z" stroke="#fff" stroke-width="2" fill="none"/>`] };
  const cart = (id, sd, z0, z1) => { const [col, name, art] = ART[id], x = sd * (W - 0.004), n0 = sd < 0 ? z0 : z1, n1 = sd < 0 ? z1 : z0;
    let g = side(x, 0.78, z0 - 0.05, 1.98, z1 + 0.05, `fill="#d8a848"`) + side(x, 0.83, z0, 1.93, z1, `fill="${col}"`) + side(x, 0.83, z0, 1.08, z1, `fill="#1a0c12"`);
    const at = (u, y) => P(x, y, n0 + (n1 - n0) * u), [ax, ay] = at(0, 1.93), [bx, by] = at(1, 1.93), [dx, dy] = at(0, 0.83);
    g += `<g transform="matrix(${[(bx - ax) / 80, (by - ay) / 80, (dx - ax) / 110, (dy - ay) / 110, ax, ay].map(v => v.toFixed(4)).join(" ")})"><g transform="translate(40 44)">${art}</g><text x="40" y="103" text-anchor="middle" font-size="14" font-weight="900" font-family="system-ui" fill="#fff">${name}</text></g>`;
    const [lx, ly] = P(x - sd * 0.05, 2.1, (z0 + z1) / 2); g += `<ellipse cx="${r(lx)}" cy="${r(ly)}" rx="9" ry="6" fill="#ffe9a0"/><ellipse cx="${r(lx)}" cy="${r(ly + 14)}" rx="34" ry="26" fill="#ffe9a0" opacity="0.13"/>`;
    add(g, { spot: `cine:${id}`, title: `Cartell: ${name}`, hit: bbox([[x, 0.78, z0], [x, 1.98, z1]]) }); };
  cart("comics", -1, 2.25, 3.0); cart("mitics", 1, 2.25, 3.0); cart("fusions", 1, 1.15, 1.85); cart("gemmes", 1, 0.2, 0.8);
  doorTo(add, "l", 0.9, 1.9, "control", "sala de control", C.control);
  // les butaques, d'esquena, en files (les de davant tapen les de darrere) i un cubell de crispetes
  const seat = (x, z) => { const w = 0.23; let g = shadow({ x0: x - w, x1: x + w, z0: z - 0.2, z1: z + 0.25 }, 0.02, 0.35);
    g += box({ x0: x - w - 0.05, x1: x - w, y0: 0, y1: 0.56, z0: z - 0.1, z1: z + 0.3 }, { front: "#1a0a10", side: "#12070c", top: "#5a3a20" }) + box({ x0: x + w, x1: x + w + 0.05, y0: 0, y1: 0.56, z0: z - 0.1, z1: z + 0.3 }, { front: "#1a0a10", side: "#12070c", top: "#5a3a20" });
    const [a, b] = P(x - w, 0.9, z - 0.12), [c, d] = P(x + w, 0.12, z - 0.12), R = (c - a) * 0.28;
    g += `<path d="M${r(a)} ${r(d)} V${r(b + R)} Q${r(a)} ${r(b)} ${r(a + R)} ${r(b)} H${r(c - R)} Q${r(c)} ${r(b)} ${r(c)} ${r(b + R)} V${r(d)} Z" fill="#a01a30" stroke="#5a0c1a" stroke-width="3"/><path d="M${r(a + (c - a) * 0.16)} ${r(d - 6)} V${r(b + R * 1.1)} M${r(c - (c - a) * 0.16)} ${r(d - 6)} V${r(b + R * 1.1)}" stroke="#c43a50" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`; return g; };
  let st = ""; for (const z of [2.15, 1.35, 0.55]) for (const x of [-1.3, -0.74, 0.74, 1.3]) st += seat(x, z);
  const [qx, qy] = P(0.46, 0.0, 0.62), q = cam.scale(0.62) / 100;
  st += `<g transform="translate(${r(qx)} ${r(qy)}) scale(${q.toFixed(3)})"><ellipse cy="1" rx="12" ry="3" fill="#000" opacity="0.4"/><path d="M-11 -24 H11 L8 0 H-8 Z" fill="#fff"/><path d="M-6.5 -24 H-2 L-1.5 0 H-4.6 Z M2 -24 H6.5 L4.6 0 H1.5 Z" fill="#e0364a"/>${[[-8, -26], [-3, -29], [2, -27], [7, -26], [-5, -24], [4, -31], [0, -24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="#fff3c4" stroke="#e8c868" stroke-width="0.8"/>`).join("")}</g>`;
  add(st);
});
// marca quina capa porta darrere la criatura d'una vitrina (k = índex del planeta)
function layersSlot(extra, n, k) { (extra.slotAfter ||= {})[n - 1] = k; }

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
  <linearGradient id="sh-bag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#18181c"/><stop offset="0.6" stop-color="#2e2e34"/><stop offset="1" stop-color="#16161a"/></linearGradient>
  <radialGradient id="sh-vignette" gradientUnits="userSpaceOnUse" cx="800" cy="450" r="1150"><stop offset="0.5" stop-color="#05070f" stop-opacity="0"/><stop offset="0.85" stop-color="#05070f" stop-opacity="0.45"/></radialGradient>`;
const out = `// GENERAT per tools/nau.js (no l'edites a mà: canvia l'escena allà i torna a executar-lo)
// Sales de la nau (acte 2) en perspectiva. Cada capa amb \`spot\` és un punt (go:sala = porta). Els \`slots\` de la sala de
// trofeus són els buits [x, y, mida] on js/td/ship.js posa les Matrícules d'Honor.
const SHIP_ART = ${JSON.stringify({ defs, rooms }, null, 0).replaceAll("pv-soft", "sh-soft")};
`;
fs.writeFileSync(path.join(__dirname, "..", "js", "data", "ship-art.js"), out);
console.log(`js/data/ship-art.js: ${Object.keys(rooms).length} sales, ${Math.round(out.length / 1024)} KB`);
const pi = process.argv.indexOf("--preview");
if (pi > 0) { const rm = rooms[process.argv[pi + 1]]; fs.writeFileSync(process.argv[pi + 2], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs>${defs}</defs>${rm.layers.map(l => l.svg).join("")}</svg>`); }
