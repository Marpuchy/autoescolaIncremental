# Revisión de código, rendimiento y arte (07/12/2026)

Sobre `main` (e825541). Solo análisis: no se ha cambiado código. Skills: `performance-optimization` (criterios),
`save-systems`, `/simplify` + `/code-review` (criterios, a mano con `grep -n`), `game-feel`, `dibujo-sprites`,
`svg-creator`, `autoescola-design-system`, `design-critique`, `web-design-guidelines`.

**Cómo se ha medido.** Playwright (Chromium sin GPU, `file://`, perfil Comú, nube simulada). Fotograma = media de
`requestAnimationFrame` durante 4 s; CPU con `Performance.getMetrics` y el perfilador de CDP; «móvil» = 390 px con la
CPU ×4 más lenta. Sin GPU el pintado cuesta más que en un móvil real: **los números sirven para comparar, no como fps
reales**. Las mejoras marcadas «medido» se han probado desactivando la pieza en el navegador; las «estimado», no.

## Estado (07/12, mismo día)
Hechos: **P1 1-5** y **P2 6-12** (para 9 y 10 eligió Marc: ojos y manchas que brillan; destello al recibir daño, golpe
al cristal y muerte de jefe, sin retroceso). Medidas después (mismas pruebas):

| Medida | Antes | Después |
|---|---|---|
| Nube con la partida quieta | 720 POST/hora | 1 al abrir y luego solo si cambia |
| Servidors (mundo 3), 0 distracciones | 24,7 ms · 491 animaciones | 17,2 ms · 167 |
| Abisme con oscuridad, 0 distracciones | 67,8 ms | 32,3 ms |
| Abisme, ~30 distracciones | 70,2 ms | 40–50 ms |
| Lógica, mundo 3 con 34 distracciones | 2,55 ms (móvil 7,56) | 0,91 ms (móvil 4,24) |
| `getBoundingClientRect` en el perfil | 261 ms / 4 s (6,5 %) | 57 ms / 4 s (1,4 %) |
| Pestaña Matemàtiques a 390 px | empieza en x = −72 | x = 30 |

La separación en trozos (punto 12) se comprobó con capturas píxel a píxel antes/después (8 pantallas × 2 anchos: iguales)
y `tools/td-demo-check.py`. Los números de línea de este documento son de antes de separar: `battle.js` es ahora
`js/td/battle/01…08`, `art.js` es `js/td/art/01…07` y `td.css` es `td/1…7`.
P3 (07/12, tarde): 13 hecho (62 reglas CSS y `tdLoanFor` fuera, −7,5 KB; se conservan las clases que se forman con
`+` o `${}`); 15 hecho (contorno de tubo en las 6 criaturas pintadas); 16 hecho (arena con profundidad y luz, portal
sobre roca); 17 hecho solo para la habitación (+43 %; la DGT es de la autoescola, aparcada); 18 hecho (−345 KB al abrir);
14 hecho para `tdbSpecial` (tabla de 30 habilidades, probadas las 40 criaturas con especial); `tdbFire0`, `tdbHit` y
`tdbEnemyAbility` no son una cadena de casos (comparten variables y siguen después de cada bloque): partirlos sería
reescribirlos a mano, con riesgo y sin nada que note el jugador, así que se quedan. 19, en la parte que pesaba: el
portal de la sala mostraba el combate con un `<use>` vivo y la sala con un mundo en marcha gastaba 912 ms de CPU por
segundo (×4); ahora 566 (sin combate, 400). Aparte (ya pasaba antes): `node tools/bot.js` falla con «Cannot access 'tdRoom' before
initialization» al juntar los scripts en Node.

## Notas

| Apartado | Nota | Lo principal |
|---|---|---|
| Optimización | 5/10 | La lógica es barata (0,3–2,5 ms por fotograma); lo caro es **pintar**: la oscuridad del Abisme (luces rehechas cada 50 ms) y 366 LEDs animados. La nube recibe un guardado idéntico cada 5 s. |
| Código | 6/10 | Ordenado por secciones y sin fugas (listeners e intervalos bien), pero 4 archivos enormes, funciones de 140–270 líneas, 63 copias del mismo cálculo de distancia y 37 reinicios de animación con reflow forzado. |
| Arte | 7/10 | Lenguaje propio y coherente en Informàtica y Forestal (tubos de neón con símbolos). Desentonan las criaturas del Abisme rellenas, las distracciones casi negras del Abisme, la Cúpula menos acabada y las escenas pequeñas en móvil. Falta impacto en combate. |

## 1. Optimización

| Escena (1440 salvo indicado) | ms/fotograma | Lógica (`tdbUpdate`) | Pintado JS (`tdbRender`) | Animaciones | Nodos DOM / SVG |
|---|---|---|---|---|---|
| Habitación / DGT / salas | 16,6–17,1 | — | — | 3–71 | 2.000–3.700 |
| Combate mundo 1, normal | 18,3 | 0,29 | 0,25 | 146 | 3.093 / 829 |
| Combate mundo 1, 35 distracciones | 20,5 | 0,83 | 0,37 | 187 | 3.607 / 1.343 |
| Combate mundo 3 (Servidors), 0 distracciones | 24,7 | 0,42 | 0,30 | **491** | 3.769 / 1.505 |
| Combate mundo 3, 34 distracciones | 31,0 | 2,55 | 0,56 | 543 | 4.327 / 2.063 |
| Combate mundo 3, 34 distr., móvil (CPU ×4) | 47,1 | 7,56 | 1,42 | 556 | 4.377 / 2.113 |
| Combate Bosc (101), 27 distracciones | 32,3 | 1,48 | 3,64 | 225 | 4.247 / 1.862 |
| **Abisme (203) con oscuridad, 0 distracciones** | **67,8** | 1,79 | 0,29 | 369 | 3.982 / 877 |
| Abisme, 29 distracciones | 70,2 | 3,23 | 0,57 | 402 | 4.476 / 1.371 |
| Abisme, 33 distracciones, móvil (CPU ×4) | 75,5 | 7,04 | 1,74 | 410 | 4.543 / 1.438 |

Experimentos en el Abisme (ms/fotograma): normal 65 → sin la capa oscura 38 → sin la penumbra 35 → **luces
congeladas 34,5** → sin filtros CSS 60 → máscara recortada al tamaño de la pantalla 68 (no cambia nada). Es decir, el
coste no es la máscara de 10.000 × 10.000 sino que su contenido (`#tdb-lights`) se reescribe con `innerHTML` en cada paso
de la simulación y obliga a repintar las dos capas enmascaradas (51 polilíneas semitransparentes) en cada fotograma.

Mundo 3: pausar todas las animaciones baja de 19,6 a 16,8 ms; 366 de las 491 son `tdb-led` del fondo.

Perfil de CPU (mundo 3, 34 distracciones, 4 s): `getBoundingClientRect` 261 ms (6,5 % del total; desde `tdbFire0`,
`tdbPartGrow` y `tdbThrowFrom`), `tdbUpdate` 25 ms, `fmtNum` 23 ms (en el HUD, cada fotograma), `tdbRender` 15 ms.

Carga: 46 archivos, 2,40 MB (642 KB con gzip, el que usa GitHub Pages); `DOMContentLoaded` 0,21 s (0,61 s con CPU ×4).
Los más pesados: `battle.js` 334 KB, `art.js` 306 KB, `td-abyss-art.js` 222 KB, `td.css` 220 KB, `room-art.js` 211 KB.
Guardado: `tdSave` 0,04 ms (5,4 KB); `save()` 1,2 KB. No hay problema de coste, sí de frecuencia (P1-1).

Sin problemas: listeners (todos en `init*` o en elementos que se borran), `setInterval` (el de la consola dev sale si
está cerrada; el del combate oculto se limpia), números flotantes y almas con tope (60 y 24), el combate deja de pintarse
cuando no se ve (`tdb-away`) y la autoescola se para en la habitación y en las salas.

### Cómo separar los archivos grandes
Son scripts clásicos que comparten el ámbito global: partir un archivo en trozos **manteniendo el orden** es equivalente a
concatenarlos. Hay que poner la misma lista en `index.html` y `tddemo.html` (que hoy carga `data, art, state, battle, demo`).

| Ahora | Propuesta (en este orden) | Líneas actuales |
|---|---|---|
| `js/td/art.js` (306 KB) | `art/base.js` (colores y piezas: `tube`, `glyphText`, `runeBase`…) | 1–70 |
| | `art/criatures.js` (`TD_ART`) | 71–555 |
| | `art/distraccions.js` (Terra, Bosc, Abisme) | 556–957 |
| | `art/estudiant.js` (ajolot, granoteta, gorros, peces equipades) | 958–1335 |
| | `art/pergamins-mh.js` (pergamins, `TD_MH_FORMS`, helpers del Abisme) | 1336–1559 |
| | `art/criatures-2.js` (Forestal i Abisme: `glif`, `FLOR`, `OSO`…) | 1560–2592 |
| `js/td/battle.js` (334 KB) | `battle/obrir.js` (camí, obrir/tancar, mons idle, vista) | 1–306 |
| | `battle/foscor.js` (oscuridad del Abisme) | 307–443 |
| | `battle/fons.js` (fondos de cada mundo, hoy en JS en tiempo de ejecución) | 444–900 |
| | `battle/criatures.js` + `battle/distraccions.js` | 901–1392 |
| | `battle/atacs.js` (`tdbTargets`, `tdbFire0`, proyectiles, `tdbHit`) | 1393–1862 |
| | `battle/rols.js` (marinos, líneas, puentes… ) y `battle/especials.js` (`tdbSpecial`) | 1863–3233 |
| | `battle/bucle.js` (efectos, bucle, onadas, pintar, selector, `initTdBattle`) | 3234–4108 |
| `td.css` (220 KB) | `td/base.css`, `td/sales.css` (lobby, altar, forja, portal, correo), `td/llibres.css` (grimorio y bestiario), `td/combat.css` (`.tdb-*`), `td/criatures.css` (`.tdc-*`), `td/acte2.css` (sistema solar, nave, Abisme) | hoy mezclado: comprobar con capturas antes/después (diferencia de píxeles 0) |

El CSS está intercalado (las reglas de una criatura aparecen en tres zonas), así que reordenarlo puede cambiar qué regla
gana. Hacerlo en dos pasos: primero partir por rangos contiguos (sin riesgo) y después mover reglas con la comparación
de capturas. Ganancia: leer 30–60 KB en lugar de 220–334 KB en cada sesión (tokens); en el juego no cambia nada.

## 2. Código

- **Funciones gigantes**: `tdbSpecial` 269 líneas (`battle.js:2875`), `tdbFire0` 192 (`:1450`), `tdbUpdate` 169 más lo
  que llama (`:3299`), `tdbHit` 139 (`:1723`), `tdbEnemyAbility` 118 (`:3491`), `tdLoad` 129 (`state.js:61`). Casi todas
  son cadenas de `if (d.role === …)`: pasarlas a una tabla `{ rol: función }` las parte sin cambiar el comportamiento.
- **Duplicados**: `Math.hypot(...tdbPos(e).map((v, i) => v - [x, y][i]))` 63 veces (crea 3 arreglos por llamada);
  `(tdb.world.base || tdb.world)` 21; `tdBase(tdb.world.mode) === "forestal"` 4; el patrón «quitar clase → forzar reflow
  → poner clase» 37 veces en `battle.js` (+5 en `lobby.js`, `ship.js`, `fx.js`).
- **Trabajo repetido en cada fotograma**: `tdbHud` (`battle.js:3832`) reescribe 10 textos, hace `querySelectorAll` de las
  cartas (`:3857`) y formatea con `toLocaleString` (crea un `Intl.NumberFormat` en cada llamada, `util.js:16`); `tdbRender`
  crea la lista de proyectiles que giran por cada proyectil (`:3804`); `tdbPortalSeen` hace `querySelector` en cada
  número flotante (`:55`); `tdbPos` busca el tramo del camino recorriéndolo entero (`:22`).
- **Código muerto**: `tdLoanFor` (`state.js:226`) no se usa. En `td.css`, ~120 reglas (~13 KB) con clases que ya no
  aparecen en ningún JS/HTML (`td-gcell*`, `td-detail*`, `tdbook-foe*`, `td-forge-*`, `shb-*`, `tdb-dark-core/mist`…;
  primeras en `td.css:133-242`). Confirmar con capturas antes de borrar.
- **Fallos posibles**:
  - **La nube recibe un guardado cada 5 s aunque nada cambie** (`main.js:51` llama a `save()` cada 5 s y `cloudSaved`,
    `cloud.js:56`, no compara con lo último enviado). Medido con la web publicada simulada y Alba quieta en la habitación:
    5 POST `save_game` idénticos en 30 s = **720 por hora**, y cada uno puede dejar una fila en `saves_history`.
  - **Copias de seguridad locales sin límite**: `…-backup-nuvol-…`, `…-backup-proves-…`, `…-backup-<motivo>-…`
    (`cloud.js:97,128,143`, `save.js:76`, `td/dev.js:80`) nunca se borran. Si llenan los ~5 MB de `localStorage`, los
    guardados fallan **en silencio** (`try {} catch {}` en `save.js:70` y `state.js:56`).
  - El combate oculto avanza con `tdbUpdate`, que también toca el DOM (clases, `innerHTML` de las luces, reinicios de
    animación): la simulación y el dibujo no están separados. No rompe nada, pero gasta en segundo plano.
- **Partidas**: ninguna propuesta cambia claves, ids ni campos guardados.

## 3. Arte

- **Coherencia**: Informàtica y Forestal comparten un lenguaje claro (símbolos hechos de tubo de neón, base de runas,
  brillo del color del campo). En el Abisme conviven dos lenguajes: criaturas de línea (Estrellagraf, Nàutil, Espiral) y
  criaturas **rellenas y casi realistas** (Taurobalena, Tonyines, Balena, Pallasso, Escorpora, Catxalot) que parecen de
  otro juego. La habitación, la DGT y la autoescola son planas y diurnas; las salas, oscuras y mágicas: es un salto
  buscado, pero el ordenador y la mochila de la habitación no anticipan nada de esa magia.
- **Legibilidad**: las distracciones del Abisme (Taca d'oli, Cuc, Marea negra, Calamar, Rap, Cable trencat, Murena) son
  casi negras sobre fondo casi negro, y en la oscuridad aún más; el camino del Abisme apenas se distingue en móvil.
  Las barras de vida de 50 px de dibujo quedan en ~15 px en un móvil.
- **Salas**: la Estació y la sala de Informàtica están muy acabadas; la **Cúpula** se ve menos (suelo plano beige,
  objetos sin sombra de contacto, portal y atril a escalas distintas).
- **Móvil**: en la habitación y la DGT la escena ocupa ~35 % de la pantalla con techo y suelo vacíos (dibujo `meet`
  centrado). Los avisos tapan controles: en la DGT el botón «Tornar a la carretera» (`style.css:1003`) y en las salas la
  tercera fila de botones (`style.css:1060`).
- **Pestaña Matemàtiques cortada**: las pestañas del libro están ancladas a la derecha (`td.css:389`, `:453` en móvil) sin
  límite izquierdo: a 390 px la primera empieza en **x = −72 px** (a 820 px, en 113: bien).
- **Jugo (game-feel)**: sigue pendiente el P2-12 de `revisio-disseny.md`. Al recibir daño una distracción no hay destello
  ni retroceso; al llegar al cristal solo tiembla el estudiante (`battle.js:3374`); hay un único temblor de mapa
  (`battle.js:3188`); no hay hit-stop al morir un jefe. Los números flotantes y las almas sí funcionan bien.

## Lista priorizada

### P1 — Rápido y de mucho efecto
| # | Qué | Dónde | Cuánto mejora | Coste |
|---|---|---|---|---|
| 1 | Enviar a la nube solo si el texto cambió (guardar el último JSON por juego) y no llamar a `save()` de la autoescola mientras está parada | `cloud.js:56-61`, `main.js:51` | 720 → 0 peticiones/hora con la partida quieta (medido); menos filas en `saves_history` | 5 líneas |
| 2 | Luces de la oscuridad: reescribir `#tdb-lights` solo si cambian y como mucho 10 veces/s (hoy, en cada paso de 50 ms) | `battle.js:426-427` (desde `tdbUpdate`, `:3303`) | Abisme 65 → ~35 ms/fotograma (medido congelándolas) | Bajo |
| 3 | Pestaña Matemàtiques: en móvil, `left: 8px` + desplazamiento horizontal o pestañas solo con icono | `td.css:389`, `:453` | Pestaña visible (hoy a −72 px) | 2–3 líneas |
| 4 | LEDs del fondo: animar 3 grupos en lugar de 366 círculos | `battle.js:497, 578, 582, 659, 735` (fondos), `td.css:1111` | 491 → ~128 animaciones; hasta −3 ms/fotograma en Servidors (medido pausando) | Bajo |
| 5 | Avisos en móvil que no tapen el botón de volver ni la última fila | `style.css:1003`, `:1060` | Botones siempre pulsables | Bajo |

### P2 — Merece la pena
| # | Qué | Dónde | Cuánto mejora | Coste |
|---|---|---|---|---|
| 6 | Helper `tdbRestart(el, cls)` con la Web Animations API en lugar de quitar clase + `getBoundingClientRect`; posiciones de salida de proyectiles calculadas con las coordenadas del dibujo | 37 sitios en `battle.js` (p. ej. `:919, 1473, 1691, 2037, 3217`) | −6,5 % de CPU en combate (medido en el perfil); sin tirones al disparar muchas a la vez | Medio, mecánico |
| 7 | Posición de cada distracción calculada una vez por paso (`e.x, e.y`) + `tdbDist(e, x, y)`; tramo del camino recordado | `battle.js:22, 1033`, 63 llamadas | Lógica 2,5 → ~1,2 ms (7,5 → ~4 en móvil) (estimado) | Medio |
| 8 | HUD: escribir solo lo que cambió; `Intl.NumberFormat` guardado | `battle.js:3832-3865`, `util.js:12-16` | ~1 % de CPU (medido: `fmtNum` 23 ms / 4 s) | Bajo |
| 9 | Contraste de las distracciones del Abisme: contorno claro fino u ojos que brillen, también en la oscuridad | `art.js:781-830` (`TD_ABYSS_ENEMY_ART`) | Se leen en móvil | Medio (dibujo) |
| 10 | Impacto: destello blanco de 80 ms al recibir daño, temblor de 3–5 px y destello del cristal al perder vida, hit-stop de 60 ms al morir un jefe; todo con movimiento reducido (P2-12 de `revisio-disseny.md`) | `battle.js` (`tdbHit`, `:3374`, muerte de jefe), `td.css` | Sensación de golpe (hoy casi nula) | Medio; decide Marc |
| 11 | Copias de seguridad: conservar las 5 últimas de cada tipo y avisar si `localStorage` está lleno | `cloud.js:97,128,143`, `save.js:70-76`, `state.js:56` | Evita guardados que fallan sin avisar | Bajo |
| 12 | Separar `battle.js`, `art.js` y `td.css` (tabla de arriba) | `index.html:351-363`, `tddemo.html:30-36` | Lecturas 5–10 veces más pequeñas (tokens) | Medio |

### P3 — Pulido
| # | Qué | Dónde | Cuánto mejora | Coste |
|---|---|---|---|---|
| 13 | Borrar CSS muerto (~120 reglas) y `tdLoanFor` | `td.css:133-242`…, `state.js:226` | −13 KB | Bajo, con capturas |
| 14 | Partir `tdbSpecial`, `tdbFire0`, `tdbHit`, `tdbEnemyAbility` en tablas por rol | `battle.js:2875, 1450, 1723, 3491` | Más fácil de leer y revisar | Medio–alto |
| 15 | Unificar el estilo del Abisme: las criaturas rellenas, con contorno de tubo y brillo como el resto | `art.js` (criaturas del Abisme) | Coherencia | Alto (dibujo); decide Marc |
| 16 | Cúpula: sombras de contacto, textura del suelo y escala del portal | `tools/sala-abisme.js` | Igual de acabada que la Estació | Medio |
| 17 | Habitación y DGT en móvil vertical: encuadre recortado (`slice`) en lugar de `meet` | `js/room.js`, `js/hub.js` | Escena ~35 % → ~60 % de la pantalla | Bajo–medio |
| 18 | Cargar el arte del acto 2 solo al entrar al espacio | `index.html:355, 360` | −343 KB (−62 KB gzip) en la primera carga, si alguien no está en el acto 2 | Medio |
| 19 | Separar simulación y dibujo en `tdbUpdate` (el combate oculto no tocaría el DOM) | `battle.js:3299` | Menos gasto en segundo plano | Alto |

Orden recomendado: P1 1–5 en una tanda (todo pequeño), después 6–8 (rendimiento del combate) y 11; 9, 10, 15 y 16 son
de diseño: proponer y que decida Marc.
