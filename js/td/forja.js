// ===== PLANETA 5: LA FORJA (en construcció) =====
// De moment només les dues sales, i només en proves: a la web publicada no se'n registra res (docs/pendent-forja.md). Dibuix: tools/sala-forja.js.
// Es carrega darrere de cloud.js perquè tdA2Test ja puga dir si és la web publicada. Les sales: fji (la Fosa, Marc) i fjf (el Jardí de cendra, Alba).
const TD_FORJA_LIVE = false, tdForjaOn = () => TD_FORJA_LIVE || tdA2Test();
if (tdForjaOn()) {
  Object.assign(TD_MODE_BASE, { fji: "informatic", fjf: "forestal" }); Object.assign(TD_MODE_PLANET, { fji: "forja", fjf: "forja" }); TD_UP_ROOMS.push("fji", "fjf");
  TD_A2_PLANETS.forja = { prev: "glacera", rooms: { informatic: "fji", forestal: "fjf" }, icon: "🌋", name: "La Forja", w0: 800 };
  Object.assign(TD_ROOMS, {
    fji: { art: () => TD_FORJA_I_ART, title: "🌋 La Fosa · Informàtica", label: "La Fosa, la foneria de dins de la Forja" },
    fjf: { art: () => TD_FORJA_F_ART, title: "🌋 El Jardí de cendra · Forestal", label: "El Jardí de cendra, a la vora de l'esquerda de la Forja" },
  });
  // ---- la llum: la colada, el nucli i el portal
  Object.assign(TD_SALES_LLUM, {
    fji: { fosc: 0.44, to: "8,4,12", portal: "255,150,80", llums: [lsL(800, 560, "255,150,60", 900, 0.7), lsL(430, 560, "255,160,60", 420, 0.85, [-3, 5.9, 2]), lsL(1180, 640, "255,130,50", 420, 0.6, [2.6, 5.9, 2]), lsL(800, 690, "255,170,70", 360, 0.7, [0, 4.2, 1.9]), lsL(150, 430, "255,140,60", 260, 0.4), lsL(1420, 200, "255,150,60", 240, 0.4), lsL(1445, 470, "255,150,60", 170, 0.5)] },
    fjf: { fosc: 0.44, to: "10,6,20", portal: "200,255,140", llums: [lsL(860, 560, "255,140,70", 900, 0.8), lsL(800, 640, "170,255,240", 300, 0.5, [0, 4.4, 1.7]), lsL(560, 700, "255,120,50", 260, 0.4), lsL(1100, 690, "255,120,50", 260, 0.35), lsL(830, 850, "255,120,50", 300, 0.45), lsL(1190, 380, "255,170,90", 420, 0.5)] },
  });
  // ---- les notes perdudes: Brau, que no sabia parar, i Alma, que plantava damunt de la cendra. Es veien per l'esquerda
  Object.assign(TD_NOTE_PLACES, {
    fji: { pl: "forja", name: "La Fosa", icon: "⚒️", col: "#ff9a3a", who: "Brau, el fonedor",
      end: "Em dic Brau. Pensava que si parava, el foc s'apagaria i seria culpa meua. Vaig treballar tant que vaig oblidar per a què volíem les peces. El planeta no es va partir per la calor: es va partir pel lloc on feia més temps que ningú descansava. Hui he deixat els guants a la taula. El foc continua encés. No era jo." },
    fjf: { pl: "forja", name: "El Jardí de cendra", icon: "🌺", col: "#ff7a5a", who: "Alma, la jardinera",
      end: "Em dic Alma. Damunt de la cendra creix tot més de pressa, però només si la deixes refredar primer. Li ho cridava a Brau cada nit, d'una vora a l'altra, i ell es pensava que li deia bona nit. També li ho deia. Encara guarde un test per a la seua banda. Quan les dues mitats s'ajunten, el planter jo." },
  });
  const E = [
    { id: "fji-lingot", at: "fji", x: 29, y: 178, r: 30, title: "El lingot que no es refreda", hint: "Una de les peces de la lleixa fa més claror que les altres.",
      text: "Comanda 8.041: una clau. Comanda 8.042: una clau. Comanda 8.043: una clau. Fa mesos que ningú ve a recollir-les. Les continue fent perquè, si pare, hauré de preguntar-me quina porta obrin.",
      art: t => `<g transform="rotate(4)"><circle class="${t ? "" : "egg-tw"}" r="24" fill="#ffd25a" opacity="0.3"/><path d="M-6 -13a8 8 0 1 1 5 14v14h7v5h-7v4h-5v-23a8 8 0 0 1 0 -14ZM-1 -9a3.4 3.4 0 1 0 .1 0Z" fill="${t ? "#fff3c0" : "#ffe27a"}" stroke="#a82e10" stroke-width="1.6"/></g>` },
    { id: "fji-llanterna", at: "fji", x: 1176, y: 288, r: 28, title: "Algú fa senyals", hint: "A l'altra banda de l'esquerda, entre els arbres, es mou una llum.",
      text: "Cada nit, a l'altra mitat, algú alça una llanterna i la mou tres vegades. Li conteste amb la porta del forn: oberta, tancada, oberta. No sé què ens diem. És l'única conversa que no em cansa.",
      art: t => `<g class="${t ? "" : "fj-senyal"}"><circle r="17" fill="#ffe9a0" opacity="0.28"/><path d="M-5 -5H5L6 7H-6Z" fill="#fff3c0" stroke="#5a3a1a" stroke-width="1.6"/><path d="M-4 -6Q0 -13 4 -6" stroke="#5a3a1a" stroke-width="1.8" fill="none"/></g>${t ? `<g transform="translate(13 4)"><circle cy="-7" r="4.6" fill="#e8b890"/><path d="M-6 10Q-6 -3 0 -3T6 10Z" fill="#3f7a4a"/><path d="M-4 0L-11 1" stroke="#e8b890" stroke-width="2.6" stroke-linecap="round"/></g>` : ""}` },
    { id: "fji-carmanyola", at: "fji", x: 276, y: 772, r: 34, title: "El dinar d'ahir", hint: "Davall de la taula de plànols hi ha una caixeta de llanda.",
      text: "Carmanyola de Brau. Dilluns: sense obrir. Dimarts: sense obrir. Dimecres hi havia un paper: «menja, que el ferro no se'n va». La lletra no és meua. El paper feia olor de flors. Vaig menjar.",
      art: t => `<ellipse cy="17" rx="34" ry="6" fill="#000" opacity="0.4"/><path d="M-27 -8H27V16H-27Z" fill="#7a8a9a" stroke="#2a323c" stroke-width="2"/><path d="M-27 -8H27V-2H-27Z" fill="#a8b6c4"/><rect x="-5" y="-4" width="10" height="8" rx="1.5" fill="#c9a24a"/>${t ? `<path d="M-27 -8L-20 -27H33L27 -8Z" fill="#8a9aaa" stroke="#2a323c" stroke-width="2"/><path d="M-16 -9Q-10 -19 0 -13Q10 -21 17 -9Z" fill="#e8c88a"/><path d="M-4 -12Q-4 -24 4 -26" stroke="#4a7a3a" stroke-width="2.4" fill="none"/><path d="M4 -22q-7 -7 0 -14q7 7 0 14Z" fill="#ff6a3a"/>` : `<path d="M-12 -9Q-12 -17 0 -17T12 -9" stroke="#5a6876" stroke-width="3.4" fill="none"/>`}` },
    { id: "fjf-finestra", at: "fjf", x: 1153, y: 132, r: 36, title: "La finestra que no dorm", hint: "En una xemeneia de l'altra banda, una finestra no fa com les altres.",
      text: "La tercera finestra de la primera xemeneia. Quan tremola, és que cabeja. Quan s'apaga, és que s'ha adormit dret. Dura quatre minuts. Els compte sense respirar, per si així en són cinc.",
      art: t => `<rect x="-13" y="-5" width="26" height="7" fill="#1c1622"/><rect class="${t ? "" : "fj-cabeja"}" x="-13" y="-5" width="26" height="7" fill="${t ? "#4a3a48" : "#ffe27a"}"/>${t ? `<g fill="#ffe9c0" font-family="monospace" font-weight="700"><text x="20" y="-10" font-size="13">z</text><text x="30" y="-22" font-size="17">z</text></g>` : ""}` },
    { id: "fjf-salamandra", at: "fjf", x: 1010, y: 842, r: 34, title: "Qui viu al clavill", hint: "En un dels clavills de foc del terra hi ha algú ben a gust.",
      text: "La salamandra dorm dins del clavill més calent. Quan crema massa, ix, es gita a l'ombra i espera. No li ho ha ensenyat ningú. A Brau li ho he explicat huit vegades, amb dibuixos.",
      art: t => `<g transform="rotate(${t ? -6 : 8})"><path d="M-34 6Q-46 -4 -36 -10Q-28 -12 -20 -4" stroke="#2a1c26" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-22 -2Q-8 -13 12 -8Q24 -12 32 -4Q36 3 26 7Q14 9 8 6Q-10 10 -22 5Z" fill="#2a1c26"/><path d="M-14 6l-4 9M-6 8l2 8M12 7l-2 9M19 7l6 7" stroke="#2a1c26" stroke-width="4" stroke-linecap="round"/><g fill="#ff9a2e"><ellipse cx="-12" cy="-2" rx="4" ry="2.6"/><ellipse cx="1" cy="-3" rx="4.6" ry="3"/><ellipse cx="13" cy="-2" rx="3.4" ry="2.4"/></g>${t ? `<circle cx="26" cy="-3" r="3" fill="#ffe27a"/><circle cx="27" cy="-3" r="1.4" fill="#14100a"/>` : `<path d="M22 -3q4 3 8 0" stroke="#ffe27a" stroke-width="2" fill="none" stroke-linecap="round"/>`}</g>` },
    { id: "fjf-regadora", at: "fjf", x: 1330, y: 752, r: 32, title: "La regadora sense aigua", hint: "Prop de la pedra negra hi ha una eina deixada a terra.",
      text: "Ací no plou aigua: plou cendra. Al principi m'enfadava i l'agranava. Ara l'arreplegue amb la regadora i la repartisc. El que ho va cremar tot també és el que fa créixer. Però no el mateix dia.",
      art: t => `<ellipse cy="19" rx="32" ry="6" fill="#000" opacity="0.35"/><g transform="rotate(${t ? -16 : 0})"><path d="M-15 -10H15L18 17H-18Z" fill="#5a9ab0" stroke="#22404c" stroke-width="2"/><path d="M-15 -10H-7L-9 17H-18Z" fill="#8fc8d8"/><path d="M-15 -6L-36 -18" stroke="#5a9ab0" stroke-width="7"/><path d="M-43 -20L-32 -26L-31 -12Z" fill="#8fc8d8" stroke="#22404c" stroke-width="1.6"/><path d="M12 -8Q34 -14 18 12" stroke="#22404c" stroke-width="5" fill="none"/></g>${t ? `<g fill="#cfc6cc"><circle cx="-46" cy="4" r="2.4"/><circle cx="-41" cy="10" r="2"/><circle cx="-50" cy="13" r="2.2"/></g><path d="M-46 22v-6M-46 17q-7 0 -8 -6q7 0 8 6M-46 18q7 0 8 -6q-7 0 -8 6" stroke="#5a9a48" stroke-width="2" fill="#6ab85a"/>` : ""}` },
  ];
  TD_EGGS.push(...E); for (const e of E) TD_EGG[e.id] = e;
}
