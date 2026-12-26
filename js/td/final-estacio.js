// ===== ESTUDI: EL FINAL DE L'ESTACIÓ (26/12) =====
// L'Eclipsi i la Nit que no acaba són la mateixa ombra: cada u en venç la meitat. Quan TOTS DOS teniu muntada la setena peça, al plànol ix un botó i
// es fa de dia: dos còmics seguits («Es fa fosc» i «Bon dia») i, per a cada u, la seua criatura Única. Si es talla a mitges, el botó seguix on era.
// Va després de nivells-pistes.js, comic-arribades.js i nadal-reis.js (tdUniqShow). Classes cf-: td/17-comic.css.
const TD_FINAL_PREMI = { informatic: "falcosolar", forestal: "mantalba" };
const tdFinalMeitat = () => tdEstacioOberta() && !tdViewingOf && tdPecesFetes() === 7; // la meua
const tdFinalAltra = () => Number(tdShareOther?.data?.estacio?.niv?.[7]?.e) === 3;
const tdFinalFet = () => !!td.comics.estacio3 && !!td.owned[TD_FINAL_PREMI[tdA2Room()]];
const tdFinalLlest = () => tdFinalMeitat() && !tdFinalFet() && (tdFinalAltra() || !!td.comics.estacio2); // (una vegada començat, no torna a esperar)
function tdFinalVa() {
  if (!tdFinalLlest() || tdComic) return; $("ship-info").hidden = true;
  const premi = () => { const base = tdA2Room(), id = TD_FINAL_PREMI[base]; if (td.owned[id]) return; tdUniqGive(id, base); tdFet("dia"); tdSave();
    tdUniqShow(id, "NOVA!", () => { if ($("ship").hidden) return; tdShipGo(tdShipRoom); tdUniqDialog("Criatura Única", TD_DEFENDERS[id].name, `<div class="uniq-art rar-unica">${tdCreatureSvg(id)}</div>`, "Ha nascut amb el primer dia. És al grimori, a la pestanya de les Úniques, i va a totes les sales."); }); };
  const segon = () => td.comics.estacio3 ? premi() : tdComicOpen("estacio3", premi);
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
const cfVol = (id, x, y, s, cls = "", flip = false) => `<g transform="translate(${cmF(x)} ${cmF(y)}) scale(${flip ? -s : s} ${s})"><g class="${cls}">${TD_ART[id].vol}</g></g>`;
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
  estacio3: { pl: "glacera", part: 13, viu: true, quan: () => false, estacio: true, title: "Bon dia", bg: "#1a2a5a",
    pages: { wide: { w: 1200, h: 764, p: [[[0, 0], [470, 0], [430, 340], [0, 340]], [[484, 0], [780, 0], [780, 340], [444, 340]], [[794, 0], [1200, 0], [1200, 340], [794, 340]], [[0, 354], [1200, 354], [1200, 764], [0, 764]]] },
      tall: { w: 400, h: 890, p: [[[0, 0], [400, 0], [400, 214], [0, 228]], [[0, 236], [190, 229], [190, 440], [0, 440]], [[198, 229], [400, 222], [400, 440], [198, 440]], [[0, 448], [400, 448], [400, 890], [0, 890]]] } },
    panels: [
      // les quatre llums arriben als espills, que s'obrin com una flor, i d'ells ix una de sola
      { draw: (W, H) => { const y = H * 0.2, C = ["#ffd27a", "#7fe8ff", "#c9a6ff", "#ffb06a"], P = [[-W / 2, -H * 0.1], [-W / 2, H / 2], [W / 2, H / 2], [W / 2, -H * 0.1]], l = Math.min(H * 0.34, 110); return `${cmInkSky(W, H, "#05071a", "#141a44")}${ceEst(W + 20, H, 40, 29, 90)}${P.map(([a, b], i) => `<path class="cq-traç" style="--i:${i}" pathLength="1" stroke-dasharray="1" d="M${cmF(a)} ${cmF(b)}L0 ${cmF(y)}" stroke="${C[i]}" stroke-width="13" fill="none" opacity="0.8"/><path class="cq-traç" style="--i:${i}" pathLength="1" stroke-dasharray="1" d="M${cmF(a)} ${cmF(b)}L0 ${cmF(y)}" stroke="#fff" stroke-width="4" fill="none"/>`).join("")}
        <g transform="translate(0 ${cmF(y)})"><path class="cq-encen" d="M-10 0L-46 ${cmF(-H)}H46L10 0Z" fill="#fff6c8" opacity="0.9"/>${[-72, 72, -44, 44, -16, 16].map((a, i) => `<g transform="rotate(${a})"><path class="cf-petal" style="--r:${-a}deg;--i:${i}" d="M0 6L${cmF(-l * 0.24)} ${cmF(-l * 0.5)}L0 ${cmF(-l)}L${cmF(l * 0.24)} ${cmF(-l * 0.5)}Z" fill="${i % 2 ? "#dff6ff" : "#a8dcf4"}" stroke="${CM_INK}" stroke-width="4" stroke-linejoin="round"/></g>`).join("")}<circle r="15" fill="#ffe27a" stroke="${CM_INK}" stroke-width="4"/></g>`; } },
      // l'ombra es clavilla
      { draw: (W, H) => { const s = Math.min(W, H) * 0.86; return `${cmRect(W, H, "#ffb03a")}${cmLines(W, H, 0, 0, s * 0.4, "#fff6c8", 0.9, 40, 12)}<g class="cf-trem">${cmFoe("eclipsi", 0, H * 0.03, s)}</g><g class="cq-encen"><path d="M${cmF(-s * 0.06)} ${cmF(-s * 0.42)}L${cmF(s * 0.06)} ${cmF(-s * 0.2)}L${cmF(-s * 0.08)} ${cmF(-s * 0.02)}L${cmF(s * 0.1)} ${cmF(s * 0.16)}L${cmF(-s * 0.02)} ${cmF(s * 0.44)}M${cmF(-s * 0.08)} ${cmF(-s * 0.02)}L${cmF(-s * 0.36)} ${cmF(s * 0.12)}M${cmF(s * 0.06)} ${cmF(-s * 0.2)}L${cmF(s * 0.38)} ${cmF(-s * 0.26)}M${cmF(s * 0.1)} ${cmF(s * 0.16)}L${cmF(s * 0.34)} ${cmF(s * 0.28)}" stroke="#fffbe0" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${cmSfx("CRAC!", 0, -H * 0.32, Math.min(52, W * 0.2), "#fff", -8)}</g>`; } },
      // del sol, dues coses noves
      { draw: (W, H) => { const k = Math.min(W / 420, H / 300); return `${cmInkSky(W, H, "#3a5ac0", "#ffc86a")}${cmLines(W, H, 0, H * 0.1, 60, "#fff6c8", 0.55, 44, 7)}<g transform="translate(0 ${cmF(H * 0.12)})">${ceSolet(1.3 * k)}</g>${cfVol("falcosolar", -W * 0.2, -H * 0.12, 1.15 * k, "cf-ix", true)}${cfVol("mantalba", W * 0.29, H * 0.2, 1.05 * k, "cf-ix b")}`; } },
      { big: true, cap: "Bon dia.", at: "tl", draw: (W, H) => { const f = H * 0.2, h = Math.min(H * 0.44, W * 0.4, 190), sx = W * 0.16, tall = W < H * 1.2, r = Math.min(W * 0.62, 560); return `${cmInkSky(W, H, "#4a9ae0", "#ffe9b0")}<g transform="translate(${cmF(-W * 0.1)} ${cmF(f + r * 0.5)})" opacity="0.8"><path d="${ceTros(r, r * 0.95, -58, 58)}" fill="#fff2c8" stroke="#e0b45a" stroke-width="3"/></g>
        <g transform="translate(${cmF(sx)} ${cmF(f - H * 0.2)})"><g class="ca-puja" style="--y:${cmF(H * 0.32)}px">${cmLlum(0, 0, Math.min(W, H) * 0.5, "#fff0a8", 0.6)}${ceSolet(tall ? 1 : 1.35)}</g></g>
        ${[[-0.4, 150, 1], [-0.22, 190, 2], [0.02, 130, 3], [0.33, 170, 4], [0.5, 200, 5]].map(([x, q, i]) => { const a = W * x, z = q * (tall ? 0.8 : 1); return `<path d="M${cmF(a - z)} ${cmF(f + 20)}L${cmF(a)} ${cmF(f - z * 0.86)}L${cmF(a + z)} ${cmF(f + 20)}Z" fill="${i % 2 ? "#6a90c0" : "#7ea4d0"}" stroke="${CM_INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${cmF(a - z * 0.36)} ${cmF(f - z * 0.5)}L${cmF(a)} ${cmF(f - z * 0.86)}L${cmF(a + z * 0.36)} ${cmF(f - z * 0.5)}L${cmF(a + z * 0.14)} ${cmF(f - z * 0.42)}L${cmF(a)} ${cmF(f - z * 0.54)}L${cmF(a - z * 0.16)} ${cmF(f - z * 0.4)}Z" fill="#fff"/>`; }).join("")}
        <path d="M${-W / 2 - 4} ${cmF(f + 8)}Q${-W * 0.25} ${cmF(f - 22)} 0 ${cmF(f + 4)}T${W / 2 + 4} ${cmF(f - 6)}V${H / 2 + 6}H${-W / 2 - 4}Z" fill="#6fbf5a" stroke="${CM_INK}" stroke-width="5"/><path d="M${cmF(W * 0.24)} ${cmF(f - 2)}Q${cmF(W * 0.12)} ${cmF(f + H * 0.1)} ${cmF(W * 0.27)} ${cmF(f + H * 0.18)}T${cmF(W * 0.2)} ${H / 2 + 6}H${cmF(W * 0.42)}Q${cmF(W * 0.42)} ${cmF(f + H * 0.16)} ${cmF(W * 0.3)} ${cmF(f + H * 0.1)}T${cmF(W * 0.29)} ${cmF(f - 3)}Z" fill="#4ab4e4" stroke="${CM_INK}" stroke-width="4"/>
        ${Array.from({ length: tall ? 16 : 34 }, (_, i) => { const x = -W / 2 + ((i * 61.8) % 100) / 100 * W, y = f + 20 + ((i * 37) % 100) / 100 * (H * 0.28); return x > W * 0.1 && x < W * 0.46 ? "" : `<path d="M${cmF(x)} ${cmF(y)}v14" stroke="#3f8a3a" stroke-width="4"/><circle cx="${cmF(x)}" cy="${cmF(y - 3)}" r="6" fill="${["#ff8ab8", "#ffe27a", "#fff", "#b48cff"][i % 4]}" stroke="${CM_INK}" stroke-width="2.4"/>`; }).join("")}
        ${cfVol("falcosolar", -W * 0.27, f - H * (tall ? 0.44 : 0.4), tall ? 0.62 : 0.9, "cf-plana")}${cfVol("mantalba", W * (tall ? 0.3 : 0.36), f - H * (tall ? 0.5 : 0.36), tall ? 0.56 : 0.8, "cf-plana b", true)}
        ${cmWho("informatic", -h * 0.95, H / 2 - 6, h, { cls: "cm-push" })}${cmWho("forestal", -h * 0.02, H / 2 - 6, h * 0.97, { cls: "cm-push r" })}`; } },
    ] },
});

// ---------------------------------------------------------------- com naixen (cerimonia.js): dels raigs de sol
for (const [id, c, peces] of [["falcosolar", "#ffc23f", [".cues", ".ad", ".ap"]], ["mantalba", "#ffe9b0", [".cua", ".al"]]]) TD_MUNTES[id] = (svg, g) => {
  const k = TD_K(svg, g), tot = k.tot(), P = k.u(peces.join(", "));
  g.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 900, duration: 500, fill: "both" });
  tot.g.style.transformBox = "view-box"; tot.g.style.transformOrigin = "60px 60px";
  tot.g.animate([{ transform: "translateY(46px) scale(0.12)", filter: "brightness(6)" }, { transform: "translateY(-8px) scale(1.06)", filter: "brightness(2.4)", offset: 0.75 }, { transform: "none", filter: "none" }], { delay: 900, duration: 1900, easing: "cubic-bezier(0.3, 0.7, 0.3, 1)", fill: "both" });
  P.forEach((p, i) => k.entra(p, 1700 + i * 170, 900, { s: 0.2, rebot: 0.12 }));
  k.flaix(60, 92, 0, "#fff6c8", 60, 1100); k.flaix(60, 56, 2700, c, 110, 1000); k.anells(60, 56, 2700, c, { n: 4, r: 100, pas: 160 }); k.esclat(60, 56, 2700, [c, "#fff", "#ffe27a"], 22, 66, 3);
  return 4600;
};
