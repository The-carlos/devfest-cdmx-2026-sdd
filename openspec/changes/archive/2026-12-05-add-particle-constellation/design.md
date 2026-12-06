## Context

Proyecto greenfield: el repo solo contiene la configuración de OpenSpec. Ver `proposal.md` (Why) para la motivación y `specs/` para los requisitos.

Restricciones que moldean el diseño:
- El código lo va a ver el público en vivo y los siguientes changes (gesto ✌️ y la idea del público) se construyen encima en ~9 minutos cada uno. El código debe ser **fácil de leer y de extender**, más que ingenioso.
- Debe funcionar **sin internet** en el evento (red de 1,500 personas).
- Plataforma objetivo: Chrome de escritorio en macOS (laptop del ponente) conectada a un proyector.

## Goals / Non-Goals

**Goals:**
- Una arquitectura con un punto de extensión claro para gestos: el módulo de detección entrega datos de manos y el de partículas expone acciones, de modo que un change futuro pueda conectar "gesto → efecto" sin reescribir nada.
- 60 fps como meta (30 fps como mínimo según la spec) con ~6,000–8,000 partículas.

**Non-Goals:**
- Pruebas automatizadas de la parte visual; la validación es manual con los escenarios de las specs.
- Abstracciones genéricas (motor de partículas reutilizable, sistema de plugins).

## Decisions

### 1. Vite + JavaScript vanilla (ES modules), sin framework
- **Por qué:** cero boilerplate que distraiga al público; recarga en caliente al guardar, ideal para el demo en vivo; `npm run dev` sirve en `localhost`, que el navegador trata como contexto seguro (requisito de `getUserMedia`).
- **Alternativas:** React (agrega conceptos que no aportan al demo); HTML plano sin build (complica servir el WASM de MediaPipe y no tiene recarga en caliente).
- **Versiones fijadas:** `vite@8.3.8`, `@mediapipe/tasks-vision@1.2.3` y `@fontsource/google-sans@5.3.2`, versiones estables con al menos dos semanas de publicadas (se evitan las release candidates y la 8.4.0 recién salida).

### 2. Canvas 2D para las partículas (no WebGL)
- **Por qué:** el código es mucho más legible para el público y para el agente en los ciclos en vivo. Con ~8,000 partículas dibujadas como rectángulos pequeños, **agrupadas por color** (4 cambios de `fillStyle` por cuadro, no 8,000), Canvas 2D alcanza 60 fps.
- **Brillo:** las partículas se dibujan con su color exacto (`source-over`) sobre un rastro sutil (fondo semitransparente en cada cuadro). El efecto de neón viene de una segunda capa `#glow`: una copia de la escena a 1/4 de resolución, desenfocada con CSS (`blur` + `contrast` para dejar el fondo en negro) y sumada encima con `mix-blend-mode: screen`.
  - *Ajuste durante la implementación:* la idea original era dibujar con `lighter`, pero combinado con el rastro cada partícula se sumaba sobre su propio residuo y los colores se saturaban hacia blanco, perdiendo los colores de Google.
- **Alternativas:** WebGL/Three.js (más rendimiento, pero mucho más código y una dependencia grande). Queda como plan B si no se alcanzan los 30 fps (ver Risks).

### 3. Datos de partículas en arreglos tipados (Structure of Arrays)
- `Float32Array` para `x, y, vx, vy, homeX, homeY` y `Uint8Array` para el índice de color.
- **Por qué:** evita crear miles de objetos y la presión del recolector de basura, que provoca tirones en la animación.

### 4. Formar el texto muestreando un canvas fuera de pantalla
- Se dibuja "DevFest CDMX" en un canvas oculto del tamaño de la ventana, se lee con `getImageData` y se toma un punto cada N píxeles donde el texto es opaco. Cada punto es la posición "home" de una partícula. N es **fraccionario** y se calcula a partir del área opaca, para que el número de partículas quede cerca del objetivo en cualquier tamaño de ventana (con N entero, a 1100 px de ancho salían ~9,800 partículas).
- Al cambiar el tamaño de la ventana se recalculan las posiciones home y las partículas viajan hacia ellas (cumple el escenario de cambio de tamaño con una transición bonita en vez de un salto).

### 5. Física: resorte + amortiguamiento + repulsión + ruido
Por partícula, en cada cuadro:
```
fuerza = resorte hacia home            (regreso suave)
       + repulsión de cada palma        (si distancia < radio, ~ (1 - d/radio)^2)
       + empuje por velocidad de la mano (el "viento": la mano rápida empuja más)
       + ruido pequeño                   (animación en reposo)
v = (v + fuerza) * amortiguamiento
```
- Constantes en un solo objeto `CONFIG` al inicio del módulo, para afinarlas en vivo si hace falta.

### 6. Detección con `HandLandmarker` en modo VIDEO
- `numHands: 2`, `runningMode: "VIDEO"`, delegado `GPU` con respaldo a `CPU` si falla la inicialización.
- `detectForVideo` se llama dentro del mismo `requestAnimationFrame` del render, solo cuando el video tiene un cuadro nuevo.
- **Centro de la palma:** promedio de los landmarks 0, 5, 9, 13 y 17 (muñeca y bases de los dedos), más estable que un solo punto.
- **Espejo:** `x_pantalla = (1 - x_normalizado) * ancho`.
- **Mapeo a pantalla:** las coordenadas normalizadas se estiran a toda la ventana, aunque la proporción del video sea distinta. Así la mano alcanza todas las esquinas del texto con movimientos cómodos.
- **Suavizado:** promedio exponencial de la posición de la palma para quitar el temblor; de ahí también se obtiene la velocidad de la mano.

### 7. Recursos servidos localmente (offline)
- El modelo `hand_landmarker.task` vive en `public/models/` y **se versiona en el repo**.
- Los archivos WASM de `@mediapipe/tasks-vision` se copian de `node_modules` a `public/wasm/` con un script `postinstall`, y `FilesetResolver` apunta a esa ruta local (no al CDN).

### 8. Estructura de módulos y contrato entre ellos
```
src/
  main.js            arranque, loop de animación, teclas (F, C)
  handTracking.js    cámara + HandLandmarker -> getHands()
  particles.js       creación, física y render de la constelación
  preview.js         vista previa de la cámara con el esqueleto + marcadores de la palma
  style.css          capas, vista previa y aviso
  config.js          constantes (colores, texto, radios, fuerzas)
```
Contrato de `getHands()`, el punto de extensión para los gestos de los siguientes changes:
```
[{ palm: { x, y, vx, vy },   // pantalla, en espejo y suavizado
   landmarks: [{ x, y, z }]  // 21 puntos normalizados, en espejo
}]
```
El loop principal hace `particles.update(hands)` y `particles.draw()`. Un change futuro de gestos solo agrega un módulo que lea `hands` y llame a una nueva acción de `particles` (por ejemplo, `explode(x, y)`).

### 9. Errores de cámara
- Si `getUserMedia` falla (permiso negado o sin dispositivo), se muestra un aviso superpuesto y el loop sigue corriendo con `hands = []`, así la constelación mantiene su animación en reposo.

### 10. Tipografía: Google Sans empaquetada localmente
- El texto usa **Google Sans** en peso 700 (el más grueso disponible), la tipografía de la marca de Google, publicada bajo licencia OFL.
- Se instala con `@fontsource/google-sans` y se importa solo el subconjunto `latin-700`; Vite la empaqueta junto con la app, así que no depende de Google Fonts en tiempo de ejecución (cumple el requisito offline).
- El muestreo del texto espera a `document.fonts.load('700 1em "Google Sans"')` antes de dibujar en el canvas oculto; si no, el canvas usaría la fuente de respaldo y las partículas formarían otra tipografía.
- **Alternativas:** Google Sans Flex (variable, más pesada de cargar y sin beneficio visible aquí); una fuente del sistema (rompe la identidad visual del evento).

### 11. Vista previa de la cámara visible por defecto
- Se muestra en la esquina inferior derecha, en espejo, con bordes redondeados y el esqueleto de la mano encima. Ver al ponente refuerza la relación "mi mano → las partículas" para el público.

## Risks / Trade-offs

- **[Canvas 2D no llega a 30 fps en el proyector a 1080p]** → Reducir el número de partículas con `CONFIG`; si no basta, migrar el render a WebGL manteniendo intacto el contrato de `particles` (la spec no cambia).
- **[El delegado GPU de MediaPipe falla en el equipo del evento]** → Respaldo automático a CPU; ensayar en la misma laptop y con el mismo navegador del evento.
- **[Iluminación del escenario afecta la detección]** → Probar con luz baja; el indicador de la mano y la vista previa ayudan a diagnosticar en vivo.
- **[Mapeo estirado distorsiona la relación mano↔pantalla]** → Es intencional para alcanzar todo el texto; si se siente raro en el ensayo, cambiar a mapeo "cover" sin tocar la spec.
- **[El modelo de ~8 MB aumenta el tamaño del repo]** → Aceptable a cambio de no depender del internet del evento.
