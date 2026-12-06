## Why

Hoy el texto "DevFest CDMX" ya está formado en cuanto carga la app, así que la charla arranca sin sorpresa. Queremos que el texto **aparezca por un gesto del ponente**: las partículas empiezan dispersas por la pantalla y, cuando el ponente abre la palma de la mano derecha y la cierra en puño, se forma la palabra. Es una apertura con mucho más impacto y, además, deja lista la detección de gestos sobre la que se construirá en vivo el ciclo del gesto ✌️.

## What Changes

- **BREAKING (comportamiento):** al cargar la app, las partículas ya no forman el texto; flotan dispersas por toda la pantalla.
- Nuevo gesto "palma abierta → puño" con la **mano derecha**: al reconocerlo, las partículas viajan a su lugar y se forma "DevFest CDMX". A partir de ahí todo funciona como hoy (viento, regreso suave, animación en reposo).
- La mano izquierda MUST NOT activar el gesto, para evitar formaciones accidentales mientras el ponente gesticula.
- Indicador visual cuando la mano derecha está "lista" (palma abierta reconocida), para que el ponente sepa que ya puede cerrar el puño.
- Nueva tecla `R` para regresar al estado disperso (reiniciar la apertura en ensayos o antes de la charla).
- La detección de manos ahora reporta si cada mano es la derecha o la izquierda de la persona.

Fuera de alcance (Non-goals):
- El gesto ✌️ y su explosión de partículas (se construyen en vivo en el siguiente change).
- Una pista en pantalla que explique el gesto al público (arruinaría la sorpresa).
- Gestos con la mano izquierda o con ambas manos.

## Capabilities

### New Capabilities
- `hand-gestures`: reconocimiento de gestos a partir de las manos detectadas y su conversión en acciones de la app. Empieza con el gesto "palma abierta → puño" de la mano derecha.

### Modified Capabilities
- `particle-constellation`: el estado inicial pasa a ser disperso; el texto se forma con el gesto; la animación en reposo y el regreso suave aplican solo con el texto formado; se agrega la tecla `R` para reiniciar.
- `hand-tracking`: la detección reporta además qué mano es (derecha o izquierda de la persona).

## Impact

- Código: `src/particles.js` (estados disperso/formado), `src/handTracking.js` (lateralidad y landmarks 3D en el contrato de `getHands()`), `src/main.js` (conexión gesto → acción y tecla `R`), `src/preview.js` (indicador de mano lista). Nuevo módulo `src/gestures.js`.
- Sin dependencias nuevas.
