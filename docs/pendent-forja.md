# Planeta 5: la Forja (en preparació, 29/12/2026)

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
- (29/12) **Les dues sales**, només en proves: `fji` (la Fosa) i `fjf` (el Jardí de cendra). Dibuix: `tools/sala-forja.js`; registre, llum i notes: `js/td/forja.js` (`TD_FORJA_LIVE = false`: a la web no se'n registra ni se'n descarrega res). Tres objectes amagats a cada una: Brau, el fonedor, i Alma, la jardinera. Prova: `tools/proves/forja.py`.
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
| Màquina | Soldador | Vàlvula de pressió | Martell piló | Motor Stirling |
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
- **Les distraccions del món 2** (dibuixos a `tools/esbossos/forja-mon2.js`): les sis d'abans i quatre de noves (Marc: Fitxatge, en grup, i Raspall de sutge, dur; Alba: Papallona de cendra, en grup, i Escarabat piloter, dur).
- **Les normals que falten als mons 3-6** (en grup · dura; falta dibuixar-les). Marc: 3 Rebló solt · Enclusa amb potes; 4 Rebava · Lingot mal fos; 5 Cable pelat (la «Bateria inflada» ja existix a la Metròpoli) · Grua sense operari; 6 Bit fos · Turbina desbocada. Alba: 3 Ratapinyada de basalt · Armadillo de basalt; 4 Mosca de la salmorra · Cranc de sofre; 5 Cuca de brasa · Crosta flotant; 6 Fulla encesa · Soca que crema per dins.
- **Les peces dels caps finals del món 2**, per a la mà: raspall d'escurar xemeneies (Marc) i fanal de les dunes (Alba). Abans, el dibuix.

## Per aprovar
- **Els dibuixos de les 40 distraccions dels mons 3 a 6** (`tools/esbossos/forja-mon3a6.js`) i **les dues peces del món 2** (`tools/esbossos/forja-peces-mon2.js`).
- **Les peces dels caps finals dels mons 3 a 6** (només la idea). Marc: 3 davantal de ferrer (pell) · 4 branquies de coure colat · 5 ganxo de grua (mà) · 6 pell de brasa viva. Alba: 3 plaques de basalt (pell) · 4 corona de sofre (cap) · 5 bastó de lava (mà) · 6 mantell de cendra (pell).
- El balanç de les onades altes: fins que no hi haja èpiques, llegendàries i mítiques no es pot mesurar.

## Falta
- El viatge i el correu d'arribada.
- **Ordre de Marc (29/12): primer tots els mons, després la resta de criatures.** Mons 2 a 6: fets els mapes, la llum i les mecàniques (`js/td/battle/32-forja-mons.js` i `33-forja-fons.js`); falten totes les distraccions i les onades (`soon: true` fins aleshores).
- Revisar les animacions de les criatures quan estiguen totes.
