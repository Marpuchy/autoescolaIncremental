// ===== ESTUDI: Baga amb els altres (Marc, 28/12): tres escenes i l'encàrrec de les cartes a Set =====
// Va després de baga.js, encarrecs.js, missions-3.js, jocs-estacio.js i xarrada.js. Res de nou a la partida: npc.vist (les escenes), npc.enc.cartes, npc.tria.carta1-3 (com
// acaba cada carta, 1 o 2) i npc.dit.postal<i>. Set i ella no es veuen mai: només s'escriuen (Marc). Les postals no diuen com està qui viu amb ell: poden arribar en qualsevol moment.
tdDialegs({
  bagacargols: { qui: ["tofol", "baga"], niv: 6, nom: "Els cargols amics", per: "Tòfol li deixa un lloc al taller", lin: [
    ["tofol", "enfadat", "Qui m'ha tocat els cargols? Dotze capses! Els tenia per mides!", "sorpres"],
    ["baga", "content", "Jo! Estaven molt mal posats."],
    ["tofol", "enfadat", "Mal posats? Anaven del més menut al més gran!", "normal"],
    ["baga", "pensa", "Això és per alçada. No es coneixien de res."],
    ["baga", "content", "Ara van per amics. Estos dos van junts perquè els dos estan torts.", "pensa"],
    ["tofol", "sorpres", "I en esta capsa, per què només n'hi ha un?", "normal"],
    ["baga", "normal", "Eixe vol estar sol. Però li he deixat la tapa oberta. Per si canvia d'idea.", "trist"],
    ["tofol", "pensa", "…", "curiosa"],
    ["baga", "curiosa", "Els torne a posar com abans?", "pensa"],
    ["tofol", "normal", "No toques res. Ja m'hi aclariré.", "sorpres"],
    ["tofol", "content", "Demà, a les nou, ací. I porta't el tamboret.", "content"],
    ["baga", "riu", "A les nou! …Quin número és, eixe?", "content"]] },
  bagaamaga: { qui: ["ona", "baga"], niv: 9, nom: "Trobada!", per: "Baga pregunta el que no s'havia atrevit a preguntar", lin: [
    ["ona", "riu", "Trobada! Darrere de la cortina! Eixien tres potes per baix!", "enfadat"],
    ["baga", "enfadat", "Sempre em trobes! Com ho fas?", "content"],
    ["ona", "content", "Pense on m'amagaria jo. I després mire un poc més avall!", "pensa"],
    ["baga", "curiosa", "Ho trobes tot?", "content"],
    ["ona", "content", "Tot! Tard o d'hora!", "pensa"],
    ["baga", "curiosa", "I a ma mare, també la pots trobar?", "sorpres"],
    ["ona", "trist", "…No. A ella no.", "preocupat"],
    ["baga", "pensa", "Perquè està molt ben amagada?", "trist"],
    ["ona", "normal", "Perquè no s'ha amagat. Se n'ha anat. Tant de bo fora el mateix.", "trist"],
    ["ona", "preocupat", "Però et diré una cosa. Quan penses, tortes el cap com ella. I quan comptes, et deixes un número, com ella.", "sorpres"],
    ["ona", "content", "Jo no la busque. I me la trobe cada dia.", "curiosa"],
    ["baga", "curiosa", "On?", "content"],
    ["ona", "content", "Ara mateix, darrere d'una cortina.", "content"],
    ["baga", "content", "…Doncs ara compte jo. Amaga't bé! Però no massa, eh?", "riu"]] },
  bagaguants: { qui: ["tofol", "ona", "baga"], niv: 12, nom: "Qui li n'ha ensenyat més", per: "Els tres junts: discutixen, i ella ja ho tenia pensat", lin: [
    ["tofol", "enfadat", "Les mans li les vaig ensenyar jo. La primera lliçó. La PRIMERA!", "normal"],
    ["ona", "riu", "I qui li va ensenyar a buscar el punt que s'escapa? Sense això no hi ha bufanda!", "normal"],
    ["tofol", "enfadat", "Sense mans no hi ha punt!", "content"],
    ["ona", "riu", "Sense punt, les mans només saluden!", "normal"],
    ["baga", "normal", "Ja heu acabat? És que se us refredaran.", "sorpres"],
    ["tofol", "sorpres", "Què se'ns refredarà?", "content"],
    ["baga", "content", "Les mans. Teniu. Guants! Un parell per a cada u.", "sorpres"],
    ["ona", "sorpres", "El meu té sis dits!", "content"],
    ["tofol", "pensa", "El meu en té quatre. I un ix per darrere.", "content"],
    ["baga", "pensa", "És que us he comptat els dits mentre discutíeu. No paràveu quiets.", "content"],
    ["ona", "riu", "M'entren! Dos dits en el mateix forat, però m'entren!", "content"],
    ["baga", "curiosa", "I qui ha guanyat?", "sorpres"],
    ["tofol", "normal", "…Ella.", "content"],
    ["ona", "content", "Ell! Clar que ell!", "sorpres"],
    ["baga", "riu", "Doncs sort que n'he fet dos parells.", "content"]] },
});

// ---------------------------------------------------------------- les cartes. T: el text ( _ : el buit); B: per a cada buit, [com ho explica ella, la paraula, les altres…]; fi: com es pot acabar
// (la postal que hi respon, segons la tria: [títol, text, dibuix], i la cara que posa en llegir-la)
const TD_CARTES = [
  { T: ["Hola, Set. Soc Baga. Visc en un _.", "Al mirador tenim un _ que mai ha vist ploure.", "Tòfol fa com que s'enfada, però és molt _."],
    B: [["Això de vímet on viu la llana. I jo.", "cistell", "calaix", "vaixell", "forn"], ["Un pal amb falda. S'obri i es tanca.", "paraigua", "fanal", "gelat", "arbre"], ["Com el pa quan l'acaben de fer.", "tendre", "redó", "salat", "alt"]],
    fi: [["Tu també t'amagues quan tens por?", ["Contra la por", "Hola, Baga! Sí que m'amagava. Ara compte. Si tens por, compta fins a cent. Quasi sempre s'acaba abans.", "🔢"], "content: Fins a cent! ¶ pensa: Jo només arribe a sis. Hauré d'aprendre'n més."], ["Quants «hola» dius en un dia?", ["Quaranta-huit", "Hola, Baga! Ahir en vaig dir quaranta-set. Amb este, quaranta-huit. És el que millor m'ha eixit.", "👋"], "riu: El meu és el millor! De quaranta-huit! ¶ curiosa: Això és molt, no?"]] },
  { T: ["Set, tu vas conéixer ma mare.", "Diuen que comptava els punts en veu _.", "Jo dorm davall de la seua _.", "I quan faig punt, també em deixe un _."],
    B: [["Com quan parles i no vols despertar ningú.", "baixa", "roja", "llarga", "mullada"], ["Quadrada, de molts colors, i pesa com un abraç.", "manta", "taula", "finestra", "gorra"], ["Un, dos, tres, sis. Això que falta!", "número", "peuc", "botó", "berenar"]],
    fi: [["Què et deia a tu?", ["El xiquet", "Em deia «el xiquet». Soc de llanda i no he sigut xiquet mai. No la vaig corregir ni una vegada.", "🧒"], "content: A tu també t'ho deia! ¶ normal: A mi no m'ho va poder dir. Però està escrit al jersei. Per dins."], ["Com era?", ["Com una porta", "Com una porta que algú tanca a poc a poc perquè no et despertes. No en sé més, però crec que això és molt.", "🚪"], "pensa: Una porta que es tanca a poc a poc. ¶ content: Demà en tancaré una aixina. A vore com sona."]] },
  { T: ["Set, ja no em fa _ la nit.", "Si no puc dormir faig un _, i després un altre.", "I si m'equivoque, faig pas _."],
    B: [["Això que et pessiga la panxa quan està fosc.", "por", "gana", "gràcia", "cas"], ["El que ix de les agulles. Un. Ni mig ni dos.", "punt", "bot", "forat", "soroll"], ["Cap on ja has estat.", "enrere", "avant", "amunt", "curt"]],
    fi: [["Vindràs algun dia?", ["A les deu", "Ací hi ha una porta i una vela que em necessiten. Però cada nit, a les deu, diré hola cap a la vostra finestra. Digues-lo tu també.", "🕙"], "pensa: No vindrà. ¶ content: Però a les deu estarem fent el mateix. Això és quasi vindre, no?"], ["Som amics?", ["El manual", "He mirat el manual. No diu com es fa un amic. Però la pàgina 1 diu «Hola», i nosaltres ja en portem molts. Crec que ja està fet.", "💌"], "sorpres: Ja està fet! I jo sense adonar-me'n! ¶ riu: Tinc un amic de llanda!"]] },
];
const tdCartaFi = n => TD_CARTES[n].fi[tdTriaMeua(`carta${n + 1}`) === 2 ? 1 : 0]; // (com la vas acabar)
const TD_POSTAL_CARTA = TD_CARTES.map((_, n) => { const i = TD_POSTALS.push([]) - 1; TD_POSTALS[i] = { get 0() { return tdCartaFi(n)[1][0]; }, get 1() { return tdCartaFi(n)[1][1]; }, get 2() { return tdCartaFi(n)[1][2]; }, [Symbol.iterator]: () => tdCartaFi(n)[1][Symbol.iterator]() }; TD_POSTAL_QUAN[i] = () => !!tdMeu().npc.viu.baga && tdEncN("cartes") > (n + 1) * 2; return i; });
// llegir la postal, l'endemà de cada carta
const tdCartaLlig = (n, obri, tanca) => { const [, P, diu] = tdCartaFi(n); return [obri, ["curiosa", `«${P[1]}»`], ...tdXarraLin("baga", diu).map(l => [l[1], l[2]]), ...tanca]; };
TD_ENC_ON.baga = "al mirador";
TD_ENCARRECS.cartes = { nom: "Cartes a Set", cor: { baga: 7 }, passos: [
  { amb: "baga", lin: [["content", "He escrit una carta! A Set! El de la bufanda!"], ["preocupat", "Bé. Quasi. Hi ha paraules que no em sé. Sé què són, però no com es diuen."]],
    o: [["Explica-me-les i les busquem", 3, "content: Això! Jo t'ho explique i tu em dius la paraula!"], ["Posa-hi un dibuix", 2, "pensa: Ja ho he provat. ¶ normal: Volia dibuixar «hola» i m'ha eixit un peix."]] },
  { amb: "baga", joc: "carta1", abans: "content: La carta! La tinc a mitges! Falten paraules!" },
  { amb: "baga", dema: true, espera: ["preocupat: Encara no ha contestat. ¶ curiosa: Quant tarda una carta? Dos hores? Tres?", "normal: He mirat la bústia onze vegades. ¶ pensa: Demà la mire dotze."], get lin() { return tdCartaLlig(0, ["sorpres", "HA CONTESTAT! Mira! Posa el meu nom! Amb la B i tot!"], [["content", "Ara li he de contestar jo. I després ell. I això no s'acaba mai? Que bé!"]]); } },
  { amb: "baga", joc: "carta2", abans: "normal: Esta és més difícil. No per les paraules." },
  { amb: "baga", dema: true, espera: ["pensa: Li he fet una pregunta de les grosses. ¶ normal: Li'n deixe tot el dia."], get lin() { return tdCartaLlig(1, ["normal", "Ha contestat. L'he oberta a soles i després he pensat que millor amb tu."], [["normal", "Tòfol diu que les cartes es guarden. Jo la porte damunt."]]); } },
  { amb: "baga", joc: "carta3", abans: "content: L'última! Bé, l'última d'esta setmana!" },
  { amb: "baga", dema: true, espera: ["content: Hui no he mirat la bústia. ¶ riu: Mentida! Dos vegades!"], get lin() { return tdCartaLlig(2, ["riu", "Postal! Postal! Postal!"], [["normal", "Li he posat les tres al cistell, prop d'on dorm."], ["content", "Els de lluny també compten."]]); }, avis: "Baga té un amic lluny" }] };

// el joc: ella explica la paraula que li falta i tu la tries. No es pot perdre; al final, tu tries com acaba (i Set contesta a això)
function tdCartaPinta(J, n) {
  const { T, B, fi } = TD_CARTES[n], fets = [], O = B.map(b => b.slice(1).map(p => [Math.random(), p]).sort((a, c) => a[0] - c[0]).map(x => x[1])), no = new Set(); let cara = "content", acaba = null, pista = ""; J.busca = () => fets.length < B.length ? B[fets.length][1] : null;
  const MAL = [p => `«${p}»? No. Crec que no.`, p => `Si pose «${p}», es pensarà que estic malalta!`, p => `«${p}» és bonica. Me la guarde per a una altra carta.`, p => `Has dit «${p}»? Torna a escoltar-me!`], diu = t => J.diu(tdBagaParla(t));
  const pinta = () => { let k = 0; const i = fets.length, buit = () => { const q = k++; return q < i ? `<b>${fets[q]}</b>` : `<i class="${q === i ? "ara" : ""}" aria-label="${q === i ? "la paraula que falta" : "una paraula"}">${q === i ? "?" : ""}</i>`; };
    J.cos.innerHTML = `<div class="mj-carta"><div class="mj-paper">${T.map(t => `<p>${t.replace(/_/g, buit)}</p>`).join("")}${acaba === null ? "" : `<p>${fi[acaba][0]}</p><p class="firma">Baga</p>`}</div><div class="mj-qui">${tdNpcSvg("baga", cara, "30 10 180 220")}</div></div>`
      + (acaba === null ? `<p class="mj-expl">${pista}</p>` : "") + (acaba !== null ? "" : i < B.length ? `<div class="mj-instr">${O[i].map(p => `<button class="secondary" data-paraula="${p}"${no.has(p) ? " disabled" : ""}>${p}</button>`).join("")}</div>` : `<div class="mj-instr">${fi.map(([t], q) => `<button class="secondary" data-acaba="${q}">${t}</button>`).join("")}</div>`); };
  const pregunta = () => { const i = fets.length; no.clear(); cara = "pensa"; pista = tdBagaParla(i < B.length ? B[i][0] : "I com l'acabe? Tria tu!"); J.diu(""); pinta(); J.cos.querySelector(".mj-instr button")?.focus({ preventScroll: true }); };
  J.cos.onclick = ev => { const b = ev.target.closest("button"); if (!b || J.feta || b.disabled) return; const p = b.dataset.paraula;
    if (b.dataset.acaba) { acaba = +b.dataset.acaba; tdNpcFes(N => { N.tria[`carta${n + 1}`] = acaba + 1; }); cara = "riu"; pinta(); return J.guanya(tdBagaParla(["Ja està! A la bústia! Què és una bústia?", "Ja està. Esta la tire jo sola.", "Fet! Li pose un fil roig perquè no es perda!"][n])); }
    if (p === J.busca()) { fets.push(p); return pregunta(); } no.add(p); cara = "sorpres"; pinta(); diu(MAL[(no.size + fets.length) % MAL.length](p)); J.cos.querySelector(".mj-instr button:not(:disabled)")?.focus({ preventScroll: true }); };
  pregunta();
}
TD_CARTES.forEach((_, n) => { TD_MINI[`carta${n + 1}`] = { titol: ["Una carta de veres", "La segona carta", "La tercera carta"][n], rondes: 1, ajuda: "Baga t'explica la paraula que li falta. Tria la que vol dir.", pinta: J => tdCartaPinta(J, n) }; });

// ---------------------------------------------------------------- el que en diuen després
const tdVista = id => () => !!tdMeu().npc.vist[id];
TD_XARRA.tofol.normal.push({ quan: tdVista("bagacargols"), t: "pensa: Hui buscava un cargol tort. L'he trobat a la primera, al costat del seu amic. ¶ enfadat: Funciona! No li ho digues!" }, { quan: tdVista("bagacargols"), t: "normal: La capsa del cargol que volia estar sol. ¶ sorpres: Hui n'hi havia dos. ¶ content: Jo no he sigut." }, { quan: tdVista("bagaguants"), t: "enfadat: Un guant amb quatre dits i un per darrere. ¶ pensa: El de darrere va bé per a rascar-se." });
TD_XARRA.ona.normal.push({ quan: tdVista("bagaamaga"), t: "content: Hui m'ha trobat ella a mi! ¶ riu: M'havia amagat fatal. Expressament. Bé, quasi." }, { quan: tdVista("bagaguants"), t: "riu: Els guants nous no em deixen agafar res! ¶ content: M'és igual. Amb ells posats, tot el que toque és tou!" });
TD_XARRA.baga.normal.push({ quan: tdVista("bagacargols"), t: "content: A les nou he anat al taller. ¶ normal: Tòfol ja tenia el tamboret tret. ¶ riu: I jo portava el meu! Ara en tinc dos!" }, { quan: tdVista("bagaamaga"), t: "normal: Hui he comptat fins a trenta amb els ulls tancats. ¶ content: Quan els he oberts, Ona encara hi era. Molt mal amagada." }, { ido: "set", quan: () => tdEncMeu("cartes"), t: "content: He escrit a Set i no m'ha faltat ni una paraula! ¶ pensa: Bé, sí. Però l'he dibuixada i era un peix." }, { quan: () => tdEncMeu("cartes") && tdTriaMeua("carta3") === 1, t: "normal: Anit, a les deu, vaig dir hola per la finestra. ¶ content: No es va sentir res. Però algú també l'estava dient." });
