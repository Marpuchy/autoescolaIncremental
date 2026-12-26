// Esbós del còmic d'entrada de l'Estació, «El missatge» (26/12, segona versió). Encara no el carrega el joc.
// Història de Marc: ixen del planeta, a la nau arriba un missatge, el miren i és com era el planeta abans; després, el plànol
// de l'estació, amb un dels trossos amb el sol dins. Totes les vinyetes es mouen. L'estat sense animació és sempre el final.
const CE_CSS = `
:is(.ce-nau, .ce-lluny, .ce-ona, .ce-carta, .ce-lupa, .ce-roda, .ce-batec, .ce-entra) { transform-box: fill-box; transform-origin: 50% 50%; }
.now .ce-nau { animation: ce-nau 3.6s cubic-bezier(.3,.1,.2,1) backwards; } @keyframes ce-nau { from { transform: translate(var(--x), var(--y)) rotate(16deg) scale(.16); } }
.now .ce-lluny { animation: ce-lluny 3.8s cubic-bezier(.25,.1,.2,1) backwards; } @keyframes ce-lluny { from { transform: translate(40px, 60px) scale(1.75); } }
.now .ce-corre { animation: ce-corre var(--t) linear infinite; } @keyframes ce-corre { to { transform: translateX(var(--x)); } }
.now .ce-rastre { stroke-dashoffset: 0; animation: ce-ratlla 3s .2s ease-out backwards; } @keyframes ce-ratlla { from { stroke-dashoffset: 1; } }
.now .ce-ona { animation: ce-ona 1.8s calc(var(--i) * .6s) ease-out infinite backwards; } @keyframes ce-ona { from { transform: scale(.35); opacity: 1; } to { transform: scale(1.5); opacity: 0; } }
.now .ce-carta { animation: ce-carta .7s .7s cubic-bezier(.2,1.6,.4,1) backwards, ce-crida 1.2s 1.6s ease-in-out infinite; } @keyframes ce-carta { from { transform: scale(0); } } @keyframes ce-crida { 0%,60%,100% { transform: none; } 70% { transform: rotate(-9deg) scale(1.08); } 80% { transform: rotate(9deg) scale(1.08); } 90% { transform: rotate(-5deg); } }
.now .ce-bot { animation: ce-bot .5s .8s cubic-bezier(.3,0,.5,1) 2 alternate backwards; } .now .ce-bot.b { animation-delay: .95s; } @keyframes ce-bot { to { transform: translateY(-20px); } }
.now .ce-avis { animation: ce-avis .9s ease-in-out infinite alternate; } @keyframes ce-avis { from { opacity: .08; } }
.now .ce-fora { animation: ce-fora 2.6s 1.1s ease-in-out backwards; } @keyframes ce-fora { from { transform: translateX(0); } }
.now .ce-dins { animation: ce-dins 2.6s 1.1s ease-in-out backwards; } @keyframes ce-dins { from { transform: translateX(0); } }
.now .ce-escaner { animation: ce-escaner 2.6s 1.1s ease-in-out backwards; } @keyframes ce-escaner { from { transform: translateX(-216px); opacity: 1; } 96% { opacity: 1; } }
.now .ce-traç { stroke-dashoffset: 0; animation: ce-ratlla 1s calc(.3s + var(--i) * .16s) ease-in-out backwards; }
.now .ce-ple { animation: ce-ple .6s calc(.9s + var(--i) * .16s) ease-out backwards; } @keyframes ce-ple { from { opacity: 0; } }
.now .ce-lupa { animation: ce-lupa .8s 2.1s cubic-bezier(.2,1.4,.4,1) backwards; } @keyframes ce-lupa { from { transform: scale(0); } }
.now .ce-roda { animation: cm-spin var(--t) linear infinite; } .now .ce-roda.r { animation-direction: reverse; }
.now .ce-batec { animation: ce-batec 1.4s ease-in-out infinite alternate; } @keyframes ce-batec { to { transform: scale(1.12); } }
.now .ce-entra { animation: ce-entra 1.5s .7s cubic-bezier(.5,-.3,.4,1) backwards; } @keyframes ce-entra { from { transform: translate(0, var(--y)) scale(1.5); } }
.now .ce-encen { animation: ce-ple .5s 2.1s ease-out backwards; }`;

const ceId = () => `ce${++cmUid}`;
// una capa d'estreles que corre (dues còpies seguides)
const ceEst = (W, H, n, seed, t, dx = 1) => { const S = cmStars(W, H, n, seed); return `<g class="ce-corre" style="--x:${dx * W}px;--t:${t}s">${S}<g transform="translate(${-dx * W} 0)">${S}</g></g>`; };
// la Glacera (radi 100, centre 0,0); verda: com era abans, girant; gelada: ara
const ceGel = `<circle r="101" fill="#dff4ff"/><path d="M-110 -30Q-60 -56 -20 -34T60 -44T120 -26V-110H-110Z" fill="#fff"/><path d="M-96 26Q-50 8 -26 34T40 62Q10 92 -40 84T-96 26ZM20 -14Q56 -26 92 -4Q70 14 44 8T20 -14Z" fill="#a8d4ec"/>`;
const ceVerd = () => { const T = `${[[-112, -18, 52, 34, 3, "#6fbf5a"], [-60, 44, 40, 24, 8, "#8fd070"], [8, -34, 46, 28, 5, "#5fae4e"], [40, 34, 56, 34, 11, "#6fbf5a"], [118, -8, 36, 40, 14, "#8fd070"], [104, 66, 40, 16, 6, "#5fae4e"]].map(([x, y, a, b, s, c]) => `<path d="${cmBlob(x, y, a, b, 9, 0.3, s)}" fill="${c}"/>`).join("")}<path d="M-118 -26l9 -15l9 15ZM-104 -22l7 -11l7 11ZM34 30l10 -17l10 17ZM52 34l8 -13l8 13Z" fill="#eaf8ff" stroke="#3f7a3a" stroke-width="2"/>${[[-30, -28], [26, -40], [64, 46], [-66, 40], [122, 10], [-124, 4]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${i % 2 ? "#ff9ad0" : "#ffe27a"}"/>`).join("")}`;
  const N = [[-90, -54, 1], [20, 6, 1.1], [100, -46, 0.8], [-20, 70, 0.9]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-26 6Q-28 -6 -14 -6Q-8 -16 4 -10Q18 -14 20 -2Q30 0 26 8Z" fill="#fff" opacity="0.92"/>`).join("");
  const dos = (g, t) => `<g class="ce-corre" style="--x:-300px;--t:${t}s">${g}<g transform="translate(300 0)">${g}</g></g>`;
  return `<circle r="101" fill="#3aa8dc"/>${dos(T, 22)}${dos(N, 15)}<path d="M-60 -92Q0 -76 60 -92V-110H-60Z" fill="#fff"/>`; };
const ceBola = (x, y, r, dins, vora = CM_INK) => { const id = ceId(); return `<g transform="translate(${cmF(x)} ${cmF(y)}) scale(${cmF(r) / 100})"><clipPath id="${id}"><circle r="100"/></clipPath><circle r="113" fill="#9af0ff" opacity="0.2" class="cm-beat"/><g clip-path="url(#${id})">${dins}<path d="M30 -110A110 110 0 0 1 30 110A150 150 0 0 0 30 -110Z" fill="#10204a" opacity="0.32"/></g><circle r="100" fill="none" stroke="${vora}" stroke-width="5"/></g>`; };
// un tros de l'anell, entre els angles a i b
const ceTros = (r1, r2, a, b) => { const P = (r, g) => `${cmF(r * Math.cos((g - 90) * Math.PI / 180))} ${cmF(r * Math.sin((g - 90) * Math.PI / 180))}`; return `M${P(r1, a)}A${r1} ${r1} 0 0 1 ${P(r1, b)}L${P(r2, b)}A${r2} ${r2} 0 0 0 ${P(r2, a)}Z`; };
const ceRoda = (x, y, r, n, t, rev, fill = "none", st = "#bfe6ff", lw = 3) => { let d = ""; for (let i = 0; i < n; i++) for (const [k, q] of [[-0.25, 0.84], [-0.14, 1.08], [0.14, 1.08], [0.25, 0.84]]) { const a = (i + k) / n * Math.PI * 2; d += `${d ? "L" : "M"}${cmF(Math.cos(a) * r * q)} ${cmF(Math.sin(a) * r * q)}`; }
  return `<g transform="translate(${x} ${y})"><g class="ce-roda${rev ? " r" : ""}" style="--t:${t}s"><path d="${d}Z" fill="${fill}" stroke="${st}" stroke-width="${lw}" stroke-linejoin="round"/><circle r="${cmF(r * 0.32)}" fill="none" stroke="${st}" stroke-width="${lw}"/><path d="M0 ${cmF(-r * 0.78)}V${cmF(-r * 0.32)}M0 ${cmF(r * 0.78)}V${cmF(r * 0.32)}M${cmF(-r * 0.78)} 0H${cmF(-r * 0.32)}M${cmF(r * 0.78)} 0H${cmF(r * 0.32)}" stroke="${st}" stroke-width="${lw}"/></g></g>`; };
const ceSolet = (s = 1) => `<g transform="scale(${s})"><circle r="46" fill="#ffd23f" opacity="0.28" class="cm-beat"/><g class="ce-roda" style="--t:14s">${Array.from({ length: 10 }, (_, i) => `<path transform="rotate(${i * 36})" d="M-6 -27L0 -41L6 -27Z" fill="#ff9a2a" stroke="${CM_INK}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g><circle r="26" fill="#ffd23f" stroke="${CM_INK}" stroke-width="3.4"/><path d="M-15 -6Q-12 -17 -1 -18" stroke="#fff6c0" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;

Object.assign(TD_COMICS, {
  estacio1: { title: "El missatge", bg: "#0a1030",
    pages: {
      wide: { w: 1200, h: 764, p: [[[0, 0], [720, 0], [690, 236], [0, 236]], [[734, 0], [1200, 0], [1200, 236], [704, 236]], [[0, 250], [480, 250], [450, 764], [0, 764]], [[494, 250], [1200, 250], [1200, 530], [478, 530]], [[477, 544], [1200, 544], [1200, 764], [464, 764]]] },
      tall: { w: 400, h: 890, p: [[[0, 0], [400, 0], [400, 142], [0, 152]], [[0, 160], [400, 150], [400, 300], [0, 300]], [[0, 308], [400, 308], [400, 512], [0, 522]], [[0, 530], [400, 520], [400, 712], [0, 712]], [[0, 720], [400, 720], [400, 890], [0, 890]]] } },
    panels: [
    // 1 · ixen del planeta: la nau ve cap a nosaltres i el planeta es fa menut
    { draw: (W, H) => { const x = W * 0.26, y = H * 0.16, r = Math.min(H * 0.33, 120), nx = -W * 0.2, ny = -H * 0.06;
      return `${cmInkSky(W, H, "#080a22", "#1c2c64")}${ceEst(W + 20, H, 46, 23, 60)}${ceEst(W + 20, H, 16, 7, 26)}${cmDots(W, H, "#04061a", 0.35)}
        <g class="ce-lluny">${ceBola(x, y, r, `${ceGel}<g transform="translate(-24 -22)"><path d="${cmBlob(0, 0, 34, 20, 9, 0.22, 5)}" fill="#bfe8d0"/><path d="${cmBlob(0, 0, 25, 14, 9, 0.22, 8)}" fill="#6fbf5a"/></g>`)}<g transform="translate(${cmF(x - r * 0.62)} ${cmF(y - r * 0.98)})">${ceSolet(0.4)}</g></g>
        <path class="ce-rastre" pathLength="1" stroke-dasharray="1" d="M${cmF(x - r * 0.5)} ${cmF(y)}Q${cmF((x + nx) / 2 + 40)} ${cmF(ny + 60)} ${cmF(nx + 150)} ${cmF(ny + 16)}" stroke="#7ff6ff" stroke-width="7" fill="none" opacity="0.4" stroke-linecap="round"/>
        <g transform="translate(${cmF(nx)} ${cmF(ny)})"><g class="ce-nau" style="--x:${cmF(x - nx)}px;--y:${cmF(y - ny)}px"><g class="cm-float">${cmNau(0, 0, 1.08, 5)}</g></g></g>`; } },
    // 2 · a la nau, arriba un missatge
    { draw: (W, H) => { const f = H / 2 - 26, y = -34;
      return `${cmRect(W, H, "#232c5e")}<path d="M${-W / 2} ${-H * 0.38}H${W / 2}M${-W / 2} ${H * 0.16}H${W / 2}" stroke="#171e48" stroke-width="7"/>${cmDots(W, H, "#12183c", 0.6)}<rect class="ce-avis" x="${-W / 2 - 4}" y="${-H / 2 - 4}" width="${W + 8}" height="${H + 8}" fill="#7ff6ff" opacity="0.2"/>
        <path d="M-116 ${f + 6}L-92 ${y + 74}H92L116 ${f + 6}Z" fill="#4a5488" stroke="${CM_INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-122" y="${y - 84}" width="244" height="162" rx="16" fill="#5a648c" stroke="${CM_INK}" stroke-width="6"/><rect x="-106" y="${y - 68}" width="212" height="130" rx="8" fill="#0a2038" stroke="${CM_INK}" stroke-width="4"/>
        <g transform="translate(0 ${y - 3})">${[0, 1, 2].map(i => `<circle class="ce-ona" style="--i:${i}" r="44" fill="none" stroke="#7ff6ff" stroke-width="4" opacity="0"/>`).join("")}<g class="ce-carta"><rect x="-40" y="-27" width="80" height="54" rx="6" fill="#fff6dc" stroke="${CM_INK}" stroke-width="5"/><path d="M-37 -23L0 8L37 -23" fill="none" stroke="${CM_INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="38" cy="-27" r="13" fill="#ff5a5a" stroke="${CM_INK}" stroke-width="4"/></g></g>
        ${[-60, -36, 36, 60].map((k, i) => `<circle class="ce-avis" style="animation-delay:${-i * 0.3}s" cx="${k}" cy="${y + 100}" r="6.5" fill="${["#7fffd0", "#ffe27a", "#ff8ab0", "#5ad8ff"][i]}" stroke="${CM_INK}" stroke-width="3"/>`).join("")}
        <path d="M${-W / 2 - 4} ${f}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#141a40" stroke="${CM_INK}" stroke-width="4"/><g class="ce-bot">${cmWho("informatic", -150, f + 12, 132, { rot: 8 })}</g><g class="ce-bot b">${cmWho("forestal", 152, f + 12, 128, { rot: -8 })}</g><g class="ce-carta">${cmSfx("BIP!", Math.min(W * 0.5 - 66, 210), -H / 2 + 62, 40, "#7ff6ff", 8)}</g>`; } },
    // 3 · el missatge: el planeta, com era abans (l'escàner lleva el gel)
    { big: true, cap: "Abans.", at: "tl", draw: (W, H) => { const r = Math.min(W, H) * 0.36, id = ceId(), y = 4;
      const gel = `<g class="ce-fora" style="transform:translateX(216px)"><clipPath id="${id}"><rect x="-108" y="-112" width="216" height="224"/></clipPath><g clip-path="url(#${id})"><g class="ce-dins" style="transform:translateX(-216px)">${ceGel}</g></g></g>`;
      return `${cmRect(W, H, "#0c2a44")}<g opacity="0.5">${ceEst(W + 20, H, 40, 12, 80)}</g>${cmLlum(0, y, r * 1.7, "#7fffd0", 0.3)}${ceBola(0, y, r, ceVerd() + gel)}
        <g transform="translate(0 ${y}) scale(${cmF(r) / 100})"><g class="ce-escaner" style="transform:translateX(0);opacity:0"><path d="M108 -128V128" stroke="#7ff6ff" stroke-width="16" opacity="0.35"/><path d="M108 -128V128" stroke="#fff" stroke-width="5"/></g></g>
        <path d="${Array.from({ length: Math.ceil(H / 7) }, (_, i) => `M${-W / 2} ${cmF(-H / 2 + i * 7)}H${W / 2}`).join("")}" stroke="#04101e" stroke-width="2" opacity="0.22"/>
        <path d="M${-W / 2 + 26} ${H / 2 - 62}V${H / 2 - 26}H${-W / 2 + 62}M${W / 2 - 44} ${-H / 2 + 62}V${-H / 2 + 26}H${W / 2 - 80}" stroke="#7ff6ff" stroke-width="6" fill="none" class="cm-beat"/>`; } },
    // 4 · i el plànol: l'anell de set trossos i, ampliat, el que porta el sol dins
    { big: true, draw: (W, H) => { const u = Math.min(W * 0.27, 240), k = Math.min(H * 0.43, 150) / 132, L = 118 * Math.min(1, W / 520, H / 290), g = 26, id = ceId();
      let q = ""; for (let i = -Math.ceil(W / g / 2); i <= W / g / 2; i++) q += `M${i * g} ${-H / 2}V${H / 2}`; for (let i = -Math.ceil(H / g / 2); i <= H / g / 2; i++) q += `M${-W / 2} ${i * g}H${W / 2}`;
      const T = Array.from({ length: 7 }, (_, i) => { const a = i * 360 / 7 + 2, b = (i + 1) * 360 / 7 - 2, s = i === 1; return `<path class="ce-ple" style="--i:${i}" d="${ceTros(130, 96, a, b)}" fill="${s ? "#ffc23f" : "#bfe6ff"}" opacity="${s ? 0.75 : 0.16}"/><path class="ce-traç" style="--i:${i}" pathLength="1" stroke-dasharray="1" d="${ceTros(130, 96, a, b)}" fill="none" stroke="${s ? "#ffe27a" : "#dff4ff"}" stroke-width="4" stroke-linejoin="round"/>`; }).join("");
      const [px, py] = [Math.cos(-12.9 * Math.PI / 180) * 113 * k, Math.sin(-12.9 * Math.PI / 180) * 113 * k];
      return `${cmRect(W, H, "#1a4a9a")}<path d="${q}" stroke="#4a86d8" stroke-width="1.4" opacity="0.45"/><g transform="translate(${-u} 0)"><g transform="scale(${cmF(k * 100) / 100})">${T}<circle class="ce-traç" style="--i:7" pathLength="1" stroke-dasharray="1" r="68" fill="none" stroke="#dff4ff" stroke-width="4"/><path class="ce-traç" style="--i:8" pathLength="1" stroke-dasharray="1" d="M-46 -14Q-20 -34 6 -16T52 -20M-52 20Q-20 4 4 24T46 30" fill="none" stroke="#dff4ff" stroke-width="3.4" stroke-linecap="round"/></g><circle class="ce-batec" cx="${cmF(px)}" cy="${cmF(py)}" r="${cmF(11 * k)}" fill="#ffd23f" stroke="${CM_INK}" stroke-width="3"/>
        <path class="ce-traç" style="--i:9" pathLength="1" stroke-dasharray="1" d="M${cmF(px + 14)} ${cmF(py - 8)}L${cmF(2 * u - 26)} ${cmF(-L * 0.98)}M${cmF(px + 14)} ${cmF(py + 8)}L${cmF(2 * u - 26)} ${cmF(L * 0.98)}" stroke="#ffe27a" stroke-width="3" fill="none"/></g>
        <g transform="translate(${u} 0)"><g class="ce-lupa"><circle r="${cmF(L)}" fill="#0f2f6c" stroke="#ffe27a" stroke-width="6"/><clipPath id="${id}"><circle r="${cmF(L - 3)}"/></clipPath><g clip-path="url(#${id})"><g transform="scale(${cmF(L) / 118})"><path d="M-150 -44Q0 -92 150 -44V62Q0 14 -150 62Z" fill="#2a66bc" stroke="#dff4ff" stroke-width="4"/><path d="M-150 -34Q0 -82 150 -34M-150 50Q0 2 150 50" stroke="#8fc4f4" stroke-width="3" fill="none"/>
        ${ceRoda(-78, 4, 25, 10, 8, 0)}${ceRoda(78, 4, 25, 10, 8, 1)}${ceRoda(-111, 25, 14, 6, 4.8, 1)}${ceRoda(111, 25, 14, 6, 4.8, 0)}<circle cy="-14" r="50" fill="#0f2f6c" stroke="#dff4ff" stroke-width="5"/><circle cy="-14" r="43" fill="#ffd23f" opacity="0.2"/><g transform="translate(0 -14)"><g class="ce-batec">${ceSolet(0.86)}</g></g>
        <path d="M-40 58L-20 34M40 58L20 34M0 38V70" stroke="#dff4ff" stroke-width="4"/></g></g></g></g>`; } },
    // 5 · els dos, amb la idea: a la pantalla, el sol entra al seu tros i l'anell s'encén
    { big: true, cap: "Som-hi.", at: "tr", draw: (W, H) => { const f = H / 2 - 24, r = Math.min(128, H * 0.4), y = -14, d = Math.min(W * 0.25, 205);
      return `${cmRect(W, H, "#2a2a72")}<g class="ce-encen">${cmLines(W, H, 0, y, 150, "#ffe27a", 0.6, 54, 6)}</g>${cmDots(W, H, "#12124a", 0.5)}<circle cy="${y}" r="${cmF(r + 14)}" fill="#0f2f6c" stroke="${CM_INK}" stroke-width="6"/><g transform="translate(0 ${cmF(y)})">${Array.from({ length: 7 }, (_, i) => { const m = i * 360 / 7, p = ceTros(r, r * 0.72, m - 23.7, m + 23.7); return `<path d="${p}" fill="#bfe6ff" fill-opacity="0.14" stroke="#dff4ff" stroke-width="3.4" stroke-linejoin="round"/><path class="ce-encen" style="animation-delay:${2.1 + Math.min(i, 7 - i) * 0.18}s" d="${p}" fill="#ffc23f" opacity="0.8"/>`; }).join("")}</g>${ceBola(0, y, r * 0.5, ceVerd())}
        <g transform="translate(0 ${cmF(y - r * 0.86)})"><g class="ce-entra" style="--y:${cmF(r * 1.7)}px">${ceSolet(0.56)}</g></g>
        <path d="M${-W / 2 - 4} ${f}H${W / 2 + 4}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#141640" stroke="${CM_INK}" stroke-width="5"/><g class="ce-bot" style="animation-delay:2.2s">${cmWho("informatic", -d, f + 22, 206, { rot: 6, cls: "cm-push" })}</g><g class="ce-bot b" style="animation-delay:2.35s">${cmWho("forestal", d, f + 22, 198, { rot: -6, cls: "cm-push r" })}</g>`; } },
  ] },
});
document.head.insertAdjacentHTML("beforeend", `<style id="ce-css">${CE_CSS}</style>`);
