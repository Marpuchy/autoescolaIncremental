---
name: arquitectura-jocs
description: Usar al escribir o cambiar la lógica de un juego (criaturas, armas, enemigos, efectos, oleadas, estados, eventos) para elegir el patrón adecuado y no acumular condiciones ni código repetido.
---

# Arquitectura de juegos

Un juego no se programa como una web: tiene un bucle, muchas entidades vivas y contenido que no para de crecer.
Meta: **añadir contenido = añadir una ficha y, si acaso, una función nueva; nunca tocar el motor.**

Referencia: *Game Programming Patterns*, de Robert Nystrom (gratis en gameprogrammingpatterns.com).

## Antes de escribir
1. Busca si ya existe un registro o un sistema para eso. Úsalo; no hagas otro al lado.
2. Elige con la tabla. Si dudas entre dos, el más simple.
3. ¿Habrá más de 2 cosas de este tipo? Contrato + registro. ¿Solo una? Una función normal.

## Qué patrón usar
| Problema | Patrón | En JavaScript sin clases |
|---|---|---|
| Muchos tipos que hacen «lo mismo a su manera» (armas, criaturas) | Interfaz / Strategy (`IWeapon`) | Un contrato escrito (`@typedef`) y objetos que lo cumplen |
| Muchos tipos que solo cambian en números | Type Object (ficha de datos) | Un objeto por tipo en `data.js` |
| Elegir comportamiento según el tipo | Registro | `ROLS[d.role]?.dispara?.(t, e)`, nunca otro `if (role === …)` |
| Crear entidades siempre completas | Factory | Una sola función `creaX(id, opcions)`; nadie más monta el objeto a mano |
| Fases que no pueden darse a la vez | Máquina de estados | Un campo `estat` y una tabla de transiciones, no varios booleanos |
| Fases dentro de fases | Estados jerárquicos | Subestado propio; no multiplicar combinaciones |
| Volver a lo de antes (pausa, menú) | Pila de estados | `push` / `pop` |
| IA que decide entre varias acciones con prioridad | Árbol de comportamiento | Solo si la máquina de estados se queda corta |
| Efectos que se combinan (quemar + frenar + marcar) | Componentes | Lista de efectos, cada uno con `aplica`, `tick`, `acaba` |
| Avisar a otros de algo (muerte, fin de oleada) | Observer (eventos) | `emet("mort", {e, t})`; quien escucha se apunta |
| Muchos objetos que nacen y mueren (balas, números) | Object Pool | Reutilizar nodos; **solo si se ha medido** que hace falta |
| Muchas búsquedas «quién hay cerca» | Partición espacial | Igual: medir antes |

## Reglas
- **Contrato con opcionales claros.** Todo lo que no se implementa tiene un valor por defecto en un solo sitio.
- **Simular y pintar, separados.** La lógica cambia datos; el pintado los lee. Así los bots de balance van sin pantalla.
- **Tiempo de juego, no de reloj.** Todo avanza con `dt`, para que ×2, ×4 y la pausa funcionen solos.
- **Los eventos no lanzan bucles.** Un oyente no debe emitir el mismo evento; pasa los datos en el aviso, no una
  referencia a algo que puede haber muerto. Quien se apunta, se desapunta al cerrar.
- **Los ids son del guardado.** Refactorizar no cambia ids, campos guardados ni claves.
- **Las clases no son obligatorias.** En JS basta un objeto con las funciones del contrato.
- **No pasarse.** Una abstracción sin segundo uso es código de más. No meter ECS, inyección de dependencias ni
  fábricas de fábricas. Un `if` suelto está bien; el décimo `if` sobre el mismo campo, no.

## Refactorizar lo que ya funciona
1. Mide antes: mismo bot, misma semilla o perfil, y guarda los números.
2. Mueve **un grupo cada vez** sin cambiar comportamiento. Nada de rediseñar y mover a la vez.
3. Pasa las mismas pruebas y compara daño, oleadas y fps. Si algo cambia, es un fallo hasta demostrar lo contrario.
4. Un commit por grupo, para poder volver atrás.
5. Regla del que pasa: si tocas un rol que está en la cadena de `if`, muévelo al registro en ese cambio.
   Un refactor grande se propone antes al usuario.

## En Autoescola Incremental (`js/td/`)
Ya hay piezas buenas: úsalas.
- **Fichas:** `TD_DEFENDERS`, `TD_ENEMIES`, `TD_WORLDS` en `data.js`.
- **Contrato de roles (`TD_ROLS`, `battle/05b-contracte.js`):** `tdRols({ nom: { dispara, colp, estat, despres… } })` o `tdRolsTir`.
  Todo rol nuevo va aquí; `tdbFire0` y `tdbHit` no se tocan.
- **Estado del combate (`battle/00-estat.js`):** `tdb.estat` solo cambia con `tdbPassa`; `tdb.over`, `tdb.waveRunning`… se leen, no se escriben.
  Un combate nuevo solo se crea con `tdbNou` (fábrica).
- **Pruebas de refactor (antes y después):** `tools/proves/petjada.py` (688 combates, con todos los mundos) y `tools/proves/onades.py` (62 recorridos: ganar, perder, salir, recargar).
- **Registro de especiales:** `TD_SPECIAL_FX`. **De estructuras:** `TD_STRUCTS` (`match` + `html`).
- **Tiempo:** `tdbT(fn, ms)` y `tdb.later`, no `setTimeout`.

- **Sistemas (`battle/07b-sistemes.js`):** toda mecánica de un mundo o cosa que «pasa sola» es una entrada de `tdbSistema`
  (`quan`, `tick`, `velocitat`, `enemic`, `onada`, `mort`). `tdbUpdate` no se toca.

Deuda conocida (26/12/2026). No la aumentes:
- `tdbEnemyAbility` y `tdbSpeedMult` (`battle/08-bucle.js`): las habilidades de los enemigos antiguos son una lista de `if (d.camp)`.
  Las nuevas van en la parte `enemic` / `velocitat` de su sistema.
- Quedan consultas de rol sueltas en el pintado y las estructuras (`05-atacs.js`, `06-rols.js`, `08-bucle.js`).

## Al terminar
- [ ] ¿El contenido nuevo se ha añadido sin tocar el motor?
- [ ] ¿Ningún `if` nuevo por id o por rol en el bucle, el disparo o el impacto?
- [ ] ¿Funciona a ×1 y a ×4, y al guardar y recargar a mitad?
