// ===== ESTUDI: les missions dels 15 cors (27/12) =====
// La tercera missió gran de cada personatge (missions.js en té el motor), i el que deixen. Còmics: fi<qui> (comic-finals.js); minijocs: jocs-estacio-5.js.
// Les de Set i de Filomena, a més, demanen que els dos jugadors tingueu 15 cors amb ell o amb ella, i que no quede cap encàrrec seu a mitges (tdFinalFalta).
// Un pas nou: { junts } pregunta si hi sou els dos; si no, s'espera. Cadascú ho veu a la seua partida.
const tdMissio3 = w => tdMisFetes(w) >= 3 || Number(tdShareOther?.data?.npc?.mis?.[w]) >= 30; // feta per qualsevol dels dos
const TD_SEN_VAN = ["set", "filo"], tdNpcIdo = w => TD_SEN_VAN.includes(w) && tdMisFetes(w) >= 3;
// el que falta per a les dues últimes (missions.js: tdMissioFalta)
function tdFinalFalta(w) {
  const mig = Object.keys(TD_ENCARRECS).some(id => { const E = TD_ENCARRECS[id]; return !tdEncMeu(id) && (!E.sala || E.sala === tdA2Room()) && (E.cor[w] || E.passos.some(P => P.amb === w || P.qui?.includes(w))); });
  if (mig || Object.keys(TD_NPCS).some(q => tdDialegsOberts(q).some(id => !tdDialegVist(id) && TD_DIALEGS[id].qui.includes(w)))) return "encs"; // (ni cap escena amb ell o amb ella per vore: després ja no hi serà)
  const clau = { set: "senyal", filo: "flor" }[w]; if (!tdEncFet(clau)) return "clau";
  const o = tdShareOther?.data?.npc; return Number(o?.amis?.[w]) >= TD_AMIS_MAX || Number(o?.mis?.[w]) >= 30 ? null : "altre";
}

TD_MISSIONS.tofol.push({ cor: 15, nom: "L'hora del planeta", cal: { set: 10 }, passos: [
  { lin: () => [["sorpres", "Vine. Mira dins del rellotge. No, més dins. Amb estes ulleres es veu tot."], ["pensa", "Hi ha una adreça gravada. «Taller de baix. Davall de la clariana.»"], ["trist", "Trenta anys damunt del seu taller, i jo buscant-li lloc a un tamboret."]],
    o: [["Anem-hi", 3, "preocupat: Ves tu davant. ¶ normal: No és por. És que coneixes el camí."], ["Vols anar-hi sol?", 3, "pensa: No. ¶ content: Fa una temporada t'hauria dit que sí."]] },
  { busca: "trapa", recorda: ["normal: La clariana és a la Sala del bosc, dins del rogle de bolets. ¶ pensa: Mai em va deixar arrancar-ne cap. Ara ho entenc.", "preocupat: Encara no? Mira en terra. Els de casa sempre mirem en terra."] },
  { lin: [["sorpres", "Un rellotge. Més gran que jo. Més gran que la meua casa."], ["pensa", "I una nota: «Per a quan torne el sol. No tingues pressa.»"], ["preocupat", "No marca l'hora de ningú. Marca la de tot un planeta. Li va faltar temps. A ella, eh? A una rellotgera."], ["content", "L'acabarem ací, al voltant del sol. I esta vegada no ho faré a soles: que vinguen tots."]] },
  { joc: "planeta", abans: "content: El rellotge gran. Hi ha faena per a totes les mans. ¶ normal: I potes." },
  { comic: "fitofol" },
  { lin: [["pensa", "Saps què posava darrere de la nota? «El que el pose en marxa, que n'ensenye a un altre.»"], ["normal", "Jo ja en tenia un, d'aprenent. Només que no li ho havia dit."], ["content", "Eres tu. No t'emociones. Bé: un poc, sí."]] },
] });

TD_MISSIONS.ona.push({ cor: 15, nom: "De qui era el fanal", cal: { filo: 8 }, passos: [
  { lin: [["normal", "Ho he tornat tot. Tot! Només em queda una cosa. Esta."], ["preocupat", "El fanal. El vaig trobar encés, en una barca buida. Mai he preguntat de qui era."], ["trist", "Crec que no ho preguntava perquè no el volia tornar."]],
    o: [["I si et busca a tu?", 3, "sorpres: A mi? Per què m'hauria de buscar algú a mi? ¶ normal: …Anem abans que em faça por."], ["El tornarem els dos", 3, "content: Els dos. ¶ normal: Si hi ha algú, parles tu primer. Jo m'amague darrere. Un poquet."]] },
  { joc: "immersio", abans: "normal: És fondo. És on el vaig trobar. ¶ content: El fanal ja sap el camí. Tu segueix la llum!" },
  { lin: [["trist", "La barca, els dos llits, el dibuix. Ací vivien una mare i la seua menuda."], ["preocupat", "Una nit, la mar es va endur la menuda. I sa mare va eixir a buscar-la, amb el fanal encés."], ["normal", "La menuda portava una pedra plana, amb una ratlla blanca. Com esta. Com la meua."]],
    o: [["La menuda eres tu", 3, "sorpres: Soc jo. ¶ trist: El fanal era de ma mare. ¶ content: Tota la vida buscant el que perden els altres… i ella em buscava a mi."], ["[Fer-li una abraçada]", 3, "trist: La menuda soc jo. El fanal era de ma mare. ¶ content: No em soltes encara. ¶ content: …Ara. Ja pots."]] },
  { comic: "fiona" },
  { lin: [["content", "És el fanal de ma mare, i ja no me l'he d'endur a cap lloc. Ací dalt el veu tothom! Fins i tot qui no sap que s'ha perdut!"], ["riu", "I a mi me n'ha fet un Tòfol, igualet! Diu que és per no sentir-me plorar a fosques!"], ["normal", "La llum crida coses, saps? Cada dia n'arriba una. Te la guarde al mirador."]] },
] });

TD_MISSIONS.set.push({ cor: 15, nom: "Fins a cent", cal: { ona: 10 }, passos: [
  { lin: [["normal", "He mirat el mapa. La llumeta. Hui l'he mirada i no m'he posat a comptar."], ["preocupat", "Crec que ja puc. Però no vull anar-hi sol."], ["content", "He fet una llista del que he de dir. És molt curta. Diu «hola»."]],
    o: [["És una bona llista", 3, "content: És la millor que tinc. L'he provada amb la porta."], ["Anem amb tu", 3, "sorpres: Tots dos? ¶ content: Ho apunte! …No. No cal apuntar-ho."]] },
  { junts: "normal: Els dos, eh? Que açò no es pot mirar a trossos." },
  { comic: "fiset" },
] });

TD_MISSIONS.filo.push({ cor: 15, nom: "L'últim cabdell", cal: { tofol: 10, ona: 10, set: 10 }, passos: [
  { lin: [["normal", "Vine, rei. Seu. M'has d'ajudar a gastar açò."], ["compta", "És el cabdell roig. L'últim. El guardava per a una cosa bona, i he estat tant de temps guardant-lo que ja no sé quina era."], ["content", "Doncs ja està. La cosa bona era que vinguéreu a sopar."]],
    o: [["Per a qui és?", 3, "content: Per a qui tinga fred. ¶ normal: Sempre és per a qui tinga fred, fill."], ["No tenim pressa", 3, "sorpres: Mira quina frase més bonica. ¶ content: No. Hui no en tenim gens."]] },
  { joc: "cabdell", abans: "content: A poc a poc. Hui no es pot fer mal." },
  { lin: [["compta", "Un, dos, tres… …Per on anava? És igual. Hi som tots."], ["content", "Ala, crida'ls. Que la sopa no espera. Bé, sí que espera, però es posa trista."]] },
  { junts: "content: Hi sou els dos? Que us he posat plat." },
  { comic: "fifilo" },
] });

// el que diu quan ja és l'hora però encara falta una cosa. encs: un encàrrec a mitges; clau: el que ha de trobar l'altre; altre: que l'altre també hi arribe
const TD_MISSIO_FALTA_3 = {
  tofol: { set: "pensa: He trobat una cosa dins del rellotge i m'han entrat ganes de contar-la a tothom. ¶ normal: Set hauria de vindre. Però em fa por espantar-lo. Tu li tens la mà agafada: fes-te'n més amic." },
  ona: { filo: "normal: El fanal penja d'un cordó, i el nus no l'he vist mai enlloc. ¶ content: Filomena en sap, de nusos! Quan tingueu més confiança, li ho preguntes?" },
  set: { ona: "normal: Hi ha un lloc on vull anar. Està a la vora de l'aigua. ¶ preocupat: Si Ona i tu foreu més amics, em faria menys por.", encs: "normal: Encara tinc coses a mitges. Les he mirades al manual: van davant. ¶ content: Primer això, i després una cosa molt gran.", clau: "preocupat: Tinc un paper que fa «xxxx». És d'algú que sap de cables i de sorolls. ¶ normal: Quan ho senta, us ho diré als dos.", altre: "normal: Tinc una cosa per dir-vos. A tu i a l'altra persona. ¶ content: Que vinga també! Quan tingam tots els cors que hi caben!" },
  filo: { tofol: "normal: Tòfol encara sopa a soles, dret, al costat del banc. ¶ content: Fes-li companyia. I que segua.", ona: "normal: L'Ona riu, però encara mira la porta. ¶ content: Vés-hi més, rei.", set: "normal: El xiquet encara pregunta si pot entrar. ¶ content: Quan entre sense preguntar, avisa'm.", encs: "compta: Tenim coses a mitges, tu i jo. Una, dues… ¶ normal: No m'agrada deixar res a mitges. Primer això.", clau: "trist: Em falta un color. El roig de veres. ¶ normal: L'ha de trobar qui entén de bosc. Ja vindrà. Tot ve.", altre: "content: Què bé que estem. ¶ normal: Però falta una cadira. Porta'm l'altra persona, i que vinga amb fam." },
};

Object.assign(TD_OBJECTES, {
  trapa: { de: "tofol", sala: "forestal", nom: "Una trapa davall de l'herba", trobat: "🕰️ Davall hi ha un taller sencer. Torna amb Tòfol", dibuix: () => '<ellipse cy="2" rx="66" ry="21" fill="#1c3a1c"/><ellipse cy="-2" rx="58" ry="17" fill="#6a4a2a"/><path d="M-57 -2H57M-46 -12H46M-46 8H46" stroke="#4a3018" stroke-width="3"/><ellipse cy="-2" rx="58" ry="17" fill="none" stroke="#d9a441" stroke-width="4"/><path d="M-10 0a10 6 0 1 0 20 0a10 6 0 1 0 -20 0" fill="none" stroke="#ffe08a" stroke-width="4"/><path d="M-62 6q-8 -16 -2 -24M-54 12q-4 -14 4 -22M60 6q8 -14 2 -24M50 13q8 -10 4 -22" stroke="#6fb552" stroke-width="5" fill="none" stroke-linecap="round"/>' },
});
Object.assign(TD_OBJ_LLOC, { trapa: [806, 705, 0.9] });

// ---------------------------------------------------------------- el que queda a les sales (tdNpcCasa ho posa darrere)
// el rellotge del planeta: la corona del sol, amb l'hora de veres. L'agulla va per CSS des de l'hora d'ara
function tdRellotgePlaneta() {
  const d = new Date(), m = d.getMinutes() + d.getSeconds() / 60, h = (d.getHours() % 12) + m / 60;
  return `<g transform="translate(800 330)"><circle r="233" fill="none" stroke="#fff4d8" stroke-width="30"/><circle r="250" fill="none" stroke="#4a2f12" stroke-width="5"/><circle r="216" fill="none" stroke="#4a2f12" stroke-width="5"/>${Array.from({ length: 60 }, (_, i) => `<path transform="rotate(${i * 6})" d="M0 -${i % 5 ? 226 : 221}V-245" stroke="#4a2f12" stroke-width="${i % 15 ? i % 5 ? 2 : 7 : 13}"/>`).join("")}
    <g transform="rotate(${(m * 6).toFixed(1)})"><g class="ms-pla m"><path d="M-9 -200L0 -256L9 -200Z" fill="#3f8a7a" stroke="#1f3f38" stroke-width="3"/><circle cy="-256" r="8" fill="#7dffd0" stroke="#1f3f38" stroke-width="3"/></g></g><g transform="rotate(${(h * 30).toFixed(1)})"><g class="ms-pla h"><path d="M-20 -196L0 -262L20 -196Z" fill="#e8402f" stroke="#5a1410" stroke-width="4" stroke-linejoin="round"/></g></g></g>`;
}
const tdHoraDiu = () => new Date().toLocaleTimeString("ca", { hour: "2-digit", minute: "2-digit" });
// el fanal, penjat dalt del finestral del mirador
const TD_FANAL = `<path d="M0 -44V-20" stroke="#e8d8b8" stroke-width="5"/><path d="M-16 -8Q0 -34 16 -8" stroke="#5a7aa8" stroke-width="6" fill="none"/><path d="M-22 -8H22L18 2H-18Z" fill="#5a7aa8"/><path d="M-17 2H17V44H-17Z" fill="#c9a0ff"/><path d="M-8 8H8V38H-8Z" fill="#fff"/><path d="M-17 2V44M17 2V44" stroke="#40588a" stroke-width="5"/><path d="M-23 44H23V54H-23Z" fill="#5a7aa8"/>`;
const tdFarSala = () => `<g transform="translate(800 128)"><circle cy="24" r="170" fill="#d8b8ff" opacity="0.1"/><g opacity="0.24"><circle cy="24" r="96" fill="#e8d0ff" class="${tdFarTe() ? "ms-far" : ""}"/></g><g transform="scale(1.5)">${TD_FANAL}</g></g>`;
// el lloc de Set: la pantalla del registre, amb la gorra damunt; i el de Filomena: el seu tros de banc, amb les agulles i el que va acabar
const TD_GORRA = '<path d="M-46 0Q-52 -26 -26 -34Q0 -42 26 -34Q52 -26 46 0Q0 -12 -46 0Z" fill="#3a5590"/><path d="M6 -39Q52 -34 46 0Q28 -6 8 -7Z" fill="#2a3f70"/><path d="M-44 0Q0 -14 44 0L38 9Q0 -3 -38 9Z" fill="#1c2a50"/><path d="M-10 -34H10V-20L0 -13L-10 -20Z" fill="#ffd23f"/><path d="M-4 -31H5L0 -19" stroke="#5a3a10" stroke-width="3" fill="none"/>';
const tdSetLloc = () => { const p = tdPostalNoves(); return `<ellipse cx="402" cy="692" rx="66" ry="11" fill="#000" opacity="0.35"/><path d="M392 612H412V690H392Z" fill="#59637e"/><path d="M360 684H444V694H360Z" fill="#3a4460"/><path d="M332 506H472V616H332Z" fill="#8a96b0"/><path d="M450 506H472V616H332V604H450Z" fill="#59637e"/><path d="M344 518H460V602H344Z" fill="#0b1630"/><path d="M356 538H410M356 554H436M356 570H398" stroke="#7ff6ff" stroke-width="5" stroke-linecap="round"/><path class="cm-beat" d="M356 586h12" stroke="#7ff6ff" stroke-width="5"/><g transform="translate(402 508)">${TD_GORRA}</g>
  ${[[312, 640, -9, "#8fc8e8"], [494, 632, 7, "#ffc89a"]].slice(0, Math.min(2, tdPostals().length)).map(([x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-27 -18H27V18H-27Z" fill="#fff8e6" stroke="#8a7a5c" stroke-width="2"/><path d="M-23 -14H8V14H-23Z" fill="${c}"/><path d="M13 -13h10v11h-10Z" fill="#e8604a"/></g>`).join("")}${p ? '<g transform="translate(478 470)"><g class="npc-sura"><circle r="18" fill="#ffc23f" stroke="#2a1b0c" stroke-width="3"/><path d="M-9 -6H9V6H-9ZM-9 -6L0 2L9 -6" fill="#fff8e6" stroke="#2a1b0c" stroke-width="2"/></g></g>' : ""}`; };
const TD_BUFANDA = '<path d="M-34 -66Q-2 -52 38 -66L44 -18Q46 14 34 32L20 30Q28 6 24 -26Q-4 -36 -32 -26Z" fill="#c9302a"/><path d="M-30 -52Q0 -40 38 -53M-30 -39Q0 -28 40 -40M30 -14L43 -16M29 2L44 2M25 18L40 19" stroke="#ff8a7a" stroke-width="4" fill="none"/><path d="M20 30l-3 10M27 31v11M34 32l4 10" stroke="#c9302a" stroke-width="4" stroke-linecap="round"/>';
const TD_AGULLES = '<path d="M-30 10L26 -30M-24 -32L30 12" stroke="#e8d0a0" stroke-width="6" stroke-linecap="round"/><circle cx="28" cy="-32" r="6" fill="#3f8a7a"/><circle cx="-26" cy="-34" r="6" fill="#3f8a7a"/>';
const tdFiloLloc = () => `<g transform="translate(396 752)"><g transform="translate(-34 -8) scale(1.15)">${TD_BUFANDA}</g><g transform="translate(58 -8) scale(0.9)">${TD_AGULLES}</g></g>`;
// el racó de Filomena, al mirador: el llum de peu amb serrells, la tauleta amb el te, la manta de quadrets, la catifa, el cistell dels cabdells, i una teranyina
// amb els jerseis menuts estesos (tot és seu: es queda encara que ella no hi siga)
const tdFiloRaco = () => {
  const lana = (x, y, r, c, c2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * 0.8} ${y - r * 0.3}Q${x} ${y - r * 1.1} ${x + r * 0.7} ${y - r * 0.5}M${x - r * 0.9} ${y + r * 0.2}Q${x} ${y - r * 0.6} ${x + r * 0.9} ${y}M${x - r * 0.6} ${y + r * 0.7}Q${x + r * 0.2} ${y - r * 0.1} ${x + r * 0.8} ${y + r * 0.5}" stroke="${c2}" stroke-width="${(r * 0.14).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  const jers = (x, y, g, c, c2) => `<g transform="translate(${x} ${y}) rotate(${g})"><g class="gl-roba"><path d="M-13 0L-26 9L-20 21L-13 17V34H13V17L20 21L26 9L13 0Q0 8 -13 0Z" fill="${c}"/><path d="M-13 22H13M-13 29H13" stroke="${c2}" stroke-width="3" stroke-dasharray="4 3"/></g><path d="M-10 -6V4M10 -6V4" stroke="#c89a5a" stroke-width="4" stroke-linecap="round"/></g>`;
  const Q = [["#e8a83a", "#c9583a", "#fff0c8"], ["#5f9a8a", "#f0e0c0", "#c9583a"], ["#8a6ac0", "#ffd27a", "#f4e8ff"]];
  const manta = Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => { const x = 532 + c * 34, y = 676 + r * 34 + c * 7, [a, b, d] = Q[(r + c * 2) % 3]; return `<g transform="translate(${x} ${y}) skewY(12)"><path d="M0 0H34V34H0Z" fill="${a}" stroke="#4a2438" stroke-width="2.5"/><path d="M8 8H26V26H8Z" fill="${b}"/><path d="M13 13H21V21H13Z" fill="${d}"/></g>`; }).join("")).join("");
  return `<g pointer-events="none"><g transform="translate(440 822) scale(1 0.2)">${[[322, "#7a3f5c"], [296, "#e8c98a"], [262, "#3f8a7a"], [222, "#e8c98a"], [186, "#c9583a"], [140, "#e8c98a"], [98, "#7a5aa8"]].map(([r, c]) => `<circle r="${r}" fill="${c}"/>`).join("")}</g>
    ${TD_ESTACIO_SALES.banc}
    <path d="M232 452Q330 520 462 470M462 470Q560 520 662 462" stroke="#f4e6d0" stroke-width="2.6" fill="none"/>${jers(284, 486, 8, "#c9483a", "#ffd27a")}${jers(348, 500, 0, "#3f8a7a", "#e8f0d8")}${jers(412, 492, -9, "#e0a03a", "#7a3a1a")}${jers(520, 494, 8, "#5a7ac0", "#ffe0a0")}${jers(590, 494, -8, "#b05a9a", "#ffe0f0")}
    <g stroke="#f4e6d0" stroke-width="2" fill="none" opacity="0.85"><path d="M214 452L300 372M214 452L214 340M214 452L268 340M214 452L322 420M214 424Q226 420 233 424T248 424 M214 396Q236 390 247 400T282 436M214 366Q246 356 262 372T304 428"/></g>
    <g transform="translate(16 0)"><ellipse cx="222" cy="762" rx="40" ry="8" fill="#000" opacity="0.3"/><path d="M222 760V520" stroke="#8a5e20" stroke-width="9"/><path d="M219 760V520" stroke="#ffd98a" stroke-width="2.5"/><path d="M190 762Q222 744 254 762Z" fill="#8a5e20"/><circle cx="222" cy="520" r="120" fill="#ffd98a" opacity="0.13"/><circle cx="222" cy="522" r="66" fill="#ffe2a0" opacity="0.2"/><path d="M196 470H248L276 532Q222 548 168 532Z" fill="#e8a05a"/><path d="M196 470H212L196 538Q180 536 168 532Z" fill="#ffc88a"/><path d="M168 532Q222 548 276 532" stroke="#a8482f" stroke-width="5" fill="none"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${172 + i * 9.1} ${(534 + 7 * Math.sin(i / 11 * Math.PI)).toFixed(0)}v13" stroke="#c9583a" stroke-width="3.4" stroke-linecap="round"/>`).join("")}</g>
    ${manta}
    <g transform="translate(-48 0)"><ellipse cx="206" cy="858" rx="62" ry="10" fill="#000" opacity="0.32"/><path d="M172 772L160 856M240 772L252 856M206 776V862" stroke="#6a4226" stroke-width="8" stroke-linecap="round"/><ellipse cx="206" cy="770" rx="66" ry="15" fill="#6a4226"/><ellipse cx="206" cy="765" rx="66" ry="15" fill="#a87244"/><ellipse cx="206" cy="765" rx="44" ry="9.5" fill="#fff4e0"/><path d="M162 765q8 9 14 2t14 5t16 1t16 -1t14 -5t14 -2" stroke="#e8d0a8" stroke-width="2" fill="none"/>
    <path d="M222 760Q220 732 236 730H256Q272 732 270 760Q246 768 222 760Z" fill="#4a8a9a" transform="translate(-28 0)"/><path d="M242 738Q262 732 262 722" stroke="#4a8a9a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M194 740Q180 738 182 750Q184 757 194 755" stroke="#4a8a9a" stroke-width="6" fill="none"/><path d="M204 731Q218 720 232 731Z" fill="#6ab0be"/><circle cx="218" cy="722" r="4.5" fill="#ffd27a"/><path d="M200 744q18 6 40 0" stroke="#ffd27a" stroke-width="3" fill="none"/><path d="M264 712q-7 -9 0 -18t0 -18" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.5"/></g>
    <ellipse cx="672" cy="862" rx="62" ry="10" fill="#000" opacity="0.32"/>${lana(646, 806, 21, "#c9583a", "#ffb08a")}${lana(686, 800, 24, "#3f8a7a", "#a8e0d0")}${lana(664, 790, 18, "#ffd27a", "#c98a2a")}<path d="M690 806L726 744M700 808L710 740" stroke="#e8d0a0" stroke-width="6" stroke-linecap="round"/><circle cx="727" cy="742" r="6" fill="#c9583a"/><circle cx="710" cy="737" r="6" fill="#c9583a"/><path d="M616 808H728L714 860Q672 872 630 860Z" fill="#a8743f"/><path d="M620 822H724M624 836H720M628 850H716" stroke="#7a5230" stroke-width="4"/>${[636, 654, 672, 690, 708].map(x => `<path d="M${x} 812V862" stroke="#c89658" stroke-width="5"/>`).join("")}<path d="M612 804Q672 818 732 804V814Q672 828 612 814Z" fill="#d8a868"/><path d="M630 862Q590 884 566 868T520 876" stroke="#c9583a" stroke-width="4" fill="none" stroke-linecap="round"/>${lana(512, 872, 12, "#c9583a", "#ffb08a")}</g>`;
};
// (missions.js, tdNpcCasa) el que es pot tocar al lloc de qui ja no hi és
const TD_RECORDS = { set: { svg: tdSetLloc, hit: [322, 460, 170, 232], title: "La pantalla del registre" }, filo: { svg: tdFiloLloc, hit: [300, 600, 230, 180], title: "El racó de Filomena" } };
function tdFinalsSala(i) { // els canvis que es poden tocar, a cada sala
  if (i === 6 && tdNpcViu("filo") && tdMissio3("tofol")) return [{ spot: "hora", title: "El rellotge del planeta", hit: [540, 70, 520, 520], svg: tdRellotgePlaneta() }];
  if (i === 2 && tdNpcViu("ona") && tdMissio3("ona")) return [{ spot: "far", title: "El far", hit: [730, 60, 140, 170], svg: tdFarSala() }];
  return [];
}
function tdRecordObri(w) { if (w === "set") return tdRegistreOpen(); tdShipInfo({ name: "Les agulles", sci: "Al seu racó del mirador", text: [tdXarraElla("filo", "Encara fan olor de sopa. Al cap d'una hi ha cosit un fil roig, amb el teu nom."), "La bufanda està acabada. No li falta ni un punt.", "Dins hi ha un paperet: «Per a qui tinga fred.»"] });
  if (tdFusQueda("agulles") && !tdViewingOf) $("ship-info").querySelector(".td-card").insertAdjacentHTML("beforeend", '<button data-fusobri="agulles">⚗️ Fusionar pells</button>'); }

// ---------------------------------------------------------------- les postals de Set: la primera als dos dies, i després una cada quatre
const TD_POSTALS = [
  ["Hola", "Hola! He arribat. Biel té una cadira de més. Diu que la va comprar fa anys, per si de cas.", "🪑"], ["La vela", "Cada nit encenem la vela i la posem a la finestra. Jo ja he arribat, però diu que li ha agafat costum.", "🕯️"],
  ["La campana", "Ací la campana toca cada hora. Li he dit que Tòfol ho faria millor. S'ha enfadat. La campana no: Biel.", "🔔"], ["L'amagatall", "Hem jugat. M'he amagat darrere de la cortina i se'm veien els peus. Ha fet com que no em veia, durant deu minuts. Quin jugador!", "🫣"],
  ["El cactus", "Digueu-li al cactus que no l'he canviat per cap altra planta. Ací hi ha un gerani, però només som coneguts.", "🌵"], ["Cent", "Hui ha tornat a comptar fins a cent, sense que li ho demanara. Al noranta-nou m'ha mirat.", "💯"],
  ["Hivern", "Biel camina més a poc a poc. Jo també he reduït la velocitat. El manual no ho diu, però s'entén.", "🧣"], ["La foto", "Hem pintat el meu retrat. Hi ixc amb huit dits. Diu que me'n va posar de més per si en perdia.", "🖍️"],
  ["Noranta-set", "Anit es va adormir al noranta-set. He dit jo els altres tres, fluixet.", "🌙"], ["Em quede", "Em quede ací. La cadira, la porta i la vela necessiten algú que els diga hola. No estigueu tristos: està a la pàgina 1.", "🚪"],
];
const TD_POSTAL_QUAN = {}; // (les que no van per dies: índex → quan arriba. baga.js i baga-amics.js)
const tdPostals = () => { const t = tdMeu().npc.dit.idoset; return t ? TD_POSTALS.map((_, i) => i).filter(i => TD_POSTAL_QUAN[i] ? TD_POSTAL_QUAN[i]() : Date.now() - t >= (2 + i * 4) * 864e5) : []; };
const tdPostalNoves = () => tdPostals().filter(i => !tdMeu().npc.dit[`postal${i}`]).length;
function tdPostalsLlista() { // al registre
  if (!tdNpcIdo("set")) return ""; const L = tdPostals(), nova = i => !tdMeu().npc.dit[`postal${i}`]; if (!L.length) return '<h4 class="tde-enct">Postals</h4><p class="muted">Encara no n\'ha arribat cap.</p>';
  return `<h4 class="tde-enct">Postals</h4><div class="tde-postals">${[...L].reverse().map(i => `<button class="tde-postal${nova(i) ? " nova" : ""}" data-postal="${i}"><span aria-hidden="true">${TD_POSTALS[i][2]}</span><b>${TD_POSTALS[i][0]}</b>${nova(i) ? "<small>Nova</small>" : ""}</button>`).join("")}</div>`;
}
function tdPostalObri(i) {
  tdNpcFes(N => { N.dit[`postal${i}`] ||= Date.now(); }); tdSave(); const b = document.querySelector(`[data-postal="${i}"]`)?.closest(".tde-reg"); if (!b) return; const [nom, text, e] = TD_POSTALS[i];
  b.innerHTML = `<button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button><h3>📮 ${nom}</h3><div class="tde-carta"><div class="dib" aria-hidden="true">${e}</div><p>${text}</p><small>Set</small></div><button class="secondary" data-registre="1">◂ El registre</button>`; b.querySelector("[data-registre]").focus({ preventScroll: true });
}

// ---------------------------------------------------------------- el far: cada dia, una cosa trobada (no dona res: és una col·lecció)
const TD_TROBALLES = [
  ["🔑", "Una clau", "Obri alguna cosa. Això segur!"], ["🧤", "Un guant", "L'altre deu estar buscant-lo a ell."], ["🪀", "Un io-io", "Se'n va anar i encara no ha tornat. Fins ara!"], ["📕", "Un llibre sense final", "L'última pàgina la podem fer nosaltres!"], ["🎈", "Un globus", "Ha pujat tant que s'ha perdut cap amunt."], ["🥄", "Una cullera", "Tòfol diu que és seua. Tòfol diu que totes són seues."],
  ["🧩", "Una peça de trencaclosques", "És de cel. Sempre es perden les de cel."], ["🎩", "Un barret de copa", "Dins no hi ha cap conill. Ho he mirat tres vegades."], ["🪁", "Un estel", "Portava el fil i tot. Qui el va soltar encara deu estar mirant cap amunt."], ["🐚", "Una petxina", "Si te l'acostes, se sent casa."], ["🪙", "Una moneda", "Per un costat té una cara i per l'altre, també!"], ["🎲", "Un dau", "Sempre trau quatre. Per això el van llançar."],
  ["🧦", "Un calcetí", "Un. Clar que és un."], ["🪶", "Una ploma", "L'he preguntada. No és de ningú que conega."], ["🎻", "Un arc de violí", "Hi ha una cançó a mitges en algun lloc."], ["⏳", "Un rellotge d'arena", "L'arena era de la mar. Li l'he tornada."], ["🖍️", "Un color roig", "Gastat fins al final. Algú va dibuixar molts sols."], ["🔎", "Una lupa", "Estava perduda i ningú la trobava. Clar!"],
  ["🍀", "Un trèvol de quatre fulles", "Qui el va perdre deu dir que té mala sort."], ["🎟️", "Una entrada", "Fila 7. La funció encara no ha començat, diu."], ["🧸", "Un os de peluix", "Li falta un ull. Diu que ha vist coses."], ["🪈", "Una flauta", "Fa un sol so. Però és un so molt bo."], ["📷", "Una foto", "Hi ixen dos, d'esquena, mirant la mar. Se us sembla!"], ["🪨", "Una pedra plana", "Té una ratlla blanca. Esta sí que sé de qui és."],
];
const tdFarQuines = () => TD_TROBALLES.map((_, i) => i).filter(i => tdMeu().npc.dit[`far${i}`]);
const tdFarTe = () => { const d = tdMeu().npc.dit.fardia; return tdMissio3("ona") && tdFarQuines().length < TD_TROBALLES.length && !(d && tdDiaClau(new Date(d)) === tdDiaClau()); };
function tdFarObri() {
  let nova = -1; if (tdFarTe()) { nova = TD_TROBALLES.findIndex((_, i) => !tdMeu().npc.dit[`far${i}`]); const ara = Date.now(); tdNpcFes(N => { N.dit[`far${nova}`] ||= ara; N.dit.fardia = ara; }); tdSave(); }
  const T = tdFarQuines(), box = $("ship-info"), O = TD_TROBALLES[nova];
  box.innerHTML = `<div class="td-card tde-card tde-far" role="dialog" aria-label="El far"><button class="small secondary hub-card-close" data-shipinfo="close" aria-label="Tancar">✕</button><h3>🏮 El far</h3>${O ? `<div class="nou"><span aria-hidden="true">${O[0]}</span><b>${O[1]}</b><p>«${O[2]}»</p></div>` : `<p class="muted">${T.length < TD_TROBALLES.length ? "Hui ja ha arribat una cosa. Demà, una altra." : "Ja no queda res per tornar. De moment."}</p>`}<div class="lleixa">${TD_TROBALLES.map(([e, nom, t], i) => T.includes(i) ? `<button class="secondary" data-far="${i}" title="${nom}" aria-label="${nom}">${e}</button>` : '<span aria-hidden="true">·</span>').join("")}</div><p class="tde-farnom" role="status">${T.length} de ${TD_TROBALLES.length}</p></div>`;
  box.hidden = false; if (nova >= 0 && !$("ship").hidden && tdShipRoom === "sala3") document.querySelector("#ship-scene .ms-far")?.classList.remove("ms-far");
}
document.addEventListener("click", ev => {
  const b = ev.target.closest?.("[data-postal], [data-registre], [data-far], [data-farva]"); if (!b) return; const d = b.dataset;
  if (d.postal) tdPostalObri(+d.postal); else if (d.registre) tdRegistreOpen(); else if (d.farva) { tdOpenShip("sala3"); setTimeout(tdFarObri, 500); } else { const [, n, t] = TD_TROBALLES[+d.far]; b.closest(".tde-far").querySelector(".tde-farnom").textContent = `${n}. «${t}»`; }
});
// al mapa dels planetes: la llum del far, dalt de l'anell, i a la fitxa de la Glacera
// el far, al mapa: va enganxat al tros d'Ona i gira amb l'anell (.tdsp-anell), i la llum fa la volta sobre ella mateixa (Marc, 28/12). Per a anar per l'el·lipse sense
// deformar-se, es desfà el gir i l'aixafament que li dona l'anell. mig: 0, la part de darrere del planeta; 1, la de davant (es pinta a totes dues, retallat)
const tdFarMapa = mig => { if (!tdMissio3("ona")) return ""; const K = 0.072 / 0.205, R = 352 * 0.205, te = tdFarTe();
  return `<clipPath id="tdsp-fm${mig}"><rect x="-300" y="${mig ? 0 : -300}" width="600" height="300"/></clipPath><g transform="rotate(-18)"><g clip-path="url(#tdsp-fm${mig})"><g transform="scale(1 ${K.toFixed(4)})"><g class="tdsp-anell"><g transform="rotate(${(2.5 * TDE_PAS - 90).toFixed(2)}) translate(${R.toFixed(1)} 0) rotate(${(90 - 2.5 * TDE_PAS).toFixed(2)})"><g class="tdsp-desgira">
    <g transform="scale(1 ${(1 / K).toFixed(4)}) rotate(18)"><g transform="translate(0 -7) scale(1 0.42)"><g class="tdsp-feix"><path d="M0 0L-46 -15V15Z" fill="#e8d0ff" opacity="0.5"/><path d="M0 0L46 -15V15Z" fill="#e8d0ff" opacity="0.32"/></g></g><path d="M-3 0V-7H3V0Z" fill="#5a7aa8"/><g transform="translate(0 -8)"><circle r="9" fill="#d8b8ff" opacity="0.35" class="tdsp-far${te ? " te" : ""}"/><circle r="4.5" fill="#fff"/></g></g></g></g></g></g></g></g>`; };
const tdFarFitxa = () => tdMissio3("ona") ? `<p class="tdsp-on">🏮 El far fa llum${tdFarTe() ? ". Ha arribat una cosa." : "."}</p>${tdFarTe() ? '<button class="secondary" data-farva="1">🏮 Vore què és</button>' : ""}` : "";

// ---------------------------------------------------------------- després: el que diuen els que es queden
// d'algú que ja no hi és, només se'n diuen les frases pensades per a això (ido); les altres que l'anomenen, ja no ixen
const TD_ANOMENA = { set: /(?<!\p{L})Set(?!\p{L})|de llanda/u, filo: /Filomena|aranya|iaia/ };
const tdXarraVal = F => F.ido ? tdNpcIdo(F.ido) : !TD_SEN_VAN.some(w => tdNpcIdo(w) && TD_ANOMENA[w].test(F.t + (F.o || []).flat().join(" ")));
for (const [w, L] of Object.entries({
  tofol: [
    { c: [15, 15], quan: () => tdMisFetes("tofol") >= 3, t: "content: El rellotge gran avança un segon cada cent anys. ¶ pensa: Quan toque, ho arregles tu. T'he deixat l'eina al calaix." }, { c: [15, 15], quan: () => tdMisFetes("tofol") >= 3, t: "normal: Hui he dit «el meu aprenent» en veu alta. ¶ content: Estava sol. Però sonava bé." },
    { ido: "set", t: "pensa: He donat corda a la porta del moll. No en té. ¶ normal: És que abans em deia hola cada vegada que hi passava." }, { ido: "set", t: "content: Mig dit de coll. Biel se n'haurà adonat, segur. ¶ normal: Els que miren bé, se n'adonen." },
    { ido: "filo", t: "trist: Se m'han gastat els peücs pel taló. ¶ pensa: No els pense arreglar. Bé. Sí. Però a poc a poc." }, { ido: "filo", t: "normal: Hui m'he posat la jaqueta sense que ningú m'ho diguera. ¶ trist: M'ha costat." },
  ],
  ona: [
    { c: [15, 15], quan: () => tdMisFetes("ona") >= 3, t: "content: Hui ha passat una barca i ha fet tres llums! ¶ riu: Jo n'he fet quatre! He guanyat!" }, { c: [15, 15], quan: () => tdMisFetes("ona") >= 3, t: "normal: Abans dormia de costat, mirant la porta. ¶ content: Ara dorm panxa amunt. Com les llúdries de veres!" },
    { ido: "set", t: "normal: Ahir vaig fer una partida a l'amagatall jo sola. ¶ riu: Em vaig trobar de seguida! No val!" }, { ido: "set", t: "content: Està amb qui el buscava. Això no és perdre's. ¶ normal: Jo, d'això, ja en sé." },
    { ido: "filo", t: "trist: He mirat per tot. Per si de cas. ¶ normal: Però no està perduda. Quan una cosa està perduda, es nota diferent." }, { ido: "filo", t: "normal: El jersei em va un poc gran. ¶ content: Deia que ja m'hi faria. Sempre els feia amb lloc per a créixer." },
  ],
  set: [{ ido: "filo", t: "normal: He comptat els punts de la bufanda. Per ella. ¶ content: Estan tots." }, { ido: "filo", t: "preocupat: El manual no diu quant de temps s'ha d'estar trist. ¶ normal: Li he preguntat al cactus. Diu que no hi ha pressa." }, { ido: "filo", t: "content: Hui m'he posat el gorret per davall de la gorra. ¶ normal: Ningú ho sap. Tu ara sí." }],
  filo: [{ ido: "set", t: "content: El xiquet m'ha escrit. Diu que menja bé. ¶ compta: És de llanda. ¶ content: Però diu que menja bé." }, { ido: "set", t: "normal: Li vaig posar un parell de mitjons a la butxaca, a Set. ¶ content: Ja els trobarà. O no. Però hi són." },
    // senyals menuts, d'abans
    { c: [12, 15], t: "compta: Un, dos, quatre… ¶ normal: M'he deixat el tres. Ja vindrà, si vol." }, { c: [13, 15], t: "compta: Quants en portava? ¶ normal: Molts. ¶ content: Amb «molts» també es pot fer una mànega." }, { c: [13, 15], t: "normal: Hui he fet la sesta abans de dinar. I després, també. ¶ content: No poses eixa cara. És de tant bé que s'hi està, ací." },
    { c: [14, 15], t: "normal: T'he ensenyat a remuntar un punt? ¶ content: Sí? Doncs t'ho torne a ensenyar. Per si un dia no em ve a mà." }],
})) TD_XARRA[w].normal.push(...L);
