// Esbós del còmic d'entrada de l'Estació, «La crida» (26/12). Encara no el carrega el joc: quan s'aprove, passa a js/td/comic-estacio.js.
// Continua on acaba el Cor de la Glacera («Bon dia»): el sol menut es va quedar allà, però és massa menut i el gel torna.
// Marc: ixen els dos junts, i acaba només amb ells dos (sense siluetes dels altres: n'hi haurà més de quatre).

// la Glacera des de l'espai: gel, amb un clar verd menut on arriba el sol
const cmGlacPl = (x, y, r, { verd = 1 } = {}) => { const id = `cmgp${++cmUid}`;
  return `<circle cx="${x}" cy="${y}" r="${r * 1.13}" fill="#9af0ff" opacity="0.2" class="cm-beat"/><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#dff4ff"/><g clip-path="url(#${id})"><g transform="translate(${x} ${y}) scale(${r / 100})">
    <path d="M-110 -30Q-60 -56 -20 -34T60 -44T120 -26V-60H-110Z" fill="#fff"/><path d="M-96 26Q-50 8 -26 34T40 62Q10 92 -40 84T-96 26ZM20 -14Q56 -26 92 -4Q70 14 44 8T20 -14Z" fill="#a8d4ec"/>
    ${verd ? `<g transform="translate(-22 -8) scale(${verd})"><path d="${cmBlob(0, 0, 44, 27, 9, 0.22, 5)}" fill="#bfe8d0"/><path d="${cmBlob(0, 0, 33, 19, 9, 0.22, 8)}" fill="#6fbf5a"/><path d="M-12 2Q0 -6 13 3" stroke="#3a9ad0" stroke-width="5" fill="none" stroke-linecap="round"/></g>` : ""}
    <path d="M30 -110A110 110 0 0 1 30 110A150 150 0 0 0 30 -110Z" fill="#1c3a6e" opacity="0.4"/></g></g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${CM_INK}" stroke-width="5"/>`; };
// l'anell de set trossos (buits: només el dibuix de llum); k: aplanat, per a vore'l de costat
const cmAnell = (x, y, r1, r2, k = 1, { fill = "#ffd97a", op = 0.28, cls = "" } = {}) => { const P = (r, a) => `${cmF(r * Math.cos((a - 90) * Math.PI / 180))} ${cmF(r * Math.sin((a - 90) * Math.PI / 180))}`;
  return `<g transform="translate(${cmF(x)} ${cmF(y)}) scale(1 ${k})">${Array.from({ length: 7 }, (_, i) => { const a = i * 360 / 7 + 2.5, b = (i + 1) * 360 / 7 - 2.5;
    return `<path${cls ? ` class="${cls}" style="animation-delay:${-i * 0.3}s"` : ""} d="M${P(r1, a)}A${r1} ${r1} 0 0 1 ${P(r1, b)}L${P(r2, b)}A${r2} ${r2} 0 0 0 ${P(r2, a)}Z" fill="${fill}" fill-opacity="${op}" stroke="${fill}" stroke-width="3.5" stroke-linejoin="round" stroke-dasharray="11 6"/>`; }).join("")}</g>`; };
// un finestral redó de la nau, amb el que es veu a fora
const cmUllBou = (x, y, r, dins) => { const id = `cmub${++cmUid}`; return `<circle cx="${x}" cy="${y}" r="${r + 20}" fill="#5a648c" stroke="${CM_INK}" stroke-width="5"/><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${dins}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${CM_INK}" stroke-width="6"/><path d="M${x - r * 0.72} ${y - r * 0.2}Q${x - r * 0.6} ${y - r * 0.62} ${x - r * 0.2} ${y - r * 0.74}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${cmF(x + (r + 10.5) * Math.cos(i * 0.628))}" cy="${cmF(y + (r + 10.5) * Math.sin(i * 0.628))}" r="3.6" fill="#c4cce4"/>`).join("")}`; };

Object.assign(TD_COMICS, {
  estacio1: { title: "La crida", bg: "#0a1030",
    pages: {
      wide: { w: 1200, h: 764, p: [[[0, 0], [720, 0], [690, 236], [0, 236]], [[734, 0], [1200, 0], [1200, 236], [704, 236]], [[0, 250], [400, 250], [430, 500], [0, 500]], [[414, 250], [1200, 250], [1200, 500], [444, 500]],
        [[0, 514], [470, 514], [440, 764], [0, 764]], [[484, 514], [1200, 514], [1200, 764], [454, 764]]] },
      tall: { w: 400, h: 860, p: [[[0, 0], [400, 0], [400, 138], [0, 148]], [[0, 156], [400, 146], [400, 268], [0, 268]], [[0, 276], [400, 276], [400, 404], [0, 414]], [[0, 422], [400, 412], [400, 570], [0, 570]],
        [[0, 578], [400, 578], [400, 690], [0, 700]], [[0, 708], [400, 698], [400, 860], [0, 860]]] } },
    panels: [
    { cap: "Massa menut per a tot un planeta.", at: "bl", draw: (W, H) => { const x = W * 0.16, y = H * 0.1, r = Math.min(H * 0.4, 150);
      return `${cmInkSky(W, H, "#080a22", "#1c2c64")}${cmStars(W, H, 60, 23)}${cmDots(W, H, "#04061a", 0.4)}${cmGlacPl(x, y, r)}${cmSol(x - r * 0.62, y - r * 0.98, 0.42, { gabia: false, r: 1.1 })}
        <path d="M${-W * 0.25 + 122} ${-H * 0.2 + 14}Q${-W * 0.02} ${-H * 0.12} ${x - r * 1.16} ${y + 4}" stroke="#7ff6ff" stroke-width="5" stroke-dasharray="14 11" fill="none" opacity="0.6" stroke-linecap="round"/>${cmNau(-W * 0.25, -H * 0.2, 0.62, 6)}`; } },
    { draw: (W, H) => { const f = H / 2 - 70, flor = (x, y, c, g) => `<path d="M${x} ${y}q-3 -24 2 -46" stroke="#3f8a3a" stroke-width="6" fill="none"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${cmF(x + 2 + Math.cos(a * Math.PI / 180) * 13)}" cy="${cmF(y - 54 + Math.sin(a * Math.PI / 180) * 13)}" r="11" fill="${c}" stroke="${CM_INK}" stroke-width="3"/>`).join("")}<circle cx="${x + 2}" cy="${y - 54}" r="8" fill="#ffe27a" stroke="${CM_INK}" stroke-width="3"/>${g ? cmGelBloc(x + 2, y - 36, 70, 92, 0.5) : ""}`;
      return `${cmInkSky(W, H, "#3a5a96", "#a8c8e4")}${cmDots(W, H, "#1c3468", 0.4)}<g class="cm-blink">${cmSol(W * 0.2, -H * 0.24, 0.6, { gabia: false, r: 0.8 })}</g>${cmPiNeu(-W * 0.43, f + 6, 150, "#2a6470")}${cmPiNeu(W * 0.45, f + 6, 128, "#2a6470")}
        <path d="M${-W / 2 - 4} ${f + 4}Q0 ${f - 14} ${W / 2 + 4} ${f + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#7cc06a" stroke="${CM_INK}" stroke-width="4"/><path d="M${W / 2 + 4} ${f - 8}Q${W * 0.24} ${f - 20} ${W * 0.12} ${f + 6}Q${W * 0.04} ${f + 26} ${-W * 0.02} ${f + 28}Q${W * 0.04} ${f + 46} ${-W * 0.05} ${f + 60}L${-W * 0.02} ${H / 2 + 6}H${W / 2 + 4}Z" fill="#eaf8ff" stroke="${CM_INK}" stroke-width="4" stroke-linejoin="round"/>
        ${flor(-W * 0.27, f + 46, "#ff8ab0")}${flor(-W * 0.12, f + 60, "#fff")}${flor(W * 0.09, f + 54, "#c9a6ff", 1)}${flor(W * 0.27, f + 42, "#ff8ab0", 1)}${cmSfx("crac…", W * 0.29, H / 2 - 16, 34, "#dff6ff", -5)}${cmFlocs(W, H, 40, 7, -1)}`; } },
    { cap: "No pot a soles.", at: "tl", draw: (W, H) => { const f = H / 2 - 22, r = 96, y = -26;
      return `${cmRect(W, H, "#2a3466")}${cmDots(W, H, "#141a40", 0.6)}<path d="M${-W / 2} ${-H * 0.36}H${W / 2}M${-W / 2} ${H * 0.2}H${W / 2}" stroke="#1a2250" stroke-width="7"/>
        ${cmUllBou(0, y, r, `<rect x="-110" y="${y - 110}" width="220" height="220" fill="#0a0c26"/>${cmStars(200, 190, 20, 8)}${cmSol(4, y + 8, 0.78, { gabia: false, r: 1.15 })}`)}
        <path d="M-70 ${y + 78}L-150 ${H / 2 + 6}H150L70 ${y + 78}Z" fill="#ffd97a" opacity="0.22" class="cm-beat"/><path d="M${-W / 2 - 4} ${f}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#161c44" stroke="${CM_INK}" stroke-width="4"/>
        ${cmWho("informatic", -146, f + 10, 138, { rot: 7 })}${cmWho("forestal", 148, f + 10, 134, { rot: -7 })}${cmSfx("toc!", Math.min(W * 0.5 - 62, 170), -H / 2 + 66, 36, "#ffe27a", 7)}`; } },
    { big: true, draw: (W, H) => { const x = W * 0.17, y = 4, r = 74, sx = x - Math.min(W * 0.42, 330), sy = -H * 0.2;
      return `${cmInkSky(W, H, "#06071c", "#24206a")}${cmStars(W, H, 70, 31)}${cmDots(W, H, "#04041a", 0.4)}<path d="M${sx} ${sy - 12}L${cmF(x - 142 * 0.42)} ${cmF(y - 142 * 0.9075)}A142 142 0 0 0 ${cmF(x - 142 * 0.42)} ${cmF(y + 142 * 0.9075)}L${sx} ${sy + 12}Z" fill="#ffd97a" opacity="0.26" class="cm-beat"/>
        <circle cx="${x}" cy="${y}" r="142" fill="#ffd97a" opacity="0.1"/>${cmGlacPl(x, y, r, { verd: 0.7 })}${cmAnell(x, y, 130, 100, 1, { cls: "cm-beat", op: 0.4 })}${cmSol(sx, sy, 0.62, { gabia: false, r: 1.4 })}${cmNau(Math.max(sx - 40, -W / 2 + 96), H * 0.28, 0.6, -4)}`; } },
    { cap: "Set trossos.", at: "tl", draw: (W, H) => { const f = H / 2 - 74, y = f - 74;
      return `${cmRect(W, H, "#1c2250")}${cmDots(W, H, "#0c1032", 0.6)}<path d="M-118 ${f}L-172 ${y}A172 72 0 0 1 172 ${y}L118 ${f}Z" fill="#ffd97a" opacity="0.2" class="cm-beat"/>
        <path d="M-150 ${f}H150L186 ${H / 2 + 6}H-186Z" fill="#4a5488" stroke="${CM_INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cy="${f}" rx="156" ry="24" fill="#6a76ac" stroke="${CM_INK}" stroke-width="5"/><ellipse cy="${f - 1}" rx="118" ry="15" fill="#fff0b8"/>${[-90, -60, 60, 90].map((k, i) => `<circle cx="${k}" cy="${f + 46}" r="7" fill="${["#7fffd0", "#ffe27a", "#ff8ab0", "#5ad8ff"][i]}" stroke="${CM_INK}" stroke-width="3"/>`).join("")}<path d="M-34 ${f + 46}H34" stroke="${CM_INK}" stroke-width="9" stroke-linecap="round"/>
        <g class="cm-float">${cmAnell(0, y, 172, 122, 0.42, { op: 0.34, cls: "cm-beat" })}<ellipse cy="${y - 4}" rx="50" ry="46" fill="#dff4ff" opacity="0.32" stroke="#dff4ff" stroke-width="3" stroke-dasharray="8 6"/></g>`; } },
    { big: true, cap: "Som-hi.", at: "tr", draw: (W, H) => { const f = H / 2 - 24, r = Math.min(150, H * 0.46), y = -14, d = Math.min(W * 0.24, 200);
      return `${cmRect(W, H, "#2a2a72")}${cmLines(W, H, 0, y, 150, "#ffe9a8", 0.45, 54, 6)}${cmDots(W, H, "#12124a", 0.5)}<circle cy="${y}" r="${r + 14}" fill="#10123e" stroke="${CM_INK}" stroke-width="6"/><g>${cmGlacPl(0, y, r * 0.52, { verd: 0.8 })}</g>${cmAnell(0, y, r, r * 0.7, 1, { cls: "cm-beat", op: 0.42 })}
        <path d="M${-W / 2 - 4} ${f}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#141640" stroke="${CM_INK}" stroke-width="5"/>${cmSol(0, f - 34, 0.52, { gabia: false, r: 1.3 })}
        ${cmWho("informatic", -d, f + 22, 214, { rot: 6, cls: "cm-push" })}${cmWho("forestal", d, f + 22, 206, { rot: -6, cls: "cm-push r" })}`; } },
  ] },
});
