## Why

Idea del público: poder "borrar el pizarrón". Hoy la constelación solo puede estar dispersa o formada; falta un cierre visual que el ponente controle con la otra mano, y una forma confiable de volver al inicio desde cualquier estado.

## What Changes

- Nuevo gesto con la **mano izquierda**: sostener la palma completamente abierta 1 segundo barre todas las partículas fuera de la pantalla, como viento. Funciona con el texto formado o disperso.
- Mientras la palma izquierda se sostiene, un anillo se llena sobre ella para mostrar el avance; si la mano se cierra antes, no pasa nada.
- Con la pantalla limpia, ningún gesto tiene efecto: la única salida es la tecla `R`.
- La tecla `R` reinicia todo desde cualquier estado (incluida la pantalla limpia): las partículas vuelven dispersas a la pantalla y los gestos regresan a su estado inicial.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `hand-gestures`: se agrega el gesto de la palma izquierda sostenida y su indicador de avance.
- `particle-constellation`: se agrega el barrido de la pantalla; cambian la formación del texto (no aplica con la pantalla limpia) y la tecla `R` (reinicia desde cualquier estado).

## Impact

- `src/gestures.js`: detección de la palma izquierda sostenida, evento `{ type: "clear", hand }` y avance para el indicador.
- `src/particles.js`: estado nuevo "pantalla limpia" y función `clear(x, y)`; `scatter()` también sale de ese estado.
- `src/preview.js`: anillo que se llena sobre la palma izquierda.
- `src/main.js`: conectar el evento `"clear"`.
- `src/config.js`, `README.md`.
- Sin dependencias nuevas.

## Non-Goals

- Que las partículas regresen con un gesto (solo con `R`).
- Barrer solo una parte de la pantalla.
