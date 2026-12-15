// ===== ESTUDI: DIBUIXOS · criatures del parc de la Metròpoli (Forestal, mode "mtf"; un tros de js/td/art/) =====
// Els dibuixos són els esbossos aprovats per l'usuari (tools/esbossos/esb2.js, 10/12); damunt de cada un, les peces que
// llança (.pc .k0, .k1…: desapareixen i tornen a créixer, rol «pieces») i les capes que s'animen.
(() => {
const GM = TD_GLOW.mnt, GN = TD_GLOW.pin, GF = TD_GLOW.fau, GC = TD_GLOW.cns, W = "#2a1a0c", WB = "#c8925a";
const DK = { [GM]: "#0f1f08", [GN]: "#22160a", [GF]: "#08201e", [GC]: "#1a0f24", [WB]: W };
const box = (d, c, w = 3) => `<path d="${d}" fill="${DK[c] || "#111"}"/>${tube(d, c, w)}`;
const circ = (x, y, r, c, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${DK[c] || "#111"}"/>${tube(`M${x + r} ${y} A${r} ${r} 0 1 1 ${x + r - 0.01} ${y - 0.4}`, c, w)}`;
const f = v => v.toFixed(1);
const leaf = (x, y, a, s, c = GM) => `<path d="M0 0 C${s * 0.4} ${-s * 0.35} ${s * 0.8} ${-s * 0.2} ${s} 0 C${s * 0.8} ${s * 0.2} ${s * 0.4} ${s * 0.35} 0 0 Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="${DK[c]}" stroke="${c}" stroke-width="1.8"/>`;
const A = {};
// Dent de lleó: la tija i la bola de vilà (llavors amb el seu paracaigudes) i dues fulles dentades a baix
A.dentlleo = `${runeBase(GM)}<g class="b">${tube("M60 104 Q58 80 60 52", GM, 3)}${tube("M60 98 Q46 92 38 82 Q46 84 44 78 Q50 84 52 78 Q56 90 60 96 M60 96 Q74 90 82 80 Q74 82 76 76 Q70 82 68 76 Q64 88 60 94", GM, 2)}
  <circle cx="60" cy="42" r="26" fill="#e8ffd8" opacity="0.08"/>${Array.from({ length: 18 }, (_, i) => { const a = i * Math.PI * 2 / 18, x = 60 + Math.cos(a) * 22, y = 42 + Math.sin(a) * 22;
    return `<path d="M60 42 L${f(x)} ${f(y)}" stroke="#e8ffd8" stroke-width="0.9" opacity="0.8"/>${[-0.35, 0, 0.35].map(k => `<path d="M${f(x)} ${f(y)} L${f(x + Math.cos(a + k) * 6)} ${f(y + Math.sin(a + k) * 6)}" stroke="#fff" stroke-width="0.8"/>`).join("")}`; }).join("")}
  <circle cx="60" cy="42" r="4" fill="${GM}"/>${core(60, 42, GM, 2)}</g>${sparks(GM)}`;
// Arrel trencaasfalt: una llosa d'asfalt partida i aixecada, amb arrels gruixudes que n'ixen i un brot a dalt
A.arrel = `${runeBase(GM)}<g class="b"><path d="M16 74 L50 66 L56 82 L18 90 Z M64 64 L104 72 L102 88 L60 82 Z" fill="#26282c" stroke="#6a6e76" stroke-width="2.4" stroke-linejoin="round"/>
  ${tube("M30 76 l6 4 l-3 4 M84 72 l-4 6 l5 3", "#6a6e76", 1.4)}
  ${tube("M58 104 C58 92 54 84 58 70 C62 58 58 50 60 40 M58 92 C48 96 38 98 26 104 M60 88 C70 94 82 96 96 104 M58 78 C50 74 44 70 34 72", GM, 3.4)}
  ${leaf(60, 40, -70, 18)}${leaf(60, 44, -130, 14)}${core(58, 86, GM, 2.6)}</g>${sparks(GM)}`;
// Heura: un tros de paret de rajoles coberta d'heura (tiges que s'enfilen i fulles de tres puntes)
A.heura = (() => { const ivy = (x, y, a, s) => `<path d="M0 0 L${s * 0.2} ${-s * 0.5} L${s * 0.5} ${-s * 0.7} L${s * 0.55} ${-s * 0.35} L${s} ${-s * 0.45} L${s * 0.75} 0 L${s} ${s * 0.45} L${s * 0.55} ${s * 0.35} L${s * 0.5} ${s * 0.7} L${s * 0.2} ${s * 0.5} Z" transform="translate(${f(x)} ${f(y)}) rotate(${a})" fill="#0f1f08" stroke="${GM}" stroke-width="1.6" stroke-linejoin="round"/>`;
  return `${runeBase(GM)}<g class="b">${box("M26 28 H94 V104 H26 Z", "#6a6e76", 2.4)}${tube([40, 52, 64, 76, 88].map((y, i) => `M26 ${y} H94 ` + [0, 1, 2].map(k => `M${f(26 + (i % 2 ? 11 : 22) + k * 23)} ${y - 12} V${y}`).join(" ")).join(" "), "#4a4e56", 1.4)}
  ${tube("M40 104 C36 86 50 74 44 58 C40 46 52 38 50 26 M44 74 C60 70 66 60 80 62 C88 64 90 52 86 42 M48 90 C64 92 74 84 90 88", GM, 2.6)}
  ${[[44, 58, -30, 12], [50, 28, -80, 12], [80, 62, 10, 13], [86, 42, -60, 12], [62, 68, 40, 11], [90, 88, 0, 12], [36, 84, 200, 12], [70, 88, 120, 10], [48, 44, 160, 10]].map(([x, y, a, s]) => ivy(x, y, a, s)).join("")}</g>${sparks(GM)}`; })();
// Ailant, l'arbre del cel: un arbre immens (tronc gruixut i retorçut, arrels que abracen la roca i copa ampla
// en capes) damunt d'una illa flotant; entre les fulles, les fulles daurades sagrades (les que llançarà)
A.ailant = (() => { const G = "#ffd27a", gold = (x, y, a, s = 7) => `<path d="M0 0 C${s * 0.4} ${-s * 0.4} ${s * 0.8} ${-s * 0.25} ${s} 0 C${s * 0.8} ${s * 0.25} ${s * 0.4} ${s * 0.4} 0 0 Z" transform="translate(${f(x)} ${f(y)}) rotate(${a})" fill="#ffe9a8" stroke="${G}" stroke-width="1.2"/>`;
  return `${runeBase(GM)}<g class="b">
  <path d="M26 82 C34 78 50 80 60 79 C72 78 88 78 96 82 C92 90 80 92 74 100 C68 106 56 106 50 100 C44 94 32 90 26 82 Z" fill="#2a2a32"/>${tube("M26 82 C34 78 50 80 60 79 C72 78 88 78 96 82 C92 90 80 92 74 100 C68 106 56 106 50 100 C44 94 32 90 26 82 Z", "#8a8ea0", 2.4)}
  ${tube("M34 82 Q40 84 42 88 M86 82 Q82 86 84 90 M56 100 Q58 104 60 110 M66 98 Q70 104 68 112", "#8a8ea0", 1.2, 'opacity="0.7"')}${tube("M40 90 Q38 98 40 104 M80 92 Q84 100 80 106", WB, 1.4, 'opacity="0.8"')}
  <path d="M52 80 C54 70 52 62 56 52 H66 C70 62 68 70 70 80 Z" fill="${W}"/>${tube("M40 81 C48 80 50 76 54 72 C52 64 54 58 56 52 M82 81 C74 80 72 76 68 72 C70 64 68 58 66 52 M54 72 C58 70 62 70 68 72 M60 80 V74", WB, 2.8)}
  ${tube("M56 54 C44 52 34 46 28 38 M66 54 C78 52 88 46 94 38 M58 52 C52 42 50 32 52 24 M64 52 C70 42 72 32 70 24", WB, 2)}
  ${[[30, 36, 16], [52, 24, 17], [72, 22, 17], [92, 36, 16], [42, 42, 14], [62, 34, 16], [82, 44, 14], [60, 16, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0f1f08"/>`).join("")}
  ${tube("M14 40 C14 26 26 20 34 22 C38 10 52 6 60 8 C70 4 86 8 88 20 C98 18 108 28 106 40 C106 50 96 54 88 52 C80 58 68 56 62 50 C54 56 42 58 34 52 C24 56 14 50 14 40 Z", GM, 2.6)}
  ${tube("M28 34 C36 30 44 32 48 38 M70 26 C78 24 86 28 88 34 M50 18 C56 14 64 14 68 18", GM, 1.2, 'opacity="0.7"')}
  ${[[24, 34, -20], [40, 26, 30], [56, 20, -40], [74, 16, 20], [90, 30, -10], [98, 42, 40], [34, 46, 60], [66, 40, -60], [82, 48, 10], [50, 44, 120], [62, 10, 0]].map(([x, y, a]) => gold(x, y, a)).join("")}
  <circle cx="60" cy="32" r="34" fill="${G}" opacity="0.06"/></g>${sparks(G)}`; })();
// Trampa de càmera: una caixa de fototrampeig de camuflatge lligada a un tronc, amb la lent, el flaix i els leds
A.trampa = `${runeBase(GN)}<g class="b"><path d="M48 104 V24 H72 V104 Z" fill="${W}"/>${tube("M48 104 V24 M72 104 V24", WB, 2.6)}${tube("M50 40 l6 4 M66 84 l-6 4", WB, 1.2)}
  ${box("M34 46 H86 Q90 46 90 50 V86 Q90 90 86 90 H34 Q30 90 30 86 V50 Q30 46 34 46 Z", GN, 3)}${tube("M30 58 H26 M90 58 H94 M30 78 H26 M90 78 H94", "#6a5a3a", 3)}
  ${circ(60, 70, 10, GN, 2.6)}<circle cx="60" cy="70" r="4.4" fill="#fff"/>${box("M40 52 H56 V60 H40 Z", GN, 1.6)}<rect x="42" y="54" width="12" height="4" fill="#fff6c0"/>
  ${[0, 1, 2].map(i => `<circle cx="${70 + i * 6}" cy="56" r="1.8" fill="#ff3b4e"/>`).join("")}</g>${sparks(GN)}`;
// Anemòmetre de terrat: el pal amb les tres cassoletes que giren a dalt i el penell (fletxa) davall
A.anemometre = `${runeBase(GN)}<g class="b">${tube("M60 104 V36", GN, 3)}${tube("M60 34 L28 26 M60 34 L92 26 M60 34 L60 12", GN, 2.4)}
  ${[[28, 26, 1], [92, 26, -1], [60, 12, 1]].map(([x, y, s]) => `<path d="M${x - 8} ${y} A8 8 0 0 0 ${x + 8} ${y} Z" fill="#22160a" stroke="${GN}" stroke-width="2.4" transform="rotate(${s * 10} ${x} ${y})"/>`).join("")}
  ${tube("M36 66 H84 M84 66 L76 60 M84 66 L76 72 M36 66 L30 58 H40 Z", GN, 2.6)}${core(60, 34, GN, 2.6)}</g>${sparks(GN)}`;
// Estació de qualitat de l'aire: la caixa amb reixetes, el sensor de dalt i la pantalla amb la barra de colors de l'índex
A.qualitat = `${runeBase(GN)}<g class="b">${tube("M60 104 V92 M44 104 H76", GN, 3)}${box("M32 36 H88 V92 H32 Z", GN, 3)}
  ${tube([44, 50, 56].map(y => `M38 ${y} H58`).join(" "), GN, 1.4)}${box("M64 42 H82 V60 H64 Z", GN, 1.6)}${glyphText(73, 55, 9, "42", "#7fff6a")}
  ${["#3fdc8a", "#9fe86a", "#ffe14a", "#ff8a3a", "#ff3b4e", "#a03aff"].map((c, i) => `<rect x="${38 + i * 7.6}" y="70" width="7" height="12" fill="${c}" opacity="0.85"/>`).join("")}${tube("M54 66 l3 -4 l3 4", "#fff", 1.4)}
  ${tube("M60 36 V22 M50 22 H70", GN, 2.4)}${[0, 1, 2].map(i => `<circle cx="${50 + i * 10}" cy="18" r="2.6" fill="#22160a" stroke="${GN}" stroke-width="1.4"/>`).join("")}</g>${sparks(GN)}`;
// Sismògraf: el tambor que gira amb el paper, l'agulla i el sismograma (calma i, al mig, un terratrèmol)
A.sismograf = `${runeBase(GN)}<g class="b">${box("M22 90 H98 V100 H22 Z", GN, 2.6)}${tube("M30 90 V48 M90 90 V48", GN, 2.6)}
  <ellipse cx="60" cy="62" rx="32" ry="16" fill="#f4ead8" opacity="0.12"/>${tube("M28 62 A32 16 0 1 0 92 62 A32 16 0 1 0 28 62", GN, 2.6)}
  ${tube("M30 62 H40 L42 58 L44 66 L46 60 L48 62 H52 L54 46 L57 78 L60 40 L63 82 L66 50 L68 72 L70 58 L72 64 H90", "#ff8a6a", 1.8)}
  ${tube("M60 22 V40 M50 22 H70", GN, 2.4)}<path d="M57 40 L63 40 L60 46 Z" fill="${GN}"/>${core(60, 22, GN, 2.4)}</g>${sparks(GN)}`;
// Colom missatger: un colom de perfil (mira a l'esquerra) amb el coll irisat i un tub de missatge a la pota
A.colom = `${runeBase(GF)}<g class="b"><path d="M30 52 C30 40 42 36 48 44 C58 42 74 48 86 58 L104 66 L90 70 C84 80 66 88 50 84 C40 80 34 70 36 60 Z" fill="#08201e"/>
  ${tube("M30 52 C30 40 42 36 48 44 C58 42 74 48 86 58 L104 66 L90 70 C84 80 66 88 50 84 C40 80 34 70 36 60 Z", GF, 3)}${tube("M30 50 L22 54 L30 56", GF, 2.4)}
  <path d="M36 52 C40 62 48 66 54 64 C50 58 46 54 44 48 Z" fill="#c58cff" opacity="0.55"/>${tube("M54 62 C66 58 80 62 90 70", GF, 1.8)}
  <circle cx="38" cy="47" r="2.4" fill="#fff"/>${tube("M58 84 V98 M66 84 V98 M54 98 H62 M62 98 H70", "#ff9a7a", 2.2)}${box("M64 88 H74 V94 H64 Z", "#c8925a", 1.4)}</g>${sparks(GF)}`;
// Cérvol perdut a la ciutat: un cérvol jove de cara, amb la cornamenta, i un con de trànsit al costat
A.cervolciutat = `${runeBase(GF)}<g class="b"><path d="M48 104 V78 Q60 70 72 78 V104 Z" fill="#08201e"/>${tube("M48 104 V78 Q60 70 72 78 V104", GF, 3)}
  <path d="M48 56 C46 44 52 38 60 38 C68 38 74 44 72 56 L66 70 H54 Z" fill="#08201e"/>${tube("M48 56 C46 44 52 38 60 38 C68 38 74 44 72 56 L66 70 H54 Z", GF, 3)}
  ${tube("M48 46 L38 42 M72 46 L82 42", GF, 2.6)}<circle cx="53" cy="52" r="2.4" fill="#fff"/><circle cx="67" cy="52" r="2.4" fill="#fff"/><ellipse cx="60" cy="66" rx="4" ry="3" fill="${GF}"/>
  <g class="pc k0">${tube("M54 40 C50 30 46 24 38 18 M46 26 L38 28 M42 20 L40 12", "#e8ffd8", 3)}</g><g class="pc k1">${tube("M66 40 C70 30 74 24 82 18 M74 26 L82 28 M78 20 L80 12", "#e8ffd8", 3)}</g>
  <path d="M90 104 L96 82 L102 104 Z" fill="#ff7a2f" opacity="0.85"/>${tube("M91.5 98 H100.5 M93.5 90 H98.5", "#fff", 1.6)}</g>${sparks(GF)}`;
// Falcó pelegrí: en picat, el cap davant (a dalt) i les ales plegades cap enrere en punta de fletxa
A.falco = `${runeBase(GF)}<g class="b"><g transform="rotate(180 60 58)"><path d="M60 98 L50 66 L26 24 L52 48 L60 16 L68 48 L94 24 L70 66 Z" fill="#08201e"/>
  ${tube("M60 98 L50 66 L26 24 L52 48 L60 16 L68 48 L94 24 L70 66 Z", GF, 3)}${tube("M60 24 V88 M52 54 L60 48 L68 54 M50 40 L60 34 L70 40", GF, 1.4, 'opacity="0.7"')}</g>
  ${tube("M54 30 Q60 20 66 30", "#e8ffd8", 2)}<circle cx="56" cy="32" r="2" fill="#fff"/><circle cx="64" cy="32" r="2" fill="#fff"/>${tube("M58 26 L60 22 L62 26", "#ffd23f", 2)}
  ${tube("M36 100 L32 108 M84 100 L88 108 M60 106 V112", GF, 1.2, 'opacity="0.5"')}</g>${sparks(GF)}`;
// Rat penat del pont: un home-rat-penat tecnològic, dret: cap de rat penat amb orelles grans i ulls de led, cos prim
// amb plaques, braços que són les ales (membranes amb varetes metàl·liques i reblons) i l'emissor de l'eco al pit
A.ratpenat = `${runeBase(GF)}<g class="b">
  <path d="M54 46 L22 30 L8 52 L20 50 L24 64 L34 56 L40 70 L50 58 Z M66 46 L98 30 L112 52 L100 50 L96 64 L86 56 L80 70 L70 58 Z" fill="#08201e" opacity="0.95"/>
  ${tube("M54 46 L22 30 L8 52 L20 50 L24 64 L34 56 L40 70 L50 58 M66 46 L98 30 L112 52 L100 50 L96 64 L86 56 L80 70 L70 58", GF, 2.6)}
  ${tube("M54 46 L20 50 M54 48 L34 56 M54 50 L40 70 M66 46 L100 50 M66 48 L86 56 M66 50 L80 70", "#8a93a2", 1.4)}${[[22, 30], [98, 30], [8, 52], [112, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#cfd6e0"/>`).join("")}
  ${box("M52 44 H68 L70 74 L64 78 H56 L50 74 Z", GF, 2.6)}${tube("M52 56 H68 M53 66 H67", GF, 1.2, 'opacity="0.7"')}${circ(60, 52, 3.6, GF, 1.6)}<circle cx="60" cy="52" r="1.6" fill="#fff"/>
  ${tube("M54 78 L50 100 L44 104 M50 100 L54 104 M66 78 L70 100 L76 104 M70 100 L66 104", GF, 2.4)}
  <path d="M50 30 C50 22 54 20 60 20 C66 20 70 22 70 30 C70 38 66 42 60 42 C54 42 50 38 50 30 Z" fill="#08201e"/>${tube("M50 30 C50 22 54 20 60 20 C66 20 70 22 70 30 C70 38 66 42 60 42 C54 42 50 38 50 30 Z M51 26 L44 6 L56 21 M69 26 L76 6 L64 21", GF, 2.4)}
  <path d="M53 29 L58 31 L53 33 Z M67 29 L62 31 L67 33 Z" fill="#ff3b4e"/>${tube("M56 38 L58 36 L60 38 L62 36 L64 38", "#cfd6e0", 1.2)}</g>${sparks(GF)}`;
// Punt verd: un contenidor de reciclatge amb el símbol (tres fletxes en triangle) i la tapa mig oberta
A.puntverd = `${runeBase(GC)}<g class="b">${box("M32 50 H88 L84 104 H36 Z", GC, 3)}${tube("M28 50 H92 M30 50 L34 38 H86 L90 50", GC, 2.6)}
  ${tube("M60 62 L50 80 H70 Z", "#7fff9a", 2.2)}${tube("M54 70 l-4 -2 M66 70 l2 -4 M60 80 l-3 3", "#7fff9a", 1.6)}<circle cx="44" cy="96" r="3.4" fill="#1a0f24" stroke="${GC}" stroke-width="1.6"/><circle cx="76" cy="96" r="3.4" fill="#1a0f24" stroke="${GC}" stroke-width="1.6"/>
  ${tube("M46 34 L40 22 M62 32 Q66 22 74 24", GC, 1.6, 'opacity="0.7"')}</g>${sparks(GC)}`;
// Hotel d'insectes: la caseta de fusta amb teulada i compartiments (tronquets amb forats, canyes, pinyes) i una abella
A.hotel = `${runeBase(GC)}<g class="b"><path d="M30 50 L60 24 L90 50 V104 H30 Z" fill="${W}"/>${tube("M24 54 L60 22 L96 54 M30 50 V104 H90 V50", WB, 3)}${tube("M30 70 H90 M30 88 H90 M60 50 V104", WB, 2)}
  ${[[38, 60], [46, 62], [52, 58], [40, 78], [50, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="#000" stroke="#e8c070" stroke-width="1.2"/>`).join("")}
  ${[0, 1, 2, 3].map(i => `<circle cx="${66 + i * 6}" cy="60" r="2.6" fill="#1a0f24" stroke="${GC}" stroke-width="1.4"/><circle cx="${66 + i * 6}" cy="66" r="2.6" fill="#1a0f24" stroke="${GC}" stroke-width="1.4"/>`).join("")}
  ${tube("M68 78 l4 8 l4 -8 l4 8 M36 96 h20 M66 96 h18", "#e8c070", 1.6)}
  <g transform="translate(94 30)"><ellipse rx="6" ry="4" fill="#ffd23f"/><path d="M-3 -4 V4 M1 -4 V4" stroke="#14100a" stroke-width="1.6"/><ellipse cx="-1" cy="-6" rx="4" ry="2.6" fill="#fff" opacity="0.7"/></g></g>${sparks(GC)}`;
// Compactadora de ferralla: el bastidor de la premsa amb el pistó i, al mig, un cub de ferralla premsada
A.compactadora = `${runeBase(GC)}<g class="b">${box("M22 24 H98 V104 H22 Z", GC, 3)}${tube("M30 24 V104 M90 24 V104", GC, 1.6)}
  ${box("M34 32 H86 V44 H34 Z", GC, 2.4)}${tube("M60 44 V56", GC, 4)}${box("M38 56 H82 V62 H38 Z", GC, 2)}
  ${box("M40 66 H80 V98 H40 Z", "#c8925a", 2)}${tube("M40 74 L60 70 L80 78 M40 86 L56 82 L80 90 M52 66 L48 98 M68 66 L72 98", "#e8c070", 1.4)}<circle cx="50" cy="80" r="3" fill="#6a6e76"/><rect x="62" y="88" width="8" height="5" fill="#a8532a"/>${core(60, 38, GC, 2.4)}</g>${sparks(GC)}`;
// Horta urbana: un bancal elevat de fusta amb tomaqueres (amb tomates), enciams i una regadora
A.horta = `${runeBase(GC)}<g class="b"><path d="M18 78 H102 V104 H18 Z" fill="${W}"/>${tube("M18 78 H102 V104 H18 Z M18 90 H102", WB, 3)}
  ${tube("M34 78 V34 M30 46 L34 52 L38 44 M34 60 L28 66", GM, 2.2)}${tube("M34 34 L30 30 M34 34 L38 30 M30 48 L40 40", "#c8925a", 1.2)}
  ${[[30, 50], [38, 58], [32, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#ff4a3a" stroke="#fff" stroke-width="0.8"/>`).join("")}
  ${[54, 68].map(x => `<path d="M${x} 78 C${x - 10} 70 ${x - 8} 60 ${x} 62 C${x + 8} 60 ${x + 10} 70 ${x} 78 Z" fill="#0f1f08" stroke="${GM}" stroke-width="2"/><path d="M${x} 78 V64" stroke="${GM}" stroke-width="1.2"/>`).join("")}
  ${box("M80 56 H100 V74 H80 Z", GC, 2.2)}${tube("M80 60 L70 52 M100 60 Q108 60 104 68", GC, 2)}${[0, 1, 2].map(i => `<circle cx="${66 - i * 3}" cy="${56 + i * 4}" r="1.4" fill="#7fd1ff"/>`).join("")}</g>${sparks(GC)}`;

const pc = (k, inner) => `<g class="pc k${k}">${inner}</g>`;
const seed = (x, y, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0 V-9" stroke="#e8ffd8" stroke-width="1"/>${[-0.5, 0, 0.5].map(k => `<path d="M0 -9 L${f(Math.sin(k) * 6)} ${f(-9 - Math.cos(k) * 6)}" stroke="#fff" stroke-width="0.9"/>`).join("")}<ellipse cx="0" cy="1.5" rx="1.4" ry="2.4" fill="#c8a070"/></g>`;
const gold = (x, y, a, s = 8) => `<path d="M0 0 C${s * 0.4} ${-s * 0.4} ${s * 0.8} ${-s * 0.25} ${s} 0 C${s * 0.8} ${s * 0.25} ${s * 0.4} ${s * 0.4} 0 0 Z" transform="translate(${f(x)} ${f(y)}) rotate(${a})" fill="#ffe9a8" stroke="#ffd27a" stroke-width="1.3"/>`;
const ivy = (x, y, a, s, c = GM) => `<path d="M0 0 L${s * 0.2} ${-s * 0.5} L${s * 0.5} ${-s * 0.7} L${s * 0.55} ${-s * 0.35} L${s} ${-s * 0.45} L${s * 0.75} 0 L${s} ${s * 0.45} L${s * 0.55} ${s * 0.35} L${s * 0.5} ${s * 0.7} L${s * 0.2} ${s * 0.5} Z" transform="translate(${f(x)} ${f(y)}) rotate(${a})" fill="#0f1f08" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`;
const cup = (x, y) => `<path d="M${x - 7} ${y} A7 7 0 0 0 ${x + 7} ${y} Z" fill="#22160a" stroke="${GN}" stroke-width="2.2"/>`;
const bee = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="5" ry="3.4" fill="#ffd23f"/><path d="M-2 -3.4 V3.4 M1.4 -3.4 V3.4" stroke="#14100a" stroke-width="1.4"/><ellipse cx="-1" cy="-4.6" rx="3.4" ry="2.2" fill="#fff" opacity="0.75"/></g>`;
const tomato = (x, y) => `<g transform="translate(${x} ${y})"><circle r="4.4" fill="#ff4a3a" stroke="#fff" stroke-width="0.8"/><path d="M-2 -4 L0 -2.4 L2 -4" stroke="#3fdc8a" stroke-width="1.2" fill="none"/></g>`;
const feather = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 -8 Q4 0 0 8 Q-4 0 0 -8 Z" fill="#08201e" stroke="${GF}" stroke-width="1.4"/><path d="M0 -7 V8" stroke="#e8ffd8" stroke-width="0.8"/></g>`;
const scrap = ["<circle r='3.6' fill='#6a6e76' stroke='#cfd6e0' stroke-width='1'/>", "<rect x='-3' y='-4' width='6' height='8' rx='1.4' fill='#a8532a' stroke='#e8c070' stroke-width='1'/>", "<path d='M-4 -2 h8 v4 h-8 Z' fill='#b8b03a' stroke='#6a6420' stroke-width='1'/>"];
Object.assign(TD_ART, {
  dentlleo: { svg: A.dentlleo + `<g class="pcs">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI * 2 / 12 + 0.13; return pc(i, seed(60 + Math.cos(a) * 21, 42 + Math.sin(a) * 21, a * 180 / Math.PI + 90)); }).join("")}</g>`,
    proj: seed(0, 4, 0), throw: { c: [60, 21] } },
  arrel: { svg: A.arrel + `<g class="pcs">${[[30, 78], [44, 72], [78, 70], [92, 78]].map(([x, y], i) => pc(i, `<path d="M${x - 5} ${y - 3} L${x + 4} ${y - 5} L${x + 6} ${y + 2} L${x - 3} ${y + 5} Z" fill="#26282c" stroke="#8a8ea0" stroke-width="1.4"/>`)).join("")}</g>
    <g class="roots-glow">${tube("M58 104 C58 92 54 84 58 70 C62 58 58 50 60 40", GM, 1.6, 'opacity="0.6"')}</g>`,
    proj: `<path d="M-6 -3 L5 -5 L7 2 L-3 6 Z" fill="#26282c" stroke="#8a8ea0" stroke-width="1.6"/><path d="M-2 0 L3 -1" stroke="${GM}" stroke-width="1.4"/>`, throw: { c: [60, 74] } },
  heura: { svg: A.heura + `<g class="pcs">${[[44, 58, -30], [80, 62, 10], [86, 42, -60], [62, 68, 40], [90, 88, 0], [48, 44, 160]].map(([x, y, a], i) => pc(i, ivy(x, y, a, 13, "#9fff6a"))).join("")}</g>`,
    proj: ivy(-6, 0, 0, 13, "#9fff6a"), throw: { c: [60, 60] } },
  ailant: { svg: `${runeBase(GM)}<g class="fly"><ellipse class="fly-shadow" cx="60" cy="108" rx="30" ry="6" fill="#000" opacity="0.3"/>${A.ailant.replace(/<g class="rune">[\s\S]*?<\/g>/, "")}<g class="pcs">${[[24, 34, -20], [40, 26, 30], [56, 20, -40], [74, 16, 20], [90, 30, -10], [98, 42, 40], [34, 46, 60], [82, 48, 10]].map(([x, y, a], i) => pc(i, gold(x, y, a, 9))).join("")}</g>
    <g class="fall">${[[30, 52], [70, 50], [92, 56], [50, 58]].map(([x, y], i) => `<g class="lf f${i}">${gold(x, y, 30 * i, 6)}</g>`).join("")}</g></g>`, // (14/12) l'illa vola i orbita pel mapa (com el satèl·lit): .fly
   
    proj: gold(-5, 0, 0, 11), throw: { c: [60, 28] } },
  trampa: { svg: A.trampa + pc(0, `<rect x="42" y="54" width="12" height="4" fill="#fff" opacity="0.95"/><circle cx="48" cy="56" r="8" fill="#fff6c0" opacity="0.35"/>`),
    proj: `<g><rect x="-8" y="-9" width="16" height="18" rx="1.5" fill="#fff6e0" stroke="${GN}" stroke-width="1.4"/><rect x="-6" y="-7" width="12" height="10" fill="#22160a"/><circle cx="0" cy="-2" r="3" fill="${GN}"/></g>`, throw: { c: [48, 56] } },
  // (14/12) el rotor gira de veritat al voltant del pal (eix vertical), vist un poc des de dalt: els tres braços amb les
  // cassoletes es dibuixen des de dalt i el grup s'aplana (scaleY) i gira (rotate): .rotor > .spin (td/10-parc.css)
  anemometre: { svg: A.anemometre.replace(/<path d="M\d+ \d+ A8 8 0 0 0 \d+ \d+ Z"[^>]*\/>/g, "").replace(/<path d="M60 34 L28 26 M60 34 L92 26 M60 34 L60 12"[^>]*\/>/g, "")
      + `<g class="rotor" style="transform-box:view-box;transform-origin:60px 30px"><g class="spin" style="transform-box:view-box;transform-origin:60px 30px">
      ${[0, 120, 240].map((a, i) => { const r = a * Math.PI / 180, x = 60 + Math.cos(r) * 30, y = 30 + Math.sin(r) * 30, cx = x - Math.sin(r) * 5, cy = y + Math.cos(r) * 5;
        return `<path d="M60 30 L${f(x)} ${f(y)}" stroke="${GN}" stroke-width="2.6" stroke-linecap="round"/>${pc(i, `<circle cx="${f(cx)}" cy="${f(cy)}" r="8" fill="#22160a" stroke="${GN}" stroke-width="2.4"/><path d="M${f(cx - Math.cos(r) * 7)} ${f(cy - Math.sin(r) * 7)} A7 7 0 0 1 ${f(cx + Math.cos(r) * 7)} ${f(cy + Math.sin(r) * 7)}" fill="${GN}" opacity="0.55"/>`)}`; }).join("")}</g>
      <circle cx="60" cy="30" r="4" fill="${GN}"/></g>`,
    proj: cup(0, -2), throw: { c: [60, 30] } },
  qualitat: { svg: A.qualitat + `<g class="aqi"><rect class="aqi-fill" x="38" y="70" width="0" height="12" fill="#fff" opacity="0.35"/><path class="aqi-mark" d="M38 66 l3 -4 l3 4" stroke="#fff" stroke-width="1.4" fill="none"/></g><circle class="alarm" cx="60" cy="18" r="5" fill="#ff3b4e" opacity="0"/>
    <g class="smog">${[0, 1, 2].map(i => `<circle class="sm m${i}" cx="${48 + i * 12}" cy="14" r="${5 + i}" fill="#6a5a7a"/>`).join("")}</g>
    <g class="pcs">${["#3fdc8a", "#9fe86a", "#ffe14a", "#ff8a3a", "#ff3b4e", "#a03aff"].map((c, i) => pc(i, `<circle cx="${42 + i * 7.6}" cy="62" r="2.4" fill="${c}"/>`)).join("")}</g>`,
    proj: `<circle r="6" fill="#ff8a3a" opacity="0.35"/><circle r="3" fill="#ffe14a"/><circle cx="4" cy="-3" r="1.6" fill="#a03aff"/>`, throw: { c: [60, 62] } },
  sismograf: { svg: A.sismograf + `<g class="drum" style="transform-box:view-box;transform-origin:60px 62px"><path d="M28 62 A32 16 0 0 0 92 62" stroke="${GN}" stroke-width="1" stroke-dasharray="4 6" fill="none" opacity="0.6"/></g>` + pc(0, `<circle cx="60" cy="49" r="3" fill="#ff8a6a"/>`),
    proj: `<circle r="7" fill="#ff8a6a" opacity="0.3"/><path d="M0 -6 Q5 1 0 5 Q-5 1 0 -6 Z" fill="#ff8a6a"/>`, throw: { c: [60, 49] } },
  colom: { svg: A.colom + `<g class="pcs">${[[70, 102], [78, 100], [62, 104]].map(([x, y], i) => pc(i, `<g transform="translate(${x} ${y})">${scrap[i]}</g>`)).join("")}</g>`,
    proj: `<g transform="scale(1.5)">${scrap[0]}</g>`, throw: { c: [70, 100] } },
  cervolciutat: { svg: A.cervolciutat, proj: tube("M0 10 C-4 0 -8 -6 -16 -12 M-8 -2 L-16 0 M-12 -8 L-14 -16", "#e8ffd8", 3), throw: { c: [60, 26] } },
  // (14/12) el falcó pelegrí: la forma de l'esbós aprovat (en picat, les ales plegades cap enrere) i, damunt, els detalls:
  // el casc fosc, les bigoteres, l'anell groc dels ulls, el bec ganxut, el pit barrat, les primàries de les ales, la cua
  // barrada i les urpes. Tot l'ocell és .bird (s'inclina cap a la distracció i ix disparat: el picat)
  falco: { svg: `${runeBase(GF)}<g class="face"><g class="bird" style="transform-box:view-box;transform-origin:60px 92px">${A.falco.replace(/<g class="rune">[\s\S]*?<\/g>/, "").replace(/<g class="spk"[\s\S]*$/, "")}
      ${tube("M84 70 L96 88 M80 74 L90 92 M76 78 L84 94 M36 70 L24 88 M40 74 L30 92 M44 78 L36 94", GF, 1.2, 'opacity="0.8"')}
      ${[52, 58, 64, 70, 76].map(y => `<path d="M${56 - (y - 52) / 12} ${y} l${4 + (y - 52) / 12} 3 l${4 + (y - 52) / 12} -3" stroke="#e8ffd8" stroke-width="1.1" fill="none" opacity="0.8"/>`).join("")}
      ${tube("M56 90 H64 M57 95 H63 M58 99 H62", "#e8ffd8", 1, 'opacity="0.7"')}
      <path d="M50 36 Q60 12 70 36 Q66 31 60 30 Q54 31 50 36 Z" fill="#14302c" stroke="${GF}" stroke-width="1.6"/>
      ${tube("M54 35 Q52 40 55 45 M66 35 Q68 40 65 45", GF, 2.4)}
      <circle cx="56" cy="32" r="3.2" fill="#08201e" stroke="#ffd23f" stroke-width="1.6"/><circle cx="64" cy="32" r="3.2" fill="#08201e" stroke="#ffd23f" stroke-width="1.6"/>
      <circle cx="56.6" cy="31.4" r="0.9" fill="#fff"/><circle cx="64.6" cy="31.4" r="0.9" fill="#fff"/>
      <path d="M57.5 25 L60 18 L62.5 25 Q60 28 57.5 25 Z" fill="#ffd23f" stroke="#8a6a10" stroke-width="0.8"/>
      <path d="M53 82 q-3 3 -1 6 M67 82 q3 3 1 6" stroke="#ffd23f" stroke-width="2" fill="none" stroke-linecap="round"/>
      <g class="pcs">${[[34, 64, -40], [86, 64, 40], [60, 92, 0]].map(([x, y, a], i) => pc(i, feather(x, y, a))).join("")}</g></g></g>`,
    proj: feather(0, 0, 90), throw: { c: [60, 64] } },
  // (14/12) el rat penat del pont, nou: penjat cap per avall d'una biga de ferro (dalt), embolicat amb les ales de plaques
  // amb varetes; el cap, baix, amb dues orelles enormes que són altaveus (cons amb anells, a l'estil d'un Noibat), una
  // visera amb l'ull i les ones de so que ixen de les orelles (.sn)
  ratpenat: { svg: `${runeBase(GF)}<g class="b">
      <path d="M6 8 H114 V20 H6 Z" fill="#14181e" stroke="#8a93a2" stroke-width="2.4"/>${tube("M6 8 L22 20 L38 8 L54 20 L70 8 L86 20 L102 8 L114 18", "#5a6270", 1.6)}
      ${[16, 104].map(x => `<circle cx="${x}" cy="14" r="2" fill="#cfd6e0"/>`).join("")}
      <g class="hang" style="transform-box:view-box;transform-origin:60px 20px">
        ${tube("M54 20 V28 M66 20 V28 M50 28 H58 M62 28 H70", "#cfd6e0", 2.4)}
        <path d="M44 30 Q60 24 76 30 L80 62 Q60 72 40 62 Z" fill="#08201e"/>${tube("M44 30 Q60 24 76 30 L80 62 Q60 72 40 62 Z", GF, 3)}
        <path d="M44 32 Q26 46 32 66 L42 62 Z M76 32 Q94 46 88 66 L78 62 Z" fill="#0c2a26" stroke="${GF}" stroke-width="2.2" stroke-linejoin="round"/>
        ${tube("M40 36 L34 58 M80 36 L86 58 M50 38 V62 M60 36 V66 M70 38 V62", "#7ab8b0", 1.2)}
        <path d="M46 66 Q60 60 74 66 Q76 82 60 86 Q44 82 46 66 Z" fill="#08201e" stroke="${GF}" stroke-width="2.6"/>
        <rect x="50" y="70" width="20" height="6" rx="3" fill="#14302c" stroke="${GF}" stroke-width="1.4"/><circle cx="60" cy="73" r="2.4" fill="#ff3b4e"/>
        ${[[-1, 34], [1, 86]].map(([s2, x]) => `<g transform="translate(${x} 80) rotate(${s2 * 34})"><path d="M-15 -8 L15 -8 L11 22 Q0 34 -11 22 Z" fill="#0c2a26" stroke="${GF}" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="0" cy="16" r="10" fill="#14302c" stroke="#e8fffb" stroke-width="1.6"/><circle cx="0" cy="16" r="6.4" fill="none" stroke="${GF}" stroke-width="1.4"/><circle class="spk" cx="0" cy="16" r="3" fill="${GF}"/>${tube("M-11 -2 H11", "#7ab8b0", 1.2)}</g>`).join("")}
        <path d="M56 86 L60 92 L64 86" fill="none" stroke="#e8fffb" stroke-width="1.6"/></g></g>
    <g class="sonar">${[12, 22, 32].map((r, i) => `<path class="sn s${i}" d="M${(60 - r).toFixed(0)} ${(96 + r * 0.2).toFixed(0)} Q60 ${(96 + r * 0.9).toFixed(0)} ${(60 + r).toFixed(0)} ${(96 + r * 0.2).toFixed(0)}" stroke="${GF}" stroke-width="2.2" fill="none"/>`).join("")}</g>`,
    proj: `<circle r="10" fill="none" stroke="${GF}" stroke-width="2.4" stroke-dasharray="5 3"/><circle r="5.5" fill="none" stroke="#fff" stroke-width="1.6"/><circle r="2" fill="${GF}"/>`, throw: { c: [60, 98] } },
  puntverd: { svg: A.puntverd + `<g class="pcs">${pc(0, `<rect x="40" y="30" width="7" height="11" rx="2" fill="#cfd6e0" stroke="#7fff9a" stroke-width="1.2"/>`)}${pc(1, `<path d="M56 40 V30 Q56 26 59 26 Q62 26 62 30 V40 Z" fill="#7fd1ff" opacity="0.8" stroke="#fff" stroke-width="1"/>`)}${pc(2, `<rect x="68" y="32" width="10" height="9" rx="1.5" fill="#c8925a" stroke="#e8c070" stroke-width="1"/>`)}</g>`,
    proj: `<rect x="-4" y="-6" width="8" height="12" rx="2" fill="#cfd6e0" stroke="#7fff9a" stroke-width="1.4"/><path d="M-4 -2 H4" stroke="#ff3b4e" stroke-width="1.4"/>`, throw: { c: [59, 34] } },
  hotel: { svg: A.hotel + `<g class="pcs">${[[22, 40], [100, 52], [24, 70]].map(([x, y], i) => pc(i, bee(x, y))).join("")}</g>`,
    proj: bee(0, 0), throw: { c: [22, 40] } },
  // (14/12) la premsa de veritat: la tremuja de dalt (on entra la ferralla de les que moren), el cilindre, el pistó amb
  // la placa (.piston, baixa a premsar) i, a la cambra, la bala de ferralla (.bale, creix amb la ferralla que porta)
  compactadora: { svg: `${runeBase(GC)}<g class="b">${box("M22 20 H98 V104 H22 Z", GC, 3)}${tube("M28 60 V104 M92 60 V104", GC, 1.4)}
      ${box("M36 22 H84 V36 H36 Z", GC, 2.4)}<path d="M84 8 H104 L96 26 H88 Z" fill="#1a0f24" stroke="${GC}" stroke-width="2.2" stroke-linejoin="round"/>
      <g class="piston">${tube("M60 36 V52", GC, 4)}${box("M34 52 H86 V60 H34 Z", GC, 2.2)}</g>
      ${pc(0, `<g class="bale">${box("M40 68 H80 V100 H40 Z", "#c8925a", 2)}${tube("M40 76 L60 72 L80 80 M40 88 L56 84 L80 92 M52 68 L48 100 M68 68 L72 100", "#e8c070", 1.4)}
        <circle cx="50" cy="82" r="3.4" fill="#6a6e76"/><rect x="62" y="90" width="9" height="5" fill="#a8532a"/><circle cx="72" cy="74" r="2.6" fill="#b8b03a"/></g>`)}
      ${core(60, 29, GC, 2.4)}<g class="arm"><path d="M98 40 H108 V62 L102 70 M108 62 L114 70" fill="none" stroke="${GC}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="108" cy="40" r="3" fill="${GC}"/></g>${[0, 1, 2, 3, 4].map(i => `<rect class="bitl" x="10" y="${92 - i * 10}" width="8" height="7" rx="1.5"/>`).join("")}</g><text class="scrapn" x="60" y="15" text-anchor="middle" font-size="9" font-weight="800" fill="#e8c070">0</text>`,
    proj: `<rect x="-9" y="-9" width="18" height="18" rx="2" fill="#c8925a" stroke="#e8c070" stroke-width="1.6"/><path d="M-9 -2 L0 -4 L9 2 M-3 -9 L-5 9" stroke="#6a6e76" stroke-width="1.2"/><circle cx="4" cy="4" r="2" fill="#b8b03a"/>`, throw: { c: [60, 84] } },
  horta: { svg: A.horta + `<g class="drops">${[0, 1, 2].map(i => `<path class="dp d${i}" d="M${92 + i * 4} 66 q-2 4 0 6 q2 -2 0 -6 Z" fill="#7fd1ff"/>`).join("")}</g><g class="pcs">${[[30, 50], [38, 58], [32, 68]].map(([x, y], i) => pc(i, tomato(x, y))).join("")}</g><g class="harvest"></g>`,
    proj: tomato(0, 0), throw: { c: [34, 58] } },
});
})();

// ---- les Matrícules d'Honor de la Metròpoli (món 6 de cada sala; 14/12): les dues criatures de la fusió, juntes damunt
// d'una sola base (sense la base de cadascuna), més grans les peces que llancen
(() => {
const pc = (k, inner) => `<g class="pc k${k}">${inner}</g>`; // (les mateixes ajudes que a dalt)
const ivy = (x, y, a, s, c = TD_GLOW.mnt) => `<path d="M0 0 L${s * 0.2} ${-s * 0.5} L${s * 0.5} ${-s * 0.7} L${s * 0.55} ${-s * 0.35} L${s} ${-s * 0.45} L${s * 0.75} 0 L${s} ${s * 0.45} L${s * 0.55} ${s * 0.35} L${s * 0.5} ${s * 0.7} L${s * 0.2} ${s * 0.5} Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})" fill="#0f1f08" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`;
const GM = TD_GLOW.mnt;
const noBase = svg => svg.replace(/<g class="rune">[\s\S]*?<\/g>/, "");
Object.assign(TD_ART, {
  // (14/12) Ciutat intel·ligent, nova: una ciutat en miniatura (tres gratacels amb finestres) i, al mig, la torre de
  // control amb l'antena i el semàfor; una xarxa de dades (punts i línies) uneix els edificis. Llança paquets de dades
  ciutatintel: { svg: `${runeBase(TD_GLOW.dad)}<g class="b">
      ${[[22, 50, 22], [80, 40, 24]].map(([x, y, w], k) => `<path d="M${x} ${y} H${x + w} V102 H${x} Z" fill="#211c08"/>${tube(`M${x} ${y} H${x + w} V102 H${x} Z`, TD_GLOW.dad, 2.4)}
        ${Array.from({ length: 10 }, (_, i) => `<rect class="win w${(i + k) % 3}" x="${x + 4 + (i % 2) * (w / 2 - 1)}" y="${y + 6 + Math.floor(i / 2) * 10}" width="${w / 2 - 8}" height="5" fill="#ffe14a"/>`).join("")}`).join("")}
      <path d="M48 30 H72 V102 H48 Z" fill="#211c08"/>${tube("M48 30 H72 V102 H48 Z M60 30 V12 M54 18 H66", TD_GLOW.dad, 3)}
      <g class="lights">${["#ff3b4e", "#ffb347", "#3fdc8a"].map((c, i) => `<circle class="lt l${i}" cx="60" cy="${44 + i * 13}" r="5" fill="${c}"/>`).join("")}</g>
      <g class="ant">${[8, 14, 20].map(r => `<path d="M${60 - r * 0.7} ${12 - r * 0.5} A${r} ${r} 0 0 1 ${60 + r * 0.7} ${12 - r * 0.5}" stroke="${TD_GLOW.dad}" stroke-width="1.6" fill="none"/>`).join("")}</g>
      <g class="net">${tube("M33 46 L60 26 L92 36 M33 46 L60 84 L92 36", "#7fd1ff", 1.2, 'stroke-dasharray="3 3"')}${[[33, 46], [60, 26], [92, 36], [60, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#7fd1ff"/>`).join("")}</g>
      <circle cx="60" cy="12" r="3" fill="#fff"/></g>`,
    proj: `<rect x="-6" y="-6" width="12" height="12" rx="2" fill="#7fd1ff" stroke="#fff" stroke-width="1.2" transform="rotate(45)"/><path d="M-3 0 H3 M0 -3 V3" stroke="#14202a" stroke-width="1.4"/>`, throw: { c: [60, 12] } },
  // (14/12) Selva urbana, nova i feta d'una peça: una llosa d'asfalt partida i aixecada per arrels gruixudes; de
  // l'esquerda creix un tros de paret de rajoles, l'heura s'hi enfila i el corona un arbret; les fulles de l'heura són
  // el que llança
  selvaurbana: { svg: `${runeBase(GM)}<g class="b">
      <path d="M14 82 L54 74 L58 94 L18 100 Z M64 72 L104 80 L100 100 L62 94 Z" fill="#26282c" stroke="#8a8ea0" stroke-width="2" stroke-linejoin="round"/>
      ${tube("M24 90 L34 84 M84 82 L94 90 M40 80 L44 92", "#5a5e6a", 1.2)}
      <g class="roots">${tube("M60 104 C58 96 50 92 40 96 C30 100 22 96 16 104 M60 104 C62 94 72 90 82 94 C92 98 98 94 104 104 M60 96 C56 88 58 80 60 72", "#8a6a3a", 4)}${tube("M44 94 q-4 4 -2 10 M78 92 q6 4 6 10", "#8a6a3a", 2)}</g>
      <path d="M42 30 H78 V74 H42 Z" fill="#3a2418"/>${[0, 1, 2, 3, 4].map(r => [0, 1, 2].map(c => `<rect x="${42 + c * 12 + (r % 2) * 6 - (r % 2 && c === 2 ? 6 : 0)}" y="${30 + r * 9}" width="${r % 2 && c === 2 ? 6 : 11}" height="8" fill="#8a5a3a" stroke="#3a2418" stroke-width="0.8"/>`).join("")).join("")}
      ${tube("M42 30 H78 V74 H42 Z", "#c8925a", 2)}
      ${tube("M60 74 C54 64 64 56 58 46 C52 38 62 32 60 22 M52 70 C46 62 48 52 44 44 M68 70 C74 60 72 50 76 42", "#5aa83a", 2.4)}
      <g class="crown">${[[60, 14, 12], [50, 20, 9], [70, 20, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f4a22" stroke="${GM}" stroke-width="2"/>`).join("")}${tube("M60 22 V30", "#8a6a3a", 3)}</g>
      <g class="pcs">${[[56, 62, -30], [62, 50, 20], [56, 38, -20], [46, 56, 160], [72, 54, 10], [70, 44, -40]].map(([x, y, a], i) => pc(i, ivy(x, y, a, 9, "#9fff6a"))).join("")}</g></g>`,
    proj: TD_ART.heura.proj, throw: { c: [60, 50] } },
});
})();
