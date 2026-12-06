## 1. Estados de la constelación

- [x] 1.1 En `src/particles.js`, reemplazar `formed` por `mode` (`"scattered" | "formed" | "cleared"`) manteniendo el getter `formed`; ajustar `form()` para que solo aplique desde `"scattered"`; verificar que formar, explotar, `R` y el cambio de tamaño siguen funcionando igual
- [x] 1.2 Agregar `clear(x, y)` y la física del barrido (decisión 2) con `clearForce` y `clearDamping` en `CONFIG`; verificar desde la consola que desde formado y desde disperso la pantalla queda vacía en menos de 2 s, y que `form()` y `explode()` no hacen nada con la pantalla limpia
- [x] 1.3 Verificar que `scatter()` desde la pantalla limpia trae las partículas de regreso dispersas y que `form()` vuelve a formar el texto

## 2. Gesto de la palma izquierda

- [x] 2.1 En `src/gestures.js`, agregar la palma izquierda sostenida con `CONFIG.clearHoldMs`, el evento `"clear"` (una vez por pose), `charging` con el avance y su limpieza en `reset()`; verificar con secuencias simuladas que: izquierda 1 s emite un solo `"clear"`; izquierda 0.5 s no; derecha sostenida no; la mano sale a mitad y no emite; el avance va de 0 a 1; los gestos del puño y la ✌️ siguen pasando

## 3. Conexión e indicador

- [x] 3.1 En `src/preview.js`, dibujar el anillo de avance para las manos en `charging`; verificar visualmente con la imagen de prueba forzando un avance de 0.5
- [x] 3.2 En `src/main.js`, conectar `"clear"` con `constellation.clear()` y pasar `charging` a `drawPalmMarkers`; verificar que no hay números mágicos fuera de `CONFIG`
- [x] 3.3 Actualizar `README.md` con el gesto de la palma izquierda y el nuevo alcance de `R`

## 4. Verificación con la cámara real (ponente)

- [x] 4.1 Sostener la palma izquierda abierta: el anillo se llena en 1 s y la pantalla se limpia; `R` trae las partículas de regreso y palma→puño forma el texto
- [x] 4.2 Abrir y cerrar la palma izquierda rápido (no limpia) y gesticular con ambas manos 30 s (sin limpiezas accidentales)
