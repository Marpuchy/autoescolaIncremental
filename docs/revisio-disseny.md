# Revisión de diseño y animación (02/12/2026)

Hecha con las skills `impeccable` (audit + critique), `emil-design-eng` / `review-animations` y `game-feel`, sobre la
versión de `main` (c9e8959). Pruebas: capturas a 1440 y 390 px de la habitación, la sala de estudio, el altar, el
grimorio, el portal, la estantería y un combate; medidas de botones en el navegador; recuento en `style.css` y `td.css`.
No incluye la autoescola (la partida de pruebas de Marc no la tiene).

## Nota (impeccable audit)

| Dimensión | Nota | Lo principal |
|---|---|---|
| Accesibilidad | 2/4 | Botones del combate de 23–30 px en móvil; textos de 9–11 px; `prefers-reduced-motion` casi ausente en la autoescola |
| Rendimiento | 2/4 | ~200 animaciones a la vez en combate; 21 animaciones infinitas de `filter: drop-shadow`; barras que animan `width` |
| Tokens y tema | 2/4 | 269 colores sueltos en `td.css` y 99 en `style.css`; las rarezas y elementos se repiten a mano |
| Responsive | 3/4 | Nada desborda en horizontal a 390; avisos que tapan pestañas y cabecera; portal muy largo en móvil |
| Coherencia | 3/4 | Mundo propio y reconocible (SVG a mano, salas dibujadas); se rompe en la tipografía y los iconos del HUD |
| **Total** | **12/20** | Aceptable: buena base, hace falta un repaso de accesibilidad, rendimiento y animación |

## Lo que funciona (mantener)
- El arte: salas, criaturas y estudiante dibujados en SVG con un estilo propio y coherente; no parece una plantilla.
- Todo cabe a 390 px sin scroll horizontal; en móvil las salas pasan a una rejilla de botones grandes.
- El grimorio como libro (índice, pestañas por campo, demo del combate real) y el altar están muy logrados.
- Hay `focus-visible` en el índice y los lomos, y 48 reglas de movimiento reducido en el juego de estudio.

## P1 — Arreglar primero
> Hechos el 02/12: 1, 2 y 3 (botones a 42 px con puntero táctil, avisos abajo en el centro, hover solo con ratón),
> 4 (con movimiento reducido, `js/util.js` para todos los bucles infinitos y `style.css` cambia temblores, empujones,
> números que suben y apariciones por cambios de opacidad) y 5 (30 tamaños de letra subidos a 0,75 rem).

1. **Botones del combate demasiado pequeños en móvil** (`js/td/battle.js` HUD, `td.css`). Medidos a 390 px:
   📖 y 📊 31×23, 🚪 31×23, ⛶ 24×23, «▶ ×1 ⏩ ×2» 111×29, «▶ Començar» 112×30. Por debajo de 44 px (y algunos
   rozando el mínimo WCAG de 24). Subirlos a 40–44 px de alto en la media query de móvil. → `/impeccable adapt`
2. **Los avisos tapan la interfaz** (`#toasts`, `style.css:306`). Arriba en el centro, encima de la cabecera, de las
   pestañas del grimorio y del HUD del combate (se ve en todas las capturas de móvil). En móvil, abajo y por encima de
   la rejilla de botones; en escritorio, debajo de la cabecera; menos tiempo en pantalla. → `/impeccable layout`
3. **Hover sin filtrar en táctil** (`td.css:587` lomos, `:688` libros, `:1466` registro, `:1653`/`:1683` planetas y
   nave; `style.css:433` ayuda de la L). En el móvil se quedan levantados tras tocar. Meterlos en
   `@media (hover: hover) and (pointer: fine)` (dejando `:focus-visible` fuera). → `/impeccable harden`
4. **Movimiento reducido incompleto**: `style.css` tiene una sola regla (la autoescola: temblores, números, rebotes no
   la respetan) y en `td.css` hay 299 animaciones infinitas para 48 reglas. Política: con `reduce`, quitar movimiento y
   bucles decorativos pero mantener opacidad/color (que se sigan viendo daño, curas y estados). → `/impeccable animate`
5. **Texto por debajo del mínimo del sistema (0,75 rem)**: 15 sitios entre 0,6 y 0,68 rem — etiqueta EQUIP
   (`td.css:241`), etiqueta de jefe (`:256`), huecos del artefacto (`:267`), pasos del libro (`:561`), lomos de la
   estantería (`:592`, `:593`, `:603`), nombre del hueco del inventario (`:615`). → `/impeccable typeset`

## P2 — Animación (criterios de Emil Kowalski)
> Hechos el 07/12: 6, 7, 9, 10 y 11 (tokens `--ease-out`/`--ease-in-out`/`--ease-spring`, barras con `scaleX`,
> pulsar botones a 0,97, pasar página en 0,35 s e interrumpible). El 8 se midió (33 ms por fotograma con y sin los
> brillos en bucle): no compensa, se queda como está.
6. **`ease-in` en salidas de interfaz**: muerte de distracción `td-die 0.4s ease-in` (`td.css:310`), libro sacado de
   la estantería `td-take` (`:589`), raíces que vuelven (`:813`), onda del reloj (`:969`). Cambiar a ease-out fuerte
   `cubic-bezier(0.23, 1, 0.32, 1)` y ≤ 250 ms. Se quedan con `ease-in` las caídas con gravedad (`tdb-fall`, gotas):
   ahí es físico.
7. **Barras que animan `width`**: progreso del libro 0,4 s (`td.css:557`), barra de estadísticas (`:1628`), vida en la
   autoescola (`style.css:339`, se actualiza muchísimo), progreso de mejoras (`:394`). Pasar a `transform: scaleX()`
   con `transform-origin: left`.
8. **Brillos con `filter: drop-shadow` en bucle**: 21 keyframes (p. ej. `td-hum`, `td-torus`, `td-hint`, que usan
   muchas criaturas y las Matrículas nuevas). Repintan cada fotograma y en móvil pesan con ~200 animaciones en
   combate. Sustituir por una capa de brillo ya difuminada que solo cambia `opacity`.
9. **Curvas por defecto**: 411 keyframes y solo 36 `cubic-bezier`. Definir tokens (`--ease-out`, `--ease-in-out`,
   `--ease-spring`) y usarlos en paneles, botones y aparición de ventanas; el `ease` por defecto queda blando.
10. **Pasar página del grimorio** (0,6 s, se hace decenas de veces): bajarlo a ~0,35 s y que se pueda interrumpir
    (un toque rápido salta al final). Ya dio un fallo (la hoja vieja se quedaba encima).
11. **Aparición desde `scale(0)`**: `ifx-spine` (`td.css:2073`) → empezar en 0,6 + opacidad. Los `td-regrow`
    (piezas que vuelven a crecer en las criaturas) sí tienen sentido desde 0: es crecer de verdad.

## P2 — Sensación de juego (game-feel)
12. **El combate de estudio casi no tiene impacto**: no hay temblor ni pausa de impacto (una sola referencia en
    `battle.js`). Propuesta mínima y con medida: temblor corto (3–5 px, 120 ms) cuando una distracción llega al
    cristal, pausa de 50–70 ms y temblor al morir un jefe, destello del cristal al perder vida. Siempre desactivable
    con movimiento reducido.
13. **Demasiado a la vez**: ~200 animaciones simultáneas en combate más las decoraciones de las criaturas. Un ajuste
    «Efectes reduïts» (sin bucles decorativos ni partículas) ayudaría a los móviles flojos.

## P3 — Pulido visual (impeccable critique)
14. **Tipografía**: todo en `system-ui`, con monoespaciada en las páginas de Programación (`td.css:400`) y Georgia en
    el lore. Para los títulos (salas, libro, altar) una fuente con carácter, alojada en el propio repo (woff2, sin
    servicios externos), daría mucha personalidad.
15. **Colores sin tokens**: definir variables para las superficies, la tinta, el acento, las rarezas (común → Matrícula)
    y los elementos, y sustituir los valores repetidos. Facilita futuras pieles y temas.
16. **Iconos del HUD con emoji** (📖 📊 🚪 ⛶): cada sistema los dibuja distinto. El sistema de diseño los acepta como
    identidad, pero en los controles del combate convendría SVG propios, más legibles y del mismo trazo.
17. **Salas en escritorio**: los puntos (altar, grimorio, portal…) no tienen nombre hasta pasar el ratón. Una
    etiqueta discreta o una pista la primera vez.
18. **Portal en móvil**: lista muy larga. Plegar los mundos terminados o mostrar primero el siguiente que toca.

## Orden recomendado
1. P1 1–3 (botones, avisos y hover): rápido y se nota mucho en el móvil.
2. P1 4–5 (movimiento reducido y textos).
3. P2 6–11 (animaciones: curvas, barras, brillos, página).
4. P2 12–13 (impacto del combate): proponer y que decida el usuario.
5. P3 según apetezca; al final, `/impeccable polish` y volver a pasar `/impeccable audit`.
