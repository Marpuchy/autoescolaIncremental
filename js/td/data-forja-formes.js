// ===== PLANETA 5: LA FORJA · les Matrícules de la Glacera que t'hi emportes: les cinc fases (29/12, triades per Marc) =====
// Com TD_MH_GLAC_DATA (data.js): el nom i els elements de la forma final, la descripció de cada fase (0-4) i el que canvia. fase: el que canvia a la 2 o a la 3.
// Dibuixos: art/35-forja-formes.js (tdMhForja) · el que fan: battle/38-forja-formes.js · moviment: td/33-forja-formes.css · la Gemma: cerimonia-forja-formes.js
// nocalor (Marc): només les de tipus magma aguanten el Calor de la Forja
const TD_MH_PHASES_FORJA = [
  { name: "Fosa", color: "#8a7a80", bolt: ["#8a7a80", "#f2eaea", "#c8b8b8"] }, { name: "Eixuta", color: "#b88a6a", bolt: ["#b88a6a", "#fff0e0", "#e0c0a0"] },
  { name: "Calenta", color: "#e08a4a", bolt: ["#e08a4a", "#fff0e0", "#ffc890"] }, { name: "Roent", color: "#ff7a2e", bolt: ["#ff7a2e", "#fff3e0", "#ffe27a"] },
  { name: "Del nucli", color: "#ffb03a", bolt: ["#ff5a1e", "#fff3c0", "#ffe27a"] }].map((m, i) => ({ ...TD_MH_PHASES[i], ...m }));
const TD_MH_FORJA_DATA = !tdForjaOn() ? {} : {
  guineuaurora: { name: "Kitsune", el: "foc", el2: "arca", phase4: { dmg: 62, petals: ["#ff5a1e", "#ffb03a", "#ffe27a"], special: { every: 6, type: "noufocs", n: 9, mult: 0.6, dps: 0.35, dur: 3, rosa: 1.4, slow: 0.35, slowDur: 3 } }, desc: [
    "Ha arribat a la Forja damunt d'un bassal: el seu iceberg. Li queden tres cues, i mullades. Només llança una espurna fluixa, com qualsevol comuna.",
    "S'ha eixugat damunt d'una roca i li ha crescut una cua que no és d'aurora: és de foc. Fa més mal, però encara dispara a una sola.",
    "Ja en té tres. Li han eixit les marques roges a la cara i torna a dibuixar pètals de la rosa polar.",
    "Set cues de foc i un collar amb una campaneta que ningú li ha posat. Torna la rosa sencera.",
    "Del nucli (imbuïda amb la Gemma del nucli): al Japó, una guineu guanya una cua cada cent anys. Esta en té nou. Foc i arcà: els pètals de sempre, ara de flama i, cada 6 tirs, a més de la rosa sencera, nou focs que perseguixen les nou més avançades, estiguen on estiguen (×0,6), i les deixen cremant 3 s."] },
  llopgel: { name: "Cèrber", el: "magma", el2: "fisic", phase4: { dmg: 28, nocalor: true, branques: { len: 330, speed: 360, fall: 0.74, merge: 0.6, side: 0.25, radius: 95, cub: "#ffb03a", slow: 0.25, slowDur: 2.5, dps: 0.2, dur: 3, vuln: 0.2, vulnDur: 3 }, special: { every: 5, type: "rebase3", len: 900, mult: 1.25 } }, desc: [
    "Ha arribat a la Forja regalimant. El commit congelat del pit s'està fonent. Només mossega fluix, com qualsevol comuna.",
    "El gel que quedava s'ha fet pedra al seu voltant. Ara mira de cara. Fa més mal, però encara ataca una sola.",
    "Li ha eixit un segon cap. Diu que és una branca. Tornen les branques i el merge.",
    "Tres caps, i cap conflicte. El commit s'ha descongelat i crema. Torna el rebase.",
    "Del nucli (imbuït amb la Gemma del nucli): el gos que guarda la porta del món de baix, amb un cap per branca. Magma i físic: tres branques en lloc de dues. La verda les frena un 25 %, la taronja les crema i la lila fa que reben un 20 % més de mal. El merge torna el 60 % de tot. És de magma: el Calor no el para."] },
  canorails: { name: "Canó de plasma", el: "electric", el2: "foc", phase4: { dmg: 115, rail: { w: 26, clavilla: 0, col: "#b06aff", foc: { dur: 4, dps: 0.35 } }, special: { every: 4, type: "bolaplasma", mult: 1.7, radius: 125, dur: 3, cada: 0.5, k: 0.35 } }, desc: [
    "Ha arribat a la Forja amb els raïls torçuts i les bobines plenes d'aigua. Només dispara una espurna, com qualsevol comuna.",
    "Els raïls s'han redreçat i la base és nova, de ferro d'ací. Fa més mal, però encara dispara a una sola.",
    "Els raïls s'han obert com una pinça. Entre les puntes encara no hi ha res. Torna el raig que creua el mapa.",
    "Ara sí: una bola menuda de plasma que cap dels dos raïls s'atrevix a tocar. Torna la sobrecàrrega.",
    "Del nucli (imbuït amb la Gemma del nucli): una estrella tancada en un anell d'imants, que és com es vol fer l'energia del futur. Elèctric i foc: el raig de sempre, que ara deixa el camí cremant 4 s per on el creua. Cada 4 tirs, el raig gran (×1,7) i, on pega, una bola de plasma que s'hi queda 3 s fent mal."] },
  granarxivera: { name: "Mestra dels segells", el: "foc", el2: "arca", phase4: { dmg: 68, segell: { dur: 5, radius: 80, mult: 0.8 }, special: { every: 6, type: "segellat", n: 7, mult: 0.7 } }, desc: [
    "Ha arribat a la Forja amb les fitxes xopes i les puntes socarrades. Només en llança una, i en blanc, com qualsevol comuna.",
    "Ha mudat les plomes blanques per unes de color de sutge. Fa més mal, però encara llança a una sola.",
    "El paper, ací, crema: ara ho guarda tot en rotllos de pergamí. Torna a arxivar les que cauen.",
    "Cada rotllo du el seu segell de lacre, i al cap li han crescut dos ciris. Apagats. Torna l'expedient.",
    "Del nucli (imbuïda amb la Gemma del nucli): el que ella segella no ho obri ningú sense pagar-ho. Foc i arcà: cada fitxa deixa un segell que, als 5 s o quan la distracció cau, esclata (×0,8 al voltant). Cada 6 tirs en segella set de colp."] },
  drachivern: { name: "Drac de Sant Jordi", el: "foc", el2: "natura", phase4: { dmg: 54, ale: { half: 24, slow: 0.25, dur: 2, foc: true, dps: 0.3, crema: 3 }, special: { every: 6, type: "rosers", mult: 1.3, roser: { len: 260, dur: 6, slow: 0.45, dps: 0.5 } } }, desc: [
    "Ha arribat a la Forja amb una ala de menys i el gel de l'altra fent-se aigua. Només bufa un poc d'aire, com qualsevol comuna.",
    "L'escorça li ha reverdit. Encara té una ala de gel. Fa més mal, però encara bufa a una sola.",
    "Les ales ja són ales. Algú li ha clavat una llança al pit, i no se l'ha llevada. Torna l'alé.",
    "On li cau la sang, ix un roser amb els capolls tancats. Torna l'hivern, encara que ja no fa fred.",
    "Del nucli (imbuït amb la Gemma del nucli): el drac de la llegenda, contada per ell. Foc i natura: l'alé ara és de foc, i crema 3 s. Cada 6 tirs (×1,3), dues gotes de sang cauen al camí i en naixen dos rosers que, durant 6 s, punxen les que hi passen i les frenen un 45 %."] },
  erugaexp: { name: "Papallona de foc", el: "foc", el2: "natura", fase: { 2: { eruga: null }, 3: { eruga: null, special: { every: 9, type: "aletada", mult: 1.2, arrere: 80, boss: 14 } } },
    phase4: { eruga: null, dmg: 64, rate: 1, range: 250, papallona: { v: 190, alt: 62 }, pols: { radius: 80, side: 0.4, dps: 0.25, dur: 3 }, special: { every: 7, type: "aletada", mult: 2, arrere: 150, boss: 26 } }, desc: [
    "Ha arribat a la Forja amb la neu de la teulada fosa i goteres a la cabana. Només dispara la sonda, com qualsevol comuna.",
    "S'ha parat i ha començat a embolicar-se amb un fil. Les sondes de la teulada pareixen antenes. Fa més mal, però encara dispara a una sola.",
    "Un capoll. Per les finestres es veu llum, i alguna cosa es mou dins. No patrulla: espera.",
    "S'ha obert. Té les ales arrugades i encara no sap volar, però ja en fa olor el mapa sencer.",
    "Del nucli (imbuïda amb la Gemma del nucli): tota la vida arrossegant-se per la neu per a açò. Foc i natura: vola damunt del grup més gran i solta una pols que esguita i crema 3 s. Les criatures de prop del seu lloc fan un 20 % més de mal. Cada 7 tirs, un colp d'ales (×2) que les torna arrere fins a 150 (els caps, 26)."] },
  fenrir: { name: "Sköll", el: "foc", el2: "ombra", phase4: { dmg: 66, furia: 0, rastre: { per: 0.06, max: 10, oblit: 4 }, special: { every: 6, type: "cacerasol", mult: 1.2, fall: 0.8, speed: 820, at: 0.2, foc: { dur: 4, dps: 0.35 } } }, desc: [
    "Ha arribat a la Forja sense lluna i amb la cadena roent. Només mossega fluix, com qualsevol comuna.",
    "Ha trencat els grillons, que ací es fonen. Torna a tindre lluna a qui udolar. Fa més mal, però encara mossega una sola.",
    "La lluna s'ha fet roja, i el pèl, de color de brasa. Torna a devorar les que queden sense força.",
    "Ja no és una lluna. I ell ja no l'udola: la perseguix. Torna la cacera.",
    "Del nucli (imbuït amb la Gemma del nucli): Sköll, el fill de Fenrir, el llop que corre darrere del sol des que hi ha dies. Foc i ombra: cada mos seguit li dona un 6 % més de mal, fins a un 60 %. Devora les que queden per davall del 12 %. Cada 6 mossos creua el camí sencer, devora les que estan per davall del 20 % (els caps, no) i el deixa cremant 4 s."] },
  parcgel: { name: "Parc del Cretaci", el: "magma", el2: "natura", phase4: { nocalor: true, envesti: { len: 300, speed: 420, mult: 1.3, knock: 80, boss: 8 }, bram: { stun: 0.8, respir: 4 }, special: { every: 6, type: "estampida", mult: 1.5, knock: 60, boss: 8, slow: 0.45, dur: 4, len: 760 } }, desc: [
    "Ha arribat a la Forja amb la terra gelada fent-se fang. El bou i el ren s'han quedat ben quiets. Només una potada fluixa, com qualsevol comuna.",
    "El gel s'ha fos del tot. Davall hi havia terra, un llac i dos ous que ningú sabia que hi eren. Fa més mal, però encara ataca una sola.",
    "Un dels ous s'ha obert. El ren ha preferit anar-se'n. Tornen les potades.",
    "El segon ou era d'un triceratop. Encara és menut, però ja té caràcter. Torna el permagel, per costum.",
    "Del nucli (imbuït amb la Gemma del nucli): el gel guardava una cosa molt més vella que els mamuts. Magma i natura: per torns, el triceratop envist camí amunt i les torna arrere (80; els caps, 8), i el parasauròlof brama amb la cresta i les para 0,8 s. Cada 6 atacs, estampida pels dos camins: ×1,5, les espenta i les frena un 45 %. És de magma: el Calor no el para."] },
};
if (tdForjaOn() && typeof TD_A2_GEM !== "undefined") TD_A2_GEM.forja = { name: "Gemma del nucli", fill: "#5a1206", line: "#ff7a2e", in: "#ffe27a", text: "La Gemma del nucli s'ha fos amb l'arma: ja no és del nord, és de dins de la terra.", from: "Ve de la Glacera", out: "Del cor de la Forja", hint: "La gemma es fon amb l'arma que t'has endut de la Glacera. El que en surt només ho sap el foc." };
