# Traspaso: cómo trabajamos en Estudi Incremental

Documento para empezar un chat nuevo sin perder contexto. Leer junto a `CLAUDE.md` (las reglas del repo mandan).
Detalle del juego de estudio en `docs/estudi.md`, del acto 2 en `docs/acte2.md` y de la revisión de diseño en
`docs/revisio-disseny.md`: **buscar la sección que toque, no leerlos enteros**.


## Norma de treball (Marc, 23/12)
Abans de fer res de disseny (criatures, animacions, sales), **proposar opcions i esperar que trie**. «Millorar una animació» no vol dir més efectes.

## Les demostracions del grimori (24/12)
- Les distraccions són les del planeta de la criatura (`tdDemoSkins`, demo.js): cada grup, les d'un món. Només canvien el dibuix i la grandària; la vida i la
  velocitat són les de l'escena. La demostració no hereta ni guarda el nivel de qualitat del combat (`TDB_Q_DEMO`), i el pas bota més (tddemo.html).

## Muntatges i cine (23/12)
- `js/td/cerimonia.js`: com es munta una mítica en eixir i una Matrícula en fusionar-la. `tdMunta` ho fa per peces (`tdPeces` les calcula de
  qualsevol dibuix); `TD_MUNTES` té les que es munten a la seua manera: les huit de la Glacera, triades per Marc.
  Les Matrícules de la Glacera (24/12), a `js/td/cerimonia-mh.js`: les huit natives en fusionar-se (`TD_MUNTES`) i les huit formes boreals en rebre
  la gemma (`TD_MUNTES_BOR`; un toc se la salta). Falten les mítiques i Matrícules dels altres planetes: primer, proposar-li la idea de cada una.
- El còmic de l'arribada a un planeta ix en baixar-hi (`tdComicAlli`), no en obrir la nau.
- Mode desenvolupador (en local): tot desbloquejat de sèrie (`tdDevTot`, dev.js; abans en guarda una còpia i «Partida normal» la torna), i el cine
  ensenya totes les animacions. Les proves amb Playwright no es desbloquegen soles (`navigator.webdriver`), excepte amb `estudi-dev-tot` = "auto".
- Secrets de la Glacera (`js/td/notes.js`, triats per Marc): els escriuen dos germans barallats, Gel (arxiu) i Pol (taigà); i una entrada vella al cine.
  Mentre `tdGlacOn()` és fals, ni es compten (`tdEggsOn`).
- El cine de la nau: `js/td/cine.js` i la sala `cine` de `tools/nau.js` (porta a la sala de control). Còmics, mítiques, fusions i gemmes; només
  ix el que ja s'ha vist, i es dedueix de la partida (no guarda res).

## Planeta 4, la Glacera (23/12)
**26/12: oberta a la web** (`TD_GLAC_LIVE = true`). Al mapa no es veu fins que tots dos heu passat el món 6 de la Metròpoli (406 i 506).
Pla aprovat i estat a `docs/pendent-glacera.md`. Fet: planeta, sales, món 1, les 32 criatures, i les peces del món 1 (només en proves). Els mons 2 (el Torb), 3 (el Gel prim), 4 (l'Allau) 5 (l'Aurora) i 6 (el Cor), també fets. Cada món és un lloc diferent (`18-glacera-fons.js`). Següent: el món 6, el Cor del glaciar (abans, proposar opcions). Normes de Marc: res actiu en els mons (ni tocar ni prémer); mapes grans, amb els buits ben separats (225 o més) i sempre dues entrades.

## Qué es
- Web estática (HTML + CSS + JS sin dependencias, scripts clásicos en orden, `main.js` el último). Publicada desde
  `main` de GitHub (Marpuchy/autoescolaIncremental) con GitHub Pages.
- La juegan dos personas con partidas en la nube (Supabase, `js/cloud.js`):
  - **Marc** (`marc`): Informàtica; en el acto 2, la Estació (`abi`).
  - **Alba** (`parella`): Forestal y la autoescola; en el acto 2, la Cúpula (`abf`).
  - **Comú** (`comu`): solo en local, juega a todo para probar.
- Partes: autoescola (incremental, DGT, habitación) y juego de estudio (`js/td/`, tower defense gacha con salas,
  grimorio, altar, portal, bestiario). El **acto 2 «Abisme»** está activo (`TD_ACT2_LIVE = true`): viaje en nave,
  planeta bajo el mar, oscuridad, Matrículas de Honor (MH) del Abisme, equipaciones de jefes.

## Reglas que no se rompen
- **Nunca perder la partida de la autoescola de Alba.** No cambiar `SAVE_KEY`, `TD_SAVE_KEY`, campos del estado ni ids.
- **Nunca escribir en la Supabase real**: en pruebas se simula `fetch`. Solo la web publicada escribe.
- Nada externo salvo el vídeo de YouTube de la DGT y Supabase. Datos de la nube o importados: escapar antes de `innerHTML`.
- Diseño de juego (criaturas, habilidades, zonas, efectos): **proponer 2-3 opciones y que decida Marc**.
- Toda interfaz cabe sin scroll horizontal a 1440 / 820 / 390 px.
- Textos del juego, comentarios y commits en **valenciano**; con Marc se habla en **castellano**.
- No hacer push salvo que lo pida (y desde el puente no se puede: lo hace él con `git push origin main`).
- Actualizar `docs/estudi.md` / `docs/acte2.md` con cada cambio del juego de estudio.

## Metodología (proceso ligero)
1. Entender la petición; si es diseño de juego, proponer y preguntar. Si es arreglo claro, hacerlo directamente.
2. Buscar con `grep -n` y leer **solo los trozos** necesarios (los archivos son enormes; ver «Tokens»).
3. Editar en la copia de trabajo, `node --check` de cada JS tocado.
4. Probar con Playwright (scripts cortos, ver abajo): sin errores de consola, capturas a 1440 y 390.
5. Balance: `python tools/td-bot.py [ids] [--mon]`, `python tools/td-progres.py [sala]`, `node tools/bot.js`
   (autoescola). Objetivo MH: ~85 × (250/alcance)^0,3 de DPS, +15 % si es de zona. Antes de publicar criaturas:
   `python tools/td-demo-check.py`.
6. Enseñar el resultado a Marc (suele estar en el móvil): 2-3 capturas o un GIF, no 10 fotogramas.
7. Commit en valenciano (título + guiones con lo que notará el jugador) con el pie de `Co-Authored-By`.

### Llevar los cambios al ordenador de Marc (sesiones en la nube)
- La copia de trabajo está en el contenedor; el repo real en `Projects\autoescolaIncremental` (puente de dispositivo).
- Pedir al principio **permiso de borrado** en `Projects` (si no, git deja `.lock` y se acumulan paquetes).
- Flujo: `tar czf _estudi_NNN.tgz <archivos>` → `device_commit_files` a `Projects\` → `device_bash`:
  `tar xzf ../_estudi_NNN.tgz --overwrite && git add … && git commit -F -` → **borrar el `.tgz`**.
- Si el repo del contenedor no existe, traerlo del ordenador (stage) o de GitHub antes de tocar nada.

### Probar en el navegador (Playwright, `file://`)
- `localStorage`: `estudi-qui` = `marc` | `parella` | `comu`, `estudi-proves-copiat` = `1`.
- Simular la nube: `page.route(/supabase/, r => r.fulfill({status:200, body:"[]"}))`.
- Autoescola: `closeRoom(); render()`. Sala de estudio: click en `rect[data-room=study]`. Desbloquear: `tdDev.unlockAll()`.
- Paneles: `tdSpot('grimori' | 'gacha' | 'worlds' | …)`. Combate: `tdOpenBattle(id)`, `tdbPlace(slot, id)`,
  `tdbStartWave()`, fotograma a fotograma con `tdb.paused = true; tdbUpdate(0.05)`.
- Acto 2: `td.a2 = {taken:{}, arrived:{}}; tdDev.act2()`, `.tdsp-mh-pick`, `[data-space=go]`, `tdShipSpot('sala:abf')`.
- Demo del grimorio: `tddemo.html?d=<id>&w=<mundo>`.
- `tools/captura.js` se queda en «Qui eres?» (anterior a la nube): usar Playwright directo.

## Ahorrar tokens (importante: se acaban rápido)
- **Un chat por tarea.** Al acabar, chat nuevo con una frase de contexto.
- `js/data/*-art.js` están bloqueados (no leer ni grep): se cambia el generador de `tools/` y se regenera.
- `js/td/battle/` (8 trozos), `js/td/art/` (7) y `td/` (7 CSS) sustituyen a `battle.js`, `art.js` y `td.css`: buscar
  con `grep -n` en la carpeta y leer solo el trozo. `data.js` (137 KB) y `lobby.js` siguen enteros: rangos.
- Pocas capturas y pequeñas; salidas de comandos filtradas (`| head`, `grep`).
- Sonnet o esfuerzo bajo para tareas rutinarias; Opus para diseño y fallos difíciles.
- Sin subagentes salvo que Marc lo pida. Tests completos solo al final.

## Skills
- Del repo (`.claude/skills`): `autoescola-design-system`, `comprobar`, `crear-defensor`, `dibujo-sprites`,
  `nueva-zona`, `publicar`, `frontend-design`, `game-feel`, `game-audio`, `svg-creator`,
  `ux-mobile-responsiveness-audit`, `webapp-testing`.
- Globales en el PC de Marc (instaladas el 07/12, Claude Code): `grill-me`, `web-design-guidelines`, `agent-browser`,
  `performance-optimization`, `save-systems`, `ponytail`, `caveman`, `claude-automation-recommender`, y las de diseño
  (Emil Kowalski, taste, impeccable, web-design-direction…). Herramienta `skillspector` para revisar skills ajenas.
- De claude.ai: `design-skills:*` (accessibility-audit, design-critique, interaction-design…), `web-design-direction`.
- Prueba aparte (no mezclar con el juego): `Projects\prova-game-studios` (Claude Code Game Studios, `/start`).

## Estado (07/12/2026)
- Revisión de diseño (`docs/revisio-disseny.md`, nota 12/20): P1 1-5 hechos; P2 6, 7, 9, 10, 11 hechos; el 8 medido y
  descartado. **Pendiente de decidir:** P2 12-13 (impacto en combate y «Efectes reduïts»). **Pendiente:** P3 14-18.
- Revisión de código, rendimiento y arte (`docs/revisio-codi.md`, 07/12): **P1 1-5 y P2 6-12 hechos** (nube solo si
  cambia, oscuridad del Abisme y LEDs más ligeros, pestaña Matemàtiques, avisos en móvil, combate sin reflows, copias con
  límite, impacto en combate, ojos que brillan en el Abisme, archivos separados). Pendiente: probar en el móvil real,
  publicar y, cuando se retome la autoescola (aparcada), arreglar `node tools/bot.js` (falla con «Cannot access 'tdRoom' before
  initialization», ya antes) y el encuadre de la DGT en móvil. P3 hechos (detalle en `docs/revisio-codi.md`); `tdbFire0`, `tdbHit` y
  `tdbEnemyAbility` se dejaron enteros a propósito.

## Estado a 22/12/2026 (leer primero al retomar)
Rama `main` con commits sin subir (Marc no ha pedido push). Subir publica también la Metròpoli (`TD_METRO_LIVE = true`).

**Hecho:** criaturas Únicas (Granoteta reina para Alba, Tió para los dos), correo con regalo y fechas, sala de Navidad con
campo de pruebas (`docs/estudi.md`, sección del 20/12). Dibujos y gestos en `js/td/art/12-uniques.js`,
`js/td/battle/14-uniques.js`, `td/14-uniques.css`.

**Estilo de dibujo de la Metròpoli:** Marc descartó el detallado («infantil») y el minimalista («han perdido calidad»). Quiere el
neón original y la intención de cada dibujo, con formas precisas y con sentido (`docs/acte2.md`, 22/12). La Granoteta reina y el Tió
también están ya en este estilo. Cara solo en animales y robots.

**Animaciones de la 5ª forma de neón:** cada una con su reposo, su ataque y su habilidad (`td/15-neo.css`, `js/td/battle/15-neo.js`;
explicado en `docs/acte2.md`). Falta que Marc las valore; las formas 3ª y 4ª siguen con las de antes.

**Notas perdidas y zonas de toque (22/12):** 26 easter eggs con lore y cuaderno compartido (`js/td/notes.js`), y toque según el
dibujo en habitación, salas y nave (`js/zones.js`). Ver `docs/estudi.md`, última sección. Falta que Marc valore los textos.

**Evento de Navidad con enemigos y trajes (22/12):** mundo de 24 oleadas (`js/td/nadal-mon.js`) y 2 trajes por personaje
(`js/td/art/16-vestits.js`). Ver `docs/estudi.md`, última sección. Hay que subirlo antes del 6/1.

**Rendimiento (22/12):** ver `docs/estudi.md`, última sección, antes de tocar el dibujo del combate (reglas para no volver al lag).

**Pendiente:**
1. Que Marc dé el visto bueno a la Granoteta reina y al Tió redibujados. El resto de la Metròpoli está **redibujado y aprobado
   por tandas**: legendarias y míticas (`13-metropoli-precisa.js`), Matrículas (`14-metropoli-mh.js`) y las 36 formas de neón
   (`15-neo-precisa.js`). El Falcó se cambió por el Mapache del contenedor (`mapatxe`).
2. (Hecho) La carta de Marc para Alba dice «feliç cum, <3», palabra por palabra. No cambiar el id.
3. (Hecho, 22/12) `save_game` acepta cualquier campo (jsonb, máx. 2 MB) y guarda copia en `saves_history`.
4. (Hecho, 22/12) Subido a la web: Navidad (hasta el 6/1) y la Metròpoli.

Pruebas rápidas: `python tools/proves/galeria.py granreina,tio salida.png 640 2` y `python tools/proves/formes.py crancreial salida.png`.

**24/12 · Esdeveniment de Nadal:** l'equip es tria abans d'entrar, de 10 com a molt (`tdXmasEquip`, localStorage `estudi-nadal-equip-<carrera>`). Les Matrícules evolucionades d'un planeta només ixen si ja has gastat la seua Gemma (`tdXmasGemma`); també al camp de proves.

**24/12 · Dificultat i arreglos (Marc: «són molt fàcils els nivells de la Metròpoli»)**
- `tools/td-real.py` és ara la prova bona: equip com el de la partida de veres (Matrícules Nv. 5 ★1, la que t'emportes a ★3, Tió) i compra ◆5 i ×2. `td-progres.py` no compra ni porta Matrícules: enganya cap avall.
- La vida es toca a `TD_MONS_RAMP` (data.js), per sala i món: puja fins a l'onada 30 i les primeres no canvien. Metròpoli: abans el bot passava els mons 1-5 d'una tirada; ara s'encalla entre la 49 i la 99.
- Danys (`danys.py`): Generador d'aurora 62→46, Trineu 28→21, Cabana 32→25, Manada 14→18, Parallamps 60→75. Terra i Abisme, sense tocar.
- Bessó digital: comptava com la que imitava i se'n podien posar de més; i podia congelar el combat si imitava el Dron depurador. Ascensor espatllat: atordit mentre pujava, es quedava immortal.
- Grimori de la nau: el d'Informàtica és el de Marc i el de Botànica, el d'Alba (amb la partida de cada u), amb pàgina per a les formes evolucionades de les Matrícules triades.

**24/12 · Cerimònies de totes:** `js/td/cerimonia-totes.js` (motor `TD_K` i 80 escenes): les 24 mítiques i 32 Matrícules de la Terra, l'Abisme i la Metròpoli, i les 24 evolucions (12 abissals i 12 de neó, `tdEvo`: parteixen de la fase 3). Les de la Glacera ja en tenien. Pendent que Marc les revise des del mòbil i diga «publica». Propostes per a la mà de l'onada 100 a `tools/proves/ma100/ma.js` (sense triar).

**24/12 · Tipus de la Glacera (triats per Marc):** Generador d'aurora i Dissipador, foc; Floc de Koch, buit; Ieti, físic; Mussol i Linx, ombra; Oracle, llum; Globus i Sonda, elèctric. L'Esperit de la muntanya es queda de gel. Els d'ombra i llum, la mitat de mal a la fitxa.

**24/12 · Velocitat de les animacions:** al combat, tota durada d'animació als CSS va dividida per `--tv` (`calc(0.5s / var(--tv, 1))`), que posa `tdbVSet()` a `#tdb-svg` segons ×1/×2/×4. En una animació nova del combat cal escriure-la així; al codi, `tdbT(fn, ms)` en lloc de setTimeout i `/ tdbV()` a `.animate`. Prova: rev/vel.py.
**24/12 · Món 606:** hp 0,27 (el 706, 0,34), Zero Absolut 1.500 de vida, fred 25 %, fort a l'ombra (abans al gel). Mesurat amb tools/td-real.py.

**24/12 · De visita (Marc a la sala de l'Alba i al revés), només mirar:** `TD_VISITA_OK` (lobby.js) és la llista de botons que SÍ que funcionen de visita; tots els altres s'apaguen sols (`tdVisitaMarca`) i un oient en captura els para. En entrar ja no es toca la partida de qui mira (`cloudVisita`, cloud.js). Prova: rev/visita.py.

**24/12 · Úniques:** la fusió de l'Estrella i el Tió els gasta (`tdFusioFes`, nadal-reis.js; nivell més alt, combats guardats convertits). Escenes de les quatre a cerimonia-totes.js, `tdUniqShow` i la pestanya Úniques del cine. Prova: rev/fus.py.

**24/12 · Armari d'aparença (premi del món 6 de la Glacera, 606 i 706; idea de Marc):** a l'estudiant, dues pestanyes: Equip (efectes) i Aparença (què es veu per espai: com l'equip, res, un artefacte o un vestit). `td.look`, `tdLook()`, `tdLookOpen()` a state.js; `tdLookSideHtml` a lobby.js. Els vestits de Nadal posats bonifiquen encara que no es vegen. Prova: rev/look.py.

**24/12 · Transformacions amb història:** Marc volia que les 24 evolucions contaren el seu lore, com les del gel. Refetes: cada `tdEvo(id, k => …)` és una història (eines noves en `TD_EVO`: `k.A`, `k.dibuix`, `k.nit`, `k.recorre`, `k.traç`, `k.escriu`, `k.noves`). Falta que Marc les veja.
