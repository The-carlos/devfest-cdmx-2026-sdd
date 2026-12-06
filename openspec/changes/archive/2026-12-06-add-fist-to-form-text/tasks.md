## 1. Lateralidad y landmarks 3D

- [x] 1.1 En `src/handTracking.js`, agregar `handedness` (`"right"` / `"left"`, de la persona) y `worldLandmarks` a cada mano de `getHands()`, con `CONFIG.swapHandedness` para invertir; verificar con la imagen de prueba que la mano derecha de la persona sale `"right"`

## 2. Constelación con estados disperso / formado

- [x] 2.1 En `src/particles.js`, agregar el flag `formed` (falso al iniciar) y la física del estado disperso: deriva suave, rebote en los bordes y repulsión de manos; verificar que al cargar las partículas flotan por toda la pantalla y el texto no se lee
- [x] 2.2 Agregar `form()`; verificar que al llamarlo desde la consola el texto se lee en menos de 3 segundos y que llamarlo otra vez no cambia nada
- [x] 2.3 Agregar `scatter()`; verificar que al llamarlo desde la consola las partículas se dispersan y que `form()` vuelve a formar el texto
- [x] 2.4 Verificar el cambio de tamaño de la ventana en ambos estados: disperso sigue disperso ocupando toda la pantalla; formado se vuelve a formar centrado

## 3. Detección del gesto

- [x] 3.1 Crear `src/gestures.js` con `isOpenPalm(worldLandmarks)` e `isFist(worldLandmarks)` según las reglas del design; verificar con la imagen de prueba que las manos abiertas se clasifican como palma abierta y no como puño
- [x] 3.2 Implementar `createGestureDetector()` con la máquina de estados IDLE → ARMED → "form" solo para la mano derecha, con `update(hands, now)` y `reset()`; verificar con secuencias simuladas que: derecha palma→puño emite "form"; izquierda no; puño sin palma previa no; palma sin puño expira a los 2 s
- [x] 3.3 Agregar a `CONFIG` los umbrales y tiempos del gesto; verificar que el código no tiene números mágicos de gestos fuera de `CONFIG`

## 4. Conexión e indicadores

- [x] 4.1 En `src/main.js`, conectar el evento "form" con `constellation.form()`; verificar con secuencias simuladas que el gesto forma el texto
- [x] 4.2 En `src/preview.js`, dibujar el anillo de colores de Google para las manos armadas; verificar visualmente con la imagen de prueba forzando el estado ARMED
- [x] 4.3 Agregar la tecla `R` (`scatter()` + `gestures.reset()`); verificar que dispersa el texto y que el gesto lo vuelve a formar
- [x] 4.4 Actualizar `README.md` con el gesto y la tecla `R`; verificar que la tabla de teclas y la descripción coinciden con el comportamiento

## 5. Verificación con la cámara real (ponente)

- [x] 5.1 Hacer el gesto con la mano derecha frente a la cámara a ~1 m; verificar que el anillo aparece con la palma abierta y que el texto se forma al cerrar el puño
- [x] 5.2 Hacer el mismo gesto con la mano izquierda; verificar que no pasa nada (si se forma, la lateralidad está invertida: activar `CONFIG.swapHandedness`)
- [x] 5.3 Gesticular con ambas manos como al hablar durante 30 segundos sin hacer el gesto; verificar que el texto no se forma por accidente
