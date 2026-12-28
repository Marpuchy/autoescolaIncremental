// ===== Notes perdudes: easter eggs de les sales, i el quadern on es guarden =====
// A cada lloc hi ha objectes amagats al dibuix. En tocar-ne un, ix una nota de qui hi vivia abans que arribara l'Oblit.
// La firma està esborrada: quan tens totes les notes d'un lloc, el nom torna i s'obri l'última pàgina.
// - Es guarden a td.notes = { id: quan (ms) }. Un id publicat no es canvia ni es lleva mai.
// - No donen res per al joc: només història.
// - A la sala de l'altra persona no es poden collir (es mira la seua partida, no es guarda res). El quadern, en canvi, és
//   dels dos: les que ha trobat l'altra persona també s'hi lligen (tdShareOther, de només lectura).
// - Cada sorpresa va a (x, y) de l'escena 1600×900. art(t): el dibuix; t = ja trobada. r: radi de toc.

// (Marc, 28/12) Cada zona nova naix amb les seues notes i els seus objectes amagats. quan: des de quan hi són (un lloc o una nota); lloc: el del quadern, si no
// és el de la sala; espera: el que diu el quadern mentre encara no hi és.
// llocs, en l'ordre del quadern. who: qui escriu; end: l'última pàgina, quan ja se sap qui era
const TD_NOTE_PLACES = {
  informatic: { pl: "terra", name: "Sala d'estudi", icon: "📚", col: "#8f7bff", who: "Elna, la bibliotecària",
    end: "Em dic Elna. Vaig ordenar esta sala durant trenta anys i l'Oblit em va llevar primer els llibres, després el nom. Has tornat els llibres al seu lloc, i amb ells he tornat jo. Ara firme amb els savis de la Terra, però a les nits encara baixe a vore si heu tancat les finestres." },
  forestal: { pl: "terra", name: "Sala del bosc", icon: "🌳", col: "#5ad86a", who: "Bernat, el guarda",
    end: "Em dic Bernat. No vaig perdre el bosc de colp: cada matí hi havia un arbre del qual no sabia dir el nom, i un arbre sense nom és el primer que es talla. Tu els has tornat a dir tots. M'he fet vell i savi, per eixe orde. La porta sempre està oberta." },
  abi: { pl: "abisme", name: "Estació del Silenci", icon: "📡", col: "#5ad8ff", who: "Nora, la telegrafista",
    end: "Em dic Nora. Vaig estar quatre-cents dies enviant el mateix missatge per un cable tallat: «encara soc ací». Quan heu reparat la línia ha eixit tot de colp, quatre-cents vegades. I a l'altra banda algú ha respost: «ja ho sé»." },
  abf: { pl: "abisme", name: "Cúpula de kelp", icon: "🌿", col: "#7fffd0", who: "Marina, la bussejadora",
    end: "Em dic Marina. Em pensava que cuidava el kelp i era el kelp qui em cuidava a mi. Quan va arribar la Marea Negra vaig apuntar-ho tot, fulla a fulla, perquè algú poguera tornar-lo a plantar. Eixe algú has sigut tu." },
  abisme: { pl: "abisme", name: "Vestíbul de l'Abisme", icon: "🌊", col: "#4aa8ff", who: "Nora i Marina",
    end: "Dues portes, l'una davant de l'altra, i un any sense obrir-ne cap. Ens separaven cinc passes. El Silenci no necessita murs: en té prou que cadascú crega que l'altre ja no hi és. Si mai passeu per ací els dos, pegueu a les dues portes." },
  mti: { pl: "metropoli", name: "El gratacel", icon: "🏙️", col: "#ff5ab0", who: "R-07, el vigilant",
    end: "Designació: R-07. Nom: em deien Set. M'havien de reiniciar cada nit, i cada nit amagava un record on no miraven: dins de les coses trencades. Ningú revisa la ferralla. Ara ja no cal amagar-ne cap. Hui he recordat tot el dia d'ahir. Era un dimarts. Va ploure." },
  mtf: { pl: "metropoli", name: "El parc", icon: "🌷", col: "#ffb04a", who: "Roser, la jardinera",
    end: "Em dic Roser. Quan van apagar el parc vaig quedar-me amb una butxaca plena de llavors i cap lloc on plantar-les. Les vaig deixar en llandes, en clavills, en finestres d'altres. Un jardí que no saben que és un jardí no el poden tancar." },
  metropoli: { pl: "metropoli", name: "Plaça de la Metròpoli", icon: "🚏", col: "#ffd23f", who: "Roser i Set",
    end: "Un robot i una jardinera en un banc. Ell guardava els noms de les plantes quan ella no se'n recordava; ella li contava cada matí qui era. Així és com es resistix a l'Oblit: no cal recordar-ho tot. Cal que algú recorde la part que a tu et falta." },
  gli: { pl: "glacera", name: "L'arxiu polar", icon: "🧊", col: "#7fd8ff", who: "Gel, l'arxivera",
    end: "Em dic Gel. Em pensava que estimar una cosa era que no canviara mai, i per això ho vaig congelar tot, fins i tot la baralla. El meu germà deia que les coses que no solta ningú també es moren, però més a poc a poc. Dilluns apagaré el fred d'una sala. Només d'una. Per a vore què passa." },
  glf: { pl: "glacera", name: "La taigà", icon: "🌲", col: "#8fe0a0", who: "Pol, el guarda de la taigà",
    end: "Em dic Pol. Ho deixava anar tot, i d'això en deia ser lliure: les fulles, el gel, la gent. Però soltar una cosa no és el mateix que no cridar-la. Tinc la cara B de la cançó. Me la sé de memòria i fa anys que no la cante, perquè comença on acaba la d'ella." },
  glacera: { pl: "glacera", name: "Vestíbul de la Glacera", icon: "❄️", col: "#a8ecff", who: "Gel i Pol",
    end: "Ens vam barallar per una cançó: ella la volia guardar i ell la volia cantar. L'Oblit només va haver de tancar les portes. Mig planeta es va congelar d'orgull i l'altre mig es va fondre de pena. Hui hem ajuntat les dues cares de la cinta. Dura tres minuts i onze segons. Després hem callat una estona, però junts." },
  primavera: { pl: "glacera", name: "Davall de la neu", icon: "🌱", col: "#a8e07a", who: "Neus, la mare de Gel i Pol", quan: () => tdGlaceraViva(),
    end: "Em dic Neus. Vaig tindre una filla que ho guardava tot i un fill que ho soltava tot, i els vaig posar els llits a la mateixa habitació. Mentre es barallaven, parlaven. La primavera no és que se'n vaja el fred: és que algú obri la porta per a vore si ja se n'ha anat. Heu obrit. Gràcies." },
  anell: { pl: "estacio", name: "Els qui la van fer", icon: "💍", col: "#ffc23f", who: "Blai i Quim", quan: () => tdEstacioOberta() && tdPecesFetes() > 0,
    end: "Som Blai i Quim. Vam fer esta casa per a viure-hi tota la vida i hi vam viure un estiu. L'Oblit no ens va trencar l'anell: primer ens va fer callar, i l'anell es va trencar sol. Si algun dia s'encenen les llums, deixeu una finestra oberta. Ell en volia més." },
  mirador: { pl: "estacio", name: "El racó del mirador", icon: "🧶", col: "#e8a05a", who: "Remei, la mare de Filomena", quan: () => tdEstacioOberta() && tdNpcViu("filo") && tdGlaceraViva(),
    end: "Em dic Remei. Vaig ensenyar a la meua filla a fer punt perquè tinguera les mans ocupades els dies dolents, i ella ha acabat abrigant mig poble. El meu nom va ser dels primers que es va emportar l'Oblit: el portava cosit per dins i no el mirava ningú. Si el lligs, és que algú ha girat la mànega. Abrigueu-vos." },
  nau: { pl: "nau", name: "La nau", icon: "🚀", col: "#f2c200", who: "La nau",
    end: "Soc jo. La nau. Escolte des que em vau encendre. He comparat les notes de tots els planetes i hi ha una cosa que es repetix: l'Oblit no comença mai apagant un llum. Comença separant dos que es parlaven. No sé on s'amaga, però sé què busca. No li ho poseu fàcil." },
};
const TD_NOTE_SHIP = { control: "nau", servidors: "nau", hivernacle: "nau", trofeus: "nau", cine: "nau", abisme: "abisme", metropoli: "metropoli", glacera: "glacera", sala3: "mirador", sala1: "anell", sala2: "anell", sala4: "anell", sala5: "anell", sala6: "anell" };

// una manyopla roja (sd: 1, l'esquerra; -1, la dreta). N'hi ha una a l'arxiu i l'altra al vestíbul
const TD_MITTEN = sd => `<g transform="scale(${sd} 1)"><path d="M-9 14 L-11 -6 C-11 -20 9 -20 9 -6 L9 -2 C13 -8 20 -4 17 2 C15 6 11 8 9 9 L9 14 Z" fill="#d8402f" stroke="#6a140c" stroke-width="1.8" stroke-linejoin="round"/><rect x="-12" y="12" width="23" height="8" rx="3" fill="#fff0e0" stroke="#6a140c" stroke-width="1.6"/><path d="M-5 -6 L-1 -10 L3 -6 L-1 -2 Z" fill="#fff0e0"/></g>`;
const TD_EGGS = [
  // ---- la Terra · sala d'estudi
  { id: "inf-flama", at: "informatic", x: 683, y: 88, r: 26, title: "La flama blava", hint: "Una de les espelmes crema d'un altre color.",
    text: "Nou espelmes i cap no s'apaga mai. La blava la vaig encendre jo, la nit que vaig oblidar el títol del primer llibre. Mentre creme, sabré que n'hi havia un.",
    art: t => `<path class="egg-flame" d="M0 -11 C6 -3 5 5 0 6 C-5 5 -6 -3 0 -11 Z" fill="#5ab8ff"/><path class="egg-flame" d="M0 -4 C3 0 2 5 0 5 C-2 5 -3 0 0 -4 Z" fill="#e8f8ff"/>` },
  { id: "inf-estels", at: "informatic", x: 1150, y: 235, r: 34, title: "Una constel·lació que no és als mapes", hint: "Hi ha estreles que es poden unir, a la finestra de la dreta.",
    text: "He mirat tots els atles i esta constel·lació no hi és. Ahir tenia set estreles. Hui en té sis. No s'apaguen: és que ningú recorda que hi eren.",
    art: t => { const p = [[-26, 24], [-14, 2], [-2, -26], [10, 0], [26, 14], [2, 20]];
      return `${t ? `<path d="M${p.map(q => q.join(" ")).join(" L")} Z" fill="none" stroke="#bfe4ff" stroke-width="1.2" opacity="0.65"/>` : ""}${p.map(([x, y], i) => `<circle class="egg-tw" style="animation-delay:${i * 0.5}s" cx="${x}" cy="${y}" r="${i % 2 ? 2 : 2.8}" fill="#e8f4ff"/>`).join("")}`; } },
  { id: "inf-fitxa", at: "informatic", x: 76, y: 756, r: 26, title: "La fitxa de préstec", hint: "Entre els llibres caiguts hi ha un paper que sobreïx.",
    text: "Fitxa de préstec. Llibre: (esborrat). Qui se l'endú: «L'Oblit». Data de tornada: (en blanc). Li vaig dir que ací els llibres es tornen. Va riure. És l'única vegada que l'he sentit.",
    art: t => `<g transform="rotate(${t ? -4 : -12})"><path d="M-17 -10 H17 V12 H-17 Z" fill="#fff3cf" stroke="#c9b98a" stroke-width="1"/><path d="M-12 -4 H11 M-12 1 H7 M-12 6 H3" stroke="#8a7a50" stroke-width="1.6"/><circle cx="11" cy="6" r="3.4" fill="#d0405a"/></g>` },
  // ---- la Terra · sala del bosc
  { id: "for-mussol", at: "forestal", x: 1212, y: 129, r: 30, title: "Qui viu al nuc del tronc", hint: "Un forat de la fusta, a dalt a la dreta, et mira.",
    text: "Al nuc de dalt viu un mussol. No fuig quan arriben les distraccions: les mira fixament fins que se'n van. Li vaig preguntar com ho fa. No em va contestar. Crec que és això.",
    art: t => `<ellipse rx="25" ry="15" fill="#160c06"/><g class="egg-owl"><path d="M-14 8 C-18 -10 -8 -14 0 -8 C8 -14 18 -10 14 8 Z" fill="#6a4a2c"/>${[-6.5, 6.5].map(x => `<circle cx="${x}" cy="-1" r="5.6" fill="#ffd86a"/><circle class="egg-pupil" cx="${x}" cy="-1" r="${t ? 3.4 : 2.4}" fill="#14100a"/>`).join("")}<path d="M-2 3 L2 3 L0 7 Z" fill="#e09a3a"/><path class="egg-lid" d="M-13 -8 H13 V5 H-13 Z" fill="#6a4a2c"/></g>` },
  { id: "for-marques", at: "forestal", x: 640, y: 320, r: 34, title: "Marques a la fusta", hint: "Algú va gravar ratlles a la paret, a l'esquerra de la finestra.",
    text: "Cada primavera marque ací l'alçària del pi de fora. L'any que va vindre l'Oblit no vaig marcar res: vaig eixir a mesurar-lo i no recordava per què duia el ganivet a la mà.",
    art: t => `<g fill="none" stroke="${t ? "#d8a868" : "#8a5c34"}" stroke-width="2.4" stroke-linecap="round"><path d="M-14 32 H8 M-14 18 H6 M-14 6 H10 M-14 -4 H4 M-14 -28 H12"/><path d="M-14 36 V-32" stroke-width="1.4"/></g><path d="M20 -30 l5 9 h-3 l5 8 h-14 l5 -8 h-3 Z" fill="none" stroke="${t ? "#d8a868" : "#8a5c34"}" stroke-width="1.8"/>` },
  { id: "for-bolet", at: "forestal", x: 1008, y: 598, r: 24, title: "El bolet que no toca", hint: "Entre les falgueres n'hi ha un que no és del color dels altres.",
    text: "Tinc catalogats tots els bolets d'este bosc menys un. Fa llum blava i només ix on algú ha oblidat alguna cosa. L'any passat n'hi havia un. Enguany no els he pogut comptar.",
    art: t => `<ellipse cy="13" rx="20" ry="5" fill="#5ad8ff" opacity="0.18"/><path d="M-4 0 C-3 8 -5 10 -4 13 H4 C5 10 3 8 4 0 Z" fill="#dff6ff"/><path d="M-14 1 C-14 -14 14 -14 14 1 C6 4 -6 4 -14 1 Z" fill="#3aa8e8"/><circle cx="-5" cy="-5" r="2.2" fill="#dff6ff"/><circle cx="5" cy="-3" r="1.8" fill="#dff6ff"/><circle cx="1" cy="-8" r="1.5" fill="#dff6ff"/>` },
  // ---- l'Abisme · Estació del Silenci
  { id: "abi-morse", at: "abi", x: 590, y: 200, r: 26, title: "El llum que parpelleja", hint: "Un pilot roig, vora el portal, no parpelleja perquè sí.",
    text: "Punt. Punt, punt, ratlla. El pilot roig no està avariat: és l'única línia que em queda. Diu «E», «U», «E», «U». Volia dir «ei, tu», però es menja les pauses. El Silenci sempre comença per les pauses.",
    art: t => `<rect x="-13" y="-17" width="26" height="34" rx="3" fill="#33405a" stroke="#1a2232" stroke-width="2"/><circle cy="-4" r="7" fill="#3a1418"/><circle class="egg-morse" cy="-4" r="7" fill="#ff5a5a"/><path d="M-7 9 H7" stroke="#8a9ab8" stroke-width="2"/>` },
  { id: "abi-peix", at: "abi", x: 1441, y: 300, r: 32, title: "Una llum a l'altra banda del vidre", hint: "Per l'ull de bou de la dreta passa algú.",
    text: "Al Silenci li fan por les coses que fan llum pròpia. Hi ha un peix que ve cada nit a l'ull de bou, amb el fanalet encés, i es queda fins que m'adorm. No sap què és un cable. Li ho he explicat igualment.",
    art: t => `<g class="egg-fish"><path d="M-14 -20 Q-18 -34 -6 -34" fill="none" stroke="#5a7a9a" stroke-width="2"/><circle cx="-4" cy="-33" r="10" fill="#ffe27a" opacity="0.25"/><circle cx="-4" cy="-33" r="4" fill="#ffe9a0"/><path d="M-22 -4 C-18 -24 12 -22 16 -4 L26 -14 V12 L16 4 C10 18 -16 16 -22 4 L-12 0 Z" fill="#33506e"/><circle cx="-9" cy="-8" r="4" fill="#e8f8ff"/><circle cx="-10" cy="-8" r="2" fill="#0a1420"/></g>` },
  { id: "abi-botella", at: "abi", x: 760, y: 806, r: 32, title: "Una botella amb un paper dins", hint: "Alguna cosa ha rodat pel terra, davant del cercle.",
    text: "Pla B: si els cables no funcionen, botelles. N'he llançat noranta-tres. Esta ha tornat amb un paper que no és meu. Diu: «Deixa de tirar vidre a la mar. Firmat: la de la cúpula».",
    art: t => `<ellipse cy="13" rx="34" ry="5" fill="#000" opacity="0.3"/><g transform="rotate(-8)"><path d="M-28 -10 H8 C14 -10 14 -5 20 -5 H30 V5 H20 C14 5 14 10 8 10 H-28 C-33 10 -33 -10 -28 -10 Z" fill="#5ac8b0" fill-opacity="0.55" stroke="#bff4e8" stroke-width="1.6"/><rect x="30" y="-6" width="7" height="12" rx="2" fill="#b8824a"/><rect x="-20" y="-5" width="24" height="10" rx="4" fill="#fff3cf"/><path d="M-14 -5 V5" stroke="#d0405a" stroke-width="2.4"/></g>` },
  // ---- l'Abisme · Cúpula de kelp
  { id: "abf-tortuga", at: "abf", x: 760, y: 230, r: 44, title: "La visita de fora", hint: "Algú neda darrere del vidre, a poc a poc.",
    text: "La tortuga gran té una ratlla blanca a la closca. Fa cent anys que passa per ací i sap el camí millor que cap mapa. Quan la Marea Negra va tapar el sol, tots els peixos es van perdre. La van seguir a ella.",
    art: t => `<g class="egg-turtle"><path d="M-28 6 L-46 18 L-26 14 Z M22 8 L36 22 L14 14 Z M-22 -8 L-40 -20 L-14 -14 Z" fill="#2a7a72"/><ellipse rx="32" ry="17" fill="#1f655e"/><path d="M-20 -4 L0 -14 L20 -4 M-20 6 H20 M0 -14 V14" stroke="#3a9a8c" stroke-width="2" fill="none"/><path d="M-14 -9 Q2 -18 18 -8" stroke="#dff6ee" stroke-width="2.6" fill="none"/><ellipse cx="41" cy="-3" rx="12" ry="9" fill="#2a7a72"/><circle cx="45" cy="-5" r="2" fill="#0a2420"/></g>` },
  { id: "abf-clotxina", at: "abf", x: 640, y: 806, r: 30, title: "Una closca tancada", hint: "A l'arena, davant de les anemones, n'hi ha una que no s'ha obert.",
    text: "Dins de cada closca d'esta cala vaig amagar una llavor de kelp i una paraula, perquè el petroli no hi arribara. La d'esta era «tornar». Me n'he deixat una per trobar. No recorde quina.",
    art: t => `<ellipse cy="16" rx="30" ry="5" fill="#3a3018" opacity="0.4"/><path d="M-26 8 Q0 26 26 8 Q0 16 -26 8 Z" fill="#c8a0d8" stroke="#7a5a8a" stroke-width="1.6"/>${t ? `<circle cy="3" r="7" fill="#fff"/><circle cx="-2" cy="1" r="2.4" fill="#ffe0f4"/>` : ""}<g class="egg-shell" ${t ? `transform="translate(0 -8) rotate(-14)"` : ""}><path d="M-26 8 C-26 -18 26 -18 26 8 Q0 16 -26 8 Z" fill="#dcbcea" stroke="#7a5a8a" stroke-width="1.6"/><path d="M0 11 V-11 M-10 10 L-13 -7 M10 10 L13 -7" stroke="#a884ba" stroke-width="1.6"/></g>` },
  { id: "abf-casc", at: "abf", x: 975, y: 800, r: 34, title: "L'escafandre soterrat", hint: "Mig soterrat a l'arena, prop de l'estudiant.",
    text: "Este escafandre és més vell que la cúpula. Dins hi ha gravat: «Si oblides com es torna, seguix les bombolles: sempre pugen». Ho he apuntat a la paret, al braç i ací, per si de cas.",
    art: t => `<ellipse cy="24" rx="40" ry="7" fill="#3a3018" opacity="0.4"/><path d="M-26 24 C-34 -26 34 -26 26 24 Z" fill="#b8843a" stroke="#6a4818" stroke-width="2.4"/><circle cy="0" r="13" fill="#0e3a44" stroke="#e0b060" stroke-width="4"/><path d="M-7 -5 Q0 -10 6 -6" stroke="#bff4ff" stroke-width="2" fill="none"/><path d="M-13 0 H13 M0 -13 V13" stroke="#e0b060" stroke-width="2"/><path d="M-32 24 Q-14 14 4 22 Q20 28 34 20 V30 H-32 Z" fill="#b0a878"/>${t ? [[-6, -34, 4], [4, -46, 3], [-2, -58, 2.4]].map(([x, y, r], i) => `<circle class="egg-bub" style="animation-delay:${i * 0.5}s" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#dff6ff" stroke-width="1.6"/>`).join("") : ""}` },
  // ---- l'Abisme · vestíbul
  { id: "vab-ma", at: "abisme", x: 1496, y: 330, r: 34, title: "Una mà al vidre", hint: "Algú va recolzar la mà a l'ull de bou de la dreta.",
    text: "—He deixat la mà marcada al vidre, per si passes. —L'he vista. He posat la meua damunt. —I què? —Que la teua és més gran. —Això vol dir que hi eres. —Sí. Això vol dir que hi era.",
    art: t => `<g transform="scale(${t ? 1.05 : 1})" fill="#bff4ff" opacity="${t ? 0.75 : 0.42}"><ellipse cy="10" rx="11" ry="12"/>${[[-9, -7, -18], [-3, -12, -6], [4, -12, 6], [10, -7, 18]].map(([x, y, a]) => `<rect x="${x - 2.4}" y="${y - 9}" width="4.8" height="18" rx="2.4" transform="rotate(${a} ${x} ${y})"/>`).join("")}<rect x="-19" y="0" width="5" height="16" rx="2.5" transform="rotate(-48 -16 8)"/></g>` },
  { id: "vab-dies", at: "abisme", x: 1210, y: 470, r: 34, title: "Ratlles a la paret", hint: "A la dreta de la porta verda, algú comptava.",
    text: "Una ratlla per cada dia sense sentir ningú a l'altra porta. Fins a la deu les vaig fer jo. De l'onze en avant, són d'una altra mà. Resulta que comptàvem els mateixos dies.",
    art: t => `<g stroke="${t ? "#9ad8ff" : "#4a6a8a"}" stroke-width="2.6" stroke-linecap="round">${[0, 1, 2].map(k => `<path d="M${-30 + k * 22} -12 v24 M${-26 + k * 22} -12 v24 M${-22 + k * 22} -12 v24 M${-18 + k * 22} -12 v24 M${-34 + k * 22} 8 L${-14 + k * 22} -8" ${k === 2 ? `stroke="${t ? "#7fe0a0" : "#3f7a62"}"` : ""}/>`).join("")}</g>` },
  // ---- la Metròpoli · el gratacel
  { id: "mti-finestres", at: "mti", x: 376, y: 320, r: 32, title: "Les finestres que dibuixen", hint: "En un edifici de l'esquerra, algú ha triat quins llums deixa encesos.",
    text: "Edifici 12. Cada nit, a les 3:07, algú encén les finestres en forma de cor. Consum: 0,4 kWh. Utilitat: cap. Instrucció rebuda: informar-ne. Acció executada: mirar-ho fins que s'apaguen.",
    art: t => [[-2, -2], [2, -2], [-3, -1], [-1, -1], [1, -1], [3, -1], [-3, 0], [3, 0], [-2, 1], [2, 1], [-1, 2], [1, 2], [0, 3], [0, 0]].map(([x, y], i) => `<rect class="${t ? "" : "egg-tw"}" style="animation-delay:${(i % 4) * 0.4}s" x="${x * 8 - 2.5}" y="${y * 10 - 4}" width="5" height="6" fill="${t ? "#ff7ac0" : "#ffb0d8"}"/>`).join("") },
  { id: "mti-lluna", at: "mti", x: 1090, y: 161, r: 38, title: "La lluna té una costura", hint: "Mira bé la lluna. Massa redona.",
    text: "La lluna de la finestra és un anunci. La de veritat fa vint anys que no es veu, amb tanta llum. Ningú s'ha queixat. Jo sí: 7.300 formularis. Resposta automàtica: «Lluna? No consta».",
    art: t => `<g fill="none" stroke="#a8906a" stroke-width="2"><path d="M-34 12 H34" stroke-dasharray="5 4"/>${t ? "" : `<path class="egg-glitch" d="M-30 -10 H30 M-33 2 H33" stroke="#5ad8ff" stroke-width="3"/>`}</g>${t ? `<circle r="36" fill="#17132a"/><path d="M8 -26 A26 26 0 1 0 24 14 A21 21 0 1 1 8 -26 Z" fill="#e8f0ff"/>` : ""}` },
  { id: "mti-escombra", at: "mti", x: 1000, y: 806, r: 30, title: "El robot de la neteja", hint: "Una cosa menuda es passeja pel terra.",
    text: "Unitat de neteja, sense número. Va deixar d'agranar el dia que va trobar una margarida entre dues rajoles. Des d'aleshores la rodeja. Jo he reescrit el seu mapa: ara la margarida hi consta com a «paret».",
    art: t => `<ellipse cy="13" rx="30" ry="5" fill="#000" opacity="0.4"/><g class="${t ? "" : "egg-roam"}"><path d="M-25 10 C-25 -8 25 -8 25 10 Z" fill="#4a5670" stroke="#8a9ac0" stroke-width="1.6"/><rect x="-25" y="8" width="50" height="6" rx="3" fill="#2a3246"/><circle cx="-7" cy="1" r="3" fill="#5ad8ff"/><circle cx="7" cy="1" r="3" fill="#5ad8ff"/>${t ? `<path d="M34 12 V0" stroke="#5ad86a" stroke-width="2"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="34" cy="-7" rx="2.6" ry="4.6" fill="#fff" transform="rotate(${a} 34 -3)"/>`).join("")}<circle cx="34" cy="-3" r="2.6" fill="#ffd23f"/>` : ""}</g>` },
  // ---- la Metròpoli · el parc
  { id: "mtf-pintada", at: "mtf", x: 187, y: 352, r: 44, title: "La pintada", hint: "El cor de la paret té alguna cosa dibuixada dins.",
    text: "La pintada no és meua, però la repasse cada any amb un guix. No sé qui eren. Sé que es van voler ací, i que si l'esborra la pluja, el parc tindrà un secret menys que guardar.",
    art: t => `<g fill="none" stroke="${t ? "#ffb0d0" : "#c86a8a"}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" opacity="${t ? 1 : 0.75}"><path d="M0 30 V4 M0 20 C-10 20 -13 13 -13 9 C-5 9 0 13 0 20 M0 15 C9 15 12 9 12 5 C5 5 0 8 0 15"/><path d="M0 4 C-9 2 -10 -8 -6 -12 L0 -6 L6 -12 C10 -8 9 2 0 4 Z"/></g>` },
  { id: "mtf-llanda", at: "mtf", x: 152, y: 806, r: 34, title: "La llanda que ha florit", hint: "Una llanda tirada a terra, a l'esquerra. No està buida.",
    text: "La Ferralla ho ompli tot de llandes. Molt bé: són testos. He sembrat gerani en tretze, alfàbega en quatre, i en una no recorde què. Esta és la que no recorde. Tinc ganes de saber-ho.",
    art: t => `<g fill="none" stroke="#4ab84a" stroke-width="3" stroke-linecap="round"><path d="M20 -4 C32 -8 34 -18 32 -26"/></g><path d="M32 -16 C40 -24 46 -18 42 -12 Z M32 -10 C26 -18 20 -14 22 -8 Z" fill="#5ad86a"/>${t ? `${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="32" cy="-37" rx="4" ry="7" fill="#ff8ac0" transform="rotate(${a} 32 -30)"/>`).join("")}<circle cx="32" cy="-30" r="4" fill="#ffd23f"/>` : `<circle cx="32" cy="-28" r="4" fill="#ff8ac0"/>`}` },
  { id: "mtf-finestra", at: "mtf", x: 945, y: 254, r: 32, title: "La finestra amb un test", hint: "Entre tantes finestres iguals, en una hi viu algú.",
    text: "Al quart pis, tercera finestra, hi ha un test. L'únic de tot el bloc. Cada dia, a les huit, una mà el rega. No li he vist mai la cara. Li vaig deixar una llavor davall de la porta. L'endemà n'hi havia dos.",
    art: t => `<rect x="-17" y="-18" width="34" height="34" fill="#ffe0a0"/><path d="M0 -18 V16 M-17 -2 H17" stroke="#8a6a3a" stroke-width="2"/><rect x="-21" y="15" width="42" height="5" fill="#5a4a6a"/>${(t ? [-9, 9] : [0]).map(x => `<g transform="translate(${x} 0)"><path d="M-6 4 H6 L4 15 H-4 Z" fill="#c8643a"/><path d="M0 4 C-2 -4 -8 -4 -9 -9 M0 4 C2 -5 7 -4 8 -10 M0 4 V-11" stroke="#3aa04a" stroke-width="2.6" fill="none"/><circle cy="-12" r="3.6" fill="#ff6a8a"/></g>`).join("")}` },
  // ---- la Metròpoli · la plaça
  { id: "vme-gat", at: "metropoli", x: 1520, y: 664, r: 34, title: "El gat de ferralla", hint: "Al banc de la dreta hi dorm algú.",
    text: "—Este gat l'he fet amb peces de la Ferralla. —Té una orella d'un altre model. —Com tots. —Consulta: per a què servix? —Per a dormir ací. —Funció validada.",
    art: t => `<g><path d="M-30 20 C-34 -6 -8 -12 8 -6 C24 -2 28 10 26 20 Z" fill="#7a8496" stroke="#3a4250" stroke-width="2"/><path d="M-8 -9 V18 M8 -6 V19" stroke="#59627a" stroke-width="1.6"/><path d="M-30 8 L-34 -10 L-24 -3 L-14 -4 L-7 -12 L-6 6 C-8 18 -28 18 -30 8 Z" fill="#98a2b6" stroke="#3a4250" stroke-width="2"/><path d="M-14 -4 L-7 -12 L-7 0 Z" fill="#d88a4a"/>${[-24, -13].map(x => t ? `<circle cx="${x}" cy="4" r="3" fill="#5affc0"/>` : `<path d="M${x - 4} 4 q4 3 8 0" stroke="#2a3040" stroke-width="2" fill="none"/>`).join("")}<path d="M26 16 C40 16 40 2 32 0" stroke="#98a2b6" stroke-width="5" fill="none" stroke-linecap="round"/></g>` },
  { id: "vme-cartell", at: "metropoli", x: 100, y: 430, r: 42, title: "El cartell de l'aparador", hint: "A l'aparador de l'esquerra encara hi ha un paper apegat.",
    text: "ES BUSCA el parc. Verd, gran, amb un arc de pedra. Vist per última vegada fa dotze anys darrere d'una tanca. Si el trobeu, no aviseu a ningú: entreu-hi. (Davall, amb una altra lletra: «Trobat.»)",
    art: t => `<g transform="skewY(6)"><rect x="-30" y="-40" width="58" height="78" fill="#e8dcc0" opacity="0.94"/><path d="M-22 -28 H20" stroke="#7a2a3a" stroke-width="5"/><circle cx="-1" cy="-6" r="13" fill="#4a9a5a"/><rect x="-3" y="4" width="4" height="12" fill="#6a4a2a"/><path d="M-22 24 H20 M-22 30 H8" stroke="#8a7a60" stroke-width="2"/>${t ? `<path d="M-18 14 L22 -20" stroke="#2a8a4a" stroke-width="0"/><text x="-1" y="22" font-size="15" font-weight="800" text-anchor="middle" fill="#c02a4a" transform="rotate(-14)">TROBAT</text>` : ""}</g>` },
  // ---- la Glacera · l'arxiu polar (Gel) · la taigà (Pol) · el vestíbul (tots dos)
  { id: "gli-cinta", at: "gli", x: 84, y: 300, r: 26, title: "Una cinta a mitges", hint: "Una de les bobines dels prestatges encara dona voltes.",
    text: "Cinta 4.112. Cançó de la mare, cara A. S'acaba a la mitat: la cara B la té el meu germà. Li he escrit per a demanar-li-la. Catorze esborranys, tots ben arxivats.",
    art: t => `<ellipse rx="10" ry="25" fill="#c84a3a" stroke="#5a1a12" stroke-width="1.6"/><g transform="scale(0.4 1)"><g class="egg-reel">${[0, 120, 240].map(a => `<circle transform="rotate(${a}) translate(0 -13)" r="4.6" fill="#0c1c2c"/>`).join("")}</g><circle r="4" fill="#0c1c2c"/></g><path d="M7 18 L14 29" stroke="#fff3cf" stroke-width="1.4"/><g transform="translate(19 36) rotate(${t ? -6 : 10})"><rect x="-11" y="-8" width="22" height="16" rx="2" fill="#fff3cf" stroke="#b8a878"/><path d="M-3 4 V-4 L5 -6 V2" stroke="#3a4a7a" stroke-width="1.8" fill="none"/><circle cx="-5" cy="4" r="2.2" fill="#3a4a7a"/><circle cx="3" cy="2" r="2.2" fill="#3a4a7a"/></g>` },
  { id: "gli-manyopla", at: "gli", x: 1376, y: 622, r: 27, title: "Dins del gel", hint: "Al bloc de gel gran de la dreta hi ha una cosa que no és cap distracció.",
    text: "Peça 1. Manyopla roja, menuda, mà esquerra. No la vaig congelar perquè es conservara. La vaig congelar perquè, cada vegada que l'agafava, encara estava calenta.",
    art: t => `<g opacity="${t ? 0.95 : 0.6}">${TD_MITTEN(1)}</g><path d="M-20 -20 L-6 -26 M12 22 L22 12" stroke="#e8fbff" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` },
  { id: "gli-missatge", at: "gli", x: 345, y: 566, r: 20, title: "Esborrany sense enviar", hint: "A l'ordinador gebrat hi ha alguna cosa a mig escriure.",
    text: "«Pol: ací tot està ben guardat. No es perd res. Tampoc passa res.» Desat fa 2.190 dies. El botó d'enviar funciona. L'he provat amb tots els altres missatges.",
    art: t => `<path d="M-15 -11 H15 V7 H2 L-5 14 V7 H-15 Z" fill="${t ? "#dff8ff" : "#1a4a62"}" stroke="#7fe8ff" stroke-width="1.8" stroke-linejoin="round"/><path d="M-10 -5 H6 M-10 1 H-2" stroke="${t ? "#1a4a62" : "#7fe8ff"}" stroke-width="2"/><path class="egg-cursor" d="M2 -2 V4" stroke="${t ? "#1a4a62" : "#fff"}" stroke-width="2"/>` },
  { id: "glf-osques", at: "glf", x: 1053, y: 312, r: 30, title: "Osques a la finestra", hint: "Algú ha fet marques al marc de la finestra.",
    text: "Una osca per cada hivern que no ha nevat. Les primeres les vaig fer amb pena. A la setena vaig entendre que no comptava hiverns: comptava les vegades que no he baixat a l'arxiu a dir-li que tenia raó en una cosa.",
    art: t => `${[-34, -25, -16, -7, 2, 11, 20].map((y, i) => `<path d="M-5 ${y} L5 ${y - 2}" stroke="${t ? "#fff0c8" : "#5a3414"}" stroke-width="${i === 6 ? 3.4 : 2.6}" stroke-linecap="round"/>`).join("")}` },
  { id: "glf-poal", at: "glf", x: 1268, y: 622, r: 25, title: "Davall del poal", hint: "El poal de la gotera no està del tot pla.",
    text: "La teulada té una gotera i no l'arregle. M'agrada saber que el gel es fa aigua i que l'aigua se'n va. Ma germana hi hauria posat un tap i una etiqueta. A vegades, de nit, trobe a faltar l'etiqueta.",
    art: t => `<g transform="rotate(${t ? -14 : -6}) translate(${t ? -8 : 0} 2)"><path d="M-24 -4 L8 -9 L16 4 L-15 10 Z" fill="#fff3cf" stroke="#b8a070" stroke-width="1.4" stroke-linejoin="round"/><path d="M-15 0 L0 -2.4 M-12 4.4 L2 2" stroke="#8a7448" stroke-width="1.6"/></g>` },
  { id: "glf-pot", at: "glf", x: 1508, y: 214, r: 28, title: "El pot sense etiqueta", hint: "En un dels pots del banc de llavors creix una cosa que no hauria de créixer.",
    text: "Totes les llavors tenen nom menys estes. Me les va donar la mare sense dir què eren: «planteu-les el dia que feu les paus». Cada any mire el pot. Enguany n'ha brotat una, sense terra ni permís.",
    art: t => `<g class="egg-brot"><path d="M0 14 C-2 6 3 -2 0 ${t ? -20 : -10}" stroke="#7fdc6a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M0 -2 Q-13 -3 -14 -13 Q-2 -14 0 -2 Z" fill="#8fe07a" stroke="#3a8a3a" stroke-width="1.4"/>${t ? `<path d="M0 -8 Q12 -8 14 -19 Q2 -20 0 -8 Z" fill="#8fe07a" stroke="#3a8a3a" stroke-width="1.4"/><circle cy="-22" r="5" fill="#ff8a7a" stroke="#fff" stroke-width="1.4"/>` : ""}</g>` },
  { id: "vgl-petjades", at: "glacera", x: 772, y: 812, r: 32, title: "On s'acaben les petjades", hint: "Les petjades de les dues portes quasi es troben. Què hi ha al mig?",
    text: "—Vaig eixir fins a la meitat. —Jo també. —No et vaig vore. —Jo a tu tampoc. Hi havia boira. —Hi ha una manyopla a la neu. —És la dreta. —Ja ho sé. Tinc l'altra.",
    art: t => `<ellipse cy="15" rx="34" ry="8" fill="#5f98bc" opacity="0.35"/><g transform="rotate(${t ? 12 : 58}) scale(1.1)">${TD_MITTEN(-1)}</g>${t ? `<g transform="translate(-36 2) rotate(-12) scale(1.1)">${TD_MITTEN(1)}</g>` : `<path d="M-26 14 Q-12 2 4 8 Q18 4 28 15 Q0 22 -26 14 Z" fill="#dcedf6"/>`}` },
  { id: "vgl-tassa", at: "glacera", x: 1214, y: 458, r: 28, title: "La segona tassa", hint: "A la finestra de la cabana, algú sempre en posa una de més.",
    text: "—Sempre poses dues tasses? —Sempre. —I la segona, per a qui és? —Es gela cada nit. —Això no és una resposta. —Ja ho sé. Entra, que es gela.",
    art: t => [[-19, "#c8483a", 1], [15, "#4a86c8", t]].map(([x, c, calda]) => `<g transform="translate(${x} 0)"><path d="M10 -6 q9 0 7 8 q-2 6 -9 4" stroke="${c}" stroke-width="3" fill="none"/><path d="M-10 -10 H10 V7 Q10 12 4 12 H-4 Q-10 12 -10 7 Z" fill="${c}" stroke="#3a1a10" stroke-width="1.4"/><ellipse cy="-10" rx="10" ry="2.6" fill="${calda ? "#5a3218" : "#dff4ff"}"/>${calda ? `<path class="egg-fum" d="M-4 -15 q-4 -5 0 -9 t0 -8 M4 -15 q-4 -5 0 -9 t0 -7" stroke="#fff" stroke-width="1.8" fill="none" opacity="0.7" stroke-linecap="round"/>` : ""}</g>`).join("") },
  // ---- la Glacera, quan es desgela (js/td/primavera.js): el que hi havia davall de la neu. (Marc, 28/12: res fins que passen els 30 dies, i després a poc a poc)
  { id: "pri-capsa", at: "glacera", lloc: "primavera", quan: () => tdGlaceraViva(), x: 560, y: 790, r: 34, title: "La capsa de llanda", hint: "Al vestíbul, la neu que s'ha fos ha deixat alguna cosa a terra.",
    text: "He soterrat la capsa per la qual es barallaven els dos. Dins hi ha la cançó sencera: la part d'ella i la part d'ell. No els l'he donada. Quan la neu se'n vaja, que la troben junts.",
    art: t => `<ellipse cy="19" rx="38" ry="7" fill="#1a3a1a" opacity="0.4"/><g transform="rotate(-7)"><path d="M-28 -8H28V17H-28Z" fill="#c9583a" stroke="#5a1f12" stroke-width="2.4"/><path d="M-28 3H28" stroke="#ffd27a" stroke-width="4"/><path d="M0 -1L4 4L0 9L-4 4Z" fill="#fff4d8"/><g transform="${t ? "translate(0 -12) rotate(-16)" : ""}"><path d="M-31 -16H31V-7H-31Z" fill="#e0764e" stroke="#5a1f12" stroke-width="2.4"/></g>${t ? '<path d="M-14 -9V-26L10 -29V-9" fill="#fff6e0" stroke="#b8a070" stroke-width="1.6"/><path d="M-7 -14V-23L4 -25V-16" stroke="#3a4a7a" stroke-width="2.2" fill="none"/>' : ""}</g><path d="M-38 20Q-32 8 -22 14Q-14 8 -8 20Z" fill="${t ? "#6fae55" : "#f0f8fd"}"/>` },
  { id: "pri-fulla", at: "gli", lloc: "primavera", quan: () => tdPrimDia() >= TD_PRIM_FI + 2, x: 1330, y: 214, r: 32, title: "Una fulla dins de la pedra", hint: "A l'arxiu, davall del gel hi havia roca. I a la roca, dalt a la dreta, un dibuix.", espera: "Encara hi ha gel al davant.",
    text: "La meua filla vol que res no canvie. Li vaig ensenyar esta fulla: té mil anys i encara és una fulla. «Veus?», em va dir. Però al costat hi ha l'arrel que va trencar la pedra per a eixir. Això no ho va voler mirar.",
    art: t => `<g fill="none" stroke="${t ? "#e8d8a8" : "#a89c80"}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M-22 22L16 -20"/><path d="M-12 12Q-26 -8 -4 -20Q12 -28 24 -28Q24 -10 14 4Q4 18 -12 12Z"/><path d="M-4 4L-10 -8M4 -5L-1 -17M12 -14L10 -23M-4 4L8 8M4 -5L16 -3"/></g><path d="M22 28Q14 16 24 8Q32 0 28 -10" stroke="${t ? "#7fc864" : "#7a6a50"}" stroke-width="4" fill="none" stroke-linecap="round"/>${t ? '<path d="M28 -10q10 -4 14 -13q-13 -1 -14 13Z" fill="#8fe07a"/>' : ""}` },
  { id: "pri-llavors", at: "glf", lloc: "primavera", quan: () => tdPrimDia() >= TD_PRIM_FI + 4, x: 930, y: 596, r: 32, title: "Mig grapat de cada u", hint: "A la cabana, davall de la finestra, algú ha plantat les llavors del pot sense etiqueta.", espera: "Encara no ha brotat.",
    text: "Li vaig donar al meu fill un pot sense etiqueta: «planteu-les el dia que feu les paus». Em va preguntar què n'eixiria. Li vaig dir que no ho sabia, i era veritat. Les vaig mesclar jo: mig grapat de cada u.",
    art: t => `<ellipse cy="21" rx="30" ry="5" fill="#000" opacity="0.35"/><path d="M-22 -4H22L16 20H-16Z" fill="#b8603a"/><path d="M-25 -10H25V-1H-25Z" fill="#d8804e"/><path d="M-7 -10Q-10 -24 -7 -34M7 -10Q11 -22 8 -30" stroke="#4f9a48" stroke-width="3.6" fill="none"/>${[[-7, -37, "#8fd8ff"], [8, -33, "#ff9a7a"]].map(([x, y, c]) => t ? `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-7" rx="4.6" ry="7" fill="${c}" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#ffd23f"/></g>` : `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="7" fill="${c}"/>`).join("")}<path d="M-8 -20q-10 -1 -12 -9q10 -1 12 9ZM10 -18q10 -1 12 -9q-10 -1 -12 9Z" fill="#6fb552"/>` },
  // (les dues que ixen en passar els nivells de la primavera, cada una a la seua sala)
  { id: "pri-valvula", at: "gli", lloc: "primavera", quan: () => tdGlaceraViva() && td.worlds[621]?.clears > 0, x: 430, y: 800, r: 30, title: "La clau de pas", hint: "A l'arxiu, el riu ha deixat a terra una cosa de ferro, roja i redona.", espera: "L'aigua encara la té al fons de la mina.",
    text: "A la mina, l'aigua sempre l'ha tancada la meua filla i l'ha oberta el meu fill. Un dia vaig amagar la clau. Van estar una setmana sense parlar-se, i la següent, buscant-la junts. No els ho he dit mai.",
    art: t => `<ellipse cy="20" rx="32" ry="6" fill="#000" opacity="0.4"/><g transform="rotate(${t ? 24 : -12}) scale(1 0.8)"><circle r="23" fill="none" stroke="#d8402e" stroke-width="7"/><path d="M0 -22V22M-22 0H22M-15 -15L15 15M-15 15L15 -15" stroke="#d8402e" stroke-width="4.4"/><circle r="8" fill="#ffc4a8" stroke="#7a1a10" stroke-width="2.4"/><circle r="3" fill="#7a1a10"/></g>${t ? '<path d="M22 14q8 -12 18 -12q-2 12 -18 12Z" fill="#7fc864"/>' : ""}` },
  { id: "pri-tronc", at: "glf", lloc: "primavera", quan: () => tdGlaceraViva() && td.worlds[721]?.clears > 0, x: 520, y: 830, r: 32, title: "Un tronc rosegat", hint: "A la cabana, vora la porta, hi ha un tros de fusta amb la punta mossegada.", espera: "Encara fa de resclosa, riu amunt.",
    text: "Hi ha un castor que fa la resclosa cada primavera, i cada primavera el riu se l'emporta. El meu fill diu que és lliure. La meua filla diu que és constant. Jo els mire els dos i no dic res: és que han fet les paus i no se n'han adonat.",
    art: t => `<ellipse cy="17" rx="40" ry="6" fill="#000" opacity="0.4"/><g transform="rotate(-6)"><path d="M-36 -9H20L38 2L20 13H-36Z" fill="#8a5a34" stroke="#4a2a16" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 -9L38 2L20 13L25 6L18 2L25 -3Z" fill="#e8c890"/><ellipse cx="-36" cy="2" rx="6" ry="11" fill="#e0b078" stroke="#4a2a16" stroke-width="2.4"/><ellipse cx="-36" cy="2" rx="2.6" ry="5" fill="none" stroke="#a8744a" stroke-width="1.6"/><path d="M-22 -3H8M-16 6H14" stroke="#5a3820" stroke-width="2"/></g>${t ? '<path d="M-6 -12V-26" stroke="#4f9a48" stroke-width="3"/><path d="M-6 -22q-12 0 -13 -11q12 -1 13 11ZM-6 -24q11 -1 12 -11q-11 0 -12 11Z" fill="#7fc864"/>' : ""}` },
  // ---- l'Estació · els qui la van fer (Blai i Quim, js/td/parella.js). Una a cada sala, des que està muntada
  { id: "ane-caixa", at: "sala1", quan: () => tdPecaTe(0), espera: "Eixa sala encara no està muntada.", x: 1190, y: 772, r: 36, title: "La caixa que no cabia", hint: "Al moll, a terra, davant de la roda gran.",
    text: "Esta és la primera caixa que vam descarregar. Ell va dir que no cabria per la porta. Hi va cabre. Fa set anys que li ho recorde cada vegada que hi passem.",
    art: t => `<ellipse cy="25" rx="42" ry="7" fill="#000" opacity="0.35"/><path d="M-32 -18H32V24H-32Z" fill="#a8733c" stroke="#4a2e14" stroke-width="2.6"/><path d="M-32 -4H32M-32 10H32" stroke="#7a5026" stroke-width="2.4"/><path d="M-26 -18V24M26 -18V24" stroke="#c8935a" stroke-width="6"/><g transform="${t ? "translate(0 -9) rotate(-13)" : ""}"><path d="M-36 -26H36V-17H-36Z" fill="#c8935a" stroke="#4a2e14" stroke-width="2.6"/></g><path d="M-13 0H13V15H-13Z" fill="#fff3cf"/><path d="M0 12C-8 7 -7 2 -3 2Q-1 2 0 4Q1 2 3 2C7 2 8 7 0 12Z" fill="#d8402f"/>` },
  { id: "ane-boto", at: "sala2", quan: () => tdPecaTe(1), espera: "Eixa sala encara no està muntada.", x: 566, y: 634, r: 26, title: "No toques el botó", hint: "A la sala de control, hi ha un paper apegat a la consola.",
    text: "—No toques el botó roig. —Quin? —El que acabes de tocar. —I què feia? —Res. Ara ja, res. (El mateix paper, amb dues lletres diferents.)",
    art: t => `<circle cx="-15" cy="6" r="8" fill="#7a1a14"/><circle cx="-15" cy="${t ? 6 : 4}" r="7" fill="${t ? "#ff8a6a" : "#e8402f"}"/><g transform="rotate(${t ? 9 : 4} 10 0)"><path d="M-3 -15H23V11H-3Z" fill="#ffe27a" stroke="#a8842a" stroke-width="1.2"/><path d="M1 -9H18M1 -3H14" stroke="#7a3a5a" stroke-width="2"/><path d="M5 4H19" stroke="#2a5a8a" stroke-width="2"/></g>` },
  { id: "ane-canal", at: "sala4", quan: () => tdPecaTe(3), espera: "Eixa sala encara no està muntada.", x: 408, y: 762, r: 32, title: "Canal set", hint: "A Comunicacions, a terra, vora la taula.",
    text: "Gravació del canal set, només per a nosaltres dos. Contrasenya: el que em vas dir al terrat. Si l'està escoltant algú més, que es tape les orelles, que ara ve la part empalagosa.",
    art: t => `<ellipse cy="19" rx="34" ry="5" fill="#000" opacity="0.35"/><g transform="rotate(${t ? 0 : -8})"><rect x="-30" y="-19" width="60" height="38" rx="4" fill="#3a4a7a" stroke="#141a34" stroke-width="2.4"/><rect x="-23" y="-13" width="46" height="20" rx="2" fill="#fff3cf"/><path d="M-19 -9H8" stroke="#d8402f" stroke-width="2.4"/>${[-11, 11].map(x => `<g transform="translate(${x} 0)"><circle r="5.4" fill="#141a34"/><g${t ? ' class="egg-reel"' : ""}><path d="M-5 0H5M0 -5V5" stroke="#dfe6f5" stroke-width="1.6"/></g></g>`).join("")}<path d="M-14 19L-10 11H10L14 19Z" fill="#59637e"/></g>` },
  { id: "ane-davantals", at: "sala5", quan: () => tdPecaTe(4), espera: "Eixa sala encara no està muntada.", x: 284, y: 312, r: 36, title: "Dos davantals", hint: "Al taller, penjats al tauler de les ferramentes.",
    text: "En un davantal posa «el que en sap» i en l'altre «el que diu que en sap». Ens els canviem cada dilluns. Hui és dimecres i portem els dos el mateix.",
    art: t => [[-19, "#4a86c8", -1], [19, "#d8703a", 1]].map(([x, c, s]) => `<g transform="translate(${x} 0) rotate(${t ? s * 5 : 0} 0 -30)"><circle cy="-31" r="3" fill="#f0cf86"/><path d="M-7 -18Q0 -36 7 -18" stroke="#efe3cc" stroke-width="2.4" fill="none"/><path d="M-8 -20H8L10 -5L16 0V28Q0 33 -16 28V0L-10 -5Z" fill="${c}" stroke="#2a1b1c" stroke-width="1.6"/><path d="M-9 8H9V19H-9Z" fill="#000" opacity="0.2"/><path d="M-5 -14H5M-5 -9H3" stroke="#fff" stroke-width="2"/></g>`).join("") },
  { id: "ane-espill", at: "sala6", quan: () => tdPecaTe(5), espera: "Eixa sala encara no està muntada.", x: 350, y: 512, r: 38, title: "Escrit amb el dit", hint: "A la galeria, en un dels espills, algú ha escrit damunt del baf.",
    text: "Mire on mire, en esta sala sempre el veig a ell, repetit cinc vegades. És la que més m'agrada. No li ho he dit: em diria que és per les finestres.",
    art: t => `<ellipse rx="40" ry="28" fill="#fff" opacity="${t ? 0.4 : 0.22}"/><g fill="none" stroke="${t ? "#3a4a9a" : "#5a6ab0"}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" opacity="${t ? 1 : 0.7}"><path d="M-27 9V-10H-21Q-15 -9 -21 -1Q-13 0 -20 9Z"/><path d="M0 9C-10 1 -9 -6 -4 -6Q-1 -6 0 -2Q1 -6 4 -6C9 -6 10 1 0 9Z"/><path d="M21 9A7 9 0 1 1 22 9M23 4L30 12"/></g>` },
  // ---- l'Estació · el racó de Filomena, al mirador
  { id: "mir-quadret", at: "sala3", quan: () => tdNpcViu("filo") && tdGlaceraViva(), x: 583, y: 772, r: 24, title: "El quadret que no casa", hint: "A la manta del banc n'hi ha un que no és com els altres.",
    text: "Cada quadret és d'algú de casa. Quan un se n'anava, no el descosia: n'hi posava un altre al costat. Este és el de la meua filla. El vaig fer abans que nasquera, i em va eixir més gran: no sabia quant de lloc li caldria.",
    art: t => `<g transform="skewY(12)"><path d="M-20 -20H20V20H-20Z" fill="#fff4e0" stroke="#c9483a" stroke-width="3" stroke-dasharray="6 4"/><path d="M0 12C-16 1 -13 -11 -6 -11Q-1 -11 0 -5Q1 -11 6 -11C13 -11 16 1 0 12Z" fill="${t ? "#e8402f" : "#e8a89a"}"/></g>` },
  { id: "mir-butxaca", at: "sala3", espera: "Encara l'està cosint.", quan: () => tdNpcViu("filo") && tdPrimDia() >= TD_PRIM_FI + 1, x: 643, y: 494, r: 26, title: "La butxaca", hint: "Dels jerseis menuts estesos, un guarda alguna cosa.",
    text: "Dins de cada butxaca cus un paperet amb el nom de qui el porta. No és perquè no es perda el jersei: és perquè no es perda qui va dins. A la meua filla li fa vergonya. Algun dia també ho farà ella.",
    art: t => `<path d="M-10 -26V-14M10 -26V-14" stroke="#c89a5a" stroke-width="4" stroke-linecap="round"/><path d="M-14 -20L-28 -10L-22 3L-14 -1V20H14V-1L22 3L28 -10L14 -20Q0 -11 -14 -20Z" fill="#8a6ac0" stroke="#4a3478" stroke-width="1.6"/><path d="M-7 ${t ? -9 : -2}H7V8H-7Z" fill="#fff6e0"/>${t ? '<path d="M-4 -5H4M-4 -1H2" stroke="#c9302a" stroke-width="1.8"/>' : ""}<path d="M-9 2H9V14H-9Z" fill="#ffd27a" stroke="#4a3478" stroke-width="1.6"/>` },
  { id: "mir-got", at: "sala3", espera: "La flor encara no s'ha mustiat.", quan: () => tdNpcViu("filo") && tdPrimDia() >= TD_PRIM_FI + 3, x: 318, y: 842, r: 26, title: "Un got amb aigua", hint: "Damunt de la catifa, vora el banc, n'hi ha un que no és per a beure.",
    text: "El got és per a la flor roja. Quan es mustia, la canvie i guarde les llavors dins d'una mitja. La xiqueta diu que no en sé, de despedir-me. I tant que en sé. El que no vull és quedar-me sense llavors.",
    art: t => `<ellipse cy="20" rx="20" ry="4.5" fill="#000" opacity="0.35"/>${t ? `<path d="M2 14V-26" stroke="#4a8a3e" stroke-width="3.4"/><g transform="translate(2 -30)">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-8" rx="5.6" ry="8.4" fill="#e8402f" transform="rotate(${a})"/>`).join("")}<circle r="4.4" fill="#ffd23f"/></g>` : ""}<path d="M-13 -14H13L10 20H-10Z" fill="#dff4ff" fill-opacity="0.35" stroke="#eafaff" stroke-width="2.4" stroke-linejoin="round"/><path d="M-11.5 0H11.5L10 18H-10Z" fill="#7fc8e8" fill-opacity="0.7"/>${t ? "" : '<path d="M-2 0q6 -8 11 -3q-4 6 -11 3Z" fill="#e8402f"/>'}` },
  // ---- la nau
  { id: "nau-tapa", at: "control", x: 1052, y: 626, r: 28, title: "Una tapa mal tancada", hint: "Sala de control: a la consola hi ha un tauler que no encaixa.",
    text: "Registre 1. M'han encés dos persones a la vegada. Una ha preguntat si funcionava tot. L'altra ha preguntat si estava còmoda. He guardat les dues preguntes al mateix lloc.",
    art: t => `<rect x="-24" y="-19" width="48" height="38" fill="#14181f"/><path d="M-16 -8 H16 M-16 0 H8 M-16 8 H12" stroke="${t ? "#3cff8a" : "#2a6a4a"}" stroke-width="2.4"/><g ${t ? `transform="rotate(38 -24 19)" opacity="0.95"` : `transform="rotate(5)"`}><rect x="-24" y="-19" width="48" height="38" fill="#5b6473" stroke="#2b313b" stroke-width="2"/>${[[-19, -14], [19, -14], [-19, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#2b313b"/>`).join("")}</g>` },
  { id: "nau-disquet", at: "servidors", x: 1130, y: 800, r: 28, title: "Un disquet a terra", hint: "Sala d'Informàtica: ha caigut alguna cosa vora els circuits del terra.",
    text: "Registre 2. He passat els records de la Terra a este disquet, per si l'Oblit em troba. No hi cabien tots. He hagut de triar. Hi ha un riu, una classe avorrida, i dues veus discutint per la música del cotxe.",
    art: t => `<ellipse cy="16" rx="28" ry="5" fill="#000" opacity="0.4"/><g transform="rotate(-10)"><path d="M-20 -18 H15 L21 -12 V18 H-20 Z" fill="${t ? "#8f7bff" : "#4a5aa8"}" stroke="#141a34" stroke-width="2"/><rect x="-11" y="-18" width="22" height="12" fill="#c8d0e0"/><rect x="3" y="-16" width="5" height="8" fill="#2a3246"/><rect x="-14" y="0" width="28" height="18" fill="#fff3cf"/><path d="M-10 6 H9 M-10 11 H4" stroke="#8a7a50" stroke-width="1.6"/></g>` },
  { id: "nau-caragol", at: "hivernacle", x: 1370, y: 834, r: 30, title: "El polissó", hint: "Hivernacle: damunt d'una pedra, a la dreta, viatja algú sense bitllet.",
    text: "Registre 3. Hi ha un polissó a l'hivernacle. Velocitat: 0,013 m/s. L'he comparada amb la meua. Ell també arribarà. No ho he notificat: ha triat la pedra amb més bona vista.",
    art: t => `<g class="${t ? "" : "egg-snail"}"><path d="M-28 14 C-30 4 -24 2 -20 2 L-14 10 H20 C28 10 30 14 32 14 Z" fill="#d8b878"/><path d="M-24 3 L-29 -10 M-20 3 L-19 -11" stroke="#d8b878" stroke-width="2.6"/><circle cx="-29" cy="-11" r="2.8" fill="#1a1410"/><circle cx="-19" cy="-12" r="2.8" fill="#1a1410"/><circle cx="4" cy="-3" r="15" fill="#b8643a" stroke="#6a3418" stroke-width="2"/><path d="M4 -3 m0 0 a4 4 0 0 1 8 0 a8 8 0 0 1 -16 0 a11 11 0 0 1 18 -8" fill="none" stroke="#6a3418" stroke-width="2"/></g>` },
  { id: "nau-placa", at: "trofeus", x: 800, y: 372, r: 32, title: "La placa entre les portes", hint: "Sala de trofeus: hi ha lletres molt fines a la paret, entre les dues portes.",
    text: "Registre 4. He gravat una placa on no mira ningú. Hi posa: «Ací no es guarden trofeus. Es guarden raons per a tornar». Queden vitrines buides. M'agraden: vol dir que encara anem a algun lloc.",
    art: t => `<rect x="-24" y="-17" width="48" height="34" rx="3" fill="${t ? "#f2d27a" : "#b4bccb"}" stroke="${t ? "#a8842a" : "#8a93a6"}" stroke-width="1.6"/><path d="M-16 -7 H16 M-16 0 H16 M-16 7 H6" stroke="${t ? "#7a5a14" : "#8a93a6"}" stroke-width="2"/>` },
  { id: "nau-entrada", at: "cine", x: 468, y: 838, r: 27, title: "Una entrada vella", hint: "Cine: davant de les butaques de l'esquerra ha caigut un paperet.",
    text: "Registre 5. He trobat una entrada d'un cine que no és este. Fila 7, seients 11 i 12. Darrere hi posa, a mà: «no t'adormes a la meitat». Consulta al registre: algú es va adormir. Ningú el va despertar. He deixat eixes dues butaques juntes.",
    art: t => `<ellipse cy="13" rx="26" ry="4" fill="#000" opacity="0.4"/><g transform="rotate(${t ? -5 : -17})"><path d="M-26 -12 H26 V-4 A4 4 0 0 0 26 4 V12 H-26 V4 A4 4 0 0 0 -26 -4 Z" fill="${t ? "#ffe6a0" : "#d8b878"}" stroke="#7a5420" stroke-width="1.6"/><path d="M12 -11 V11" stroke="#7a5420" stroke-width="1.4" stroke-dasharray="2.6 2.6"/><path d="M-20 -6 H4 M-20 0 H-2" stroke="#a03a2a" stroke-width="2.2"/><text x="19" y="4" text-anchor="middle" font-size="9" font-weight="900" fill="#a03a2a" font-family="system-ui">7</text></g>` },
];
const TD_EGG = Object.fromEntries(TD_EGGS.map(e => [e.id, e]));
const tdEggPlace = e => e.lloc || TD_NOTE_SHIP[e.at] || e.at;
const tdNotesOf = place => TD_EGGS.filter(e => tdEggPlace(e) === place);

// td.notes d'una partida (la del núvol o d'una versió antiga): només ids → moment. Els ids desconeguts es respecten
const tdCleanNotes = n => n && typeof n === "object" && !Array.isArray(n)
  ? Object.fromEntries(Object.entries(n).filter(([k, v]) => /^[a-z0-9-]{3,40}$/.test(k) && +v > 0).slice(0, 300).map(([k, v]) => [k, +v])) : {};

// ---------------------------------------------------------------- qui té què
// les meues: les de la partida d'este dispositiu (en mode visita, td és la de l'altra persona)
function tdNotesMine() {
  if (!tdViewingOf) return td.notes || {};
  try { return tdCleanNotes(JSON.parse(localStorage.getItem(TD_SAVE_KEY))?.notes); } catch { return {}; }
}
const tdNotesOther = () => { const who = cloudWho(); if (!who || PLAYERS[who]?.test) return {};
  return tdCleanNotes(tdViewingOf ? td.notes : tdShareOther?.data?.notes); };
const tdNotesHave = id => !!(tdNotesMine()[id] || tdNotesOther()[id]);
const tdNotesCount = () => tdEggsOn().filter(e => tdNotesHave(e.id)).length;
// (mentre la Glacera no estiga oberta, ni es compten ni es veu que hi haurà un altre lloc)
const tdPlaceOn = place => { const P = TD_NOTE_PLACES[place]; return (P?.pl !== "glacera" || (typeof tdGlacOn === "function" && tdGlacOn())) && (!P?.quan || !!P.quan()); };
const tdEggHi = e => !e.quan || !!e.quan() || tdNotesHave(e.id); // (ja hi és? les del desgel ixen amb els dies)
const tdEggsOn = () => TD_EGGS.filter(e => tdPlaceOn(tdEggPlace(e)) && tdEggHi(e));
const tdPlaceDone = place => tdNotesOf(place).every(e => tdNotesHave(e.id));
// de qui és un lloc, si és només d'una persona (les sales; el vestíbul i la nau són dels dos)
function tdNoteOwner(place) {
  const who = cloudWho(), base = TD_ROOMS[place] ? tdBase(place) : null;
  if (!base || !who || PLAYERS[who]?.test || ROOM_OWNER[base] === who) return null;
  return PLAYERS[ROOM_OWNER[base]]?.name || null;
}
// es pot vore ja este lloc al quadern? (els planetes on no has arribat no es desvelen)
const tdNoteKnown = place => { const { pl, quan } = TD_NOTE_PLACES[place];
  return quan ? !!quan() : pl === "terra" || (pl === "nau" ? tdA2Open() : tdA2Unlocked(pl) && tdA2Arrived(pl)) || tdNotesOf(place).some(e => tdNotesHave(e.id)); };

// ---------------------------------------------------------------- les sorpreses, dins de l'escena
const TD_EGG_GLINT = `<path class="egg-glint" d="M0 -12 L2 -2 L12 0 L2 2 L0 12 L-2 2 L-12 0 L-2 -2 Z" fill="#fff"/>`;
function tdEggsSvg(at) {
  return `<g class="td-eggs">${TD_EGGS.filter(e => e.at === at && tdEggHi(e)).map(e => { const t = !!(td.notes || {})[e.id];
    return `<g class="td-egg${t ? " found" : ""}" data-egg="${e.id}" tabindex="0" role="button" aria-label="${t ? e.title : "Alguna cosa amagada"}" transform="translate(${e.x} ${e.y})">${e.art(t)}${t ? "" : `<g transform="translate(${Math.round(e.r * 0.55)} ${Math.round(-e.r * 0.55)})">${TD_EGG_GLINT.replace("<path", `<path style="animation-delay:${(e.x * 7 + e.y) % 9}s"`)}</g>`}</g>`; }).join("")}</g>`;
}
// quina sorpresa hi ha a (x, y) de la pantalla. Amb el dit, un marge mínim de 20 px (al mòbil l'escena és molt menuda);
// les que ja s'han trobat no en tenen, perquè no facen nosa als punts del costat
function tdEggAt(svg, x, y, touch) {
  const m = svg.getScreenCTM(); if (!m) return null;
  let best = null, bd = Infinity;
  for (const g of svg.querySelectorAll(".td-egg")) {
    const e = TD_EGG[g.dataset.egg]; if (!e) continue;
    const d = Math.hypot(m.a * (e.x + (g._dx || 0)) + m.e - x, m.d * (e.y + (g._dy || 0)) + m.f - y); // (_dx, _dy: el que la mou la càmera, amb la llum de veres)
    if (d < Math.max(e.r * m.a, touch && !g.classList.contains("found") ? 20 : 0) && d < bd) { bd = d; best = e.id; }
  }
  return best;
}
function tdEggFind(id) {
  const e = TD_EGG[id]; if (!e) return;
  if (tdViewingOf && !tdNotesHave(id)) { toast(`🔎 Ací hi ha amagada una nota, però l'ha de trobar ${PLAYERS[tdViewingOf].name}`); return; }
  const place = tdEggPlace(e), isNew = !tdViewingOf && !td.notes?.[id];
  if (isNew) {
    (td.notes ||= {})[id] = Date.now();
    tdSave();
    const g = document.querySelector(`.td-egg[data-egg="${id}"]`);
    if (g) { g.classList.add("found", "just"); g.innerHTML = e.art(true); g.setAttribute("aria-label", e.title); }
    tdNotesBadge();
  }
  tdNoteShow(id, isNew, isNew && tdPlaceDone(place));
}

// ---------------------------------------------------------------- la nota i el quadern
let tdNotesTab = null, tdNotesBack = null;
const tdNoteSign = place => tdPlaceDone(place) ? `<span class="nt-sign">${TD_NOTE_PLACES[place].who}</span>`
  : `<span class="nt-sign gone" title="La firma està esborrada: troba totes les notes d'este lloc">${"▒".repeat(9)}</span>`;
function tdNotesBox() {
  let d = $("notes-dialog");
  if (d) return d;
  d = document.createElement("div"); d.id = "notes-dialog"; d.hidden = true; d.tabIndex = -1;
  document.body.appendChild(d);
  d.addEventListener("click", ev => {
    const b = ev.target.closest("[data-notes]");
    if (ev.target === d || b?.dataset.notes === "close") return tdNotesClose();
    if (b?.dataset.notes === "book") return tdNotesOpen(b.dataset.place);
    if (b?.dataset.notes === "tab") { tdNotesTab = b.dataset.place; tdNotesRender(); d.querySelector(".nt-tab.on")?.focus({ preventScroll: true }); }
  });
  d.addEventListener("keydown", ev => { ev.stopPropagation(); if (ev.key === "Escape") tdNotesClose();
    if (ev.key === "Tab") { const f = [...d.querySelectorAll("button")], i = f.indexOf(document.activeElement); ev.preventDefault(); f[(i + (ev.shiftKey ? -1 : 1) + f.length) % f.length]?.focus(); } });
  return d;
}
function tdNotesClose() { const d = tdNotesBox(); d.hidden = true; d.innerHTML = ""; tdNotesBack?.isConnected && tdNotesBack.focus?.({ preventScroll: true }); tdNotesBack = null; }
function tdNoteShow(id, isNew, done) {
  const e = TD_EGG[id], place = tdEggPlace(e), P = TD_NOTE_PLACES[place], all = tdNotesOf(place), d = tdNotesBox();
  tdNotesBack ||= document.activeElement;
  d.innerHTML = `<div class="nt-note${isNew ? " new" : ""}" role="dialog" aria-modal="true" aria-label="${e.title}" style="--nc:${P.col}">
    <p class="nt-kicker">${isNew ? "Has trobat una nota · " : ""}${P.icon} ${P.name} · ${all.filter(x => tdNotesHave(x.id)).length} de ${all.length}</p>
    <h3>${e.title}</h3><p class="nt-text">${e.text}</p>${tdNoteSign(place)}
    ${done ? `<div class="nt-end"><p class="nt-kicker">Ja saps qui escrivia</p><p class="nt-text">${P.end}</p></div>` : ""}
    <div class="nt-btns"><button class="secondary" data-notes="book" data-place="${place}">📔 Obrir el quadern</button><button data-notes="close">Tancar</button></div></div>`;
  d.hidden = false;
  d.querySelector('[data-notes="close"]').focus({ preventScroll: true });
}
function tdNotesOpen(place = null) {
  tdNotesBack ||= document.activeElement;
  const here = !$("td-lobby").hidden ? tdRoom : !$("ship").hidden ? TD_NOTE_SHIP[tdShipRoom] : null;
  tdNotesTab = place || here || tdNotesTab || "informatic";
  if (place === "estacio" && tdPaperets().length) tdNotesTab = place;
  else if (!TD_NOTE_PLACES[tdNotesTab] || !tdNoteKnown(tdNotesTab)) tdNotesTab = "informatic";
  tdNotesRender();
  $("notes-dialog").querySelector(".nt-close").focus({ preventScroll: true });
  // les de l'altra persona, al dia (només es lligen)
  if (typeof tdShareFetch === "function" && cloudWho() && !tdViewingOf) Promise.resolve(tdShareFetch()).then(() => { if (!$("notes-dialog").hidden && $("notes-dialog").querySelector(".nt-book")) tdNotesRender(); tdNotesBadge(); }).catch(() => {});
}
function tdNotesRender() {
  const papers = typeof tdPaperets === "function" ? tdPaperets() : [], est = tdNotesTab === "estacio"; // les notes de l'Estació, en una pestanya a part (no compten per al total)
  const d = tdNotesBox(), P = est ? { col: "#c08a30", icon: "🛰️", name: "L'Estació" } : TD_NOTE_PLACES[tdNotesTab], mine = tdNotesMine(), other = tdNotesOther(), owner = est ? null : tdNoteOwner(tdNotesTab);
  const oname = cloudWho() && PLAYERS[cloudOther()]?.name;
  const top = d.querySelector(".nt-tabs")?.scrollLeft || 0;
  const tabs = Object.entries(TD_NOTE_PLACES).filter(([id]) => tdPlaceOn(id)).map(([id, p]) => { const all = tdNotesOf(id), n = all.filter(e => tdNotesHave(e.id)).length;
    return tdNoteKnown(id) ? `<button class="nt-tab${id === tdNotesTab ? " on" : ""}${n === all.length ? " done" : ""}" data-notes="tab" data-place="${id}" aria-pressed="${id === tdNotesTab}" style="--nc:${p.col}"><span>${p.icon}</span> ${p.name}<b>${n === all.length ? "✓" : `${n}/${all.length}`}</b></button>`
      : `<span class="nt-tab off"><span>🔒</span> Encara no hi has arribat</span>`; });
  // (els llocs tancats, només una vegada)
  const known = tabs.filter(t => t.startsWith("<button")), off = tabs.find(t => t.startsWith("<span"));
  if (papers.length) known.unshift(`<button class="nt-tab${est ? " on" : ""}" data-notes="tab" data-place="estacio" aria-pressed="${est}" style="--nc:#c08a30"><span>🛰️</span> L'Estació<b>${papers.length}</b></button>`);
  const notes = est ? papers.map(p => p.html).join("") : tdNotesOf(tdNotesTab).map((e, i) => tdNotesHave(e.id)
    ? `<article class="nt-entry"><h4>${e.title}</h4><p class="nt-text">${e.text}</p>${!mine[e.id] && other[e.id] && oname ? `<p class="nt-by">La va trobar ${oname}</p>` : ""}</article>`
    : `<article class="nt-entry lost"><h4>Nota ${i + 1}</h4><p>${owner ? `Està a la sala de ${owner}: l'ha de trobar qui hi estudia.` : tdEggHi(e) ? e.hint : e.espera}</p></article>`).join("");
  d.innerHTML = `<div class="nt-book" role="dialog" aria-modal="true" aria-label="Quadern de notes" style="--nc:${P.col}">
    <div class="nt-head"><h3>📔 Quadern de notes</h3><span class="nt-count">${tdNotesCount()} de ${tdEggsOn().length}</span><button class="small secondary nt-close" data-notes="close" aria-label="Tancar">✕</button></div>
    <div class="nt-cols"><nav class="nt-tabs" aria-label="Llocs">${known.join("")}${off || ""}</nav>
    <div class="nt-page"><h3>${P.icon} ${P.name}</h3>${notes}
      ${est ? "" : `<div class="nt-end${tdPlaceDone(tdNotesTab) ? "" : " lost"}">${tdPlaceDone(tdNotesTab) ? `<p class="nt-text">${P.end}</p>` : `<p>L'última pàgina està en blanc. Quan tingues totes les notes d'este lloc, sabràs qui les escrivia.</p>`}${tdNoteSign(tdNotesTab)}</div>`}</div></div></div>`;
  d.hidden = false;
  const nav = d.querySelector(".nt-tabs"), on = d.querySelector(".nt-tab.on");
  nav.scrollLeft = top;
  if (nav.scrollWidth > nav.clientWidth && on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 12;
}
// el comptador dels botons 📔 de les barres de dalt
function tdNotesBadge() { document.querySelectorAll(".nt-open b").forEach(b => { b.textContent = `${tdNotesCount()}/${tdEggsOn().length}`; }); }
function initTdNotes() {
  document.querySelectorAll(".nt-open").forEach(b => b.addEventListener("click", ev => { ev.stopPropagation(); tdNotesOpen(); }));
  tdNotesBadge();
}
// el quadern de debò, damunt de la consola de la sala de control
const TD_NOTES_PROP = { spot: "notes", title: "El quadern de notes", hit: [950, 498, 90, 56],
  svg: `<g transform="translate(995 540)"><ellipse cy="9" rx="44" ry="5" fill="#000" opacity="0.35"/><path d="M-40 6 L-32 -20 H34 L42 6 Z" fill="#7a3a2a" stroke="#3a1810" stroke-width="2"/><path d="M-34 3 L-28 -17 Q-14 -22 1 -16 Q16 -22 30 -17 L36 3 Q18 -3 1 3 Q-16 -3 -34 3 Z" fill="#fff3cf" stroke="#c9b98a" stroke-width="1.2"/><path d="M1 -16 V3" stroke="#c9b98a" stroke-width="1.6"/><path d="M-24 -11 L-6 -12 M-26 -5 L-6 -6 M9 -12 L26 -11 M9 -6 L28 -5" stroke="#8a7a50" stroke-width="1.6"/><path d="M18 -17 L20 8 L15 4 L11 9 L10 -18 Z" fill="#f2c200"/></g>` };
