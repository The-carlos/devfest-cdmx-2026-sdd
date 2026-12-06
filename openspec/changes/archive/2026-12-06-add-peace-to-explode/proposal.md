## Why

Una vez formado el texto, la única interacción es empujar partículas con la palma. Falta un momento "wow" que el ponente pueda disparar a voluntad durante la charla: un gesto que haga explotar la constelación y la vuelva a armar. Es además el ciclo de OpenSpec que se construye en vivo, así que debe ser un cambio pequeño sobre el módulo de gestos existente.

## What Changes

- Nuevo gesto ✌️ (paz) con la mano derecha: índice y medio extendidos, anular y meñique doblados.
- Al reconocerlo con el texto formado, las partículas explotan hacia afuera desde la posición de la palma y después regresan solas a formar el texto.
- Con las partículas dispersas, el gesto no hace nada.
- Mantener la ✌️ no dispara explosiones en cadena: hay que deshacer la pose para volver a explotar.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `hand-gestures`: se agrega el gesto ✌️ de la mano derecha que dispara la explosión.
- `particle-constellation`: se agrega la explosión desde un punto y el regreso del texto después de ella.

## Impact

- `src/gestures.js`: nueva función `isPeace()` y evento `{ type: "explode", hand }`.
- `src/particles.js`: nueva función `explode(x, y)`.
- `src/main.js`: conectar el evento `"explode"` con `constellation.explode()`.
- `src/config.js`: constantes de la explosión y del gesto.
- `README.md`: documentar el gesto.
- Sin dependencias nuevas.
