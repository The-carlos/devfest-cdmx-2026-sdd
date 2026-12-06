## 1. Gesto ✌️

- [x] 1.1 En `src/gestures.js`, agregar `isPeace(worldLandmarks)` reutilizando `fingerRatio()` y los umbrales de `CONFIG`; verificar con la imagen de prueba que las manos abiertas NO se clasifican como ✌️
- [x] 1.2 En `createGestureDetector().update()`, agregar el disparo por flanco de `{ type: "explode", hand }` para la mano derecha con `CONFIG.peaceConfirmFrames`, y limpiarlo en `reset()`; verificar con secuencias simuladas que: ✌️ derecha sostenida emite un solo evento; deshacer y repetir emite otro; ✌️ izquierda no emite; una ✌️ de 2 detecciones no emite; el gesto palma→puño sigue funcionando

## 2. Explosión

- [x] 2.1 En `src/particles.js`, agregar `explode(x, y)` según la decisión 4 del design, sin efecto si el texto no está formado; agregar `explosionForce` a `CONFIG`
- [x] 2.2 Verificar desde la consola: con el texto formado, `explode()` en el centro deja el texto ilegible y en menos de 4 s se vuelve a leer; con las partículas dispersas no cambia nada; dos explosiones seguidas funcionan

## 3. Conexión

- [x] 3.1 En `src/main.js`, conectar el evento `"explode"` con `constellation.explode(hand.palm.x, hand.palm.y)`; verificar que el código no tiene números mágicos fuera de `CONFIG`
- [x] 3.2 Actualizar `README.md` con el gesto ✌️ (con los dedos separados en V)

## 4. Verificación con la cámara real (ponente)

- [x] 4.1 Con el texto formado, hacer ✌️ con la mano derecha; verificar que explota desde la palma y que el texto regresa solo
- [x] 4.2 Mantener la ✌️ unos segundos (una sola explosión), hacer ✌️ con la izquierda (nada) y repetir palma→puño después de `R` (sin explosiones accidentales)
