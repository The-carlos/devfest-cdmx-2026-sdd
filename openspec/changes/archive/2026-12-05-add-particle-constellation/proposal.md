## Why

En la charla "Stop Vibe Coding, Start Spec Coding" del DevFest CDMX 2026 (30 minutos) necesitamos una base visual llamativa sobre la cual construir en vivo dos ciclos de OpenSpec. El demo anterior (FES Aragón) funcionaba con Python + OpenCV y tenía un acabado visual limitado. Esta versión web busca un efecto "wow" en el proyector desde el primer segundo y que cualquier asistente pueda abrirlo en su navegador.

## What Changes

- Nueva aplicación web de una sola pantalla que pide acceso a la cámara y detecta manos en tiempo real con el `hand_landmarker` de MediaPipe ejecutándose en el navegador.
- El texto "DevFest CDMX" se dibuja con miles de partículas en los colores de Google (azul, rojo, amarillo y verde) sobre un fondo oscuro.
- Las manos detectadas actúan como "viento": las partículas cercanas a la mano se dispersan y, cuando la mano se aleja, regresan de forma suave a su lugar en el texto.
- Se dibuja de forma discreta la posición de la mano para que el público entienda qué está detectando la cámara.
- Si no hay cámara o el usuario niega el permiso, la constelación se sigue viendo y aparece un mensaje claro en pantalla.

Fuera de alcance (Non-goals):
- Reconocimiento de gestos específicos (✌️, 👌, etc.); se agregan en changes posteriores durante la charla.
- Deploy a Firebase Hosting u otro servicio.
- Soporte para navegadores móviles más allá de "que funcione si se puede"; el objetivo principal es Chrome de escritorio en la laptop del ponente.

## Capabilities

### New Capabilities
- `hand-tracking`: acceso a la cámara, detección de manos con MediaPipe en el navegador y exposición de la posición de las manos en coordenadas de pantalla.
- `particle-constellation`: render del texto "DevFest CDMX" con partículas, su animación de regreso al lugar y su reacción a las manos como fuerza de dispersión.

### Modified Capabilities
<!-- Ninguna: es el primer change del proyecto. -->

## Impact

- Proyecto nuevo (greenfield): se crea la app web desde cero en la raíz del repo.
- Nuevas dependencias: `vite` (servidor de desarrollo y build), `@mediapipe/tasks-vision` y `@fontsource/google-sans` (tipografía Google Sans empaquetada localmente).
- Asset nuevo: el modelo `hand_landmarker.task` (~8 MB) incluido en el repo para no depender del internet del evento.
- Requiere un navegador con soporte de `getUserMedia` y WebGL/WASM (Chrome reciente).
