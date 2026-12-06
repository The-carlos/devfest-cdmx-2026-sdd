## Context

El módulo `gestures.js` ya define el patrón *clasificar la pose* + *emitir eventos* (ver el design archivado de `add-fist-to-form-text`, decisión 4), y `main.js` es el único lugar que conecta eventos con acciones de la constelación. Este change es el ciclo que se construye en vivo: debe caber en ese patrón sin reestructurar nada.

## Goals / Non-Goals

**Goals:**
- Agregar la ✌️ como una función de pose más y un evento más, sin tocar la máquina de estados del puño.
- Una explosión que se vea espectacular y se recupere sola con la física que ya existe.

**Non-Goals:**
- Que la ✌️ tenga un indicador propio sobre la palma (el efecto de la explosión ya es la confirmación).
- Explosiones en el estado disperso.

## Decisions

### 1. Pose ✌️ con las mismas reglas 3D
`isPeace(worldLandmarks)`: índice y medio con proporción `> fingerExtendedRatio`, anular y meñique `< fingerFoldedRatio`. El pulgar se ignora (unos lo esconden bajo el anular, otros lo dejan suelto). Reutiliza `fingerRatio()` y los umbrales ya calibrados con la cámara real.
- *Alternativa:* el `GestureRecognizer` de MediaPipe trae "Victory" entrenado, pero obliga a un segundo modelo; se descarta por la misma razón que en el change anterior.

### 2. Disparo por flanco, independiente del gesto del puño
Dentro de `update()`, junto a la máquina del puño y sin modificarla:
- `peaceFrames` cuenta detecciones seguidas en ✌️ de la mano derecha; al llegar a `CONFIG.peaceConfirmFrames` (3) se emite `{ type: "explode", hand }` **una sola vez** (`peaceFired = true`).
- Cuando la mano deja la ✌️ o sale del cuadro, `peaceFrames = 0` y `peaceFired = false`: así mantener la pose no encadena explosiones (spec: "Mantener la ✌️").
- 3 detecciones (≈100 ms) en lugar de 2: al cerrar la mano en puño, el anular y el meñique pueden doblarse un instante antes que el índice y el medio; esa ✌️ transitoria no debe disparar.
- `reset()` (tecla `R`) también limpia este estado.

### 3. La constelación decide si explota
`constellation.explode(x, y)` no hace nada si `formed` es falso, igual que `form()` no hace nada si ya está formado. Así `main.js` solo conecta `"explode"` → `constellation.explode(hand.palm.x, hand.palm.y)`, y la regla "solo con el texto formado" vive junto al estado que la define.

### 4. Explosión como impulso de velocidad
`explode(x, y)` suma a cada partícula una velocidad radial que se aleja del punto:
`velocidad = explosionForce × (0.3 + 0.7 × e^(−d / alcance)) × jitter`, con `alcance` = la mitad del lado corto de la ventana y `jitter` aleatorio en 0.7–1.3.
- El término 0.3 hace que **todas** las partículas se muevan (spec), y el exponencial que las cercanas salgan más rápido. El `jitter` evita que se vea un anillo perfecto.
- No hay estado nuevo: el resorte existente las regresa a su lugar. Con `damping = 0.9` una partícula recorre ≈ 10 × su velocidad inicial antes de frenar; con `explosionForce ≈ 40` las cercanas viajan ≈ 400 px y el regreso cabe en los 4 s de la spec (se mide en la tarea de verificación).
- Una explosión durante el regreso de otra simplemente suma otro impulso (spec: "Explosiones seguidas").
- *Alternativa:* fijar temporalmente un objetivo lejano por partícula y animar la ida y vuelta: más código y un estado más que mantener, sin ganancia visible.

## Risks / Trade-offs

- **[Una ✌️ transitoria al cerrar el puño dispara una explosión]** → 3 detecciones de confirmación; si en el ensayo pasa, subir `peaceConfirmFrames`.
- **[La explosión manda partículas fuera de la pantalla y el regreso tarda más de 4 s]** → `explosionForce` en `CONFIG`; se mide el tiempo de regreso en la verificación.
- **[En vivo, la ✌️ de frente con los dedos juntos se confunde]** → separar los dedos en V; anotarlo en el README.
