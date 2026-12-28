// ===== LLUM DE LES SALES (peces per als generadors tools/sala-*.js) =====
// (Marc, 28/12) Llum realista: cada una ix d'on toca, amb la forma i el color del que la fa, i s'obri conforme s'allunya. La sala, un poc fosca.
// Tot són degradats i polígons, sense cap filtre ni desenfocament: la sala es torna a pintar sencera cada vegada que es mou una espelma, i els filtres es
// tornarien a calcular a cada quadre. Una vora suau són unes quantes capes, una dins de l'altra.
// Ús: const ll = require("./llum-sala")(cam, { W, H, BACK }); els degradats van a ll.defs() (al final: només ixen els que s'han usat).
const { r } = require("./perspectiva");
module.exports = (cam, { W, H, BACK }) => {
  const { P, poly, scale } = cam, D = new Map(), pts = L => L.map(p => p.map(r).join(",")).join(" ");
  const def = (id, svg) => { D.set(id, svg); return `url(#${id})`; }, nom = c => c.replace("#", "");
  // un punt de llum: fort al mig i res a la vora
  const halo = (c, o = 0.9, f = 0.5) => { const id = `ll-${nom(c)}-${Math.round(o * 100)}${f === 0.5 ? "" : `-${Math.round(f * 100)}`}`; return def(id, `<radialGradient id="${id}"${f === 0.5 ? "" : ` fy="${f}"`}>${[[0, 1], [0.12, 0.62], [0.3, 0.3], [0.55, 0.1], [0.8, 0.025], [1, 0]].map(([q, k]) => `<stop offset="${q}" stop-color="${c}" stop-opacity="${(o * k).toFixed(3)}"/>`).join("")}</radialGradient>`); };
  const bassal = (c, x, y, rx, ry, o) => `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(rx)}" ry="${r(ry)}" fill="${halo(c, o)}"/>`;
  // al terra, un cercle de llum de radi R (metres)
  const terra = (c, x, z, R, o) => { const [a] = P(x, 0, z), [b] = P(x + R, 0, z), [, t] = P(x, 0, z + R * 0.9), [, u] = P(x, 0, Math.max(-2.5, z - R * 0.9)); return bassal(c, a, (t + u) / 2, b - a, (u - t) / 2, o); };
  // l'halo d'una flama (x, y: el mig de la flama; s: la seua altura): més alt que ample, amb el punt fort a la flama i la punta cap amunt
  const flama = (c, x, y, h) => [[4, 6.4, 0.42], [1.8, 3, 0.6]].map(([w, a, o]) => `<ellipse cx="${r(x)}" cy="${r(y - h * a * 0.46)}" rx="${r(h * w)}" ry="${r(h * a)}" fill="${halo(c, o, 0.73)}"/>`).join("");
  // la taca de llum en una paret lateral (s: -1 esquerra, 1 dreta), dibuixada en el pla de la paret
  const paret = (c, s, y, z, R, o) => { const [cx, cy] = P(s * W, y, z), [ax, ay] = P(s * W, y, z + R), [bx, by] = P(s * W, y, Math.max(-2, z - R)), [, uy] = P(s * W, Math.min(H, y + R), z), ux = (bx - ax) / 2, uyy = (by - ay) / 2;
    return `<circle r="1" transform="matrix(${r(ux)} ${r(uyy)} 0 ${r(cy - uy)} ${r((ax + bx) / 2)} ${r((ay + by) / 2)})" fill="${halo(c, o)}"/>`; };
  const hull = Q => { Q = [...Q].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = R => { const L = []; for (const q of R) { while (L.length > 1 && c(L.at(-2), L.at(-1), q) <= 0) L.pop(); L.push(q); } L.pop(); return L; }; return [...h(Q), ...h(Q.reverse())]; };
  const inflat = (L, k) => { const [x, z] = [0, 1].map(i => L.reduce((a, p) => a + p[i], 0) / L.length); return L.map(p => [x + (p[0] - x) * k, z + (p[1] - z) * k]); };
  // la lluna per una finestra de la paret del fons (F: el seu contorn, [x, y]). Els raigs entren tots en la mateixa direcció i van obrint-se: al terra, la forma
  // de la finestra, més gran i amb la vora perduda
  const lluna = (c, F, { dx = 0.06, dz = -0.95, obri = 1.3, o = 0.34 } = {}) => {
    const cau = F.map(([x, y]) => [x + dx * y, BACK + dz * y]), capes = [1.5, 1.3, 1.12, 0.96, 0.8].map(k => inflat(cau, obri * k)), ys = capes[0].map(([x, z]) => P(x, 0, z)[1]);
    const y0 = P(0, Math.max(...F.map(p => p[1])), BACK)[1], y1 = Math.max(...ys), id = `ll-raig-${nom(c)}`;
    def(id, `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${r(y0)}" y2="${r(y1)}"><stop offset="0" stop-color="${c}" stop-opacity="0.05"/><stop offset="0.4" stop-color="${c}" stop-opacity="0.07"/><stop offset="1" stop-color="${c}" stop-opacity="0.012"/></linearGradient>`);
    return { taca: capes.map(L => poly(L.map(([x, z]) => [x, 0, z]), `fill="${c}" opacity="${(o / capes.length).toFixed(3)}"`)).join(""),
      raig: [0, 2, 4].map(i => `<polygon points="${pts(hull([...F.map(([x, y]) => P(x, y, BACK)), ...capes[i].map(([x, z]) => P(x, 0, z))]))}" fill="url(#${id})"/>`).join("") }; };
  // l'ombra que fa una caixa quan la llum és a L = [x, y, z]
  const ombra = ({ x0, x1, y1, z0, z1 }, L, o = 0.5) => { const b = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], t = Math.min(1.5, y1 / Math.max(0.35, L[1] - y1));
    return [1.14, 1, 0.86].map(k => { const q = inflat(b, k), s = q.map(([x, z]) => [x + (x - L[0]) * t * k, Math.max(-1.6, z + (z - L[2]) * t * k)]); return poly(hull([...q, ...s]).map(([x, z]) => [x, 0, z]), `fill="#02020a" opacity="${(o / 3).toFixed(3)}"`); }).join(""); };
  // la cara de davant d'una caixa: clara per la banda d'on ve la llum i fosca per l'altra. (u0-u1, en pantalla)
  const cara = (b, c, dreta) => { const id = `ll-cara-${nom(c)}-${dreta ? "d" : "e"}`; def(id, `<linearGradient id="${id}" x1="${dreta ? 1 : 0}" x2="${dreta ? 0 : 1}"><stop offset="0" stop-color="${c}" stop-opacity="0.42"/><stop offset="0.12" stop-color="${c}" stop-opacity="0.13"/><stop offset="0.45" stop-color="#05030f" stop-opacity="0.05"/><stop offset="1" stop-color="#05030f" stop-opacity="0.5"/></linearGradient>`);
    return cam.quad(cam.face(b, "front"), 0, 0, 1, 1, `fill="url(#${id})"`); };
  return { halo, bassal, terra, flama, paret, lluna, ombra, cara, def, defs: () => [...D.values()].join("") };
};
