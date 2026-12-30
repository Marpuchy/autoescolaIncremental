# L'Estació: un sol per a la Glacera (pla, 26/12/2026)

**Estat (26/12):** pla aprovat per parts. Dibuixos fets: les dues Úniques (aprovades) i els quatre personatges (per a revisar). Res programat.

## Decidit per Marc (26/12)
- La història seguix a la Glacera: amb el sol menut furtat a l'Oblit es construïx una **estació en òrbita**, i el planeta torna a ser habitable.
- Les peces es guanyen en **nivells secrets** dels planetes anteriors, dos per planeta i sala (Terra, Abisme, Metròpoli), i un **seté** a la Glacera.
- Cada nivell s'ha de **descobrir** amb una pista, i van en ordre. Les peces es construïxen amb **saber**.
- Comença **quan tots dos heu recuperat la Glacera** (606 i 706).
- 30 onades per nivell, i 50 l'últim. La pista és una endevinalla i, si no ix, es va aclarint.
- Premi: només la peça. En acabar el 7, **una criatura Única per a cada u**.
- Animacions, diàlegs i personatges al llarg de tota la missió.
- **Quatre personatges, un per planeta. Només un ix de les notes perdudes** (Set); un altre en diu alguna cosa de passada, i la resta no hi té a vore. En esta part ajuden des del seu planeta; anar a l'estació ve després (secundàries, al final).
- L'estació és un **anell al voltant del planeta**, amb diverses sales, com la nau però **corbes**, no quadrades.
- Dins de cada nota de pista n'hi ha **una altra amagada**, molt amagada, que ajuda.
- Enemics i caps: aprovats.

## Com comença (Marc, 26/12; fet)
- **Missatges:** la pantalla només guarda els que arriben **per holograma**. Les **notes de paper** van al **registre de notes** (📔).
- Al pedestal del plànol, algú ha deixat una **nota de paper**: diu que s'han d'explorar els planetes d'abans. En llegir-la, **tots els personatges es posen al seu lloc**, amagats.
- **Tòfol** està amagat a la sala de Marc, a la Terra. No us coneixeu: presentació llarga, i al final dona la nota amb la pista. Ací comença la seua missió.
- **Alba** també el troba a la sala de Marc, entrant-hi de visita.
- Les sis peces es poden fer **en l'orde que es vulga**; l'última (Filomena), al final. (Substituïx «van en ordre».)
- Amb qualsevol nota se li pot **demanar ajuda** a qui te la va donar: si veu que no te'n surts, t'ajuda.
- Al **mapa dels planetes**, un interrogant on falta algú per trobar i, després, la seua cara. Al plànol de l'estació, els trossos buits no porten res.
- Esbossos: `tools/esbossos/estacio_tofol_pagina.py`.

## Com va
1. En recuperar la Glacera, la nau rep una crida. A la sala de control apareix el **plànol**: set peces en silueta.
2. El plànol dona una pista de la peça següent, en boca de qui la guarda.
3. La pista porta a un món antic i a una manera de jugar-lo. En encertar-la, el mapa es clavilla i s'obri el **nivell secret**.
4. En guanyar-lo, tens la peça. Es construïx amb saber (sense esperes) i es veu com s'acobla a l'estació.
5. El planeta canvia un poc i arriba la pista següent.

Cada u va al seu ritme fins a la 6. La 7 demana que els dos les tingueu totes.

## Personatges
Un per planeta (corregit per Marc el 26/12: només un ha de vindre de les notes).

| Qui | Què és | Planeta | Què fa | Com parla | Notes perdudes |
|---|---|---|---|---|---|
| **Tòfol** | Talp rellotger i inventor, amb una lupa a cada ull | Terra | Fa lents perquè no hi veu tres en un burro | Remuga, però ho acaba fent | Res |
| **Ona** | Llúdria de mar, rescatadora | Abisme | Fa cascos i respiradors, i trau del fons el que han perdut els altres | Alegre, ho conta tot | Una frase: va trobar un telegrama sense firma que deia «encara soc ací» |
| **Set** (R-07) | Robot, abans d'un xiquet; ara, amb una gorra de vigilant que li ve gran | Metròpoli | Vigila una torre on ja no queda ningú, i amaga coses perquè les busquen | **Com un xiquet:** tot és un joc, s'emociona i s'entristix de pressa. Encara espera que l'amic el trobe | **És qui escrivia les del gratacel** |
| **Filomena** | Aranya gran i peluda, amb gorret, xal i ulleres de mitja lluna | Glacera | Teixidora: fa roba per a qui té fred, encara que no li'n demanen | **Com una iaia:** «fill meu», «rei», «has menjat?». Conta punts i es descompta. Dolça, però amb l'Oblit no té manies | Res |

Dibuixos (plans i sense vora, com l'axolot i la granota; les criatures sí que porten neó): `tools/esbossos/estacio_personatges.py`.

Cada un ajuda els dos jugadors al seu planeta: Marc i Alba parlen amb el mateix, però amb diàlegs diferents.
La **nau** (només veu) i el **sol menut** (sense cara: parla amb la llum) també hi són, però no compten com a personatges.

**Oficis (decidits per Marc el 26/12), segons la funció a l'estació:** Tòfol fusiona les peces de la **mà**; Ona, les del **cap i les brànquies**; Filomena, les **pells**.
La funció de Set, i com va la fusió, es decidixen més avant.

**Diàlegs** (aprovat): una finestra baixa amb el retrat i una frase cada vegada, lletra a lletra (en tocar, ix sencera), 3-5 frases per escena.
**Parlen entre ells** (Marc, 26/12): escenes a dos, amb els dos en pantalla; qui calla s'enfosquix i va reaccionant amb la cara. Mentre cada un és al seu planeta, per comunicacions;
quan visquen a l'estació, en persona. Parelles provades: Tòfol i Filomena, Set i Filomena, Ona i Set, Tòfol i Ona.
**Amb expressions:** sis per a tots (normal, content, sorprés, preocupat, enfadat, trist) i una pròpia de cada u; la boca es mou mentre parla. Fetes: `tools/esbossos/estacio_cares.py`. Es toca per a avançar i es poden botar. Es tornen a vore al cine.
Hi ha escena en rebre la pista, en obrir el nivell, abans del cap i en construir la peça. Durant l'onada no parla ningú.

## Els nivells
Cada parella compartix la mecànica i té enemic i cap propis. Res actiu durant l'onada; mapes grans, dues entrades i buits a 225 o més.

| # | Mecànica | Què passa |
|---|---|---|
| 1 | **Silenci** | Cada tir fa soroll. Si la barra s'ompli, totes callen uns segons. Les lentes i fortes en fan menys |
| 2 | **Eco** | Amb cada onada tornen fantasmes de l'anterior, amb la meitat de vida |
| 3 | **Pressió** | Hi ha buits fondos: allí peguen més i arriben menys lluny |
| 4 | **Cable** | Les veïnes s'unixen per parelles i es passen part del mal. Si un enemic talla el cable, es refà sol |
| 5 | **Muntatge** | Al camí hi ha arcs: qui els creua viu guanya una peça (escut, rodes, motor) |
| 6 | **Reflexos** | A les corbes hi ha vidres: el tir que hi pega rebota a un altre enemic |
| 7 | **Llum i ombra** | El sol gira. Al sol ataquen més ràpid però es calfen; a l'ombra es refreden i els enemics es curen |

### Marc: muntar l'estació
| # | Nivell (dins de) | Peça | Enemic | Cap |
|---|---|---|---|---|
| 1 | La secció prohibida (Biblioteca Arcana) | La lent | **Xiuxiueig:** no pega, però ompli la barra de soroll | **El Mòbil en vibració:** cada vibració sona per tota la sala |
| 2 | La còpia de la còpia (Servidor Abissal) | La memòria | **Déjà vu:** en caure, torna a eixir una vegada | **La Tasca ajornada:** la venç i torna més gran, fins a tres vegades |
| 3 | La cambra de pressió (La Fosa fosca) | El casc | **Implosió:** com més li peguen, més menuda i més ràpida | **El Batiscaf buit:** s'enfonsa i ix més avant |
| 4 | La línia morta (Corrents del Silenci) | L'antena | **Rosegacables:** va als cables, no al cristall | **El Comunica:** mentre sona, cap cable funciona |
| 5 | El torn de nit (El Desballestament) | Els braços | **Mig robot:** cada arc li posa la part que li falta | **L'Actualització pendent:** a cada arc es reinicia i es cura un poc |
| 6 | La sala dels miralls (L'Avinguda dels Hologrames) | Els espills | **Selfie:** el primer colp el torna a qui l'ha tirat | **El Perfil perfecte:** dos reflexos falsos; només un és ell |
| 7 | L'òrbita (Glacera) | El sol | **Brossa espacial:** va en òrbites i esclata en trossos | **L'Eclipsi** |

### Alba: despertar el planeta
| # | Nivell (dins de) | Peça | Enemic | Cap |
|---|---|---|---|---|
| 1 | La clariana que calla (Sendera de les Arrels) | Terra viva | **Cotorra:** van en colla i criden | **La Motoserra:** soroll constant mentre avança |
| 2 | L'anell que falta (El Cor del Bosc) | Els anells de l'arbre | **Corc:** per on passa, l'eco torna amb més vida | **El Foc de fa cent anys:** l'eco d'un incendi, torna a cremar on ja va cremar |
| 3 | El jardí fondo (La Fosa de la Marea Negra) | Algues d'oxigen | **Alga filosa:** s'allarga mentre avança | **La Floració:** cobrix els buits i els lleva abast |
| 4 | El filtre (Els Escalons de la Marea Negra) | El filtre d'aigua | **Microplàstic:** moltíssims i menuts | **L'Embós:** una bola de greix que engolix els que té davant |
| 5 | Les llandes (La Deixalleria del Parc) | Les llavors | **Dron fumigador:** adorm les de Natura per on passa | **La Tallagespa autònoma:** a cada arc li ix una altra fulla |
| 6 | L'hivernacle trencat (El Parc a les Fosques) | Els vidres | **Mosca blanca:** núvol que embruta els vidres | **La Calitja:** els vidres reboten a qualsevol lloc |
| 7 | La primera matinada (Glacera) | El sol | **Gelada tardana:** gela el que acaba de brotar | **La Nit que no acaba** |

**L'Eclipsi i la Nit que no acaba són el mateix enemic**, l'ombra de l'Oblit, vist des de l'òrbita i des del terra. Cada u en venç la meitat.

## Les 13 pistes
Cada pista és una **nota dibuixada**. Dalt, l'endevinalla. Dins del dibuix, **una segona pista molt amagada**, que no s'anuncia enlloc.
I si passa un dia o tres intents, qui guarda la peça ho diu cada vegada més clar.
Cap no demana estudiar, tindre una criatura concreta ni tocar res durant l'onada. Es fa en un món ja passat i no es perd res.

| # | Qui | Endevinalla | Amagat a la nota | Què s'ha de fer |
|---|---|---|---|---|
| M1 | Tòfol | «Este prestatge només s'obri quan ningú crida.» | Al prestatge dibuixat, tots els llibres estan tombats menys tres | Biblioteca, onada 15 amb 3 criatures o menys |
| M2 | Tòfol | «Una màquina només recorda el que passa dues vegades.» | Cada lletra que es repetix en la frase està escrita dues vegades, una damunt de l'altra | Servidor Abissal, onada 15 amb dues de cada criatura |
| M3 | Ona | «Ací baix les coses no es busquen amb llum. S'apaga i s'escolta.» | Els punts i ratlles de la vora són Morse: FOSCA | La Fosa fosca, onada 15 sense cap criatura que faça llum |
| M4 | Ona | «Quan una corrent et porta, no toques res. Conta fins a deu.» | Al full hi ha deu marques de got idèntiques, l'una damunt de l'altra | Corrents del Silenci, 10 onades sense posar, millorar ni vendre |
| M5 | Set | «Registre 88: amague els records on ningú no mira. Ningú mira el que no brilla.» | Les inicials de les línies del registre fan COMUNES | El Desballestament, onada 10 només amb comunes i rares |
| M6 | Set | «El vidre només ensenya qui eres. Jo, per exemple, soc un reflex amb porra.» | Al reflex del dibuix, Set no porta ni gorra ni placa | L'Avinguda dels Hologrames, onada 15 sense cap peça d'equip |
| A1 | Tòfol | «Un arbre sense nom és el primer que es talla.» | Les quatre fulles del marge tenen els colors dels quatre camps | Sendera de les Arrels, onada 15 amb una criatura de cada camp |
| A2 | Tòfol | «Els anells es fan a poc a poc. Els rellotges també.» | El número de pàgina: «×1» | El Cor del Bosc, onada 15 sempre a ×1 |
| A3 | Ona | «Una fulla cada dia, i el dia sis, un bosc!» | El dibuix del kelp té una fulla més en cada racó del full, d'una a sis | La Fosa de la Marea Negra: una criatura nova cada onada, sis seguides |
| A4 | Ona | «L'aigua, amb aigua. I el que és verd, amb verd.» | Dues taques de tinta: una gota i una fulla | Els Escalons de la Marea Negra, onada 15 només amb Aigua i Natura |
| A5 | Set | «Algú plantava on ningú plantaria. No ho vaig entendre. Ara tampoc.» | El dibuix és el mapa de veres (girat com al dispositiu), amb una planta en quatre buits de la vora | La Deixalleria, onada 10 només en eixos quatre buits (`TDN_VORA`). Fins al 30/12 eren «els més allunyats», però 11 dels 15 empataven i no es podia deduir |
| A6 | Set | «Ordre: que no s'adorma ningú. Jo no dorm. Problema resolt.» | Totes les finestres del dibuix són a fosques, menys les que tenen un generador al costat | El Parc a les Fosques, una apagada sencera sense cap criatura adormida |
| 7 | Filomena | «Dos agulles, un sol fil. Primer l'una i després l'altra, el mateix dia; si no, es desfà tot.» | Al mànec de les agulles: l'esquerra, una mina de gel, amb un punt fet; la dreta, un pi, amb dos | Marc passa l'onada 20 del Cor del glaciar i, el mateix dia, Alba la de la Boca |

Per comprovar abans de programar: que les 13 siguen possibles amb els vostres equips de veritat (sobretot M2, M5, A4 i A5).

## L'estació: un anell al voltant de la Glacera
Cada peça és un **tros de l'anell**; amb la setena, es tanca. El sol menut corre pel carril de l'anell i dona la volta al planeta: així torna a haver-hi
dia i nit (i d'ací ix la mecànica de llum i ombra del nivell 7).

**Estil** (Marc, 26/12): **tota daurada**, amb les sales **molt altes**, arcs apuntats, incrustacions i llum freda (lila i blau clar). La inspiració és l'estació solar d'Outer Wilds,
amb disseny propi: no se'n copia cap peça ni cap símbol.

**Per dins:** és un anell, però la corba **a penes es nota** (corregit per Marc). Sempre hi ha finestrals amb el planeta davall. Es va d'una sala a la següent
caminant per l'anell, a esquerra o a dreta; quan està tancat, dona la volta sencera. No s'assembla a la nau, que és recta.

| Peça | Sala que obri | Què s'hi veu |
|---|---|---|
| 1 Lent / Terra viva | El moll | On arriba la nau. El primer tros, sol enmig del buit |
| 2 Memòria / Anells | La sala de control | El plànol i l'estat del planeta |
| 3 Casc / Algues | El mirador | La finestra més gran, cap a la Glacera |
| 4 Antena / Filtre | Comunicacions | Les veus dels quatre personatges, des dels seus planetes |
| 5 Braços / Llavors | El taller i l'hivernacle | Una meitat de cada jugador |
| 6 Espills / Vidres | La galeria dels espills | Tot de reflexos; encara plegats |
| 7 El sol | La sala del sol | El carril per on passa el sol, i l'anell tancat |

**Al plànol**, el cap de cada personatge ix a la sala on viurà (Set 1, Ona 3, Tòfol 5, Filomena 7), però **només quan ja és allà**. Si no, res: s'hi parla allí on està, no des del plànol. Les peces les ajuden a fer: Tòfol 1-2, Ona 3-4, Set 5-6 i Filomena 7.

Queden **quatre portes tancades**, una per personatge, per a les secundàries.

## Com canvia el planeta
Es veu al vestíbul de la Glacera, al mapa de l'espai i per la finestra de l'estació.

| Peces | A la Glacera |
|---|---|
| 0 | Neu i nit |
| 1 | Un cercle de llum damunt de la neu |
| 2 | Terra fosca enmig del blanc |
| 3 | El llac respira; bambolles |
| 4 | Primer riu |
| 5 | Brots verds |
| 6 | Primeres flors i l'hivernacle |
| 7 | Matinada: prats, aigua i neu només als cims. L'aurora es queda |

Les sales i els sis mons de la Glacera es queden com estan.

## Animacions
- **La crida** (inici): la llum del sol menut parpelleja a la finestra de la nau; no aguantarà a soles.
- **El clavill:** el mapa antic es trenca amb llum i ensenya el nivell de davall. Una per planeta.
- **La peça:** set muntatges distints, cada un amb la seua història (la lent es polix, l'antena busca fins que algú contesta, els espills s'obrin com una flor).
- **Els caps:** entrada pròpia per a cada un.
- **El final:** una escena llarga entre els dos. L'ombra tapa el sol; els quatre personatges encenen el seu llum, un a un, **cada un des del seu planeta**; els espills s'obrin, l'anell es tanca i es fa de dia per primera vegada.
- Dos còmics, a l'inici i al final. Tot es pot tornar a vore al cine, amb una secció nova: «L'Estació».

## Les dues Úniques (aprovades per Marc el 26/12)
- **Marc, el Falcó solar:** robot amb **quatre ales** de plaques i **dues cues** de cinta. Es carrega al sol i cau en picat. Llum i Elèctric.
- **Alba, la Manta de l'alba:** raia feta de línies de llum, amb una cua llarga de punts. Plana per damunt del camí. Llum i Aigua. Color: tot or.
- Inspirades en dues imatges que va passar Marc, sense copiar-ne el dibuix. Esbossos: `tools/esbossos/estacio_falco.py` i `estacio_manta.py`.

Com les altres Úniques: ocupen un buit normal, van a totes les sales i pugen amb saber.

## Preus en saber (per a ajustar amb partides de veritat)
La primera, 120.000 des del 30/12 (abans, 40.000; el 26/12 Marc en tenia 268.000 i Alba 214.000). De la primera a la sèptima, en augment. S'han de calcular mirant quant guanyeu per dia quan arribeu ací.

## Per parts
1. El plànol, els diàlegs, els quatre personatges, el moll i el còmic d'inici.
2. Nivells 1 i 2 (Terra), amb les pistes i els primers canvis del planeta. **El nivell 1, fet el 26/12** (La secció prohibida · La clariana que calla; tècnic a `docs/estudi.md`).
3. Nivells 3 i 4 (Abisme). **Fets el 26/12, com el 2, el 5, el 6 i el 7** (tots de colp, Marc).
4. Nivells 5 i 6 (Metròpoli). **Fets.**
5. Nivell 7, el final i les dues Úniques. **Fets el 26/12.** Falta la part 6: dificultat amb partides de veres, mòbil i publicar.
6. Dificultat, danys, mòbil i publicar.

Amagat a la web fins al final. Les mecàniques, amb `tdbSistema` (07b-sistemes.js); la missió, amb estats (com 00-estat.js).

---

# DESPRÉS (no es fa encara): les secundàries i l'estació habitada
**Apuntat per Marc el 26/12.** De moment es construïx només fins al final de la missió principal, tot l'anterior.

- **Quan:** acabada la missió principal, en anar a parlar amb cada personatge al seu planeta, s'obri la seua secundària.
- **Què passa:** fas alguna cosa per ell que acaba fent que **se'n vaja a viure a l'estació**. Al final s'hi reunixen els quatre.
- **L'estació, un lloc comú:** s'hi pot parlar amb ells, i cada un hi fa la seua funció i **té utilitat**.
- Només la de Set va lligada a les **notes perdudes**; en alguna altra se'n pot mencionar alguna cosa.
- **Opcions de diàleg i diversos finals** per a cada missió.
- **Els dos jugadors s'han de posar d'acord** en qui la fa. Abans de començar, un avís: «És recomanable fer-la els dos junts, per a vore la missió».

## Funcions a l'estació (Marc, 26/12)
- **Tòfol:** fusió de peces de la mà. **Ona:** fusió de cap i brànquies. **Filomena:** fusió de pells.
- **Per a decidir més avant** (no cal encara): com va la fusió (juntar els efectes de dues peces, receptes fixes o les dues coses) i què fa Set
  (guardar equips i desfer fusions, desmuntar peces o expedicions).

## Idees per a eixa part (proposta, sense aprovar; la columna d'utilitat queda substituïda per l'apartat anterior)
| Qui | Per què encara no se'n va del seu planeta | Utilitat possible a l'estació |
|---|---|---|
| Tòfol | Té un rellotge a mig fer des de fa anys i no el vol acabar | — |
| Ona | Busca l'última cosa que li van encomanar | — |
| Set | Espera una ordre que no arribarà. **El fil de les notes** | — |
| Filomena | Té una bufanda a mig fer per a algú que no va tornar | — |

- **Finals:** tres per missió. Canvien els diàlegs, la sala i qui hi ha, **mai la utilitat**, perquè cap final siga un càstig.
- **Posar-se d'acord:** un proposa «la faig jo» o «la fem junts» i l'altre ho ha d'acceptar des de la seua partida. El final val per als dos.
- **Regla que es manté:** cap personatge no dona pergamins; només s'aconseguixen estudiant.

## Moll, amistat i joc de Set (ronda del 26/12)

**Moll.** La forma ja val. L'estètica és de maquinària: engranatges, llautó, ferro fosc, ivori i tubs amb manòmetres (res de palau). Tot es mou amb sentit:
- Els engranatges veïns giren al revés i a la mateixa velocitat a la vora; els pinyons de baix espenten la cremallera i la cremallera fa girar la roda gran.
- Per les finestres: el planeta gira, l'aurora ondula, les estrelles passen, el sol menut passa flotant i de tant en tant cau un estel.
- Només `transform` i `opacity`; es para si no es veu o si el mòbil demana menys moviment.

**Regla dels diàlegs.** Cap diàleg «perquè sí»: cada escena demana, conta, dona una pista o canvia alguna cosa.

**Amistat (de 0 a 150 punts, en 15 cors; Marc, 26/12).** Les missions grans són als 5, 10 i 15 cors; el pla és a part, amb Marc (porta els finals). Puja construint les seues peces, amb encàrrecs i veient escenes. Cadascú té la seua, però els canvis per a sempre els veuen els dos. Obri escenes a soles, escenes entre dos (cal el nivell amb els dos) i encàrrecs. Mai dona rotllos.

**Canvis per a sempre (es veuen després en totes les escenes):**
- Filomena fa peücs a Tòfol (amistat 2 amb els dos).
- Filomena fa un coll de llana a Set (2).
- Tòfol posa un vidre lila al fanal d'Ona (2).

**Joc de Set, «Qui diu set».** Es compta junts des de l'u, un número o dos per torn, i qui diu set perd. Es guanya dient el 3 i el 6. Set quasi sempre perd perquè li agrada dir el seu nom; amb amistat 3 ja en sap. Qui comença perd si l'altre ho fa bé; per això, si perds, et pots picar i dir-li que comence ell.

**Plànol.** El cap de cada personatge va dins de la seua zona, al costat de la icona de la sala (sense fletxes).

**Còmic d'entrada, «El missatge»** (segona versió, història de Marc; esbós: `tools/esbossos/estacio_comic.js`, amb el motor de `js/td/comic.js`). Totes les vinyetes es mouen, i també quan ja han passat. Ixen els dos junts i cap personatge més (**n'hi haurà més de quatre**).
1. Ixen del planeta amb la nau. 2. Arriba un missatge. 3. «Abans.»: un escàner lleva el gel i es veu el planeta verd, girant. 4. El plànol de l'estació es dibuixa a soles; ampliat, el tros que porta el sol dins. 5. «Som-hi.»: el sol entra al seu tros i l'anell s'encén.
**Aprovat i dins del joc** (`js/td/comic-estacio.js`). Qui envia el missatge no se sap i no es descobrix encara (Marc, 26/12).

**Fet a la sala de control:** pedestal amb el plànol i una tele a la paret esquerra amb els missatges (`js/td/estacio.js`). També el moll, la finestra de diàlegs amb les 12 escenes, l'amistat, els canvis per a sempre i el joc de Set. **Les set sales també estan fetes** (Marc, 26/12: sense personatges, de moment) i s'obrin amb les peces. Les de Set (moll), Ona (mirador), Tòfol (taller) i Filomena (sol; repartiment de Marc, 26/12) estan **buides fins que cada un hi arribe amb el seu equipatge** (secundàries); els mobles dels tres primers ja estan dibuixats, falten els de Filomena. **La part 1 està acabada** (amagada a la web); el que ve és la part 2: els nivells 1 i 2, a la Terra.


## Repàs abans d'obrir-la a la web (30/12)
Provat amb la web simulada, `TD_ESTACIO_LIVE = true` i les partides de veres (només lectura): sense obrir la Glacera sencera no ix res; en acabar-la, còmic, plànol, nota i els quatre personatges, per als dos i també de visita. Cap error. Ni la Forja ni la seua gent hi ixen.
- **Quan s'obri:** quan tots dos tenen el món 6 de la Glacera (Marc ja el té; Alba anava per la 69 el 30/12 al matí).
- **Dificultat** (`td-secret.py`, equips de veres del 30/12, sense artefactes ni Úniques; onada on arriben): 1: 30 i 30 · 2: 28 i 30 · 3: 30 i 30 · 4: 30 i 30 · 5: **19** i 30 · 6: 27 i 30 · 7: 44 i 39 (només cal la 20 el mateix dia).
- **Preus** (Marc, 30/12: el triple): 120.000, 150.000, 180.000, 225.000, 270.000, 330.000 i 450.000; en total, 1.725.000. Tenien 493.000 i 429.000: les tres primeres.
- **Pes:** l'Estació suma 1,1 MB sense comprimir; els fitxers de la Forja, amagats, 160 KB comprimits de més.
- **Mòbil** (CPU a un quart): les set sales, a 54-60 quadres per segon. Falta mirar-ho en un de veres.
- **Decidit** (Marc, 30/12): el nivell 5 es queda com està i s'obri ja: `TD_ESTACIO_LIVE = true`.
