## Context

La constelación tiene dos estados (`formed` verdadero o falso) y `gestures.js` ya emite eventos por mano (`"form"`, `"explode"`, ambos de la derecha). Este change agrega el primer gesto de la **mano izquierda** y un **tercer estado**, por eso es el más grande de los ciclos en vivo. Ver `proposal.md` para el alcance acordado con el público.

## Goals / Non-Goals

**Goals:**
- Reutilizar `isOpenPalm()` (ya calibrada con la cámara real) para la mano izquierda.
- Que el barrido use la misma física de partículas, sin animaciones aparte.

**Non-Goals:**
- Un indicador distinto para cada gesto: el anillo de avance reutiliza el estilo del anillo de "mano lista".

## Decisions

### 1. Tres estados con un solo campo `mode`
`particles.js` cambia el flag `formed` por `mode: "scattered" | "formed" | "cleared"`. El getter `formed` se mantiene (`mode === "formed"`) para no tocar a quien ya lo usa.
- `form()`: solo pasa de `"scattered"` a `"formed"` (spec: no aplica con la pantalla limpia).
- `explode()`: sigue exigiendo `"formed"`, así que con la pantalla limpia no hace nada sin cambios.
- `clear(x, y)`: desde `"scattered"` o `"formed"` pasa a `"cleared"`.
- `scatter()` (tecla `R`): desde cualquier estado pasa a `"scattered"`; la deriva existente (`spreadAcrossScreen()`) trae a cada partícula a un punto al azar de la pantalla, así que desde la pantalla limpia **regresan volando desde los bordes**.
- *Alternativa:* un segundo flag `cleared` junto a `formed` — permite combinaciones inválidas (`formed && cleared`).

### 2. Barrido: viento constante hacia afuera
En el modo `"cleared"`, cada cuadro cada partícula recibe una aceleración `CONFIG.clearForce` en la dirección que la aleja del punto donde estaba la palma (guardado al llamar `clear()`), con fricción baja (`CONFIG.clearDamping`) y sin rebote en los bordes. Una fuerza constante —en lugar de un solo empujón como la explosión— garantiza que **todas** salgan, incluso las lejanas a la palma.
- La partícula que está justo en la palma toma una dirección al azar.
- Las partículas fuera de la pantalla se siguen moviendo pero no importa; con 7000 partículas el costo es el mismo que hoy.
- Con `clearDamping = 0.97`, la velocidad límite es ≈ 32 × `clearForce` px/cuadro. *Calibración durante la implementación:* con `clearForce = 0.6` (≈ 20 px/cuadro) la pantalla tardó **1.78 s** en vaciarse desde el texto formado — el cálculo inicial (≈ 1.6 s) no contaba la aceleración desde velocidad cero —, demasiado cerca de los 2 s de la spec; se subió a `0.8`.
- Las partículas que ya salieron de la vista se congelan junto al borde: si siguieran volando, al presionar `R` minutos después regresarían desde miles de píxeles y entrarían de golpe.
- Las manos no empujan en este modo (no hay nada que empujar en pantalla).

### 3. Palma izquierda sostenida en `gestures.js`
En `update()`, en paralelo a lo que ya existe y con el mismo estilo de la ✌️:
- `leftOpenSince`: momento en que la palma izquierda empezó a estar abierta; se borra cuando deja de estarlo o la mano sale.
- Al llegar a `CONFIG.clearHoldMs` (1000) se emite `{ type: "clear", hand }` una sola vez (`clearFired`), hasta que la palma se cierre (spec: "Mantener la palma después de limpiar").
- El resultado agrega `charging: [{ hand, progress }]` con `progress` de 0 a 1 para el indicador.
- `reset()` también limpia este estado.

### 4. Indicador de avance
`drawPalmMarkers(ctx, hands, armedHands, charging)`: para una mano en `charging`, se dibuja el círculo normal más un arco de los colores de Google que crece de 0 a 360° según `progress`. Reutiliza el radio y el grosor del anillo de "mano lista".

### 5. Tecla `R`
Ya llama a `constellation.scatter()` + `gestures.reset()`; con la decisión 1 eso basta para salir de la pantalla limpia. `main.js` solo agrega el evento `"clear"` → `constellation.clear(hand.palm.x, hand.palm.y)` y pasa `charging` al indicador.

## Risks / Trade-offs

- **[Al gesticular, la palma izquierda abierta 1 s limpia la pantalla por accidente]** → el anillo de avance avisa antes de que pase, y `R` lo deshace; `clearHoldMs` en `CONFIG`.
- **[La palma izquierda abierta también empuja partículas mientras se sostiene]** → aceptable y hasta se ve bien: el barrido "empieza" desde ahí.
- **[El regreso con `R` desde los bordes tarda o se ve raro]** → la misma deriva del reinicio actual; si no convence, colocar las partículas al azar dentro de la pantalla al instante (no cambia la spec).
