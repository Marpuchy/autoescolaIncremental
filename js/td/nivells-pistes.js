// ===== ESTUDI: LES NOTES DELS NIVELLS 2 A 7 (26/12) =====
// Cada nota: l'endevinalla (frase), una segona pista amagada dins del dibuix i dues ajudes (mes). La fitxa és una Pista (js/td/nivells.js).
// val(ids, B): les criatures posades i el combat, amb el que han anat apuntant els seguiments de «pistes» (B.pis: ràpid, quietes, noves, nit).
const TDN_T = (x, y, s, t, c = "#4a3520", ex = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${c}" ${ex}>${t}</text>`;
const TDN_L = (d, c = "#6a4a2c", w = 4, ex = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const TDN_F = (d, f, ex = "") => `<path d="${d}" fill="${f}" ${ex}/>`;
const TDN_ROB = (x, y, k, gorra) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-26" y="-22" width="52" height="42" rx="9" fill="#7a96b8" stroke="#33445a" stroke-width="3"/><rect x="-18" y="-12" width="36" height="17" rx="5" fill="#16202e"/><circle cx="-8" cy="-4" r="4" fill="#6af0ff"/><circle cx="8" cy="-4" r="4" fill="#6af0ff"/>${gorra ? '<path d="M-31 -20Q-30 -44 0 -44T31 -20Z" fill="#24365a"/><path d="M-36 -19H36" stroke="#16202e" stroke-width="7" stroke-linecap="round"/><path d="M0 -40l7 4v7l-7 6l-7 -6v-7Z" fill="#ffd24a"/>' : ""}</g>`;
const tdnRar = (ids, L) => ids.every(id => L.includes(TD_DEFENDERS[id].rar));
// La Deixalleria del Parc: els quatre buits on plantava (els de la vora de fora). (30/12, Alba) Abans eren «els 4 més lluny del camí», però 11 dels 15 estan a la
// mateixa distància, i el plànol de la nota no era el mapa: no es podia deduir. Ara la nota ensenya el mapa de veres, girat com es veu en este dispositiu.
const TDN_VORA = [6, 7, 10, 13];
function tdnPlanol(mon, bons, onada) {
  const W = TD_WORLDS.find(w => w.id === mon), dret = innerWidth < innerHeight * 0.9, V = W.view, vx = dret ? Math.min(...W.slots.map(p => p[0])) - 110 : V[0], vy = V[1], vw = V[0] + V[2] - vx, vh = V[3], /* (dret, sense el tros d'entrada, on no hi ha buits: es veu més gran) */ S = (x, y) => dret ? [900 - y, x] : [x, y], [ax, ay] = S(vx, dret ? vy + vh : vy), w = dret ? vh : vw, h = dret ? vw : vh, k = Math.min(284 / w, (dret ? 192 : 176) / h);
  const L = (c, g) => W.paths.map(p => `<path d="M${p.map(q => S(...q).join(" ")).join("L")}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linejoin="round"/>`).join(""), P = ([x, y], i) => { const [a, b] = S(x, y); return bons.includes(i) ? `<circle cx="${a}" cy="${b}" r="46" fill="#3f8a4a" stroke="#1f4a2a" stroke-width="12"/><path d="M${a} ${b + 22}V${b - 8}M${a} ${b}Q${a - 26} ${b - 4} ${a - 24} ${b - 26}Q${a - 2} ${b - 24} ${a} ${b}Q${a + 26} ${b - 4} ${a + 24} ${b - 26}Q${a + 2} ${b - 24} ${a} ${b}" fill="#d8f0b0" stroke="#d8f0b0" stroke-width="7"/>` : `<circle cx="${a}" cy="${b}" r="32" fill="none" stroke="#8a9a78" stroke-width="9" stroke-dasharray="20 14"/>`; };
  const [cx, cy] = S(...W.crystal), X = 160 - w * k / 2, Y = 100 - h * k / 2;
  return `<svg x="${X}" y="${Y}" width="${w * k}" height="${h * k}" viewBox="${ax} ${ay} ${w} ${h}"><rect x="${ax}" y="${ay}" width="${w}" height="${h}" fill="#dfe6d0"/>${L("#9a8a68", 112)}${L("#c8b890", 84)}${W.slots.map(P).join("")}<ellipse cx="${cx}" cy="${cy}" rx="44" ry="66" fill="#4ad07a" stroke="#1f6a3a" stroke-width="12"/></svg><rect x="${dret ? 252 : 24}" y="${dret ? 160 : 158}" width="36" height="22" rx="3" fill="#9a8a68"/>${TDN_T(dret ? 270 : 42, dret ? 176 : 174, 15, onada, "#fff")}`;
}
Object.assign(TD_NIVELLS, {
  2: { pista: [
    { mon: 5, onada: 15, clau: "Compta quantes n'hi ha d'iguals.",
        sol: "Acaba l'onada 15, o una de després, amb 2 de cada criatura que hages posat, justes. Si d'una només te'n deixa posar una, no la uses.", val: ids => ids.length > 0 && ids.every(id => ids.filter(q => q === id).length === 2), frase: "Una màquina només recorda el que passa dues vegades.",
      mes: ["És al Servidor Abissal. Si hi poses una cosa, posa'n una altra igual.", "Dues de cada criatura, ni una ni tres, fins al número de la pantalla."],
      // cada figura de la targeta perforada ix dues vegades; la pantalla marca 15
      dibuix: () => `<rect x="70" y="14" width="180" height="132" rx="10" fill="#8a94a4"/><rect x="82" y="26" width="156" height="78" rx="5" fill="#e9dcc0"/>${[[104, 48], [152, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#a8432f"/>`).join("")}${[[140, 46], [212, 82]].map(([x, y]) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" fill="#2f6a5a"/>`).join("")}${[[178, 48], [106, 84]].map(([x, y]) => TDN_F(`M${x} ${y - 12}L${x + 12} ${y + 10}H${x - 12}Z`, "#4a559a")).join("")}${[[214, 46], [180, 84]].map(([x, y]) => TDN_L(`M${x - 9} ${y - 9}l18 18m0 -18l-18 18`, "#b5782a", 6)).join("")}
        <rect x="136" y="112" width="48" height="26" rx="4" fill="#16202e"/>${TDN_T(160, 131, 18, "15", "#7dffb0")}<path d="M96 146V178M224 146V178M70 180H250" stroke="#6a4a2c" stroke-width="8" stroke-linecap="round"/>` },
    { mon: 105, onada: 15, clau: "Mira els botons de la velocitat.",
        sol: "Juga a ×1 des que entres fins que acabes l'onada 15. Si acceleres una sola vegada, ix del combat i torna a entrar.", val: (ids, B) => ids.length > 0 && !B.pis.rapid, frase: "Els anells es fan a poc a poc. Els rellotges també.",
      mes: ["És al Cor del Bosc. No és què hi poses: és la pressa que portes.", "No corregues. Ni una vegada. A ×1 des del principi fins al número de la soca."],
      // la soca, amb busques de rellotge i el 15; el número de pàgina, avall a la dreta, diu «×1»
      dibuix: () => `<ellipse cx="150" cy="98" rx="104" ry="78" fill="#8a5f34"/><ellipse cx="150" cy="98" rx="94" ry="69" fill="#d8ac74"/>${[78, 62, 47, 33, 20].map(a => `<ellipse cx="150" cy="98" rx="${a}" ry="${a * 0.74}" fill="none" stroke="#a87844" stroke-width="3.4"/>`).join("")}${TDN_L("M150 98V52M150 98L182 112", "#4a3520", 6)}<circle cx="150" cy="98" r="6" fill="#4a3520"/>${TDN_T(150, 160, 17, "15")}${TDN_T(298, 194, 13, "×1", "#a08860")}` },
  ] },
  3: { pista: [
    { mon: 203, onada: 15, clau: "Algunes criatures fan llum. Ací sobren.",
        sol: () => `Acaba l'onada 15, o una de després, sense cap criatura que faça llum: ${Object.values(TD_DEFENDERS).filter(d => d.mode === "abi" && d.light).map(d => d.name).join(", ")}.`, val: ids => ids.length > 0 && ids.every(id => !TD_DEFENDERS[id].light), frase: "Ací baix les coses no es busquen amb llum. S'apaga i s'escolta.",
      mes: ["A la Fosa fosca! Jo hi vaig sempre amb el fanal apagat, tu també pots!", "Cap criatura que faça llum. Ni una! Fins als quinze metres que diu la corda."],
      // la corda marca 15; els punts i ratlles de la vora són Morse: F O S C A
      dibuix: () => `<rect x="14" y="12" width="292" height="176" rx="8" fill="#0e2c3c"/>${TDN_L("M160 12V96", "#c9b48a", 4)}<path d="M146 96H174L170 128H150Z" fill="#5a4a30"/><rect x="150" y="104" width="20" height="17" fill="#1a2c34"/><path d="M152 92Q160 82 168 92" stroke="#5a4a30" stroke-width="4" fill="none"/>${[36, 58, 82].map((r, i) => `<circle cx="160" cy="114" r="${r}" fill="none" stroke="#7fd8e8" stroke-width="3" opacity="${0.6 - i * 0.16}"/>`).join("")}<rect x="172" y="44" width="34" height="22" rx="3" fill="#e9dcc0"/>${TDN_T(189, 61, 16, "15")}
        <g stroke="#9ab8b8" stroke-width="3.6" stroke-linecap="round">${(() => { let x = 34, s = ""; for (const l of ["..-.", "---", "...", "-.-.", ".-"]) { for (const c of l) { s += `<path d="M${x} 177h${c === "." ? 0.1 : 9}"/>`; x += c === "." ? 8 : 17; } x += 14; } return s; })()}</g>` },
    { mon: 303, onada: 6, clau: "Compta en quina onada poses cada criatura nova.",
        sol: "Posa una criatura que encara no hages posat en cada onada, 6 onades seguides. Val a partir de la 6.", val: (ids, B) => B.pis.noves >= 6, frase: "Una fulla cada dia, i el dia sis, un bosc!",
      mes: ["A la Fosa de la Marea Negra! No ho poses tot el primer dia, que no li dones temps a créixer!", "Una criatura que encara no hages posat, cada onada. Sis onades seguides, sense botar-te'n cap!"],
      // sis mates en fila: la primera té una fulla; la sisena, sis
      dibuix: () => `<path d="M12 172Q90 158 160 170T308 168V192H12Z" fill="#c0a878"/>${Array.from({ length: 6 }, (_, i) => { const x = 40 + i * 48, h = 24 + i * 20; return TDN_L(`M${x} 170Q${x - 8} ${170 - h / 2} ${x} ${170 - h}`, "#2f7a4a", 5) + Array.from({ length: i + 1 }, (_, j) => { const y = 170 - h + j * (h - 8) / (i + 1), s = j % 2 ? 1 : -1; return TDN_F(`M${x} ${y}Q${x + s * 10} ${y - 12} ${x + s * 21} ${y - 3}Q${x + s * 10} ${y + 6} ${x} ${y}Z`, "#5aa85a"); }).join(""); }).join("")}` },
  ] },
  4: { pista: [
    { mon: 201, onada: 10, quan: "10 onades seguides", clau: "Quan ho tingues tot posat, les mans quietes.",
        sol: "Passa 10 onades seguides sense posar, millorar ni llevar cap criatura.", val: (ids, B) => ids.length > 0 && B.pis.quietes >= 10, frase: "Quan una corrent et porta, no toques res. Conta fins a deu.",
      mes: ["A les Corrents del Silenci! Jo quan m'hi pose, mans a la panxa i a surar!", "Deu onades seguides sense posar, ni millorar, ni llevar res. Costa, eh? A mi també!"],
      // deu marques de got, l'una damunt de l'altra, i una llúdria amb les mans a la panxa que sura
      dibuix: () => `${Array.from({ length: 10 }, (_, i) => `<circle cx="${96 + (i * 37) % 26}" cy="${88 + (i * 23) % 30}" r="${46 + i % 3}" fill="none" stroke="#a87844" stroke-width="2.6" opacity="0.5"/>`).join("")}${TDN_L("M12 160q22 -14 44 0t44 0t44 0t44 0t44 0t44 0t44 0", "#4a90b0", 5)}${TDN_L("M12 180q22 -14 44 0t44 0t44 0t44 0t44 0t44 0t44 0", "#4a90b0", 4, 'opacity="0.5"')}<path d="M170 150Q180 122 226 124T292 140Q300 152 276 156H190Q174 158 170 150Z" fill="#8a5f3e"/><circle cx="182" cy="132" r="17" fill="#8a5f3e"/><path d="M200 138Q232 128 262 142Q232 150 200 138Z" fill="#e8d0ac"/>${TDN_L("M214 128L232 138L250 128", "#6a4528", 6)}${TDN_L("M172 129h6M186 129h6", "#2a1a10", 3)}` },
    { mon: 304, onada: 15, clau: "Mira el tipus de cada criatura. Només en valen dos.",
        sol: "Acaba l'onada 15, o una de després, només amb criatures d'Aigua o de Natura.", val: ids => ids.length > 0 && ids.every(id => tdbHasEl(id, "aigua") || tdbHasEl(id, "natura")), frase: "L'aigua, amb aigua. I el que és verd, amb verd.",
      mes: ["Als Escalons de la Marea Negra! Si vols netejar, no portes foc!", "Només d'Aigua o de Natura, cap més, fins al graó quinze!"],
      // una escala amb el 15 i dues taques de tinta: una gota i una fulla
      dibuix: () => `<path d="M20 186V160H76V134H132V108H188V82H244V56H306V186Z" fill="#7a8a80"/><path d="M20 160H76V134H132V108H188V82H244V56H306" stroke="#4a5a50" stroke-width="5" fill="none"/>${TDN_T(276, 82, 20, "15", "#f4ead0")}<path d="M92 22Q122 56 118 74A27 27 0 0 1 66 74Q62 56 92 22Z" fill="#3a7ab8" opacity="0.75"/><path d="M172 20Q206 26 198 56Q186 76 160 66Q148 40 172 20ZM160 66Q174 48 182 34" fill="#4a9a4a" opacity="0.75" stroke="#2a6a3a" stroke-width="3"/>` },
  ] },
  5: { pista: [
    { mon: 404, onada: 10, clau: "Mira la raresa de les teues criatures.",
        sol: "Acaba l'onada 10, o una de després, només amb criatures comunes i rares.", val: ids => ids.length > 0 && tdnRar(ids, ["comu", "rar"]), frase: "Registre 88: amague els records on ningú no mira. Ningú mira el que no brilla.",
      mes: ["Al Desballestament! Joc: hi ha un color que ningú tria mai. Quin és?", "Les comunes i les rares! Només elles, fins a l'onada deu! Elles també volen jugar!"],
      // el registre: les inicials de les línies fan C O M U N E S
      dibuix: () => `<rect x="34" y="8" width="252" height="186" rx="4" fill="#f6eed8" stroke="#b8a070" stroke-width="3"/><path d="M66 8V194" stroke="#d87a6a" stroke-width="2"/>${["Cap visita en tot el torn.", "Onze passos fins a la porta.", "Mire per la finestra.", "Una llum s'apaga, lluny.", "No brilla res, ací.", "Escric açò.", "Set, onada 10."].map((t, i) => `<path d="M40 ${36 + i * 25}H280" stroke="#c8d4e0" stroke-width="1.6"/><text x="74" y="${32 + i * 25}" font-size="15" font-weight="700" fill="#3a4a6a">${t}</text>`).join("")}` },
    { mon: 504, onada: 10, clau: "La nota és el mapa de veres. Quatre buits hi tenen una planta.",
        sol: "Acaba l'onada 10, o una de després, amb criatures només als 4 buits que al dibuix de la nota tenen una planta. No cal omplir-los tots, però fora d'ells no n'hi pot haver cap.", val: (ids, B) => ids.length > 0 && Object.keys(B.towers).every(s => TDN_VORA.includes(+s)), frase: "Algú plantava on ningú plantaria. No ho vaig entendre. Ara tampoc.",
      mes: ["A la Deixalleria del Parc! El plànol és de veres: compara'l amb el mapa!", "Quatre llocs, els que tenen una planta al plànol. Només ahí! Fins a l'onada deu!"],
      // el mapa de veres, amb una planta en cada un dels quatre buits
      dibuix: () => tdnPlanol(504, TDN_VORA, 10) },
  ] },
  6: { pista: [
    { mon: 403, onada: 15, clau: "No mires les criatures: mira què portes posat tu.",
        sol: "Lleva't totes les peces de l'estudiant abans d'entrar i acaba l'onada 15, o una de després.", val: ids => ids.length > 0 && !td.equipped.length, frase: "El vidre només ensenya qui eres. Jo, per exemple, soc un reflex amb porra.",
      mes: ["A l'Avinguda dels Hologrames! Jo sense la gorra també soc jo. Crec.", "Lleva't tot l'equip! El del cap, el de la mà i la pell! I així fins a la porta quinze!"],
      // al reflex, Set no porta ni gorra ni placa; la porta és la 15
      dibuix: () => `<rect x="24" y="12" width="66" height="176" rx="4" fill="#8a6a44"/><circle cx="80" cy="104" r="5" fill="#ffd24a"/><rect x="40" y="34" width="34" height="22" rx="3" fill="#e9dcc0"/>${TDN_T(57, 51, 16, "15")}<rect x="196" y="12" width="104" height="176" rx="8" fill="#b08a3a"/><rect x="206" y="22" width="84" height="156" rx="4" fill="#bfe0ee"/><path d="M206 90L262 22H282L206 122Z" fill="#fff" opacity="0.45"/>${TDN_ROB(248, 110, 1.05, false)}<path d="M228 134H268L272 178H224Z" fill="#7a96b8" opacity="0.8"/>${TDN_ROB(146, 104, 1.15, true)}<path d="M122 130H170L174 188H118Z" fill="#7a96b8"/><path d="M152 144l8 4v9l-8 7l-8 -7v-9Z" fill="#ffd24a"/>` },
    { mon: 505, onada: 1, quan: "en una apagada", clau: "Les apagades venen cada 3 onades. Busca els generadors del mapa.",
        sol: "Posa totes les criatures al costat d'un generador i passa una apagada sencera (onades 3, 6, 9…) sense que se n'adorma cap.", val: (ids, B) => ids.length > 0 && !!B.pis.nit, frase: "Ordre: que no s'adorma ningú. Jo no dorm. Problema resolt.",
      mes: ["Al Parc a les Fosques! Quan s'apaga tot, qui no té endoll, s'adorm!", "Que totes estiguen al costat d'un generador quan vinga l'apagada! Totes! I que cap s'adorma fins que torne la llum!"],
      // les finestres són a fosques, menys les que tenen un generador al costat
      dibuix: () => `<rect x="16" y="10" width="288" height="180" rx="4" fill="#1c2236"/>${[[34, 54, 74], [122, 28, 78], [216, 70, 70]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${190 - y}" fill="#39415e"/>`).join("")}${[[46, 68], [78, 68], [46, 100], [78, 100], [46, 132], [134, 44], [168, 44], [134, 76], [168, 76], [134, 108], [168, 108], [230, 86], [260, 86], [230, 118]].map(([x, y]) => `<rect x="${x}" y="${y}" width="18" height="18" fill="#161b2c"/>`).join("")}${[[78, 140], [260, 138]].map(([x, y]) => `<rect x="${x}" y="${y}" width="18" height="18" fill="#ffe08a"/><rect x="${x - 6}" y="${y + 26}" width="32" height="24" rx="3" fill="#8a94a4"/>${TDN_F(`M${x + 12} ${y + 28}l-9 12h7l-4 9l11 -13h-7Z`, "#ffd24a")}`).join("")}` },
  ] },
  7: { pista: [
    { mon: 606, onada: 20, clau: "Cada u al seu món, i tots dos el mateix dia.",
        sol: "Passa l'onada 20 d'El Cor del glaciar el mateix dia que Alba passa la 20 de La Boca del glaciar.", val: () => tdAgullaPosa(), frase: "Dos agulles, un sol fil. Primer l'una i després l'altra, el mateix dia; si no, es desfà tot.",
      mes: ["Una agulla és teua i l'altra no, rei. Tu, a baix, al Cor del glaciar, on tot és gel.", "Vint punts tu al Cor del glaciar i, el mateix dia, vint l'altra a la Boca. I després, a sopar."],
      dibuix: () => TDN_AGULLES() },
    { mon: 706, onada: 20, clau: "Cada u al seu món, i tots dos el mateix dia.",
        sol: "Passa l'onada 20 de La Boca del glaciar el mateix dia que Marc passa la 20 d'El Cor del glaciar.", val: () => tdAgullaPosa(), frase: "Dos agulles, un sol fil. Primer l'una i després l'altra, el mateix dia; si no, es desfà tot.",
      mes: ["Una agulla és teua i l'altra no, filla. Tu, a fora, a la Boca del glaciar, on hi ha els pins.", "Vint punts tu a la Boca i, el mateix dia, vint l'altre al Cor del glaciar. I després, a sopar."],
      dibuix: () => TDN_AGULLES() },
  ] },
});
// les dues agulles: el mànec de l'esquerra és una mina de gel, amb un punt fet; el de la dreta, un pi, amb dos. L'etiqueta del cabdell diu 20
const TDN_AGULLES = () => `<path d="M96 168Q160 100 224 168" stroke="#c9483a" stroke-width="5" fill="none"/>${TDN_L("M70 34L214 176", "#c8ccd4", 8)}${TDN_L("M250 34L106 176", "#c8ccd4", 8)}<path d="M70 34L52 40L44 22L60 6L80 14L84 28Z" fill="#8fd8f0" stroke="#4a90b0" stroke-width="3" stroke-linejoin="round"/><path d="M250 38V28M250 -2L268 20H260L272 34H228L240 20H232Z" fill="#3f8a5a" stroke="#2a5a3a" stroke-width="3" stroke-linejoin="round" transform="translate(4 4)"/>${[[104, 68], [218, 66], [202, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#c9483a" stroke-width="5"/>`).join("")}<circle cx="160" cy="166" r="27" fill="#c9483a"/><path d="M138 156Q160 138 182 158M136 168Q160 150 185 170M144 182Q164 164 180 180" stroke="#e8806a" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="186" y="166" width="36" height="22" rx="3" fill="#e9dcc0"/>${TDN_T(204, 183, 16, "20")}`;
// La setena la feu entre els dos: cada u apunta el dia que passa l'onada 20 al seu món i, si l'altre l'ha passada el mateix dia, s'obri als dos
const tdAvuiDia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tdAgullaAltre = () => String(tdShareOther?.data?.estacio?.niv?.[7]?.dia || "");
function tdAgullaPosa() { const v = tdNiv(7), avui = tdAvuiDia(); if (v.dia !== avui) { v.dia = avui; tdSave(); if (tdAgullaAltre() !== avui) toast(`🧶 La teua agulla ja està. Falta la de ${tdShareOn() ? tdShareOtherName() : "l'altra persona"}, hui mateix`, "good"); } return !!v.dia && v.dia === tdAgullaAltre(); }
function tdAgullaMira() { if (tdViewingOf || tdNivellEstat(7) !== "pista") return; const d = td.estacio.niv[7]?.dia; if (d && d === tdAgullaAltre()) tdNivellObri(7); } // (en llegir la partida de l'altre: js/td/share.js)

Object.assign(TD_AJUDA, {
  ona: { encara: [["riu", "Ja vols que t'ho diga? Però si ni t'has mullat!"], ["content", "Prova-ho primer! I mira el paper de prop, que a vegades hi ha coses surant per les vores."]],
    si: [["pensa", "Uf, tu ja portes estona buscant, eh? Vine, que jo ja he baixat ahí…"]],
    tot: [["riu", "No en sé més, de veres! Bé, sé moltes coses, però d'esta no!"]] },
  set: { encara: [["enfadat", "No val! Encara no has buscat! Primer es busca i després es pregunten coses!"], ["content", "Una pista gratis: el dibuix també juga."]],
    si: [["content", "Val. T'has guanyat una pista. Escolta bé, que només la dic… tantes vegades com vulgues."]],
    tot: [["preocupat", "Ja t'he dit totes les que tenia. Si te'n dic una altra, guanyes tu i no val."]] },
  filo: { encara: [["compta", "Un, dos, tres… Encara no has començat i ja vols acabar?"], ["normal", "Mira-la bé. El que importa sempre està al mànec, rei."]],
    si: [["preocupat", "Ai, que t'hi estàs deixant els ulls. Seu, seu, que t'ho dic."]],
    tot: [["content", "Ja t'ho he dit tot, fill. Ara et toca a tu. Bé, a vosaltres."]] },
});
