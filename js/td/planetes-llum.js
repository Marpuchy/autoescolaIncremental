// La llum del mapa dels planetes (Marc, 28/12: llum direccional, volumètrica i gradació de color, tot molt suau).
//   · Direccional: cada planeta té el costat del sol clar i l'altre en ombra; canvia conforme gira (tdLlumPosa).
//   · Volumètrica: boira i raigs al voltant del sol. Es pinten una sola vegada en un llenç davall del mapa. (Fer girar els raigs baixava el mapa de 60 a 30 quadres per segon)
//   · Gradació: càlid prop del sol i blau verdós a les vores, en una capa fixa damunt del mapa.
// Es carrega abans d'act2.js.
const { tdLlumCapa, tdLlumPosa, tdLlumMunta, tdLlumSol, tdLlumNau } = (() => {
  const bola = "M-1 0A1 1 0 0 1 1 0A1 1 0 0 1 -1 0Z";
  // la silueta de cada un (on cau la llum)
  const SIL = { terra: bola, abisme: bola, metropoli: bola, glacera: bola, formiguer: bola, lluna: bola, caseta: "M-1 0L-.4 -.05V-.5L-.08 -.9L.24 -.5V-.06L1 -.02L.72 .5L.1 .86L-.6 .6Z",
    diainit: "M-1.6 -.16A.72 .72 0 0 1 -.16 -.16A.72 .72 0 0 1 -1.6 -.16ZM.16 .16A.72 .72 0 0 1 1.6 .16A.72 .72 0 0 1 .16 .16Z",
    ou: "M0 -1.12C.56 -1.12 .84 -.3 .84 .24C.84 .74 .48 1.04 0 1.04C-.48 1.04 -.84 .74 -.84 .24C-.84 -.3 -.56 -1.12 0 -1.12Z",
    geoda: "M-.98 .16L-.9 -.36L-.58 -.7L-.3 -.98L.24 -.9L.66 -1L1 -.6L1.06 -.02L.92 .5L.58 .72L.3 1L-.24 .88L-.7 .8Z", forja: "M-.37 -.96L-.26 -.62L-.39 -.21L-.18 .1L-.31 .52L-.15 .8L-.28 1A1 1 0 0 1 -.46 -.98ZM.36 -1L.48 -.59L.29 -.23L.44 .13L.25 .49L.35 .8L.19 .98A1 1 0 0 0 .36 -1Z" };
  let n = 0;
  // Una caiguda suau: com una campana, sense cap escaló. a: opacitat al mig; e: on acaba (0 … 1)
  const suau = (color, a, e = 1, N = 14) => Array.from({ length: N + 1 }, (_, i) => { const x = i / N, v = a * (Math.exp(-4.2 * x * x) - Math.exp(-4.2)) / (1 - Math.exp(-4.2)); return [x * e, `rgba(${color},${Math.max(0, v).toFixed(4)})`]; });
  const stops = L => L.map(([o, c]) => `<stop offset="${(+o).toFixed(3)}" stop-color="${c}"/>`).join("");
  const fosc = Array.from({ length: 9 }, (_, i) => { const x = i / 8; return [0.28 + 0.72 * x, `rgba(6,11,40,${(0.5 * x * x * (3 - 2 * x)).toFixed(3)})`]; });
  // la capa de llum d'un planeta: ombra, costat il·luminat i vora encesa (tres degradats que es mouen amb el sol)
  function capa(look, r) {
    const k = `tdll${++n}`, d = SIL[look]; if (!d) return "";
    const g = (id, L) => `<radialGradient id="${k}${id}" gradientUnits="userSpaceOnUse" cx="-.8" cy="-.5" r="1.8">${stops(L)}</radialGradient>`;
    return `<g class="tdsp-ll" data-k="${k}" transform="scale(${r})" pointer-events="none"><defs>${g("o", fosc)}${g("l", suau("255,226,168", 0.26))}${g("v", suau("255,232,190", 0.75))}</defs><path d="${d}" fill="url(#${k}o)"/><path d="${d}" fill="url(#${k}l)"/><path d="${d}" fill="none" stroke="url(#${k}v)" stroke-width=".06" stroke-linejoin="round"/></g>`;
  }
  // on és el sol des d'un punt del mapa. De cara a nosaltres si està darrere del sol, i a contrallum si passa per davant
  function posa(g, x, y, z) {
    const X = 800 - x, Y = 450 - y, Z = -z * 2300, h = Math.hypot(X, Y) || 1, u = X / h, v = Y / h, zz = Math.max(-0.15, Z / Math.hypot(X, Y, Z));
    for (const q of g.querySelectorAll(".tdsp-ll")) for (const [id, m, R] of [["o", 0.95 - zz * 0.45, 2.05 + zz * 0.75], ["l", 0.75 - zz * 0.3, 1.5], ["v", 1.05, 1.5]]) { const e = q.querySelector(`#${q.dataset.k}${id}`); e.setAttribute("cx", (u * m).toFixed(3)); e.setAttribute("cy", (v * m).toFixed(3)); e.setAttribute("r", R.toFixed(3)); }
  }
  // el sol: del blanc del mig al negre de l'espai sense cap vora
  const sol = `<radialGradient id="tdsp-sun">${stops([[0, "#fffdf2"], [0.13, "#fff3c0"], [0.19, "#ffe08a"], [0.225, "rgba(255,206,110,.93)"], [0.26, "rgba(255,186,88,.72)"], [0.3, "rgba(255,170,76,.52)"], [0.36, "rgba(255,156,68,.35)"], [0.44, "rgba(250,142,64,.215)"], [0.54, "rgba(240,128,64,.12)"], [0.66, "rgba(226,116,70,.058)"], [0.8, "rgba(210,106,80,.02)"], [1, "rgba(200,100,90,0)"]])}</radialGradient>`;
  // la nau està quieta: la seua llum, també. (El sol li queda dalt a la dreta)
  const nau = `<linearGradient id="tdsp-llnau" x1="1" y1="0" x2="0" y2="1">${stops([[0, "rgba(255,226,168,.3)"], [0.3, "rgba(255,226,168,.1)"], [0.5, "rgba(6,11,40,0)"], [0.75, "rgba(6,11,40,.16)"], [1, "rgba(6,11,40,.34)"]])}</linearGradient>`;
  const atzar = (i, q) => { const w = Math.sin((i + 1) * q) * 43758.5453; return w - Math.floor(w); };
  const grad = (x, G, L) => { L.forEach(([o, c]) => G.addColorStop(o, c)); x.fillStyle = G; };
  const raigs = (N, llavor, força) => {
    const M = 420, c = document.createElement("canvas"), x = c.getContext("2d"), R = M / 2; c.width = c.height = M; x.translate(R, R);
    for (let i = 0; i < N; i++) { const j = i + llavor, g = (i + atzar(j, 12.9) * 0.9) / N * Math.PI * 2, w = 0.04 + atzar(j, 78.2) * 0.1, l = R * (0.62 + atzar(j, 39.3) * 0.38), a = força * (0.35 + atzar(j, 4.1) * 0.65);
      for (let q = 0; q < 7; q++) { grad(x, x.createRadialGradient(0, 0, 0, 0, 0, l), suau("255,190,112", a / 5)); x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, l, g - w * (0.25 + q * 0.27), g + w * (0.25 + q * 0.27)); x.fill(); } }
    return c;
  };
  // k: píxels per unitat de mapa. Un poc de gra, perquè en una pantalla fosca no es noten els escalons del degradat
  const fons = (w, h, sx, sy, k) => {
    const c = document.createElement("canvas"), W = c.width = Math.max(1, Math.ceil(w / 2)), H = c.height = Math.max(1, Math.ceil(h / 2)), x = c.getContext("2d"); x.scale(W / w, H / h); x.fillStyle = "#070912"; x.fillRect(0, 0, w, h);
    for (const [a, b, r, col, o] of [[-1500, -500, 2000, "30,120,140", 0.13], [1500, 600, 2000, "130,50,130", 0.11], [1400, -900, 1600, "30,110,150", 0.09], [0, 0, 2500, "150,74,96", 0.13], [0, 0, 1500, "255,150,76", 0.13]]) { const X = sx + a * k, Y = sy + b * k; grad(x, x.createRadialGradient(X, Y, 0, X, Y, r * k), suau(col, o)); x.fillRect(0, 0, w, h); }
    [[raigs(17, 3, 0.13), 2300], [raigs(11, 40, 0.1), 1700]].forEach(([c_, R]) => x.drawImage(c_, sx - R * k, sy - R * k, 2 * R * k, 2 * R * k));
    const I = x.getImageData(0, 0, W, H), d = I.data; for (let i = 0; i < d.length; i += 4) { const g = Math.random() * 3 - 1.5; d[i] += g; d[i + 1] += g; d[i + 2] += g; } x.putImageData(I, 0, 0); return c;
  };
  const guardat = {}; // (el fons es fa una vegada: la fitxa torna a dibuixar el mapa en cada toc)
  function munta(svg) {
    const cos = svg.parentNode; cos.querySelectorAll(".tdsp-llum").forEach(e => e.remove());
    const w = svg.clientWidth, h = svg.clientHeight; if (!w || !h) return;
    const k = Math.min(w / TD_MAPA.w, h / TD_MAPA.h), sx = w / 2 + (800 - TD_MAPA.x - TD_MAPA.w / 2) * k, sy = h / 2 + (450 - TD_MAPA.y - TD_MAPA.h / 2) * k, px = v => `${v.toFixed(1)}px`, mida = `${w}x${h}`;
    const capa_ = c => { const e = document.createElement("div"); e.className = `tdsp-llum ${c}`; e.style.cssText = `left:${svg.offsetLeft}px;top:${svg.offsetTop}px;width:${w}px;height:${h}px`; return e; }, darrere = capa_("darrere"), davant = capa_("davant");
    if (guardat.mida !== mida) { guardat.mida = mida; guardat.fons = fons(w, h, sx, sy, k); }
    darrere.append(guardat.fons);
    davant.style.background = `radial-gradient(circle at ${px(sx)} ${px(sy)}, rgba(255,150,60,.045) 0, rgba(200,100,100,.03) ${px(900 * k)}, rgba(60,100,130,.04) ${px(1600 * k)}, rgba(16,110,140,.06) ${px(2400 * k)}), radial-gradient(circle at ${px(sx)} ${px(sy)}, transparent ${px(1300 * k)}, rgba(2,3,14,.07) ${px(1900 * k)}, rgba(2,3,14,.26) ${px(3100 * k)})`;
    svg.before(darrere); svg.after(davant);
  }
  return { tdLlumCapa: capa, tdLlumPosa: posa, tdLlumMunta: munta, tdLlumSol: sol, tdLlumNau: nau };
})();
addEventListener("resize", () => { const s = document.querySelector("#space:not([hidden]) .tdsp-map"); if (s) tdLlumMunta(s); });
