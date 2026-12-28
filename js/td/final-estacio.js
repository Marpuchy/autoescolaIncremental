// ===== ESTUDI: EL FINAL DE L'ESTACIÓ (26/12) =====
// L'Eclipsi i la Nit que no acaba són la mateixa ombra: cada u en venç la meitat. Quan TOTS DOS teniu muntada la setena peça, al plànol ix un botó i
// es fa de dia: tres còmics seguits («Es fa fosc», «Naix un sol» i «Bon dia») i, per a cada u, la seua criatura Única. Si es talla a mitges, el botó seguix on era.
// (Marc, 28/12: l'arribada de les dues, una seqüència de còmic i prou.) Va després de nivells-pistes.js, comic-arribades.js i nadal-reis.js (tdUniqDialog). Classes cf-: td/17-comic.css.
const TD_FINAL_PREMI = { informatic: "falcosolar", forestal: "mantalba" };
const tdFinalMeitat = () => tdEstacioOberta() && !tdViewingOf && tdPecesFetes() === 7; // la meua
const tdFinalAltra = () => Number(tdShareOther?.data?.estacio?.niv?.[7]?.e) === 3;
const tdFinalFet = () => !!td.comics.estacio3 && !!td.owned[TD_FINAL_PREMI[tdA2Room()]];
const tdFinalLlest = () => tdFinalMeitat() && !tdFinalFet() && (tdFinalAltra() || !!td.comics.estacio2); // (una vegada començat, no torna a esperar)
function tdFinalVa() {
  if (!tdFinalLlest() || tdComic) return; $("ship-info").hidden = true;
  const premi = () => { const base = tdA2Room(), id = TD_FINAL_PREMI[base]; if (td.owned[id]) return; tdUniqGive(id, base); tdFet("dia"); tdSave();
    { if (!$("ship").hidden) tdShipGo(tdShipRoom); tdUniqDialog("Criatura Única", TD_DEFENDERS[id].name, `<div class="uniq-art rar-unica">${tdCreatureSvg(id)}</div>`, "Ha nascut amb el primer dia. És al grimori, a la pestanya de les Úniques, i va a totes les sales."); } };
  const tercer = () => td.comics.estacio4 ? premi() : tdComicOpen("estacio4", premi), segon = () => td.comics.estacio3 ? tercer() : tdComicOpen("estacio3", tercer);
  if (td.comics.estacio2) segon(); else tdComicOpen("estacio2", segon);
}
document.addEventListener("click", ev => { if (ev.target.closest?.("#ship-info [data-final]")) tdFinalVa(); });
// què diu el plànol del tros del sol, ja muntat (el crida tdPlanolText): [títol, text, botó] o res
function tdFinalPlanol() {
  if (!tdFinalMeitat() || tdFinalFet()) return null; const qui = tdShareOn() ? tdShareOtherName() : "l'altra persona";
  return tdFinalLlest() ? ["L'anell està sencer", "Les dues meitats de l'ombra han caigut. Només falta el sol.", '<button data-final="1">🌅 Que es faça de dia</button>']
    : ["La sala del sol", `La teua meitat de l'ombra ja ha caigut. Quan ${qui} munte la seua peça, es farà de dia.`, ""];
}
// en arribar la partida de l'altre: si acaba de muntar la seua, t'ho diu una vegada
let tdFinalDit = false;
function tdFinalMira() { if (tdFinalDit || !tdFinalLlest()) return; tdFinalDit = true; toast("🌅 Ja teniu les dues meitats: mira el plànol de l'Estació", "good"); }

// ---------------------------------------------------------------- els còmics
// P: la postura (TD_VIU, art/24-estacio-uniques.js); rot: cap on mira
const cfVol = (id, x, y, s, cls = "", flip = false, P = null, rot = 0) => `<g transform="translate(${cmF(x)} ${cmF(y)}) scale(${flip ? -s : s} ${s}) rotate(${rot})"${P ? ` data-postura='${JSON.stringify(P)}'` : ""}><g class="${cls}">${tdIdsUnics(TD_ART[id].vol)}</g></g>`;
const cfAnell = (r, foc, i0 = 0) => Array.from({ length: 7 }, (_, i) => { const m = i * 360 / 7, d = ceTros(r, r * 0.8, m - 25.2, m + 25.2); return `<path d="${d}" fill="#7a5a2a" stroke="${CM_INK}" stroke-width="4" stroke-linejoin="round"/><path class="${foc ? "cq-ple" : "cf-apaga"}" style="--i:${i0 + i}" d="${d}" fill="#ffc23f"/>`; }).join("");
const cfNpc = (w, bg, llum, cap, n, extra) => ({ cap, at: n % 2 ? "tr" : "tl", draw: (W, H) => { const f = H / 2 - 20, h = Math.min(H * 0.74, W * 0.96, 300); return `${cmRect(W, H, "#070817")}<g class="cq-ple" style="--i:2">${cmRect(W, H, bg)}${cmDots(W, H, "#04050e", 0.35)}${cmLlum(0, f - h * 0.42, h * 1.15, llum, 0.5)}</g><path d="M${-W / 2} ${f}H${W / 2}V${H / 2 + 6}H${-W / 2}Z" fill="#05060f"/>
  ${caNpc(w, n === 3 ? "compta" : n === 2 ? "sorpres" : "content", 0, f + 8, h, "cq-bot")}<g class="cq-ple" style="--i:0">${extra(h, f)}</g>`; } });
const cfLlum = (x, y, c, r = 60) => `<circle class="cm-beat" cx="${cmF(x)}" cy="${cmF(y)}" r="${r}" fill="${c}" opacity="0.28"/><circle cx="${cmF(x)}" cy="${cmF(y)}" r="${cmF(r * 0.36)}" fill="#fffbe6"/>`;

Object.assign(TD_COMICS, {
  estacio2: { pl: "glacera", part: 12, viu: true, quan: () => false, estacio: true, title: "Es fa fosc", bg: "#05060f",
    pages: { wide: { w: 1200, h: 764, p: [[[0, 0], [700, 0], [660, 376], [0, 376]], [[714, 0], [1200, 0], [1200, 376], [674, 376]], ...[0, 1, 2, 3].map(i => [[i * 303, 390], [i * 303 + 291, 390], [i * 303 + 291, 764], [i * 303, 764]])] },
      tall: { w: 400, h: 890, p: [[[0, 0], [400, 0], [400, 220], [0, 234]], [[0, 242], [400, 228], [400, 420], [0, 420]], [[0, 428], [196, 428], [196, 654], [0, 654]], [[204, 428], [400, 428], [400, 654], [204, 654]], [[0, 662], [196, 662], [196, 890], [0, 890]], [[204, 662], [400, 662], [400, 890], [204, 890]]] } },
    panels: [
      { big: true, cap: "L'anell ja estava sencer.", at: "bl", draw: (W, H) => { const r = Math.min(W * 0.33, H * 0.34), y = H * 0.12; return `${cmInkSky(W, H, "#05071a", "#1a2250")}${ceEst(W + 20, H, 60, 19, 90)}${ceBola(0, y, r * 0.6, ceVerd())}<g transform="translate(0 ${cmF(y)})">${cfAnell(r, false)}<g transform="translate(0 ${cmF(-r * 0.9)})">${ceSolet(Math.max(0.7, r / 170))}</g></g>
        <g transform="translate(0 ${cmF(y - r * 0.9)})"><g class="cf-tapa" style="--x:${cmF(W * 0.62)}px;--y:${cmF(-H * 0.3)}px">${cmFoe("eclipsi", 0, 0, r * 0.95)}</g></g>`; } },
      { cap: "I el sol es va apagar.", at: "tr", draw: (W, H) => { const f = H / 2 - 12, h = H * 0.42; return `${caSala("sol", W, H, 800)}<g class="cf-nit">${cmRect(W, H, "#03040e", 'opacity="0.86"')}</g><circle cx="0" cy="${cmF(-H * 0.06)}" r="${cmF(H * 0.05)}" fill="#ff8a3a" class="cm-beat"/><circle cx="0" cy="${cmF(-H * 0.06)}" r="${cmF(H * 0.14)}" fill="#ff8a3a" opacity="0.16" class="cm-beat"/>${cmWho("informatic", -h * 0.42, f + 12, h, { cls: "cq-bot" })}${cmWho("forestal", h * 0.46, f + 12, h * 0.97, { cls: "cq-bot b" })}`; } },
      // un a un, des d'on està cada u, encenen el que tenen
      cfNpc("tofol", "#3a2a1a", "#ffd27a", "Un.", 0, (h, f) => { const x = -h * 0.42, y = f - h * 0.16; return `<path d="M${cmF(x)} ${cmF(f + 4)}V${cmF(y + 16)}" stroke="#7a5a2a" stroke-width="8"/>${cfLlum(x, y, "#ffd27a", h * 0.24)}<circle cx="${cmF(x)}" cy="${cmF(y)}" r="${cmF(h * 0.12)}" fill="none" stroke="#c98a3a" stroke-width="7"/>`; }),
      cfNpc("ona", "#0c3a4a", "#7fe8ff", "Dos!", 1, (h, f) => cfLlum(h * 0.02, f - h * 0.2, "#ffe08a", h * 0.24)),
      cfNpc("set", "#2a1a4a", "#c9a6ff", "Set!", 2, (h, f) => `<path d="M${cmF(h * 0.3)} ${cmF(f - h * 0.24)}L${cmF(h * 0.95)} ${cmF(f - h * 0.86)}V${cmF(f - h * 0.1)}Z" fill="#fffbe6" opacity="0.4"/>${cfLlum(h * 0.32, f - h * 0.24, "#fff6c8", h * 0.16)}`),
      cfNpc("filo", "#4a2418", "#ffb06a", "I… quatre. Quatre!", 3, (h, f) => { const x = h * 0.44, y = f - h * 0.1; return `<path d="M${cmF(x - 13)} ${cmF(f + 6)}V${cmF(y)}H${cmF(x + 13)}V${cmF(f + 6)}Z" fill="#f4ead4" stroke="${CM_INK}" stroke-width="4"/>${cfLlum(x, y - 18, "#ffb04a", h * 0.2)}<path class="cm-beat" d="M${cmF(x)} ${cmF(y - 42)}q14 20 0 34q-14 -14 0 -34Z" fill="#ffc23f"/>`; }),
    ] },
  estacio3: { pl: "glacera", part: 13, viu: true, quan: () => false, estacio: true, title: "Naix un sol", bg: "#1a2a5a",
    pages: { wide: { w: 1200, h: 764, p: [[[0, 0], [470, 0], [430, 340], [0, 340]], [[484, 0], [780, 0], [780, 340], [444, 340]], [[794, 0], [1200, 0], [1200, 340], [794, 340]], [[0, 354], [1200, 354], [1200, 764], [0, 764]]] },
      tall: { w: 400, h: 890, p: [[[0, 0], [400, 0], [400, 214], [0, 228]], [[0, 236], [190, 229], [190, 440], [0, 440]], [[198, 229], [400, 222], [400, 440], [198, 440]], [[0, 448], [400, 448], [400, 890], [0, 890]]] } },
    panels: [
      // les quatre llums arriben als espills, que s'obrin com una flor, i d'ells ix una de sola
      { draw: (W, H) => { const y = H * 0.2, C = ["#ffd27a", "#7fe8ff", "#c9a6ff", "#ffb06a"], P = [[-W / 2, -H * 0.1], [-W / 2, H / 2], [W / 2, H / 2], [W / 2, -H * 0.1]], l = Math.min(H * 0.34, 110); return `${cmInkSky(W, H, "#05071a", "#141a44")}${ceEst(W + 20, H, 40, 29, 90)}${P.map(([a, b], i) => `<path class="cq-traç" style="--i:${i}" pathLength="1" stroke-dasharray="1" d="M${cmF(a)} ${cmF(b)}L0 ${cmF(y)}" stroke="${C[i]}" stroke-width="13" fill="none" opacity="0.8"/><path class="cq-traç" style="--i:${i}" pathLength="1" stroke-dasharray="1" d="M${cmF(a)} ${cmF(b)}L0 ${cmF(y)}" stroke="#fff" stroke-width="4" fill="none"/>`).join("")}
        <g transform="translate(0 ${cmF(y)})"><path class="cq-encen" d="M-10 0L-46 ${cmF(-H)}H46L10 0Z" fill="#fff6c8" opacity="0.9"/>${[-72, 72, -44, 44, -16, 16].map((a, i) => `<g transform="rotate(${a})"><path class="cf-petal" style="--r:${-a}deg;--i:${i}" d="M0 6L${cmF(-l * 0.24)} ${cmF(-l * 0.5)}L0 ${cmF(-l)}L${cmF(l * 0.24)} ${cmF(-l * 0.5)}Z" fill="${i % 2 ? "#dff6ff" : "#a8dcf4"}" stroke="${CM_INK}" stroke-width="4" stroke-linejoin="round"/></g>`).join("")}<circle r="15" fill="#ffe27a" stroke="${CM_INK}" stroke-width="4"/></g>`; } },
      // l'ombra es clavilla
      { draw: (W, H) => { const s = Math.min(W, H) * 0.86; return `${cmRect(W, H, "#ffb03a")}${cmLines(W, H, 0, 0, s * 0.4, "#fff6c8", 0.9, 40, 12)}<g class="cf-trem">${cmFoe("eclipsi", 0, H * 0.03, s)}</g><g class="cq-encen"><path d="M${cmF(-s * 0.06)} ${cmF(-s * 0.42)}L${cmF(s * 0.06)} ${cmF(-s * 0.2)}L${cmF(-s * 0.08)} ${cmF(-s * 0.02)}L${cmF(s * 0.1)} ${cmF(s * 0.16)}L${cmF(-s * 0.02)} ${cmF(s * 0.44)}M${cmF(-s * 0.08)} ${cmF(-s * 0.02)}L${cmF(-s * 0.36)} ${cmF(s * 0.12)}M${cmF(s * 0.06)} ${cmF(-s * 0.2)}L${cmF(s * 0.38)} ${cmF(-s * 0.26)}M${cmF(s * 0.1)} ${cmF(s * 0.16)}L${cmF(s * 0.34)} ${cmF(s * 0.28)}" stroke="#fffbe0" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${cmSfx("CRAC!", 0, -H * 0.32, Math.min(52, W * 0.2), "#fff", -8)}</g>`; } },
      // el sol també es clavilla: dins hi ha algú
      { draw: (W, H) => { const R = Math.min(W, H) * 0.36, C = Array.from({ length: 7 }, (_, i) => { const a = i * 0.9 + 0.3, q = (k, d) => `${cmF(Math.cos(a + d) * R * k)} ${cmF(Math.sin(a + d) * R * k)}`; return `M${q(0.3, 0)}L${q(0.52, 0.16)}L${q(0.74, -0.08)}L${q(1.02, 0.1)}`; }).join("");
        return `${cmInkSky(W, H, "#1a1040", "#c8503a")}${cmLines(W, H, 0, 0, R * 1.3, "#ffd27a", 0.5, 34, 5)}<g class="cf-trem"><path d="${TD_VIU.corona(R, R * 0.36, 19, 2)}" fill="#ff7a1a" stroke="${CM_INK}" stroke-width="4" stroke-linejoin="round"/><circle r="${cmF(R)}" fill="#ffd23f"/><circle r="${cmF(R * 0.8)}" fill="#fff0a8"/>
          <g transform="translate(${cmF(-R * 0.36)} ${cmF(-R * 0.14)}) scale(${cmF(R / 105 * 10) / 10})" style="filter:brightness(0)" opacity=".62" data-postura='{"plega":0.5}'>${tdIdsUnics(TD_ART.falcosolar.vol)}</g><g transform="translate(${cmF(R * 0.36)} ${cmF(R * 0.24)}) scale(${cmF(R / 120 * 10) / 10}) rotate(-70)" style="filter:brightness(0)" opacity=".62">${tdIdsUnics(TD_ART.mantalba.vol)}</g></g>
          <g class="cq-encen"><path d="${C}" stroke="${CM_INK}" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${C}" stroke="#fffbe0" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`; } },
      // i n'ixen dues coses noves
      { big: true, draw: (W, H) => { const k = Math.min(W / 760, H / 330); return `${cmInkSky(W, H, "#ff9a5a", "#ffe08a")}${cmLines(W, H, 0, 0, 70 * k, "#fff6c8", 0.85, 58, 7)}${ceSolet(1.5 * k)}${Array.from({ length: 12 }, (_, i) => { const a = i * 0.52 + 0.2, r = (150 + (i * 47) % 90) * k; return `<path transform="translate(${cmF(Math.cos(a) * r * 1.5)} ${cmF(Math.sin(a) * r * 0.8)}) rotate(${i * 47})" d="M-13 -5L4 -11L14 2L-3 10Z" fill="${i % 2 ? "#ffc23f" : "#ff8a2a"}" stroke="${CM_INK}" stroke-width="3" stroke-linejoin="round"/>`; }).join("")}
        ${cfVol("falcosolar", -W * 0.25, -H * 0.04, 1.55 * k, "cf-ix", true, { bat: 1, bate: 7, carrega: 1, foc: 1, estira: 0.6 }, -12)}${cfVol("mantalba", W * 0.25, H * 0.02, 1.55 * k, "cf-ix b", false, { amp: 1, bate: 5, llum: 1, estira: 0.5 }, -14)}`; } },
    ] },
  estacio4: { pl: "glacera", part: 14, viu: true, quan: () => false, estacio: true, title: "Bon dia", bg: "#1a2a5a",
    pages: { wide: { w: 1200, h: 764, p: [...[0, 1, 2, 3].map(i => [[i * 303, 0], [i * 303 + 291, 0], [i * 303 + 291, 330], [i * 303, 330]]), [[0, 344], [1200, 344], [1200, 764], [0, 764]]] },
      tall: { w: 400, h: 890, p: [[[0, 0], [196, 0], [196, 216], [0, 216]], [[204, 0], [400, 0], [400, 216], [204, 216]], [[0, 224], [196, 224], [196, 440], [0, 440]], [[204, 224], [400, 224], [400, 440], [204, 440]], [[0, 448], [400, 448], [400, 890], [0, 890]]] } },
    panels: [
      // cada una se'n va amb qui li toca. El Falcó cau en picat…
      { draw: (W, H) => { const k = Math.min(W, H) / 290; return `${cmInkSky(W, H, "#3a6ad0", "#ffb070")}${cmLines(W, H, W * 0.7, H * 0.8, 40, "#fff", 0.5, 34, 11)}<g transform="translate(${cmF(-W * 0.02)} ${cmF(-H * 0.03)}) rotate(50)"><g class="cm-push"><path d="M60 -30C0 -58 -90 -34 -330 -8C-110 24 0 50 60 30Z" fill="#ff7a1a" opacity=".6"/><path d="M60 -19C0 -36 -70 -20 -220 -4C-80 16 0 32 60 19Z" fill="#ffd45a" opacity=".8"/></g></g>${cfVol("falcosolar", W * 0.04, H * 0.04, 1.35 * k, "", false, { plega: 1, estira: 1, vent: 1, carrega: 1 }, 50)}`; } },
      // … i li cau en braços a l'ajolot
      { draw: (W, H) => { const h = Math.min(H * 0.5, W * 0.54), f = H / 2 - 16; return `${cmInkSky(W, H, "#5aa0e8", "#ffe2a0")}<path d="M${-W / 2 - 4} ${f - 8}Q0 ${f - 26} ${W / 2 + 4} ${f - 6}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#6fbf5a" stroke="${CM_INK}" stroke-width="4"/>${cmLlum(W * 0.02, -H * 0.17, h * 0.95, "#ffd27a", 0.6)}${cmWho("informatic", 0, f + 6, h, { cls: "cq-bot" })}${cfVol("falcosolar", 0, -H * 0.2, h / 128, "cf-plana", false, { bat: 0.4, bate: 4, obri: 0.8, carrega: 0.8 })}`; } },
      // la Manta passa plana per davant de l'arc de l'estació…
      { draw: (W, H) => { const k = Math.min(W, H) / 290, r = W * 0.95; return `${cmInkSky(W, H, "#4a5ac8", "#ff9ab0")}<path transform="translate(0 ${cmF(H * 0.42 + r * 0.55)})" d="${ceTros(r, r * 0.93, -60, 60)}" fill="#fff2c8" stroke="#e0b45a" stroke-width="3"/>${[["#e0567a", 58, 0.4], ["#ffa24a", 36, 0.6], ["#fff2c4", 13, 0.95]].map(([c, w, o]) => `<path class="cq-traç" style="--i:0" pathLength="1" stroke-dasharray="1" d="M${-W / 2 - 40} ${cmF(H * 0.42)}Q${cmF(-W * 0.3)} ${cmF(H * 0.02)} ${cmF(W * 0.02)} ${cmF(-H * 0.03)}" stroke="${c}" stroke-width="${cmF(w * k)}" fill="none" opacity="${o}"/>`).join("")}${cfVol("mantalba", W * 0.07, -H * 0.05, 1.5 * k, "cf-plana b", false, { amp: 1, bate: 3.4, llum: 1, estira: 0.5 }, -18)}`; } },
      // … i li fa ombra a la granoteta
      { draw: (W, H) => { const h = Math.min(H * 0.5, W * 0.54), f = H / 2 - 16; return `${cmInkSky(W, H, "#8a7ae0", "#ffd0a0")}<path d="M${-W / 2 - 4} ${f - 8}Q0 ${f - 26} ${W / 2 + 4} ${f - 6}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#6fbf5a" stroke="${CM_INK}" stroke-width="4"/>${cmLlum(0, -H * 0.2, h * 0.95, "#ffb0a0", 0.6)}${cmWho("forestal", 0, f + 6, h, { cls: "cq-bot" })}${cfVol("mantalba", W * 0.03, -H * 0.27, h / 150, "cf-plana b", false, { amp: 0.8, bate: 2.4, llum: 1 }, -78)}`; } },
      { big: true, cap: "Bon dia.", at: "tl", draw: (W, H) => { const f = H * 0.2, h = Math.min(H * 0.44, W * 0.4, 190), sx = W * 0.16, tall = W < H * 1.2, r = Math.min(W * 0.62, 560); return `${cmInkSky(W, H, "#4a9ae0", "#ffe9b0")}<g transform="translate(${cmF(-W * 0.1)} ${cmF(f + r * 0.5)})" opacity="0.8"><path d="${ceTros(r, r * 0.95, -58, 58)}" fill="#fff2c8" stroke="#e0b45a" stroke-width="3"/></g>
        <g transform="translate(${cmF(sx)} ${cmF(f - H * 0.2)})"><g class="ca-puja" style="--y:${cmF(H * 0.32)}px">${cmLlum(0, 0, Math.min(W, H) * 0.5, "#fff0a8", 0.6)}${ceSolet(tall ? 1 : 1.35)}</g></g>
        ${[[-0.4, 150, 1], [-0.22, 190, 2], [0.02, 130, 3], [0.33, 170, 4], [0.5, 200, 5]].map(([x, q, i]) => { const a = W * x, z = q * (tall ? 0.8 : 1); return `<path d="M${cmF(a - z)} ${cmF(f + 20)}L${cmF(a)} ${cmF(f - z * 0.86)}L${cmF(a + z)} ${cmF(f + 20)}Z" fill="${i % 2 ? "#6a90c0" : "#7ea4d0"}" stroke="${CM_INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${cmF(a - z * 0.36)} ${cmF(f - z * 0.5)}L${cmF(a)} ${cmF(f - z * 0.86)}L${cmF(a + z * 0.36)} ${cmF(f - z * 0.5)}L${cmF(a + z * 0.14)} ${cmF(f - z * 0.42)}L${cmF(a)} ${cmF(f - z * 0.54)}L${cmF(a - z * 0.16)} ${cmF(f - z * 0.4)}Z" fill="#fff"/>`; }).join("")}
        <path d="M${-W / 2 - 4} ${cmF(f + 8)}Q${-W * 0.25} ${cmF(f - 22)} 0 ${cmF(f + 4)}T${W / 2 + 4} ${cmF(f - 6)}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#6fbf5a" stroke="${CM_INK}" stroke-width="5"/><path d="M${cmF(W * 0.24)} ${cmF(f - 2)}Q${cmF(W * 0.12)} ${cmF(f + H * 0.1)} ${cmF(W * 0.27)} ${cmF(f + H * 0.18)}T${cmF(W * 0.2)} ${H / 2 + 6}H${cmF(W * 0.42)}Q${cmF(W * 0.42)} ${cmF(f + H * 0.16)} ${cmF(W * 0.3)} ${cmF(f + H * 0.1)}T${cmF(W * 0.29)} ${cmF(f - 3)}Z" fill="#4ab4e4" stroke="${CM_INK}" stroke-width="4"/>
        ${Array.from({ length: tall ? 16 : 34 }, (_, i) => { const x = -W / 2 + ((i * 61.8) % 100) / 100 * W, y = f + 20 + ((i * 37) % 100) / 100 * (H * 0.28); return x > W * 0.1 && x < W * 0.46 ? "" : `<path d="M${cmF(x)} ${cmF(y)}v14" stroke="#3f8a3a" stroke-width="4"/><circle cx="${cmF(x)}" cy="${cmF(y - 3)}" r="6" fill="${["#ff8ab8", "#ffe27a", "#fff", "#b48cff"][i % 4]}" stroke="${CM_INK}" stroke-width="2.4"/>`; }).join("")}
        ${cfVol("falcosolar", -W * 0.27, f - H * (tall ? 0.44 : 0.4), tall ? 0.62 : 0.9, "cf-plana")}${cfVol("mantalba", W * (tall ? 0.3 : 0.36), f - H * (tall ? 0.5 : 0.36), tall ? 0.56 : 0.8, "cf-plana b", true)}
        ${cmWho("informatic", -h * 0.95, H / 2 - 6, h, { cls: "cm-push" })}${cmWho("forestal", -h * 0.02, H / 2 - 6, h * 0.97, { cls: "cm-push r" })}`; } },
    ] },
});

// ---------------------------------------------------------------- com es formen a la pantalla d'invocació (cerimonia.js): el mateix esquelet, peça a peça.
for (const [id, c] of [["falcosolar", "#ffc23f"], ["mantalba", "#ff9ab0"]]) TD_MUNTES[id] = (svg, g) => {
  const k = TD_K(svg, g), v = g.querySelector(".viu"), t0 = performance.now() + 500; if (v) { v._viu = () => { const q = (performance.now() - t0) / 2400; if (q > 1.4) { v._viu = null; v._t0 = performance.now() / 1000; } const b = TD_VIU.lim(1.5 - q); return { bat: TD_VIU.lim(q - 0.9), cercle: null, corba: 0, estira: 0, neix: TD_VIU.lim(q), carrega: q > 0.5 ? b : 0, llum: 0.3 + b, amp: 0.2 + 0.7 * TD_VIU.lim(q * 2 - 1) * b, foc: Math.sin(TD_VIU.lim((q - 0.8) / 0.6) * Math.PI) }; }; TD_VIU[id].posa(v, { t: 0, neix: 0 }); TD_VIU.mira(); }
  k.flaix(60, 92, 0, "#fff6c8", 60, 1100); k.flaix(60, 56, 2700, c, 110, 1000); k.anells(60, 56, 2700, c, { n: 4, r: 100, pas: 160 }); k.esclat(60, 56, 2700, [c, "#fff", "#ffe27a"], 22, 66, 3);
  return 4200;
};
