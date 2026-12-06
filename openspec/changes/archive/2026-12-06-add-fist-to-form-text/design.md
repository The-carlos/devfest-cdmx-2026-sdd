## Context

La base (`add-particle-constellation`, archivada) ya tiene la constelación, la física y el contrato `getHands()`. Ver `proposal.md` (Why) para la motivación y `specs/` para los requisitos.

Este change introduce el **primer gesto** del proyecto. El siguiente change (✌️ → explosión) se construirá **en vivo en ~9 minutos** sobre lo que se defina aquí, así que el diseño del módulo de gestos importa más que el gesto en sí: agregar un gesto nuevo debe ser agregar una función pequeña, no reestructurar.

## Goals / Non-Goals

**Goals:**
- Un módulo `gestures.js` con un patrón claro y repetible: *clasificar la pose de una mano* + *máquina de estados que emite eventos*.
- Que `main.js` siga siendo el único lugar donde se conecta "evento de gesto → acción de la constelación".
- Reconocimiento robusto a la rotación de la mano y a la distancia a la cámara.

**Non-Goals:**
- Un sistema genérico de gestos configurables o entrenados con ML (se usan reglas geométricas simples).
- Reconocer gestos con la mano izquierda.

## Decisions

### 1. Lateralidad: etiqueta de MediaPipe sobre el video sin espejo
- `HandLandmarker` regresa `handedness[i][0].categoryName` (`"Left"` / `"Right"`). Como el modelo recibe el video **sin espejo** (el espejo solo se aplica a las coordenadas que entregamos), la etiqueta corresponde a la mano **de la persona**.
- **Verificado** con la imagen de prueba de MediaPipe (`woman_hands.jpg`) en Chrome: la mano derecha de la persona sale `"Right"` (score 0.92) y la izquierda `"Left"` (score 0.95).
- Se expone en el contrato como `handedness: "right" | "left"`. Respaldo: `CONFIG.swapHandedness` (por defecto `false`) invierte la etiqueta si en la cámara del evento saliera al revés, sin tocar el código.

### 2. Clasificación de pose con landmarks 3D del mundo (`worldLandmarks`)
- Se usan los `worldLandmarks` (metros, 3D, centrados en la mano) en lugar de los normalizados: no dependen de la proporción del video ni de la distancia a la cámara, y siguen siendo válidos si la mano está algo girada hacia la cámara.
- Se agregan al contrato de `getHands()` como `worldLandmarks`.
- **Dedo extendido** (índice, medio, anular, meñique): la punta está claramente más lejos de la muñeca que la articulación media → `dist(muñeca, punta) > dist(muñeca, PIP) × 1.10`.
- **Dedo doblado:** `dist(muñeca, punta) < dist(muñeca, PIP)`.
- **Pulgar extendido:** el pulgar está casi recto → `dist(MCP, punta) / (dist(MCP, IP) + dist(IP, punta)) > 0.9`.
- *Calibración durante la implementación* (imagen de prueba de MediaPipe, manos abiertas reales): los dedos extendidos dan proporciones de 1.14–1.30, no ~1.35 como se estimó, así que el umbral bajó de 1.15 a 1.10. La regla original del pulgar (distancia a la base del índice) daba 0.95–1.11 en pulgares extendidos y no separaba los casos; la rectitud del pulgar da 0.93–0.99 en pulgares extendidos y baja al doblarse en la articulación. Los umbrales finales se confirman con la mano del ponente (tareas 5.x).
- **Palma abierta** = los 5 dedos extendidos. **Puño** = los 4 dedos (sin pulgar) doblados; el pulgar se ignora porque cada persona lo cierra distinto.
- **Alternativas:** el `GestureRecognizer` de MediaPipe (trae "Open_Palm" y "Closed_Fist" ya entrenados) — agrega un segundo modelo de ~8 MB y una segunda inferencia por cuadro, y oculta la lógica que justamente queremos que el público vea y extienda en vivo. Reglas sobre landmarks 2D normalizados — se distorsionan con la proporción 16:9 y con la rotación.

### 3. Máquina de estados del gesto (por mano derecha)
```
             palma abierta estable (>= 200 ms)
   IDLE  ----------------------------------->  ARMED  ---- puño (2 cuadros) ---->  emite "form"
    ^                                            |                                     |
    |        pasan 2 s sin puño / se va la mano  |                                     |
    +--------------------------------------------+-------------------------------------+
```
- `ARMED` expira 2 s después del **último** cuadro con la palma abierta (así mantener la palma abierta no hace expirar el gesto).
- La palma debe sostenerse ≥ 200 ms y el puño confirmarse en 2 cuadros seguidos: filtra cuadros sueltos mal clasificados.
- Tiempos y umbrales en `CONFIG` para afinarlos en el ensayo.

### 4. Contrato del módulo de gestos (punto de extensión del ciclo en vivo)
```js
const gestures = createGestureDetector();
// en cada cuadro:
const { events, armedHands } = gestures.update(hands, now);
// events:     [{ type: "form", hand }]   -> main.js decide qué hacer
// armedHands: manos en estado ARMED       -> para el indicador "mano lista"
```
El ciclo ✌️ en vivo solo necesitará: una función `isPeace(worldLandmarks)` y emitir `{ type: "explode", hand }`; luego `main.js` llama a `constellation.explode(...)`.

### 5. Constelación con dos estados: `scattered` y `formed`
- Un solo flag `formed` en `particles.js`; se agregan `form()` y `scatter()`.
- **Disperso:** sin resorte. Cada partícula recibe una fuerza de deriva suave (ruido con fase propia) y un amortiguamiento alto, y **rebota** contra los bordes para quedarse dentro de la pantalla. La repulsión de las manos se aplica igual que en el estado formado (spec: "Manos en el estado disperso").
- **Formado:** exactamente la física actual (resorte + ruido de reposo + manos).
- `form()` solo cambia el flag: el resorte existente ya lleva cada partícula a su lugar desde donde esté (es la misma transición que hoy se ve al cargar). Con `spring = 0.005` el texto es legible en ~1.5 s, dentro de los 3 s de la spec.
- `scatter()` regresa a `formed = false` y da a cada partícula una velocidad aleatoria para que "explote" suavemente hacia la pantalla.
- Al cambiar el tamaño de la ventana se recalculan las posiciones en el texto en ambos estados; en el disperso nadie las usa hasta que se forme.

### 6. Indicador de "mano lista"
- `drawPalmMarkers(ctx, hands, armedHands)`: si la mano está armada, el marcador se dibuja como un anillo de cuatro arcos con los colores de Google, más grande, en lugar del círculo blanco.

### 7. Tecla `R`
- En `main.js`: `constellation.scatter()` y `gestures.reset()` (regresa la máquina a `IDLE` para que un puño ya cerrado no dispare de inmediato).

## Risks / Trade-offs

- **[La lateralidad sale invertida con la cámara/navegador del evento]** → `CONFIG.swapHandedness`; incluido como verificación en las tareas.
- **[Umbrales de dedos fallan con manos pequeñas o en ángulo]** → Umbrales en `CONFIG`; probar en el ensayo con la mano de frente a ~1 m de la cámara, que es la postura del escenario.
- **[Un puño se detecta como palma con dedos a medio cerrar y viceversa]** → La histéresis (umbral de "extendido" 1.10× vs. "doblado" 1.0×) deja una zona muerta donde la mano no es ni palma ni puño.
- **[El estado disperso con rebote se ve "encerrado"]** → Ajustable en el ensayo; alternativa: que las partículas den la vuelta por el borde opuesto. No cambia la spec.
