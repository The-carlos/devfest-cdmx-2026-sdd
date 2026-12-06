## 1. Setup del proyecto

- [x] 1.1 Crear `package.json` con `vite@8.3.8`, `@mediapipe/tasks-vision@1.2.3` y `@fontsource/google-sans@5.3.2` fijados, scripts `dev` y `build`; verificar que `npm install` termina sin errores
- [x] 1.2 Agregar script `postinstall` que copie los archivos WASM de `@mediapipe/tasks-vision` a `public/wasm/`; verificar que existen tras `npm install`
- [x] 1.3 Descargar `hand_landmarker.task` a `public/models/` y versionarlo; verificar que el archivo existe y pesa ~8 MB
- [x] 1.4 Crear `index.html`, `src/main.js` y `src/config.js` con fondo oscuro a pantalla completa; agregar `.gitignore` (`node_modules`, `dist`, `public/wasm`); verificar que `npm run dev` abre una página negra sin errores en consola

## 2. Constelación de partículas

- [x] 2.1 En `src/particles.js`, esperar a que cargue Google Sans 700 y muestrear el texto "DevFest CDMX" desde un canvas fuera de pantalla y crear las partículas en arreglos tipados con los 4 colores de Google; verificar que el texto se ve legible y que el número de partículas queda en el rango 6,000–8,000
- [x] 2.2 Implementar el render agrupado por color con brillo (`lighter`) y rastro sutil; verificar visualmente el efecto neón
- [x] 2.3 Implementar la física de resorte + amortiguamiento + ruido de reposo; verificar que las partículas oscilan sin perder la legibilidad del texto
- [x] 2.4 Recalcular posiciones home al cambiar el tamaño de la ventana; verificar que al redimensionar el texto se vuelve a formar centrado con una transición suave
- [x] 2.5 Agregar la repulsión por palma y el empuje por velocidad de la mano, recibiendo `hands` desde el loop; verificar con una palma simulada (posición del mouse, temporal) que las partículas se dispersan y regresan en menos de 3 segundos

## 3. Detección de manos

- [x] 3.1 En `src/handTracking.js`, pedir la cámara e inicializar `HandLandmarker` (modo VIDEO, 2 manos, GPU con respaldo a CPU) cargando modelo y WASM desde rutas locales; verificar en la pestaña Network que nada se descarga de dominios externos
- [x] 3.2 Implementar `getHands()` con centro de palma, espejo, suavizado y velocidad según el contrato del design; verificar que mover la mano a la derecha mueve la posición reportada a la derecha
- [x] 3.3 Manejar permiso negado o ausencia de cámara con un aviso en pantalla; verificar bloqueando la cámara en Chrome que aparece el aviso y la constelación sigue animada
- [x] 3.4 Conectar `getHands()` al loop principal en lugar de la palma simulada con mouse; verificar que una y dos manos dispersan las partículas de forma independiente

## 4. Indicadores y modo presentación

- [x] 4.1 Dibujar un indicador sutil en la posición de cada palma sobre la constelación; verificar que sigue a la mano
- [x] 4.2 En `src/preview.js`, mostrar la vista previa de la cámara en espejo con el esqueleto de la mano, visible por defecto en la esquina inferior derecha y alternable con la tecla `C`; verificar que aparece al iniciar y que `C` la oculta y la vuelve a mostrar
- [x] 4.3 Alternar pantalla completa con la tecla `F`; verificar que entra y sale de pantalla completa

## 5. Verificación final

- [x] 5.1 Medir los FPS a pantalla completa en 1080p con una mano interactuando; verificar que se mantienen ≥ 30 fps (ajustar `CONFIG` si no)
- [x] 5.2 Desconectar el wifi, recargar la app desde `npm run dev` y verificar que la detección de manos sigue funcionando
- [x] 5.3 Escribir `README.md` con instalación, ejecución y teclas; verificar siguiendo los pasos desde un clon limpio
