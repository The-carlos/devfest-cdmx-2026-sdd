# DevFest CDMX 2026 · Constelación de partículas

Demo web para la charla **"Stop Vibe Coding, Start Spec Coding: Spec-Driven Development with AI Agents and OpenSpec"** (DevFest CDMX 2026).

Miles de partículas en los colores de Google flotan dispersas por la pantalla. La cámara detecta tus manos con el `hand_landmarker` de MediaPipe directamente en el navegador: **abre la palma de tu mano derecha y ciérrala en puño** para que las partículas formen "DevFest CDMX". Después, tus manos dispersan las partículas como si fueran viento y estas regresan a su lugar.

## El gesto

1. Muestra tu **mano derecha** a la cámara con la palma completamente abierta (los cinco dedos extendidos). Cuando la app la reconoce, aparece un anillo con los colores de Google sobre tu palma.
2. Antes de 2 segundos, **cierra la mano en puño**: se forma el texto.

Con el texto formado, haz **✌️ con la mano derecha** (índice y medio separados en V, los demás dedos doblados) y las partículas explotan desde tu palma; en un par de segundos el texto se vuelve a armar solo. Para explotar otra vez, deshaz la ✌️ y repítela.

Para **limpiar la pantalla**, sostén la **palma izquierda** completamente abierta: un anillo de colores se llena sobre ella y, al completarse (1 segundo), el viento barre todas las partículas fuera de la pantalla. Si cierras la mano antes, no pasa nada. Con la pantalla limpia los demás gestos no hacen nada: presiona `R` para empezar de nuevo.

Los gestos de formar y explotar son solo de la mano derecha. Si la app confunde tus manos, cambia `swapHandedness` a `true` en `src/config.js`.

Construido siguiendo el flujo de [OpenSpec](https://github.com/Fission-AI/OpenSpec): las especificaciones viven en `openspec/specs/` y cada cambio (propuesta, diseño y tareas) en `openspec/changes/`.

## Requisitos

- Node.js 20 o superior
- Chrome de escritorio reciente
- Una cámara web

## Instalación

```bash
npm install
```

`npm install` también copia los archivos WASM de MediaPipe a `public/wasm/`. El modelo `hand_landmarker.task` ya viene en `public/models/`, así que **la app funciona sin internet** una vez instalada.

## Ejecución

```bash
npm run dev
```

Abre http://localhost:5173 y acepta el permiso de cámara.

## Teclas

| Tecla | Acción |
|-------|--------|
| `F` | Entrar / salir de pantalla completa |
| `C` | Mostrar / ocultar la vista previa de la cámara |
| `R` | Reiniciar desde cualquier estado (incluida la pantalla limpia): partículas dispersas, listas para repetir los gestos |

## Estructura

```
src/
  main.js          arranque, loop de animación y teclas
  handTracking.js  cámara + MediaPipe -> getHands()
  gestures.js      reglas de pose (palma abierta, puño, ✌️) y eventos de los gestos (ambas manos)
  particles.js     creación, física y render de la constelación (disperso / formado / limpio)
  preview.js       vista previa de la cámara y marcadores de la palma
  config.js        constantes para afinar colores, fuerzas y radios
```

## Permisos de cámara en macOS

Si Chrome no puede usar la cámara, actívala en **System Settings → Privacy & Security → Camera**.
