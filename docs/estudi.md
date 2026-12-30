# Juego de estudio (`js/td/`): referencia

Detalle de la parte de estudio (tower defense gacha). El resumen y las reglas que no se pueden romper están en
`CLAUDE.md`; aquí va todo lo demás. **Leerlo entero antes de tocar `js/td/`**, y actualizarlo con cada cambio.

## Sala, reglas del usuario y gacha

- Juego de estudio: se entra por el ordenador de la habitación. Sala arcana con puntos (altar = invocar, prestatgeria = apuntar estudio, grimori (libro con páginas por asignatura + pestaña de equipo), bestiari (libro), portal = mundos, cristall = millores, estudiant = artefactos, rellotge = reiniciar, porta = habitación).
- Reglas del usuario: los pergamins (tiradas) **solo** salen de estudiar (nunca del combate); en combate se gana maná y saber (para subir niveles); el mítico solo con un 8+ en el final; los jefes dan artefactos al estudiante (3 espacios como en la autoescola sin mascota, `TD_EQUIP_SLOTS`: cap, mà, pell; uno por espacio). Los artefactos NO se comparten entre carreras/módulos: cada sala tiene los suyos (`tdUseRoomArtifacts`, `artRoom`/`artBank`). Cada mundo da su propio artefacto, uno por mundo (`TD_ARTIFACTS[].world`; la Biblioteca conserva los dos de antes). En Informàtica el estudiante es Marc, un ajolote sin bordes con sombrero de mago fijo (`tdAxoSvg`, pieles en `TD_AXO_SKINS` vía `TD_ARTIFACTS[].skin`, piezas en `TD_AXO_WEAR`); sus espacios son branquies, mà y pell (`tdEquipSlots`, `TD_EQUIP_SLOTS_AXO`); los artefactos de la Biblioteca son el Bastó d'aprenent (id `cafe`) y la Pols d'estrelles (id `auriculars`): los id no cambian para no romper partidas; en el bosque, Alba, la granoteta druida (`TD_DRUID_*`): el Bastó de la natura (id `capallop`, hueco de mano; antes era la capa de lobo) se coge con la mano derecha (la capa de musgo del druida se queda siempre) y la Pell de bolet (`setes`, del Corro de bolets) cambia sus colores (`TD_FROG_SKINS`).
- Probabilidades (`TD_RATES`): común 66 / raro 27 / épico 6 / legendario 0,9 / mítico 0,1 %; un 8+ en el examen final da la mítica y además potencia el campo para siempre (`td.boost[campo]`: 55 / 30 / 10 / 4 / 1 %). Garantía (`TD_PITY`): épico 30, legendario 50, mítico 200, con «pity suave» en el último 15 % (`tdSoftChance`). El altar es un banner tipo gacha con fondo temático por campo (`tdBannerBg`) y legendarias y mítica en grande; las probabilidades, en «Detalls». Cada invocación solo da criaturas del campo elegido. Las asignaturas se agrupan en **campos** (`TD_SUBJECTS[k].classes`): pergamins, garantía y criaturas son por campo; se apunta el estudio en la prestatgeria (una lleixa por campo, 4 en total, libros de actividad de la gama del campo, también «Anar a classe» y «Fer un projecte», y al final el libro de exámenes, que se abre para elegir asignatura y nota). Cartel de missions diàries (3 al día, pergamins extra fuera del límite, `TD_MISSION_ACTS`). El cristal de la sala es el de la ventana de millores (`%CRYSTAL%`); cada sala tiene su cristal con sus millores, independientes (`upRoom`/`upBank`, `tdUseRoomUpgrades`). Nivel máximo = 5 × estrellas; niveles 10 y 20 mejoran la habilidad. Maná del combate: solo el inicial y el que dan los enemigos al morir (nada por tiempo). Copias → estrellas (1/2/4/7/11), pero subir de estrella se paga con saber (`TD_STAR_COST`, botón en el grimorio; `o.stars` guarda las pagadas). Nunca se dan estrellas por copias al cargar (sin `stars` → ★1).
- Balance (`tools/td-progres.py`: equipo de 6 en el mundo 1 de cada sala, de Nv1 a Nv25 ★5): nivel +7 % de daño, estrella +15 % (+5 % de velocidad), mejoras en combate ×1,35/×1,75; dificultad de los mundos en `TD_DIFFICULTY` (vida ×1,95 y ×1,15 distracciones por oleada desde el 24/11 —antes ×1,5 y ×1—, saber ×2) y `TD_WAVE_HP` (los jefes suben la mitad por oleada). Objetivo: al principio se pierde, con Nv5 se gana justo, desde Nv10 holgado.

## Correo y préstamos

- Correo (`TD_MAIL`, `td.mail` = recogidos): mensajes del equipo con regalos (p. ej. compensar errores). **También desde la base de datos, sin tocar el código**: tabla `mail` de Supabase (id, title, sender, body, gift_pergamins 0-100 de cada campo, gift_saber, to_player marc/parella o vacío = los dos, active). El juego solo la lee (RLS: select de las activas; se escribe desde el panel de Supabase); `cloudMail` en `js/cloud.js` la baja al entrar en una sala y al abrir la bústia (`tdCloudMail`, ids con «n:»). Los textos van escapados (`tdMailEsc`). Solo se entra por la bústia de cada sala, dibujada en perspectiva con la sala (punto `mail` en `tools/sala-estudi.js` y `tools/sala-forestal.js`; clases `td-mailbox-flag` / `td-mailbox-letter`, bandereta alzada si hay algo nuevo; botón «Correu» en móvil); la habitación ya no tiene correo.
- Mensajes del código (`TD_MAIL`) con `who` (marc / parella): solo los ve esa persona (`tdMailForMe`; el comú los ve todos). Los `pergamins` pueden ser un número (de cada campo) o por campos (`{ alg: 10 }`, `tdMailScrolls`). El 30/11: «Perdó per la Matriu inversa»: Marc, 10 pergamins de Matemàtiques; Alba (otro mensaje), 100 esporas.
- Los mensajes salen plegados (solo el título, «Nou» o 🎁 si no está recogido); al tocar uno se abre (`tdMailOpen`) y, si no lleva regalo, queda leído. En el texto, `\n` es un salto de línea. El 30/11: «Notes del pegat (30/11)» para los dos. El 08/12: «Notes del pegat (08/12): l'Abisme» (para los dos, escrito sobre todo para Alba) y «Dues criatures noves a la Cúpula, i gràcies!» (id `perdo-2026-12-08`: notas del Corredor → Estació de neteja y Tauró balena → Peix drac negre, en tono de agradecimiento, no de disculpa; 10 pergamins de cada campo).
- El correo tiene dos pestañas: Missatges (`TD_MAIL`) y **Préstecs** entre Marc y Alba (`js/td/share.js`): se pide una criatura concreta del otro o se le deja una; quien la recibe la acepta (si la había pedido, entra sola). Va a un **buit de préstec** (`td.loan`; desde el mundo 6 hay un segundo, `td.loan2`; dura hasta cambiarlo por otra), sale en los combates de su sala (`tdDeck`, marca 🤝) con el nivel y las estrellas del dueño (`tdStats`), y el dueño la sigue usando. Sin tablas nuevas: cada uno escribe sus mensajes en su partida (`td.share.out`: ask/give/no) y lee los del otro de su partida en la nube; `td.share.done` = contestados. El comú no presta. La prestada se ve sobre un altar con la criatura flotando (`tdShareAltar`). En pruebas nada llega a la nube: cada perfil guarda su correo en local (`estudi-proves-correu-<qui>`, `tdShareStore`/`tdShareRestore`) y el otro perfil del mismo navegador lo lee de ahí.

## Dibujos y criaturas (leer antes de crear una)

- Atención al detalle en todos los dibujos (lo pide el usuario): proporciones reales, mesas con 4 patas, nada de trazos sin sentido, cada proyectil es la pieza que la criatura lanza (desaparece del cuerpo mientras vuela y se vuelve a formar), los artefactos se llevan puestos en el estudiante (`TD_ARTIFACT_WEAR`), sin bandas en los lados de las escenas (el fondo y la viñeta continúan fuera del viewBox). Los enemigos mueren disolviéndose en su color.
- **Para crear o retocar una criatura: skill `crear-defensor`** (ficha, dibujo, animación, grimorio, integración y comprobación fotograma a fotograma). Lo esencial:
- **Criaturas participativas** (lo pide el usuario; tenerlo en cuenta al crear cualquiera): en combate el sprite actúa, no solo flota. Lo que lanza es una pieza real de su cuerpo con el mismo tamaño, forma y orientación, y el cuerpo reacciona para dispararla (gira, apunta, se recarga, alterna piezas). Ejemplo: la Brúixola gira la aguja para que la mitad que toca (roja o blanca, iguales) apunte al enemigo, la dispara y vuelve a crecer (`aim`, `aimHold`, `alt`, `projR`). La pieza lanzada vuelve a crecer despacio y acaba justo cuando sale el tiro siguiente; no se dispara una pieza a medio crecer (`regrow`, `tdbPartOut`).
- **Habilidades especiales** (lo pide el usuario): toda épica, legendaria y mítica tiene una además del ataque normal, y salen **poco** (cada 8-15 ataques, `special.every`) para que el Projecte integrador (cada 3) tenga valor copiándolas. Las que cambian el tiro (`TD_SHOT_SPECIALS`: llança escalada, disàmara que arrela, sobrecàrrega de la Tesla, mel del rusc, gran bramit del cérvol) van en `t.boostShot`/`p.sp`; el Projecte las hace desde su sitio. Zonas de suelo: `tdbZone`. La Canya y el Contrafoc se quedan como están (decisión del usuario).
- **Elementos** (`TD_ELEMENTS`, `d.el` por criatura en `TD_DEFENDER_ELEMENT`): físic, elèctric, foc, natura, arcà, buit (∅: las matemáticas y el Compilador), aigua (💧, acto 2: Estrella de mar graf, Banc de peixos; Interferència y Cable trencat son débiles a ella, Bossa y Taca d'oli fuertes), y llum/ombra (siempre con ventaja; la Ombra la tiene el Leviatan del límit (acto 2, mitad de daño en la ficha)). Cada distracción es débil a uno (×2) y fuerte contra otro (×0,3) (`TD_ENEMY_ELEMENTS`, `tdElemMult`); el número de daño sale del color del elemento (grande si es débil, pequeño si resiste). `tdbDamage(e, n, src)`: src es la criatura (o el elemento; null = daño puro, p. ej. la pesca). Se ve en el bestiario, el grimorio, el equipo y al elegir criatura en combate (`tdElemTag`, `tdElemDot`). En el grimorio solo el elemento, no contra qué.
- **Aparador del grimorio** (siempre, para cada criatura nueva o cambiada; si estrena archivos de dibujo, combate o CSS, hay que añadirlos también a `tddemo.html`: prueba `tools/proves/demos.py`): la demostración del libro ES el combate real (`tddemo.html?d=<id>` en un iframe, `js/td/demo.js`: mismo código, mismas animaciones, no guarda nada). Solo cambian las condiciones, favorables para lucir el arma: escenario por criatura o rol en `TD_DEMO_SCENES` (camino, vista acercada, dónde va, amigas al lado —`allies`—, qué distracciones pasan y agrupadas cómo). La demo empieza con todo cargado a la mitad (especial, tic doble, pilas, carga) y luego va al ritmo real; **antes de publicar, comprobar que sale** (`python tools/td-demo-check.py`).

- **Cúpula (abf) en «neó orgànic» (07/12)**: las 19 criaturas de la Cúpula pasan por `neoOrganic(svg, colorDelCamp)`
  (07-criatures-abisme.js) al cargar: cada forma rellena queda oscura y teñida de su color y el contorno es un tubo de
  neón (`tube`); puntos pequeños → lucecitas; formas con clase → `<g class>` para que el tubo se mueva con ellas. Runas,
  núcleo y chispas no se tocan; el tiro (`proj`) también pasa. Una criatura nueva de la Cúpula lo recibe sola: dibujarla
  como siempre (con relleno y trazo) y comprobar cómo queda. El fondo de los mundos de la Cúpula (`tdbReefBackground`) es
  agua honda oscura y el camino, arena oscura con borde turquesa.

- **Luz del Abisme, «linterna clara» (07/12)**: las luces se pintan desde `tdbRender` con `tdbLightsDraw()` (máx. 10/s, solo
  si cambian), no desde la simulación: se ven antes de empezar la oleada. Cada luz abre el hueco en la oscuridad
  (`#tdb-lights`, máscara) y marca su alcance con una vora discontinua de su color (`#tdb-pools`; color = campo de la
  criatura, 4º elemento de `tdbLightsNow`). Penumbra más oscura (0,66). La lógica de «a fosques» sigue en `tdbDarkUpdate`.
- **Bosquet de kelp (Tala de kelp y Bosc submarí)**: la zona `kelpnet` son tallos que crecen del suelo (`kelpStalk`,
  `kelpPatch`); los de detrás van en `#tdb-lines` y los de delante en `#tdb-over` (`S.front`, `z.front`): las
  distracciones pasan entre ellos. La parada de la red solo la primera vez (al volver a enredar, solo el golpe).
- **Santuari de cetacis**: el canto vuelve a ser como antes del rework (anillos de onda de sonido y notas; lo pidió el usuario). La
  migración (`santuari.whale`) y el ataque del Banc de tonyines (`TD_ROLL_ART.tuna`) pasan por `neoOrganic`.
- **Paradas rebajadas (07/12)** en las que frenan: Tala 1→0,4 s, Bosc submarí 1→0,4 s y temporal 1,5→0,8 s,
  Observatori 0,5 s, Turing 1 s, Cranc reial 0,6 s. Compensado: Tala daño 22→30, Bosc 5,9→8,2 (td-bot: 105 % y 111 %).
- **Observatori submarí, rework (07/12)**: sin proyectiles. Las esferas hacen pulsos pequeños por orden y el quinto es
  uno grande de todas (`tdbObsPulse`). El observatorio es un faro: haz que gira (`light.beam`: `tdbLightSources` lo da
  como sector `[x,y,0,{a,half,len}]` y `tdbInLight` lo usa para la lógica). td-bot 100 %. Sin círculo de luz propio:
  solo el haz y las lámparas de la cinta. **ROV**: solo un cono que sale de él hacia donde va (`light.cone`, `w.ang`).
  Luz sin color propio (el haz cálido se quitó: toda luz es un hueco en la oscuridad) y con **borde suave**: los
  círculos llenos hasta 0,8 r y se apagan a 1,3 r (`#tdb-lg-c`); los haces, llenos hasta la mitad y con tres capas a
  los lados (`tdbLightsDraw`). **Ojos a fosques solo en los jefes** (`.boss`): las normales, silueta sola.
- **Observatori, segunda vuelta (07/12)**: sin discos alrededor. Como el Contrafoc: en cada brazo de la cruz
  (`tdbFireSpots`) que cruza el camino pone un tramo de cinta (240) con 4 luces (`tdbObsSegs`, `t.obs.segs`). Los pulsos
  salen de las luces del suelo: en cada tiro estalla la luz k de cada tramo y al acabar la vuelta, todas (el grande).
  Daño base 6 (08/12; antes 4): Fosa Nv1 54 (las MH 57-78); td-bot 160 %.
- **ROV Nereida, «patrulla con foco» (07/12)**: va y viene por su tramo de camino sin parar (`patrol`, `tdbRovPatrol`);
  solo ataca lo que entra en su cono y al alcance del brazo: se para, estira el brazo articulado (`tdbRovArm`, en
  `#tdb-fx`) y lo aprieta (daño continuo, frena ×0,45 con `e.gripUntil`). Cada 4 apretones, estirón (`tdbGrab`). El
  robot gira entero hacia donde mira y el cono sale del foco; luz solo fuera de la jaula. td-bot 94 %.
- **ROV, tercera vuelta (07/12)**: más lento (95) y sin el cable fuera de la jaula (`.go .rov-tether`). Ataca con la luz:
  cada 1/rate s un destello del foco (`tdbRovFlash`) golpea a todas las de su cono (×`patrol.hit`). La pinza solo para el
  especial: cada 6 destellos estira el brazo, agarra a la más próxima del cono y la arrastra 200 hacia atrás poco a poco
  (`w.grip.pulled`), luego parada 1 s y golpe ×2,2 (`tdbGrab`). **Revisado**: golpeaba a todas las del cono (×1,9) y en
  la Fosa hacía 118 de DPS medio a Nv1 (la Barrera 94, la Gamba 79, el Santuari 51). Ahora solo a las 3 más cercanas y ×1:
  61 (y 46 a oscuras, donde las demás sin luz no pegan). Medido con todos los huecos de la Fosa (td-bot solo prueba uno).
- **Banc de tonyines (07/12)**: las pequeñas ya no giran como una sola imagen: cada una con su órbita, velocidad y
  coleteo (`animateMotion` con `rotate="auto"`, `.tf`). Alcance 320 → 230 (td-bot 99 %).
- **Peix drac negre (07/12) en lugar del Tauró balena** (mismo id `taurobalena`, para no perder partidas): abisal que pega
  a oscuras (`seesDark`, `darkBonus` 1,4). Rol `dragon` (`tdbDragonShot`): rayo instantáneo desde la luz del hilo
  (`.lure`) a la más avanzada de las que están a oscuras y abre la mandíbula. Cada 6,
  `raigroig`: un rayo largo que atraviesa toda la línea (×2). **Francotirador** (08/12): alcance 820, cadencia 0,4, daño 38 (antes 420 / 0,7 / 30); Fosa Nv1: 57 con luz, 75 a oscuras. Dibujo como la lámina de referencia (Idiacanthus): cabeza a la izquierda con la boca abierta y el hilo de la
  barbilla, cuerpo largo y recto hacia la derecha que se curva hacia abajo y vuelve por debajo hasta la cola en horquilla;
  aletas de radios (dorsal y anal) en la parte de atrás, una pectoral fina y fotóforos en el vientre (`.ddots`). Cabeza como la lámina: alargada y seguida del cuerpo (sin borde
  en el cuello), ojo grande delante, opérculo, mandíbula de abajo larga, abierta, curvada hacia dentro y en punta, dientes de aguja. Una onda suave recorre el
  cuerpo; al apuntar (ψ entre 135° y 225°) la cabeza gira la mitad y el tramo de delante del cuerpo gira con ella; el hilo de la barbilla va hacia delante y deja la luz delante de la boca; los fotóforos de la espalda se encienden uno a uno con la carga del especial (`charge` = tiros desde el último / 5; `.ddots` / `.ddots-off`); si la presa está a la derecha, todo el dibujo se gira en espejo (`.drac` scaleX(-1) con transición, `t.dracRight`). Contorno gris, la única luz es la del
  hilo (`.lure`). `TD_ART.taurobalena.pose(t, ψ)` + `tdbDracAnim`. Sin chispas ni núcleo.
  El rol `filter` (`tdbFilter`) queda sin criatura. Elemento 2: ombra.
- **Estació de neteja (08/12) en lugar del Corredor biològic** (mismo id `corredor`): buffer, no ataca (rol `cleaner`,
  `tdbCleaner` en 06-rols). El pez limpiador y la gamba (más lenta; cada uno a una distinta, `t.cls`, `tdbCleanerOne`) van por turnos a la criatura de su alcance (480) que hace más que no limpia
  (desde el 28/12, a **todas las del mapa que hacen daño**, `tdbNetejable`; las que no disparan —Riu renaturalitzat, Reserva de la fosa, ROV…— reciben la mejora en `tdbNetMult`; prueba: `tools/proves/farmacia.py`), limpia 0,6 s y la deja a tope 5 s: +50 % de daño (`tdbAuraMult`) y +50 % de
  cadencia (`t.cd` en el bucle), con un brillo flojito (`.tdb-clean-on`) y burbujitas que salen de debajo y suben (`.tdb-cleanbub`). Vuelve a la roca y descansa 0,8 s. Cada 6 limpiezas,
  `netejatotal`: todas a tope 3 s. Dibujo: roca con anémona, gamba limpiadora (rayas rojas y blancas,
  antenas largas) y el pez (`.wrasse`, se esconde mientras está fuera; el que nada lo pinta `tdbCleanerDraw`). Las
  funciones del corredor (`tdbCorridor*`) quedan sin criatura.
- **Luz, paso 4 (08/12): los mundos 3** (Estació y Fosa). Rayos de luz natural **fijos**: tres de los cuatro de antes del rework
  (`TD_REEF_RAYS` 200, 620, 1080; el de la derecha, fuera; caen un poco inclinados y se ensanchan hacia abajo). Son haces `[x,y,0,B]` con el
  vértice muy arriba y `B.fade` 0,9 en `tdbLightSources`: iluminan de verdad. Sobre el mapa, no la pantalla (en vertical
  entran por el lado, pero se juega igual). **Plancton**: solo donde no llegan los rayos (los 3 tramos oscuros más largos del camino, 180 de largo en medio de cada uno): motitas cian que cada 6 s (cada tramo
  desfasado 2 s) se encienden 1,8 s e iluminan todo su tramo (círculos r 75; clase `.on`). `tdbNatureLights`,
  `tdbPlanktonOn`, `tdbPlanktonTick` (02-foscor).
- **Demos y oscuridad (08/12)**: la demo es oscura solo si la criatura tiene que ver con la luz (`light`, `seesDark`,
  `hitsDark`, Secchi, Observatori, forma abisal de luz). Las de sombra sin `seesDark` (Ós, Àguila, Turing, Spaghetti en el
  Abisme) ya no: no podían pegar a nada. `hitsDark` (nuevo): las armas que hacen luz al pegar (Tremolosa, Kraken, Disc de
  Secchi) pueden pegar a lo que está a oscuras (si no, nunca encendían nada). **Tapís de les fosses**: enlace 720 (antes todo
  el mapa) y las criaturas conectadas dan luz (110). **Llanterna del rap / Bastó del calamar**: a oscuras todas las criaturas
  dan luz (90 + 240 × bonus; 120 con el bonus de nivel 1) y las que ya daban, más.
- **Grimori (08/12)**: las criaturas fusionadas en una Matrícula ya no salen nunca como «por ver» (aro dorado, `td-news`, ni el «!» de la pestaña). La descripción sigue arriba y los botones de mejorar quedan fijos abajo de la página (`.tdbook-fix`, sticky), y al mejorar no se pierde
  la posición de scroll (`tdRenderPanel` guarda y repone `scrollTop`). **Hoja de colocar (08/12)**: con ratón ya no se
  esconde al primer movimiento por el mapa: solo si el ratón se queda 0,6 s lejos de la hoja (80 px por encima) y nunca en
  los 1,2 s después de abrirla.
- **Preview de estructuras**: al elegir criatura en un hueco se ve dónde pondrá lo suyo (Observatori, Boies, Ecoducte;
  el Contrafoc y la Turbina ya lo tenían) — `.tdb-struct-preview` en `tdbPreview`.
- **Arreglo**: al volver a pintar el mapa (`tdbBuildView`: girar la pantalla, volver a un combate en marcha) se perdían
  las estructuras fijas de `#tdb-lines` (cinta del Observatori, boias, Ecoducte, Contrafoc); ahora llama a `tdbRelines()`.

## Salas: detalles de interfaz

- Al recargar (F5) se vuelve a donde se estaba (DGT, carretera, sala de Informàtica o de Forestal): `setPlace`/`getPlace` en `sessionStorage` (`estudi-lloc`, `js/room.js`) y `restorePlace` en `main.js`; la autoescola del otro no se reabre sola.
- Prestatgeria: lo último apuntado sale debajo de las misiones (con barra). **Registro** (ya no hay faristol en la sala: es un libro debajo de la lista de asignaturas de la prestatgeria, `tdRecordBookHtml`, que abre la coberta y luego el panel `record`, con «← Prestatgeria» para volver; `td.record`: actividades por campo, exámenes con nota y días estudiados; se rellena con `td.log` la primera vez, `tdCleanRecord`). Grimori → Equip: ordenar por raresa/cost/element/nivell/tipus (`TD_TEAM_SORTS`). Portal: el equipo a la izquierda con sus dibujos animados. Pergamins dibujados distintos por campo (`TD_SCROLLS`, `tdScrollSvg`). Las criaturas ya colocadas se ponen al día al subir nivel/estrellas/artefactos (`tdbRefreshStats`, desde `tdSave`).
- Invocación: pantalla propia; «Saltar» se para en legendarias y míticas; la mítica se monta pieza a pieza.
- Estilo de las criaturas: símbolos de energía en neón sobre fondo oscuro (referencia: «Animation vs. Math»), sin caras; cada una hecha con los símbolos de su asignatura y la pieza que lanza forma parte del cuerpo. Pocas y cuidadas.
- Reiniciar: el rellotge de sorra ja no és a cap sala (ho va demanar l'usuari, 30/11); `tdAskRestart` queda sense punt. Conservava criatures, pergamins, artefactos y registro.
- Criaturas por campo: obligatorias solo la legendaria y la mítica; 2 comunes por carrera. Si una tirada saca una rareza que el campo no tiene, da puntos de estrella (`td.stelles[mode]`; «espores» en el bosque, `TD_POINTS`) que en el grimorio compran copias de cualquier criatura de la carrera (`tdBuyCopy`); la mítica, solo si ya la tienes y a 1.000 la copia (`TD_MYTHIC_COPY`, desde el 30/11); las Matrícules d'Honor no. Las retiradas se fusionan con `TD_MERGED`.

## Criaturas por carrera y campo

- Hoy: Informàtica (1.º del grado en la UJI, plan EI26xx) por zonas: Matemàtiques (`alg`: Sumador, Vector épico, Determinant, λ; Càlcul y Àlgebra), Lògica i dades (`dad`, amarillo: Discreta y Estadística; Taula de veritat rara —alterna V fuerte y F que frena, `truth`—, Llei dels grans nombres —más daño cuanto más seguido pega a la misma, `ramp`, especial `converge`—, Quantificadors ∀∃ —∀ golpe pequeño a todas las del mapa y ∃ golpe enorme a una al azar, `quant`, especial `forall`— y Mètode de Montecarlo mítico —mejoras al azar a 3 aliadas cada 4 s, `buffer`/`tdbRoll`/`tdbApplyBuff`, especial `simulate` para todas—), Programació (`prg`: Punt i coma, If/else, Compilador, Stack; Prog I y II, Eines, Dret TIC) y Màquina (`maq`: Resistència, Rellotge de CPU, Bobina de Tesla, Condensador; Electrònica y Fonaments de Computadors). Forestal (Alba, 2.º del ciclo de Gestió Forestal i Conservació del Medi; las 10 asignaturas del plan, confirmadas) con Gestió de monts (`mnt`: Pi, Anells, Contrafoc, Carrasca) Quadern de camp (`pin`, projecte intermodular, IPO y transversales; Brúixola, Disàmara (id `samara`), Anellador, Projecte integrador) y Fauna (`fau`, cinegètica y pesca: Prismàtics, Canya de pescar —arrastra hacia atrás, `hook`—, Rusc d'abelles —veneno, `swarm`— y Cérvol de la brama —onda que hace retroceder a todas, `bellow`—) y Conservació (`cns`, lila: Gestió de la conservació del medi natural; Gla rara —rebota en 2 y cada 5 tiros brota, `sproutEvery`—, Micorriza épica —red de hongos: cuando una criatura conectada pega, el hongo también, `link`/`tdbMycLink`, especial `spores`—, Ecoducte legendario —puente sobre el tramo más cercano (capa `#tdb-over`): las que pasan por debajo pierden un % de la vida que les queda (6 % a Nv1, sube con el daño de la criatura hasta el 35 %, `tdBridgeTax`), `bridge`/`tdbBridges`, especial `fauna` cada 8 que pasan— y Microreserva mítica —flores en el camino que frenan y dañan 20 s, como mucho 6, `flora`/`tdbFlower`, especial `bloom`—). Los campos se hacen por zonas temáticas; las asignaturas de una zona futura siguen en su campo actual hasta que la zona tenga criaturas. En el bosque los enemigos son los mismos (mismo nombre y truco) con otro aspecto (`TD_FOREST_ENEMIES`, `TD_FOREST_ENEMY_ART`; las pequeñas que nacen de otra —scroll menut, pestanya— también van al bestiario, `tdEnemy`), y el mundo 1 es el mismo trazado con fondo de bosque (`tdbForestBackground`).
- Acte 2 (l'Abisme, `docs/acte2.md`): Estació del Silenci (`abi`): Hipocamp integral (alg, rar), Coral git (prg, comú), Tremolosa transistor (maq, rar), Estrella de mar graf (dad, comú). Cúpula de kelp (`abf`): Repoblació de posidònia (mnt, rar), Boia del transecte (pin, comú), Banc de peixos (fau, rar), Boia de reserva marina (cns, comú). Estació, èpiques/llegendàries/mítiques: Nàutil de Fibonacci, Pop de Taylor, Leviatan del límit (alg); Cranc try/catch, Bernat ermità, Anguila async/await (prg); Anguila de corrent altern, Turbina mareomotriu, Catxalot sonar (maq); Peix pallasso k-means, Balena big data, Kraken neuronal (dad). Les de l'Abisme porten `mode` a la fitxa.

## Mundos (2, 3 y 4 de cada sala)

- Mundo 2 de cada sala (Laboratori de Circuits, id 2 · La Pineda, id 102; se abren al superar el 1, `needs`/`tdWorldShut`): camino en bifurcación (`world.paths`, cada distracción lleva el suyo, `e.P`/`tdbP`), fondos `tdbLabBackground` y pinar (`tdbForestBackground` con `pine`), `hp`/`mana` propios del mundo (vida ×1,25 en el Laboratori; ×0,95 en la Pineda, porque las formigues resisten lo físico y el bosque tiene muchas físicas). Distracción nueva Pestanyes obertes / Formiga reina (`spawn`: deja pestañas/hormigas detrás) y jefe L'Algoritme / Papallona irisada (`shift`: cambia de debilidad cada 6 s, icono encima, color `--shift`). Artefactos: Pell bioluminescent (Marc, `biolum`, +15 % saber) y Banyes de cervatell (Alba, `banyes`, cap).
- Mundo 3 de cada sala (Sala de Servidors, id 3 · El Riu, id 103 = mismo trazado en zigzag con un río que cruza y puentes de madera, `world.river`, `tdbRiver`/`tdbBridgesArt`; fondo de racks `tdbServerBackground`; vida ×1,45 / ×1,35): distracción nueva Reels / Cranc de riu (`shield`: un escudo para los 5 primeros golpes —el daño continuo lo atraviesa—; roto, va un 60 % más rápido, `tdbSpeedMult`) y jefe La data d'entrega / La riuada (`deadline`: cuanta menos vida, más rápido, hasta ×2,6). Artefactos: Corona de LEDs (Marc, branquies, +15 % alcance, `leds`) y Fona de vímet (Alba, mà, +12 % velocidad, `fona`). MH de la oleada 100: **Màquina de Turing** (Taula de veritat + Quantificadors; `tape`: escribe 1 —recibe ×2 de daño— o 0 —más lenta— con un cartelito encima, `tdbWriteBit`; especial `halt`: todas paradas 2 s) y **Ós de la mel** (Rusc + Canya; `walker`/`tdbWalker`: sale de su cueva al camino más cercano, corre en contra de las distracciones mordiendo —la miel envenena—, vuelve y descansa comiendo miel; el grupo `.walk` se mueve por el mapa; especial `growl` cada 12 mordiscos).
- Mundo 4 de cada sala (El Núvol, id 4 · La Muntanya Cremada, id 104): «doble entrada», dos caminos que salen de arriba y de abajo y se juntan antes del cristal (`ext.pres`: un trozo nuevo por camino a la 50; el estudiante arriba a la derecha); fondos de nubes con cables y paquetes de datos (`tdbCloudBackground`) y de monte quemado con brasas, troncos negros, humo y brotes (`world.burnt`, `tdbAsh`/`tdbBurntDeco`); vida ×1,3 / ×1,25, maná +170. Distracción Videojoc / Llebre (`blink`: salta 130 adelante cada 3,5 s) y jefe Ransomware / La processionària (`lock`: «cifra» —candado / nido de seda— una criatura al azar, que no ataca hasta que el jefe pierde un 20 % de vida, `t.lock`). Artefactos: Pell de núvol (Marc, pell, +10 % maná por oleada `waveMana`, piel blanca y azul con textura de nubes `TD_AXO_WEAR.nuvol`) y Corona de cendra (Alba, cap, +10 % daño `dmg`). MH: **Matriu inversa** (Vector + Determinant; lanza sus corchetes que atraviesan y rematan por debajo del 15 % `execute`; especial `invert`: las de su alcance andan hacia atrás 2 s, `e.revT`) y **Xarxa del Bosc** (evolución de la Micorriza con la piedra; red a TODAS las criaturas del mapa, especial `spores` con `all`: esporada en el alcance de cada criatura).
- Balance de mundos: `python tools/td-progres.py [--mon=2]`.

## Combate

- Mejoras ◆ dentro del combate: ◆◆◆ normal, ◆◆◆◆◆ con los 5.000 (`up5`) y **sin límite** con los 15.000 de «sense límit» (`nolim`; `tdbUpMax` = `TD_UP_INF`). Pasadas las 5, cada ◆ cuesta un 40 % más (`tdUpCost`) y suma +0,5 al multiplicador (`tdUpMult`); se ven como «◆6», «◆7»… (`tdbDiamonds`).
- Si quitas del equipo una criatura que está puesta en un mundo que va solo, sale del campo como si la vendieras (60 % del maná: con el 100 % quitarla del equipo sería una venta mejor), con aviso (`tdbPruneTeam`: al quitarla, al volver al mundo y al restaurar la oleada).

- **Estadística de daño** (botón 📊 de la barra, `tdbStats`, `#tdb-statsbox`): ranking del daño de cada criatura desde que empezaste el mundo, con barra, número y %. Se suma en `tdbDamage` (`tdb.dmg[id]`, solo lo que de verdad quita), se guarda en la foto de cada oleada (`snap.dmg`, limpiada en `okSnap`) y se refresca cada segundo mientras está abierta.

- Vida que quitan al cristal: `lives` de la distracción (las normales, además, × (1 + oleada/50): ×3 en la 100, `TD_LIVES_WAVE`; jefes y gigantes no) × `tdLivesMult` (`TD_LIVES_WORLD` por mundo: 1, 2,25, 4,5, 6,75, 9, 11,25; desde el 30/11), redondeado y como mínimo 1.

- Fuera de los mundos de 100 oleadas, un jefe que llega al cristal lo rompe (`tdbShatter`); en los de 100, jefes y gigantes quitan 10 vidas (`TD_IDLE.bossLives`).
- **Límite de criaturas iguales en el mapa** (`TD_PLACE_LIMIT`: común 4, rara 3, épica 3, legendaria 2, mítica y MH 1; `tdbFull`); antes, pagando 5.000 de maná (`TD_UP5_COST`, `tdbBuyUp5`, botón «◆5» en el selector o en el panel de una criatura al máximo) las criaturas de ese mundo se pueden potenciar hasta ◆◆◆◆◆ (`tdb.up5`, en el snapshot; `upgradeMult` 1 / 1,35 / 1,75 / 2,2 / 2,7); después, pagando 10.000 (`TD_LIMIT_DOUBLE_COST`) el límite se dobla en ese mundo (`tdb.dbl`, va en el snapshot). La demo no tiene límite.
- Combate: «⏸ Parar a la següent» (`tdb.hold`: al acabar la oleada espera a «Continuar»), 📖 bestiario del mundo (`tdbBestiary`, debilidades y resistencias), el selector de abajo se esconde al pasar el ratón por el mapa (`.tdb-bottom.peek`; 👁 en táctil). Las MH tienen dos elementos (`TD_DEFENDER_ELEMENT2`, `d.el2`): la mitad del daño con cada uno y el número partido en diagonal (`tdbDualFill`). Contrafoc (el tallafocs): hace una **cruz** desde su hueco (arriba, abajo, izquierda y derecha) y cada brazo llega hasta el primer camino que encuentra dentro de su alcance; allí pone una línea de fuego que cruza el camino, y el brazo se ve como tierra quemada desde la plataforma (`tdbFireSpots`, `l.arm`). Como mucho 4; los brazos que no llegan a ningún camino no ponen nada (decisión del usuario, 30/11). El Ecoducte usa el brazo más corto, en los tramos rectos que más camino le dejan dentro del alcance (`tdbFireSpots`), se recalcula al ampliar el mapa o mejorarlo (`tdbRelines`). Al volver a un combate en marcha, `tdbBuildView` vuelve a meter las distracciones y proyectiles. Con la pestaña oculta, el combate sigue con un `setInterval` (tiempo real); si el navegador lo congela, lo que falta va al banco ×4.
- Distracciones: pasos al caminar (`td-walk`) y partes animadas (`.legs-a/.legs-b`, `.ant`, `.tail`, `.petals`, `.shroom`); los destellos (quemar, cambiar, warp) van en el grupo `.tdb-enemy`, no en el dibujo, para no parar el paso.
- General: en PC con pantalla pequeña todo se encoge con `zoom` (`fitZoom` en main.js, no en táctil); botón ⛶ de pantalla completa en las barras de arriba; favicon (libro abierto con una estrella: mitad lila Informàtica con líneas de texto, mitad verde Forestal con una hoja; «Estudi Incremental») dentro de index.html.

- **Rendimiento e impacto (07/12, `docs/revisio-codi.md`)**: para reiniciar una animación CSS, `tdbRestart(el, clase, ...quitar)`
  (nunca «quitar clase → `getBoundingClientRect` → poner»); distancias con `tdbDistTo(e, x, y)` (la posición se recuerda
  mientras no cambie `e.dist`); textos del marcador con `tdbTxt`; las luces de la oscuridad del Abisme se rehacen como mucho
  10 veces/s y solo si cambian; los LED de los racks van en 3 grupos por rack. Impacto con la Web Animations API y solo si se
  mira el combate y sin movimiento reducido (`tdbJuiceOn`): destello al recibir daño (`tdbHitFlash`, máx. 8/s por distracción),
  golpe al cristal (`tdbCrystalHit`: destello rojo + sacudida de 4 px) y jefe derrotado (`tdbBossImpact`: pausa de 60 ms,
  sacudida de 8 px y estallido). Las distracciones oscuras del Abisme llevan ojos y manchas que brillan (`eyeGlow`, `spotGlow` en art.js).

- **Portal de la sala y combate de fondo (07/12)**: el portal ya no usa un `<use>` del juego en vivo (cada cambio del
  combate obligaba a copiarlo todo: la sala iba a ~900 ms de CPU por segundo); muestra `#tdb-play-snap`, una copia que
  `tdbPortalSnap()` rehace cuando se pinta el portal (6 veces/s, en un `<defs>` de `#tdb-svg` después del original). Sin
  mirar el combate, `tdbThrowFrom` no lee el DOM. Habilidades especiales: tabla `TD_SPECIAL_FX[tipo]` (07-especials.js).
  El arte del acto 2 (`td-abyss-art.js`, `ship-art.js`) se carga aparte: `tdAct2Load()` / `tdAct2Ready()` (lobby.js).

## Mundos idle de 100 oleadas

- **Mundos idle de 100 oleadas** (`TD_IDLE` en data.js, lógica en `battle/01-obrir.js`): como la autoescola, nunca se pierde el progreso. Las 10 oleadas de cada mundo son la plantilla (sin jefes) y crecen (`tdWaveSpec`, vida `tdIdleHp`); cada 10, una distracción gigante (`giant`); los dos jefes con nombre en la 30 y la 50 (cada uno solo), la 70 (juntos) y la 100 (juntos y más grandes); la primera vez, pergamins de cada campo (`bossScrolls`: 3 / 4 / 5 / 8; a la mitad desde el 24/11). Las distracciones no dan maná: se gana al pasar la oleada (`tdbWaveMana`; Concentració +8 % por nivel). Vidas llenas en cada oleada; si se pierde, se repite tal como empezó (`tdbSnap`/`tdbRestore`, `td.worlds[id].run.snap`). En la sala, el portal: continuar, volver a la última oleada tras un múltiplo de 10 (`run.tens`) o desde 0 (`tdResetWorld`). El combate sigue en segundo plano al salir (`tdb` vivo, `tdCloseBattle`); el portal de la sala lo enseña detrás, más transparente (`tdPortalLive`, `<use href="#tdb-root">`, `portal` en las capas de las salas). Con el juego cerrado u oculto, el tiempo se guarda (`td.idle`, máx. 2 h) y luego el combate va ×4 hasta gastarlo (`tdb.bank`). Al cargar se reanuda solo (`tdResumeActive`). Rendimiento cuando no se mira (`tdbSeen`, `tdbPortalSeen`): por el portal se pinta 6 veces/s y solo `#tdb-play` (sin el fondo, `tdPortalLive` dibuja el camino), con los números de daño y sin efectos (`tdbFxOn`); con una ventana encima o fuera de la sala no se pinta nada y `body.tdb-away` pausa las animaciones. Desde la 50: ×4, mapa ampliado (`world.ext`: camino más largo y 4 huecos, `tdWorldExtended`), se abre el mundo siguiente y hasta la 100 ×1,5 de saber. Balance: `python tools/td-progres.py [sala] [--mon=2] [--temps=s]` (onda máxima por etapa; el bot es simple y da resultados con ruido).

## Matrícula d'Honor (fusiones y evolución)

- En el portal, cada mundo enseña a la izquierda su Matrícula d'Honor (`tdWorldMhHtml`): qué da la oleada 100 (receta/piedra) y, si ya la tienes, sus estrellas y cuántas copias faltan para la siguiente (+1 por cada vez que lo acabas).

- **Matrícula d'Honor** (raresa `mh`, roja; nunca sale en el altar): en la oleada 100 de cada mundo se gana una receta o la piedra (`TD_FORGE`, `td.forge`); en el altar, pestaña **Fusió** (`tdForgeHtml`, `tdForge`): arriba, un altar de forja con la fusión elegida (`tdForgeSel`: la nueva sobre un pedestal rojo en medio, las ingredientes o la pedra en pedestales a los lados, runas girando; si la receta aún no se ha ganado, «???» y dónde se gana); debajo, la lista de recetas que faltan (las hechas desaparecen), ordenadas: listas, falta criatura, cerradas; al fusionar, ceremonia a pantalla completa (`tdForgeAnim`, `#td-forge-show`; más grande que la de las míticas): las ingredientes se desmontan pieza a pieza (cada traço vuela a orbitar el núcleo) y la nueva se monta como un robot, de abajo arriba, encajando cada pieza con chispa y temblor; al final estalla el núcleo, giran los rayos y sale el nombre. Fusión: las ingredientes desaparecen (también del grimorio y del altar) y queda la nueva con ★1, 1 copia y el nivel medio (hasta el máximo de ★1); todas las copias de las ingredientes, y las que salgan luego en el altar, se convierten en puntos de estrella / espores (valor de la rareza por copia, `tdCopiesToPoints`). Las MH suben con **una copia por estrella** (`TD_MH_COPIES`, `tdStarCopies`): cada vez que se vuelve a pasar la oleada 100 de su mundo, una copia más (`tdbFinish`). Migración única (`td.mhFix`): todas las MH a 1 copia y ★1 (nivel hasta 5); por cada una que tenía más de ★1, 1 M de saber y 10 puntos por estrella, que se recogen en un mensaje del buzón (`td.mhComp`, `tdMhMail`). Evolución:
- If/else + pedra → Codi Spaghetti (se queda con todo). Las 4: **Dron de mostreig** (Brúixola + Prismàtics, Sendera; `drone`: el círculo de runas se queda en su hueco —desde ahí se mejora— y el dron (`.fly`) despega y vuela a `height` sobre la distracción más avanzada, disparando hacia abajo, `tdbDrone`/`tdbTPos`; especial `scan`: marca y revela), **Pi Mare** (Pi + Anells, Pineda; piñas y un anillo cada 3 que sale del tronco cortado `throw.pulse`, aura +25 % solo a las de natura `aura.el`, especial `root`), **Processador quàntic** (Rellotge + Tesla, Laboratori; dos cuarzos en órbita (`animateMotion`, detrás del chip y delante por la mitad de abajo), la bola gira sobre sí misma, cadena que salta el doble cada 4 tics `tick`, especial `collapse` con cuadrados de luz y un rayo a cada una) y **Codi Spaghetti** (Biblioteca; el tenedor pincha los fideos —no gira—; los fideos que lanza ondulan y van lentos; rebota a l'atzar `random` y enreda `slow`, cada golpe hace un daño al azar entre el 10 % y el 100 % (`randDmg`, se ve como «de–a», `tdDmgText`), especial `goto`: la más avanzada salta a un punto al azar de su camino —hasta el 85 %, puede ser delante—, con píxeles y un arco de código). Stack Overflow: la definitiva tiene animación propia (`tdbBlast`): una pila de marcos f(1)…f(12) crece encima, se tambalea, sale «StackOverflowError» y los bloques vuelan en arco a cada distracción; el daño llega al aterrizar (`tdb.later`, tiempo de juego). El Compilador ya no mata al acabar la conversión: vuelve a ser distracción (los gigantes se pueden compilar). Números de daño más pequeños (18/24/14 px).
- Al fusionar, las originales desaparecen para siempre (`tdLoad` las quita si queda alguna; la consola dev no las da si ya están fusionadas).
- Balance de las MH (decisión del usuario): en `tools/td-bot.py`, cada una entre el 75 % y el 200 % de la mediana de las MH. Ajuste del 24/11: Processador quàntic dmg 24 → 13 (340 % → 184 %), Codi Spaghetti 20 → 35 (51 % → 87 %).

## Mundo 5 de cada sala (Servidor Abissal, id 5 · El Cor del Bosc, id 105)

- Camino en **espiral** hacia dentro: el cristal en el centro (800, 450) y el estudiante dentro de la espiral, a su derecha (1170, 362); muchos huecos quedan entre dos o tres vueltas (premia colocar bien las de área y el Contrafoc). `ext.pre` a la 50 como los demás. Vida ×2,4 / ×2,2 (el bot llegaba demasiado lejos con ×1,4: la espiral es larga y el Spam es débil), maná +200. Fondos: fondo del mar con racks hundidos, cables de fibra como algas, medusas y burbujas (`tdbAbyssBackground`) y bosque con raíces enormes hacia el corazón del árbol, savia que corre y un latido de luz en el centro (`world.heart`, `tdbHeartRoots`).
- Distracción **Spam / Estornell** (`flock`: muy débiles y en bandadas; si al llegar al cristal hay 3 más a menos de 170 detrás, cada una quita el doble). Jefe **Fork bomb / La plaga** (`fork`: al perder la mitad de la vida se divide en dos con la vida que le queda, y otra vez —hasta 4—; cada copia más pequeña y quita la mitad de vidas, `tdbFork`, `e.livesK`).
- Artefactos: **Orbe abissal** (Marc, mà, +15 % de daño a jefes y gigantes, `bossDmg`; una bola de cristal con un remolino que gira, `TD_AXO_WEAR.orbe`) y **Pell de molsa** (Alba, pell, +10 % de maná por oleada, `TD_FROG_SKINS.molsa` + textura `TD_ARTIFACT_WEAR.molsa.back`: cojines de musgo en los bordes de la cabeza y el cuerpo, sin tapar ojos ni mejillas, brotes, helecho, seta y gotas de rocío).
- Recompensas de la oleada 100 (desde el 30/11 las Matrícules d'Honor nuevas son **evoluciones**, criatura + piedra):
  - **Màquina virtual** (`vm`, evolución del Compilador, Informàtica): daño en zona; especial `vm` cada 8: virtualiza las 2 más débiles del alcance (ni jefes ni gigantes): `convertT = Infinity` + `e.vm`, caminan hacia atrás dañando a las que tocan (`buit`) y pierden un 10 %/s de vida (más si tocan a otras) hasta morir.
  - **Àguila imperial** (`aguila`, evolución del Anellador, Forestal; rol `sky`, `tdbSky`): como el dron (`fly`/`height`, `tdbDrone`), la roca con la anilla se queda en el hueco y el águila (`.fly`) despega y planea dando vueltas grandes alrededor de la distracción más avanzada (`circle`: radio 170, cambia de sentido a ratos; no se queda quieta encima); **de perfil**, con proporciones de águila (cabeza plana, pico grande ganchudo, «calzas» y garras, cola ancha), girándose hacia donde va (`t.face`); las alas baten **arriba y abajo** (`scaleY` sobre la línea del hombro, `.wnear`/`.wfar`) y el cuerpo sube cuando bajan; posada en la roca pliega las alas (`.landed`); cola que gira; en el grito abre el pico (clase `cry`); el aura va alrededor de ella (alcance de tiro 440 y la anilla ×1,3, `sky.radius`, desde el 30/11); todas las de su alcance llevan su anilla (`e.sky`, +35 % de daño de todas) y van un 25 % más lentas mientras ella vuela encima (`e.skyT`, halo dorado `.sky`); lanza plumas de las alas a la más fuerte; especial `screech` cada 10: las marcadas se quedan quietas 1,2 s.
  - **Sin límite de criaturas iguales**: al pasar la oleada 100 del mundo 5 de la sala (`tdNoLimitOpen`), en cualquier mundo de esa sala, después del ×2, botón «∞ límit · 15.000» (`TD_NOLIMIT_COST`, `tdb.nolim`, en el snapshot).

## Mundo 6 de cada sala (La Defensa del TFG, id 6 · Les Dunes, id 106)

- **El camino cambia**: cinco trazados (`world.layouts`; los que tienen varias entradas son una lista de caminos: uno con dos entradas, arriba y abajo a la izquierda, que se juntan, y otro con tres, arriba, en medio y abajo); el primero en las oleadas 1-10 y luego, cada 10 oleadas (11, 21…), **uno al azar distinto del actual** (`tdLayoutPick`, `tdWorldForWave(world, n, i)`). El trazado se guarda con la oleada (`snap.layout`). A la 50, el trozo nuevo solo se añade a los caminos que entran por arriba a la izquierda. Los huecos valen para los dos. **El camino nuevo no se avisa** (decisión del usuario): al cambiar, una tormenta tapa la pantalla —de arena en las dunas, de folios en la sala del TFG (`tdbStorm`, `.tdb-storm`)— y al despejarse ya está el otro camino (el dibujo se rehace en el momento más tapado; la lógica cambia al instante). Al volver a una oleada guardada se pone el trazado de esa oleada. `tdWorldNum` busca el mundo por id (el objeto cambia). Vida ×2,6 / ×2,4, maná +220.
- Fondos: la sala de actos vista desde arriba (parquet, alfombra roja de camino, sillas del público, proyector con la diapositiva, la mesa del tribunal; `tdbDefenseBackground`) y las dunas (arena, crestas, rayas de viento que pasan, barrón que se mueve, lirios de mar y conchas; `world.dunes`, `tdbSand`, `tdbDuneDeco`).
- Distracción **Rumor / Escarabat piloter** (`rumor`: mientras vive, las distracciones a menos de 150 van un 40 % más rápido, `tdb.rumors` en `tdbSpeedMult`). Jefe **El Tribunal / La Tempesta** (`trio`: sale en tres, cada uno débil a un elemento —eléctrico, fuego, natura— y fuerte contra el siguiente, con el icono encima, `tdbTrioTag`; cada uno quita la mitad de vidas).
- Artefactos: **Túnica estelada** (Marc, pell, +15 % de maná por oleada y +15 % de saber —`stat2`/`value2`, que `tdArtBonus` también suma—; las patas de delante se repintan encima; túnica azul noche con estrellas, luna y broche, `TD_AXO_WEAR.tunica`) y **Bastó de lliris de mar** (Alba, mà, +15 % de maná por oleada y +15 % de saber; bastón alto de madera de playa con cintas de oro y un arco arriba que sostiene una perla de luna entre cinco lirios de mar, conchas y destellos, `TD_ARTIFACT_WEAR.lliris`; hasta el 30/11 era una corona, mismo id). La túnica: vestido que empieza bajo la barbilla siguiendo el borde de la cabeza y deja ver las patas, con capa detrás (`back`).
- Recompensas de la oleada 100:
  - **7.º hueco del equipo** de esa sala (`tdTeamMax(mode)`: `TD_TEAM_SIZE` 6, +1 con el mundo 6/106 acabado; aviso al pasarlo). Sin aviso previo: el 7.º hueco solo aparece en el grimorio cuando se abre; las cartas del combate van todas en una fila.
  - **Sumatori Σ** (`sumatori`, evolución del Sumador, Informàtica; rol `ramp` con `sigma`): lanza los + de los brazos como el Sumador pero muy rápido (4 tiros/s, daño 7 por tiro); cada golpe seguido a la misma distracción +20 %, sin límite (`t.ramp`; mata-tanques; no la suelta mientras siga a su alcance; si cambia, conserva la mitad). La Σ roja del centro (`.sig`) crece con su propio contador (`t.sig`, `--ramp`) y cada 6 golpes sale volando (`tdbSigma`, proyectil `p.sigma`): donde cae, golpe ×7 × el daño acumulado en radio 150 (60 % a las de alrededor), y vuelve a crecer (`.gone` → `.regrow`). Lanzarla NO reinicia el daño acumulado (lo pidió el usuario el 30/11). Demo: dos procrastinacions (que aguantan los 6 golpes), carga a la mitad.
  - **Brigada forestal** (`brigada`, evolución del Contrafoc, Forestal; rol `line`): la misma cruz de líneas de fuego (`tdbPlaceLine`) con el batefocs cruzado detrás del bidón; especial `front` cada 6 (`tdbFront`): de cada línea sale una pared de llamas que avanza por el camino hacia la entrada (`tdb.fronts`, `tdbFronts`; 380 de recorrido, 170/s, quema en radio 55) y deja brasas (`.tdb-ember`). Si dos caminos comparten el tramo, un solo frente.
  - **Segundo hueco de préstamo** (`td.loan2`): se abre al pasar la oleada 100 del mundo 6 de tu sala (`tdLoan2Open`: 6 para Marc, 106 para Alba; aviso al pasarla). `tdLoans`/`tdLoanOf`/`tdLoansFor` sustituyen a leer `td.loan` directamente; lo que llega va al hueco libre y, si están los dos llenos, sustituye al más antiguo (`tdShareSlotFor`, con confirmación). El correo muestra los dos altares (`tdShareSlotHtml`; el segundo, con candado hasta desbloquearlo).
- Sin evolución en la oleada 100 todavía (se decide más adelante).
- Arreglado de paso: al volver a una oleada guardada, las criaturas a ◆4/◆5 se quedaban en ◆3 (`tdbPut`).

## Balance de las Matrícules d'Honor (30/11)

- Se subieron las flojas (no se bajaron las fuertes): Matriu 44→80, Spaghetti 35→65, Àguila 26→44, Dron 9→12, Xarxa 22→30. Con el bot de daño: Matriu 94 %, Spaghetti 90 %, Dron 84 %, Xarxa 80 %, Àguila 79 % de la mediana (las de apoyo, algo por debajo). El Ós (194 %) y el Sumatori (289 %, mata-tanques) se quedaron altos a propósito.

## Acte 2 (sistema solar, nau, Abisme)
Todo en `docs/acte2.md`. Modos `abi`/`abf` (`tdBase` da la sala base); mundos 201 y 301; MH herida en `tdDeck`.
Mundo 4 del Abismo (204/304, la marea, 08/12): ver «Món 4 de l'Abisme» en `docs/acte2.md`.

## Errores ya arreglados (no repetir)

- Revisión del 30/11: la estadística de daño restaba si un golpe caía sobre una distracción ya muerta (ahora `Math.max(0, …)`); la Matrícula de cada mundo contaba las copias con la tabla de las normales (ahora `tdNextStar`, 1 copia por estrella); «ha pasado la oleada 100 del mundo N de la sala» está en un solo sitio (`tdClearedIn`).

- Xarxa del Bosc con el dron y el águila: sí contaban, pero el dron (2,6 tiros/s) perdía un tercio por la espera de 0,5 s (ahora 0,3) y no se veía nada desde donde vuelan. Ahora cada golpe enlazado dibuja un hilo de hongo desde la criatura que pega, esté donde esté (`tdbMycThread`), hasta la distracción (30/11).

- Las auras con elemento (Pi Mare: natura) miran también el segundo elemento (`tdbHasEl`): el Ós de la mel es físic + natura y no recibía las raíces (30/11).

- **Ids reutilizados**: `matriu` era una criatura retirada en `TD_MERGED` (se fundía con el Vector) y luego se usó para la Matriu inversa: al recargar, la MH se convertía en Vector y el Determinant ya se había gastado. Arreglado el 30/11: fuera de `TD_MERGED` (y `TD_MERGED` nunca toca un id que exista ahora) y una migración única (`td.matriuFix`) que devuelve la Matriu inversa a quien tenga la receta y ya no el Determinant (las copias del Vector, a puntos). **Nunca volver a usar un id retirado** (mirar `TD_MERGED` antes de crear una criatura).
- Al cerrar o recargar la página, lo guardado en los últimos 4 s no subía a la nube (`pagehide` solo borraba la espera): ahora se sube con `keepalive` (`cloudPending`).


## Avisos de coses noves (`tdNewsFor(spot)`, lobby.js)
Només tres punts de la sala (i els seus botons del mòbil) brillen un poc (classe `td-news`): el grimori (criatures que
encara no has mirat —`td.seenDef`— o una estrela per pujar), l'altar (pergamins per invocar, una fusió llesta o la Gemma
de l'Abisme) i el correu. `td.seenDef` es guarda (a banda de `td.seen`, que és la llista del bestiari d'enemics) a la partida; en carregar-la per primera vegada, totes les criatures
que ja tenies comptem que ja les has vistes. Al grimori, les pestanyes amb criatures noves duen «!» i a l'índex, «✨».

- Correu: en ordre d'arribada, els últims primer (`tdMailAt`: data del núvol, dd/mm/aaaa o, sense data, quan va aparéixer
  en aquest dispositiu, `estudi-correu-arribada`); amb més de 5, la llista es desplaça (`.td-mail.many`).

## L'estudiant canvia amb la pell (02/12)
- Granoteta: la pell (`TD_FROG_SKINS`: setes, molsa, nacre) canvia també la diadema (`tdDruidHat(skin)`: fulles i flor,
  bolets d'amanita, molsa i falgueres, petxines i perles), el llibre (`tdDruidBook(front, skin)`, `TD_DRUID_LOOK`: tapes i
  emblema de la coberta, `TD_BOOK_EMBLEM`) i la capa de darrere (`tdDruidBack(skin)`, `TD_DRUID_CAPE`: color, la punta i
  el que hi ha cosit).
- Ajolot: el barret canvia amb la pell (`HATS` dins de `tdAxoSvg`; leucístic, bioluminescent, núvol, fumarola i túnica):
  colors i decoració (estreles, llumetes de neó, núvols, lava i fum, lluna i estreles d'or).

## Els mons 2-6 de la Metròpoli (14/12, `js/td/battle/11-metro-mons.js`, `td/11-metro-mons.css`)

- Cada mecànica s'encén amb una propietat del món: `lights` (semàfors), `holos` (anuncis hologràfics que fan distraccions
  falses, `def.fake`), `scrap` (munts de ferralla, `def.pile`, que només trenca el mal en zona), `blackout` (apagons amb
  generadors) i `floors` (amb `layouts`: planta a planta, per ordre). El món 6 les junta totes. Detall a `docs/acte2.md`.
- Ganxos al motor: `tdbMetroK` i `tdbMetroSpeed` a `tdbSpeedMult`, `tdbMetroTick` a `tdbUpdate`, `tdbMetroEnemy` a
  `tdbEnemyAbility`, `tdbMetroRelines` a `tdbRelines`, `tdbScrapDrop` a `tdbOnKill`, i a `tdbDamage` l'ascensor
  (`e.liftT`) i el guàrdia (`e.guarded`). Les falses: `tdbKill`/`tdbOnKill` no donen res, `tdbWaveDone` no les espera.
  `tdbTargets` salta la ferralla; `tdbVisible` salta `e.shadow` (el Lladre de coure a l'apagada). `noGiant` (01-obrir.js,
  `tdGiantTypes`): distraccions que no ixen mai gegants. `tdb.waveStartT`: quan ha començat l'onada.

## Canvis de la revisió del 14/12 (tarda; detall a `docs/acte2.md`, «Revisió de l'usuari de la Metròpoli»)

- `tdExamMythic` (la mítica del final, la del planeta d'ara) i `tdEditExam` (corregir o esborrar notes del registre).
- Grimori: `tdArenaWatch` (la demostració es recarrega si no arranca) i el fons del planeta a la demostració.
- Mons: `view` (mons més grans), `livesK`, `hpRamp`; `tdbLater` (temps de joc) i `tdbMetroDraw` (el que es veu des del
  principi).

## El parc de la Metròpoli (14/12, `js/td/art/09-criatures-parc.js`, `js/td/battle/10-parc.js`, `td/10-parc.css`)

- Les 16 criatures del parc (Forestal, mode `mtf`); el detall és a `docs/acte2.md`. Ganxos nous al motor: `tdRolsTir` (el contracte dels rols, `05b-contracte.js`) a
  `tdbFire0`, `p.onHit` a `tdbHit`, `TDB_BURST_EXTRA` a `tdbBurst`, `tdbParcTick`/`tdbParcTower` (les que tenen `parcT`) a
  `tdbUpdate`, `tdbParcWave` a `tdbStartWave`, `tdbParcKill` a `tdbOnKill`, `tdbParcRelines` a `tdbRelines`, i `chainC` (el color
  del raig) a `tdbChainDraw`. Les peces que llancen: `.pc.kN` i `tdbPc(t, n)`.

## Celebracions del combat (10/12, `js/td/battle/09-celebra.js`, `td/9-celebra.css`)

- **Cau un cap**: càmera lenta (`tdbSlowmo`: el joc va a ×0,22 uns 1,3-1,8 s, `tdb.slowUntil`/`slowK` a `tdbLoop`, i el mapa
  es destenyix un moment). Si dona una peça que encara no tenies (`tdbBossDown` la retorna), la peça ix del cap amb raigs,
  creix i vola cap a l'estudiant (`tdbBossCelebrate`).
- **S'acaba el món** (l'última distracció de l'última onada, `tdbWaveDone`): com al Plants vs. Zombies 2, l'última deixa
  caure el premi del món (la recepta o la pedra de Matrícula d'Honor del món, `TD_FORGE[].world`; si no en té, un trofeu),
  que bota i brilla (`tdbLevelCelebrate`, `.tdb-prize`, `tdb.lastKill`). Es toca (o als 2,5 s) i vola al centre, creix amb
  raigs, la pantalla es torna blanca i ix el final amb el premi damunt (`tdbFinish(true, false, premi)`, `.tdb-end-prize`).
- Res d'açò si el combat no es veu o amb «menys moviment» (`tdbJuiceOn`).

## L'estat del combat (26/12, `00-estat.js`)
`tdb.estat`: `inici`, `onada`, `descans`, `perduda`, `trencat`, `guanyat` o `vencut`; només canvia amb `tdbPassa(estat, pausa)`, que avisa a la consola si el
pas no toca. `tdb.over`, `waveRunning`, `started`, `lost` i `won` es calculen de l'estat (no s'escriuen). `tdb.hold` (parar a la següent) és una tria del
jugador, no un estat. Un combat nou, només amb `tdbNou`; el que s'ha de buidar en repetir una onada, a `tdbBuit`. Prova: `tools/proves/onades.py`.

## Els sistemes (26/12, `07b-sistemes.js`)
Tot el que passa sol durant el combat (marea, apagades, torb, gel prim, zones, arrels…) és una entrada de `tdbSistema({ nom, quan, tick, abans, velocitat,
enemic, onada, mort })`. `tdbUpdate` és curt: temps → sistemes `abans` → onada → sistemes → distraccions → criatures → projectils, i no en coneix cap.
**Mecànica nova d'un món:** una entrada (des del fitxer que siga, després de `07b`), sense tocar el bucle. L'orde és el d'apuntar-los, i importa.

## Rols: el contracte (26/12, `05b-contracte.js`)
El que fa cada tipus de criatura (`def.role`) és una entrada de `TD_ROLS`, amb parts opcionals: `viu`, `objectius`, `pols`, `apunt`, `cadaTir`, `dispara`,
`colp`, `estat`, `despres`, `recte`, `especialPropi` (explicades al fitxer). El motor (`tdbFire0`, `tdbHit`) no pregunta mai pel rol. **Rol nou:**
`tdRols({ nom: { dispara, colp } })` o, si només té el tir, `tdRolsTir({ nom: (t, e) => … })`, sense tocar el motor. Per a afegir-hi un gest: `tdRolEmbolcalla`.
Els de la Terra, l'Abisme i el gratacel, a `05c-rols-base.js`; els del parc, a `10-parc.js`; els de la Glacera, a `17` i `19`. Un camp que pot dur
qualsevol (`aim`, `sproutEvery`, `execute`, `randDmg`…) va al motor. **Després de reordenar codi:** `tools/proves/petjada.py` (abans i després: 688 combats, amb tots els mons).

**Funcions globals:** els `<script>` compartixen l'espai de noms i una funció repetida substituïx la primera sense avisar (29/12: dos `tdbCel`, i el Generador d'aurora
trencava el combat). Prova: `tools/proves/noms.py`.

## Estructures (10/12, `05-atacs.js`)

Les criatures que posen coses al camí des del seu buit (Contrafoc i Brigada, Ecoducte, Reserves, Transecte,
Observatori, Escala mecànica) comparteixen dues peces:
- **On van**: `tdbFireSpots(buit, abast)`, una estrela de braços des del buit (els 4 rectes i, des del 10/12, els 4
  diagonals) fins al primer tram del camí dins de l'abast. Els diagonals només compten trams diagonals: als camins rectes
  dona els mateixos llocs que abans (comprovat als 420 casos de tots els mons), i ja val per als camins diagonals.
- **Com es veuen abans d'invocar-les**: el registre `TD_STRUCTS` (`match(D)` i `html(buit, stats, D)`); `tdbPreview` els
  pinta tots. Una estructura nova només hi ha d'afegir la seua entrada (la Turbina, que mou un element viu, va a part).

### 15/12 (migdia)
Peces de la Metròpoli amb efecte de la mecànica del seu món (`bossMetro`, `redLong`, `holoSkip`, `scrapMana`,
`blackSight`, `genSlow`); ajolot redissenyat (cables, pantalla, esprai, comandament, rètol de neó); cerclet de la mà
darrere dels objectes de mà; pells de la granota amb efectes (`TD_FROG_SKIN_FX`); Falcó que es gira (`face`);
Compactadora amb ulti per ferralla de terra (`def.bits`, 5 peces). Detall a `docs/acte2.md`.
Matrícules de l'Abisme a la Metròpoli: formes per fases amb història, animacions, Gemma de neó (món 5) i habilitats de
la forma imbuïda (`TD_MH_METRO_DATA`, `js/td/battle/12-mh-metro.js`). Detall a `docs/acte2.md`.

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

## Finestra flotant i app (20/12)
- 📌 a la barra del combat (`#tdb-pip`) (js/td/finestra.js; només al combat): trau el combat a una finestra a part, sempre davant
  (Document Picture-in-Picture; Chrome/Edge d'escriptori, també amb file://; si no hi és, avisa). `#td-battle` es mou sencer
  a la finestra i torna en tancar-la (o en eixir del combat). Mentre és fora: el bucle va amb el rellotge d'aquella
  finestra (`tdbRaf`), no compta com a «amagat» encara que la pestanya ho estiga, la mida és la de la finestra
  (`tdbWin`), tot escala amb la mida de la finestra (`zoom` del document, com una pantalla de 1300×820), i `document.getElementById/querySelector/querySelectorAll` també busquen dins d'ella.
- El joc s'instal·la com a app: `manifest.webmanifest`, `sw.js` (no guarda res en memòria cau) i les icones
  `img/app-192.png` i `img/app-512.png`; el botó «⬇ App» de la barra de les sales només ix quan el navegador ho permet.
- **Premis dels mons sense Matrícula** (20/12): `TD_WORLD_PRIZES` / `tdWorldPrizeHtml` al portal dels mons (5 i 6 de cada planeta: Sense límit, el buit i el Cor de la Terra, les Gemmes, el Cor de l'Abisme, el Cristall unit); com la Matrícula, es veu quan ja l'has acabat (abans, «🎁 ???»).
- **Mentre el combat és a la finestra flotant** (20/12): la pàgina torna a la sala i es pot fer servir per a tot (l'autoescola, els tests…); el combat no s'amaga encara que la pàgina canvie (`shut` el torna a mostrar si encara hi ha `tdb`), `tdbShow` no amaga la sala, 🚪 tanca la finestra, i en tancar-la el combat només es torna a veure a la pàgina si s'estava a la sala. `tdBattleOpen` no compta el combat de la finestra (l'autoescola corre a la pàgina mentrestant).

## (20/12) Criatures Úniques i l'esdeveniment de Nadal
- **Raresa Única** (`TD_RARITIES.unica`, color #3ee8a8, valor 100, límit 1 al mapa): criatures de regal (`uniq: true`).
  No ixen a l'altar (`tdPool` i el cartell de l'altar les excloen), no es fusionen, no es presten (`tdShareMine`,
  `tdCleanLoan`) i no van al grimori de la nau. Arriben a ★5 (`tdGiftCreature`) i pugen de nivell amb saber.
- Serveixen a **totes les sales i planetes**: `tdModeOf` d'una Única és la sala on estàs (`tdRoom`), així entren a
  l'equip (ocupen un buit normal de cada sala: `td.uniqTeam[sala]`, a part de `td.team`; `tdTeam` les afegix i `tdInTeam` diu si hi són a la sala on estàs; en rebre-les entren a totes les sales de la carrera on hi haja lloc), al grimori (pestanya «🎁 Úniques», `tdBookList(…, "uniq")`)
  i al combat. El dany s'ajusta al planeta del combat (`tdStats(id, up, tdbPl())`; fora del combat, el de la sala): `TD_UNIQ_PLANET` (Terra ×1, Abisme ×1,4, Metròpoli ×1,5; amb el bot, com
  les mítiques de cada planeta).
- **Granoteta reina** (`granreina`, aigua + llum; regal d'aniversari d'Alba): llança encanteris amb el ceptre, aura +25 %
  (340), especial «Decret reial» (`decret`, cada 12): totes les criatures, millora de dany uns segons.
- **Tió** (`tio`, foc + natura; regal de Nadal per als dos): llança regals que esclaten en confeti (`giftBlast`, 80 ×0,6,
  `tdbUqGiftHit`), especial «Caga tió» (`cagatio`, cada 10): fa força (tremola, aixeca la manta i tanca els ulls) i caga 8 regals pel cul (`.butt`, `throw.c`) que volen en arc fins a les de l'abast, i +40 de maná.
- **Animacions (22/12)**: el tir té gest propi (`uqShot`: `TDB_UQ_SHOT`, des de `tdbFire0`; el mal, per `tdbHit`, igual que
  abans). La Granoteta apunta amb el ceptre (no el llança) i de la gota ixen, per torns, una gota d'aigua, un lotus i una
  coroneta d'or (`TDB_UQ_CAST`: el mateix mal, un esclat distint cada un); el Tió alça el cul i el regal ix botant, i s'obri (tapa, serpentines, confeti). «Decret reial»: bota, pega un colp,
  una ona d'or i una coroneta damunt de cada criatura mentre dura la millora (`tdb.uqCrowns`). El que vola el porta
  `tdbUqTick` (no `<animateMotion>`: va amb la pausa i la velocitat); els gestos duren segons `--uqs` (1 / velocitat). Es giren
  cap on llancen (`.left`). Cada 9 s, la Granoteta rauca (`.sac`).
- **Connexions de la Granoteta** (`tdbReinaLink`, 22/12): no són les verdes de les plantes; un canal d'aigua en S amb guspires d'or
  que hi corren, i ones, una fulla i una coroneta a l'altra punta (`tdb-aura-reina`).
- Dibuix (22/12, vesprada): neó amb precisió, com la resta de la Metròpoli (ajudes `TD_FI`: `12-uniques.js` es carrega
  després de `13-metropoli-precisa.js`). La Granoteta seu en la seua fulla de nenúfar amb la capa d'aigua, la corona d'or
  i el ceptre de la gota; el Tió és un tronc amb els anells del tall per cara, barretina, manta de quadres i grèvol. Ulls
  que parpellegen (`.eye`: els va demanar Marc).
  El Tió no pot tindre `throw.c` (deixaria de llançar els regals `.al` / `.ar` del costat): el «Caga tió» busca `.butt`.
- Codi: `js/td/art/12-uniques.js` (dibuixos), `js/td/battle/14-uniques.js` (efectes), `td/14-uniques.css` (animacions
  de repòs pròpies). Demostracions a `TD_DEMO_SCENES`.
- **Correu**: `gift.creature` (només en els del codi, `local`) dona una Única i n'ensenya la cerimònia (`tdReveal`).
  `show: [des de, fins a]` (dd/mm/aaaa, inclosos, al dia d'ací: `tdInDates`) fa que un missatge només isca en eixes dates.
  Missatges: `nadal-2026` (tots, del 20/12 al 6/1, el Tió) i `aniversari-alba-2026` (`who: "parella"`, la Granoteta
  reina; el text es pot canviar sense canviar l'id: el regal no es torna a donar).
- **Sala de Nadal** (`js/td/nadal.js`, `td/15-nadal.css`, `TD_XMAS`): del 20/12 al 6/1 (a la versió de proves,
  sempre) hi ha una trampilla al terra de l'habitació (`tdXmasRoom`, i el botó 🎄 al mòbil) que baixa a una sala de la nau
  decorada. La consola obri el **camp de proves**: tries fins a 8
  Matrícules d'Honor **evolucionades** (`tdXmasMhs`: les abissals si has arribat a l'Abisme, les de neó si has arribat a la
  Metròpoli; sense evolucionar no hi ixen, ho va decidir Marc) i un món passat; s'obri `tdnadal.html` (`js/td/nadal-camp.js`)
  en un iframe: el combat de veritat amb Nv. 25, ★5, ◆◆◆◆◆, maná infinit, el cristall no es trenca
  i les onades no s'acaben. L'iframe té una partida nova en memòria (`tdSave` no fa res, `TD_SB_DECK` a `tdDeck`) i no
  carrega el núvol: comprovat que el `localStorage` queda idèntic.

## Rendiment del combat (22/12)
Marc: «la web va bastant laggy». Mesurat amb 10-15 criatures i 40-50 distraccions (`tools/proves/rendiment.py`), sense targeta gràfica:

| món | fps abans | fps ara | amb qualitat automàtica |
|---|---|---|---|
| 1 Biblioteca | 11 | 13 | 22 |
| 101 bosc | 8 | 14 | 18 |
| 204 Abisme | 5 | 13 | 15 |
| 301 Marea Negra | 6 | 11 | 13 |
| 404 Metròpoli | 10 | 20 | 24 |
| 504 parc | 10 | 15 | 18 |

Què pesava i què s'ha fet (**regles per a no tornar-hi**):
- **Capes.** Chrome fa una capa per cada peça d'svg animada amb transform/opacity (més de 600). `will-change: contents` a `#tdb-svg`,
  `#tdb-bgsvg > *` i `#td-lobby-scene svg` ho evita. No llevar-ho.
- **El fons** va en un svg a part (`#tdb-bgsvg`, davall de `#tdb-svg`). La vista es canvia **sempre** amb `tdbSetView(v)`, que toca els dos.
- **La penombra** dels mons foscos és un llenç menut (`#tdb-shade`, `tdbLightsDraw`), no una màscara d'svg.
- **Llegir posicions** (`getBoundingClientRect`, `offsetWidth`) dins del combat obliga a recalcular la pàgina. `tdbThrowFrom` les mesura una
  vegada per criatura i peça. Per a reiniciar una animació: `tdbRestart` o `tdbRegrow`, mai «remove, llegir, add».
- **Projectils:** es copien d'un motle (`tdbTpl`). `tdbBurst` només construïx el dibuix que toca (cada clau, una funció).
- **`drop-shadow`** en coses llargues o que es mouen: no. Les arrels màgiques porten `tdbHalo` (un traç ample i transparent davall).
- **Classes per fotograma:** `tdbFlag` només toca el DOM si canvien.
- **Qualitat automàtica** (`16-qualitat.js`): davall d'uns 45 fps lleva els adorns i resplendors (1) i, si no n'hi ha prou, para les criatures
  quietes (2); torna a pujar quan va sobrat. No canvia res del joc. A la consola: `TDB_Q.lock = true; tdbQSet(0)`.

Errors vells trobats pel camí: el mal de la Llei dels grans nombres i del Sumatori era NaN (compartien `ramp` amb l'Espiral àuria);
l'especial de l'Anell de corrent a l'Abisme el tapava el del Parallamps (els dos `tempesta`; ara `tempestaurbana`).
Les altres 128 criatures fan el mateix mal que abans (comparades amb la mateixa llavor).

## Zones de toc i notes perdudes (22/12)

**Norma (Marc, 28/12): cada zona nova naix amb les seues notes i els seus objectes amagats, sense que ho haja de demanar.** Tres per sala, dues per vestíbul: un lloc a `TD_NOTE_PLACES` (amb qui escriu i l'última pàgina) i els objectes a `TD_EGGS`. `quan` diu des de quan hi són (un lloc o una nota: les que encara no hi són no compten per al total), `lloc` a quina pàgina del quadern van si no és la de la sala, i `espera` què diu el quadern mentrestant. Les últimes: el racó del mirador (`mir-…`) i les que ixen quan es desgela la Glacera (`pri-…`, dies 3, 7 i 14).
**Zones (`js/zones.js`, habitació, sales i nau).** Mana el dibuix, no el rectangle: `hubPick` mira què hi ha pintat davall del punter, de
dalt cap a baix (els halos, vidres i degradats que acaben transparents no compten), després el rectangle més menut que el conté.
- Cada `<g>` d'un punt porta `data-spot`. Per a afegir un tros de decorat a un punt: `add(svg, { also: "pc" })` a `tools/nau.js`.
- `hubFit` ajusta el rectangle (marc del teclat) al dibuix i el guarda; els `hit` dels generadors només són la reserva.
- Prova: `python3 tools/proves/zones.py CARPETA [AMPLE ALT]` pinta de colors què respon cada píxel i fa clic a cada easter egg.

**Notes (`js/td/notes.js`, `td/16-notes.css`).** 26 objectes amagats (`TD_EGGS`: 3 per sala, 2 per vestíbul, 1 per sala de la nau).
Es guarden a `td.notes = { id: ms }`; els ids no es canvien mai. No donen res per al joc. No es perden en reiniciar.
- El quadern: botó 📔 de la barra de les sales i de la nau, i el llibre de la consola de la sala de control.
- En mode visita no es cullen. El quadern suma les de l'altra persona (`tdShareOther.data.notes`, només lectura).
- Per a afegir-ne: una línia a `TD_EGGS` (`at`, x, y, r, `title`, `hint`, `text`, `art(trobada)`). Cares amb ulls, només animals i robots.

## Esdeveniment de Nadal: «La nit dels joguets oblidats» i els vestits (22/12)
**El món (`js/td/nadal-mon.js`).** 24 onades escrites una a una (`TD_XMAS_WORLD.waves`), un món per sala (ids 981-986, `event: "nadal"`,
no surten a la llista de mons). No fer servir ids 9xx acabats en 01-06: la foscor i altres efectes miren `id % 100`.
- S'hi entra per la capsa de joguets de la sala de Nadal, del 20/12 al 6/1.
- **Només es juga amb Matrícules d'Honor**, i amb totes les evolucionades que tens alhora (`tdXmasMhs`), per a vore-les. Sense cap,
  no es pot començar i ho explica. Va a l'iframe del camp de proves (`tdnadal.html?ev=ID`): cada onada envia el progrés per
  `postMessage` i `tdXmasMonSave` guarda la millor onada, la represa, el saber i els vestits. No va en segon pla.
- Enemics (`xmas: true`): Soldadet, Baldufa, Trenet (+Vagonet), Osset, Caixa de sorpresa (+Molla), i els caps Cavallet (onades 12 i 20) i
  Trencanous (24). Pestanya «🎄 Nadal» al bestiari. Els de perfil porten `<g class="xf">` i es giren (`tdXmasFace`).
- Balanç amb bot (totes al màxim): el maná sí que compta (`mana` 240, `waveMana` 70) i la vida puja segons fins on has arribat
  (`TD_XMAS_HP`: Abisme 14, Metròpoli 45). S'acaben les 24 amb 0-3 onades repetides, sobretot als caps.

**Vestits (`js/td/art/16-vestits.js`).** `td.suits = { got: [ids], on: { informatic, forestal } }`. Tapen la pell i el que es
porta al cap (l'efecte es queda) i canvien el barret; la mà i les branquies es veuen. Onada 12 i 24: ajolot, `noel` i `trencanous`;
granoteta, `reimag` i `neus`. Es posen a la fitxa de l'estudiant. No es perden en reiniciar ni en acabar Nadal.
- **A l'armari d'aparença** (29/12) ixen sempre, siga quin siga l'espai obert (`tdLookSuitsHtml`). El que s'hi tria mana damunt del vestit posat a l'equip: una pell o un altre vestit el tapen, i un artefacte del cap va en lloc del seu barret. La bonificació és la del posat. A l'iframe de Nadal hi va per `&l=`.
- Per a afegir-ne un: `TD_SUITS` + `TD_SUIT_ART` (ajolot: hat, back, front; granoteta: hat, back, body, over, i skin / look / emblem).
- **Efectes de temporada** (`TD_SUIT_FX`, del 20/12 al 6/1): Pare Noel, garlanda de llums, neu i regals que boten; Trencanous, ones de tambor, notes i
  una anou que es trenca; Rei Mag, l'estel d'Orient fa voltes, encens i cofre; Esperit de l'hivern, aurora, cercle de gel i volves. En acabar cada
  onada, un esclat (`tdSuitCheer`). Van en `<g class="sfx">` darrere i davant del dibuix, només amb transform i opacity; amb la qualitat baixa
  (`.lleu`) es lleven del combat, menys l'esclat. Fora de dates, el vestit es queda sense efectes.
- **Bonificacions** (`TD_SUITS[id].bonus`, del 20/12 al 6/1, amb el vestit posat, a tots els mons): Pare Noel i Rei Mag, +50 % de saber i +25 % de maná
  per onada; Trencanous, +20 % de dany i +30 % als caps; Esperit de l'hivern, +20 % de dany i enemics un 10 % més lents. Se sumen als artefactes
  dins de `tdArtBonus` (`tdSuitBonus`). Els efectes del dibuix són el senyal que està activa (el rètol de davall de l'estudiant es va llevar el 23/12: Marc no el volia; el text de la bonificació és a la sala de Nadal).

## Consola de proves: novetats (22/12)
Secció «✨ Novetats» de la consola 🛠 (tecla `º`, només en local) i `tdDev` al navegador: `news()` (tot de colp), `planets()`, `evolved()`,
`uniques()`, `notes(true/false)`, `suits(true/false)`, `xmas()` (obri la sala), `event(n)` (l'esdeveniment a l'onada n; 0, des de zero) i
`eventWin()`. En afegir una cosa que es desbloqueja, posar-la també ací.

## Fitxers vells després d'una actualització (22/12)
GitHub Pages deixa els fitxers 10 minuts a la memòria del navegador i Ctrl+F5 només refresca la pàgina, no els iframes: la demostració
del grimori arrancava amb codi vell i les Úniques es quedaven en negre. Ara `sw.js` pregunta sempre si pàgines, scripts i estils han
canviat, i si la demostració carrega però no avisa en 1 s, `tdArenaFresh` torna a baixar els seus fitxers i la recarrega. Tot iframe
`.tdbook-arena` nou ha de passar per `tdArenaWatch` (també en acabar de girar pàgina). Una raresa nova necessita el seu `.rar-X { --rc }`.
La Única és nacrada (23/12, ho va triar Marc): vora irisada (`--iris`, `14-uniques.css`) i, damunt del paper, el nom amb la irisació fosca (`.t-unica`).

## Còmics dels Cors (23/12)
Quan aconseguiu el Cor d'un planeta ix una pàgina de còmic (`js/td/comic.js`, `td/17-comic.css`) que conta com el recuperen junts
l'ajolot i la granoteta. **Quasi sense text i cada planeta amb les seues escenes i la seua composició** (ho va demanar Marc: la
primera versió era la mateixa història amb un altre fons):
- Terra: l'Oblit parteix el Cor en dos; l'ajolot en recupera mig entre els servidors, la granoteta l'altre mig del buit d'un arbre,
  corren l'un cap a l'altre i les meitats s'ajunten.
- Abisme: baixen els dos en una campana de bussejar, se'ls apaga la llum, troben el Silenci i la Marea Negra guardant el Cor;
  l'ajolot els enlluerna i la granoteta el trau amb màgia (fulles i estreles que ixen del llibre i un cercle màgic); pugen amb el Cor dins.
- Les vinyetes ixen d'una en una; en pantalles menudes la càmera va de l'una a l'altra i al final es veu la pàgina sencera.
- Forja: `forja1` («La corda»), `forja2` («Les campanes callen») `forja3` («Toquen soles») i `forja` («L'últim colp»), a `comic-forja.js` (la campana gran és `campana(x, y, s)`; si toca, `toca(…)`; la ferrera, `carme(x, y, h, { postura, cara })`).
- **Quatre capítols per planeta** (ho va triar Marc, 23/12): 1 l'arribada, 2 en passar el món 3 (com aconseguir el Cor), 3 en passar el món 5
  (l'Oblit respon) i el del Cor. Entrades `terra1`, `terra2`, `terra3` amb `pl` i `part` (`js/td/comic-terra.js`); `tdComicReady` diu quan toquen.
  Amb el Cor ja aconseguit no ixen sols: són al cine de la nau. Fets: la Terra, l'Abisme (`comic-abisme.js`), la Metròpoli (`comic-metro.js`) i la Glacera (`comic-glacera.js`). **L'última vinyeta del capítol 3 ha
  d'acabar on comença el del Cor** (Marc).
- Qualitat automàtica (`16-qualitat.js`): quatre nivells; al 3 les distraccions avancen sense balancejar-se i sense resplendors. Només és dibuix.
- Finestra flotant (`finestra.js`): el combat va sempre amb `performance.now()` de la pàgina, mai amb l'hora que dona el fotograma (cada finestra
  compta el temps des que s'obri: es paralitzava en caure un cap). El bucle s'engega amb `tdbRun()`; esperes que fan avançar el joc, `tdbDespres`. Les vinyetes, les que calguen perquè s'entenga (5 o més).
- `tdComicCheck` mira si n'hi ha algun per llegir en entrar a la sala o a la nau (i quan arriba la partida de l'altre), mai amb una
  finestra o un combat oberts. Llegits: `td.comics` (planeta → quan). Es rellig des de la vitrina del Cor.
- Un planeta nou: una entrada a `TD_COMICS` amb `pages` (cantonades de cada vinyeta, apaïsada i vertical) i `panels` amb `draw(W, H)`
  (centre a 0,0; mínim 400×300 a la vista). Consola: «💬 Còmics», `tdDev.comic("terra")`, `tdDev.nocomics()`.
- Metròpoli (23/12): el Cor fa de pila dalt de la Torre; l'ascensor no va, pugen corrent, salten els dos damunt del botó i la ciutat
  s'apaga: es veuen les estrelles (i les finestres en forma de cor de l'edifici 12, la nota de R-07).
- El Cor de la Metròpoli es guanya quan els dos heu superat el món 6 (406 i 506): `tdMetroHeart` (`js/td/ship.js`), com el de l'Abisme.
  A `tdHeartHave`, `TD_HEARTS`, la vitrina i el diari de bord (`a2-cor-metropoli`).
- Tentacles i liana: `cmLong` (grossària que s'aprima, passa per darrere i per davant amb `from`/`to`). Res de braços que isquen dels personatges: la liana ix de terra i la màgia són fulles soltes que ixen del llibre (ni llengua ni cinta: ho va demanar Marc).

## El que una versió no coneix (30/12, `tdCalaix`, `state.js`)
En carregar, `tdLoad` lleva els ids que no existixen. Abans, si la web amagava un planeta (o una pestanya vella obria una partida nova), en guardar es perdien les criatures, les peces i on havies arribat.
Ara van a `td.calaix` i tornen soles quan es tornen a conéixer. Un camp nou que es neteja per id ha d'entrar a la llista `TD_CALAIX`. Prova: `tools/proves/calaix.py`.

## Qui ix a les vinyetes de grup (30/12, `js/td/comic-colla.js`)
Cap vinyeta amb més d'un personatge porta els noms escrits: els demana a `caColla({ fixos, no, max, lluny })`. Ixen els que ja tens (trobats i mudats, i que no se n'han
anat); si passen de `max` (4, els `fixos` inclosos), uns quants a l'atzar, sempre els mateixos per còmic i sala. Es pinten amb `caDeColla(w, cara, x, y, h, cls)`, tots amb la postura de la vinyeta,
o amb `caDarrere(…)` si s'afigen darrere dels que la història ja hi posa. Al cine ixen els que hi eren quan es va llegir; el sopar dels dies de festa es torna a triar cada vegada.
La nit de l'Estació (`cfTorn`): si falta algú per a comptar fins a quatre, compta un altre que tingues o un de vosaltres. Un personatge nou hi entra a soles. Prova: `tools/proves/colla.py`.

## L'Estació: còmic, plànol i missatges (26/12, `js/td/estacio.js`, `td/24-estacio.css`)
Tancada a la web publicada: amb `TD_ESTACIO_LIVE = false` ni es veu ni es descarrega `js/data/td-estacio-art.js`. En proves s'obri (`tdEstacioOberta`) quan
tots dos heu recuperat la Glacera. A la sala de control hi ha, com a punts de la nau:
- **El pedestal** (`tdEstacioTaula`): obri el plànol (`tdPlanolOpen`), un anell de set trossos (`TD_ESTACIO`, en ordre; `peca` és [Marc, Alba]) i el planeta segons
  les peces fetes (`td.estacio.fetes`, 0-7). Els caps dels personatges van dins de la zona on viuran (`viu`: Set al moll, Ona al mirador, Tòfol al taller i Filomena també al mirador, amb Ona; `viu` és una llista, i `tdNpcCasaN(w)` diu la sala; `npc` és qui ajuda a trobar la peça), amb els cors de l'amistat.
- **La pantalla** (`tdMissatgesPantalla`), una tele a la paret esquerra: els missatges rebuts. Un de nou és una fitxa a `TD_MISSATGES`.
- **El còmic** `estacio1` («El missatge», `comic-estacio.js`) ix a soles en entrar a la nau, després del del Cor de la Glacera. Dos camps nous dels còmics: `quan`
  (condició pròpia) i `viu` (les vinyetes que ja han eixit continuen movent-se). Les classes són `cq-`: `ce-` ja és de les cerimònies.
- Qui envia el missatge no se sap i **no s'explica encara enlloc** (Marc, 26/12).
Consola: «🛰️ Estació», `tdDev.estacio(n)`. Proves: `python3 tools/proves/estacio.py` i `amistat.py`.

## El moll, els diàlegs, l'amistat i «Qui diu set» (26/12)
Tot amagat a la web, com la resta de l'Estació.
- **Les set sales** (`tdSalaEstacio`, `js/td/estacio.js`): una per peça, de `sala1` (El moll) a `sala7` (La sala del sol). Són sales de la nau (`tdShipGo("sala3")`). S'hi va per les
  portes o des del plànol («Entrar»); la següent està tancada fins que en tens la peça i, amb les set, l'anell es tanca i es dona la volta sencera (la bastida del moll es torna paret i porta).
  Punts: al moll i a la sala de control, el plànol; telescopi i astrolabi (`tdMiraGlacera`); a comunicacions, els missatges. Les altres són només per a vore. **Sense personatges** (Marc, 26/12).
  **Les sales d'un personatge estan buides fins que hi arriba amb el seu equipatge** (Marc, 26/12): la 1, la 3, la 5 i la 7 (les del seu cap al plànol). `tdNpcViu` dirà qui s'ha mudat (de
  moment, ningú); els mobles i els seus punts són a banda (`TD_ESTACIO_SALES.mobles`, `TD_SALA_PUNTS`). A la 7 encara no n'hi ha: s'han de dibuixar. En proves: «🧳 Mobles», `tdDev.mobles()`.
  Per les finestres es veu la Glacera segons les peces (`.ml-g0`…`.ml-g7`: variables CSS).
  Dibuixos: `tools/esbossos/estacio_moll.py` i `estacio_sales.py` → `estacio_art.py` → `js/data/td-estacio-sales-art.js` (el cel va una sola vegada, `### Els nivells secrets 2 a 7 (26/12)

- **On és cada cosa:** fitxes i onades, `data-estacio-2.js` (els mapes els escriu `tools/esbossos/nivells_dades.py`, a partir de `nivells_mapes.py`); mecàniques i habilitats, `battle/26-nivells.js` (els números, a `TD_NIV`); fons, `battle/25b-estacio-fons-2.js`; dibuixos, `art/23-estacio-nivells.js` (de `nivells_bitxos.py`); notes i pistes, `nivells-pistes.js`.
- **Mecàniques**, cada una amb la seua propietat del món: `eco` (torna l'onada anterior amb mitja vida i sense donar saber), `fondos` (+40 % de mal, −25 % d'abast), `cable` (parelles: cada una suma el 25 % del que pega l'altra; tallat, 6 s), `arcs` (escut, rodes i motor), `vidres` (el tir rebota amb la meitat de mal), `orbita` (al sol, +40 % de ritme i es calfen; a l'ombra, les distraccions es curen).
- `TDB_MENES`: les formes amb què pot eixir una distracció (el `kind` de `tdbSpawn`): eco, la Tasca ajornada que creix, els reflexos del Perfil. Els caps d'estos nivells van sempre pel camí llarg.
- **Pistes:** `val(ids, B)` rep el combat, i `B.pis` porta el que s'ha anat apuntant (si has anat ràpid, onades sense tocar res, criatures noves seguides, una nit sense dormir). La del Desballestament demana l'onada 10 i no la 15: només amb comunes i rares, a la 15 no s'hi arribava ni a nivell 25.
- **La setena** es fa entre els dos: cada u apunta a `td.estacio.niv[7].dia` el dia que passa l'onada 20 al seu món. Si coincidixen, s'obri als dos (`tdAgullaMira`, en llegir la partida de l'altre).
- **Preu de les peces** (`TD_PECES_PREU`): segons quantes n'hi ha ja, perquè l'orde és lliure: 40, 50, 60, 75, 90, 110 i 150 mil.
- **Dificultat:** el 2, amb els equips de veres. Del 3 al 7, amb un equip suposat (mítiques i Matrícules, com a mínim a nivell 10 i dues estrelles): s'ha de repassar quan hi arribeu (`tools/td-secret.py`).

**La fusió de l'Estrella i el Tió** les gasta (`tdFusioFes`). La primera versió (24/12, matí) no ho feia: `tdFusioNet` (state.js) ho corregix en carregar qualsevol partida que encara tinga els tres. Proves: `tools/proves/fusio.py`.

### Les fusions d'artefactes (28/12)

- **Què són** (Marc): dotze receptes fixes, dues per personatge i jugador. Les dues peces **es gasten** i en queda una, amb els efectes de les dues sencers i un **25 % més forts** (`TD_FUS_FORT`) i el nivell més alt. Fora dels planetes de les seues peces perden un 25 % (`TD_FUS_LLUNY`) i no la meitat.
- **On és cada cosa:** receptes i efectes, `js/td/data-fusions.js` (abans de `state.js`: en carregar, un artefacte desconegut s'esborra); dibuixos, `art/26-fusions.js`; parades, el que diuen i l'animació, `js/td/fusions.js`; estils (`fus-`), `td/24-estacio.css`. Una recepta nova = una fitxa a `TD_FUSIONS`, el dibuix, i una frase a `TD_FUS_VA` i a `TD_FUS_FET`.
- **La peça** és un artefacte més, amb `de` (les dues d'on ix) i `ef` (tots els efectes). Els efectes es lligen sempre amb `tdArtEfectes(id)`, no amb `stat`/`stat2`. `tdHasArtifact("auriculars")` també val si és dins d'una fusionada.
- **El cap que donava una peça gastada** dona ara la fusionada: puja de nivell (`tdFusFeta`, a `tdbBossDown`).
- **Qui:** Tòfol, la mà; Ona, el cap i les branquies; Filomena, la pell, des de la missió dels 5 cors (`tdFusPot`). En parlar-hi, trien «Parlem» o «Fusionem» (`tdFusMenu`); les missions, les escenes i els encàrrecs pendents van abans (`tdFusPrimer`).
- **Cada parada és diferent** (Marc): fons, colors, marcs, botons, el que diuen (`TD_FUS_QUI`) i com ho fan (`TD_FUS_MANERA`: a colps, dins del got o amb un fil). El resultat és una silueta fins que es fa.
- Proves: `tools/proves/fusions.py`. En el mode proves, Estació → Fusions.

### Les peces de metall (30/12, només en proves, amb la Forja)

- **Què són** (Marc): una peça **ja fusionada** es pot blindar pagant saber (`TD_METALL_PREU`). De metall fa el mateix a tots els planetes (`tdArtAway`). No es desfà, però **els dos aspectes es conserven** a l'armari.
- **Partida:** `td.metall[id]` = quan. A `td.look`, `id` és la peça com era i `m:id` la de metall; sense triar res es veu la de metall (`tdLook`, `tdDeMetall`, `tdSenseM`).
- **Dibuix:** `TD_METALLS` (`art/38-metalls.js`) va damunt de la peça de sempre; el posa `tdStudentSvg` amb els ids `m:`. El casc d'una pell (`.mt-cap`) no ix si al cap hi ha una altra cosa.
- **On:** el taller de l'Estació (`js/td/carme.js`): Carme es posa darrere de Tòfol, amb la seua forja i la seua taula, i ell es fa a un costat (`TD_NPC_CASA`). Mentre Tòfol no hi viu, la sala està buida i no es pot fer res.
- Es pot fer des de la primera missió de Carme (els 5 cors), com les fusions dels altres (`tdMetallPot`).

### Quan es crea un personatge nou (norma de Marc, 30/12)

Sempre, sense que ho demane: **interaccions amb tots els altres**. La llista: una escena amb cada un; dues frases seues de cada un i dues de cada un d'ell o ella (`altre`); què diu quan Set o Filomena ja no hi són (`ido`), tant si els va conéixer com si no; que algú isca en les seues missions; i que els altres comenten que ha arribat (`tdFet("arriba", …)`). `tools/proves/xarrada.py` comprova les frases.

### Carme, personatge de l'Estació (30/12, només en proves)

- **Com Baga**: no ix en recórrer `TD_NPCS`, però té cors, missions, encàrrecs i xarrades amb els mateixos motors (`tdNpcTots` torna els que tenen `TD_MISSIONS`). Es presenta (`carme0`) quan la forja està encesa; llavors es posa `npc.viu.carme`.
- **On és cada cosa:** qui és, com es pinta i el metall, `js/td/carme.js`; missions, encàrrecs, escenes, els dos jocs (`colps`, `afinar` i `vent`) i el que canvia a la sala (`tdCarmeCoses`), `carme-missions.js`; xarrades, `carme-xarrades.js`; còmics, `comic-carme.js`. Cares: `TD_CARME_CARES`.
- **Coses per trobar a les sales de l'Estació:** una fitxa de `TD_OBJECTES` amb `sala: "sala1"`…`"sala7"` (abans, només a les sales d'estudi). `peca` d'una missió pot ser una llista.
- **La campana** es gronxa a les hores en punt amb CSS (`.cr-hora`: una animació d'una hora, començada amb retard negatiu), sense rellotge.
- **Guppy** dorm al taller de nit i a la migdiada (`tdGuppyTaller`); mentrestant no és a la sala de control.
- Proves: `tools/proves/carme.py`. En el mode proves, Estació → Carme.

### El final de l'Estació i les seues Úniques (26/12)

- **El final** (`final-estacio.js`): quan els dos teniu muntada la setena, al plànol ix «Que es faça de dia» (`tdFinalLlest`; la de l'altre es llig de la seua partida). Són dos còmics seguits, `estacio2` i `estacio3`, i després naix l'Única de cada u. Si es talla, el botó seguix on era.
- **Falcó solar** (Marc, llum i foc): cau en picat damunt de la més forta; mentre espera es carrega, fins al doble. **Manta de l'alba** (Alba, llum i aigua): plana per damunt del camí, toca totes les que té davall i les frena. Codi, `battle/27-uniques-estacio.js`: el vol és un camí en funció del temps de joc (`tdbVola`), i el dibuix que vola és un per criatura. Dibuixos, `art/24-estacio-uniques.js`.
- El Falcó és per a una de forta; la Manta, per a moltes. Mesurat amb `danys.py`, al costat del Tió dels Reis.
- `estacio: true` a la fitxa d'una criatura o d'un còmic: no ix al cine mentre l'Estació estiga amagada a la web.
- Proves: `tools/proves/final.py`. Consola: `tdDev.final()`.

Consola: «🛰️ Estació», `tdDev.estacio(n)`, `tdDev.secret(nivell, onada)` i `tdDev.missio(qui, pas)`. (També, `tools/proves/pistes.py`.)CEL@@`).
- **Amistat** (`amistat.js`): de 0 a 5. Puja construint les seues peces (`tdPecaFeta`, +1) i veient les seues escenes a soles (+1 la primera vegada). Cadascú té la seua (`td.npc.amis`, `td.npc.vist`).
  Un diàleg de dos demana el nivell amb tots dos. Amb algú que encara no coneixes (`tdNpcConegut`, segons les peces) no es pot parlar.
- **L'amistat** (`amistat.js`): de 0 a 150 punts, que es veuen en 15 cors. Xarrada, d'1 a 3 (o −1 a −3); escena, 5; missió, 10; conéixer-se, 10; peça, 30. Els diàlegs d'història s'obrin als 6, 9 i 12 cors.
- **Xarrar** (`xarrada.js`; frases a `xarrada-textos.js` i `xarrada-fets.js`): en tocar un personatge, parla directament, sense menú. Per orde: escena nova → festa del dia → reacció al que has fet (`tdFet`: mítica, Matrícula, món, perdre, estudiar, cansat, peça) → el que li conta que has parlat amb un altre → dues xarrades al dia → «per hui prou». Límits per dia: 2 normals, 4 reaccions amb punts i una per parella de personatges. Afegir una frase = una línia. Proves: `tools/proves/xarrada.py` (`--mostra` n'ensenya unes quantes).
- **El registre** (`tdRegistreOpen`): cors i escenes vistes. No es veu en parlar: el porta Set quan ja viu a l'estació (`tdNpcViu`).
- **On s'amaguen** (`TD_NPC_LLOC`): Tòfol, sala d'Informàtica; Ona, Cúpula de kelp (fora del vidre); Set, gratacel (dins d'una caixa); Filomena, taigà (penjada del sostre).
- **Diàlegs** (`dialegs.js`, màquina d'estats; textos a `dialegs-textos.js`): afegir-ne un = una fitxa. Regla de Marc: cap diàleg «perquè sí». S'obrin tocant-lo allí on està (`tdNpcToca`) o, si ja viu a l'estació, la seua cara al plànol → «Parlar».
  Sense la primera peça, per ràdio; amb ella, al moll. La finestra és `#td-dialeg` (a `NAV`).
- **Canvis per a sempre** (`canvi`): els peücs de Tòfol, el coll de Set i el vidre lila d'Ona. `tdCanviFet` mira les dues partides (la de l'altre ve del núvol): **els veieu els dos**.
- **«Qui diu set»** (`joc-set.js`, `TD_JOCS`): es pot repetir des de la fitxa de Set. No dona res.
- **Les missions grans** (`missions.js`, `TD_MISSIONS`): una als 5 cors per personatge, i en acabar-la es muda a l'Estació (`td.npc.viu`). `cal` són els cors que fan falta amb uns altres i `peca` la sala on viurà. Els `passos` van en orde: `lin` (escena, amb tria `o`), `busca` (una cosa amagada en una sala, `TD_OBJECTES` i `TD_OBJ_LLOC`), `joc` (minijoc) i `comic`. El pas es guarda a `td.npc.mis[qui]` = fetes×10 + pas; una vegada començada, ja no s'atura encara que baixen els cors.
- **El sostre** (`tdAmisSostre`): fins que no es fa la missió que toca, l'amistat no passa dels seus cors. En les proves, `td.npc.mis[qui] = 10` la dona per feta.
- **Minijocs** (`jocs-estacio.js`, `TD_MINI`): `engranatges` (els taulers ixen de `tools/esbossos/engranatges_nivells.py`), `sonar` i `punt`. S'obrin amb `tdMiniObri(nom, fi)`, i es poden deixar i reprendre.
- **Còmics de les arribades** (`comic-arribades.js`): `arriba<qui>`. No ixen a soles: els obri la missió, i després són al cine. No ixen a la web mentre l'Estació hi estiga amagada.
- **Les dels 10 cors** (`missions-2.js`, segona entrada de cada `TD_MISSIONS`): demanen cors amb uns altres (`cal`; el que diuen mentrestant, `TD_MISSIO_FALTA_2`). Un pas pot tindre `lin` com a funció, `qui` (en parlen dos) i `tria` (el nom amb què es guarda el que tries, 1 o 2, a `td.npc.tria`). `tdTriaMeua` és la teua; `tdTria`, la teua o la de l'altre, per a pintar les sales.
  Canvis per a sempre, que veieu els dos (`tdMissio2`): el rellotge del taller (en marxa o parat), les caixes del mirador i el poble pel finestral i al plànol (`tdCelAra`, `tdPobleAlPlanol`). Hi ha frases de 10 a 15 cors, algunes només per a una tria (`tria: [quina, valor]` en una frase de `xarrada.js`).
  Minijocs nous (`jocs-estacio-2.js`): `rellotge` i `caixes` (els d'engranatges i sonar amb taulers propis: `tdJocEngr`, `tdJocSonar`), `papers`, `sequencia` (l'únic lloc del joc amb so; es pot llevar) i `jerseis`. Còmics: `gran<qui>` (`comic-grans.js`). Proves: `tools/proves/missions10.py`. Consola: `tdDev.missio10(qui, pas, tries)`.
- **Els encàrrecs** (`encarrecs.js`, `TD_ENCARRECS`): missions curtes entre dos, cada una a uns cors: la sabata (6), el cactus (7), el coll (8 i 7), el jersei d'Ona (8 i 9), les ulleres (11), la flor roja (11, només Forestal: `sala`) i el sopar (12 amb tots). Els passos són els de `missions.js` (`tdPasFa`) amb `amb` (a qui s'ha de tocar) i `dema` (no el mateix dia). Es guarden a `td.npc.enc` (90, fet) i donen 6 punts amb cada u dels que hi ixen. El que canvia ho veuen els dos: la roba (`TD_ROBA`, dins de `tdNpcSvg`) i les sales (`tdEncCasa`). Un «!» damunt del cap diu qui té alguna cosa (`tdTeCosa`), i el registre de Set, què toca. En festa es torna a sopar (`tdSopem`).
  Només per a Informàtica (`sala: "informatic"`): la pàgina que falta (`manual`, Set 9), la llum del taller (`llum`, Tòfol 9) i una veu entre el soroll (`senyal`, Set 11 i Ona 11). `flor` i `senyal` són les que faran falta per als finals dels 15 cors. Els seus minijocs, a `jocs-estacio-4.js`: `manual` (regles «açò abans que allò», sense un únic orde bo), `cables` (el camí es fa a l'atzar i sempre té solució) i `senyal`.
  Minijocs (`jocs-estacio-3.js`): `sabata`, `collet` i `punt2` (els d'abans amb taulers seus), `enfocar`, `flor` i `cuina`. Còmic: `sopar`. Proves: `tools/proves/encarrecs.py`. Consola: `tdDev.encarrec(quin, pas)`.
- **Les dels 15 cors** (`missions-3.js`, tercera entrada de cada `TD_MISSIONS`): dos d'elles, a més de cors amb uns altres, demanen que els dos jugadors tingueu els 15 (per la partida compartida) i que no quede cap encàrrec seu a mitges (`tdFinalFalta`; frases a `TD_MISSIO_FALTA_3`). Un pas nou, `junts`, pregunta si hi sou els dos. Què passa en cada una no s'explica ací, per no aixafar-ho.
- **Els dos nivells de la primavera** (28/12; `data-primavera.js`, `battle/28-corrents.js`, `art/25-primavera.js`): 621 «De l'antena a la mina» (Marc) i 721 «Del desgel al poble» (Alba), grans, amb dues entrades i 30 onades escrites. Ixen al portal el dia 7 del desgel (`tdPrimObert`). Com els secrets, són mons a part (`tdMonApart`): sense pergamins ni vides per món.
  - **L'aigua** (`corrents: { rap, len }`, trossos del camí): a la corrent van ×1,65 i al remolí ×0,6 (`TD_CORRENT`). `seca`: l'aigua no l'afecta (vola o neda). La Bomba la gira 4 s cada 9; el Castor tapa una corrent a cada quart de vida (`tdb.rescloses`, fins a la pròxima onada).
  - **Premi:** un vestit (`brot`, `flora`; `prim: true` a `TD_SUITS`: no és de Nadal, no dona bonificació i té els efectes sempre), i una nota més a la sala (`pri-valvula`, `pri-tronc`).
  - **Dificultat:** `python3 tools/td-secret.py partides.json --nivell=99`. Vida ×20 (Marc) i ×37 (Alba).
  - Dibuixos: `tools/esbossos/primavera_bitxos.py`. Proves: `tools/proves/nivells_primavera.py`.
- **La llum del mapa** (`js/td/planetes-llum.js`; Marc, 28/12: «molt més suau»): direccional des del sol (`tdLlumCapa`, una silueta per planeta; `tdLlumPosa` la gira), volumètrica (boira i raigs en un llenç fix davall del mapa, `tdLlumMunta`) i gradació de color (una capa damunt). Els degradats cauen com una campana, sense cap vora. Res d'açò es torna a pintar en cada quadre, llevat dels degradats de cada planeta. Els dibuixos dels nou planetes, a `js/td/planetes-dibuix.js`; en gran, a la fitxa (`.tdsp-retrat`).
- **Blai i Quim** (`js/td/parella.js`; Marc, 28/12): la parella que va fer l'Estació i va enviar el missatge «Abans». Es conta en tres llocs: cinc notes a l'Estació (lloc `anell` del quadern, una a cada sala des que està muntada, menys el mirador, que és de Remei), el missatge «Enhorabona» en tancar el premi del final i dotze pedres. L'asteroide del mapa en porta una des del dia 30 del desgel (`tdPedraPorta`): es toca i ix un missatge que encara no té cap dels dos, sense orde; l'últim sempre és el final. Al registre ixen en orde, amb buits. Es guarden a `td.notes` (`ast-1`…`ast-12`, `msg-final`). El dibuix dels dos: `js/td/art/27-parella.js` (`TD_PARELLA`). Proves: `tools/proves/parella.py`.
- **Els 30 dies** (Marc, 28/12): de lluny (mapa, plànol, telescopi, finestres) la Glacera seguix gelada fins al dia 30 (`tdGlaceraViva`), i les notes de Neus i de Remei ixen a partir d'eixe dia, a poc a poc. Els vestíbuls i els mapes de la Glacera sí que canvien dia a dia.
- **Les portes de l'Estació** (`tdPortaPosa`): el terra fa corba, i cada porta va tan avall i tan inclinada com el terra d'allí. El moll en té dos de normals i la de la nau; la roda gran només és maquinària.
- **Capes sense color** (Marc, 28/12: «a vegades es lleva el color de certes capes»): passa quan dos dibuixos de la pàgina porten el mateix `id` (degradat, retall, filtre) i el primer està en una pantalla amagada. **En crear una criatura:** si porta `defs`, pinta-la sempre amb `tdCreatureSvg`/`tdFormSvg` o passa el dibuix per `tdIdsUnics`; res de posar `TD_ART[id].svg` directe a la pàgina. La còpia del portal (`tdbPortalSnap`) porta els seus noms (`-snap`). Prova: `tools/proves/retalls.py`, que mira totes les pantalles.
- **La llum de les sales** (Marc, 28/12): `tools/llum-sala.js` té les peces (flama, paret, terra, lluna per la finestra, ombra, cara) i cada `tools/sala-*.js` diu on van. Cap filtre ni desenfocament: només degradats i polígons, perquè la sala es repinta amb cada espelma. La llum s'obri conforme s'allunya, ix de la seua font i en porta el color. Només la porta la sala d'estudi d'Informàtica.
- **La llum de la resta de sales** (`js/td/llum-sales.js`; Marc, 28/12: pintada, millor que la calculada per la targeta gràfica, que al seu PC anava a 5 fps): `TD_SALES_LLUM` té una fitxa per sala (les d'estudi, els vestíbuls, la nau i l'Estació) amb el que hi ha encés. Es pinten dues imatges quietes, una vegada, i es guarden: el terra (bassals i ombres), davall dels mobles, i l'aire (la fosca, la claror i els raigs), damunt. El portal i el cristall es busquen sols. **Una sala nova ha de portar la seua fitxa.** Prova: `tools/proves/llumsales.py`.
- **Els guants de Baga** (`guantst` i `guantso`, a `TD_ROBA`; el dibuix, a `baga-amics.js`): Tòfol i Ona els porten des que s'ha vist `bagaguants`. Una roba amb `quan` no depén de cap encàrrec.
- **Brillantors** (Marc, 28/12): res brilla sol per a dir que es pot tocar; només en passar-hi per damunt (`.hot`) o, fluixet, si hi ha alguna cosa nova (`.td-news`).
- **Els planetes nous** (`js/td/planetes-nous.js`; Marc, 28/12): de moment, una plantilla amb els dibuixos (`esbos: true`), només al mapa i només en proves. Cinc parades: la Forja (partida en vertical), la Geoda (una pedra, amb un forat al costat), l'Ou (tres etapes: es clavilla conforme avances), el Formiguer i Dia i Nit (dos bessons que s'ho van canviant tot: la llum i la fosca són líquids, la llum passa per dalt i la fosca per davall, `TD_DIANIT` segons). Què hi passa en cada un, i la Invasió creuada (`hidden`), per decidir. També hi ha el cinturó d'asteroides, entre l'Abisme i la Metròpoli, amb una caseta en una roca (`TD_CINTURO`).
- **En 3D** (`js/td/planetes-3d.js`; Marc, 28/12): la Forja, la Geoda, l'Ou i el Formiguer són cossos en 3D pintats amb camins SVG, sense llibreries. Cada un es registra amb `tdCos3` i `tdMou3` els gira (un quadre sí i un no). El que va damunt d'una bola es posa per longitud i latitud: `p3` (enganxat), `d3` (dret), `r3` (línia) i `c3` (taca gran). Les roques són malles de cares planes (`td3.malla`). Els altres planetes giren amb la cinta de `tdPlanetGira`.
- **Les Úniques de l'Estació, amb esquelet** (Marc, 28/12): el Falcó solar i la Manta de l'alba no són una imatge amb animacions CSS. `TD_VIU[id].posa(g, P)` (`art/24-estacio-uniques.js`) calcula la postura: quatre ales amb muscle, colze i canell i 131 plomes (`bat`, `plega`, `obri`, `carrega`, `foc`, `neix`…), o una superfície que ondula (`amp`, `w`, `llum`, `pols`, `amunt`…). En repòs, el Falcó aleteja (les ales pugen i baixen girant al voltant del cos, `vert`; les de davant i les de darrere, al contrari) i la Manta nada en cercles damunt del seu lloc (`cercle`). En eixir a atacar fa una volta sencera en 3D (`volta`: es veu la panxa). `tdViuTic` mou soles les que es veuen (tres com a molt); qui les vol manar posa `g._viu` (una postura o una funció) o `g._ma = true`. En vol, cada `tdbVola` diu la seua postura (`posa`). La terra que crema del Falcó només es veu: no fa mal. En posar-les es formen al seu lloc (`TDB_FORMA`), i com arriben a l'Estació es conta en còmic (`estacio3` i `estacio4`, `final-estacio.js`). En una vinyeta, la postura va a `data-postura`.
- **El finestral de la nau** (`tdFinestra`, `ship.js`; Marc, 28/12): els planetes de veres (`tdPlanetVist`, el mateix dibuix que al mapa), girant. Gran, el d'on és la nau (`tdA2Last`); lluny, els altres descoberts, segons on són ara. Els no descoberts no ixen.
- **El pas de les distraccions** (`tdbPas`, `08-bucle.js`; Marc, 28/12): el vaivé ix del camí que avancen, no d'una animació CSS: així no el talla ni la qualitat automàtica ni cap superfície. Prova: `tools/proves/pas.py`.
- **Ids dels dibuixos** (`tdIdsUnics`, `art/04-estudiant.js`): tot dibuix amb `clipPath` o degradats que es puga repetir a la pàgina ha de passar per ací (`tdCreatureSvg`, `tdFormSvg` i `tdEnemySvg` ja ho fan). Si no, amb una còpia en una pantalla amagada es perd el retall. Prova: `tools/proves/retalls.py`.
- **L'asteroide** (`TD_ASTEROIDE`): no orbita. Passa molt de tant en tant (Marc, 28/12): cada `cada` segons (8 minuts; el primer, als `primer`) per un lloc distint i volta sobre si mateix; el camí es calcula en 3D amb la gravetat del sol i de cada planeta (`tdAsteroideCami`). El seu temps va més de pressa que el dels planetes.
- **La llum dels mons** (`js/td/battle/29-llum.js`; Marc, 28/12: «un a un», i «que tinga sentit»): la llum **ix només del que en fa**: el cristall, els fanalets de la torre, les criatures d'un element que brilla (`tdbBrilla`; el color, el del seu dibuix) i les coses del decorat (`llums`). Res de sols on no n'hi ha. Un món en té si té fitxa a `TDB_LLUMS`. Es pinta en un llenç en obrir i en posar o llevar una criatura, mai en cada quadre. A l'aire lliure, la lluna o el sol van a `llums`, sempre pel costat contrari de les ombres dibuixades. Fets: **tots** (28/12), també els secrets, la primavera, Nadal i Reis. `cel` (la lluna, el sol, la claror de dalt) va en parts del mapa que es veu, i val per a qualsevol mida; `fora: true` busca la font a la capa del joc (xemeneies, anuncis, generadors). Als mons foscos de l'Abisme `fosc` és quasi zero: la foscor la fa el joc. **Un món nou ha de portar la seua fitxa.** Prova: `tools/proves/llum.py`.
- **Pes i temps** (`act2.js`): cada planeta té `pes` i `dens` (en Terres): d'ací ix la mida (`tdPlanetR`) i, amb la distància, la velocitat (`tdOrbitW`: T² = 4π²a³ / G(M + m); el sol pesa 40, perquè es note). Un dia és un minut: la Terra fa un gir en 60 s i la volta al sol en 365 minuts; la Lluna, una volta per minut. `dia`: el que tarda cada u a girar. El mapa va amb el rellotge de veres (`tdMapaHora`).
- **Les línies de les òrbites**, molt transparents (Marc, 28/12); la del planeta triat, el doble.
- **Sense descobrir:** al mapa i al menú (dos files de cinc, la nau primer) només es veu la silueta negra: ni nom, ni pista, ni color, ni el cinturó (`tdMapaPlanetes`, `desc`). En proves, el botó «Destapar els nous».
- **El mapa dels planetes** (`act2.js`; Marc, 28/12): les òrbites són les de Kepler: el·lipses amb el sol en un focus (`orbit`, `ex` com d'allargada, `per` cap on té el punt més pròxim), cada una en el seu pla, amb un angle ben diferent (`inc`: Terra 10°, Glacera 20°, Metròpoli 45°, Abisme 80°; `node`: cap a on s'inclina). Es calculen en 3D (`tdOrbit3`) i es miren des d'un poc amunt (`TD_VISTA`) i des de lluny (`TD_MAPA`: el tros que es veu i `k`, com de grans es dibuixen els planetes, un poc més al mòbil); al mapa les línies es creuen, però en 3D els planetes no es poden tocar, i el de davant tapa el de darrere (`tdSpaceTapa`). Prop del sol es va més de pressa, i com més lluny, més lent (`tdOrbitW`). La Glacera sempre és la de més enfora (tot això ho mira `tools/proves/mapa.py`). La Lluna (`TD_LLUNA`) volta la Terra per davant i per darrere. La fitxa de cada planeta: descripció, «Baixar a…» i, si té alguna cosa més (`TD_SPACE_EXTRA`: l'Estació), el botó per a anar-hi. La mida també depén de la fondària: els de davant (baix) es veuen més grans. Els planetes giren sobre si mateixos amb `tdPlanetGira(r, segons, cara, altra, junta)`: una cinta que passa per dins del cercle (només `transform`).
- **La primavera de la Glacera** (`js/td/primavera.js`, Marc 28/12): quan es munten les 7 peces es guarda `td.npc.dit.primavera` i la Glacera reviu amb els dies de VERES (`tdPrimDia()`; val la data més antiga dels dos). Canvis grans els dies 1, 3, 7, 14 i 30 i alguna cosa menuda cada dia. Es veu al vestíbul, l'Arxiu, la cabana (`tdPrimArt`), els mapes 601-606 i 701-706 (`tdPrimMapa`, `tdPrimMapaFlors`) i el planeta (`tdPrimPlaneta`). El que és mecànica (plaques de gel, basses, canals, llac) es queda de gel. El cel del vestíbul i de les finestres va amb l'hora real (`tdPrimLlum`). Les cases: només amb la missió de 10 cors de Filomena; tres el primer dia (`td.npc.dit.poble`) i una més cada tres (`tdPrimCases`).
  - Els dibuixos els fa `tools/sala-glacera.js` amb **marques** dins de les opacitats (`~b:dia~` se'n va, `~v:dia~` apareix, `~c:dia~` clapa de neu, `~p:n~` casa, `~d~`/`~n~` dia i nit) i capes amb `gd` (color que agafen: `herba`, `roca`, `serra`, `neu`) o `nou`. Els colors en MAJÚSCULES no es tenyeixen: aigua, flors i fusta. Qui pinte eixes sales ha de passar per `tdPrimArt`, també sense primavera (lleva les marques).
  - Provar-ho: `tdDev.primavera(dia, hora)` o el panell (Estació → La primavera); `python3 tools/proves/primavera.py`.
  El que queda: `tdMissio3` (feta per qualsevol dels dos), `tdNpcIdo` (només la teua partida), `TD_RECORDS` (el que es toca al seu lloc) i `tdFinalsCasa`. Una frase de `xarrada.js` amb `ido` només ix després; les altres que anomenen algú es filtren amb `tdXarraVal`. Tot es guarda a `td.npc.dit` (dates), sense camps nous.
  Minijocs (`jocs-estacio-5.js`): `planeta` (un joc de parts: `parts: [[joc, tauler]…]`, que sap fer `tdMiniRonda`), `immersio` i `cabdell`. Còmics: `fi<qui>` (`comic-finals.js`), de dos a sis fulls: `caFulls([composicions])` els posa l'un davall de l'altre i `comic.js` (`G.full`) ensenya el de la vinyeta d'ara. Proves: `tools/proves/missions15.py`. Consola: `tdDev.missio15(qui, pas)` i `tdDev.ido(qui, si, dies)`. «Desbloquejar-ho tot» deixa dos finals per fer.
- **El cine** (`cine.js`): dues cartelleres. Còmics, en desplegables per planeta, l'Estació i cada personatge. Criatures (invocacions, fusions, Úniques i gemmes, juntes), amb filtres d'animació, raresa, tipus (`el`), camp i planeta, i orde per planeta, última vegada vista, raresa o nom. `td.cine` guarda quan s'ha vist cada una. Proves: `tools/proves/cine.py`.
- **El mode desenvolupador** (`dev-panell.js`, la finestra; `dev.js`, el que fa): una acció nova és una línia a `tdpAccions`, i ix a la seua pestanya i al buscador. «Desbloquejar-ho tot» (`tdDev.news`) inclou l'Estació, els nivells secrets, les missions i els encàrrecs (`tdDev.estacioTot`); si s'afig contingut, cal posar-lo ací i pujar la firma (`tdDevFirma`). Proves: `tools/proves/dev.py` (prova totes les accions).
- **Qui arriba més tard** (28/12, `js/td/baga.js`, `baga-xarrades.js`, `comic-baga.js`, `js/data/td-baga-art.js`): un personatge amb `tard: true` a la fitxa, que **no ix en recórrer `TD_NPCS`** (es registra sense enumerar; `tdNpcTots()` els dona tots). Fins que no hi és (`npc.viu`), `tdNpcConegut` i `tdNpcViu` diuen que no i no ix enlloc.
  - El dibuix té quatre etapes, una per missió gran feta (`tdBagaEtapa`); als còmics l'etapa va fixa (`caBaga(etapa, …)`). El text s'escriu bé i `tdBagaParla` el canvia a l'atzar en dir-lo (`tdlgDiu`).
  - Una missió pot demanar que algú ja no visca ací: `lluny: "set"` (`tdMissioFalta` torna `ido`).
  - Minijocs: `nus` (trobar els punts mal fets), `lliure` (triar cinc colors, `npc.tria.jers0-4`) i `quatremans` (per torns, sense perdre). Proves: `tdDev.baga(etapa, pas)` (-1: just abans d'arribar) i `tools/proves/baga.py`.
  - **Amb els altres** (`js/td/baga-amics.js`, Marc 28/12): tres escenes (6, 9 i 12 cors; l'última, de tres: `tdlgMunta` posa a la sala tots els que falten) i l'encàrrec `cartes` (7 cors): tres cartes a qui viu lluny. A cada una, ella explica les paraules que li falten i tu tries com acaba (`npc.tria.carta1-3`); la postal arriba l'endemà i contesta a això. Una postal que no va per dies té la seua condició a `TD_POSTAL_QUAN`. Proves: `tools/proves/baga_amics.py`.
- **On estan i com parlen** (26/12): cada u, on té sentit (`TD_NPC_CASA`): Tòfol darrere del banc, Set a la porta de la nau, Ona al telescopi, Filomena al banc del mirador, amb el seu racó (`tdFiloRaco`, `missions-3.js`; Marc, 28/12). Un moble pot anar davant d'algú: `@@GENT@@` als mobles (`estacio_sales.py`, `tdMobles`). Les files de rodes del sostre les fa `filera` (`estacio_moll.py`): engranen, es repetixen i no ixen mai de la seua franja. El moll és una sala sencera, i `bastida` (a banda) només es posa damunt fins que l'anell es tanca. En parlar, **la sala no canvia** (Marc, 27/12): damunt ix només la caixa del text, i qui parla fa les cares allí on està (`tdlgMunta` busca el seu dibuix, `data-viu`, i `tdlgDesmunta` ho deixa com estava). Qui ve de visita es posa a `TD_NPC_VISITA` mentre dura. Si la caixa taparia una cara, ix dalt (`tdlgLloc`). Si no és a la sala, les cares es veuen al retrat.
- **Al mapa dels planetes** (`tdEstacioMapa`): l'anell de la Glacera, inclinat com el de Saturn (mig darrere i mig davant del planeta), amb els trossos fets i els que falten, i el planeta, gelat fins que hi són les set peces (`tdGlaceraViva`; Marc, 28/12): tampoc canvia al plànol, al telescopi ni a les finestres, i les notes del mirador no ixen fins llavors. Des que es llig la nota del plànol.
- **La partida de l'altre i el mapa**: la Metròpoli i la Glacera depenen dels dos. Si ja hi has estat, sempre ixen; si no, el mapa i la nau demanen la partida de l'altre en obrir-se i es repinten (`tdAltreMira`, `share.js`). Proves: `tools/proves/mapa.py`.
- De visita, tot això s'apunta a la partida pròpia (`tdMeuFes`, `tdNpcFes`), i en acabar la missió es torna a casa.

@@ Proves: `tools/proves/estacio.py`, `amistat.py`, `xarrada.py` i `missions.py`.

## Els dos nivells dels Reis i la fusió (23/12, `js/td/nadal-reis.js`)
Ho va demanar Marc («2 de 50, un per a l'estrella i un altre per a la fórmula de fusió», només fins al 6 de gener). A la capsa de
joguets, tres nivells en ordre (`TD_XMAS_LV`; cada un s'obri en acabar l'anterior):
1. 🎁 Joguets, 24 onades (`nadal-mon.js`): els vestits.
2. 🌟 El camí dels Reis, 50 (ids 971-976): l'**Estrella dels Reis** (`estrellareis`, Única). Caps: Camell de corda (25), Muntanya de carbó (50).
3. 🧪 El taller dels Reis, 50 (ids 961-966): la **fórmula**, que fusiona l'Estrella i el Tió en el **Tió dels Reis** (`tioreis`; es
   conserven les dues). Caps: Trencanous (25), Màquina de joguets (50).
- Tenir la fórmula = haver acabat el nivell 3 (`tdFusioKnown`); no hi ha camp nou a la partida. Si no es fusiona al moment, el botó ix a
  la fitxa del grimori del Tió i de l'Estrella (`tdFusioHtml`), també després del 6 de gener.
- Estrella: raig del cel a la més forta de l'abast (`tdbUqRay`) i «Nit d'estels» cada 9. Tió dels Reis: el Tió més un raig per regal i
  «Nit de Reis». Dany neutre (danys.py, mti): Estrella ≈ 120, Tió dels Reis ≈ 190 (Tió 105, mítiques ≈ 100).
- Dibuixos: `js/td/art/17-reis.js` (el Tió dels Reis ix del Tió, canviant-li la manta, el barret i la branqueta).
- Balanç amb bot: vida 8,5 / 9 (abissals) i 45 / 50 (neó), maná 260 i 75 per onada: s'acaben amb 0-5 onades repetides, 30-60 min a ×1.
- Consola: «🌟 Camí dels Reis» i «🧪 El taller» obrin el nivell; «Anar» i «Guanyar onada» van sobre el nivell triat.
- El desplegable de mons del camp de proves és propi (`tdXmasWorldHtml`): el del navegador eixia blanc.

## Els nivells secrets de l'Estació (26/12, `js/td/nivells.js`, `js/td/data-estacio.js`)
- **Un nivell secret és un món més de `TD_WORLDS`** amb `secret: n` (la peça que guarda). Id `101n` (Informàtica) i `111n` (Forestal). 30 onades escrites una a una (`tdOnadesEscrites`, com els d'esdeveniment), sense pergamins ni recepta: només la peça. `tdWorldShut` el tanca si no està descobert (`tdSecretObert`), i mentre es juga ix a la llista de mons de la sala.
- **Com comença** (Marc, 26/12): una **nota de paper** al pedestal del plànol (`tdNotaPosada`, `td.estacio.nota`) → en guardar-la, els personatges són al seu lloc (`TD_NPC_LLOC`: sala, zona de toc i dibuix; `tdNpcPosat`) → en tocar-ne un us presenteu (`TD_NPCS[w].trobat`, el diàleg) i et dona les notes de les seues peces.
  - Tòfol: a la sala de Marc, davall d'una rajola. **Alba el troba de visita:** en visita no es guarda res, així que `tdMeuFes` ho apunta a la seua partida (`tdMeu()`, `tdPropia`) i ho torna a apuntar en eixir-ne (`tdVisitaTorna`, des de `cloudTdLeave`).
  - **Mapa dels planetes:** un interrogant a la cantonada on hi ha algú per trobar; després, la seua cara (`tdPlanetaGent`). Al plànol de l'estació, només qui ja hi viu.
- **Estats** (`tdNivellEstat(n)`): res → pista → obert → peca → muntada, **en qualsevol orde** (menys la 7). A la partida, `td.estacio.niv[n] = { e, falla, ajuda }` (`tdEstacioNet` neteja i passa el format vell). Una fitxa nova a `TD_NIVELLS` (preu i les dues pistes) + els seus dos mons = un nivell nou. Si la sala d'abans no està muntada, la nau s'acobla en eixa porta.
- **Pistes:** el sistema `pistes` mira, en acabar cada onada del món de la pista, si les criatures posades la complixen (`val`).
- **Notes i missatges:** les de paper, al quadern (`tdPaperets`, pestanya «L'Estació», no compten per al total); a la pantalla de la nau, només els que arriben per holograma (`TD_MISSATGES`).
- **Pistes** (Marc, 30/12): de primeres només es veu l'endevinalla; res ix sense demanar-ho. El botó «Una pista» ensenya on és (món i onada) i, a la segona, en què t'has de fixar (`clau`; es guarda a `niv[n].clau`). Després de 3 combats provant-ho o d'un dia, el botó «Veure la solució» (`sol`, `tdNotaSol`).
- **×4** (Marc, 30/12): als nivells secrets i als de la primavera, des de la primera onada (`tdbSpeeds`, 01-obrir.js).
- **Demanar ajuda** (`tdAjudaDemana`): un botó a cada nota sense resoldre. Et diu una frase més clara si veu que ho has provat (1 combat o 1 hora; la segona, 3 combats o un dia); si no, t'envia a provar-ho.
  - Nivell 1, Marc: Biblioteca Arcana, onada 15 o més, amb tres criatures o menys. Alba: Sendera de les Arrels, onada 15 o més, amb quatre criatures, una de cada camp.
- **El silenci** (`js/td/battle/24-silenci.js`, `silenci: true`): cada tir suma 1 a la barra (`TD_SOROLL`: 45, baixa 3 per segon). Plena, callen 7 s les tres que més n'han fet, i mentrestant no puja. `soroll`, `crit` i `vibra` a la fitxa d'una distracció la fan créixer.
- **Fons:** `TDB_FONS[fons]` (`js/td/battle/25-estacio-fons.js`). **Sistemes:** dos avisos nous, `tir` i `acabada` (07b).
- **Dificultat:** `tools/td-secret.py partides.json` juga el nivell amb un equip de veres i compra com una persona. Vida ×14 (Marc) i ×26 (Alba): es passen sense perdre cap onada; amb un 30 % més, Marc es queda a la 19.
- **Proves:** `tools/proves/nivells.py` (tot el recorregut, els dos, PC i mòbil). Al panell de proves: 🛰️ Nivell 1 · Nivell 1, onada 30 · Peça guanyada.
- **La Forja, món 2** (802 i 902; 29/12): `pluja: { cada, dur, avis }` al món engega la **Pluja de cendra** (`js/td/battle/32-forja-mons.js`, capa `#tdb-cendra`). Mentre cau (`tdb.cendra`), a cada pas es lleva qualsevol fre, parada o espenta a les distraccions, menys si ve d'una criatura de foc o de magma o d'una estructura: per a que valga, l'efecte ha d'anar dins de `tdbPermet(fn)`. Els atacs (`tdbFire`, `tdbHit`), les tanques i els ponts ja hi van; un efecte de foc que actue pel seu compte (com el rastre del Caragol volcànic) s'hi ha de posar a mà.
- **La Forja, mons 3 a 6** (803-806 i 903-906; 29/12). Les mecàniques són camps del món, i es combinen soles: `lava` (el Calor; `ample`: el gruix, si és un riu), `pluja`, `encluses: [[x, y]…]` i `batec: { cada, avis }` amb `cor: [x, y]`.
  - **Encluses:** cada distracció que cau a menys de 350 en calfa una (0,1; els caps i gegants, 0,4) i es refreda en 45 s. Les criatures a menys de 205 peguen fins a un 60 % més (`t.encK`, dins de `tdbAuraMult`).
  - **Batec:** cada 24 s amb distraccions al mapa, avisa 4 s i permuta els llocs de `2 + 18 · (onada − 1) / 99` criatures (20 a la 100, o totes). Canvia `t.slot` i la clau de `tdb.towers`: qualsevol cosa nova que una criatura deixe lligada al seu buit s'ha de refer a `tdbRelines`.
  - **Els fons** (`33-forja-fons.js`) fan servir `tdbForjaKit` (30): esquiva camins, buits, lava, encluses i cor. A `lines()` la punta sempre és redona: `stroke-linecap` no hi fa res.
- **Camins torts** (Marc, 29/12): tot el que una criatura posa al camí ha d'eixir de `tdbFireSpots` (lloc i angle) o seguir el camí amb `P.at(d)`; mai un angle fix. Als trams torts va al punt més pròxim al buit, de través, lluny dels colzes i una vegada per tram. `tools/proves/camins.py` ho mira a tots els mapes i després del Batec: en afegir una estructura, apunta-la a `TD_STRUCTS` i passa'l.
- **Nidhogg, refet** (Marc, 29/12): sense heura al terra (`phase4: { ivy: null }`). El coll són huit vèrtebres niades (`vertebres`, art/20) i les ales tenen braç i mà; el repòs va amb `transform` i els gestos amb `rotate`, que se sumen sense bots. L'alé (`alenegre`) travessa tot el que troba (`ale: { w, k }`) i la mossegada és l'ombra que ix de terra (`gmMos`). El cap mira la distracció amb `--mira`. Dany com abans.
- **Danys per abast** (`tools/proves/abast.py`): una criatura sola contra 1, 3, 8 o 40 distraccions, a prop o lluny, i contra un cap.
- **Les llegendàries de la tercera columna de la Forja** (29/12): `battle/35-forja-llegendaries.js`. Les coses que es queden al mapa (la brasa de Lorenz `tdb.lorenz`, les files d'arbres `tdb.plantes`, les marques `tdb.guaites`) són una `llista(nom, pas)`: una entrada `{ t, el }` que un sistema avança i neteja quan `pas` torna true o la criatura ja no hi és. La fila de la Sequoia es posa perpendicular a `P.at(d)`: val per a camins torts. L'Espasa florix una vegada per onada (`t.plOna`); Lorenz no dispara mai (`viu` torna true).
- **Les mítiques de la Forja** (29/12): `battle/36-forja-mitiques.js`. Fan servir `tdbForjaLlista` (35) i `tdbForjaFoc` (31: `saba` per a la del Drago, `lava` per al riu del Mapa). L'Alt forn compta caigudes (`t.mineral`, `--mineral` al dibuix) i la colada és un `tdbForjaFoc` amb `corre`. El que es posa al camí (porta, arbres) ix de `P.at(d)` i la seua normal, així val per a camins torts; la porta es torna a posar si el Batec canvia el Dimoni de lloc (`t.fmK`).
- **Les Matrícules natives de la Forja** (29/12): `battle/37-forja-mh.js`. El remolí de la Tempesta (`tdb.remolins`) camina per `P.at(d)` a contracorrent; el Gòlem té `t.peces` (0-5, `data-n` al dibuix: per caigudes o, com a mínim, una cada 12 onades, així no es perd en recarregar); el Basilisc posa `tdb.pedres5`; el Jardí, `tdb.espines5` i torna el maná en `acabada`. Es fusionen amb `cerimonia-forja.js`.
- **Les Matrícules de la Glacera a la Forja** (29/12): dades a `data-forja-formes.js` (`TD_MH_FORJA_DATA`, `phase4`, i `fase` per a canviar coses a la 2 o la 3), dibuixos a `art/35-forja-formes.js` (`tdMhForja()[id].fases[p]` = `{ svg, art }`; `art` són les peces que corren o volen i substituïxen les de `TD_ART`), combat a `battle/38-forja-formes.js`, moviment a `td/33-forja-formes.css` i la Gemma a `cerimonia-forja-formes.js`. Fins a la fase 3 fan servir el codi de la Glacera (19 i 23); a la 4, `TIR[id]` i `HAB[tipus]`. Els grups nous comencen per `z` (`.zcap`, `.zala`…): les peces que vénen del dibuix de la Glacera conserven les seues classes i el seu CSS. Cada peça porta `--i` (el seu torn dins del grup) per a desfasar el moviment. Llistes pròpies del combat: `tdb.focs5` (els focs de la Kitsune: giren i després persegueixen) i `tdb.bots5` (el bot de Sköll). Quan una criatura ix del seu lloc, es marca amb `absent`/`torna` (Sköll) o `sensetri`/`tornatri` (el triceratops del Parc). `tdFormName(id)`: el nom de la forma final. En proves: `tddemo.html?d=llopgel&w=4`.
- **Les distraccions de la Forja** (mons 2 a 6, 29/12): 50, cinc per món. Cada habilitat és un camp de la fitxa (`para`, `cria`, `escuda`, `cura`, `renaix`, `bot`, `refreda`, `grua`, `esgota`, `plou`, `cendraK`, `begu`, `batecK`, `batecura`) i una funció a `battle/34-forja-distraccions.js`: per a fer-ne una de nova només cal combinar camps. Com a molt hi ha 26 filles vives alhora.
- **Manta de l'alba** (Marc, 29/12): l'estela que deixa es carrega i esclata: un espectre de llum de la manta la recorre i salta als costats, com l'aigua (`tdbEstelaEsclata`; `plana.esclat { k, max }`: ×1,1 a cada una i, si n'agafa més de dues, el mal es repartix). Contra una sola, de 34 a 72 per segon; contra huit, de 272 a 348.
- **Les peces de la Forja**, per món: 1 i 4 `calor`, 2 i 5 `cendra`, 3 `enclusa` (es refreden més a poc a poc), 6 `batec` (més dany 6 s després de cada batec). Totes, a més, +12 % de dany.
