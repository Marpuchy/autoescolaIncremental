# Planeta 5: la Forja (oberta a la web el 30/12/2026)

## Decidit per Marc (29/12)
- És el primer dels planetes nous.
- **L'Oblit:** el Burnout. El planeta cremava de ganes i s'ha cremat. A la mitat de Marc, el **Sobreescalfament** (màquines que no saben parar); a la d'Alba, la **Cendra**, que tapa el que volia créixer.
- **Per on va cada u:** Marc per dins, per una foneria que baixa fins al nucli. Alba per fora, per un jardí que creix damunt de la cendra.
- **Mecàniques** (res actiu durant l'onada). Món 1, el Calor; 2, la Pluja de cendra; 3, l'Enclusa; 4, dues juntes; 5, les tres (Marc, 29/12); 6, per decidir.
  - **Calor:** prop de la lava les criatures disparen més ràpid, però es calfen i descansen un moment.
  - **Pluja de cendra:** cau a estones i avisa uns segons abans. Mentre cau, a totes les distraccions no se les pot alentir ni controlar, menys les criatures de **foc**, les de **magma** i les estructures.
  - **Enclusa:** la criatura del costat pega més fort com més distraccions cauen prop.
- **Tipus nou: magma.**
- **Distraccions (Marc, 29/12): a cada món només ixen les seues.** Ni les de sempre (notificacions, scroll…) ni les d'un altre món.
- **Peces dels caps finals del món 1:** Branquies de brasa (ell) i Corona de brases (Alba): les criatures aguanten més abans de sobreescalfar-se.
- **La ruta** (cada món, un lloc distint):

| Món | Marc, per dins i cap avall | Alba, per fora |
|---|---|---|
| 1 | Moll de càrrega: carbó i vagonetes | Prat de cendra, amb els primers brots |
| 2 | Sala de les xemeneies: d'ací ix la cendra | Dunes de cendra, quasi sense llum |
| 3 | Nau de les encluses | Columnes de basalt |
| 4 | Sala dels motles | Basses de colors: groc, verd i turquesa |
| 5 | Passarel·la penjada damunt de l'esquerda | Riu de lava, de nit |
| 6 | El nucli, des de dins | La vora del nucli, des de fora |

Al 6 els dos veuen el mateix Cor. En recuperar-lo, les dues mitats es tornen a ajuntar.
- Descartades: la lava que es refreda, els ponts que cauen i els guèisers que espenten.

## Fet
- **Oberta a la web el 30/12** (`TD_FORJA_LIVE = true`, Marc). Fins que els dos no teniu la Glacera, només la silueta (tampoc les notes compten).
- (29/12) **Les dues sales**: `fji` (la Fosa) i `fjf` (el Jardí de cendra). Dibuix: `tools/sala-forja.js`; registre, llum i notes: `js/td/forja.js` (`TD_FORJA_LIVE = false`: a la web no se'n registra ni se'n descarrega res). Tres objectes amagats a cada una: Brau, el fonedor, i Alma, la jardinera. Prova: `tools/proves/forja.py`.
- (29/12) **El món 1 de cada sala**, només en proves: 801, el Moll de càrrega, i 901, el Prat de cendra. Dades: `js/td/data-forja.js`; dibuixos: `js/td/art/28-forja.js`; combat i fons: `js/td/battle/30-forja.js`; moviment: `td/27-forja-combat.css`.
  - **El Calor** (`lava` a la fitxa del món; sistema `calor`): a menys de 185 de la lava es dispara un 50 % més de pressa; amb 9 s seguits disparant, s'han d'aturar 2,6 s. Els buits calents tenen clavills al voltant. Les protegides no s'aturen.
  - **Huit criatures:** Paràbola solar (més mal com més distraccions té a l'abast), Compilador en calent (els uns cremen), Soldador (solda amb la de prop), Porta NOT tèrmica (encén; si ja crema, ×1,6), Violeta del Teide (tres boles de màgia, com va dir Marc), Mostra de cendra (nuvolet que alentix), Sargantana de lava (la cua es queda al camí) i Lliri de foc (s'obri quan en cauen a prop).
  - **Sis distraccions:** el Ventilador espenta les de davant; la Cafetera les accelera; el Procés se'n va al segon pla (−70 % de mal); l'Escarabat corre prop de la lava; la Crosta es trenca amb 16 colps i torna a eixir; el Núvol calfa les criatures.
  - Tipus nou: `magma` (Soldador i Sargantana).
- (29/12) **Set de les huit èpiques i llegendàries**: `js/td/art/29-forja-epiques.js`, `js/td/battle/31-forja-epiques.js`, `td/28-forja-epiques.css`.
  - Sèrie de Fourier (un cercle més per tir; al sisé, la flama sencera), Bucle de forja (l'aro roda pel camí, `t.aro`), Vàlvula de pressió (es beu la calor de les de prop i solta el doll, `t.pres`), Arbre de decisió (quatre fulles segons dues preguntes), Tajinaste (molt d'abast; pluja de flors), Dron tèrmic (marca; més si crema) i Milà del foc (vola de veres, `tdb.milans`, i encén trossos de camí, `tdb.focs`).
- (29/12) **Cinc distraccions per sala** al món 1 (Avís, Vagoneta, Volva i Tortuga de tosca, noves) i **les peces dels caps finals**: `branqbrasa` i `coronabrases` (+12 % de dany i `calor`: es calfen un 40 % més a poc a poc).
- (29/12) **El vestíbul** (`TD_FORJA_HALL_ART`, `tdOpenShip('forja')`), només en proves: les dues portes, el raig de la nau i tres objectes amagats (la campaneta, el guant i el test), de Brau i Alma.

## Enemics i criatures (triats per Marc, 29/12)
Normal · cap de l'onada 50 · cap final:

| # | Informàtica | Forestal |
|---|---|---|
| 1 | Ventilador a tope · Cafetera infinita · Procés en segon pla | Escarabat del foc · Crosta de cendra · Núvol ardent |
| 2 | Hora extra · Fum que tapa · Xemeneia que no para | Remolí de cendra · Pluja àcida · Lahar |
| 3 | Martell automàtic · Cadena de muntatge · Martinet | Escorpí de basalt · Despreniment · Gegant de columnes |
| 4 | Peça defectuosa · Motle trencat · La còpia número mil | Bacteri del sofre · Bombolla àcida · Guèiser cec |
| 5 | Carregador que crema · Curtcircuit · Reunió eterna | Gota de lava · Bomba volcànica · Riu que no s'apaga |
| 6 | Espurna solta · Reactor sense fre · **El Burnout** | Brasa errant · Cor de cendra · **La Gran Cendra** |

| Camp | Comuna o rara | Èpica o llegendària | Llegendària | Mítica |
|---|---|---|---|---|
| Matemàtiques | Paràbola solar | Sèrie de Fourier | Atractor de Lorenz | Fènix fractal |
| Programació | Compilador en calent | Bucle de forja | Recol·lector de brossa | Drac del kernel |
| Màquina | Soldador | Vàlvula de pressió | Martell piló | Alt forn |
| Lògica i dades | Porta NOT tèrmica | Arbre de decisió en flames | Cadena de Màrkov | Dimoni de Maxwell |
| Monts | **Violeta del Teide** | **Tajinaste roig** | Sequoia gegant | Drago mil·lenari |
| Quadern | Mostra de cendra | Dron tèrmic | Torre de guaita | Mapa de colades |
| Fauna | Sargantana de lava | Milà del foc | Iguana rosa del volcà | Salamandra del nucli |
| Conservació | **Lliri de foc** | **Caragol volcànic (llegendari)** | Espasa de plata | Primer bosc |

- **Món 4:** Calor i Pluja de cendra. **Món 6:** el **batec**: el Cor de la Forja batega i, a l'atzar, canvia de lloc les criatures. Avisa uns segons abans. A la primera onada en canvia 2 i cada volta més, fins a 20 a la 100 (o totes, si n'hi ha menys); el colp també es veu i se sent més fort. Cada criatura es queda on ha caigut fins al batec següent.
- **Llegendàries de la segona columna** (Marc, 29/12): Bucle de forja, Vàlvula de pressió, Caragol volcànic i Milà del foc. Les altres quatre, èpiques.
- **Plantes d'Alba, d'ara en avant:** reals, poc comunes i boniques, i també de màgiques inspirades en el mod Botania (només la idea: ni noms ni dibuixos).

## Recordar-li-ho a Marc en fer les Matrícules d'Honor de la Forja
Alguna pot eixir de les plantes màgiques (inspirades en Botania): **boca de lava** (es beu la calor de les veïnes i la torna de colp), **llançapol·len** (no ataca: potencia una altra), **bassal de nèctar** (guarda maná i el torna amb interessos), **campana d'espines** (fa mal al que passa pel costat) i **flor brasera** (crema les restes i dona maná).

## Aprovat i per fer (Marc, 29/12)
- **Les huit peces dels caps finals dels mons 3 a 6**: fetes (`art/31-forja-peces.js`).
- **Les huit llegendàries de la tercera columna**: al joc (29/12). `art/32-forja-llegendaries.js`, `battle/35-forja-llegendaries.js`, `td/30-forja-llegendaries.css`; prova: `tools/proves/forja-llegendaries.py`.
- El balanç de les onades altes: fins que no hi haja èpiques, llegendàries i mítiques no es pot mesurar.

## Falta
- (29/12) **L'arribada: feta.** S'obri quan tots dos teniu el Cor de la Glacera (`tdA2Unlocked`); a la fitxa de la Glacera es tria la Matrícula, com sempre. Correu (`a2-forja-diari`) i còmic «La corda» (`js/td/comic-forja.js`), amb les campanes de bronze que guien al nucli. Prova: `tools/proves/forja-arribada.py`.
- **El doble de criatures** (`tdForjaDoble`, data.js): en arribar al món 6 de la Forja, el límit de criatures iguals es dobla a tots els mons de la teua carrera, i el ×2 del combat dobla damunt (Matrícules: 2 i 4). Correu: `a2-forja-doble`.
- (30/12) **Còmics 2 i 3: fets** («Les campanes callen», amb el món 3, i «Toquen soles», amb el 5), amb la ferrera (`tdCarme`, `js/td/art/36-carme.js`: postura dreta o colpeja; cara normal, cansada o por). **L'últim: fet** («L'últim colp», quan tots dos passeu el món 6), amb el Cor (`tdForjaCorSvg`, `js/td/art/37-forja-cor.js`: sencer, colp o restes), la vitrina (`tdForjaHeart`) i el correu `a2-cor-forja`. L'altra persona ho sap per `forja6` (share.js). Falten la ferrera a la nau, les 12 peces de metall i els records de la Forja a Informàtica i Botànica (els `memo` de ship.js; cal proposar-los).
- **Ordre de Marc (29/12): primer tots els mons, després la resta de criatures.** Mons 2 a 6: **fets** (mapes, llum, mecàniques, distraccions i onades; 29/12). Dibuixos a `art/30-forja-distraccions.js`; el que fan, a `battle/34-forja-distraccions.js`.
- Revisar les animacions de les criatures quan estiguen totes.
- **Les huit mítiques**: al joc (29/12), amb els dibuixos de la segona versió (Marc encara els ha de mirar). `art/33-forja-mitiques.js`, `battle/36-forja-mitiques.js`, `td/31-forja-mitiques.css`; prova: `tools/proves/forja-llegendaries.py`. El Primer bosc florix quan ja han eixit totes les de l'onada (si ho fera en acabar, no hi hauria ningú a qui pegar).
- Amb això l'equip de la Forja està sencer (32 criatures): ara sí que es pot mesurar el balanç de les onades altes.
- (29/12) Canvis de Marc: el **Dimoni de Maxwell** torna al primer dibuix; el **Drago**, com el d'Icod (el que més s'assembla al de veres); el **Motor Stirling** se'n va i entra l'**Alt forn** (les que cauen a prop són mineral; amb huit, una colada pel camí). Les altres cinc, aprovades.

## Matrícules d'Honor natives de la Forja (29/12): al joc
Una per assignatura, fusió de les dues de les columnes èpica i llegendària, recepta a l'onada 100 dels mons 1-4 (`TD_FORGE`, a data-forja.js). Triades per Marc.
- Marc: `tempestafoc` (Fourier + Lorenz) · `golemferralla` (Bucle + Recol·lector) · `grancampana` (Vàlvula + Martell) · `esfinxfoc` (Arbre + Màrkov).
- Alba: `bocalava` (Tajinaste + Sequoia) · `zepeli` (Dron + Guaita) · `basilisc` (Milà + Iguana) · `jardinectar` (Caragol + Espasa; bassal, llançapol·len, campana d'espines i flor braser).
- `art/34-forja-mh.js`, `battle/37-forja-mh.js`, `td/32-forja-mh.css`, `cerimonia-forja.js`; prova: `tools/proves/forja-mh.py`.
- **Boca de lava** (29/12): Marc tria la **Hydnora** (H), una planta d'Àfrica que viu davall de terra. En joc: tres valves que s'obrin per a escupir; per a engolir s'amaga i ix per davall de la presa.

### Formes de la Forja de la Matrícula de la Glacera · FETES (29/12)
Kitsune (guineuaurora) · Cèrber (llopgel) · Canó de plasma (canorails) · Mestra dels segells (granarxivera) · Drac de Sant Jordi (drachivern) · Papallona de foc (erugaexp) · Sköll (fenrir) · Parc del Cretaci (parcgel).
Cinc fases (0 Fosa, 1 Eixuta, 2 Calenta, 3 Roent, 4 Del nucli), la 4 amb la **Gemma del nucli** (món 5). Marc: els dinosaures, amb l'anatomia de veres (de perfil); el Calor no afecta **només** les de tipus magma
(`nocalor`: Cèrber i Parc del Cretaci). Mal (`abast.py`, Nv. 1): 1 a prop, 106-189; grup de 8, 490-790 (les natives de la Forja: 80-130 i 190-560). Prova: `tools/proves/forja-formes.py`.
Animacions refetes el 29/12, aprovades per Marc.

## Balanç de les onades altes (29/12)
Mesurat amb `tools/td-real.py fji|fjf` (juga i compra com una persona). Marc tria la «mixta»: de l'1 al 5 com la Glacera, i el 6 més dur. Com més Matrícules du l'equip, més maná costa: per això la pujada de vida (`hpRamp`) baixa als últims mons, com a la Glacera. El que feia de mur eren els gegants i els caps, no el Calor ni les encluses.
- `hpRamp`: Marc 9, 9, 5, 9, 4, 8 · Alba 12, 12, 7, 3.5, 2.8, 7. **El Burnout**, 1.900 de vida (en tenia 2.700 i no el passava ni l'equip fort).
- Equip normal (Matrícules a Nv. 5): 97-100 de l'1 al 5; al 6, ja amb el doble de criatures, els dos es queden a la 79. Equip fort (Nv. 15 ★3): 100 a tots.

## El taller i les peces de metall (30/12): fet
`js/td/carme.js` i `art/38-metalls.js` (vegeu «Les peces de metall» a `docs/estudi.md`). Correu: `a2-forja-carme`. Prova: `tools/proves/carme.py`. Els records de la nau, **fets** (30/12, triats per Marc): la llum de lava (Informàtica) i l'espasa de plata (hivernacle), a `art/39-forja-records.js` (`tdForjaRecords`). **Arreglat:** els còmics de la Forja s'oblidaven en recarregar (`td.comics`, state.js).

## Carme, amb cors (30/12): fet
Tres missions, cinc escenes amb els altres i dues a soles, dos encàrrecs, dos minijocs i xarrades. Detall: «Carme, personatge de l'Estació» a `docs/estudi.md`. Prova: `tools/proves/carme.py`.

## Repàs abans d'obrir-la a la web (30/12)
Web simulada amb `TD_FORJA_LIVE = true` i les partides de veres (només lectura): abans, silueta i prou; en tindre tots dos la Glacera, mapa, tria de Matrícula, vestíbul, còmic, sala i combat, per als dos, al mòbil i al PC, sense errors.
- **Quan** (Marc, 30/12): alhora que l'Estació, com està (`tdA2Unlocked`). El món 6, com està.
- **Dificultat** (`td-real.py`, equip normal): Marc 100, 100, 100, 99, 99, 79 · Alba 91 (sense perdre: s'acaba el temps de la prova), 100, 100, 97, 99, 79. Començar de zero, com a la Glacera: onada 18.
- **Rendiment** (390 px, CPU a un quart, 26 criatures i 20 distraccions): 15-22 quadres per segon; la Glacera, en igual cas, 21-29. Les sales, a 60.
- **El que una versió no coneix no es perd** (Marc, 30/12: fet): `tdCalaix` (state.js) ho guarda a `td.calaix` i ho torna al seu lloc quan es torna a conéixer. Ha d'estar a la web abans que s'òbriga la Forja. Prova: `tools/proves/calaix.py`.
- **Què la frena** (30/12): 26 criatures en lloc de 23, i les d'Alba tenen més peces (2.650 elements; a la Glacera, 1.750). I la qualitat automàtica no coneix els adorns de la Forja: `TDB_ADORN` (16-qualitat.js) no en té cap, i al primer nivell no estalvia res. Parant `fj-fl`, `fh-ba`, `fj-cueta`, `fj-bomb`, `fj-fumet`, `fm-fum`, `fl-llu`, `fl-tr`, `fl-vent` i `fj-vent`, de 9 a 17 % menys de faena per fotograma. Només les flames, res. Marc (30/12): es deixa com està.
