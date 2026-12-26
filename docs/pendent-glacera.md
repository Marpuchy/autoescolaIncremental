# Planeta 4: la Glacera (pla aprovat per Marc el 23/12/2026)

Decisions de Marc (23/12): tema **gel i aurora**; enemics **distints en cada sala**; primer el pla i després per parts. **Res actiu**: cap mecànica
demana tocar ni prémer res durant l'onada (Marc, 23/12). **Oberta a la web des del 26/12** (`TD_GLAC_LIVE = true`).

## L'Oblit, amb dues cares contràries
- **Informàtica · el Zero Absolut:** ho para tot. Un arxiu polar on es guarden totes les dades del món s'està congelant.
- **Forestal · el Desgel:** ho fon tot. La taigà s'enfonsa perquè el permafrost es desfà.
- A una sala fa massa fred i a l'altra, massa calor: el Cor de la Glacera és l'equilibri, i només es recupera entre els dos.

## Sales
- `gli` Marc: l'**arxiu polar**, dins d'una mina de gel (prestatges de bobines, consoles gebrades, l'aurora per la boca de la mina).
- `glf` Alba: l'**estació de la taigà**, una cabana amb un banc de llavors (estufa, raquetes, finestral a la neu).
- Mons 601-606 (gli) i 701-706 (glf). Compte: `tdPlanetOfWorld` dona «metropoli» per a tot id >= 400. Element nou: **gel**.
- S'obri quan els dos heu passat el món 6 de la Metròpoli (com el Cor). Marc ho va confirmar el 26/12: hi entreu alhora, encara que un acabe abans.

## Mapes (norma de Marc, 23/12, per a tots els mapes nous)
Més grans i **sempre amb dues entrades**. En ser més gran hi caben més buits, però **ben separats: 225 o més entre un i el següent** (ho va
corregir Marc: el primer intent els amuntonava). El món 1: vista de 2800 × 1575 (3420 des de l'onada 50), 23 buits (28) i dos camins
que s'ajunten (`paths`, `ext.pres`). El gel es dibuixa amb línies de punts del mapa (`ice`), i val per a tots els camins que hi passen.

**Fons (norma de Marc, 23/12, per a tots els planetes):** cada món ha de ser un **lloc diferent**, amb la seua estètica, i no el mateix fons amb
altres coses. Abans de dibuixar-lo, mirar el lore: on és, si és dins o fora, i per on va cada jugador (cada u va pel seu costat). Ací, en Marc
va **per dins** (l'arxiu, dins d'una mina de gel) i l'Alba **per fora** (la taigà). Ruta aprovada (codi: `js/td/battle/18-glacera-fons.js`, un tema per món):

| Món | Marc, per dins (cada vegada més fondo) | Alba, per fora (del matí a la nit) |
|---|---|---|
| 1 (**fet**) | Entrada de la mina: puntals amb fanals, vagonetes i bobines | Bosc nevat de matí, ombres llargues, petjades i la cabana |
| 2 (**fet**) | Sala dels ventiladors: metall gris, tubs; el torb ix d'ací | Cresta pelada, cel blanc, la serra i pins torts |
| 3 (**fet**) | Galeria inundada: aigua negra, prestatges afonats, llums verdes | Llac al capvespre: taronja i morat, canyes i casetes de pesca |
| 4 (**fet**) | Magatzem que s'afona: lleixes altíssimes i llum roja d'alarma | Vessant de fang i neu amb arbres torts |
| 5 (**fet**) | Pou obert al cel: parets de cristall que reflectixen l'aurora | Tundra plana de nit, amb l'aurora sencera |
| 6 | El fons: gel quasi negre i la llum daurada del Cor | La boca del glacer a l'alba: cova turquesa i riu de desgel |

Al 6 els dos mapes ensenyen el mateix Cor, un des de dins i l'altre des de fora. Els camins de l'Alba són més foscos que el terra perquè les
distraccions de línia clara (Notificació) s'hi vegen.

## Mons (cap mecànica repetida)
| # | Nom | Mecànica |
|---|---|---|
| 1 | La Pista | Trams de gel: allà els enemics patinen. Frenar-los no val, però cada colp els espenta arrere. |
| 2 | El Torb | De tant en tant el torb congela unes quantes criatures a l'atzar i no ataquen uns segons. Les de foc no es congelen mai. |
| 3 | El Gel prim | El llac aguanta un pes: si s'hi ajunten massa enemics, es trenca i cauen a l'aigua. |
| 4 | L'Allau | La neu del vessant creix amb cada colp fort; quan és plena, l'allau cau sola pel camí. Soterra el que troba, també criatures. |
| 5 | L'Aurora | El cel canvia de color cada onada i l'element d'eixe color pega més. |
| 6 | El Cor del glaciar | Cicles de gelada i desgel: gelat, el camí fa drecera pel llac; desfet, fa la volta. Tot junt i el cap gran. |

## Enemics (un de nou i dos caps per món i sala)
| # | Informàtica (Zero Absolut) | Forestal (Desgel; quasi tots són fenòmens reals) |
|---|---|---|
| 1 | Cursor congelat · La Barra al 99 % · La Pantalla blava | Gota de desgel · L'Escarabat perforador · El Toll que creix |
| 2 | Error 404 · El Captcha infinit · El Mur de gel | Sutge · La Moto de neu · La Bufada càlida |
| 3 | Disc ratllat · La Caiguda del sistema · El Disc esquerdat | Bombolla de metà · El Cràter de metà · El Virus antic |
| 4 | Correu en cadena · El Reenviat · L'Efecte bola de neu | Fang del vessant · L'Esllavissada · El Bosc borratxo |
| 5 | Píxel mort · El Salvapantalles · La Contrasenya oblidada | Mosquit àrtic · El Trencagel · El Foc zombi |
| 6 | Versió sense guardar · L'Arxiu corrupte · **El Zero Absolut** | Bloc a la deriva · La Gran esquerda · **El Desgel** |

## Norma per a crear criatures, a qualsevol planeta (Marc, 23/12)
Abans d'inventar-ne cap, mirar què passarà als sis mapes. Cada una té una **funció clara i diferent** (zona, cadena, acumulatiu, massiu, control,
interferir amb el mapa, llarga distància, suport…) i unes quantes **interactuen amb el que passa al mapa**, molt o poc. Tot passiu.

**Com més rara, més mana sobre el mapa** (Marc, 23/12): comunes i rares, quasi res; èpiques, un detall; llegendàries, sí; mítiques, el controlen.
No cal que totes ho facen.

### El que fan ja al món 1 (aprovat per Marc)
| Raresa | Criatura | Què fa |
|---|---|---|
| Èpica | Superconductor | Damunt del gel, un salt més |
| Èpica | Gossos de la cua | Llarga distància: corren per tot el mapa |
| Llegendària | Iceberg integral | Suma un 6 % del que peguen les altres damunt del gel i, en bolcar-se, gela el camí |
| Llegendària | Cabana refugi | Desfà el gel del camí: neu bruta que alentix (`tdb.desfets`) |
| Llegendària | Bosc de bedolls | Es beu els tolls de gel de les gotes |
| Mítica | Mamut matricial | Trenca el gel i hi deixa forats |
| Mítica | Generador d'aurora | La tempesta solar afecta tot el mapa |
| Mítica | Oracle boreal | La profecia cau a qualsevol lloc |
| Mítica | Esperit de la muntanya | Els pics tapen el camí (`tdb.murs`) i el gelen |

Idees per als mons que vénen (**proposar-les a Marc abans**): Globus i Cabana amb el torb (M2), Mamut amb el gel prim (M3), Barrera, Sonda i
Esperit amb l'allau (M4), Generador amb el cel (M5).

## Criatures (4 per camp; raresa: c/r, è, ll, m)
| Camp | Comuna / rara | Èpica | Llegendària | Mítica |
|---|---|---|---|---|
| Matemàtiques | Floc de Koch: cada tir li creixen costats i pega més | Guineu polar (r, θ): atacs en cercle al seu voltant | Iceberg integral: guarda el 90 % del dany davall de l'aigua i el solta | Mamut matricial: files i columnes que esclafen |
| Programació | Pingüí del terminal: executa ordres en fila | Gossos de la cua (FIFO): ataquen el primer que va entrar | Commit congelat: para un enemic i el torna on estava | Ieti recursiu: es crida a si mateix, cada vegada més menut |
| Màquina | Dissipador: refreda les del costat i van més ràpides | Superconductor: passa el dany a una altra sense perdre'n | Trineu maglev: corre pel gel i atropella | Generador d'aurora: tria el color del cel |
| Lògica i dades | Termòmetre: mesura i marca el punt feble | Mussol nival XOR: pega doble si només un dels dos compleix | Testimoni de gel: repetix el millor atac d'abans | Oracle boreal: encerta més com més veu |
| Monts | Avet nevat: acumula neu i la solta de colp | Barrera d'allaus: para i desvia | Bosc de bedolls: rebrots clònics de la mateixa arrel | Esperit de la muntanya: congela, i si el paren es fa ventisca (Marc, 23/12: abans, una pícea) |
| Quadern | Raquetes de neu: seguix rastres | Sonda de neu: troba punts febles soterrats | Cabana refugi: calor per a les del voltant | Globus sonda: puja i mira tot el mapa |
| Fauna | Llebre àrtica: bots que marquen | Linx boreal: emboscada des de la neu | Manada de llops: com més són, més peguen | Ós polar: trenca el gel davall dels enemics |
| Conservació | Líquen dels rens: creix a poc a poc i alimenta | Ren migrador: travessa el mapa i aplana la neu | Rogle de bous mesquers: protegix les de dins | Banc de llavors del món: torna una criatura perduda, millorada |

- Matrícules natives: una al món 6 de cada sala i, després, una per camp. La que t'endus de la Metròpoli arriba ferida i
  evoluciona amb la **Gemma d'aurora** (forma boreal).

## Fet
- (23/12) **Part 1:** el planeta al mapa, el viatge des de la Metròpoli, el correu d'arribada, el vestíbul i les dues sales
  (`tools/sala-glacera.js` → `js/data/td-glacera-art.js`, `td/18-glacera.css`). Amagat a la web publicada amb `TD_GLAC_LIVE = false`
  (`js/td/act2.js`): ni tan sols es descarrega el dibuix. Cada sala té la distribució de les del seu jugador.
- (23/12) **Part 2:** el món 1, la Pista (601 i 701), amb els seus sis enemics, l'element Gel i les huit criatures bàsiques: Floc de Koch,
  Pingüí del terminal, Dissipador, Termòmetre · Avet nevat, Raquetes de neu, Llebre àrtica, Líquen dels rens. Codi a
  `js/td/battle/17-glacera.js`, dibuixos a `js/td/art/18-glacera.js`. Bot: Nv. 1, onada 29 (gli) i 39 (glf); Nv. 5, 37 i 49
  (la Metròpoli: 19-25 i 45-69). Tornar-ho a mirar quan hi haja èpiques, llegendàries i mítiques.
- (23/12) **Part 3a:** les huit èpiques (Guineu polar, Gossos de la cua, Superconductor, Mussol nival XOR · Barrera d'allaus, Sonda de
  neu, Linx boreal, Ren migrador) i les dues peces del món 1: Branquies de gebre (Pantalla blava) i Gorro de llana (Toll que creix).
  Només dona peça el cap de l'onada 50. Queden les 16 llegendàries i mítiques.
- (23/12) **Part 3b:** les huit llegendàries (Iceberg integral, Commit congelat, Trineu maglev, Testimoni de gel · Bosc de bedolls,
  Cabana refugi, Manada de llops, Rogle de bous mesquers), amb atac, especial, animació i demostració al grimori.
  Mal en grup amb `danys.py`: entre 36 i 60.
- (23/12) **Part 3c:** les huit mítiques (Mamut matricial, Ieti recursiu, Generador d'aurora, Oracle boreal · Esperit de la muntanya, Globus
  sonda, Ós polar, Banc de llavors del món). Mal en grup: entre 72 i 105 (el Globus, el més baix, arriba a tot el mapa; l'Esperit puja un 4 %
  per onada). El Banc desperta la criatura parada o alentida més pròxima (420) i la millora. Amb l'equip final (Nv. 25 ★5) el bot
  acaba el món 1 a les dues sales; per a comparar, cal `--temps=6600` o més (amb menys, es para pel temps, no perquè perda).
  Dificultat reajustada: `TD_ACT2_HP.glac` d'1,3 a 3. Bot (`--temps=7000`), gli i glf: Nv. 1, onada 19 i 19; Nv. 5, 47 i 56; Nv. 10, 79 i 59;
  final, 100 i 100. La Metròpoli (mti i mtf), igual de llarg: Nv. 5, 45 i 69; Nv. 10, 95 i 100.
  **Les 32 criatures del planeta, fetes.** Següent: el món 2, el Torb.
- (23/12) La tria de la Matrícula, a tots els planetes, amb la vista prèvia de la penúltima fase (dibuix i combat). En proves es poden triar
  totes, i cada planeta té «🧪 Proves: entrar-hi ja».
- (23/12) **Tipus.** Neó (`neo`, icona 🌆), el de la Metròpoli: Accelerador, Bessó i Rat penat; Mecha (neó + físic), Gratacel i Ciutat
  intel·ligent (llum + neó); i en forma de neó, Rotonda, Plànol del metro, Reflector i Hidra. Febles: Nit fosca, Guàrdia, Influencer;
  forts: finestres emergents i Recomanador. Gel: ara també l'Iceberg, l'Oracle i la Sonda; les Matrícules de la Metròpoli el tenen de segon
  a la fase 3 de la Glacera; la Barra al 99 % ja no hi és forta. Mitjana per món: neó 1,02; gel 1,03 (gli) i 1,4 (glf).
- (23/12) **Món 2, el Torb** (602 i 702; en Marc va triar: les dues valls, la ràfega, els sis enemics, cinc criatures i les peces). `TD_TORB`:
  cada 18 s (el rellotge només corre amb distraccions) una ràfega de 4 s congela 3 criatures a l'atzar durant 4 s; avisa 3 s abans. Les de foc,
  mai. La Cabana en guarda les de prop (235), el Globus avisa 6 s abans i en congela una menys, l'Esperit pega el doble mentre bufa, i l'Ós i el
  Mamut ixen en la mitat de temps (camp `torb` de cada criatura). Peces de l'onada 50: Ulleres de ventisca i Bufanda de llana
  (`desglac`: la mitat de temps congelades). Són de pell i canvien l'estudiant sencer (`TD_SKIN_KIT`, 18-glacera.js): explorador amb anorak i granoteta de llana.
  Al mòbil el mapa va girat: el que està dret al fons es dibuixa amb `dr()` i es comprova amb `fr()` (també els arbres del 701).
  Bot (`--mon=2 --temps=7000`), gli: Nv. 5, onada 37; Nv. 10, 49; Nv. 15, 65; final, 96. glf: 39, 39, 39 i 100 (l'equip que tria el bot és
  mal equip per a la sala; amb Avet, Líquen, Ren, Cabana, Mesquers i Bedolls, 29, 39 i 79). La Metròpoli, món 2: 37-49.
- (23/12) **Món 3, el Gel prim** (603 i 703; en Marc: tres basses, aigua gelada, els sis enemics, cinc criatures, fanal i llanterna). `TD_PRIM`:
  cada bassa aguanta 7 de pes (i 0,09 més per onada); normals 1, gegants 4, caps 5, `pes` de l'enemic. Els clavills (`clav`) s'hi sumen i es curen a
  poc a poc. En trencar-se, 10 s d'aigua: mitja velocitat i un 3 % de vida per segon (caps i gegants, 0,5 %); després, 4 s de respir. `sura`: no cau.
  Criatures (camp `prim`): `cop` clavilla (Mamut 0,5, Ós 0,8, Bous 1), `refa` (Iceberg: 6 s) i `gela` (Ieti: congelades 1,2 s). Peces: `gelpes`.
  Bot (`--mon=3 --temps=7000`), gli: Nv. 5, 10 i 15, onada 49; final, 99. glf: 29, 39, 39 i 99.
- (23/12) **Món 4, l'Allau** (604 i 704; en Marc: dos canals, soterra, sense premi als buits dels canals, cinc criatures, branquies i casc). `TD_ALLAU`:
  cada colp carrega el canal més pròxim amb la part de vida que lleva (1 = una distracció sencera; caps i gegants, ×6). Als 14 (i 0,25 més per
  onada) tremola 1,2 s i cau: distraccions 3 s parades i un 20 % de vida (caps i gegants, 1 s i un 4 %); criatures dels canals, 5 s soterrades.
  Criatures (camp `allau`): `carga` (Barrera ×1,4), `troba` (Sonda: 1,5 s a 380), `doble` (Esperit), `torna` (Commit, cada 6 s) i el comboi del
  Trineu, que fa caure un canal que vaja per la mitat. Peces: `soterra`. La bola de neu torna a ser menuda si l'agafa; se n'emporta els arbres.
  Bot (`--mon=4 --temps=7000`), gli: Nv. 5, onada 39; Nv. 10 i 15, 49; final, 89. glf: 29, 29, 39 i 99.
- (23/12) **Món 5, l'Aurora** (605 i 705; en Marc: una cortina que passeja, el color bo +40 % i els altres −15 %, cinc criatures, i la pell amb les
  dues opcions juntes). `TD_AURORA`: 660 d'ampla, 125 per segon, canvia de color en girar. Blau: gel, aigua · verd: natura, elèctric, llum · roig: foc,
  físic, arcà, buit, neó, ombra. És una capa a banda (`#tdb-aur`) que només es mou amb transform; la flama i la fletxa de cada criatura, `.tdb-auro`.
  Criatures (camp `aurora`): `sempre` (Generador), `guarda` (Globus: 4 s més), `encerta` (Oracle), `encomana` (Superconductor) i `rebrot`
  (Bedolls). Peces: `aurora` (el bo, +60 %; els altres, +20 %). Bot (`--mon=5 --temps=7000`), gli: Nv. 5 i 10, onada 39; Nv. 15, 59; final, 99.
  glf: 29, 39, 39 i 100. (Compte: al bot, els errors de la pàgina ixen per stderr; no amagar-los.)
- (24/12) **Matrícules natives: fetes.** Quatre per sala, llegendària + èpica de la mateixa assignatura, receptes a l'onada 100 dels mons 1-4 (`TD_FORGE`).
  Dibuixos: `js/td/art/19-glacera-mh.js` (`.dir`: les de perfil es giren). Combat: `js/td/battle/19-glacera-mh.js`. Animacions: `td/21-glacera-mh.css`.
  Marc: `guineuaurora` (pètals de la rosa polar; la cortina de l'Aurora la seguix) · `llopgel` (dues branques, una per camí, i merge amb la meitat del
  mal; pel gel, el doble de ràpid) · `canorails` (raig de punta a punta; clavilla i trenca basses) · `granarxivera` (munició amb la vida de les que cauen; les
  que reviuen o es dupliquen no tornen: `e.arxT`). Alba: `drachivern` (alé i bosc de bedolls, `tdb.desfets` amb `gm`) · `erugaexp` (patrulla el camí i
  espenta, `t.er`, amb límit per distracció; aura de caliu; desenterra) · `fenrir` (mossega, devora i creua el camí sencer; el Torb no el gela i pega més) ·
  `parcgel` (potades; torna a gelar les basses amb les que nedaven dins). Danys (danys.py, grup): 87-144. Falta provar-ho en un mòbil de veres.
- (24/12) **Formes boreals de les de la Metròpoli, en marxa.** Es veu sempre la base i canvia peça a peça en cinc fases; la 4, amb la Gemma d'aurora (un dels dos
  tipus passa a gel). Triades per Marc: `gratacel` → Palau de glaç (disseny propi: res del palau de Frozen, que és de Disney), `nauping` → Trencaglaç, `mecha` →
  Gòlem de gel. Esbossos per aprovar: `tools/esbossos/boreal.js`. Per triar (A / B): `ciutatintel` (Base polar / Ciutat en una bola de neu), `parallamps` (Antena
  d'aurores / Estació del torb), `gatscarrer` (L'iglú dels gats / Els gats de Freyja), `riurenat` (Riu del desgel / Riu termal), `selvaurbana` (Taigà urbana / Yggdrasil).
- (24/12) **Formes boreals de les Matrícules de la Metròpoli: fetes i al joc**. Dibuixos (fases 0-4): `tdMhGlac()`
  (`js/td/art/20-glacera-boreals.js`, es fan la primera vegada que calen). Dades: `TD_MH_GLAC_DATA` i `TD_MH_PHASES_GLAC` (data.js). Combat:
  `js/td/battle/20-glacera-boreals.js`. La Gemma d'aurora: `TD_A2_GEM.glacera` (en passar el món 5). Palau de glaç (propi, no el d'Elsa), Trencaglaç, Gòlem de gel,
  Ciutat en una bola de neu · Antena d'aurores, Els gats de Freyja, Riu del desgel i la Selva urbana, que a la 3 és Yggdrasil (amb un ull entre les arrels) i a la 4,
  **Nidhogg** (negre i blau, amb llums blaves). Dany (3 distraccions, fase 4): 145-325.
  **Gestos (24/12):** cada una té repòs, atac i habilitat propis, amb el sistema de les de neó (`tdbNeoDo`): temps i tirs a
  `js/td/battle/21-boreals-gestos.js`, moviments a `td/22-boreals.css`. Els gats de Freyja són el disseny C (carro de cara), amb dues ales de falcó d'una peça cada una; cada 6 tirs el carro (`carrofreyja`) creua el camí i arrolla.

## Ordre
1. Planeta al mapa, arribada i les dues sales (**fet**). 2. Món 1 a les dues sales, amb les huit criatures bàsiques (**fet**). 3. La resta de criatures (**fet**).
   **Fet (23/12):** els quatre còmics (un sol menut en una gàbia, que furten disfressats de ninots de neu), el Cor (`tdGlacHeartSvg`, `tdGlacHeart`: el món 6
   dels dos, 606 i 706) i els records de la nau. Ixen sols quan toca. Els germans Gel i Pol queden només a les notes.
   **La Matrícula triada per a un planeta no es pot canviar** (Marc, 23/12); només a la versió de proves, des del grimori.
**Món 6: fet (24/12, només en proves).** `js/td/battle/22-glacera-cor.js` (llac, enemics i fons), dibuixos a `js/td/art/21-glacera-cor.js`, ids 606 i 706. Les dreceres són camins de més a
  `tdb.paths` (`tdbCamins`, amb `llarg`/`curt`), no entrades. Corregit de pas: al món 5, el dany del Píxel mort i la
  Contrasenya no comptava (es multiplicava després de restar la vida). **Fet (24/12):** les peces de l'onada 100 (`pioletgel` i `remgel`, stat2 `llac`) i les deu criatures del llac (camp `llac` a data.js, `tdbLlacCriatures` a 22-glacera-cor.js; prova: rev/llac.py).
**Món 6, triat per Marc (24/12):** 1B el llac el canvia l'equip (els colps de foc el desfan, els de gel el gelen; gelat, drecera; desfet, volta) · 2A Versió sense guardar:
   en morir torna una vegada on era fa 4 s · 3A Bloc a la deriva: amb el llac desfet, les altres hi pugen i creuen · 4B L'Arxiu corrupte: les criatures de prop fallen un de
   cada tres tirs · 5B L'Iceberg capgirat: amb mitja vida es gira i canvia el punt feble · 6A El Zero Absolut: com més a prop del final, més lentes van les criatures (les de
   foc aguanten) · 7B El Desgel: tres fases (gota, riuada que espenta avant, onada que es partix). Dibuixos i fons per aprovar a `tools/proves/mon6/`.
4. Mons 2, 3, 4 i 5 i 6 (**fets**). 5. Matrícules, formes boreals, Cor i còmic. Balanç al final de cada part.
