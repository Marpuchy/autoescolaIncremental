// ===== ESDEVENIMENT DE NADAL (del 20/12 al 6/1) · la sala de Nadal de la nau =====
// A l'habitació apareix una trampilla al terra: baixa a una sala de la nau decorada (l'arbre, llums, neu per les
// finestres). La consola obri el camp de proves: tries Matrícules d'Honor dels mons que ja has passat i un d'eixos mons,
// i el combat de veritat s'obri en un iframe (tdnadal.html + js/td/nadal-camp.js): Nv. 25, ★5, la forma més forta,
// maná infinit i onades sense fi. No dona res ni guarda res (l'iframe té una partida nova en memòria).
// Fora de les dates no es veu (a la versió de proves, sempre).
const TD_XMAS = { show: ["20/12/2026", "06/01/2027"], max: 8, equip: 10 }; // (equip: les que portes a l'esdeveniment)
const tdXmasOn = () => tdInDates(TD_XMAS.show) || (typeof cloudProd === "function" && !cloudProd());

// ---- la trampilla de l'habitació (al terra de fusta, entre la motxilla i la calaixera)
function tdXmasRoom() {
  const svg = $("room-scene")?.querySelector("svg"); if (!svg) return;
  svg.querySelectorAll(".room-xmas").forEach(n => n.remove());
  const on = tdXmasOn();
  document.querySelectorAll('[data-room="xmas"]').forEach(b => { b.hidden = !on; });
  if (!on) return;
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "room-xmas hub-art"); g.id = "room-art-xmas"; g.dataset.spot = "xmas";
  // en perspectiva: la vora de davant més ampla. Taulons, la frontissa, l'anella i un llaç; per les escletxes ix llum
  g.innerHTML = `<path d="M968 708 L1070 708 L1088 770 L952 770 Z" fill="#000" opacity="0.18" transform="translate(3 3)"/>
    <path class="rx-glow" d="M968 708 L1070 708 L1088 770 L952 770 Z" fill="#ffd86a" opacity="0.35"/>
    <path d="M970 710 L1068 710 L1085 767 L955 767 Z" fill="#8a5a32" stroke="#4a2e16" stroke-width="3"/>
    ${[0.25, 0.5, 0.75].map(k => `<path d="M${(970 + 98 * k).toFixed(0)} 710 L${(955 + 130 * k).toFixed(0)} 767" stroke="#4a2e16" stroke-width="2"/>`).join("")}
    <path d="M962 724 L1076 724 M958 752 L1081 752" stroke="#3a3a40" stroke-width="4" opacity="0.8"/>
    <ellipse cx="1020" cy="742" rx="9" ry="5" fill="none" stroke="#c8c8d0" stroke-width="2.4"/>
    <path d="M1020 710 V767 M965 738 H1078" stroke="#d02a2a" stroke-width="5" opacity="0.9"/>
    <g transform="translate(1020 738)"><path d="M0 0 C-14 -12 -22 -2 -12 4 Z M0 0 C14 -12 22 -2 12 4 Z" fill="#e83a3a" stroke="#8a1a1a" stroke-width="1.4"/><circle r="3.4" fill="#ff5a5a"/>
      <path d="M-2 3 L-8 14 M2 3 L8 14" stroke="#e83a3a" stroke-width="3" stroke-linecap="round"/></g>
    ${[[960, 700], [1080, 698], [1094, 760], [946, 772]].map(([x, y], i) => `<path class="rx-spark" style="animation-delay:${i * 0.5}s" d="M${x} ${y - 6} L${x + 1.6} ${y - 1.6} L${x + 6} ${y} L${x + 1.6} ${y + 1.6} L${x} ${y + 6} L${x - 1.6} ${y + 1.6} L${x - 6} ${y} L${x - 1.6} ${y - 1.6} Z" fill="#fff6c8"/>`).join("")}
    <rect class="hub-hit" data-room="xmas" tabindex="0" role="button" aria-label="Trampilla: la sala de Nadal" x="940" y="694" width="160" height="86" fill="transparent"><title>Trampilla: la sala de Nadal</title></rect>`;
  svg.appendChild(g);
}

// ---- la sala de Nadal (una sala de la nau, en perspectiva, com les altres)
function tdXmasScene() {
  const star = (x, y, r) => `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z"`;
  const bulbs = ["#ff4a4a", "#ffd23f", "#4ae08a", "#4ab8ff", "#ff7ad8"];
  // l'arbre: tres pisos de branques, garlanda de llums que parpellegen, boles i l'estrela
  const tiers = [[760, 210, 170], [640, 170, 150], [530, 130, 130], [430, 90, 110]];
  const tree = `<g class="xm-tree">
    <rect x="502" y="760" width="36" height="46" fill="#5a3a1e" stroke="#3a2410" stroke-width="3"/>
    ${tiers.map(([y, w, h]) => `<path d="M${520 - w} ${y} Q520 ${y - 20} ${520 + w} ${y} L520 ${y - h} Z" fill="#1f6a3a" stroke="#0f3a1e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M${520 - w * 0.6} ${y - 14} Q520 ${y - 34} ${520 + w * 0.6} ${y - 14}" stroke="#2f8a4a" stroke-width="4" fill="none"/>`).join("")}
    ${tiers.map(([y, w], k) => `<path d="M${520 - w * 0.9} ${y - 12} Q520 ${y + 14} ${520 + w * 0.85} ${y - 30}" stroke="#2a2a2a" stroke-width="1.6" fill="none"/>
      ${Array.from({ length: 7 }, (_, i) => { const t = (i + 0.5) / 7, x = 520 - w * 0.9 + (w * 1.75) * t, yy = y - 12 + (Math.sin(t * Math.PI) * 18) - 18 * t;
        return `<circle class="xm-bulb b${(i + k) % 3}" cx="${x.toFixed(0)}" cy="${yy.toFixed(0)}" r="6" fill="${bulbs[(i + k) % 5]}"/>`; }).join("")}`).join("")}
    ${[[455, 700, "#d02a2a"], [600, 690, "#ffd23f"], [470, 590, "#4ab8ff"], [575, 575, "#ff7ad8"], [505, 480, "#d02a2a"], [545, 420, "#4ae08a"], [430, 750, "#c0c8d8"], [640, 745, "#4ab8ff"]].map(([x, y, c]) =>
      `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="#fff" stroke-width="1.4" opacity="0.95"/><circle cx="${x - 3}" cy="${y - 4}" r="3" fill="#fff" opacity="0.6"/>`).join("")}
    <g class="xm-star">${star(520, 300, 34)} fill="#ffd23f" stroke="#fff3b0" stroke-width="3"/><circle cx="520" cy="300" r="48" fill="#ffd23f" opacity="0.18"/></g></g>`;
  const gift = (x, y, w, h, c, r) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#0008" stroke-width="2"/>
    <path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.45} H${x + w}" stroke="${r}" stroke-width="6"/>
    <path d="M${x + w / 2} ${y} c-14 -16 -26 -4 0 0 c14 -16 26 -4 0 0" fill="none" stroke="${r}" stroke-width="4"/></g>`;
  const gifts = `<g class="xm-gifts">${gift(400, 790, 70, 56, "#c02a2a", "#ffd23f")}${gift(590, 798, 84, 50, "#2a6ac0", "#fff")}${gift(486, 812, 54, 40, "#2a8a3a", "#ff4a4a")}${gift(352, 818, 44, 34, "#8a3ac0", "#ffd23f")}</g>`;
  // les finestres rodones de la nau: estels i neu que cau (és Nadal a tot l'univers)
  const port = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="#5a6474" stroke="#2b313b" stroke-width="4"/>
    <clipPath id="xm-p${cx}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r}" fill="#0a1430"/>
    <g clip-path="url(#xm-p${cx})">${Array.from({ length: 9 }, (_, i) => `<circle cx="${cx - r + ((i * 37) % (2 * r))}" cy="${cy - r + ((i * 53) % (2 * r))}" r="1.6" fill="#fff" opacity="0.8"/>`).join("")}
      <g class="xm-snow">${Array.from({ length: 12 }, (_, i) => `<circle cx="${cx - r + ((i * 29) % (2 * r))}" cy="${cy - r - 10 + ((i * 41) % (2 * r))}" r="${2 + (i % 3)}" fill="#fff" style="animation-delay:${(-i * 0.37).toFixed(2)}s"/>`).join("")}</g></g>
    ${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${(cx + Math.cos(a * Math.PI / 180) * (r + 7)).toFixed(0)}" cy="${(cy + Math.sin(a * Math.PI / 180) * (r + 7)).toFixed(0)}" r="3" fill="#2b313b"/>`).join("")}</g>`;
  // la garlanda del sostre, amb llums
  const garland = `<path d="M360 160 Q560 230 800 165 Q1040 230 1240 160" stroke="#1f6a3a" stroke-width="12" fill="none" stroke-linecap="round"/>
    ${Array.from({ length: 16 }, (_, i) => { const t = i / 15, seg = t < 0.5 ? t * 2 : (t - 0.5) * 2, x0 = t < 0.5 ? 360 : 800, x = x0 + 440 * seg, y = 160 + 4 * 45 * seg * (1 - seg) + (t < 0.5 ? 5 * seg : 5 * (1 - seg));
      return `<circle class="xm-bulb b${i % 3}" cx="${x.toFixed(0)}" cy="${(y + 6).toFixed(0)}" r="6" fill="${bulbs[i % 5]}"/>`; }).join("")}`;
  // la consola del camp de proves: una taula amb l'holograma d'un camí i una Matrícula
  const consola = `<g class="xm-console"><path d="M1040 640 L1300 640 L1330 760 L1010 760 Z" fill="#3a4252" stroke="#1a1e26" stroke-width="4"/>
    <path d="M1010 760 L1330 760 L1330 790 L1010 790 Z" fill="#262c38"/><rect x="1060" y="650" width="220" height="24" rx="6" fill="#141a24"/>
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${1078 + i * 46}" cy="662" r="6" fill="${bulbs[i]}" class="xm-bulb b${i % 3}"/>`).join("")}
    <g class="xm-holo"><path d="M1070 690 L1270 690 L1250 620 L1090 620 Z" fill="#4af0ff" opacity="0.08"/>
      <path d="M1060 640 L1110 470 M1280 640 L1230 470" stroke="#4af0ff" stroke-width="1.4" opacity="0.4"/>
      <rect x="1100" y="440" width="140" height="150" rx="10" fill="#0a2030" stroke="#4af0ff" stroke-width="3" opacity="0.85"/>
      <path d="M1114 560 H1160 V500 H1226" stroke="#4af0ff" stroke-width="5" fill="none" opacity="0.7"/>
      <path d="M1170 470 L1176 486 L1192 486 L1180 496 L1184 512 L1170 502 L1156 512 L1160 496 L1148 486 L1164 486 Z" fill="#ff3b4e" stroke="#ffd0d6" stroke-width="2"/>
      <text x="1170" y="580" text-anchor="middle" font-size="15" font-weight="800" fill="#bff8ff" font-family="system-ui">CAMP DE PROVES</text></g></g>`;
  // la capsa de joguets (el món de l'esdeveniment): un regal gegant obert, amb un camí nevat i llum que n'ix
  const toy = `<g class="xm-toy"><ellipse cx="880" cy="806" rx="136" ry="18" fill="#000" opacity="0.4"/><radialGradient id="xm-toyg"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.7"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><ellipse class="xm-glow" cx="880" cy="630" rx="170" ry="140" fill="url(#xm-toyg)" opacity="0.6"/>
    <g class="xm-lid"><path d="M770 652 L742 562 L956 520 L990 640 Z" fill="#8e2430" stroke="#38090f" stroke-width="4" stroke-linejoin="round"/><path d="M838 544 L874 648" stroke="#f2c84a" stroke-width="16"/></g>
    <path d="M776 652 H984 L968 686 H792 Z" fill="#1b2a45" stroke="#38090f" stroke-width="4"/><path d="M792 680 Q836 658 880 672 Q924 656 968 680 L966 688 H794 Z" fill="#e8f2fb"/>
    <path d="M768 652 L792 684 H968 L992 652 V800 H768 Z" fill="#c4303c" stroke="#38090f" stroke-width="4" stroke-linejoin="round"/><path d="M768 652 L792 684 V800 H768 Z" fill="#8e2430"/><path d="M880 684 V800 M792 738 H992" stroke="#f2c84a" stroke-width="18"/>
    <path d="M880 738 C846 704 822 744 880 738 C938 744 914 704 880 738" fill="none" stroke="#ffe08a" stroke-width="9"/>
    <svg x="800" y="578" width="64" height="80" viewBox="0 0 100 100" overflow="visible">${TD_ENEMY_ART.soldadet}</svg><svg x="890" y="588" width="74" height="74" viewBox="0 0 100 100" overflow="visible">${TD_ENEMY_ART.osset}</svg>
    <path d="M770 652 L792 684 H968 L990 652 L984 668 L968 700 H792 L776 668 Z" fill="#e0505a" stroke="#38090f" stroke-width="3"/></g>`;
  // l'escala per on has baixat (la trampilla, al sostre)
  const ladder = `<g class="xm-ladder"><path d="M170 40 L330 40 L310 90 L190 90 Z" fill="#1a1e26" stroke="#5a6474" stroke-width="4"/>
    <path d="M205 90 L180 860 M295 90 L320 860" stroke="#8a94a4" stroke-width="10" stroke-linecap="round"/>
    ${Array.from({ length: 11 }, (_, i) => { const y = 140 + i * 68, k = (y - 90) / 770; return `<path d="M${(205 - 25 * k).toFixed(0)} ${y} L${(295 + 25 * k).toFixed(0)} ${y}" stroke="#a8b2c2" stroke-width="7" stroke-linecap="round"/>`; }).join("")}
    <circle cx="250" cy="64" r="22" fill="#ffd86a" opacity="0.25"/></g>`;
  const panels = `${[0.2, 0.4, 0.6, 0.8].map(k => `<path d="M${360 + 880 * k} 140 V640" stroke="#2b313b" stroke-width="3"/>`).join("")}
    <path d="M360 430 H1240" stroke="#2b313b" stroke-width="3"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${(360 - 360 * (i + 1) / 7).toFixed(0)} ${(640 + 260 * (i + 1) / 7).toFixed(0)} L${(1240 + 360 * (i + 1) / 7).toFixed(0)} ${(640 + 260 * (i + 1) / 7).toFixed(0)}" stroke="#1e2430" stroke-width="2"/>`).join("")}
    ${[-3, -2, -1, 0, 1, 2, 3].map(i => `<path d="M${800 + i * 126} 640 L${800 + i * 330} 900" stroke="#1e2430" stroke-width="2"/>`).join("")}`;
  const snowFloor = `<ellipse cx="520" cy="842" rx="250" ry="34" fill="#e8f2ff" opacity="0.12"/>`; // (la catifa de neu, davall de l'arbre)
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-label="La sala de Nadal">
    <rect width="1600" height="900" fill="#0b0f18"/>
    <path d="M0 0 H1600 L1240 140 H360 Z" fill="#1a1f2a"/><path d="M0 0 L360 140 V640 L0 900 Z" fill="#202634"/><path d="M1600 0 L1240 140 V640 L1600 900 Z" fill="#202634"/>
    <rect x="360" y="140" width="880" height="500" fill="#2a3140"/><path d="M360 640 H1240 L1600 900 H0 Z" fill="#161b24"/>
    ${panels}${[700, 860, 1020].map(x => port(x, 320, 54)).join("")}${garland}
    <path d="M0 0 L360 140 M1600 0 L1240 140 M360 640 L0 900 M1240 640 L1600 900" stroke="#0e1218" stroke-width="4"/>
    ${ladder}${snowFloor}${tree}${gifts}${toy}${consola}
    <g class="xm-wreath"><circle cx="1420" cy="330" r="54" fill="none" stroke="#1f6a3a" stroke-width="22"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${(1420 + Math.cos(i * 0.785) * 54).toFixed(0)}" cy="${(330 + Math.sin(i * 0.785) * 54).toFixed(0)}" r="6" fill="#e83a3a"/>`).join("")}
      <path d="M1420 384 c-18 -4 -26 14 -10 16 Z M1420 384 c18 -4 26 14 10 16 Z" fill="#e83a3a"/></g>
    ${[["mon", 750, 510, 250, 300, "La capsa de joguets: l'esdeveniment de Nadal"], ["camp", 1005, 420, 340, 390, "Consola: el camp de proves"], ["tree", 300, 250, 440, 560, "L'arbre de Nadal"], ["up", 150, 30, 200, 560, "Escala: tornar a l'habitació"]].map(([s, x, y, w, h, t]) =>
      `<rect class="hub-hit" data-xmas="${s}" tabindex="0" role="button" aria-label="${t}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"><title>${t}</title></rect>`).join("")}
  </svg>`;
}

function tdOpenXmas() {
  if (typeof closeRoom === "function") closeRoom();
  $("xmas").hidden = false; document.body.classList.add("xmas-open");
  $("xmas-scene").innerHTML = tdXmasScene();
  $("xmas-info").hidden = true;
}
function tdCloseXmas() {
  tdXmasCampClose();
  $("xmas").hidden = true; document.body.classList.remove("xmas-open");
  if (typeof openRoom === "function") openRoom();
}

// ---- el camp de proves: què es pot triar
// Les Matrícules dels mons que ja has passat (la del món: TD_FORGE[id].world), sempre en la forma evolucionada: les de la Terra,
// l'abissal (fase 4) si ja has arribat a l'Abisme; les de l'Abisme, la de neó si ja has arribat a la Metròpoli; les de la Metròpoli
// ja són de neó. Les que encara no tenen desbloquejada l'evolució no ixen (22/12, ho va demanar Marc). També per a l'esdeveniment.
const tdXmasReached = pl => !!(pl === "abisme" ? td.a2?.arrived && Object.values(td.a2.arrived).some(Boolean) : td.a2?.reached?.[pl] && Object.values(td.a2.reached[pl]).some(Boolean))
  || TD_WORLDS.some(w => !w.event && tdPlanetOf(w.mode) === pl && ((td.worlds?.[w.id]?.clears || 0) > 0 || (td.worlds?.[w.id]?.best || 0) > 0)); // (o ja hi has jugat)
// (24/12, Marc) Les d'un planeta no ixen fins que no has gastat la seua Gemma i la teua Matrícula hi ha evolucionat: amb la de l'Abisme, les
// abissals; amb la de neó, les de neó (les de l'Abisme evolucionades i les de la Metròpoli); amb la d'aurora, les boreals i les de la Glacera
const tdXmasGemma = pl => Object.values(TD_A2_PLANETS[pl]?.rooms || {}).some(m => td.a2?.imbued?.[m]) && (pl !== "glacera" || tdGlacOn());
const TD_XMAS_SEG = { terra: "abisme", abisme: "metropoli", metropoli: "glacera" };
function tdXmasPhase(id) {
  const pl = tdPlanetOfWorld(TD_FORGE[id].world), D = { terra: TD_MH_ABYSS, abisme: TD_MH_METRO_DATA, metropoli: TD_MH_GLAC_DATA }[pl];
  return D?.[id] && tdXmasGemma(TD_XMAS_SEG[pl]) ? 4 : null;
}
const tdXmasPassed = () => Object.keys(TD_FORGE).filter(id => TD_DEFENDERS[id] && TD_MH_ORIG(id).rar === "mh" && (td.worlds?.[TD_FORGE[id].world]?.clears || 0) > 0);
const tdXmasMhs = () => tdXmasPassed().filter(id => tdXmasPhase(id) === 4 || (["metropoli", "glacera"].includes(tdPlanetOfWorld(TD_FORGE[id].world)) && tdXmasGemma(tdPlanetOfWorld(TD_FORGE[id].world))))
  .sort((a, b) => TD_FORGE[a].world - TD_FORGE[b].world);
const tdXmasMhName = id => tdXmasPhase(id) === 4 ? (TD_MH_ABYSS[id] || TD_MH_METRO_DATA[id] || TD_MH_GLAC_DATA[id])?.name || TD_DEFENDERS[id].name : TD_MH_ORIG(id).name;
const tdXmasMhArt = id => tdXmasPhase(id) === 4 ? tdFormSvg(id, 4) : tdCreatureSvg(id); // (el dibuix de la forma, no el de la bàsica)
const tdXmasMhTag = id => { const pl = tdPlanetOfWorld(TD_FORGE[id].world); return pl === "terra" ? "abissal" : pl === "glacera" ? "de la Glacera" : pl === "metropoli" && tdXmasPhase(id) === 4 ? "boreal" : "de neó"; };
// per què no n'hi ha cap
const tdXmasNoMhs = () => tdXmasPassed().length ? "Les Matrícules que tens encara no han evolucionat: gasta la Gemma de l'Abisme (la dona el món 5) a la Fusió i ací eixiran les abissals; amb la Gemma de neó, les de neó."
  : "Encara no has passat l'onada 100 de cap món. Quan ho faces i la teua Matrícula evolucione amb la Gemma de l'Abisme, ací eixiran les abissals.";
const tdXmasMhQuery = ids => ids.map(id => { const p = tdXmasPhase(id); return p == null ? id : `${id}:${p}`; }).join(",");
const tdXmasWorlds = () => TD_WORLDS.filter(w => !w.soon && w.id < 900 && (td.worlds?.[w.id]?.clears || 0) > 0);
let tdXmasSel = [], tdXmasWorld = null, tdXmasWorldsOpen = false;
// el desplegable dels mons: propi (el del navegador ix blanc), agrupat per planeta i sala
function tdXmasWorldHtml(worlds) {
  const w0 = worlds.find(w => w.id === tdXmasWorld), G = {}; for (const w of worlds) (G[w.mode] ||= []).push(w);
  const sala = m => tdPlanetOf(m) === "terra" ? TD_ROOMS_NAME[m] : { abi: "L'Estació", abf: "La Cúpula", mti: "El gratacel", mtf: "El parc", gli: "L'arxiu", glf: "La taigà" }[m];
  return `<div class="xm-world${tdXmasWorldsOpen ? " open" : ""}"><button class="secondary xm-world-btn" data-xmas="worlds" aria-expanded="${tdXmasWorldsOpen}" aria-controls="xm-world-list"><span class="muted">On jugues</span><strong>${w0 ? `${tdPlanetIcon(tdPlanetOfWorld(w0.id))} ${w0.name}` : "Tria un món"}</strong><i aria-hidden="true">▾</i></button>
    ${tdXmasWorldsOpen ? `<div class="xm-world-list" id="xm-world-list">${Object.entries(G).map(([m, L]) => `<h4>${tdPlanetIcon(tdPlanetOf(m))} ${tdPlanetName(tdPlanetOf(m))} · ${sala(m)}</h4><div>${L.map((w, i) => `<button class="${w.id === tdXmasWorld ? "on" : ""}" data-xmas-w="${w.id}" aria-pressed="${w.id === tdXmasWorld}"><em>${w.id % 100}</em>${w.name}</button>`).join("")}</div>`).join("")}</div>` : ""}</div>`;
}
const TD_ROOMS_NAME = { informatic: "Informàtica", forestal: "Forestal" };
function tdXmasPicker() {
  const mhs = tdXmasMhs(), worlds = tdXmasWorlds();
  tdXmasSel = tdXmasSel.filter(id => mhs.includes(id));
  if (!worlds.some(w => w.id === tdXmasWorld)) tdXmasWorld = worlds[worlds.length - 1]?.id ?? null;
  const box = $("xmas-info");
  box.innerHTML = `<div class="td-card xm-card" role="dialog" aria-label="Camp de proves"><button class="small secondary hub-card-close" data-xmas="close" aria-label="Tancar">✕</button>
    <h3>🎄 Camp de proves</h3>
    ${!mhs.length ? `<p class="muted">${tdXmasNoMhs()}</p>` : `
    <p class="muted">Tria fins a ${TD_XMAS.max} Matrícules d'Honor evolucionades, abissals o de neó, i on jugar. Totes van al màxim (Nv. 25, ★5 i ◆◆◆◆◆), amb maná infinit i distraccions sense fi. Només és per jugar: no guarda res.</p>
    ${tdXmasWorldHtml(worlds)}
    <div class="xm-mhs">${mhs.map(id => `<button class="xm-mh${tdXmasSel.includes(id) ? " on" : ""}" data-xmas-mh="${id}" aria-pressed="${tdXmasSel.includes(id)}"><span class="xm-mh-art">${tdXmasMhArt(id)}</span><span>${tdXmasMhName(id)}</span><em>${tdXmasMhTag(id)}</em></button>`).join("")}</div>
    <div class="xm-go"><span class="muted">${tdXmasSel.length} / ${TD_XMAS.max}</span><button data-xmas="go"${tdXmasSel.length ? "" : " disabled"}>▶ Començar</button></div>`}</div>`;
  box.hidden = false;
}
function tdXmasCampOpen() {
  if (!tdXmasSel.length || tdXmasWorld == null) return;
  const m = tdXmasMhQuery(tdXmasSel);
  tdXmasCampClose();
  const o = document.createElement("div"); o.id = "xmas-camp";
  o.innerHTML = `<iframe title="Camp de proves" src="tdnadal.html?m=${encodeURIComponent(m)}&w=${tdXmasWorld}"></iframe>`;
  $("xmas").appendChild(o);
  $("xmas-info").hidden = true;
}
function tdXmasCampClose() { $("xmas-camp")?.remove(); }
addEventListener("message", ev => {
  if (!ev.data?.tdSandbox || ev.source !== $("xmas-camp")?.querySelector("iframe")?.contentWindow) return;
  if (ev.data.tdSandbox === "close") { const mon = $("xmas-camp").classList.contains("mon"); tdXmasCampClose(); if (mon) tdXmasMonOpen(); }
  else if (ev.data.tdSandbox === "mon") tdXmasMonSave(ev.data); // (l'esdeveniment: onada, premis i saber, de veritat)
});

function initXmas() {
  const go = id => {
    if (id === "up") tdCloseXmas();
    else if (id === "tree") toast("🎄 Bon Nadal! Baix de l'arbre, el Tió: mira el correu de la sala", "good");
    else if (id === "mon") tdXmasMonOpen();
    else if (id === "mon-go") tdXmasMonGo(false);
    else if (id === "mon-reset") tdXmasMonGo(true);
    else if (id === "camp") { tdXmasWorldsOpen = false; tdXmasPicker(); }
    else if (id === "worlds") { tdXmasWorldsOpen = !tdXmasWorldsOpen; tdXmasPicker(); $("xmas-info").querySelector(tdXmasWorldsOpen ? ".xm-world-list .on" : ".xm-world-btn")?.focus(); if (tdXmasWorldsOpen) $("xmas-info").querySelector(".xm-world-list .on")?.scrollIntoView({ block: "nearest" }); }
    else if (id === "close") $("xmas-info").hidden = true;
    else if (id === "go") tdXmasCampOpen();
  };
  $("xmas").addEventListener("click", ev => {
    const mh = ev.target.closest("[data-xmas-mh]");
    if (mh) { const id = mh.dataset.xmasMh; tdXmasSel = tdXmasSel.includes(id) ? tdXmasSel.filter(x => x !== id) : tdXmasSel.length < TD_XMAS.max ? [...tdXmasSel, id] : tdXmasSel; tdXmasPicker(); return; }
    const eq = ev.target.closest("[data-xmas-eq]"); if (eq) { tdXmasEquipTria(eq.dataset.xmasEq); return; } // (l'equip de l'esdeveniment: nadal-mon.js)
    const wb = ev.target.closest("[data-xmas-w]"); if (wb) { tdXmasWorld = Number(wb.dataset.xmasW); tdXmasWorldsOpen = false; tdXmasPicker(); $("xmas-info").querySelector(".xm-world-btn")?.focus(); return; }
    const lv = ev.target.closest("[data-xmas-lv]"); if (lv) { tdXmasLv = Number(lv.dataset.xmasLv); tdXmasMonOpen(); return; }
    const rm = ev.target.closest("[data-xmas-room]"); if (rm) { tdXmasPick = rm.dataset.xmasRoom; tdXmasMonOpen(); return; }
    const b = ev.target.closest("[data-xmas]"); if (b) { go(b.dataset.xmas); return; }
    if (ev.target === $("xmas-info")) $("xmas-info").hidden = true;
  });
  $("xmas-info").addEventListener("keydown", ev => { if (ev.key === "Escape" && tdXmasWorldsOpen) { ev.stopPropagation(); tdXmasWorldsOpen = false; tdXmasPicker(); $("xmas-info").querySelector(".xm-world-btn")?.focus(); } });
  $("xmas-scene").addEventListener("keydown", ev => { const b = ev.target.closest?.("[data-xmas]"); if (b && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); go(b.dataset.xmas); } });
}
initXmas();
