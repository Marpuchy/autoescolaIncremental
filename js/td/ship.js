// ===== LA NAU (acte 2) =====
// La base de Marc i Alba: aparcada al mapa del sistema solar (js/td/act2.js). Es veu en tall, com una casa de nines:
// dos pisos amb la sala de control (l'ordinador → Informàtica), l'hivernacle, la sala d'estar (la gata i la motxilla →
// Forestal), la sala de trofeus (les Matrícules d'Honor que tens) i dues sales encara tancades. L'escotilla torna al mapa.

// la nau, menuda, al mapa (es pot tocar)
function tdShipIcon() {
  return `<g class="tdsp-ship" data-ship="1" tabindex="0" role="button" aria-label="Entrar a la nau" transform="translate(330 715) rotate(-8)">
    <ellipse cx="10" cy="0" rx="120" ry="70" fill="#f2c200" opacity="0.07"/>
    <path d="M-80 0 Q-70 -32 -30 -36 H60 L90 -26 V26 L60 36 H-30 Q-70 32 -80 0 Z" fill="#c8d0dc" stroke="#6b7480" stroke-width="3"/>
    <path d="M-30 -36 V36 M20 -36 V36" stroke="#8a94a4" stroke-width="2"/>
    ${[-50, -5, 40].map(x => `<circle cx="${x}" cy="-8" r="7" fill="#4ad8ff" stroke="#2b313b" stroke-width="2"/>`).join("")}
    <rect x="90" y="-22" width="16" height="14" fill="#6b7480"/><rect x="90" y="8" width="16" height="14" fill="#6b7480"/>
    <path class="tdsp-ship-fire" d="M106 -15 l26 0 -26 6 Z M106 15 l26 0 -26 6 Z" fill="#ff8a1f"/>
    <circle class="tdsp-ship-led" cx="-60" cy="20" r="3.5" fill="#3cc46a"/>
    <text x="10" y="62" text-anchor="middle" font-size="20" font-weight="800" fill="#f2c200">La nau</text></g>`;
}

// ---- l'interior
const TD_SHIP_SPOTS = [ // [nom, títol, x, y, amplària, alçària]
  ["pc", "Ordinador: sala d'estudi d'Informàtica", 420, 285, 190, 110],
  ["bag", "Motxilla: sala del bosc (Forestal)", 455, 640, 90, 100],
  ["cat", "La gata", 300, 640, 140, 90],
  ["greenhouse", "Hivernacle", 650, 170, 380, 270],
  ["trophies", "Sala de trofeus", 590, 470, 400, 270],
  ["lockA", "Sala tancada", 1070, 170, 320, 270],
  ["lockB", "Sala tancada", 1010, 470, 380, 270],
  ["exit", "Escotilla: tornar al mapa del sistema solar", 180, 590, 60, 150],
];

function tdShipSvg() {
  const stars = Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 911) % 1600}" cy="${(i * 433) % 900}" r="${0.6 + (i % 4) * 0.4}" fill="#fff" opacity="${0.2 + (i % 6) * 0.1}"/>`).join("");
  const mh = Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].rar === "mh" && td.owned[id]).slice(0, 12);
  const mini = (id, x, y, w) => tdCreatureSvg(id).replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
  const door = (x, y) => `<g><rect x="${x}" y="${y}" width="110" height="160" rx="8" fill="#1a1e28" stroke="#4b5361" stroke-width="4"/>
    <path d="M${x} ${y + 140} h110 M${x} ${y + 20} h110" stroke="#f2c200" stroke-width="6" stroke-dasharray="14 10" opacity="0.6"/>
    <rect x="${x + 40}" y="${y + 62}" width="30" height="24" rx="4" fill="#6b7480"/><path d="M${x + 46} ${y + 62} v-8 a9 9 0 0 1 18 0 v8" stroke="#6b7480" stroke-width="4" fill="none"/>
    <circle cx="${x + 55}" cy="${y + 73}" r="3" fill="#1a1e28"/><circle class="tdsh-led" cx="${x + 95}" cy="${y + 30}" r="5" fill="#e0514a"/></g>`;
  const plant = (x, k, c = "#3cc46a") => `<g transform="translate(${x} 412) scale(${k})"><path d="M0 0 V-40" stroke="#2c6e3a" stroke-width="4"/>
    ${[[-14, -22, -30], [14, -26, 30], [-10, -40, -20], [10, -44, 24], [0, -52, 0]].map(([dx, dy, r]) => `<ellipse cx="${dx}" cy="${dy}" rx="12" ry="6" fill="${c}" transform="rotate(${r} ${dx} ${dy})"/>`).join("")}</g>`;
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="La nau, per dins">
  <defs><linearGradient id="tdsh-hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe5ee"/><stop offset="1" stop-color="#9aa4b4"/></linearGradient>
    <linearGradient id="tdsh-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c89aff" stop-opacity="0.25"/><stop offset="1" stop-color="#1d3a2a"/></linearGradient>
    <radialGradient id="tdsh-port"><stop offset="0" stop-color="#4ad8ff"/><stop offset="0.6" stop-color="#0f3d70"/><stop offset="1" stop-color="#070912"/></radialGradient></defs>
  <rect width="1600" height="900" fill="#070912"/>${stars}
  <!-- casc: morro a l'esquerra, motors a la dreta -->
  <path d="M70 450 Q100 130 320 110 H1330 L1440 150 V750 L1330 790 H320 Q100 770 70 450 Z" fill="url(#tdsh-hull)" stroke="#6b7480" stroke-width="6"/>
  ${[[1440, 230], [1440, 610]].map(([x, y]) => `<rect x="${x}" y="${y}" width="70" height="60" rx="6" fill="#6b7480"/><path class="tdsh-fire" d="M${x + 70} ${y + 8} q60 22 0 44 Z" fill="#ff8a1f"/>`).join("")}
  <!-- interior: dos pisos -->
  <rect x="170" y="160" width="1230" height="580" fill="#1b2130"/>
  <rect x="170" y="440" width="1230" height="30" fill="#4b5361"/><path d="M170 455 H1400" stroke="#6b7480" stroke-width="2" stroke-dasharray="20 12"/>
  ${[[630, 160, 280], [1050, 160, 280], [570, 470, 270], [1000, 470, 270]].map(([x, y, h]) => `<rect x="${x}" y="${y}" width="20" height="${h}" fill="#4b5361"/>`).join("")}
  <!-- sala de control -->
  <rect x="170" y="160" width="460" height="280" fill="#233047"/>
  <circle cx="290" cy="290" r="78" fill="#4b5361"/><circle cx="290" cy="290" r="66" fill="url(#tdsh-port)"/>
  <circle cx="270" cy="270" r="18" fill="#fff" opacity="0.15"/>${[[300, 320, 4], [320, 280, 3], [260, 310, 2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#bfefff" stroke-width="1.2" class="tdsp-bub"/>`).join("")}
  <rect x="400" y="392" width="215" height="12" rx="3" fill="#e8e6e0"/><rect x="410" y="404" width="8" height="36" fill="#cfcfcb"/><rect x="598" y="404" width="8" height="36" fill="#cfcfcb"/>
  <g id="tdsh-pc"><rect x="430" y="300" width="80" height="58" rx="4" fill="#16181c"/><rect x="436" y="306" width="68" height="44" fill="#3f7ad8"/>
    <rect x="520" y="296" width="80" height="62" rx="4" fill="#16181c"/><rect x="526" y="302" width="68" height="48" fill="#2a3a55"/>
    <path d="M444 318 h30 M444 328 h46 M444 338 h22" stroke="#bfe4ff" stroke-width="3"/><path d="M534 318 l10 8 -10 8 M552 334 h20" stroke="#7fd49c" stroke-width="3" fill="none"/>
    <path d="M470 358 v34 M560 358 v34" stroke="#2b2f35" stroke-width="5"/></g>
  <!-- hivernacle -->
  <rect x="650" y="160" width="400" height="280" fill="url(#tdsh-green)"/>
  <path d="M650 200 Q850 120 1050 200" stroke="#bfefff" stroke-width="3" fill="none" opacity="0.4"/>
  ${[720, 850, 980].map(x => `<path d="M${x} 160 v30" stroke="#6b7480" stroke-width="2"/><rect x="${x - 26}" y="190" width="52" height="8" rx="4" fill="#c89aff"/><path d="M${x - 24} 198 l-20 60 h88 l-20 -60 Z" fill="#c89aff" opacity="0.12"/>`).join("")}
  <rect x="660" y="412" width="380" height="28" rx="4" fill="#6b4a2a"/>
  ${plant(690, 1.1)}${plant(760, 1.4, "#7fd49c")}${plant(830, 1)}${plant(900, 1.6, "#4fa64d")}${plant(970, 1.2, "#7fd49c")}${plant(1020, 0.9)}
  <path d="M800 412 q4 -90 -14 -150 M800 300 q-30 -10 -44 -30 M796 330 q28 -10 40 -34 M790 280 q-20 -4 -30 -20" stroke="#2c6e3a" stroke-width="5" fill="none"/>
  <!-- sala tancada (dalt) -->
  <rect x="1070" y="160" width="330" height="280" fill="#141822"/>${door(1180, 270)}
  <!-- sala d'estar: la gata i la motxilla -->
  <rect x="170" y="470" width="400" height="270" fill="#2a2f3c"/>
  <ellipse cx="370" cy="725" rx="170" ry="16" fill="#3a4250"/>
  <!-- l'escotilla d'eixida (al mapa) -->
  <rect x="180" y="590" width="58" height="150" rx="6" fill="#4b5361"/><circle cx="209" cy="636" r="20" fill="#1a1e28" stroke="#6b7480" stroke-width="3"/><circle cx="209" cy="636" r="12" fill="url(#tdsh-port)"/><rect x="226" y="676" width="6" height="20" rx="2" fill="#f2c200"/>
  <g transform="translate(250 740)"><rect x="0" y="-130" width="12" height="130" fill="#c8a878"/><rect x="-26" y="-138" width="64" height="10" rx="4" fill="#efe6d4"/>
    <rect x="-20" y="-64" width="54" height="8" rx="4" fill="#efe6d4"/><path d="M2 -128 v126" stroke="#a88a5a" stroke-width="3" stroke-dasharray="3 4"/></g>
  <g transform="translate(350 712)"><g id="tdsh-cat"><ellipse cx="0" cy="12" rx="62" ry="12" fill="#c96a8a"/><ellipse cx="0" cy="0" rx="44" ry="20" fill="#9a8a7a"/>
    <path d="M-40 -8 q-6 -20 6 -22 l8 14 Z M-24 -14 q2 -18 14 -14 l-4 14 Z" fill="#9a8a7a"/><circle cx="-34" cy="-4" r="15" fill="#9a8a7a"/>
    <path d="M-40 -4 q4 3 8 0 M-30 -4 q4 3 8 0" stroke="#2b2f35" stroke-width="2" fill="none"/><path d="M-36 -18 v8 M-22 -12 l-4 7" stroke="#6a5a4a" stroke-width="2"/>
    <path class="tdsh-tail" d="M40 6 q34 -4 30 -30" stroke="#9a8a7a" stroke-width="9" fill="none" stroke-linecap="round"/>
    <text class="tdsh-zz" x="-20" y="-34" font-size="20" font-weight="800" fill="#bfe4ff">z</text></g></g>
  <g id="tdsh-bag" transform="translate(500 740)"><path d="M-34 0 v-62 q0 -26 34 -26 q34 0 34 26 v62 Z" fill="#1d2a3a" stroke="#0e141c" stroke-width="3"/>
    <rect x="-22" y="-44" width="44" height="30" rx="6" fill="#26374c"/><path d="M-16 -88 q16 -22 32 0" stroke="#0e141c" stroke-width="5" fill="none"/>
    <circle cx="14" cy="-28" r="7" fill="#3cc46a"/><path d="M14 -33 v10 M9 -28 h10" stroke="#fff" stroke-width="2"/></g>
  <!-- sala de trofeus: les Matrícules d'Honor que ja tens, en vitrines -->
  <rect x="590" y="470" width="410" height="270" fill="#2a2234"/>
  ${[560, 650, 740].map(y => `<rect x="605" y="${y}" width="380" height="10" rx="3" fill="#6b4a2a"/>`).join("")}
  ${mh.map((id, i) => mini(id, 612 + (i % 4) * 94, 496 + Math.floor(i / 4) * 90, 70)).join("")}
  ${Array.from({ length: Math.max(0, 12 - mh.length) }, (_, j) => { const i = mh.length + j; return `<path d="M${647 + (i % 4) * 94} ${556 + Math.floor(i / 4) * 90} l-12 0 4 -8 h16 l4 8 Z" fill="#4b5361"/>`; }).join("")}
  <path d="M780 480 l14 0 -2 12 q-5 8 -5 14 h10 v6 h-30 v-6 h10 q0 -6 -5 -14 Z" fill="#f2c200" opacity="0.8"/>
  <!-- sala tancada (baix) -->
  <rect x="1020" y="470" width="380" height="270" fill="#141822"/>${door(1150, 560)}
</svg>`;
}

function tdOpenShip() {
  $("space").hidden = true; cancelAnimationFrame(tdSpaceRaf); document.body.classList.remove("space-open");
  $("ship").hidden = false;
  document.body.classList.add("ship-open");
  const hits = TD_SHIP_SPOTS.map(([id, title, x, y, w, h]) => `<rect class="hub-hit${id.startsWith("lock") ? " locked" : ""}" data-shipspot="${id}" tabindex="0" role="button" aria-label="${title}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"><title>${title}</title></rect>`).join("");
  $("ship-scene").innerHTML = tdShipSvg().replace("</svg>", `${hits}</svg>`);
}
function tdCloseShip(toMap = true) {
  $("ship").hidden = true;
  document.body.classList.remove("ship-open");
  if (toMap) tdOpenSpace();
}
function tdShipSpot(id) {
  if (id === "pc") { tdCloseShip(false); tdOpenLobby("informatic"); }
  else if (id === "bag") { tdCloseShip(false); tdOpenLobby("forestal"); }
  else if (id === "exit") tdCloseShip();
  else if (id === "cat") { const c = $("tdsh-cat"); c?.classList.remove("purr"); void c?.getBBox(); c?.classList.add("purr"); toast("🐈 Mrrrr… (la gata també ha vingut)", ""); }
  else if (id === "greenhouse") toast("🌱 L'hivernacle: les plantes que ens hem endut de la Terra", "");
  else if (id === "trophies") toast("🏆 La sala de trofeus: les teues Matrícules d'Honor", "");
  else if (id.startsWith("lock")) toast("🔒 Esta sala encara no es pot obrir", "bad");
}
function initTdShip() {
  const act = ev => { const s = ev.target.closest("[data-shipspot]"); if (s) tdShipSpot(s.dataset.shipspot); };
  $("ship").addEventListener("click", act);
  $("ship").addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { if (ev.target.closest("[data-shipspot]")) { ev.preventDefault(); act(ev); } } else if (ev.key === "Escape") tdCloseShip(); });
}
