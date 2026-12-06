# DevFest CDMX 2026 · Constelación de partículas

Demo web para la charla **"Stop Vibe Coding, Start Spec Coding: Spec-Driven Development with AI Agents and OpenSpec"** (DevFest CDMX 2026).

El texto "DevFest CDMX" está formado por miles de partículas en los colores de Google. La cámara detecta tus manos con el `hand_landmarker` de MediaPipe directamente en el navegador, y tus manos dispersan las partículas como si fueran viento.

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

## Estructura

```
src/
  main.js          arranque, loop de animación y teclas
  handTracking.js  cámara + MediaPipe -> getHands()
  particles.js     creación, física y render de la constelación
  preview.js       vista previa de la cámara y marcadores de la palma
  config.js        constantes para afinar colores, fuerzas y radios
```

## Permisos de cámara en macOS

Si Chrome no puede usar la cámara, actívala en **System Settings → Privacy & Security → Camera**.
