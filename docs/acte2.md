# Acte 2 · El sistema solar (primer planeta: l'Abisme)

Pla aprovat per l'usuari el 30/11/2026.

**Estat:** fase 1 feta: `td.a2`, el sistema solar per la finestra de l'habitació, el lore, la tria de la Matrícula i el diari de bord. Codi a `js/td/act2.js`. Cada òrbita està en el seu propi pla (`tilt` i `rot`, `tdOrbitAt`). **La nau** (`js/td/ship.js`, dibuix generat per `tools/nau.js` → `js/data/ship-art.js`): aparcada al mapa. Per dins, cada sala és una escena en perspectiva i s'hi passa per portes detallades: rètol del color de la sala on du; les tancades, amb franges grogues i llum roig.
  - **Control:** finestral, consola i pantalles (→ Informàtica). Porta a la sala d'estar i una de tancada.
  - **Sala d'estar:** escotilla (→ mapa), torre de la gata, la Guppy i sofà al fons amb els dos braços. La motxilla (→ Forestal) és a la sala de control, al costat de la cadira.
  - **Hivernacle:** plantes de veritat que es toquen i ensenyen una fitxa (`SHIP_PLANTS`): carrasca, pi blanc, margalló, romer, farigola, llentiscle i un tanc amb kelp gegant.
  - **Sala de trofeus:** sis vitrines, una per planeta (`slotAfter`), amb el **Cor** de cada planeta salvat (`TD_HEARTS`, `tdHeartSvg`). El de la Terra te'l confien els savis quan has superat les 100 onades dels 6 mons de la teua sala (`tdPlanetDone`), amb un missatge al correu. Fins llavors no es pot passar a l'acte 2 (ni a cap planeta següent). Portes al fons.
  - **On es torna:** en eixir d'una sala d'estudi es torna on s'havia entrat. Si ja vius a l'acte 2, per defecte és la nau (`tdGoHome`, `tdFromShip`).
- **La Matrícula que t'endus es tria en EIXIR del planeta** (a la fitxa de la Terra, «Eixir de la Terra amb…»): `td.a2.taken[planeta][sala]`. No s'exposa: a les vitrines només hi van els Cors.
- **La Invasió creuada no es veu** (ni al mapa ni als botons) fins que s'òbriga (`hidden`).

## Idea

- Els 6 mons del joc d'estudi actual són l'**acte 1**: allà s'han presentat les fusions i les evolucions.
- A l'**acte 2** es viatja per un **sistema solar**. Hi ha un menú de planetes per a canviar de món i cada planeta té 6 mons.
- **Primer planeta: l'Abisme.** L'últim serà la **Invasió creuada**: màquines que envaïxen el bosc i un fong que envaïx els ordinadors. Els del mig es decidiran més avant.
- **Personatges:** els mateixos (l'ajolot de Marc i la granoteta d'Alba).
- **Canvia:** la temàtica, la sala, els mons, les criatures i els enemics.
- **No canvia:** els camps d'estudi (alg, prg, maq, dad · mnt, pin, fau, cns), però «fusionats amb l'abisme». Els pergamins segueixen eixint **només d'estudiar**.

## Lore (el fil entre planetes)

- **L'Oblit.** Les distraccions de l'acte 1 (notificacions, procrastinació, reels…) no eren el mal de debò: eren l'avantguarda de l'**Oblit**, una força que viatja pel sistema solar menjant-se el que se sap. On passa, la gent oblida, les màquines perden les dades i els boscos perden la memòria de com créixer.
- **Per què se'n van de la Terra.** En acabar el món 6, el Tribunal / la Tempesta confessa (en el missatge final) que l'Oblit ja ha arribat a altres planetes. Cada planeta guarda un tros del **Saber**, i si els perd tots, la Terra també oblidarà.
- **La nau.** Marc i Alba hi viatgen junts. La nau té dos mòduls: el de Marc, amb la sala de control, els cables i els ordinadors, i el d'Alba, amb l'hivernacle, les mostres i el laboratori. En cada planeta, cada mòdul es transforma en la seua sala (a l'Abisme, l'estació de cables i la cúpula de kelp). Per això cada u segueix tenint la seua sala, però viatgen plegats.
- **La Matrícula ferida.** Només una criatura aguanta el salt. Arriba ferida per l'Oblit, amb una forma diferent, sense recordar la seua habilitat. Planeta a planeta va recordant qui era; per això es restaura i es tematitza.
- **Cada planeta, una cara de l'Oblit.** L'Oblit no té forma pròpia: pren la de cada planeta.
  - A l'**Abisme** és el **Silenci** (Informàtica), que es menja el senyal, i la **Marea Negra** (Forestal), que ofega la vida.
  - Els planetes del mig, cadascun amb la seua cara (per decidir).
  - A l'últim, la **Invasió creuada**, es veu el seu origen: l'Oblit enfronta la natura i la màquina, perquè les màquines oblidin per què existixen i els boscos oblidin com créixer, i es menja el que queda de les dues. Allà Marc i Alba lluiten junts: la Informàtica salva el bosc i la natura salva les màquines.
- **Com s'explica.** Amb un missatge del correu en arribar a cada planeta (el «diari de bord» de la nau), unes línies al menú del sistema solar per a cada planeta, i el bestiari, que explica de quina cara de l'Oblit ve cada enemic.

## Partida (no trencar res)

- **Tot va dins de `td`**, en un camp nou: `td.a2`. Així es guarda i puja al núvol igual, i l'acte 1 no es toca.
- **Contingut:** `a2.planet`, `a2.worlds`, `a2.owned`, `a2.team`, `a2.carry` i el que calga.
- **Claus:** no es canvien `TD_SAVE_KEY` ni cap clau de l'acte 1.
- **Ids nous:** les criatures noves porten ids nous, comprovant que no estiguen a `TD_MERGED`. Els mons de l'Abisme són els 201-206 (Informàtica) i els 301-306 (Forestal).
- **Tornar a l'acte 1:** sempre es pot, des del menú del sistema solar (l'acte 1 és «la Terra»).

## L'Abisme

**El mal**
- **Informàtica · el Silenci:** criatures de la fosa que es mengen el senyal dels cables submarins.
- **Forestal · la Marea Negra:** petroli i plàstic que es mouen sols i ofeguen el bosc de kelp i l'escull.

**Sales noves**
- **Marc:** la sala de control d'una estació de cables submarins, amb finestres a la fosa.
- **Alba:** una cúpula d'investigació enmig d'un bosc de kelp.
- Totes dues es fan amb el motor de perspectiva, com la habitació.

### Mons (una mecànica pròpia per món, que no repetix les de l'acte 1)

| # | Mecànica (proposta) | Què passa |
|---|---|---|
| 1 | **Corrents** | Trams del camí amb corrent: les distraccions hi van més ràpid o més lentes, i els projectils que hi passen es desvien. |
| 2 | **Bombolles** | Fumaroles que trauen columnes de bombolles. La distracció que hi entra puja i es queda surant uns segons; algunes criatures rebenten les bombolles i fan mal en zona. |
| 3 | **Foscor** | Tot fosc menys unes zones de bioluminescència que s'encenen i s'apaguen. Només es pot disparar al que està il·luminat. |
| 4 | **Marea** | Cada poques onades puja o baixa la marea: els buits de baix queden submergits (les criatures no aquàtiques hi van més lentes). |
| 5 | **Pressió** | Com més avança una distracció pel camí (més fons), més blindatge porta, si no la trenca una criatura «de pressió». |
| 6 | **La Fosa** | Món final: el camí baixa en espiral cap a la fosa i torna a eixir tot el que s'ha vist. Hi ha el cap gran (el Leviatan del Silenci / la Marea viva). |

Cada món porta un enemic nou temàtic i un cap amb nom amb habilitat pròpia (a les onades 30 i 50), com a l'acte 1.

### Criatures (gacha abissal)

- **Quantes:** 4 per camp (rara, èpica, llegendària i mítica), 32 en total. En 2 camps de cada sala, triats a l'atzar, la rara és comuna (decisió de l'usuari): **Informàtica**, Programació i Lògica; **Forestal**, Quadern de camp (pin) i Conservació (cns). Així continua havent-hi 4 criatures per camp.
- **Habilitats:** totes noves, cap repetida de l'acte 1. Moltes juguen amb les mecàniques dels mons, per exemple:
  - una que aprofita els corrents per a llançar més lluny;
  - una que rebenta bombolles;
  - una que fa llum en la foscor;
  - una amfíbia per a la marea;
  - una que trenca blindatges de pressió.
- **Com es fan:** se'n proposen 2-3 idees per criatura i l'usuari tria (skill `crear-defensor`), per camps i a poc a poc.

### La Matrícula d'Honor que t'emportes

- **Quina:** en entrar a l'Abisme se'n tria una de l'acte 1. Hi arriba en **fase bàsica**: amb una **forma diferent** (coberta de corall i rovell, apagada).
- **Com funciona:** fa el mateix però més fluix, **sense habilitat especial** i és **obligatòria a l'equip**: té un buit fix que no es pot traure.
- **Restauració:** cada món de l'Abisme que passes li torna alguna cosa, fins que al món 6 recupera la seua forma abissal completa:
  - **Mons 1 i 2:** dany i ritme.
  - **Mons 3 i 4:** estreles i abast.
  - **Món 5:** l'habilitat especial, ja tematitzada (versió abissal).
  - **Món 6:** la forma abissal completa, amb un dibuix nou.

### Menú del sistema solar

- **On és:** a la sala nova (un periscopi o un mapa estel·lar) i a la habitació de l'acte 1, que fa de «Terra».
- **Com és:** planetes que giren al voltant d'un sol. Els que no estan oberts ixen tapats i amb cadenat.

## Decisions per a l'Abisme (30/11)

- **Sales:** sales noves dibuixades (estació de cables de Marc, cúpula de kelp d'Alba).
- **Pergamins:** compartits entre actes.
- **Equip i criatures:** a part. A l'Abisme només hi ha les seues criatures més la Matrícula ferida.
- **Ordre de treball:** primer el món 1 jugable.
- **Modes nous:** `abi` (Abisme · Informàtica) i `abf` (Abisme · Forestal), amb `tdBase()` per a la temàtica de la sala base. Els mons són el 201 (abi) i el 301 (abf).
- **Món 1 (Corrents):**
  - **Enemics:** l'Interferència (Informàtica) i la Bossa de plàstic (Forestal).
  - **Caps a l'onada 30:** el Cable trencat (Informàtica) i la Taca d'oli (Forestal).
  - **Caps a l'onada 50:** la Murena del Silenci (Informàtica) i la Xarxa fantasma (Forestal).
- **Primers defenders (un per camp):**
  - **Hipocamp integral ∫** (alg, rara): acumula l'«àrea» i la descarrega.
  - **Coral git** (prg, comú): *branch* i *merge*.
  - **Tremolosa transistor** (maq, rara): amplifica la veïna.
  - **Estrella de mar graf** (dad, comú): el mal es propaga pel graf.
  - **Repoblació de posidònia** (mnt, rara): brots que creixen i es fan defenses.
  - **Boia del transecte** (pin, comú): cinta que anota i fa que totes peguen més.
  - **Banc de peixos** (fau, rara): més fort com més distraccions hi ha.
  - **Boia de reserva marina** (cns, comú): zona que afebleix.

## Fet: l'Abisme, món 1 (motor)
- Modes `abi`/`abf` (`TD_MODE_BASE`, `tdBase`): sales «Estació del Silenci» i «Cúpula de kelp» (de moment amb l'art de la
  Terra), equip i criatures a banda; estrelles i punts compartits amb la sala base. «Baixar a l'Abisme» (targeta del
  planeta) i el PC/motxilla de la nau quan ja s'ha arribat porten ací.
- Mons 201 (`abi`, Corrents del Silenci) i 301 (`abf`, Corrents de la Marea Negra): `currents: [[des, fins, mult]]`
  sobre el camí base (`tdbCurrentAt`, fletxes animades `tdbCurrentsArt`; blaves a favor, taronja en contra).
- Enemics: `interf` (parpelleig: 0,5 s sense rebre colps), `bossa` (corrents ×2). Caps: `cabletrencat` (espurnes
  que paren criatures), `murena` (a mitja vida es capbussa i ix 360 més avant), `tacaoli` (taques d'oli que acceleren),
  `xarxafantasma` (atrapa la criatura més pròxima). Dibuixos a `TD_ENEMY_ART`.
- La Matrícula d'Honor que t'endus va sempre al deck (`tdDeck`), ferida: meitat de mal, sense especial
- **Fases** (`tdA2Phase(mode)`, `TD_MH_PHASES`): per mons superats a la sala. 0 «Per adaptar» (al principi; com una
  comuna: `role: "single"`, sense especial, 30 % del mal) · 1 «Adaptant-se» (món 1; 55 %) · 2 «Despertada» (món 2; torna
  la seua habilitat, sense especial; 80 %) · 3 «Potenciada» (món 3; com l'original, amb especial; 100 %) · 4 «Abissal»
  (130 %, segon element, nom i especial abissals: `TD_MH_ABYSS[id].phase4`). La 4 no arriba sola: en superar el món 5
  et donen la **Gemma de l'Abisme** (`tdA2Gem`) i s'ha d'imbuir l'arma a l'altar, pestanya Fusió (`tdImbueHtml`: la
  Matrícula + ??? + la gemma, botó lila «💎 Imbuir»). La cerimònia (`tdA2Imbue`): la gemma cau dins, cada arma té el
  seu efecte (`TD_IMBUE_FX`, `.ifx-<id>`: òrbites i llamps, cinta en espiral, valves que es tanquen, ulls de bou, punxes,
  campanetes, feix de llum, kelp, bola, micorriza, ombra de manta, fum negre) i apareix la forma abissal. Queda guardat
  a `td.a2.imbued[sala]` (abi/abf).
  `tdMhApply()` posa a `TD_DEFENDERS`/`TD_ART` la forma de la fase (guarda les originals a `TD_DEF_ORIG`/`TD_ART_ORIG`)
  i les torna fora de l'Abisme; es crida en entrar a una sala, obrir un combat o el grimori, i a la demostració
  (`tddemo.html?d=…&w=fase`). `tdWoundOf(id)` dona la fase (o null). Dibuixos a mà de les 5 fases: `TD_MH_FORMS` (art/);
  si una Matrícula encara no en té, es fan servir filtres (`ph-generic`).
  Transició suau: de fase en fase el dibuix gira cap al rombe abissal (0°, 9°, 20°, 33°, 45°) i els colors van del gris
  verdós al lila (algues → tentacles, aletes i esquer a la 3). El raig també (`TD_MH_PHASES[].bolt`), i el col·lapse de la 3 ja és del lila de l'abissal però només amb l'abast (`tdbAbyssCollapse(..., lite)`, esclat
  `abyssLite`, sense remolí ni partícules ni arrossegar) i fa un poc de mal (60 % del dany).
- **Fetes:** Processador quàntic (fases 0–4; la 4 amb aigua, raig de 7 salts i el col·lapse abissal `tdbAbyssCollapse`:
  remolí que arrossega cap enrere i para 0,9 s, esclat `abyss`). Xarxa del Bosc → **Tapís de les fosses** (fases 0–4: bolets pansits → campanes de llum que suren
  damunt d'un tapís de bacteris; el2 `llum`, que fa sempre ×2, així que fa la mitjana amb natura; xarxa a 0,8; fils de la micorriza
  del color de la fase; esporada de la 3 amb cercles lila; la 4, **bioluminescència**: `tdbLumFlash` (tot el mapa
  s'encén), esclats `lumring` (abast) i `lum` (a cada distracció), mal ×2,8 i més lentes 0,5 durant 3 s).
  Dron de mostreig → **Batiscaf abissal** (dibuix amb paràmetres, `drForm(p)`: els braços passen d'hèlices a tentacles,
  creix una cúpula que acaba de campana de medusa, la càmera es fa focus; el2 `llum`; la 3, escaneig lila amb un poc de
  mal; la 4, **escàner de fosa** `tdbAbyssScan`: feix que fa una volta sencera, marca +45 % 5 s i fa mal ×2).
  Pi Mare → **Mare del kelp** (`pmForm(p)`: el pi s'apaga mentre creix el kelp; pinyes → vesícules; anells del color de
  la fase; el2 `aigua`; aura +35 %; la 3, arrels lila amb un poc de mal; la 4, **bosc de kelp** `tdbKelpTrap`: tiges que
  ixen per tot el radi (320), atrapen 2 s, arrosseguen enrere i fan mal ×2,4).
  Ós de la mel → **Ós d'aigua** (tardígrad, `osForm(p)`/`tardOso`: el cos es fa de segments, 4 → 6 → 8 potes amb urpes, el
  morro es fa tub; cau → gruta amb cristalls; el2 `ombra`; la 3, grunyit lila amb un poc de mal; la 4, **criptobiosi**
  `tdbTunRoll`: una bola que rodola pel camí cap a l'entrada (front amb `roll`), aparta, para i fa mal ×2 a cada una).
  Àguila imperial → **Àguila de mar** (`agForm(p)`: a la 0–1, l'àguila original recolorida i posada; de la 2 en avant una
  rajada `agRay` amb aletes que baten; el2 `ombra`; marca +45 %; la 3, xiscle lila amb un poc de mal; la 4, **ombra de la
  manta** `tdbShade`: una ombra (front amb `roll.mark`) que passa pel camí des de davant de la més avançada fins a
  l'entrada; les que tapa, parades 1,4 s, mal ×1,6 i marcades).
  Brigada forestal → **Fumarola negra** (`brForm(p)`: el bidó es cobrix de minerals fins a ser una xemeneia de roca amb
  venes de lava, cucs de tub i fum negre; línies i fronts del color de la fase (filtres `ph2`–`ph4`); el2 `aigua`; la 3,
  front lila; la 4, **erupció**: fronts de fum negre i lava (`tdb-erupt`), 560 de llarg i més forts).
  Alba: fetes les 6.
  Màquina de Turing → **Nàutil de Turing** (`tuForm`: la cinta s'enrotlla en una closca de cambres amb 0/1, tentacles;
  el2 `ombra`; la 3, HALT lila amb un poc de mal; la 4, **HALT de tinta** `tdbInk`: 2,5 s parades, +30 % de mal rebut i mal).
  Matriu inversa → **Petxina inversa** (`mtForm`: els claudàtors es corben fins a ser valves amb la perla −1; el2 `aigua`;
  la 3, A⁻¹ lila; la 4, **marea inversa**: esclat `tide`, 3 s cap enrere i mal ×1,4).
  Màquina virtual → **Escafandre virtual** (`vmForm`: el monitor es fa casc de bus amb ulls de bou un dins de l'altre;
  el2 `llum`; virtualitzades lila (3) o peixos de fanalet (4, `vm-abyss`), 3 i més fortes).
  Sumatori Σ → **Eriçó Σ** (`smForm`: al voltant de la Σ creix un eriçó de punxes; la 2 suma però no llança la Σ (a la
  fase 2 es lleva `sigma`, que és el seu especial); la 3, Σ lila; la 4, la Σ esclata en una corona de punxes (`urchin`,
  radi 210, blast 9); el2 `aigua`).
  Codi Spaghetti → **Codi Sifonòfor** (`spForm`: els fideus es fan cadenes de campanetes de medusa amb flotador; el2
  `ombra`; la 3, GOTO lila amb un poc de mal; la 4, **GOTO de fosa**: les 3 més avançades i mal ×1,2).
  **Fetes les 12 Matrícules.**
  **Sorpresa:** la forma abissal no es mostra abans d'hora. A la tria de la Terra, cada Matrícula es veu amb la fase 3
  (`tdFormSvg(id, 3)`: «així serà quan s'haja adaptat»), i al grimori la fase 3 es presenta com l'última (sense número
  ni «següent fase»). Només el triador de proves deixa veure la 4.
- **Proves** (no `cloudProd()`): al grimori de l'Abisme surten totes les Matrícules de la sala base; a la fitxa hi ha un
  triador de fase 0–4 (`tdA2TestLvl`, només en memòria) i «Endur-me-la» per canviar la que t'has endut.
  (`t.wounded`), dessaturada. Sense criatures de l'Abisme encara: és l'única que es pot posar.
- Mateix traçat a 201 i 301 (entra per l'esquerra, cresta, diagonal i ganxo fins al cristall); el que canvia és el
  bioma: `tdbCableBackground` (Informàtica: circuits, cables submarins amb llum, repetidors, sonar) i
  `tdbReefBackground` (Forestal: escull, posidònia, corals, peixos, raigs de sol, petroli). Món 1: tancat (30/11).

## Sales de l'Abisme (`tools/sala-abisme.js` → `js/data/td-abyss-art.js`)
Cada una copia la distribució de la sala d'abans de la mateixa persona (l'Estació, la de la sala d'estudi; la Cúpula, la
del bosc); `TD_ROOMS.abi/abf` les fan servir. Cúpula de kelp: parets i sostre de vidre amb nervis, kelp, raigs i peixos a
fora, taques de petroli al vidre, terra d'arena; arc de corall (mons), cercle d'anemones (invocar), roca de les petxines
(estudi), faristol de fusta de naufragi (grimori), pissarra de busseig (bestiari), cristall dins d'una cloïssa, nansa
de pescador amb boieta (correu) i compoa redona (eixida). Estació del Silenci: xapa reblada, ulls de bou amb peixos, cables pel terra
amb polsos de llum, llums apagades per l'Oblit; escotilla d'immersió (mons), esfera de fibra (invocar), armari de
cintes (estudi), consola (grimori), sonar (bestiari), cristall en un tub de pressió, boia de missatges (correu; el llum
de l'antena és la bandereta), escotilla amb volant (eixida). Animacions `.ab-*` a `td/*.css`.
Cada sala de l'Abisme té el seu cristall (`TD_UP_ROOMS`: les millores d'`abi`/`abf` no són les de la Terra). La boia
de missatges és una boia de senyals (flotador, torreta, llum `ab-lamp` que s'encén amb correu nou).

## Distraccions a l'Abisme
Cada món porta distraccions noves (món 1: `interf` a l'Estació, `bossa` a la Cúpula) i en continuen d'antigues amb una
pell de la mar per sala (`TD_ABYSS_ENEMIES` a data.js, `TD_ABYSS_ENEMY_ART` a art.js; mateix nom intern i truc):
Estació: Ping, Spinner de càrrega, Medusa de pop-ups (i Pop-up menut). Cúpula: Microplàstic, Pneumàtic, Anelles de
llauna (i Anella). `tdEnemy`/`tdEnemySvg` trien la pell segons `tdRoom`.

## Balanç (bot, 1/12/2026, % de la mediana de la seua raresa)
Comunes: Coral git 102, Estrella 111, Transecte 64 (+marca i fre), Reserva 0 (suport). Rares: Hipocamp 102, Posidònia
119 (zona), Banc 80 (puja amb onades plenes), Tremolosa 30 (suport). Èpiques: Nàutil 93, Anguila AC 110, Pallasso 100,
Cranc 76 (+catch). Llegendàries: Taylor 114, Turbina 100 (sense corrent), Bernat 61 i Balena 56 (necessiten equip:
morts a prop / colps d'altres). Mítiques: Leviatan 117, Catxalot 121, Kraken 99 (aprén), Tortuga 90.

## Equip a l'Abisme
El buit de més (per les 100 onades del món 6) i els préstecs es queden entre mons: `tdTeamMax` i `tdLoansFor` miren la
sala base (`tdBase`). A la pàgina «Equip» de l'Abisme hi ha un buit de més, sempre ple i que no es pot traure: la
Matrícula de la Terra, ferida («🔧 Per adaptar»). Amb 7 o més buits, l'equip va en 4 columnes (`.many`).

## Esclats propis (`tdbBurst`)
Les llegendàries, mítiques i Matrícules no fan servir els efectes genèrics: `inf` (Leviatan: ∞ i escates), `data`
(Balena: brollador de bits), `gc` (Bernat: brossa i reciclar), `zap` (Anguila AC: anell de llamps), `sound` i `sigma`
(Pop de Taylor), `await` (Tortuga: l'hexàgon es tanca), `sonar` (Catxalot: arcs del ping); el Kraken fa l'ona amb
neurones unides. Estils `.bz-*` a `td/*.css`.

## Altar de l'Abisme
Només les criatures de la sala (`tdSummonHtml` filtra per `tdModeOf`), i el banner va davall de l'aigua (`tdBannerSea`:
to fosc, raigs, ones, bombolles; cables a l'Estació, kelp a la Cúpula).

## Criatures de l'Abisme (mode `abi` / `abf`, `TD_DEFENDERS[id].mode`)
El grimori, l'altar i l'equip d'una sala de l'Abisme només mostren les seues (`tdBookList`, `tdPool`); la Matrícula que
t'has endut hi surt ferida. Els punts d'estrella són els de la sala base (`tdBase`).
- **Hipocamp integral** (`hipocamp`, alg, rar, ∅): cos de ∫, barres de Riemann a la panxa. Rol `integral`
  (`tdbIntegrate`): cada distracció suma el temps que passa a l'abast; tira a la que en té més i multiplica per
  1 + 0,9·àrea (fins a ×6); la panxa brilla (`--area`). Bot: 101 % de la mediana de rares.
- **Coral git** (`coralgit`, prg, comú, arcà): corall en forma de graf de git; llança els commits de les puntes. Rol
  `split` (en tocar es dividix en 2 al 60 %) i `merge` (cada 4 tirs: no es dividix i pega ×2,2).
- **Tremolosa transistor** (`tremolosa`, maq, rar, elèctric): rajada vista de dalt amb un transistor al disc; llança
  els llamps dels òrgans elèctrics. `amp`: un cable en zig-zag (`tdbAmpOf`, a `tdbAuraMarks`) fins a la criatura del
  costat amb més dany per segon (radi 250), que fa +45 % (`tdbAuraMult`). Sola fa poc (30 % al bot): és de suport.
- **Estrella de mar graf** (`estrellagraf`, dad, comú, aigua): nodes i arestes; llança alhora els 5 nodes de les puntes (`.n0`–`.n4`, cadascun a una distracció). `graph`
  (`tdbGraph`): el colp es propaga per amplada a les distraccions a menys de 150 (×0,5 i després ×0,25, fins a 6). Bot 110 %.

Estació, èpiques, llegendàries i mítiques (triades per l'usuari, 1/12):
- **Nàutil de Fibonacci** (`nautil`, alg, èpica, buit): `fib`: mal ×1, 1, 2, 3, 5, 8 (/3); el 8 travessa (`dir`).
- **Pop de Taylor** (`poptaylor`, alg, llegendària, aigua; aspecte de medusa): `taylor`: cada tentacle (`.arm`, s'encén) llança
  una ona de so (`p.wave`) a una distracció nova que esclata en zona (r 70, ×0,5); amb 8 termes, crítica ×4.
- **Leviatan del límit** (`leviatan`, alg, mítica, ombra (foscor abissal: sempre ×2, per això dmg 12); nada sempre fent el ∞: traç amb `stroke-dashoffset`, cap i 8 escates
  `.sc0–7` amb `animateMotion`; dispara les escates d'una en una i, sense, gran esclat ×1,3 (r 260, es veu la zona sencera) i tornen a créixer en 2,5 s; `d.scales`): `limit` (`tdbLimitField`): dins de l'abast, velocitat
  1/(1+0,5·t) (com a molt −90 %); amb 5 s, «lim → 0»: ×2,5 de mal (`vuln` 1,5).
- **Cranc try/catch** (`cranctry`, prg, èpica, arcà): `catch` (`tdbTryCatch`): cada 14 s torna 600 enrere la que està a
  menys de 160 del cristall (no caps).
- **Bernat ermità recol·lector** (`bernat`, prg, llegendària, físic; ix d'una paperera tombada que s'omple): `gc`: cada mort a l'abast (`tdbOnKill`) omple la
  closca (5); plena, tir ×30 + zona (la meitat a les del voltant).
- **Tortuga async/await** (`anguilasync`, prg, mítica, arcà; abans era una anguila, l'id es manté; vista de dalt, cada escut
  de la closca s'encén per promesa pendent, `tdbPromLights`): `async`: ×0,5 ara, ×1,3 en promesa; als 2,5 s, «await». Tria abans les que no tenen cap promesa pendent.
- **Anguila de corrent altern** (`anguilaac`, maq, èpica, elèctric): `ac`: + i − (projR); amb les dues, esclat ×0,8 a la zona (r 70).
- **Turbina mareomotriu** (`turbina`, maq, llegendària, aigua): `tidal`: no llança peces; cada volta, una ona de vent
  (`tdbWind`, als `tdb.fronts` amb `wind`) naix al punt del camí més pròxim i hi corre cap a l'entrada; ×1,6 si té corrent
  a l'abast (`tdbTideNear`); +2 de maná per tir. La demo té corrent (`scene.currents`). Previsió al camí d'on naix l'ona
  i fins on arriba (`tdbWindPreview`, també en triar el buit).
- **Catxalot sonar** (`catxalot`, maq, mítica, aigua): `sonar`: abast 620; revela totes; l'ona (gran, `projScale` 2,6)
  va cap a la més llunyana i travessa les que troba (`dir`), fins a ×2. Es gira cap on dispara (`.face`, `--fx`/`--tilt`;
  el ping ix de `.mouth`).
- **Peix pallasso k-means** (`pallasso`, dad, èpica, arcà; les creus, dins del cos): `kmeans`: tira a la del grup més gran; ×0,6 al grup.
- **Balena big data** (`balena`, dad, llegendària, aigua; panxa amb 6 nivells `.lvl` que s'encenen, `tdbDataLevels`): `bigdata` (`tdbData`): cada colp de qualsevol criatura, una
  dada; amb 80, colp a tot el mapa.
- **Kraken neuronal** (`kraken`, dad, mítica, arcà; calamar gegant amb una xarxa 3-4-2 al mantell, huit braços i els dos tentacles llargs; ona curta com el
  cérvol, `tdb.pulses` amb `learn`, abast 320): `learn`: +15 % per cada distracció d'eixa classe que ha matat
  (fins a +300 %).

Cúpula de kelp (`abf`):
- **Repoblació de posidònia** (`posidonia`, mnt, rar, natura): llança olives de mar; on cauen brota una mata (zona
  `posidonia`, fins a 3 per criatura) que fueteja el que hi passa. Bot 119 % (de zona: inflat).
- **Boia del transecte** (`boiatransecte`, pin, comú, físic): estén una cinta mètrica a través del camí (`tdbPlaceMarine`,
  el primer creuament com el Contrafoc); qui la creua va a la meitat de velocitat (0,8 s) i queda marcat (+20 % de mal de tots, `tdbTapes` → `tdbMark`). Tira
  flotadors. Bot 52 % + la marca.
- **Banc de peixos** (`bancpeixos`, fau, rar, aigua): +8 % de mal per distracció viva al mapa (fins a +250 %); la bola
  gira i s'infla (`--crowd`). Bot 63 % amb 14 (puja a les onades plenes).
- **Boia de reserva marina** (`boiareserva`, cns, comú, buit): no tira. Zona fixa al camí (`reserve`): −30 % de velocitat
  i +18 % de mal rebut (`e.vuln`). Suport.
- **Escullera artificial** (`escullera`, mnt, èpic, físic): llança tetràpodes; on peguen queda un escull (zona `reef`,
  fins a 2) que frena un 45 % i fa mal. Dibuix de la zona: `TD_ZONE_ART.reef`.
- **Tala selectiva de kelp** (`talakelp`, mnt, llegendari, natura): llança frondes tallades que estenen una xarxa de kelp
  (zona `kelpnet`, fins a 3) que frena i atordix 1 s una sola vegada per distracció (`z.hit`). Especial `tala`: la falç
  talla i deixa 3 xarxes seguides al camí davant de la primera distracció (`tdbTala`).
- **Gran Barrera de corall** (`barrera`, mnt, mític, natura): branques de corall que arrelen en pegats (zona `coral`, fins
  a 5, 45 s) que creixen cada vegada que hi torna a pegar (`z.grow`, fins a ×4: més mal i més grans, `--g`). Especial
  `fresa`: cada pegat allibera ous (`bz-egg`) i fa mal segons el que ha crescut (`tdbFresa`).
- **Disc de Secchi** (`secchi`, pin, èpic, llum): llança el disc; on toca, una columna d'aigua clara (zona `secchi`, 3,2 s,
  fins a 2) que il·lumina la foscor (`z.light`) i fa que s'hi reba un 30 % més de mal (`z.vuln`).
- **Roseta CTD** (`ctd`, pin, llegendari, elèctric): llança la roseta (peça seua) al camí davant de la primera; on cau, una
  **termoclina** (`tdbThermo`, zona `thermo`, fins a 2, 4,5 s): cortina d'aigua freda perpendicular al camí
  (`TD_ZONE_ART.thermo(rs, angle)`) que frena un 45 %, pega una vegada a cada una que la creua (`stun` mínim + `hitMult`) i
  un poc mentre hi està. Especial `termo` (cada 6, `tdbThermoGo`): les cortines avancen pel camí cap a l'entrada
  (`z.move`, `z.P`, `z.d`) i tornen a pegar cada 0,5 s.
- **ROV Nereida** (`rov`, pin, mític, llum): rol `walker` (com l'Ós, sense verí; `walker.o` = centre del dibuix). Els focus
  són una llum que el seguix (`light.walker`). Especial `grab` (`tdbGrab`, cada 7 pinçades): agafa la més forta, l'arrossega
  200 enrere i la para 1,5 s.
- Balanç (td-bot): les de zona ixen inflades (escullera 153 %, tala 194 %, barrera 143 %, CTD 205 % ja amb l'element elèctric); Secchi 100 %; ROV
  80 % (la prova no afavorix córrer pel camí).
- Zones amb dibuix: `tdbZone(..., { html, zdps, stun, hitMult, vuln, light })`.
- **Escórpora** (`escorpora`, fau, èpic, ombra, `seesDark`): rol `trap` (`tdbLurk`, no tira): ix del forat (`.walk`,
  centre `o`) i es gita al punt del camí més pròxim; les que hi passen per damunt es punxen (cada 1/ritme s per
  distracció, `e.trapT`): la primera ×2 (`e.trapped`), a fosques ×1,5 i verí.
- **(07/12: substituït pel Peix drac negre, mateix id; vegeu docs/estudi.md)** Tauró balena (`taurobalena`, fau, llegendari, aigua): de perfil, amb la boca ampla al davant del cap pla; gira del tot
  cap a les preses (`.shark`, `tdbTurnTo`: apunta el cap a qualsevol angle sense quedar de panxa amunt). Rol `filter` (`tdbFilter`, no tira): obri la boca i davant es fa un remolí (con, anells
  i plàncton que entren, `.tdb-vortex`; la boca es busca al dibuix amb `tdbElPos`). Les que no s'empassa: mal i arrossegades
  30 enrere (`.sucked`). Les menudes amb menys d'un 30 % de vida: la distracció de veritat ix del camí i vola en corba fins a
  la boca girant i encongint-se (`e.suck`, que `tdbPos` seguix; en arribar, `tdbKill`), i després mastega (`.chew`).
  Especial `glup` (cada 7): fins a 5 i s'empassa les de menys de la meitat.
- **Gamba pistola** (`gambapistola`, fau, mític, aigua; forma, colors i detalls de la galera (mantis shrimp), pinça blava enorme; el tret ix de la
  punta de la pinça, `.jet` + `tdbElPos`; substituïx la Medusa immortal, que no va arribar a publicar-se):
  rol `punch` (20 % de crític, ×2,2 i bombolla més gran): gira del tot cap a on dispara (`tdbTurnTo`) (`.shrimp`) i obri i tanca de colp la pinça gran (`.snap`, el dit de dalt); el tret és
  un raig d'aigua i, un instant després, una bombolla de cavitació esclata (`bz-cav`) i fa mal al voltant (sense llum: el
  fogonet de cada tret feia parpellejar la foscor). Especial `cavitacio` (cada 14, `tdbCavitation`): filera de 9 bombolles
  en línia que esclaten una darrere l'altra (aquestes sí, amb fogonet), mal ×2,5 i parada 1 s.
- Balanç (td-bot): Escórpora 142 %, Tauró 98 %, Gamba pistola ~100 %.
- **Biorock** (`biorock`, cns, llegendari, elèctric): rol `biorock` (`tdbBiorock`, no tira): descàrrega (llamp) a totes les
  de l'abast; cada 10 descàrregues +5 % (fins a +50 %), i la capa blanca de calç creix (`--calc`). Especial `calcifica`
  (cada 9): ×1,5 i parades 1,2 s, blanques (`.calcified`).
- **(08/12: substituït per l'Estació de neteja, mateix id; vegeu docs/estudi.md)** Corredor biològic (`corredor`, cns, llegendari, natura): rol `corridor`: s'unix a la criatura més pròxima que tire (ni un altre
  corredor ni les de `TD_CORRIDOR_NO`: les que no passen per `tdbFire` o el tir de les quals no fa res) (`tdbCorridorOf`, fins a 280; es dibuixa amb `tdbCorridorDraw` des de `tdbAuraMarks`, amb peixos que hi van i
  venen). Quan aquella tira (`tdbFire` → `tdbCorridorEcho`), un peix ix del mig del corredor cap a la mateixa distracció
  (50 %). També tira peixos ell. Especial `migra` (cada 10): un banc gran de peixos fa rotllana al corredor (`.tdb-migra`) i se'n reparteixen 8 cap a les distraccions. Els peixos del corredor brillen (`cls: "echo"`).
- **Santuari de cetacis** (`santuari`, cns, mític, aigua): rol `song` (`tdbSong`, no tira): la mare balena geperuda (amb la filla, cara dolça) canta i
  l'ona (anells i notes) frena un 35 % i pega a totes les de l'abast. Especial `balenes` (cada 6 cants, `tdbWhales`): una
  balena (`TD_ART.santuari.whale`) passa per tot el camí, del cristall a l'entrada (amb `tdb.later`), i fa recular 160 i
  pega ×3 a les que troba.
- Balanç (td-bot): Biorock 168 % (pega a totes), Corredor 54 % sol (el seu valor és el peix de l'aliada), Santuari 99 %.
- **Raigs de llum de la Cúpula** (`TD_REEF_RAYS`, `tdbInRay`): on els raigs del fons cauen al camí no hi ha foscor (forats a la
  màscara i les distraccions s'hi veuen).
- **Penombra de tot el mapa** (`tdbAmbientDraw`, capa `#tdb-ambient` entre el fons i el cristall): als mons foscos (i a les
  demostracions amb `demoDark`) tot el mapa s'enfosquix un poc, amb els forats de la mateixa màscara de llums (criatures de
  llum, bioluminescència, raigs de la Cúpula), la vora més fosca i neu marina que cau. Més fosc amb la Marea negra i l'Apagada.
  Les llums s'esvaïxen cap a transparent (no cap a blanc: si no, la vora d'un cercle tapava el centre d'un altre i eixien arcs).
- **Demostració i foscor**: les criatures que tenen a veure amb la llum (`light`, `seesDark`, `secchi` o forma abissal
  de llum/ombra) porten a la demostració un tram a fosques (`world.demoDark`, per defecte `[[0.15, 0.55]]` del camí, o
  `scene.dark`). Les fases de les Matrícules (`&w=`) es mostren al fons del mar. **Sempre**: criatura nova de llum →
  comprovar que la demostració ensenya la foscor. La demostració de les criatures `abi`/`abf` es fa al fons del mar,
  i la foscor només hi ha als mons 3-6 de veritat.

## Vestíbul de l'Abisme
«Baixar a l'Abisme» porta al vestíbul (`TD_ABYSS_HALL_ART`, es pinta amb el codi de la nau: `tdShipGo("abisme")`). Des
d'ací es viatja: porta morada → Estació del Silenci (`sala:abi`), porta verda → Cúpula de kelp (`sala:abf`), ascensor →
sala de control de la nau (`go:control`). En eixir d'una sala de l'Abisme es torna al vestíbul.

## F5
En recarregar es torna on s'estava (`setPlace`/`restorePlace`, `sessionStorage`): `td-<sala>` (amb `@nau` si s'hi va entrar
des de la nau, per a tornar-hi), `nau:<habitació>` i `espai`. Les de l'acte 2, només si `tdA2Open()`.

## Com es construïx (per a gastar pocs tokens)

Per ordre, una part acabada abans de començar la següent, carregant la skill que toca en cada fase:

1. **Estat i navegació:** `td.a2`, el menú del sistema solar, l'entrada des de la habitació i la tria de la Matrícula.
2. **Sala de l'Abisme de cada u:** `frontend-design` + `dibujo-sprites`.
3. **Món 1:** mecànica dels corrents, fons, enemic i cap (`nueva-zona` adaptada).
4. **Criatures, per camps:** `crear-defensor` (proposta → tria → dibuix → combat → demo).
5. **Món 2 i següents**, i les restauracions de la Matrícula.


## La foscor (mons 3–6 de l'Abisme)
- Des del món 3, alguns trams del camí són a fosques (`TD_DARK_PLAN`: fraccions del camí; 1 tram al 3, 2 al 4 i 5, 3 al 6).
  Es dibuixen damunt de les distraccions (`#tdb-dark`, màscara `#tdb-darkmask` amb un cercle per cada llum).
- Les distraccions d'un tram fosc s'amaguen (`e.dark`, classe `in-dark`): `tdbVisible` les descarta, ningú no les pot
  apuntar ni tocar. L'escaneig o el ping (`revealT`) no lleven la foscor: només la llum.
- Llum (`tdbLightsNow`): `light: { r }` sempre (Pop/Medusa de Taylor 170, Boia de reserva 200, i les formes abissals amb
  `el2: "llum"`: Batiscaf, Tapís, Escafandre, 180); `light: { flash }` (Tremolosa: on pega, 1,2 s, `tdbFlashAt`); l'ona del
  Kraken (`light.pulse`) encén el que travessa.
- Veuen a fosques (`seesDark`, `tdbCanHit`): el Catxalot (sonar) i el Leviatan, que a més hi fa ×1,5 (`darkBonus`).


## La nau (sales)
- **Recorregut** (08/12): control → (porta esquerra) hivernacle de Botànica o (porta dreta) Informàtica → (de totes dues)
  sala de trofeus, que té les dues portes al fons (esquerra Botànica, dreta Informàtica). Ja no hi ha porta tancada. A cada
  sala, la porta per on entres queda a l'altre costat (a Informàtica, control a l'esquerra i trofeus a la dreta).
- **Control**: finestral (`exit` → mapa: s'ix per la finestra, amb una franja groga), consola, cadira i la gata (`cat`).
  L'escotilla de la paret dreta ja no hi és: ara hi ha la porta d'Informàtica.
- **🌍 Tornar a la Terra** (`tdGoEarth`, botó de dalt de la nau i a la fitxa de la Terra del mapa): a l'habitació, amb
  `td.a2.last = "terra"`. `tdOnEarth` (es posa en obrir l'habitació, es lleva en obrir la nau) fa que l'eixida de les sales
  d'estudi torne a l'habitació i no a la nau.
- **Informàtica** (`servidors`; abans sala d'estar; `estar` es redirigix a `servidors`), tematitzada com un laboratori de
  hacker (08/12): terra fosc amb circuits lila i cian que s'encenen, feixos de cables per les parets, una pantalla gran de
  codi al fons, la taula amb els ordinadors (`pc` → Informàtica) i el grimori.
- **Hivernacle de Botànica** (08/12): un racó de bosc. Terra amb molsa, herba, pedres i un camí de lloses; parets de roca
  amb molsa i heura que penja (fixada dalt, creix i s'encongix: `.sh-vine`, no es gronxa); una claraboia. Només les portes són de la nau. La motxilla (`bag` → Forestal) i el grimori.
  Està buit a posta: s'hi aniran posant els records dels planetes.
- **Records dels planetes** (`memo` a `tools/nau.js`; ship.js mostra una capa amb `memo` només si tens el Cor d'aquell
  planeta, `tdHeartHave`):
  - Terra: a Botànica, les plantes de la serra (carrasca, margalló, llentiscle, romer i farigola), a terra damunt de
    monticles de molsa; a Informàtica, un rack del món 3 (`memo:rack`).
  - Metròpoli (Marc, 23/12): a Informàtica, un rètol de neó «OBERT» (`memo:neo`); a Botànica, un hort en una caixa de repartiment (`memo:hort`).
  - Glacera: a Informàtica, una bobina de l'arxiu (`memo:bobina`); a Botànica, un fanal amb aurora (`memo:fanal`). Eixiran quan
    `tdHeartHave("glacera")` siga cert (encara no hi ha Cor); per a vore'ls, consola: «🎒 Records».
  - Abisme: a Botànica, el tanc del kelp; a Informàtica, un tros de cable submarí tallat amb la fibra que brilla
    (`memo:cable`). Les fitxes dels records són a `SHIP_MEMOS`.
- **Trofeus**: les vitrines dels Cors.
- L'ordinador i la motxilla porten a la sala de l'**últim planeta** on has estat (`td.a2.last`, «terra»/«abisme»; es
  posa en entrar a una sala d'estudi, `tdA2Last`).
- **Grimori de la nau** (`tdShipBook`): el mateix llibre que el de les sales (marcapàgines per camp, índex, una criatura
  per doble pàgina amb el combat de demostració), però només de lectura i només amb els camps de qui juga
  (`tdShipFields`), amb les criatures de la Terra i de l'Abisme (índex en dues seccions). Les Matrícules, amb la forma
  de la Terra; si la que t'has endut ja està imbuïda, també la forma abissal (`.tdbook-abform`).
- Als grimoris, les criatures **fusionades** en una Matrícula (o evolucionades) ixen com a desbloquejades (`tdKnown`), amb
  una pàgina només de lectura (`tdReadPages`) que diu en què s'han fusionat.
- **El Cor de la Terra** (vitrina de trofeus, `tdHeartSvg`): un cristall facetat que sura, amb la Terra dins.
- Fora de la Terra (la nau i el mapa) l'autoescola no corre en segon pla (`main.js`, com a l'habitació i al joc d'estudi).
- **Com s'arriba a la nau** en acabar el món 6: a la sala d'estudi de la Terra, la porta d'eixida brilla (`tdNewsFor("exit")`)
  i, a l'habitació, per la finestra es veu la nau aparcada fora (`roomShip`) i la finestra brilla fins que eixes de la Terra.
- **Artefactes i pells d'un altre planeta**: es conserven, però fora del seu planeta fan la meitat (`tdArtAway`,
  `TD_ART_AWAY`; el planeta d'un artefacte, pel món del cap que el dona: 200+ = l'Abisme). Al finestró de l'estudiant ho diu.
- **La foscor**: un filtre negre un poc transparent damunt del camí (`.tdb-dark-band`, 55 %); les amagades s'endevinen davall.

## Balanç de l'Abisme (td-bot, 2026-12-01)
Objectiu de DPS (prova de dany del bot) per raresa, perquè les rareses altes peguen clarament més: comuna 9, rara 17,
èpica 26, llegendària 38, mítica 72 (MH 85), corregit per l'abast: objectiu × (250 / abast)^0,3 (les d'abast llarg, un
poc menys; les de curt, un poc més). Les de zona (posidònia, escullera, tala, barrera, CTD) fins a +15 %, perquè la
prova les infla una mica; les que marquen o fan pegar més (Secchi, Boia del transecte) i el Corredor (+ peix de l'aliada),
un poc per davall. Totes les de l'Abisme queden entre el 86 % i el 116 % del seu objectiu; les de suport (Tremolosa, Boia
de reserva) no compten. Les de la Terra no s'han tocat.

## Fet: l'Abisme, mons 2 i 3 (1/12)
- **Món 1**: dos llocs per a criatures eixien tallats (un a dalt, tapat per la barra, i un a la dreta, fora de la vista en
  1440): ara a [130, 600] i [1300, 600]. El Microplàstic (la pell de la Notificació a la Cúpula) era un eixam de trossets
  que quasi no es veia (les barres de vida pareixien soltes): ara és un peix fet de trossets de plàstic.
- **Món 2 · Bombolles** (202 «Fumaroles del Silenci», 302 «Les Bombolles de la Marea»; hp ×1,1, maná +80): dues U.
  `world.bubbles: [d, cada, encesa]`: fumaroles a la vora del camí (`tdbBubblesDraw`, capa `tdb-lines`) que trauen una
  columna de bombolles; la distracció que hi passa (no caps ni gegants) sura parada 2,6 s (`e.floatT`, `.floating`) i, si
  li peguen mentre sura, la bombolla esclata: +30 % de mal i el 40 % a les del voltant (80) (`tdbDamage`). `tdbBubbles`.
  - Estació: **Paquet perdut** (`paquet`, `retry`: 1 de cada 8 colps es retransmet 50 més avant), caps **El Router caigut**
    (`lag`: les criatures de prop disparen a la meitat 3 s; `t.lagT`) i **La Fumarola del Silenci** (`bubbleShield`: 4 del
    voltant amb una bombolla que para un colp, reaprofita `e.shield`).
  - Cúpula: **Llauna** (`llauna`, es partix en dues anelles; n'ixen la meitat), caps **La Bombona** (`blast`: en caure, les
    del voltant +50 % de velocitat 4 s, `e.boostT`) i **L'Illa de plàstic** (`healPct`: les del voltant recuperen un 3 %/s).
- **Món 3 · Foscor** (203 «La Fosa fosca», 303 «La Fosa de la Marea Negra»; hp ×1,2, maná +120): ziga-zaga ample. Foscor
  `TD_DARK_PLAN[3] = [[0.2, 0.45], [0.6, 0.85]]` i taques de bioluminescència (`world.glows: [fracció, radi, cada, encesa,
  desfasament]`, `tdbGlowsOn`, que fan llum mentre estan enceses). A la Cúpula, els raigs també aclarixen.
  - Estació: **Senyal fantasma** (`senyal`, `darkRush`: a les fosques +50 %), caps **L'Apagada** (`blackout`: 3,5 s sense llums
    de criatures, `tdb.blackoutT`) i **El Rap de la fosa** (`lure`: l'esquer deixa sense disparar la criatura més pròxima).
  - Cúpula: **Cuc de quitrà** (`cuc`, `tar`: foscor al seu voltant, 85; n'ixen la meitat), caps **La Marea negra**
    (`darkAll`: mentre viu, tot el camí a fosques; `#tdb-dark.all`) i **El Calamar de petroli** (`ink`: 2 criatures sense
    disparar 3 s).
- Proves (`python tools/td-progres.py abi|abf --mon=N --etapes=...`): amb l'equip final es passen els tres mons a les dues
  sales (100/100, 99/100); amb l'equip «a mitjan» arriben més lluny que els mons 2 i 3 de la Terra.
- **Onada 50**: els mons 2 i 3 també s'amplien (`ext`: un tros de camí nou per l'esquerra, 4 buits i la vista ampla). Les
  fumaroles, la foscor i la bioluminescència es compten sobre el camí de base (`tdbExtOff`, `tdbBaseLen`), així que no es
  mouen de lloc quan el camí creix.
- `tools/td-progres.py` accepta `--etapes=1,3,5` per a anar més de pressa.

## Matrícules d'Honor de l'Abisme (mons 1-3, 02/12)

A l'onada 100 de cada món de l'Abisme es guanya una recepta o una pedra (`TD_FORGE`, mons 201-203 i 301-303), com a la
Terra. A l'altar d'una sala de l'Abisme, la pestanya Fusió mostra les receptes de la sala i, a més, una targeta per a
imbuir la Matrícula de la Terra (`tdForgeSel === "imbue"`, `tdImbueHtml`). Totes rar `mh`, amb `mode` abi/abf.
Triades per l'usuari:

- **Espiral àuria** (`espiral`, 201: Hipocamp integral + Nàutil de Fibonacci; alg, buit + aigua): un cavallet de mar
  que té per cos la closca del nàutil. Rol `fib` (1, 1, 2, 3, 5, 8; el 8 travessa) + `integral` (suma l'àrea, la closca
  s'il·lumina amb `.area`). Especial `aurea` cada 8: una espiral daurada roda pel camí des de davant de la més avançada
  (`tdbTunRoll` amb `opt.html = TD_ROLL_ART.aurea` i `roll.integral`): a cada una li descarrega l'àrea (fins a ×4).
- **Cranc reial del runtime** (`crancreial`, 202: Cranc try/catch + Bernat; prg, arca + físic): rol `gc` (contenidor a
  l'esquena, `.gc-fill`) + `catch` (torna enrere la que arriba al cristall, cada 9 s). La closca plena: ×24 en zona i
  `gc.stun` 1,2 s. `tdbIntegrate` i `tdbTryCatch` ara van per camp (`d.integral`, `d.catch`), no pel rol.
- **Estrella de Dijkstra** (`dijkstra`, 203: evolució de l'Estrella de mar graf; dad, aigua + llum, `light` 190): rol
  `graph` més fort (10 distraccions, 70 %). Especial `dijkstra` cada 5 (`tdbDijkstra`): camí mínim de la més pròxima a la
  més avançada saltant (`hop` 280), fil de llum (`.tdb-dijkstra`) i ×3 a totes; encén un moment on toca (`tdb.flashes`).
- **Observatori submarí** (`observatori`, 301: Boia del transecte + Disc de Secchi; pin, llum + físic): rol `observatory`.
  En posar-la, una cinta il·luminada al llarg del camí (`t.obs`, 360, `tdbPlaceMarine`/`tdbClearMarine`) amb llums cada
  75 (entren a `tdbLightsNow`); `tdbObserve`: les de dins van un 30 % més lentes i queden anotades (+30 %). Ja no tira discs
  (07/12): les quatre esferes (`.sp1-4`) fan polsos menuts per ordre (×0,55, mig abast) i el cinqué, de totes, és el
  gran (`obsflash`, ×2, tot l'abast; `tdbObsPulse`, `t.obsI`, `d.obsPulse`). És un far: feix que gira (`light.beam`,
  només el feix i els llums de la cinta) i que il·lumina de veres (segona volta 07/12: cintes de 4 llums a cada braç de la creu, com
  el Contrafoc, i els polsos ixen dels llums) (`tdbInLight` amb sector). Balanç 100 % (rate 1,15).
- **Banc de tonyines** (`tonyines`, 302: evolució del Banc de peixos; fau, aigua + físic): rol `tuna`. Cada atac, el banc
  (`TD_ROLL_ART.tuna`) ix 90 per davant de la més avançada i recorre 520 de camí cap a l'entrada colpejant-les totes.
- **Bosc submarí** (`boscsubmari`, 303: Posidònia + Tala de kelp; mnt, natura + aigua): rol `kelpnet` (xarxes, 4) i
  `meadow` (cada 3 tirs, una mata de posidònia). Especial `temporal` cada 7 (`tdbTemporal`): totes les xarxes seues
  cauen de colp (×2, parada 1,5 s) i desapareixen.
- Balanç (td-bot): Espiral 111 %, Cranc 109 %, Dijkstra 125 %, Tonyines 123 %, Bosc 131 % (zona), Observatori 62 %
  (de suport: marca, frena i fa llum).
- La Matrícula ferida de la Terra puja de fase amb cada món passat (1 → Adaptant-se, 2 → Despertada, 3 → Potenciada):
  comprovat amb `tdA2Phase`.
- **Habilitats afegides (02/12, triades per l'usuari)**: Espiral, els tirs de Fibonacci també descarreguen l'àrea
  (`d.integral` al rol `fib`); Cranc, la closca deixa brossa al camí que frena (`gc.trash`, zona `brossa`,
  `TD_ZONE_ART.brossa`); Dijkstra, els nodes del camí mínim queden marcats (`special.mark`, +25 % i visibles 3 s);
  Observatori, especial `obsflash` cada 10 (tots els llums de la cinta, flaix: parada 1 s i ×2 al que hi ha);
  Tonyines, frenesí cada 4 atacs (`tuna.frenzy`, segona passada); Bosc, les xarxes creixen i tornen a enredar
  (`kelpGrow`: fins a ×2 de mal, cada 2,5 s, `--kg`). Banc de tonyines redibuixat: una tonyina roja gegant de perfil
  (`TD_ART.tonyines.big`, cua que bat, aleta pectoral) amb el banc menut darrere. Animacions de repòs per a totes
  (td/*.css, «Matrícules de l'Abisme: animacions»). Balanç: 104-121 %.

## Equipació dels caps de l'Abisme (mons 1-3, 02/12)

El cap de l'onada 50 de cada món dona un artefacte (`TD_ARTIFACTS`, `world` 201-203 / 301-303). Són de la sala base
(`tdArtMode` torna `tdBase` del mode del món: abans els de l'Abisme se n'anaven a un `artBank.abi` que no es veia; en
carregar, els que hi hagueren tornen a la sala base). A la Terra fan la meitat (`tdArtAway`). Stat nou `light`: radi de
llum de les criatures a la foscor (`tdbLightsNow`).
- Ajolot (Marc): **Branquies de fibra òptica** (`fibra`, branquies, Murena: +12 % d'abast; fils amb la punta encesa),
  **Pell de fumarola** (`fumarola`, pell, Fumarola del Silenci: +12 % de maná per onada; `TD_AXO_SKINS.fumarola` de
  basalt, ulls clars, i esquerdes de lava lila que bateguen i fum), **Llanterna del rap** (`llanterna`, mà, el Rap:
  +12 % de dany i +25 % de llum; canya amb l'esquer que parpelleja, la pota esquerra alçada).
- Granoteta (Alba): **Diadema de petxines** (`petxines`, cap, Xarxa fantasma: +12 % d'abast), **Pell de nàcar**
  (`nacre`, pell, Illa de plàstic: +12 % de maná; `TD_FROG_SKINS.nacre` i vetes irisades), **Bastó del calamar**
  (`calamar`, mà, el Calamar de petroli: +12 % de dany i +25 % de llum; branca de corall amb un calamar que brilla).

## Bestiari per planetes (02/12)
Pestanyes «🌍 La Terra» i «🌊 L'Abisme» (`tdBeastTabs`; la de l'Abisme només quan ja hi has arribat o hi estàs). Cada
distracció és del planeta del primer món on ix (`tdBeastHome`; les filles —scrolls menuts, pestanyes— van amb la que
les trau). A l'Abisme només ixen les de la teua sala (Estació: el Silenci; Cúpula: la Marea Negra). En obrir-lo, la
pestanya del planeta on estàs.
- **Préstecs i planetes (02/12)**: una criatura prestada només val al seu planeta (`tdLoanHere`, `tdPlanetOfMode`): a
  l'Abisme no es poden posar les de la Terra que t'ha deixat l'altre (ni al revés). Al buit de préstec del correu ho avisa.

## Món 4 de l'Abisme: la Marea (08/12)
- **Mons**: 204 «Els Escalons de la Marea» (abi, necessita 203; hp ×1,3, maná 150) i 304 «Els Escalons de la Marea Negra»
  (abf, mateix camí, distraccions mapejades: ermita→quitra, senyal→cuc, paquet→llauna, interf→bossa, ermitagran→vessament,
  mareograf→tortuga). Camí en escalons de roca (`tide.steps`: vores pintades a `tdbTideDraw`, `.tdb-steps`). L'aigua: degradat, superfície d'escuma que ondula (`<animate>`) i puja des de baix (`--tide-off`).
- **Marea** (`world.tide`, `02-foscor.js`): cada 3 onades canvia (`tdbTideTick`). Alta: els buits baixos (`tide.low`, i qualsevol buit per davall de `waterY`, com els de l'ampliació: `tdbTideLow`) queden
  sota l'aigua i les criatures hi van a `tide.slow` (×0,55, `tdbTideMult` al cd del bucle) — no afecta les d'element aigua,
  ni a Informàtica (abi) les de buit, ni si dus la Closca de tortuga (`tdArtBonus("tide")`). Baixa: ixen 2 buits d'arena
  (`tide.sand`) que només es poden usar llavors (amb alta, tots els de davall de l'aigua queden bloquejats) (`tdbSandShut`: no deixa posar; amb marea alta queden tancats).
- **Distraccions noves**: Cranc ermità (`ermita`, `hermit`: s'amaga a la closca, immune i més lent), Taca de quitrà
  (`quitra`, `stain`: taca les criatures del voltant, cadència ×0,55 3 s). Caps: Gran ermità (`ermitagran`), Mareògraf
  (`mareograf`, `tideFlip`: inverteix la marea), Vessament (`vessament`, `slick`: deixa taques d'oli que acceleren),
  Tortuga d'escombraries (`tortuga`, `tideHeal`: es cura amb marea alta).
- **Artefactes**: Branquies de termoclina (`antena`, branquies, del Mareògraf: +8 % de mal i +15 % contra amagades, foscor
  o escut; a l'ajolot: les branquies amb un degradat de temperatura —taronja calent dalt, blau fred baix— i la termoclina,
  una línia de punts que puja i baixa com la marea; `TD_AXO_WEAR.antena`). La **pell de router** (cos gris metall amb circuits,
  branquies de leds, barret-router amb l'antena: `TD_AXO_SKINS.router`, `HATS.router`, `TD_AXO_WEAR.router`) queda guardada
  per a un planeta més tecnològic (cap artefacte la dona encara; cal un artefacte amb `skin: "router"` i id `router`)
  i Closca de tortuga (`tortuga`, pell, de la Tortuga: +15 % de
  vides i immune a la marea; la closca canvia la pell de la granoteta (verd tortuga), la capa (closca amb escuts), la diadema (alga, escutets i
  una tortugueta dalt) i el llibre (escut de closca)). Un cap pot canviar el barret de l'ajolot (`TD_AXO_HATS`, `tdAxoSvg(skin, hatK)`):
  amb l'antena, barret-router gris amb leds i el senyal wifi.
- **Matrícules d'Honor** (`TD_FORGE` 204/304):
  - **Anell de corrent** (`anell`, Tremolosa + Anguila AC; maq, elèctric + aigua; abans «Torpede», canviat el 08/12):
    rol `ring` (`tdbRingPulse`): no llança res, cada descàrrega és un pols de camp a totes les de l'abast, alternant + (roig)
    i − (blau); les que tenen les dues fan curtcircuit (`polar`). `amp` +30 % a les dues del voltant que més mal fan (`amp.n`, `tdbAmpsOf`; abast 500, perquè als mons de l'Abisme els buits estan a 400). Especial `tempesta` cada 6
    (abast ×1,3, mal ×2,2, parades 0,5 s). Dibuix: l'anguila en anell ondulat que gira i ondula (`<animate>` del traç) amb els dos pols, el disc al mig i
    sis llampets al voltant que canvien de forma i giren al revés.
    Bot 203: ~95 de mitjana.
  - **Clínica de l'escull** (`clinica`, evolució de l'Estació de neteja; cns, aigua + natura): rol `cleaner` amb `cure`:
    cada neteja lleva son, enxarxat, taca i el fred de la marea (`tdbCure`) i protegeix 6 s (`t.protectUntil`: el bucle
    no deixa sleep/lag i `tdbTideMult` torna 1). Neteja total cada 5. Si no hi ha cap altra criatura, la gamba també va a la
    mateixa. A casa, el peix neda i la gamba camina (CSS). La força de la neteja (Estació i Clínica) puja amb el nivell
    (`tdbCleanPow`: habilitat × +4 %/nivell × +12 %/◆).
    Les netejades s'acumulen (`o.cleans`, `tdbCleanAdd`/`tdbCleanBonus`): cada una és una capa amb el seu temps, fins a
    `TD_CLEAN_MAX` = 3 alhora; els netejadors van primer a la que en té menys. Amb una Clínica, una criatura sola en té ~2 de mitjana.
- **Espiral àuria (08/12)**: `immune: true` (cap distracció li posa efectes: son, xarxa, taca, xifrat, lag ni la marea;
  `tdbFree` filtra les criatures a les que es poden posar) i `ramp: { per: 0.1, max: 10 }`: cada cambra a la mateixa
  distracció +10 % de mal (fins a ×2; `e.ramp[uid]`, a `tdbHit`).
- **Marea alta = buits bloquejats (08/12)**: amb marea alta, els buits de davall de l'aigua (arena i terrassa baixa,
  `tdbSandShut`) no es poden tocar: ni posar, ni obrir el panell (millorar/vendre); si el tenies obert, es tanca en pujar.
  Les criatures que hi havia continuen (lentes, menys les immunes).
- **Foscor: apuntar vs. pegar (08/12)**: a les de fosques no se les pot apuntar (`tdbTargets`, `tdbCanHit`: només les armes
  que veuen a fosques), però el mal de zona, el que roda o travessa (l'espiral de l'Espiral àuria, onades, raigs, zones) i el
  continu sí que els arriba: `tdbDamage` ja no les salta, i els bucles de zona filtren amb `tdbSeeable` (no `tdbVisible`).
  Els efectes de tot el mapa (col·lapse, etc.) continuen sent només per a les visibles.

## Món 5 de l'Abisme: les Xemeneies (08/12)
- **Mons**: 205 «Les Xemeneies del Silenci» (abi, necessita 204; hp ×1,4, maná 170) i 305 «Les Xemeneies de la Marea
  Negra» (abf; glitch→escoria, senyal→cuc, paquet→llauna, interf→bossa, servidor→granescoria, glitchmare→fumador). Dues
  entrades (dalt i baix a l'esquerra, `paths`, `ext.pres`) que s'ajunten i el camí serpenteja entre xemeneies.
- **Foscor total**: `TD_DARK_PLAN[5] = [[0, 1]]`, sense raigs ni plàncton.
- **Fumaroles** (`world.vents`: at, every 9, on 2,6, r 250; `02-foscor.js`): entren en erupció totes alhora
  (`tdbVentOn`, `tdbVentTick`: «🌋 Erupció!») i il·luminen r al voltant (`tdbVentLights`, dins de `tdbLightSources`).
  Dibuix (`tdbVentDraw`): xemeneies de roca negra a `#tdb-lines` (es veuen amb llum) i, a `#tdb-dark`, les brases i
  bombolles de la boca (sempre visibles); `.erupt` en erupció. A cada erupció, `tdbVentBurst` (a `#tdb-fx`, per
  damunt de la foscor): columna de llum, brollador de gotes de lava en arc, onada de xoc, plomall de fum, i la xemeneia tremola.
- **Distraccions**: Glitch tèrmic (`glitch`, `thermal`: només el destapa la llum de les fumaroles), Escòria (`escoria`,
  `crust`: prop d'una fumarola es fa una crosta de 3 colps, `tdbCrust`). Caps: Servidor sobreescalfat (`servidor`, `lag`
  + `heat`: onada de calor), Glitch mare (`glitchmare`, `thermal` + `spawn.darkOnly`: a fosques solta glitchs), Gran
  escòria (`granescoria`, escut de 10 que es regenera a cada erupció: `crustRegen`), Fumador negre (`fumador`,
  `bubbleShield.crust`: crosta de 2 a 4 del voltant).
- **Artefactes**: Càmera tèrmica (`camera`, mà de l'ajolot, de la Glitch mare: `darkDmg` +15 % a les de fosques i
  `thermal`: es pot apuntar a les de fosques prop d'una fumarola, `tdbThermalSeen` a `tdbCanHit`) i Corona de sofre
  (`sofre`, cap de la granoteta, del Fumador: `light` 0,1 i `crystal` 0,1; cristalls de sofre que brillen).
- **Matrícules** (`TD_FORGE` 205/305):
  - **Central geotèrmica** (`geotermica`, evolució de la Turbina mareomotriu —no fusió: l'Anguila AC ja és a l'Anell—;
    aigua + foc): rol `tidal` amb `geo` i `heat`. No fa cap fumarola: es connecta amb cables elèctrics a les fumaroles del
    mapa a 420 (`tdbGeoLinks`, `tdbGeoCablesHtml`; també a la previsualització). Cada volta, una ona de calor (com les de
    vent de la Turbina, `tdbWind` amb `.heat`) naix al camí i corre cap a l'entrada; +2 de maná; +40 % per fumarola
    connectada (s'acumula); `aura` +20 % (dibuixada amb cables elèctrics, `.tdb-geocable`); no dispara si no en veu cap (com totes). Especial `erupcio` cada 5 (`tdbGeoErupt`): esclaten les fumaroles connectades (o ella, si no
    en té): ×2,5, para, il·lumina. Bot 203 (sense fumaroles): ~47; amb 3, ~100. Demostració amb fumaroles (`scene.vents`).
  - **Hidra de les xemeneies** (`hidra`, evolució del Peix drac negre; ombra + foc): tres caps (`.lure0-2`), rol `hydra`
    (`tdbHydraShot`/`tdbHydraBeam`): cada cap a una distracció (primer les de fosques, ×1,4) i el raig travessa en línia; en
    erupció dispara doble; especial `tripleraig` cada 6 (els tres a la mateixa, ×2,4; raig de color de foc, `tdbRedBeam(…, fire)`). Demostració amb fumaroles. Dibuix (08/12): drac de quatre potes vist de cara,
    cua enrotllada, i tres colls amb caps de peix drac (la llum, dins de la boca: d'allí ixen els raigs) que van per lliure (`.hd0-2` es gronxen; `.aim0-2` s'apunten a la seua
    presa amb `--aim`, ±40°). Disseny propi (no és cap personatge conegut). Bot 303: ~83 amb llum, ~137 a fosques.
- **Cerimònia de les Matrícules (08/12)**: amb dibuixos de moltes peces (el Peix drac, la Hidra) el pas entre peces és més
  curt (`tdForgeAnim`). I el dibuix del Peix drac negre tenia un `<g>` sense tancar (i el Compilador, un de més): a la
  cerimònia, tot el que venia després quedava amagat dins.
- **Forja (08/12)**: el dibuix de la Matrícula nova no es veu fins que la tens (a la llista i al pedestal, «?»); el nom i
  els elements sí, quan ja tens la recepta.
- **Foscor, 08/12 (2)**: cap criatura dispara si no veu cap distracció (`tdbFire0`: la Central ja no ix amb només les de
  fosques) i l'Anell de corrent ja no té `hitsDark`. A fosques només apunten les que hi veuen (Peix drac, Hidra, Catxalot,
  Leviatan, i les `hitsDark`: Tremolosa, Kraken, Secchi); el mal de zona que ja hi és (ones, termoclines, esclats) sí que hi arriba.

## Món 6 de l'Abisme: el Remolí (08/12)
- **Mons**: 206 «El Remolí del Silenci» (abi, necessita 205; hp ×1,5, maná 190) i 306 «El Remolí de la Marea Negra» (abf;
  bucle→ancora, senyal→cuc, glitch→escoria, ermita→quitra, vortex→xarxa, silenci→reina). Camí en espiral cap a la fosa del
  mig (on hi ha el cristall), dues entrades (dalt a l'esquerra i a la dreta) que s'ajunten (`paths`, `ext.pres`).
- **Mecàniques juntes**: tot a fosques (`TD_DARK_PLAN[6] = [[0, 1]]`), marea (`tide.waterY` 700: la fila de baix queda sota
  l'aigua; `low` i `sand` buits, `tdbTideLow` hi posa els de davall), fumaroles (`vents`) i corrents (`currentsEnd`: trams
  comptats des del final del camí, perquè valguen per a les dues entrades: `tdbCurrentsOf`, `tdbCurrentIdx`, art i Turbina).
- **Fons de roca** (`rocky`, `tdbRockyDraw`): roques fosques, la fosa (forat negre amb vores de roca) al voltant del
  cristall i cristalls de sofre decoratius que brillen fluix (a `#tdb-dark`). `tdbDarkDraw` torna a posar el sofre i les
  brases de les fumaroles després de buidar `#tdb-dark` (abans, al món 5, les brases es perdien).
- **Distraccions**: Bucle infinit (`bucle`, `loop`: en una corrent a favor fa una volta enrere amb `revT`, una vegada per
  corrent), Àncora perduda (`ancora`, `noCurrent` + `stain` que frena criatures). Caps (suposat, Marc no ho va triar): Vòrtex
  de dades (`vortex`, `currentRush` ×1,8 + `spawn` de bucles), el Silenci (`silenci`, final abi: `tideFlip`, `blackout`,
  `eruptCall` → `tdb.ventForceT`), la Xarxa d'arrossegament (`xarxa`, `rumor`: accelera les del voltant) i la Reina de la
  Marea Negra (`reina`, final abf: `tideFlip`, `tideHeal`, `eruptCall`).
- **Artefactes**: Pell abissal (`abissal`, pell de l'ajolot, del Silenci: `nearSight` 130 —les criatures apunten a les de
  fosques molt a prop, `tdbNearSight`— i +5 % de mal; ajolot negre amb fotòfors i barret abissal: negre blavós, cinta de fotòfors i l'esquer d'un rap a la punta) i Pell de sofre (`pellsofre`, pell de la
  granoteta, de la Reina: `darkDmg` 0,12 i `waveMana` 0,1; granoteta groga amb cristalls a la capa, la diadema i el llibre).
- **Matrícules** (`TD_FORGE` 206/306):
  - **Narval blanc de la boira** (`balenaremoli`, abans la Balena del remolí, refeta el 08/12 perquè no funcionava;
    evolució de la Balena big data, Lògica i dades): rol `fog`. Un narval gros, vell, blanc i enfadat, en forma de gota (ull roig, boca
    gran i baixa), amb l'ullal blanc com un corn i un cercle lila a l'espiracle, damunt del qual es va formant un cercle màgic a cada
    atac fins al psíquic (`data-ch`, `.mc1`-`.mc4`), que nada
    per l'aire, amb el ¬ al front. Bufa boira al camí (`tdbFog`, zona `fog`): la negació. Les distraccions de dins obliden (`tdbForget`,
    `e.forgetT`): no corre `tdbEnemyAbility`, la velocitat no té les seues habilitats (`tdbForgetDef`), no es parteixen
    ni bifurquen en morir i perden l'escut; reben +30 % de mal (`fog.vuln`) i hi perden vida. Els caps, la meitat de
    temps. Es gira cap a on bufa i s'hi queda mirant (`tdbFogFace`, `t.faceR`, classe `faceR`). La boira és un núvol de bonys amb textura (filtre
    `#tdb-fogtex`, `tdbFogCloud`). Abans d'atacar es gira cap a la distracció (de colp, sense animació)
    i bufa. Especial cada 5, `psique` (`tdbPsychic`): damunt de la distracció, un cercle màgic de runes lògiques
    que ocupa just la zona de l'atac (radi 150) i esclata: mal ×1,6 a les de dins (també a fosques) i les adorm 1,8 s (els
    caps, la meitat). DPS sola a nivell 1: ~85.
  - **Reserva de la fosa** (`reservafosa`, Biorock + Boia de reserva, Conservació; natura + llum): rol `reserve` amb una
    reserva més gran (radi 150, −40 % velocitat, +25 % mal rebut), llum 200 i `aura` +25 % (320).
    Dins, terra electrificat (`reserve.elec`: zona amb mal continu = mal × elec; llampets `tdbElecHtml`); l'aura es dibuixa
    amb barres de ferro cobertes de calç (`calc`, `.tdb-calcbar`). La previsualització ensenya el cercle, els llampets, les
    boies i l'arc del biorock on anirà.
- **ROV i Reserva de la fosa, 08/12 (2)**: el ROV pot patrullar qualsevol tram de camí del seu abast (`tdbRovStretches`, ×1,25
  de l'abast): ix al que té més distraccions i, si en 2,5 s no troba res al seu i n'hi ha en un altre, hi canvia. La Reserva
  de la fosa (`reserve.multi`, radi 120) fa una zona a cada tram de camí del seu abast (`tdbFireSpots`, com el Contrafoc;
  `t.zones`), també a la previsualització (cercle clar `.sp-res`); els llampets ja no ixen del cercle (es retallen a 0,85 r).
  La Reserva de la fosa ocupa l'oval que es veu (com la corda de boies: ry = 0,42 × r, `TD_RES_OVAL`, `z.oval`; la lògica
  ho mira en coordenades de pantalla), i la previsualització i els llampets són d'eixe mateix oval.

## El Cor de l'Abisme (08/12)
- Es guanya quan **tots dos** heu superat el món 6 de l'Abisme: el de la teua sala (`tdAbyssMine`: 206 Marc, 306 Alba) i
  el de l'altra (`tdAbyssOther`: a la partida de l'altre del núvol, `tdShareOther.data.worlds`; en la versió de proves, el
  perfil guarda `abyss6` al seu correu local; el perfil comú ho mira a la seua pròpia partida). `tdAbyssHeart` = les dues.
- Correu (`tdA2Mail`, act2.js): «El Cor de l'Abisme» dels savis de l'Abisme quan el teniu; mentre només l'ha acabat un,
  «Falta l'altra sala». A la fitxa del planeta, l'avís corresponent.
- Vitrina de la sala de trofeus de la nau (`TD_HEARTS.abisme`, `tdAbyssHeartSvg`): una perla negra facetada amb el fons del
  mar girant dins (remolí i llumetes), damunt de cristalls de sofre i corall; en tocar-la, la fitxa.

## Eixir de les sales de l'Abisme (08/12)

- En eixir de l'Estació del Silenci o de la Cúpula de kelp (botó de baix o la porta), es torna al vestíbul de l'Abisme (les dues portes i l'ascensor a la nau), no a la nau directament. El botó diu «🌊 Vestíbul» (o «🚀 La nau» / «🏠 Habitació» a les sales de la Terra).

## Planeta 3: la Metròpoli (en planificació, 08/12)

Decisions de l'usuari:
- **Què és:** una ciutat-màquina (el planeta tecnològic; ací pot entrar la pell de router, `router`).
- **El mal:** l'Oblit hi és la **Obsolescència** (Informàtica: màquines fetes per a trencar-se, que ho obliden tot en
  reiniciar) i la **Ferralla** (Forestal: la ferralla que ho ofega tot). **Els enemics es compartixen entre les dues
  sales** en este planeta (no hi ha una llista per sala com a l'Abisme).
- **Sales:** Marc, el centre de control d'un gratacel (la ciutat de neó pel finestral i pantalles de càmeres); Alba, un
  parc abandonat entre edificis.
- **Abast:** pla complet primer i després el món 1 de cada sala.
- **Gacha:** criatures noves del planeta, com a l'Abisme (4 per camp).

### Mons (08/12)

| # | Mecànica | Què passa |
|---|---|---|
| 1 | **Cinta transportadora** | Trams de cinta que porten els enemics més ràpid i mouen la ferralla. |
| 2 | **Semàfors** | Trams amb semàfor: en roig els enemics es paren i s'amunteguen; en verd ixen de colp. |
| 3 | **Hologrames** | Anuncis hologràfics que fan enemics falsos: les criatures hi disparen i perden tirs. |
| 4 | **Ferralla que es reconstruïx** | Els enemics deixen ferralla en morir; si no la trenques amb mal en zona, es torna a muntar un enemic. |
| 5 | **Apagons** | Cada poques onades, apagada: les criatures que no estan al costat d'un generador es paren. |
| 6 | **La Torre central** | Món final: el gratacel més alt, es puja planta a planta fins al nucli; totes les mecàniques juntes i el cap gran. |

**Món 1 (enemics compartits per les dues sales):**
- Enemic nou: la **Bateria inflada** (s'unfla en rebre colps i, en morir, rebenta i empeny les veïnes cap avant).
- Caps: **El Tamagotchi oblidat** (onada 30: demana atenció; si no l'ataques, creix) i **El Televisor de tub**
  (onada 50: emet estàtica que encega les criatures).

### Criatures (gacha de la Metròpoli): les primeres, una per camp

- **Engranatge π** (alg): cada volta completa (2π) dispara una ràfega circular.
- **Braç robòtic bucle** (prg): repetix l'últim colp (for) sobre el mateix enemic, cada volta un poc més ràpid.
- **Transformador d'alta tensió** (maq): dona corrent a les criatures del costat; aguanta els apagons.
- **Semàfor lògic** (dad): portes AND/OR; en roig para els enemics que complixen la condició.
- **Arrel trencaasfalt** (mnt): arrels que trenquen l'asfalt davall del camí, frenen i fan mal; creixen cada onada.
- **Trampa de càmera** (pin): el flaix marca l'enemic i totes li peguen més.
- **Colom missatger** (fau): arreplega ferralla i la llança contra els enemics.
- **Hotel d'insectes** (cns): n'ixen abelles i marietes que piquen en zona.

### Fet: el planeta, les sales i la Matrícula que t'hi endus (08/12)

- **Només a la versió de proves** (`TD_METRO_LIVE = false`): a la web publicada el planeta es veu com abans («???», amb la
  boira) i no s'hi pot anar, perquè encara no té mons ni criatures. Quan els tinga, posar `TD_METRO_LIVE = true`.
- **Planetes de l'acte 2** (`TD_A2_PLANETS`, `TD_MODE_PLANET` a data.js): cada planeta amb les seues dues sales i el
  planeta d'on ve la Matrícula que t'hi acompanya. Sales `mti` (el gratacel, Informàtica) i `mtf` (el parc, Forestal);
  mons 401-406 i 501-506 (`tdClearedIn`). Les coses només de l'Abisme (la foscor dels mons 3-6, la gemma, la forma
  abissal, el fons de mar dels banners) miren `TD_MODE_PLANET[mode] === "abisme"`.
- **Com s'hi arriba** (igual que de la Terra a l'Abisme): amb els 6 mons de l'Abisme de la teua sala superats
  (`tdA2Unlocked`), a la fitxa de l'Abisme del mapa ix «Abans d'eixir de l'Abisme, què t'endus?» amb les teues
  Matrícules de l'Abisme (`tdA2PickHtml`). En eixir: `td.a2.taken.abisme[sala]` i `td.a2.reached.metropoli[sala]`
  (`tdA2Arrived`). La fitxa de la Metròpoli porta «🏙️ Baixar a la Metròpoli» al vestíbul. Correu: «Arribada a la
  Metròpoli» (diari de bord).
- **La Matrícula de l'Abisme, ferida** (`tdA2Carry(sala, planeta)`, `tdA2FromPrev`, `tdWoundOf`): fases 0-3 pels mons
  superats a la Metròpoli, com a l'Abisme; la 4 (abissal) i la gemma només a l'Abisme. De moment, el dibuix és el de
  sempre amb el filtre de fase (`ph-generic`); la forma pròpia de la Metròpoli, més avant.
- **Vestíbul** (`tools/sala-metropoli.js` → `js/data/td-metro-art.js`, `TD_METRO_HALL_ART`; es pinta com una sala de
  la nau, `tdOpenShip("metropoli")`): la plaça al peu de les torres, de nit. Porta del gratacel (cian, `sala:mti`),
  reixa del parc (verda, `sala:mtf`) i el raig de la nau al mig (`go:control`). En eixir d'una sala s'hi torna
  (`tdLeaveRoom`), i l'ordinador i la motxilla de la nau porten a l'últim planeta (`tdA2Last`).
- **El gratacel** (`TD_METRO_I_ART`): la sala de control a l'últim pis, la ciutat de neó pel finestral. Ascensor
  (eixida), la pantalla de la ciutat (mons), càpsula de refrigeració (cristall), arxiu de discs durs (estudiar),
  escriptori de control (grimori), mur de càmeres (bestiari), projector hologràfic (invocar), base de drons (correu).
- **Distribució:** cada sala té la de les sales d'abans del mateix jugador (no la mateixa a totes dues): el gratacel, la
  de l'Estació del Silenci (i l'Informàtica de la Terra); el parc, la de la Cúpula de kelp (i el bosc). Regla per als
  planetes que vinguen.
- **El parc** (`TD_METRO_F_ART`): un parc abandonat entre edificis. Reixa (eixida), l'arc vell de pedra al fons a l'esquerra
  (mons), el fanal vell al fons a la dreta (cristall), el quiosc a la paret dreta (estudiar), el banc amb el grimori, el tauler d'anuncis (bestiari), el
  cercle de flors que trenquen l'asfalt (invocar), la bústia roja (correu).
- Bestiari, grimori de la nau i préstecs ja tenen la pestanya de la Metròpoli quan hi has arribat.

### Fet: la Metròpoli, món 1 · la Cinta (09/12)

- **Mons 401** (gratacel, «La Cinta de l'Obsolescència») i **501** (parc, «La Cinta de la Ferralla»): el mateix traçat
  (una S que entra per baix a l'esquerra i puja fins al cristall de dalt a la dreta) i les mateixes onades; `metro: true`.
- **Cintes transportadores**: són `currents` (com les corrents de l'Abisme: els trams porten les distraccions ×1,7), però
  es dibuixen com cintes amb ratlles que avancen i un rodet a cada punta (`tdbBeltsArt`, `td/8-metropoli.css`).
- **Fons** (`03-fons.js`): Informàtica, la ciutat de nit vista des de dalt (`tdbNeonCityBackground`: carrers, terrats
  amb rètols de neó, antenes i finestres); Forestal, el parc abandonat (`tdbScrapParkBackground`: asfalt clivellat amb
  herba, copes d'arbres i munts de ferralla). L'avinguda té la vora cian o verda.
- **Enemics** (compartits per les dues sales, mateix dibuix de neó que les de la Terra; les de sempre no canvien de pell):
  - **Bateria inflada** (`bateria`, feble a aigua, forta contra elèctric): cada colp la unfla (`swell`, fins a ×1,6, el
    dibuix creix, `tdbGrowArt`); en morir rebenta i empeny cap avant les del voltant (`burst`: 150 de radi, 110 × la unfor).
  - **El Tamagotchi oblidat** (cap de l'onada 30; feble a arcà, fort contra físic): si passa 3 s sense rebre colps, cada
    segon creix i guanya un 6 % de vida (fins a +80 %) (`needy`, `e.hitAt`).
  - **El Televisor de tub** (cap de l'onada 50; feble a elèctric, fort contra físic): cada 6 s fa neu i les criatures de
    prop (230) queden enceguides 2 s (`static`: `sleepT` i la classe `tvstatic`).
  - Les habilitats noves respecten l'oblit del Narval (no rebenta ni s'unfla oblidada; la Bombona tampoc esclata).
- **Artefactes del Televisor** (cada sala el seu, per `world`): **Antena de conill** (`antenaconill`, Marc, branquies,
  +12 % d'abast: dues varetes amb boletes que s'encenen) i **Corona de cables reciclats** (`coronacables`, Alba, cap,
  +12 % d'abast: cables de colors trenats, tres clavilles i una bombeta).
- Balanç provisional (vida ×1,2): s'ajustarà quan hi haja les criatures de la Metròpoli.

### Criatures de la Metròpoli (09/12)

**Normes (de l'usuari):** des d'èpica (inclosa) totes tenen una habilitat pròpia; les comunes i rares són bàsiques (o amb
un toc propi). Des de llegendària (inclosa), animació pròpia (res d'efectes genèrics). Totes d'un sol element, excepte
les Matrícules d'Honor. 4 per camp (comuna o rara, èpica, llegendària, mítica) i 2 comunes per jugador.

**Pla del gratacel (Marc, decidit 09/12):**

| Camp | Comuna / rara | Èpica | Llegendària | Mítica |
|---|---|---|---|---|
| alg | **Àbac de neó** (rara): llança les boletes de les varetes; quan en buida una (10), es recarrega sencera de colp | **Engranatge π** ✓ | **Fractal de neó**: l'impacte es dividix en 3 còpies menudes que salten a les veïnes, i cada una igual, fins a 3 nivells | **Rellotge de la torre**: aritmètica modular; cada 12 tirs (una volta) rebobina totes les distraccions 12 s enrere pel camí |
| prg | **Braç robòtic bucle** ✓ (comuna) | **Dron depurador**: deixa breakpoints al camí; la primera que hi passa es queda parada 1,5 s | **Satèl·lit de ping**: fa ping a una distracció; com més tarda la resposta (més lluny del satèl·lit), més fort el colp de resposta, que cau del cel | **Git de la ciutat** (merge conflict): ajunta dues distraccions en una (la vida se suma), però el conflicte els fa mal continu i les marques <<<< i >>>> les alenteixen fins que es resol (mor) |
| maq | **Transformador** ✓ (comuna) | **Escala mecànica**: un tram amb escala que va en contra (frena i empeny enrere) | **Grua torre**: deixa caure una biga d'acer al llarg del camí (mal en línia i atordiment) | **Accelerador de partícules**: les partícules giren a l'anell cada volta més ràpid; a la velocitat de la llum, col·lisió i explosió |
| dad | **Semàfor lògic** (rara): portes AND/OR; en roig para les que complixen la condició | **Radar de velocitat**: multa les ràpides; més mal com més corren | **Mapa de calor**: els trams per on més distraccions han passat es tornen rojos i hi fa més mal | **Bessó digital**: clona la criatura més pròxima que més mal fa, un poc més forta; cada onada canvia a una altra (l'anterior queda en espera); si no en pot clonar cap, dispara projectils normals |

**Pla del parc (Alba, decidit 09/12):**

| Camp | Comuna / rara | Èpica | Llegendària | Mítica |
|---|---|---|---|---|
| mnt | **Dent de lleó** (comuna): llança llavors de vilà que planegen | **Arrel trencaasfalt**: arrels que trenquen l'asfalt davall del camí, frenen i fan mal; creixen cada onada | **Heura**: s'estén pel camí tram a tram i frena on cobrix; cada onada creix un tram | **Ailant, l'arbre del cel**: un arbre com l'Yggdrasil damunt d'una illa flotant; cada pocs tirs solta un núvol de fulles daurades sagrades que es repartixen pel mapa; on cauen, brollen i fan mal a les que passen durant l'onada |
| pin | **Trampa de càmera** (rara): el flaix marca la distracció i totes li peguen més | **Anemòmetre de terrat**: ràfegues de vent que empenyen enrere les que passen | **Estació de qualitat de l'aire**: com més distraccions a l'abast, més puja l'índex (barra de colors); en roig, alerta que alenteix i fa mal a totes les de l'abast | **Sismògraf**: mal en zona que lleva més com més vida total hi ha dins del seu abast |
| fau | **Colom missatger** (comuna): arreplega ferralla i la llança | **Cérvol perdut a la ciutat**: llança les banyes; com més distraccions té a prop, més nerviós i més ràpid llança (fins a ×2); cada pocs tirs, bot d'esglai i solta les dues banyes alhora | **Falcó pelegrí**: picat que travessa en línia totes les d'un tram | **Rat penat del pont** (home-rat-penat tecnològic, dret, amb ales de varetes metàl·liques): ecolocalització; l'ona rebota en les distraccions i l'eco salta en cadena, més mal a cada rebot |
| cns | **Punt verd** (comuna): llança envasos reciclats | **Hotel d'insectes**: n'ixen abelles i marietes que piquen en zona | **Compactadora de ferralla**: arreplega la ferralla de les que moren i la premsa en un cub; el llança contra la més forta (més ferralla, més mal) | **Horta urbana**: cultiva; cada onada cull i dona maná i millora les criatures del voltant |

- **Engranatge π** (`engranatge`, gratacel `mti`, alg, **èpica** des del 09/12 (abans rara: només van canviar dany i abast), físic; dany 18, 1 tir/s, abast 290, 55 de maná,
  `role: "gear"`): un engranatge de neó de sis dents amb π a l'eix (`js/td/art/08-criatures-metropoli.js`). Llança la dent
  de dalt (`tdbGearShot`) i gira 60° (`.gw`, `tdbGearTurn`); la dent llançada fa la volta i torna a créixer en 5 tirs
  (`.gti.grow`). Al sisé tir (la volta, 2π) l'especial `gir` (`tdbGearBurst`, estallit `gear`): les sis dents ixen girant
  cap a fora i peguen a tot el que hi ha a 210 (×2). Demo: escena `gear` (grups de quatre). DPS sol (W=201): 50 (èpiques
  de l'Abisme: 42-56).

- **Braç robòtic bucle** (`bracrobot`, gratacel `mti`, prg, comuna, físic; dany 12, 1,5 tirs/s, abast 230, 30 de maná,
  `role: "single"`): un braç de cadena de muntatge amb «for» al panell de la base; llança la pinza del canell (`.al`, gira
  cap on va) lligada al canell per un cable (`cable: true`, `.tdb-cable`, es recull en pegar) i n'hi torna a créixer una. La base,
  centrada damunt del cercle de col·locació. Sense habilitat (ho va voler així l'usuari). DPS sol (W=201): 16 (Coral git 18).

- **Transformador d'alta tensió** (`transformador`, gratacel `mti`, maq, comuna, elèctric; dany 9, 2 tirs/s, abast 220,
  30 de maná, `role: "single"`): el nucli amb les dues bobines i dos borns d'alta tensió; llança l'espurna de l'arc que hi
  salta entre les puntes. DPS sol (W=201): 30 (contra notificacions, febles a elèctric; sense element, uns 15).

- **Àbac de neó** (`abac`, alg, rara, arcà; dany 16, 1,5 tirs/s, abast 250, 55): tres varetes de deu boletes (`.v0-2 .i0-9`);
  llança la boleta de més a la dreta de la vareta que toca (`tdbAbacShot`, ix de la boleta mateixa) i, buida la vareta,
  s'omple de colp (`.refill`, entren lliscant). DPS sol (W=201): 26.
- **Fractal de neó** (`fractal`, alg, llegendària, buit; dany 22, 0,8 tirs/s, abast 300, 120): el triangle de Sierpinski
  (els nivells s'encenen per torns, `.lv`); llança, d'un en un, els triangles del mig (els invertits, `.inn .k0-3`; ixen i tornen a créixer, `tdbFractalShot`) i en pegar es dividixen en tres que salten a
  les veïnes a 170 (`tdbFractalSplit`, estallit `frac`), cada nivell ×0,6 i més menut, fins a 3 nivells. Demo: `fractal`.
  DPS sol (W=201): 79 (llegendàries: 62-70; la Turbina, de zona, 193).
- **Rellotge de la torre** (redissenyat el 10/12: torre amb porta, teulada i campana que sona en disparar, esfera amb
  números romans i un escombrat de llum, pèndol que oscil·la; la rebobinada, una esfera fantasma animada: creix girant,
  agulles i escombrat que fan tres voltes enrere, anell de fletxes al revés, ones de campana i es plega) (`rellotgetorre`; `rellotge` ja era el Rellotge de CPU de la Terra, alg, mítica, arcà; dany 45, 0,9 tirs/s, abast 300, 150, `role: "torre"`): l'esfera
  amb dotze marques (`.tk .k0-11`); llança la marca on apunta l'agulla (`tdbTowerClockShot`; torna a créixer en una volta)
  i l'agulla avança una hora (`.mh`, `tdbTowerHands`). Als 12 tirs, l'especial `rebobina` (`tdbRewind`): totes les
  distraccions tornen on eren fa 12 s (`e.hist`, cada mig segon, només si n'hi ha cap a la partida, `tdb.rewind`); els caps,
  la meitat del tros. Animació pròpia: esfera fantasma gran amb les agulles girant cap enrere (estallit `rewind`) i les
  distraccions amb un rastre (`.rewound`). DPS sol: 45 (més la rebobinada, que el bot no compta).
- **Dron depurador** (`drondebug`, prg, èpica, elèctric; dany 24, 0,9 tirs/s, abast 260, 80, `role: "debug"`): va volant pel
  mapa (`roam`, `tdbRoam`: patrulla el camí amunt i avall per un costat, a 80, sense quedar-se damunt de cap) i llança el
  punt roig del breakpoint (`.al`); en pegar, el breakpoint es queda clavat al camí darrere de la distracció
  (`tdbBreakpoint`, capa `tdb-lines`, bateguen) i la primera que hi passa s'atura 1,5 s (caps 0,6; `tdbBreakpointsTick`,
  «⏸ breakpoint»). Tres per dron, 20 s cada un. DPS sol: 46.
- **Satèl·lit de ping** (`satelit`, prg, llegendària, elèctric; dany 22, 0,75 tirs/s, abast tot el mapa (4000), 120,
  `role: "ping"`): orbita per damunt del mapa (`roam.orbit`, una el·lipse al voltant del camí) i fa
  ping (un anell que hi viatja, els arcs de la parabòlica s'obrin, `.pinging`); en arribar diu la latència (40-540 ms
  segons la distància) i, passada, cau del cel el raig de resposta (estallit `pong`, «pong!») amb ×(1 + 1,6 · distància
  / 800) (`tdbPingHit`, `tdbPingsTick`). DPS sol: 76.
- **Git de la ciutat** (`gitciutat`, prg, mítica, buit; dany 40, 0,9 tirs/s, abast 300, 150, `role: "git"`): el graf de
  commits (el corrent puja per les branques, `.trunk`; els commits s'encenen per torns); llança els commits d'un en un
  (`.cm .k0-6`, tornen a créixer; `tdbGitShot`). Cada 6 tirs, l'especial `merge` (`tdbGitMerge`, regla de l'usuari, 10/12):
  apunta a dues distraccions (la més avançada de l'abast i la més pròxima a ella, a 170) i hi llança dues boles daurades
  alhora (`.gitgold`); quan arriben totes dues, el merge (`tdbGitResolve`), amb una branca que les unix (`tdbLink`).
  Si són del mateix tipus, es fusionen i la més avançada mor («git merge ✓»). Si són diferents, mor la que té menys vida i
  hi ha conflicte («git merge: CONFLICT», `<<<<` i `>>>>` damunt un moment): a l'altra se li lleva tota la vida que li
  quedava a la menuda (directament, sense escuts). Un cap no mor mai per un merge. Colp a colp, uns 41 DPS.
- **Escala mecànica** (`escala`, maq, èpica, físic; dany 32, 0,9 tirs/s, abast 270, 80): de perfil, els graons corren cap
  avall (`.st`) i el passamà es mou; llança el graó de dalt (`.al`). Cada 5 tirs, l'especial `escala` (`tdbEscala`): posa
  trams de 170, un a cada creuament del camí dins de l'abast en totes les direccions (com el Contrafoc, `tdbEscalaSpots` amb
  `tdbFireSpots`; si no n'hi ha cap, al punt més pròxim), que van en contra 4 s (`tdb.escales`, capa `tdb-lines`, «⇣ en contra»): les
  distraccions que hi són van cap enrere a ×0,3 (es queden encallades a l'entrada); els caps només van a ×0,45
  (`tdbEscalaK` a `tdbSpeedMult`). En triar el buit es veu on posarà el tram (`tdbEscalaSpot`, a `tdbPreview`). DPS sol: 33
  més el tram.
- **Grua torre** (`grua`, maq, llegendària, físic; dany 26, 0,8 tirs/s, abast 300, 120): el braç es gronxa (`.jib`), el
  ganxo puja i baixa (`.hk`) i el llum de dalt parpelleja; llança la biga menuda del ganxo (`.al`). Cada 5 tirs, l'especial
  `biga` (`tdbBiga`): el braç gira cap a la més avançada de l'abast i hi deixa caure una biga d'acer de 170 al llarg del
  camí, centrada en ella. Animació pròpia: l'ombra creix, la biga cau recta de dalt, bota i fa pols; en tocar terra (0,55 s,
  `tdbBiguesTick`) «CLANC!», sacsejada, ×3 a totes les de davall i atordiment 1,2 s (caps 0,5). DPS sol: 68.
- **Accelerador de partícules** (redissenyat el 10/12: plataforma, tubs del feix, imants amb bobines i un llum que
  s'encén en cadena al ritme de les partícules, partícules amb estela, detector que gira, anell que es torna blanc a prop de
  la llum i flaix blanc al mig en xocar) (`accelerador`, maq, mítica, elèctric; dany 34, 1 tir/s, abast 300, 150, `role: "accel"`):
  l'anell amb imants i dues partícules que hi giren de veritat (`offset-path`), cada tir més ràpid (`--lap`, de 2,2 s per volta
  a 0,25 s; `tdbAccelShot`/`tdbAccelLap`); a prop de la llum els imants parpellegen i la «c» brilla (`.light`). Llança una
  partícula des de l'anell. Al vuité tir, l'especial `colisio` (`tdbCollide`): flaix a l'anell, un raig fins al grup més
  gran de l'abast i l'esclat (estallit `collide`: flaix, tres ones i raigs, «E = mc²», sacsejada) que pega ×2,5 a totes les
  de 170. DPS sol: 212 (Catxalot 219).
- **Semàfor lògic** (`semaforlogic`, dad, rara, elèctric; dany 15, 1,4 tirs/s, abast 250, 55, `role: "semafor"`): llança
  les seues llums per torns (`.lt .l0-2`); la roja és la porta AND: si la distracció és ràpida (≥ 70) I feble (≤ mitja
  vida), parada 1,2 s (caps, un terç), si no, un instant (`tdbSemaforShot`/`tdbSemaforHit`). DPS sol: 28.
- **Radar de velocitat** (`radarvel`, dad, èpica, elèctric; dany 22, 1 tir/s, abast 290, 80, `role: "radar"`): llança
  multes (`.al`), més mal com més corre (×0,6-2, `tdbRadarK`), la pantalla diu els km/h; cada 5 tirs, l'especial `multa`
  (`tdbMulta`): flaix a la més ràpida, ×3 i mitja velocitat 3 s (`e.fineT`). DPS sol: 48.
- **Mapa de calor** (`mapacalor`, dad, llegendària, foc; dany 46, 0,9 tirs/s, abast 300, 120, `role: "heat"`): compta el
  trànsit per trossos de 40 del camí (`tdb.heat`, 08-bucle.js) i el pinta damunt del camí dins de l'abast (`tdbHeatDraw`,
  de blau a roig); pega fins al doble als trossos roents (`tdbHeatShot`, llança els píxels de la pantalla, que parpellegen
  i tenen una línia d'escaneig). Cada 6 tirs, l'especial `calor` (`tdbCalor`): els trossos roents (≥ 60 %) esclaten, ×2.
  DPS sol: 33 (sense trànsit; amb el camí roent, uns 66).
- **Bessó digital** (`besso`, dad, mítica, buit; dany 60, 1 tir/s, abast 300, 150, `role: "besso"`): clona la criatura de
  prop (abast ×1,3) que més mal ha fet (`t.dealt`, nou: el mal de cada criatura) i dispara com ella, amb el seu projectil
  i, en pegar, el seu efecte; també les seues habilitats cada «every» tirs (`tdbBessoShot`; un 15 % més fort que la més
  forta de les dues). Es veu en holograma cian damunt del cub (`.holo`, `tdbBessoHolo`). Cada onada canvia (la d'abans,
  una onada en espera; `tdbBessoPick(t, true)` a `tdbStartWave`); sense ningú per clonar, dispara els seus cubs. DPS sol: 43.
### Criatures del parc (Alba, mode `mtf`, 14/12)

Dibuixos: els esbossos aprovats (`tools/esbossos/esb2.js`) passats al joc a `js/td/art/09-criatures-parc.js`, amb les peces
que llancen per damunt (`.pc.k0…`: ixen volant i tornen a créixer, `tdbPc`). Codi: `js/td/battle/10-parc.js`
(`tdRolsTir`: els tirs; `TD_SPECIAL_FX`: les habilitats; `tdbParcTower`/`tdbParcTick`/`tdbParcWave`/`tdbParcKill`: els
ganxos de 08-bucle.js i 04-criatures.js). CSS: `td/10-parc.css`. DPS sol del bot (W=301, criatura a nivell 1):

| Camp | Criatura (id) | Rar. | El. | Què fa | DPS |
|---|---|---|---|---|---|
| mnt | Dent de lleó (`dentlleo`) | comuna | natura | bufa les 12 llavors de la bola, que planegen | 14 |
| mnt | Arrel trencaasfalt (`arrel`) | èpica | natura | trossos d'asfalt; arrels davall del camí (on li passa per davant, `tdbEscalaSpots`) que frenen i fan mal i creixen cada onada (×3 com a molt); cada 6, `trenca` (×2,5, parades 0,6 s) | 47 |
| mnt | Heura (`heura`) | llegendària | natura | fulles; l'heura cobrix trams del camí (80, +50 per onada, fins a 300), frena i fa mal; cada 6, `enfila` (×2, parades 1 s) | 61 |
| mnt | Ailant (`ailant`) | mítica | arcà | fulles daurades; cada 5, `fulles`: 6 clapes daurades per tot el mapa que fan mal fins al final de l'onada (12 com a molt) | 104-128 |
| pin | Trampa de càmera (`trampa`) | rara | elèctric | `role: "mark"`: el flaix marca la més forta (+30 % de mal de tothom) | 30 |
| pin | Anemòmetre (`anemometre`) | èpica | físic | cassoletes que empenyen 14 enrere; cada 5, `rafega` (×1,5 i 70 enrere; caps 20) | 46 |
| pin | Estació de qualitat de l'aire (`qualitat`) | llegendària | elèctric | `role: "aqi"`: índex = distraccions a l'abast / 10, el tir fa fins a ×1,8; en roig (≥ 70 %), alerta cada 6 s com a molt (×1,2 i 40 % més lentes 2,5 s) | 68 |
| pin | Sismògraf (`sismograf`) | mítica | físic | `role: "sismo"`: sacsejada en zona (100) que fa ×(1 + vida total de l'abast / (dany × 40)), fins a ×4; cada 6, `terratremol` | 143 |
| fau | Colom missatger (`colom`) | comuna | físic | llança ferralla de terra | 14 |
| fau | Cérvol perdut (`cervolciutat`) | èpica | natura | `role: "cervol"`: les banyes d'una en una; més de pressa com més n'hi ha a l'abast (fins a ×2); cada 5, `esglai`: les dues banyes alhora a les dues més fortes (×2) | 47 |
| fau | Mapatxe del contenidor (`mapatxe`; 22/12, en lloc del Falcó pelegrí) | llegendària | físic | llança el que troba al fem (`projs`: llanda, raspa, poma); cada 5, `robatori`: bota sobre la més forta (×2,5), que rep +35 % de mal de totes 5 s, i dona 8 de maná la primera vegada de cada una | com el Falcó (−7 %) |
| fau | Rat penat del pont (`ratpenat`) | mítica | arcà | `role: "chain"` amb `falloff: 1,15` (cada rebot, més mal) i color propi (`chainC`); cada 6, `ecoloc` (+40 % de mal rebut 4 s) | 184 |
| cns | Punt verd (`puntverd`) | comuna | físic | envasos reciclats | 15 |
| cns | Hotel d'insectes (`hotel`) | èpica | natura | abelles amb picada en zona (60 %, `splash`); cada 6, `picada` (verí 4 s a tot l'abast) | 41 |
| cns | Compactadora (`compactadora`) | llegendària | físic | `role: "compacta"`: cada mort dins de l'abast, una peça de ferralla (fins a 20); el cub va a la més forta, +40 % per peça, i se les emporta totes | 38 (57 amb morts)* |
| cns | Horta urbana (`horta`) | mítica | natura | tomates que esquitxen (55, la meitat); a l'inici de cada onada (`tdbHarvest`), +25 maná i millora de 20 s (`dany`/`ritme` a torns, el sistema del Montecarlo) a les de l'abast | 55* |

\* El bot no les mesura bé: la Compactadora necessita morts (el bot posa vida infinita) i l'Horta és de suport.

Pendent: els mons 2-6.

## Revisió de l'Abisme (08/12)

- **Balanç de les Matrícules** (DPS a nivell 1, sola, `bal.py`): Reserva de la fosa 14 → 22 de mal (41 → 64 DPS);
  Hidra 12 → 15,5 de mal i `darkBonus` 1,4 → 1,08 (fora de la foscor 56 → 72; a fosques igual que abans); Cranc reial
  150 → 111 (128 → 95); Bosc submarí 8,2 → 11,2 (44 → 60). A la foscor la majoria baixa molt: és a posta (cal dur
  criatures de llum o de zona).
- **Correu, préstecs:** es poden demanar i deixar criatures de qualsevol planeta (abans només les de la Terra). En obrir
  «Demanar-li'n una» o «Deixar-li'n una» hi ha pestanyes per planeta (`tdSharePlanet`); la prestada només val al seu
  planeta, com sempre.

### Mapa del sistema solar (10/12)

Només s'hi veuen els planetes desbloquejats (`tdPlanetsShown` filtra per `tdA2Unlocked`): ni els «???» ni la Metròpoli
fins que **tots dos** heu passat el món 6 de l'Abisme (`tdAbyssHeart`: el de la teua sala i el de l'altre, del núvol).


### Món 2 de la Metròpoli: els Semàfors (402 Els Semàfors del Centre · 502 Els Semàfors del Parc, 14/12)

- Mecànica (`lights: [d, cada, roig]`, `js/td/battle/11-metro-mons.js`, `td/11-metro-mons.css`): tres semàfors al camí
  (línia d'aturada al camí i el semàfor al costat, `tdbLightsDraw`). En roig, les que arriben a la línia s'hi paren i
  s'amunteguen (`tdbLightsK`, des de `tdbSpeedMult` amb `tdbMetroK`); en verd ixen de colp (×1,25 un segon, `e.greenT`).
  Cada semàfor va desfasat 1,7 s de l'anterior; l'ambre és l'últim 0,8 s del verd. A l'onada 50 (el camí s'allarga pel
  principi) es desplacen amb `tdbMetroOff`.
- Enemic nou: **Patinet elèctric** (`patinet`): ràpid (76) i fluix (34), es salta els semàfors (`runRed`), cada 4 s
  accelera ×1,5 (`dash`). No ix mai gegant (`noGiant`, nou: `tdGiantTypes` a 01-obrir.js). Feble a físic, fort a elèctric.
- Caps: **L'Embús de l'hora punta** (`embus`, onada 30): cada 5 s, el clàxon fa avançar 45 les del voltant (260). Feble a
  natura, fort a físic. **El Repartidor amb pressa** (`repartidor`, onada 50): es salta els semàfors i cada 6 s agafa una
  drecera (avança 120). Feble a aigua, fort a elèctric.
- Peces del Repartidor (+10 % de ritme): **Timbre de bici** (`timbre`, a la mà de l'ajolot, 402) i **Casc de bici amb
  flors** (`cascflors`, al cap de la granota, 502).
- `needs`: 401 / 501. `hp` 1,05, maná inicial +140. Bot (`td-progres.py`, etapes 3 i 5): Informàtica 39 i 67 (el món 1:
  29 i 48); Forestal 49 a l'etapa 3 (el món 1: 69). A Informàtica hi ha un salt a l'onada 10 (el primer gegant): amb `hp`
  1,15 el bot s'hi queda.

### Món 3 de la Metròpoli: els Hologrames (403 L'Avinguda dels Hologrames · 503 El Passeig dels Hologrames, 14/12)

- Mecànica (`holos: [d, cada]`): quatre anuncis hologràfics al costat del camí (`tdbHolosDraw`); cada «cada» segons, el
  raig de l'anunci projecta dues distraccions falses al camí (`tdbHoloSpawn`: una còpia de les que hi ha, translúcida i
  cian, `def.fake`). Un colp i s'esvaïxen (`tdbKill` → `tdbFakeOff`): les criatures perden el tir. No donen maná, saber
  ni ferralla (`tdbOnKill` les salta), no lleven vides (s'apaguen abans del cristall), no fan esperar l'onada (la
  condició de `tdbWaveDone` no les compta) i s'apaguen als 6 s o en acabar l'onada (`tdbFakesTick`).
- Enemic nou: **Finestra emergent** (`popup`): en morir en salten dues **Creuetes de tancar** (`popupx`, menudes i
  ràpides, `splitInto`). Febles a foc, fortes a arcà.
- Caps: **L'Algoritme de recomanacions** (`recomanador`, onada 30; l'id `algoritme` ja era el cap de la Terra): cada 6 s «recomana» dues
  còpies hologràfiques d'ell (falses, i sense cap habilitat: `tdbEnemyAbility` salta les falses). Feble a buit, fort a arcà. **L'Influencer de la plaça** (`influencer`, onada 50): cada 6 s, els likes li fan
  un escut que para 4 colps (`e.shield`). Feble a aigua, fort a elèctric.
- Peces de l'Influencer (+10 % de dany): **Branquies de LED** (`branquiesled`, 403) i **Pal de selfie florit**
  (`palselfie`, a la mà de la granota, 503).
- `needs`: 402 / 502. `hp` 0,9, maná inicial +200. Bot: Informàtica 19 (etapa 3, dues tirades; amb `hp` 1 eixia 9 o 19,
  segons la sort, al primer gegant) i 33 (etapa 5, `hp` 1); Forestal 39 (etapa 3, `hp` 1,15). Els hologrames fan més mal
  a les criatures d'un sol tir.

### Món 4 de la Metròpoli: la Ferralla (404 El Desballestament · 504 La Deixalleria del Parc, 14/12)

- Mecànica (`scrap: { dur: 4, k: 0,35 }`): cada distracció que mor (no els caps, les gegants, les falses ni les que porten
  `noPile`) deixa un **Munt de ferralla** al camí (`ferralla`, `def.pile`, amb un 35 % de la vida que tenia). Està quiet,
  no dona res i els tirs d'un a un no el veuen (`tdbTargets` el salta): només el trenca el mal en zona. Als 4 s, si encara
  hi és, tremola i es torna a muntar: ix un Robot de ferralla (`tdbPileRise`). El munt fa esperar l'onada.
- Enemic nou: **Robot de ferralla** (`robotferralla`): el que es munta (i també ve a les onades); quan mor ja no en deixa.
  Feble a aigua, fort a físic.
- Caps: **La Grua magnètica** (`gruaimant`, onada 30): cada 7 s l'imant munta ara mateix tota la ferralla del voltant
  (300). Feble a foc, fort a elèctric. **El Gòlem de ferralla** (`golem`, onada 50): a cada quart de vida que perd se
  n'escapen 3 munts. Feble a elèctric, fort a físic.
- Peces del Gòlem (+12 % de maná per onada): **Imant de nevera** (`imant`, a la mà de l'ajolot, 404) i **Corona de
  llandes** (`coronallandes`, 504).
- `needs`: 403 / 503. `hp` 1,1, maná inicial +200. Bot: Informàtica 19 (etapa 3, amb `hp` 1 i 1,1) i 54 (etapa 5, `hp` 1);
  Forestal 59 (etapa 3, `hp` 1): el parc té molt de mal en zona i la ferralla li costa poc.

### Món 5 de la Metròpoli: els Apagons (405 El Barri dels Apagons · 505 El Parc a les Fosques, 14/12)

- Mecànica (`blackout: { every: 3, start: 5, dur: 7, repeat: 22, gens }`): a les onades múltiples de 3, apagada als 5 s
  de l'onada (7 s; torna cada 22 s). El mapa es fa fosc menys els cercles dels tres generadors (`tdbBlackDraw`, una
  màscara); les criatures que no són dins del cercle d'un generador no disparen (`t.sleepT`, `.unpowered`). Els
  generadors es veuen sempre (el radi, ratllat). `tdb.waveStartT` (nou) marca l'inici de cada onada.
- Enemic nou: **Lladre de coure** (`lladre`): a l'apagada, lluny dels generadors, no es veu (`e.shadow`, nou a
  `tdbVisible`) i corre un 50 % més. Feble a llum, fort a ombra.
- Caps: **La Subestació avariada** (`subestacio`, onada 30): cada 9 s, curtcircuit: apagada de 4 s encara que no toque
  (`tdb.forceBlackT`). Feble a aigua, fort a elèctric. **La Nit sense llum** (`nitfosca`, onada 50): les criatures de prop
  (230) sense generador s'apaguen. Feble a foc, fort a ombra.
- Peces de la Nit (+12 % d'abast): **Branquies fosforescents** (`branquiesfosfo`, 405) i **Corona de cuques de llum**
  (`coronacuques`, 505).
- `needs`: 404 / 504. `hp` 1,4, maná inicial +220. Bot: Informàtica 29 (etapa 3, amb `hp` 1,15 i 1,4) i 59 (etapa 5, amb
  `hp` 1,15); Forestal 49 (etapa 3, amb `hp` 1,15). Sense tornar a mesurar amb 1,4 a l'etapa 5 ni a Forestal.

### Món 6 de la Metròpoli: la Torre central (406 La Torre Central · 506 La Torre del Parc, 14/12)

- Totes les mecàniques juntes: dos semàfors, dos anuncis hologràfics, la ferralla (4,5 s, 30 %) i els apagons (cada 4
  onades; tres generadors).
- **Planta a planta**: quatre traçats (`layouts`) pels carrers d'una quadrícula (y 150 / 450 / 760, x 400 / 800 / 1200),
  amb els buits dins de les illes (valen per a tots). Amb `floors: true`, cada 10 onades es puja a la planta següent per
  ordre (`tdLayoutPick`; abans era a l'atzar, com al TFG) i la pantalla fa una pujada (`tdbFloorUp`, «PLANTA N»; la
  quarta és «EL NUCLI DE LA TORRE»). Els semàfors i els anuncis es tornen a posar al camí nou (`tdbMetroRelines`, des
  de `tdbRelines`); `tdbMetroOff` ara mira el tros `ext.pre` del camí d'ara.
- Enemic nou: **Guàrdia de seguretat** (`guardia`): les distraccions que van a prop seu pel camí (130) reben un 40 % menys
  de mal (`e.guarded`, a `tdbDamage`). Feble a arcà, fort a físic.
- Caps: **L'Ascensor espatllat** (`ascensor`, onada 30): cada 8 s puja (avança 150) i, mentre puja (1,2 s), no se li pot
  fer res (`e.liftT`). Feble a elèctric, fort a físic. **El Nucli de la Torre** (`nucli`, onada 50, el cap gran): ho fa
  tot (apagada de 3 s cada 13 s, dues còpies hologràfiques cada 9 s i un escut de 5 colps cada 11 s). Feble a aigua, fort
  a elèctric.
- Peces del Nucli (+12 % de dany): **Targeta d'accés del nucli** (`targeta`, a la mà de l'ajolot, 406) i **Corona de la
  Torre** (`coronatorre`, 506).
- `needs`: 405 / 505. `hp` 1,2, maná inicial +260. El Guàrdia no ix gegant (`noGiant`: un guàrdia gegant blindava tota
  l'onada 10). Bot: Informàtica 12 (etapa 3) i 29 (etapa 5, abans del canvi del guàrdia); Forestal 19 i 64. És el món
  més difícil.
- La Torre puja fins al nucli i s'hi queda (de l'onada 31 en avant, també els caps de la 50, la 70 i la 100).

### Matrícules d'Honor de la Metròpoli (14/12)

Una per sala, la del món 6 (`TD_FORGE`, recepta): són fusions de dues criatures del mateix camp i fan servir el codi
de totes dues. Dibuix: les dues criatures juntes damunt d'una sola base (`js/td/art/09-criatures-parc.js`), amb les
animacions de cadascuna i una brillantor pròpia (`td/10-parc.css`).
- **Ciutat intel·ligent** (`ciutatintel`, dad, foc + elèctric; dany 55, abast 320, 170): Semàfor lògic + Mapa de calor.
  És el Mapa de calor (fins a ×2,2 als trams roents) i, cada 3 tirs, el píxel és la llum roja del semàfor (ràpida I
  feble: parada 1,4 s; `semafor.every`, a `tdbHeatShot`). Cada 6, `calor` ×2,5. DPS sol (W=201, sense trànsit): 79 amb
  dany 40 (ara 55, sense tornar a mesurar).
- **Selva urbana** (`selvaurbana`, mnt, natura + físic; dany 30, abast 310, 170): Heura + Arrel trencaasfalt. L'heura
  cobrix trams del camí (120, +60 per onada, fins a 360) i, cada 5 tirs, les arrels hi esclaten davall (`trenca`, ×3,
  parades 0,8 s). DPS sol (W=301): 137.

## Revisió de l'usuari de la Metròpoli (14/12, tarda)

- **Notes**: el 8 o més d'un examen final dona la mítica del camp **del planeta on s'està** (`tdExamMythic`, state.js;
  abans, sempre la de la Terra). El registre d'estudi deixa **corregir o esborrar** cada nota (botó a cada nota, formulari
  davall; `tdEditExam`): els pergamins de la diferència es sumen o es resten (sense baixar de 0) i, si passa a ser un 8
  d'un final, dona la mítica. Les notes s'identifiquen per la posició (n'hi ha d'importades amb la mateixa hora).
- **Demostracions del grimori**: ja no són `loading="lazy"` (al mòbil algunes no arrancaven); `tddemo.html` avisa amb
  `postMessage` quan ha arrancat i, si en 5 s no ho ha fet, es torna a carregar (dues vegades com a molt,
  `tdArenaWatch`); mentrestant diu «Carregant la demostració…». Cada demostració té el fons del planeta de la criatura
  (`abyss`/`metro` al món de la demostració). Escenes noves al parc amb les distraccions que calen (moltes per a
  l'Estació d'aire i el Cérvol, en filera per al Falcó, molta vida per al Sismògraf…) i, a les que afeblixen (la
  Trampa, l'Estació), l'aliada que en trau profit va després (el camí va de dreta a esquerra).
- **Dificultat** (l'Abisme i la Metròpoli): la vida de les distraccions puja fins a ×2,2 (l'Abisme) i ×1,6 (la
  Metròpoli) a l'onada 30 (`hpRamp`, `TD_ACT2_HP`, `TD_ACT2_RAMP`, a data.js; es fa a `tdbSpawn`). Multiplicar-ho tot
  des de l'onada 1 feia un mur a les primeres onades (al bot, de la 99 a la 9).
- **Peces**: ara 2 i 2 i 2. Ajolot: Antena de conill i Branquies de LED (branquies), Timbre de bici i Imant de nevera
  (mà), **Pell fosforescent** (`pellfosfo`, 405; barret amb estreles fluorescents) i **Pell de circuit** (`pellcircuit`,
  406; la pell de router reservada, amb el barret-router). Granota: Corona de cables i Casc de bici amb flors (cap), Pal
  de selfie florit i **Bastó de ferralla reciclada** (`bastoferralla`, 504) (mà), **Pell de cuques de llum**
  (`cuquesllum`, 505) i **Pell de molsa urbana** (`molsaurb`, 506): cadascuna canvia colors, capa, diadema, punta i
  emblema del llibre. Fora les branquies fosforescents, la targeta d'accés i les corones de llandes, de cuques i de la
  Torre (encara no les tenia ningú).
- **Mons 2-6, més grans i amb dues entrades** (`view: [-300, -150, 2200, 1238]`, `paths`, sense `ext`), alguns trams en
  diagonal; 15-17 buits triats lluny de tots els camins (`tools` no: un script de proves). Els semàfors i els anuncis ara
  són **punts del mapa** (`lights: [x, y, cada, roig]`, `holos: [x, y, cada]`) i valen per a tots els camins que hi
  passen (`tdbMetroPts`), també a cada planta de la Torre. Es veuen **des que s'obri el mapa**, i els generadors i
  l'apagada també (`tdbMetroDraw`, des de `tdbBuildView`). La vida base de cada món és la d'abans (més la pujada fins a
  l'onada 30). Es va provar que cada fuga llevara la meitat de vides (`livesK`, a `tdLivesMult`), però s'ha deixat sense
  posar: ho feia tot més fàcil. El vol del Dron i del Satèl·lit ja no fallen en mons amb diversos camins (`tdbRoam`).
- **Parc**: l'Arrel només fa arrels damunt del camí (`tdbRootsHtml`); l'Heura és una tija amb fulles d'heura que creix
  (les fulles noves ixen una darrere l'altra; a la demostració creix sola cada 6 s, `tdbIvyHtml`); l'Ailant orbita pel
  mapa com el Satèl·lit (`roam`) i la descripció ja no diu Yggdrasil; l'Anemòmetre gira al voltant del pal (`scaleY` +
  `rotate`); el Sismògraf obri esquerdes al mapa que es tornen a tancar (`tdbCracks`); el Falcó torna a la forma de l'esbós (l'usuari: «la d'abans estava bé»)
  amb detalls (casc, bigoteres, anell groc dels ulls, bec ganxut, pit barrat, primàries, cua barrada i urpes) i el picat el fa ell (s'inclina i ix disparat, travessa el tram i torna); el Rat penat, dibuix nou (penjat cap
  per avall d'una biga, orelles-altaveu) i els rebots són ones de so (`sonic`, `tdbSonicDraw`); la Compactadora arreplega
  les distraccions de veritat (arrugades, volen a la tremuja), premsa amb el pistó i, cada 5 tirs, bales de ferralla
  cauen del cel (`blocs`); l'Horta dispara a poc a poc (0,45) i la tomata es queda al terra 5 s i alenteix (`tomato`).
  Més animació a l'Estació (fum segons l'índex), l'Horta (regadora, collita) i l'Ailant.
- **Matrícules**: Ciutat intel·ligent, nova (`role: "ciutat"`): una ciutat en miniatura; llança paquets de dades, posa
  semàfors intel·ligents als creuaments del seu abast que es posen en roig quan hi ha embús (3 o més, 1,3 s) i, cada 6
  tirs, la xarxa de dades (×1,2 i +20 % per distracció enllaçada, fins a ×3). Selva urbana, dibuix nou fet d'una peça
  (llosa partida, arrels, paret de rajoles amb heura i un arbret).
- **Millores de les aliades** (l'Horta, el Montecarlo): ja no són una icona damunt; la criatura brilla del color de la
  millora (dany: roig; ritme: blau; abast: verd; especial: groc) i té un anell de llum amb ones als peus (`tdbApplyBuff`,
  `.tdb-buffed`, td/5-sales.css).
- **Accelerador de partícules**: el feix de la col·lisió va recte, directe al grup (`tdbLink(…, straight)`), no fa arc.
- `tdbLater` (10-parc.js): coses que passen d'ací a uns segons **de joc** (el picat, les bales): abans eren de rellotge i
  ni el ×2 ni el bot les respectaven.
- Bot (DPS sol): Falcó 68, Compactadora 73, Horta 67, Ciutat intel·ligent 212, Selva urbana 137.
- Progrés (`td-progres.py`, que ara posa cada criatura al buit lliure que més camí cobreix, no en l'ordre dels buits: als
  mapes nous l'ordre feia que dues tirades iguals donaren 9 i 19): etapes 3 i 5. Informàtica: món 2, 9 i 27; món 4, 7 i
  32; món 6, 6 i 40. Forestal: món 2, 47 i 49; món 6, 6 i 29. Tot molt més difícil que abans (el món 2 d'Informàtica
  era 39 i 67). La caiguda de l'etapa mitjana és el primer gegant (onada 10).

## Decisions preses sense preguntar (14/12, la tasca «Metròpoli: fer tot el pendent»)

L'usuari va demanar fer tota la llista de `docs/pendent-metropoli.md` sense preguntar res i revisar-ho després. El que es
va triar:

- **Elements del parc**: natura (dent de lleó, arrel, heura, cérvol, hotel, horta), físic (anemòmetre, sismògraf, colom,
  falcó, punt verd, compactadora), elèctric (trampa, estació d'aire) i arcà (ailant, rat penat).
- **Arrel i heura** fan servir els mateixos llocs que l'Escala mecànica (`tdbEscalaSpots`: on el camí passa per davant, en
  totes les direccions) i tenen previsualització en col·locar (`TD_STRUCTS.parc`).
- **Ailant**: les clapes daurades cauen a l'atzar per tots els camins del mapa; duren fins al final de l'onada.
- **Sismògraf**: «com més vida hi ha a l'abast, més mal» s'ha fet relatiu al seu dany (vida total / (dany × 40)), perquè
  servisca igual a la primera onada que a la 100.
- **Estació d'aire**: l'alerta no és «cada N tirs» sinó quan l'índex arriba al roig (amb 6 s d'espera).
- **Cérvol**: el bot d'esglai ocupa el tir d'aquell torn (no tira una tercera banya).
- **Compactadora**: el cub s'emporta tota la ferralla (es torna a omplir amb les morts); el bot la deixa baixa perquè no hi
  ha morts.
- **El bot i el parc**: al banc de proves de W=301 tots els tirs d'un a un donen un 50-55 % del dany nominal (el Braç robòtic
  del gratacel, igual): no és cap error del parc, és com mesura el bot en eixe mapa. Els danys s'han ajustat amb eixe banc.
- **Noms**: `algoritme` ja era un cap de la Terra (L'Algoritme): el de la Metròpoli es diu `recomanador` (el commit del món 3
  el xafava; ho arregla el darrer). `tdbLightsDraw` ja existia (la llum de l'Abisme); el dels semàfors es diu `tdbSemDraw` (el commit del món 2
  el xafava i el del món 3 ho arregla).
- **Món 2**: el primer gegant del món ix d'entre les distraccions «normals» (`noGiant` per al Patinet: un gegant que es
  salta els semàfors llevava 20 vides). La vida del món s'ha triat perquè el bot passe l'onada 10 a l'etapa mitjana.
- **Món 4**: la ferralla la trenca només el mal en zona (era la manera més clara de «si no la trenques amb mal en zona»);
  el munt sí que fa esperar l'onada (o el trenques o es munta).
- **Matrícules**: només n'hi ha dues (la del món 6 de cada sala), fusions de criatures que ja hi eren. Els mons 1-5 de
  la Metròpoli no en donen (al final del món ix el trofeu, `tdbLevelCelebrate`). Si se'n volen més, com a l'Abisme (una per
  món), queden per fer.
- **El món 6 no desbloqueja res**: encara no hi ha planeta 4, així que no hi ha cap «cor» com el de l'Abisme
  (`tdAbyssHeart`).
- **Peces dels caps**: cap a la pell (`pell` amb `skin` faria canviar el barret i la pell); a l'ajolot, mà i branquies;
  a la granota, cap i mà.
- **Horta**: les tomates esquitxen (per a pujar-la de 35 a 55 sense tocar la collita); la millora de les veïnes és la del Montecarlo (`dany` ×1,6 o `ritme` ×1,5, a torns), 20 s; a la demostració
  cull cada 10 s.

## Revisió de l'usuari (15/12, migdia): peces de la Metròpoli, Falcó i Compactadora
- **Efectes de les peces** (stat + efecte de la mecànica del seu món; les d'en Marc i l'Alba del mateix cap, el mateix;
  `stat2` llegit amb `tdArtBonus`): Televisor `bossMetro` (+20 % de mal als caps de la Metròpoli, `tdbDamage`);
  Repartidor `redLong` (el roig dura +0,5 s i les que se'l salten, un 15 % més lentes; `tdbLightRed`/`tdbLightsK`);
  Influencer `holoSkip` (no es disparen hologrames; `tdbTargets`); Gòlem `scrapMana` (+3 de maná per munt de ferralla
  trencat; `tdbOnKill`); Nit fosca `blackSight` (a l'apagada, les criatures sense generador veuen a 120: `t.blind`, el
  mira `tdbTargets`); Nucli `genSlow` (les apagades arriben un 30 % més tard, màxim 60 %; `tdbBlackOn`).
- **Ajolot, idees noves triades per l'usuari** (mateixos ids, per les partides): `antenaconill` → Branquies de cables,
  `branquiesled` → Branquies de pantalla (totes dues amb `noGills`: amaguen les branquies), `timbre` → Esprai de grafiti
  neó, `imant` → Comandament de la tele, `pellfosfo` → Pell de rètol de neó (la clau de pell `fosfo` es queda; barret nou).
- **La mà**: sense braç; el cerclet de la pota, darrere de l'objecte (`tdAxoPaw`). A la granota, el de la mà, darrere
  del bastó (Pal de selfie, Bastó de ferralla).
- **Pells de la granota**: `TD_FROG_SKIN_FX` (body/over): cuques de llum que volen i plaques que s'encenen; asfalt
  granulat amb esquerdes, molsa que creix, la ratlla groga, un brot i heura que s'enfila, espores.
- **Falcó**: `face: true` + `tdbFace` (es gira cap a on dispara; també al picat).
- **Compactadora**: la ulti (`special.manual`) ja no va per tirs: arreplega amb el braç les peces de ferralla de terra
  (`def.bits` dels enemics de metall, `tdbBitsDrop`, i els munts del món 4) i amb 5 (`compacta.need`) la llança. La demo
  porta patinets, robots i el lladre.

## Les Matrícules de l'Abisme imbuïdes a la Metròpoli (15/12, esbossos)
Decidit amb l'usuari: la **Gemma de neó** es dona en passar el món 5 de la Metròpoli i s'imbuïx a l'altar (com a
l'Abisme). Cada forma canvia un dels dos elements per un de ciutat. Esbossos base a `js/td/art/10-mh-metropoli.js`
(`TD_MH_METRO[id] = { name, el, svg }`), encara sense habilitats ni animacions (primer, el vistiplau dels dibuixos).
- Marc: Espiral àuria → **Rotonda àuria** (buit + llum; la cambra del 8 es queda com una rotonda: hi fan una volta i
  reben mal Fibonacci) · Cranc reial → **Cranc del camió del fem** (elèctric + físic; arreplega ferralla de terra com la
  Compactadora, 5 peces → la recollida: un camió recorre el camí) · Estrella de Dijkstra → **Plànol del metro** (elèctric
  + llum; estacions al camí, línia exprés) · Anell de corrent → **Anell d'alta tensió** (elèctric + físic; a l'apagada fa
  de generador; curtcircuit de barri) · Central geotèrmica → **Central nuclear** (elèctric + foc; ona de calor que fon la
  ferralla, alimenta els generadors) · Narval blanc → **Narval radioactiu** (ombra + arcà; tot de radiació: el núvol irradia
  —dosi que puja com més estona hi estan—, a dins no hi ha hologrames, ni saltar-se semàfors, ni amagar-se a fosques;
  les que moren irradiades fan un pols que irradia les del voltant; cada 8 atacs, pluja radioactiva: molt de mal i
  febles. Dibuix: negre i verd contaminat, màscara de gas amb el trèvol al filtre, ullal de neó).
- Alba: Observatori submarí → **Reflector del terrat** (llum + elèctric; il·lumina a l'apagada i desfà hologrames) ·
  Banc de tonyines → **Murmuri d'estornells** (ombra + físic) · Clínica de l'escull → **Farmàcia de guàrdia** (llum +
  natura; potencia i torna el corrent, **sense curar**) · Hidra de les xemeneies → **Hidra biònica** (ombra + elèctric;
  veu a fosques; les tapes de claveguera la fan disparar doble) · Reserva de la fosa → **Jardí vertical** (natura +
  físic; la ferralla de dins es fa jardinera) · Bosc submarí → **Selva de l'autopista** (natura + físic).
- **Formes de pas (fases 0-3) a la Metròpoli** (15/12, esbossos): `TD_MH_METRO[id].phases`. 0 ferida (el dibuix de
  l'Abisme, gris, caigut i esquerdat) · 1 s'hi acostuma (torna un poc el color i la ciutat s'hi enganxa: peces «a»
  per Matrícula) · 2 desperta (tot el color, peces «a» + «b» i la base de neó rosa) · 3 potenciada (la forma de la
  Metròpoli amb restes de l'Abisme: algues i percebes) · 4 imbuïda (`TD_MH_METRO[id].svg`). Encara no s'usen al joc
  (la fase de la Matrícula portada a la Metròpoli continua amb el filtre `ph-generic`).
- **Animacions de repòs** de les formes de la Metròpoli (15/12): `td/12-mh-metropoli.css`, només amb la classe
  `.mtform` (`TD_MH_METRO[id].cls`) per no tocar les de l'Abisme (mateix id). Rotonda: la línia del mig corre i els
  cotxes s'encenen · Cranc: el llum taronja gira, les pinces fan grapa · Metro: el tren va i ve · Anell: l'anguila de
  guspires gira · Central: el vapor puja, el trèvol batega · Narval: taques i fum · Reflector: el feix escombra ·
  Estornells: el núvol respira · Farmàcia: la creu fa pampallugues, els bitxos volen · Hidra: els caps es mouen, la
  visera escaneja · Jardí: les plantes es mouen · Selva: les enfiladisses es gronxen.
- **Transformacions amb història** (15/12, vespre; ho va demanar l'usuari: «no un png damunt de l'altre»): cada fase
  canvia peces concretes (`TD_MH_METRO_STAGE[id](k)`, k = 1-4; la 4 és la forma final). Fetes de prova, la **Hidra
  biònica** (1 nucli al pit amb venes de circuit → 2 cos i colls de metall, la lava es fa corrent cian → 3 potes i cua
  de pistó, dos caps de màquina i el del mig a mitges → 4 tots tres caps i aletes de radiador) i el **Cranc del camió
  del fem** (1 llum taronja → 2 caixa de camió, rodes i la { feta garra → 3 la } també i les llums → 4 caixa plena,
  tub d'escapament, el llum que gira). Les altres 10, amb les històries aprovades (15/12, nit): Rotonda (carril pintat → rampa d'asfalt amb cotxes →
  illes de cases i cap de neó → fanals i senyal) · Metro (una línia → tres i l'estrella a 45° → cinc i l'intercanviador → el
  tren) · Anell (folrat de cable → aïlladors i torreta → l'anguila es desfà en guspires → senyal de perill) · Central (trèvol
  al terra → torre de refrigeració → cúpula del reactor → pal de la línia i núvol) · Narval (blanc tacat → negre des de la
  cua i màscara → ullal a mitges → sencer; un id de degradat per fase) · Reflector (heura → terrat i dipòsit → reflector →
  feix ample) · Estornells (tonyines que es fan ocells → la gran es desfà → bandada amb fanal) · Farmàcia (creu i marieta →
  tendal i parets → prestatges a mig omplir → plena) · Jardí (esquerdes i molsa → paret a mig fer → plena amb l'esquelet de
  l'arc) · Selva (kelp fet heura → pilars → tauler i cartell). Totes les formes 4 conserven ara la silueta de la de
  l'Abisme quan la història ho demana.
- **Habilitats i Gemma de neó** (15/12, nit): ja funcionen. Dades a `TD_MH_METRO_DATA` (data.js: nom, `el`/`el2` de
  ciutat, descripció de cada fase i `phase4`); `tdMhPhaseDef` les fa servir quan la Matrícula és de l'Abisme
  (`metro: true`, `mtT`/`parcT`: pas per fotograma `tdbMhMetroTick`, `js/td/battle/12-mh-metro.js`). `tdMhApply` i
  `tdFormSvg` pinten les fases amb `TD_MH_METRO` (classe `.mtform`). La gemma: `tdA2GemPlanet` (Abisme i Metròpoli),
  `TD_A2_GEM`/`tdA2GemOf` (nom, colors i textos de cada una), la mateixa pestanya Fusió i la mateixa cerimònia
  (`TD_IMBUE_NEO`, `.td-imbue.neo`). A la fitxa, la fase 4 es diu «Imbuïda» (rosa).
  Especials nous (`TD_SPECIAL_FX`): `rotonda` (zona amb mal Fibonacci cada segon), `recollida` (amb 5 peces de
  ferralla de terra, `compacta` + `tdbBitsGrab`; la demo `crancreialMetro` porta enemics de metall), `expres`, `curtcircuit`,
  `fusio` (cremen: `burnSrc`), `pluja` (cada 6 bufades), `focus` (des del pols gran de l'observatori), `murmuri` (des del
  banc de tonyines), `tapes` (`hasteT`: dispara el doble) i `selva` (tres zones al llarg del camí). Passius: `power`
  (corrent a l'apagada, `tdbMhPowered` a `tdbBlackTick`), `darkSight`, `melt` (munts de ferralla fora), `wake` (la
  Farmàcia desperta, no cura), `fog.dose` (la dosi del Narval; hologrames fora; `redLockT`: no es salten el semàfor).
  Provat amb `tddemo.html?d=<id>&w=4`: els 12 fan la forma i l'especial (la Reserva/Jardí no en té, només passius).

- **Atacs propis de ciutat** (15/12, matinada): les formes imbuïdes ja no reciclen animacions de l'Abisme a les fases 4 i 5
  (codi 3 i 4). Noms de fase de ciutat a `TD_MH_PHASES_METRO`: Desconnectada → Reiniciant → Connectada → Sobrecarregada → De neó.
  A la fase Sobrecarregada (codi 3) ja tenen tret propi (`mt.shot` a `TD_MH_METRO_DATA`, executat per `tdbMtShot` a
  `12-mh-metro.js`) i una versió afeblida de l'especial (`weak3`); a De neó, l'especial sencer i potenciat.
  Trets: cotxe (Fibonacci), cub de ferralla, vagó en cadena, arcs elèctrics, neutró, feix de reflector (enlluerna), bandada
  d'estornells, càpsula, test de jardinera, asfalt. Especials nous: rotonda (els carrils giren, no el cercle), cubgegant
  (el cranc recull ferralla dels morts i llança un cub), horapunta, curtcircuit, reaccio (central nuclear elèctrica i de
  llum, il·lumina la foscor), pluja (cercle màgic verd radioactiu sobre els enemics), senyal, murmuri, guardia (farmàcia:
  marietes i abelles, no crancs), raigcombinat (hidra: làsers rojos i raig combinat), jardineres, selva. Especials vells
  eliminats: recollida, expres, fusio, focus, tapes. Les demostracions de fases 4-5 es fan a la Metròpoli (`demo.js`).
- **Retocs** (15/12, nit): els projectils ixen de la criatura (els <animateMotion> nous comencen a l'hora actual, `tdbMtNow`); el raig combinat de la hidra va recte des d'ella; el Jardí vertical té un parterre (`tdMtGardenHtml`, `reserve.garden`) sense terra electrificat; la Central nuclear es connecta amb cables (`cable`), no amb arrels; la pluja radioactiva, més gran i més alta.
- **Pluja radioactiva** (15/12): fa mal en 3 ruixats a tot el que hi ha davall del cercle (no sols a les que hi havia a l'abast en llançar-la), ×0,6 del multiplicador cada ruixat.

- **Matrícules d'Honor noves de la Metròpoli** (15/12, nit): una per assignatura. Dibuixos i animacions de repòs fets
  (`TD_MH_NOVES`, js/td/art/11-mh-metropoli-noves.js; td/13-mh-noves.css); encara no són criatures: falten habilitats i
  receptes. Ids reservats i receptes acordades (mai amb mítiques: llegendària + èpica de la mateixa assignatura):
  - Gratacel fractal (`gratacel`, alg, llum + buit): Fractal de neó + Engranatge π. Tirs que es dividixen en còpies.
  - Nau de ping (`nauping`, prg, elèctric + llum): Satèl·lit de ping + Dron depurador. Una nau que va i ve pel mapa.
  - Mecha de neó (`mecha`, maq, elèctric + físic): Grua torre + Escala mecànica. Punys coet i potada que atordix.
  - Parallamps de la tempesta (`parallamps`, pin, elèctric + aigua; no hi ha element aire): Estació de qualitat de l'aire
    + Anemòmetre de terrat. Llamps i ràfegues que empenyen enrere.
  - Colònia de gats de carrer (`gatscarrer`, fau, ombra + físic): Mapatxe del contenidor + Cérvol perdut. Emboscades.
  - Riu renaturalitzat (`riurenat`, cns, aigua + natura): Compactadora de ferralla + Hotel d'insectes. Trams d'aigua que
    alenteixen i curen; crescuda que arrossega.
  - Pergamins: als mons 1-4 de cada sala (les tres noves i Ciutat intel·ligent / Selva urbana, que passarien del 6 al 4);
    al 5, la versió potenciada; el 6, per decidir.
- **Les dues de prova ja combaten** (15/12): `nauping` i `gatscarrer` són a `TD_DEFENDERS` (rar "mh", sense recepta encara:
  només es veuen a les demostracions, tddemo.html?d=nauping). Combat a js/td/battle/13-mh-noves.js (tirs `laserping` i
  `gat` a TDB_MT_SHOT, especials `abduccio` i `colonia`, pas `tdbMhNouTick` cridat des de `tdbMhMetroTick`).
  Nau: vola amb `roam` (com el Dron depurador), es gira cap on va (`.dir`), escaneja cada 2,5 s (`scan`: hologrames fora,
  les altres marcades). Gats: emboscada ×2 al primer colp a cada una (`e.gats`), esgarrapada (dot d'ombra), `darkSight`.
  La demostració de la Nau fa saltar hologrames (`holo` a l'escena, demo.js).
- **Les sis ja són criatures, amb recepta** (16/12): `gratacel` (401), `nauping` (402), `mecha` (403) i Ciutat intel·ligent
  (404, abans 406) a Informàtica; `parallamps` (501), `gatscarrer` (502), `riurenat` (503) i Selva urbana (504, abans 506)
  a Forestal (TD_FORGE; llegendària + èpica). Combat a 13-mh-noves.js: tirs `fractal` (es ramifica en Y cada 3), `puny`
  (esquitx, `fistR`), `llamp` (salta a una altra, `arc2`), `raig` (alenteix i obri trams de riu `riu`, fins a 3); especials
  `replica`, `potada`, `tempesta`, `crescuda`; pas `tdbMhNouTick2` (ganxo `grapple` a les de metall, ràfega `gust`, el riu
  mulla: `e.wetT`/`e.wet`, que tdbDamage fa servir per a +35 % de mal elèctric). El Gratacel dona corrent (`power`).
  Bot (DPS/100 maná vs mediana): Gratacel 101 %, Nau 121 %, Mecha 114 %, Parallamps 141 %, Gats 155 % aprox. (dmg 34), Riu 133 %
  (Ciutat intel·ligent 164 %, Selva urbana 94 %). tdForgeHow ja no peta si una Matrícula no té recepta.
- **Retocs del 16/12**: la Nau de ping orbita com el Satèl·lit (`roam.orbit`, abast 4000) i el seu tir (`pingcel`) puja
  al cel i cau damunt; com més lluny, més mal (`far`: +1 per cada 500, fins a ×2,2). Elements: Nau llum + ombra; Ciutat
  intel·ligent llum + elèctric (abans foc). El Mecha dispara el puny del dibuix (`.fist` s'amaga mentre vola). El núvol
  del Parallamps, sense vores. Als mons, la Matrícula que donen no es veu fins acabar-los (o tindre ja la recepta):
  «🎓 ??? · una sorpresa» (`tdWorldMhHtml`).
- **Riu renaturalitzat, refet** (16/12): ja no llança res. És `role: "reserve"` amb `reserve.multi` (com la Reserva de la
  fosa: obri un tram de riu a cada tram de camí del seu abast, amb la previsualització en col·locar-lo), `html` =
  `tdbMnRiverHtml`. Quan hi ha distraccions dins, hi passen ones (`waves`: cada 1,1 s, ×1,5) i queden mullades (+35 %
  elèctric). Especial nou, plaga de mosquits (`mosquits`, cada 9 s si hi ha a qui picar): eixams que ixen del riu i
  piquen (dot de natura i alentiment). Bot: 95 % de la mediana. Retirats el tir `raig` i l'especial `crescuda`.
- **Riu, forma** (16/12): cada tram és un rectangle de vora a vora del camí (`TD_RIVER` = { across 116, along 120 }, `tdbMnRiverRect`, girat com el camí; la previsualització també). L'ona que passa és la de l'antiga crescuda, gran, i creua el riu de vora a vora (`.mn-wavecross`).
- **Riu i núvol** (16/12): el riu corre pel camí (horitzontal on el camí ho és), `TD_RIVER.along` 210 i radi 105; l'ona el recorre de punta a punta amb el front de tot l'ample. El núvol del Parallamps (dibuix i tempesta), en capes amb opacitat diferent.
- **Ona del riu** (16/12): va contra les distraccions, cap a l'entrada del camí (`z.flowS`), i es dibuixa dreta i mirant cap on va (`z.flowX`), com la de la crescuda.
- **Balanç de la Metròpoli per raresa** (16/12): DPS objectiu al bot (nivell 1, només dany): comuna 10, rara 20, èpica 28,
  llegendària 38, mítica 75, Matrícula 95 (±15 %). Canvis de `dmg`: Transformador 9→6, Braç robòtic 12→16, Àbac 16→29,
  Engranatge 18→32, Radar 22→16, Cérvol perdut 30→25, Satèl·lit 22→15, Falcó 36→25, Mapa de calor 46→64, Grua 26→40,
  Heura 26→31, Rellotge de la torre 45→86, Sismògraf 34→21, Rat penat 30→15, Horta 150→250, Ailant 40→22, Ciutat
  intel·ligent 50→32, Gratacel 40→52, Mecha 70→78, Gats 40→30, Selva urbana 30→42; ones del Riu ×1,9. Sense tocar (la
  seua força no és el dany directe): Git de la ciutat, Bessó digital, Compactadora. Els mons publicats, igual.
- **Dificultat de la Metròpoli** (16/12): `TD_ACT2_HP.metro` 1,6 → 1,2 i `TD_METRO_EASE` 0,7 (la vida de cada món ×0,7).
  Bot (`td-progres`, món 1): Forestal Nv5★1 49, final 65; Informàtica, el bot no sap jugar l'equip de Matrícules (posa
  comunes i no arriba mai a 170 de maná): cal provar-ho amb equips fixos.
- **Cristall unit** (16/12): acabar el món 6 de la Metròpoli (406/506) la primera vegada dona 100.000 de saber
  (`TD_CRYS_SABER`) i unix els cristalls de tots els planetes d'aquella sala (`td.crysUnion[base]`, camp nou): cada millora
  queda al nivell més alt que tinga en qualsevol planeta (`tdCrysMerge` en canviar de sala) i pot pujar 30 nivells més
  (`TD_UP_EXTRA`, `tdUpMax`), amb el preu més suau (×1,08 per nivell passat el 30, `TD_UP_SOFT`). Reiniciar ho perd.
- **Prova en 3 situacions** (16/12; script de proves: 40 distraccions per tot el camí, 3 a prop del buit més proper al
  camí, 3 a la vora de l'abast). Es deixen les especialistes; s'ajusten les que destacaven o fallaven a les tres:
  Mapa de calor 64→35, Sismògraf 21→14, Horta 250→172, Mecha 78→50, Gratacel 52→46; Dron depurador 24→50, Escala
  mecànica 32→46, Rat penat 15→21, Rellotge de la torre 86→119, Nau de ping 30→37, Fractal de neó 22→29, Satèl·lit 15→22.
- **Retocs del 16/12 (matí)**: l'Heura, l'Arrel i la Selva urbana, en tornar d'un F5 o d'una onada perduda, tenen la
  mida de les onades fetes (`tdbRestore`). El raig de la Nau puja i baixa fins dalt de tot de la pantalla. El Rellotge
  de la torre només rebobina les del seu abast. La pluja del Narval radioactiu fa servir el cercle màgic del Narval
  blanc en verd (`tdbPsyCircle`, amb paleta). La màscara del Narval radioactiu, en disparar, ja no puja: el filtre
  s'unfla un poc. Els generadors de les apagades (`.tdb-gens`) ja no tapen els buits (als mons 5 i 6 no es podia posar
  res en alguns). El Gratacel: les còpies, darrere i arrimades; la de davant, més gran.
- **Bessó digital** (16/12): imita del tot la criatura més forta del seu abast (dany × ritme), sense esperar ni
  saltar-se la de l'onada passada: `tdbBessoBecome` li posa `t.id` = la imitada i `t.realId` = "besso" (dibuix en
  holograma `.besso-holo`, vola si vola, els seus tirs, habilitats i rols de col·locació). Es guarda, es puja, es ven i
  compta per a l'equip com a Bessó (`realId` a la foto de l'onada, `tdbUpCost`, `tdbPruneTeam`, `tdbApplyBuff` amb el
  dany ×boost). Torna a triar a cada onada i quan la imitada ja no hi és.
- **Dificultat de la Metròpoli (en curs)**: `TD_METRO_EASE` 0,5; vida dels mons ordenada (401 0,8 · 402 0,95 · 403 1,05
  · 404 1,15 · 405 1,3 · 406 1,4); Tamagotchi 2700→1800 i Televisor 3300→2200 (15 vides).
- **20/12**: a totes les sales (les de tirades, llibres i portals), a la barra de dalt: 🧭 Sales (`tdRoomsList`, anar a
  la sala de la teua línia de qualsevol planeta on ja has arribat; en proves, a totes) i la L (directe a l'autoescola,
  `goRoomSpot("dgt")`, amb les regles de visita). El món 6 de la Metròpoli dona, a més, un buit més a l'equip a tots els
  planetes (`tdTeamMax`: 6 + Terra 6 + Metròpoli 6). Dificultat de la Metròpoli tancada al bot: vida 401 0,3 · 402 0,8 ·
  403 0,88 · 404 0,92 · 405 1,05 · 406 0,85 (×`TD_METRO_EASE` 0,5). Resultats: ★1 Nv5, món 1: Forestal 100, Informàtica 85
  (a penes); món 2: 49 (no); Nv15★3: món 2 69/99, món 3 59/79; Nv25★5: món 4 87/99, món 5 100/100, món 6 39/69 (el bot
  no sap usar la llum a les apagades). **`TD_METRO_LIVE` = true: la Metròpoli, oberta.**

## (20/12) Les Úniques i la sala de Nadal
Les criatures Úniques (la Granoteta reina i el Tió) serveixen a tots els planetes, amb el dany de cada planeta
(`TD_UNIQ_PLANET`). La sala de Nadal és una sala de la nau a què s'arriba per la trampilla de l'habitació; el seu camp
de proves deixa provar les Matrícules de qualsevol planeta en la seua forma més forta. Detall a `docs/estudi.md`.

## (22/12) La Metròpoli, redibuixada amb precisió
Marc va provar un estil minimalista i el va descartar («han perdut qualitat»): vol **el mateix estil de neó i la mateixa intenció de
cada dibuix, però amb les formes exactes i amb sentit** (proporcions reals, peces que encaixen, simetries calculades, tres gruixos
de línia: contorn, peça i detall). Ajudes: `TD_FI` (`N` traç de neó, `B` peça, `D` detall, `mir` simetria, `pc`) a
`js/td/art/13-metropoli-precisa.js`, que substituïx els dibuixos antics (08-, 09- i 11-) conservant les classes que mouen el combat.
- Fetes: les 8 llegendàries. La pantalla de l'Estació de qualitat de l'aire mostra la
  lectura de veritat (`.aqiv`).
- Fetes també les 8 mítiques (22/12): torre amb campanar i esfera de 60 minuts; graf de commits en graella amb HEAD, la ciutat darrere i
  el bloc del conflicte; anell amb vuit imants a la mateixa distància i injectors tangents; cubs isomètrics amb projector; ailant amb
  fulles compostes; sismògraf de tambor amb la massa, el moll i la traça P/S; rat penat amb les orelles de botzina; horta amb la regadora.
- Fetes les 8 Matrícules (22/12), a `js/td/art/14-metropoli-mh.js` (carrega després de 13-, a `index.html`, `tddemo.html` i
  `tdnadal.html`). En cada una es reconeixen les dues criatures de la fusió (p. ex. la Ciutat: el semàfor i la façana de mapa de calor; el
  Gratacel: el Sierpinski i l'engranatge amb la π). El núvol del Parallamps és el que va aprovar Marc, sense tocar.
- Formes de neó (fases 2, 3 i 4; la 0 i la 1 no canvien), a `js/td/art/15-neo-precisa.js` (`TD_NEO.posa(id, k => svg)`): fetes la Rotonda
  àuria (espiral amb creixement φ exacte), el Cranc del camió, el Plànol del metro (línies a 45°) i l'Anell d'alta tensió.
  **Ritme de les formes (Marc, 22/12):** de la 0 a la 2, progressiu (la 2 és el dibuix de la 1 amb un parell de peces de ciutat); el canvi gros,
  de la 2 a la 3 i, sobretot, de la 3 a la 4, que ja és una altra cosa: la Rotonda, un aparcament helicoidal amb el cavallet de rètol; el Cranc,
  un camió del fem de cara; el Plànol, el tren que ix de l'intercanviador; l'Anell, una torre d'alta tensió amb l'anell de corona.
- Tanda 2 (22/12): la Central (dues torres, el nucli obert i el trèvol gegant on era la turbina), el Narval (radiografia: l'esquelet de neó),
  el Reflector (el senyal al cel és el disc de Secchi) i el Murmuri (la bandada en forma de tonyina que bota damunt de la ciutat; `bandada()` reparteix
  els ocells per una espina de Bézier). Arreglat: a la forma 2, el Reflector no té especial i `tdbObsPulse` fallava.
- Tanda 3 (22/12): la Farmàcia (l'edifici és la creu, amb el 24 h), la Hidra (màquina sencera; els caps continuen als punts d'`.aim` i `.lure`), el
  Jardí (torre amb balcons d'arbres i l'arc de portal) i la Selva (tres arbres alcen l'autopista). **Les 36 formes, fetes.**
- **Els gestos de la 5a forma (22/12, nit).** Marc les volia «més polides i personalitzades». El dibuix de la forma 4 està articulat
  (`TD_NEO.J(classe, x, y, dins)`: una peça que gira al voltant de (x, y)) i porta la classe `neo4`. Cada una té repòs, atac (`.atk`) i
  habilitat (`.hab`) propis a `td/15-neo.css`; `js/td/battle/15-neo.js` (`TD_NEO_ACT`) diu quant agafa d'impuls (`w`, `hw`), quant dura
  (`d`, `hd`), quina peça ataca (`k`, a `data-k`) i d'on ix el tir (`boca`). `tdbNeoDo` posa el gest i, al cap de `w`, fa el tir o l'especial
  de sempre. Les formes 0-3 no canvien. El segon del colp de cada `@keyframes` ha de quadrar amb `w`/`hw`. Mal, abans i després: −6 % a +3 %.
  Prova: `tools/proves/gestos.py`.
- Arreglats de pas: la Farmàcia de guàrdia no llançava mai les càpsules (el bucle saltava el seu torn i feia 0 de mal; ara, `mt.dmg` 12);
  les jardineres del Jardí queien tombades; les llums de la ferralla del Cranc comptaven també els tubs d'escapament.
- **El Falcó pelegrí, canviat pel Mapatxe del contenidor** (`mapatxe`; ho va decidir Marc). Lore: el lladre del parc, que ha aprés a
  viure de la Ferralla. `falco` és a `TD_MERGED`: qui el tinguera conserva còpies, nivell, estrelles, equip i favorits. Dibuix a
  `13-metropoli-precisa.js` (`rac`: ell sencer, botant; `boti`: la peça que furta); habilitat `robatori` a `10-parc.js`
  (`.tdb-lladre`); mentre és fora, la tapa cau damunt del contenidor (`.away`) i en tornar ix de colp (`.torna`).
  La Colònia de gats de carrer es fa ara amb el Mapatxe i el Cérvol.

## (22/12) Qui hi vivia abans: les notes perdudes
Cada lloc tenia algú que hi va resistir l'Oblit. La seua firma ix esborrada fins que es troben totes les notes del lloc.
- **Terra:** Elna (bibliotecària) i Bernat (guarda). Ara són dos dels savis de la Terra.
- **Abisme:** Nora (telegrafista de l'Estació) i Marina (bussejadora de la Cúpula). Un any porta amb porta sense parlar-se, per culpa del Silenci.
- **Metròpoli:** R-07, «Set» (robot vigilant del gratacel) i Roser (jardinera del parc). S'ajudaven a recordar.
- **La nau** parla d'ella mateixa. L'última pàgina només insinua l'Invasió creuada: «l'Oblit comença separant dos que es parlaven».
- Un planeta nou: dues persones (una per sala), un vestíbul amb les dues veus, i 8 notes. La pintada del parc és una flor dins del cor (sense inicials: ho va demanar Marc).

## (22/12) Prova de danys de la Metròpoli i les Úniques (`tools/proves/danys.py`)
Nv. 1, distraccions neutres, i després × el multiplicador mitjà de cada element als mons del planeta (vida × quantitat a les onades):
físic 0,79, elèctric 0,86, foc 1,31, natura 1, arcà 1,02, buit 1,03, aigua 1,34, llum i ombra 2.
- **El bot vell enganyava:** `td-bot` i `scen.py` proven contra Notificacions, febles a l'elèctric (×2). Les elèctriques pareixien el doble de
  fortes i es van ajustar massa avall.
- % de la mediana de la seua raresa, elèctriques: Dron depurador 40, Mecha 50, Parallamps 52, Radar 52, Qualitat de l'aire 53, Satèl·lit 54,
  Transformador 55. Per dalt: Àbac 233, Hotel 213, Mapa de calor 190, Nau de ping 157, Horta 156.
- Git de la ciutat (22), Bessó (59) i Compactadora (59) no es mesuren bé amb immortals: maten per fusió, copien o necessiten ferralla.
- Úniques (contra les mítiques de la Metròpoli): Granoteta reina 93 (més l'aura), Tió 148. Es queden igual.
- **Ajust per raresa** (Marc: «ten en cuenta la rareza»): objectiu fix, no la mediana. Comuna 12, rara 20, èpica 32, llegendària 50, mítica 80,
  Matrícula 150 (mitjana geomètrica de molts i pocs enemics × elements); només es toquen les que se n'ixen més d'un 25 %. `dmg`:
  Transformador 6→11, Semàfor 15→25, Trampa 15→18 (a més, marca), Àbac 29→19, Cérvol perdut 25→20, Radar 16→31, Dron depurador 50→80 (a més,
  para), Hotel 26→12, Grua 40→30, Satèl·lit 22→40, Qualitat 22→41, Mapa de calor 35→18, Fractal 29→22, Heura 31→24, Rat penat 21→16,
  Sismògraf 14→11, Horta 172→111, Accelerador 34→45, Ciutat 32→25, Parallamps 36→60, Mecha 50→87, Gratacel 46→31, Nau de ping 37→20.
- Sense tocar: Git, Bessó i Compactadora (no es mesuren així) i Ailant (especialista de grups). Amb la vida ×5, el bot arriba a la mateixa onada
  que abans (±3) als mons 1 i 3 de les dues sales.

## (22/12) La Metròpoli, més difícil
Marc ho va demanar: amb el bot (`tdStats` a Nv. 5 ★2 i Nv. 12 ★3, sense artefactes) era el planeta més fàcil dels tres. `TD_METRO_EASE` passa de 0,5 a
tots els mons a 1,15 / 1,05 / 1 / 0,9 / 0,95 / 0,7 (mons 1 a 6): la vida de les distraccions és més o menys el doble (món 6, +40 %).
Onada on s'encalla el bot a Nv. 5, abans → ara: món 1, 56-80 → 30-48; món 3, 30 → 20-30; món 6, 15-17 → 10-15.
