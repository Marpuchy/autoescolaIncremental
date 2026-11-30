// ===== ACTE 2: EL SISTEMA SOLAR =====
// Pla complet a docs/acte2.md. Els 6 mons del joc d'estudi són l'acte 1 (la Terra); en passar el món 6 de la teua sala,
// per la finestra de l'habitació es viatja pel sistema solar. Cada planeta és una cara de l'Oblit; el primer és l'Abisme.
// Tot es guarda dins de td (td.a2): l'acte 1 no es toca.
// De moment (fase 1: el sistema solar i la nau) només a la versió de proves: a la web publicada no s'obri fins que l'acte 2 estiga fet.
const TD_ACT2_LIVE = false;
const tdA2Room = () => tdLoanRoom(); // la sala de qui juga: Marc, Informàtica; Alba, Forestal
const tdA2Open = () => (TD_ACT2_LIVE || (typeof cloudProd === "function" && !cloudProd())) && tdClearedIn(tdA2Room(), 6);

function tdCleanA2(a) {
  const out = { carry: {}, arrived: {} };
  if (!a || typeof a !== "object") return out;
  for (const mode of Object.keys(TD_POINTS)) {
    const id = a.carry?.[mode];
    if (TD_DEFENDERS[id]?.rar === "mh" && tdModeOf(id) === mode) out.carry[mode] = id;
    if (a.arrived?.[mode] === true && out.carry[mode]) out.arrived[mode] = true;
  }
  return out;
}

// Planetes, de dins cap a fora. lore: el que diu el diari de bord de la nau
const TD_PLANETS = [
  { id: "terra", name: "La Terra", orbit: 190, speed: 0.11, tilt: 0.55, rot: -18, open: true,
    lore: "On va començar tot. Les distraccions dels sis mons eren l'avantguarda de l'Oblit, la força que es menja el que se sap. Ací ja l'hem fet recular.",
    look: "terra" },
  { id: "abisme", name: "L'Abisme", orbit: 270, speed: 0.08, tilt: 0.3, rot: 22, open: true,
    lore: "Un planeta d'oceà, fosc i fondo. L'Oblit hi té dues cares: el Silenci, que es menja el senyal dels cables submarins, i la Marea Negra, petroli i plàstic que ofeguen el bosc de kelp.",
    look: "abisme" },
  { id: "p3", name: "???", orbit: 345, speed: 0.06, tilt: 0.75, rot: 65, look: "unknown", lore: "Encara no se'n sap res. Els sensors de la nau només hi veuen boira." },
  { id: "p4", name: "???", orbit: 410, speed: 0.045, tilt: 0.42, rot: -48, look: "unknown", lore: "Encara no se'n sap res. Arriben senyals estranys d'aquella òrbita." },
  { id: "p5", name: "???", orbit: 480, speed: 0.035, tilt: 0.62, rot: 8, look: "unknown", lore: "Encara no se'n sap res. Està massa lluny per a veure'l bé." },
  { id: "invasio", name: "La Invasió creuada", orbit: 560, speed: 0.025, tilt: 0.24, rot: -30, look: "invasio",
    lore: "L'origen de l'Oblit. Hi enfronta la natura i la màquina perquè les dues oblidin per què existixen. Només s'hi arriba havent salvat tots els altres planetes." },
];
// Cada òrbita és un cercle en el seu propi pla: es veu com una el·lipse (tilt) girada (rot) al voltant del sol
const tdOrbitAt = (p, a) => { const x = Math.cos(a) * p.orbit, y = Math.sin(a) * p.orbit * p.tilt, r = p.rot * Math.PI / 180;
  return [800 + x * Math.cos(r) - y * Math.sin(r), 450 + x * Math.sin(r) + y * Math.cos(r), Math.sin(a)]; };

// Dibuix de cada planeta (radi r, centrat a 0,0)
function tdPlanetSvg(look, r) {
  const ring = (c, o = 0.5) => `<circle r="${r * 1.35}" fill="${c}" opacity="0.12"/><circle r="${r}" fill="none" stroke="${c}" stroke-width="2" opacity="${o}"/>`;
  if (look === "terra") return `${ring("#7fd4ff")}<circle r="${r}" fill="#2a7ad8"/><path d="M${-r * 0.6} ${-r * 0.3} q${r * 0.4} ${-r * 0.5} ${r * 0.7} ${-r * 0.1} q${-r * 0.1} ${r * 0.5} ${-r * 0.5} ${r * 0.6} q${-r * 0.3} 0 ${-r * 0.2} ${-r * 0.5} Z M${r * 0.2} ${r * 0.2} q${r * 0.5} ${-r * 0.2} ${r * 0.6} ${r * 0.3} q${-r * 0.3} ${r * 0.4} ${-r * 0.6} ${r * 0.1} Z" fill="#3cc46a"/><ellipse cx="${-r * 0.3}" cy="${-r * 0.4}" rx="${r * 0.35}" ry="${r * 0.18}" fill="#fff" opacity="0.18"/>`;
  if (look === "abisme") return `${ring("#4ad8ff", 0.8)}<circle r="${r}" fill="#0a2a52"/><circle r="${r * 0.82}" fill="#0f3d70"/><path d="M${-r} ${r * 0.1} q${r * 0.5} ${-r * 0.25} ${r} 0 t${r} 0" stroke="#4ad8ff" stroke-width="2.4" fill="none" opacity="0.6"/>
    ${[[-0.4, -0.3, 0.09], [0.3, -0.5, 0.06], [0.45, 0.3, 0.08], [-0.2, 0.5, 0.05]].map(([x, y, k]) => `<circle class="tdsp-bub" cx="${r * x}" cy="${r * y}" r="${r * k}" fill="none" stroke="#bfefff" stroke-width="1.4"/>`).join("")}
    <circle cx="${r * 0.15}" cy="${r * 0.15}" r="${r * 0.12}" fill="#4ad8ff" opacity="0.8"/>`;
  if (look === "invasio") return `${ring("#ff4a5a")}<circle r="${r}" fill="#3a4a3a"/><path d="M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z" fill="#5a5f6a"/><path d="M${-r * 0.5} ${-r * 0.4} q${r * 0.2} ${r * 0.3} 0 ${r * 0.6} M${r * 0.3} ${-r * 0.6} l${r * 0.2} ${r * 0.4} l${-r * 0.3} ${r * 0.3} l${r * 0.2} ${r * 0.4}" stroke="#ff4a5a" stroke-width="2" fill="none"/>`;
  return `<circle r="${r}" fill="#2b313b" stroke="#6b7480" stroke-width="2" stroke-dasharray="5 5"/><text y="${r * 0.3}" text-anchor="middle" font-size="${r * 0.9}" fill="#aab3c0" font-weight="800">?</text>`;
}

let tdSpaceSel = "abisme", tdSpacePick = null, tdSpaceRaf = 0;
function tdOpenSpace() {
  if (!tdA2Open()) return;
  tdSpaceSel = "abisme"; tdSpacePick = null;
  if (typeof closeRoom === "function") closeRoom();
  $("space").hidden = false;
  document.body.classList.add("space-open");
  tdRenderSpace();
  const t0 = performance.now();
  const spin = now => { // els planetes giren al voltant del sol
    if ($("space").hidden) return;
    const t = (now - t0) / 1000;
    TD_PLANETS.forEach((p, i) => {
      const [x, y, z] = tdOrbitAt(p, i * 1.1 + t * p.speed), g = document.getElementById(`tdsp-${p.id}`);
      if (g) g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.85 + 0.25 * (z + 1) / 2).toFixed(3)})`);
    });
    tdSpaceRaf = requestAnimationFrame(spin);
  };
  cancelAnimationFrame(tdSpaceRaf);
  tdSpaceRaf = requestAnimationFrame(spin);
}
function tdCloseSpace() {
  $("space").hidden = true;
  document.body.classList.remove("space-open");
  cancelAnimationFrame(tdSpaceRaf);
  if (typeof openRoom === "function") openRoom();
}

function tdRenderSpace() {
  const stars = Array.from({ length: 90 }, (_, i) => { const x = (i * 977) % 1600, y = (i * 563) % 900, r = 0.6 + (i % 5) * 0.35;
    return `<circle class="tdsp-star${i % 4 ? "" : " tw"}" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.25 + (i % 7) * 0.08}"/>`; }).join("");
  const orbits = TD_PLANETS.map(p => `<ellipse cx="800" cy="450" rx="${p.orbit}" ry="${(p.orbit * p.tilt).toFixed(1)}" transform="rotate(${p.rot} 800 450)" fill="none" stroke="${p.id === tdSpaceSel ? "#f2c200" : "#6b7480"}" stroke-width="${p.id === tdSpaceSel ? 2 : 1}" stroke-dasharray="${p.look === "unknown" ? "4 8" : "none"}" opacity="0.5"/>`).join("");
  const planets = TD_PLANETS.map(p => `<g id="tdsp-${p.id}" class="tdsp-planet${p.id === tdSpaceSel ? " sel" : ""}" data-planet="${p.id}" tabindex="0" role="button" aria-label="${p.name}">
      ${tdPlanetSvg(p.look, p.id === "terra" ? 30 : p.id === "abisme" ? 38 : 26)}<circle r="48" fill="transparent"/></g>`).join("");
  $("space").innerHTML = `<div class="hub-top tdsp-top"><h2>🪐 El sistema solar</h2><button class="small secondary" data-space="close">↩ Tornar a l'habitació</button></div>
    <div class="tdsp-body"><svg class="tdsp-map" viewBox="150 110 1300 680" preserveAspectRatio="xMidYMid meet" aria-label="Mapa del sistema solar">
      <defs><radialGradient id="tdsp-sun"><stop offset="0" stop-color="#fff6c8"/><stop offset="0.4" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>
      <rect width="1600" height="900" fill="#070912"/>${stars}${orbits}<circle class="tdsp-sun" cx="800" cy="450" r="90" fill="url(#tdsp-sun)"/><circle cx="800" cy="450" r="40" fill="#ffe27a"/>${planets}${tdShipIcon()}</svg>
    <aside class="tdsp-card">${tdSpaceCard()}</aside></div>`;
}

// La fitxa del planeta triat (i, a l'Abisme, la tria de la Matrícula que t'emportes)
function tdSpaceCard() {
  const p = TD_PLANETS.find(x => x.id === tdSpaceSel), room = tdA2Room(), carry = td.a2.carry[room];
  let act = "";
  if (p.id === "terra") act = `<p class="muted">✔ Ací vius. Torna a l'habitació per a seguir als sis mons.</p>`;
  else if (p.id === "abisme") {
    if (!carry) {
      const mine = Object.keys(TD_DEFENDERS).filter(id => TD_DEFENDERS[id].rar === "mh" && td.owned[id] && tdModeOf(id) === room);
      act = `<h4>Qui t'acompanya?</h4><p class="muted">Només una Matrícula d'Honor aguanta el salt. Hi arribarà ferida per l'Oblit: amb una altra forma, més fluixa i sense la seua habilitat especial, i sempre a l'equip. Mon a món recordarà qui era.</p>
        ${mine.length ? `<div class="tdsp-mh">${mine.map(id => `<button class="tdsp-mh-pick${tdSpacePick === id ? " sel" : ""}" data-space="pick" data-id="${id}" aria-pressed="${tdSpacePick === id}">${tdCreatureSvg(id)}<span>${TD_DEFENDERS[id].name}</span></button>`).join("")}</div>
          <button data-space="go" ${tdSpacePick ? "" : "disabled"}>🚀 Viatjar a l'Abisme${tdSpacePick ? ` amb ${TD_DEFENDERS[tdSpacePick].name}` : ""}</button>`
          : `<p class="muted">Encara no tens cap Matrícula d'Honor d'aquesta sala.</p>`}`;
    } else act = `<p>🎓 T'acompanya <strong>${TD_DEFENDERS[carry].name}</strong>, ferida per l'Oblit.</p>
      <button data-space="enter">🌊 Baixar a l'Abisme</button>`;
  } else if (p.id === "invasio") act = `<p class="muted">🔒 Primer cal salvar els altres planetes.</p>`;
  else act = `<p class="muted">🔒 Encara no s'hi pot anar.</p>`;
  // els planetes també en una fila de botons (al mòbil, al mapa queden menuts)
  const chips = `<div class="tdsp-chips">${TD_PLANETS.map((q, i) => `<button class="tdsp-chip${q.id === p.id ? " sel" : ""}" data-planet="${q.id}" aria-pressed="${q.id === p.id}" title="${q.name}">${["🌍", "🌊", "❔", "❔", "❔", "⚔️"][i]}</button>`).join("")}</div>`;
  return `${chips}<h3>${p.name}</h3><p class="tdsp-lore">${p.lore}</p>${act}`;
}

// En arribar a un planeta, el diari de bord de la nau (un missatge del correu, sense regal)
const tdA2Mail = () => td.a2?.arrived?.[tdA2Room()] ? [{ id: "a2-abisme-diari", date: "", from: "Diari de bord de la nau", title: "Arribada a l'Abisme",
  text: "Hem eixit de la Terra. Les distraccions que vam fer recular als sis mons només eren l'avantguarda de l'Oblit, la força que es menja el que se sap; el Tribunal ens ho va confessar abans de desfer-se.\nLa nau té dos mòduls: el meu i el teu. En cada planeta es transformen en una sala. Ací, a l'Abisme, l'Oblit té dues cares: el Silenci, als cables submarins, i la Marea Negra, al bosc de kelp.\nNomés una Matrícula d'Honor ha aguantat el salt, i ha arribat ferida. Si salvem els mons d'este planeta, recordarà qui era.",
  local: true }] : [];

function initTdSpace() {
  $("space").addEventListener("click", ev => {
    if (ev.target.closest("[data-ship]")) { tdOpenShip(); return; }
    const b = ev.target.closest("[data-space], [data-planet]");
    if (!b) return;
    if (b.dataset.planet) { tdSpaceSel = b.dataset.planet; tdSpacePick = null; tdRenderSpace(); return; }
    const act = b.dataset.space;
    if (act === "close") tdCloseSpace();
    else if (act === "pick") { tdSpacePick = b.dataset.id; $("space").querySelector(".tdsp-card").innerHTML = tdSpaceCard(); }
    else if (act === "go" && tdSpacePick) {
      const room = tdA2Room();
      td.a2.carry[room] = tdSpacePick; td.a2.arrived[room] = true;
      tdSave();
      toast(`🚀 ${TD_DEFENDERS[tdSpacePick].name} t'acompanya a l'Abisme. Mira el correu: el diari de bord.`, "good");
      $("space").querySelector(".tdsp-card").innerHTML = tdSpaceCard();
    } else if (act === "enter") toast("🛠 La sala de l'Abisme encara s'està construint", "");
  });
  $("space").addEventListener("keydown", ev => {
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.closest("[data-ship]")) { ev.preventDefault(); tdOpenShip(); return; }
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.closest("[data-planet]")) { ev.preventDefault(); ev.target.closest("[data-planet]").dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    if (ev.key === "Escape") tdCloseSpace();
  });
  initTdShip();
}
