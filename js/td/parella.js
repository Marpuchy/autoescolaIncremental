// ===== ESTUDI: qui va enviar el missatge (Marc, 28/12) =====
// Blai i Quim, la parella que va fer l'Estació. L'Oblit els va separar i l'anell es va trencar en set trossos. Blai va enviar el plànol a la nau («Abans»).
// Es conta en tres llocs: cinc notes amagades a l'Estació (js/td/notes.js, lloc «anell»), l'enhorabona en acabar-la (TD_MISSATGES.final) i dotze pedres:
// des que la Glacera està recuperada del tot (tdGlaceraViva, 30 dies), l'asteroide del mapa porta un missatge. En tocar-lo n'ix un que encara no teniu, sense orde.
// - Els que heu trobat es guarden a td.notes («ast-1»…«ast-12»), com les notes: són dels dos, i un id publicat no es canvia ni es lleva mai.
// - Al registre de missatges ixen en l'orde de la història, amb un buit on en falta un.
const TD_PEDRES = [ // [qui, text]
  ["Blai", "Per si algú troba açò: em dic Blai. Visc en una pedra, amb una caseta i un arbre. No recorde com hi vaig arribar. Recorde que no hi vaig arribar sol."],
  ["Blai", "A la caseta només hi ha un llit, i és per a dos. Jo dorm a l'esquerra. No sé per a qui guarde la dreta, però la guarde."],
  ["Quim", "Soc Quim. Vaig eixir un moment a arreglar l'antena i, quan em vaig girar, ja no hi havia estació. Si veus algú que ronca cantant, digues-li que ja torne."],
  ["Blai", "Hui m'ha tornat un record: fèiem un anell. No dels de dit. Bé, dels de dit també."],
  ["Quim", "Set sales, una per cada any junts. Ell dibuixava i jo collava cargols. Només vam discutir per les finestres: ell en volia més. Tenia raó."],
  ["Blai", "Quim! Es diu Quim! Ho he escrit a la porta, al sostre i a la mà, per si demà no ho sé."],
  ["Quim", "M'ha passat una pedra per davant amb el meu nom. La lletra era horrible. Era la seua. He plorat dins del casc, que és molt mala idea."],
  ["Quim", "Blai: no et mogues, que vinc jo. (Fa tres anys que ho dic. És gran, el cel.)"],
  ["Blai", "Quim: he trobat el nostre plànol. L'he enviat a una nau on viatgen dos que discutixen per la música. He pensat: estos sí."],
  ["Quim", "Hui, molt lluny, s'ha encés un cercle de llum. Li he comptat set trossos. Blai, són les nostres finestres."],
  ["Blai", "Algú ha encés l'anell! Agafe la manta, les claus i el raspall de dents. Si tu també el veus, ves cap a la llum. Jo ja hi vaig."],
  ["Blai i Quim", "Esta la tirem junts. Ens hem trobat a mitjan camí, davant de la vostra llum. «Has tardat.» «Tu també.» I després, un bes que encara dura. No deixeu mai de passar-vos pedres."],
];
const tdPedraId = i => `ast-${i + 1}`, tdPedresTens = () => TD_PEDRES.map((_, i) => i).filter(i => tdNotesHave(tdPedraId(i)));
const tdPedresFalten = () => TD_PEDRES.map((_, i) => i).filter(i => !tdNotesHave(tdPedraId(i)));
// porta missatge, la pedra que passa ara? (l'última és el final: no ix fins que teniu totes les altres)
const tdPedraPorta = () => !tdViewingOf && tdEstacioOberta() && tdGlaceraViva() && tdPedresFalten().length > 0;
function tdPedraTria(atzar = Math.random()) { const F = tdPedresFalten(), L = F.length > 1 ? F.filter(i => i < TD_PEDRES.length - 1) : F; return L[Math.min(L.length - 1, Math.floor(atzar * L.length))]; }
const tdPedraDibuix = `<svg viewBox="-150 -62 300 124" aria-hidden="true"><path d="M-128 8L-96 -44L-20 -56L70 -48L128 -8L112 38L30 56L-80 48Z" fill="#8a7a70"/><path d="M-96 -44L-20 -56L70 -48L128 -8L40 -20L-60 -14Z" fill="#c4ada0"/><path d="M112 38L30 56L-80 48L-128 8L-60 -14L40 -20L128 -8Z" fill="#6b5c58"/><path d="M-54 6H46M-54 20H22M-54 34H36" stroke="#ffe9b0" stroke-width="5" stroke-linecap="round"/><path d="M62 24q-12 -8 -7 -16q5 -5 9 2q4 -7 9 -2q5 8 -11 16Z" fill="#ffe9b0"/></svg>`;
function tdPedraObri() {
  if (!tdPedraPorta()) return; const i = tdPedraTria(), [qui, text] = TD_PEDRES[i], d = tdNotesBox();
  (td.notes ||= {})[tdPedraId(i)] = Date.now(); tdSave(); tdNotesBack ||= document.activeElement; const n = tdPedresTens().length;
  d.innerHTML = `<div class="nt-note new" role="dialog" aria-modal="true" aria-label="Una pedra amb un missatge" style="--nc:#ffc88a"><p class="nt-kicker">🪨 Hi havia una cosa escrita · ${n} de ${TD_PEDRES.length}</p>${tdPedraDibuix}<p class="nt-text">${text}</p><span class="nt-sign">${qui}</span>
    <p class="nt-kicker">Queda guardada als missatges de la nau.</p><div class="nt-btns"><button data-notes="close">Tancar</button></div></div>`;
  d.hidden = false; d.querySelector('[data-notes="close"]').focus({ preventScroll: true });
}
// (la pedra es mou: val on l'has tocada, no on alces el dit. S'obri en alçar-lo perquè eixe mateix toc no tanque la finestra)
document.addEventListener("pointerdown", ev => { if (ev.target.closest?.("#tdsp-ast.porta")) addEventListener("pointerup", () => setTimeout(() => { tdPedraObri(); tdAsteroideFora(); }, 60), { once: true }); });
document.addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.closest?.("#tdsp-ast.porta")) { ev.preventDefault(); tdPedraObri(); tdAsteroideFora(); } });

// ---------------------------------------------------------------- els dos missatges nous de la pantalla
const tdLlegitMis = k => !!tdNotesMine()[`msg-${k}`], tdLligMis = k => { if (tdViewingOf || tdLlegitMis(k)) return; (td.notes ||= {})[`msg-${k}`] = Date.now(); tdSave(); };
// dues llums menudes que van cap a l'anell encés, cada una des d'un costat (a ells no se'ls veu)
const tdFinalVinyeta = () => { const e = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 137) % 560 - 280}" cy="${(i * 83) % 300 - 150}" r="${1 + i % 3 * .6}" fill="#fff" opacity="${.3 + i % 4 * .15}"/>`).join(""), T = Array.from({ length: 7 }, (_, i) => `<path d="${tdeTros(74, 56, i * TDE_PAS + 3, (i + 1) * TDE_PAS - 3)}" fill="#ffc23f"/>`).join("");
  const llum = (x, y, c, d) => `<path d="${d}" stroke="${c}" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" fill="none" opacity=".75"/><g transform="translate(${x} ${y})"><circle r="17" fill="${c}" opacity=".2"/><circle r="6" fill="${c}"/><circle r="2.6" fill="#fff"/></g>`;
  return `<div class="tde-vin"><svg viewBox="-280 -120 560 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-280 -150H280V150H-280Z" fill="#0a1030"/>${e}<circle r="112" fill="#ffc23f" opacity=".1"/><circle r="92" fill="#ffc23f" opacity=".12"/>${T}<circle r="40" fill="#dff4ff"/><path d="M-34 -8q17 -14 34 0t34 -4M-30 14q15 -11 30 0t26 2" stroke="#7fc4e4" stroke-width="5" fill="none" stroke-linecap="round"/>${llum(-112, 34, "#7ff6ff", "M-270 96Q-190 88 -128 42")}${llum(114, -30, "#ff9ad0", "M270 -92Q190 -88 130 -38")}</svg></div>`; };
Object.assign(TD_MISSATGES, {
  final: { de: "Blai i Quim", titol: "Enhorabona", arribat: () => tdEstacioOberta() && tdFinalFet(), llegit: () => tdLlegitMis("final"), obri: () => tdLligMis("final"),
    cos: () => `${tdFinalVinyeta()}<div class="tde-lletra"><p>Hola. Som Blai i Quim. El plànol era nostre.</p><p>Esta casa la vam fer a quatre mans, i quan l'Oblit ens va separar es va trencar en set trossos. Vosaltres l'heu tornada a muntar igual com es va fer: entre dos.</p><p>Enhorabona. La llum es veu des de molt lluny. Des dels dos costats.</p><p>Quedeu-vos-la, que està més bonica amb gent. Seguim en contacte.</p></div>` },
  pedres: { de: "Blai i Quim", titol: "Les pedres que passen", arribat: () => tdEstacioOberta() && tdPedresTens().length > 0, llegit: () => true,
    cos: () => `<p class="tde-de">${tdPedresTens().length} de ${TD_PEDRES.length}${tdPedresFalten().length ? " · Quan en passe una altra pel mapa, toqueu-la." : ""}</p><ol class="tde-pedres">${TD_PEDRES.map(([qui, text], i) => tdNotesHave(tdPedraId(i)) ? `<li><p>${text}</p><b>${qui}</b></li>` : '<li class="falta"><p>Encara no ha passat.</p></li>').join("")}</ol>` },
});
