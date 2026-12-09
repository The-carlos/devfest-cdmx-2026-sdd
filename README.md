# DevFest CDMX 2026 · Constelación de partículas

Demo web para la charla **"Stop Vibe Coding, Start Spec Coding: Spec-Driven Development with AI Agents and OpenSpec"** (DevFest CDMX 2026).

Miles de partículas en los colores de Google flotan dispersas por la pantalla. La cámara detecta tus manos con el `hand_landmarker` de MediaPipe directamente en el navegador: **abre la palma de tu mano derecha y ciérrala en puño** para que las partículas formen "DevFest CDMX". Después, tus manos dispersan las partículas como si fueran viento y estas regresan a su lugar.

📑 **Slides de la charla:** [docs/slides.pdf](docs/slides.pdf)

## El gesto

1. Muestra tu **mano derecha** a la cámara con la palma completamente abierta (los cinco dedos extendidos). Cuando la app la reconoce, aparece un anillo con los colores de Google sobre tu palma.
2. Antes de 2 segundos, **cierra la mano en puño**: se forma el texto.

La mano izquierda no activa el gesto. Si la app confunde tus manos, cambia `swapHandedness` a `true` en `src/config.js`.

Construido siguiendo el flujo de [OpenSpec](https://github.com/Fission-AI/OpenSpec): las especificaciones viven en `openspec/specs/` y cada cambio (propuesta, diseño y tareas) en `openspec/changes/`.

## Cómo se construyó

Cada funcionalidad es un ciclo de OpenSpec (`propose` → `apply` → `archive`) con tres commits en el historial:

| Ciclo | Change | Cuándo |
|-------|--------|--------|
| Constelación + manos como viento | `add-particle-constellation` | antes de la charla |
| Palma abierta → puño forma el texto | `add-fist-to-form-text` | antes de la charla |
| ✌️ explota la constelación | *en vivo* | en la charla |
| Palma izquierda limpia la pantalla | *en vivo* | en la charla |
| La idea del público | *en vivo* | en la charla |

Los changes terminados están en `openspec/changes/archive/`. Las ramas `rescate/*` guardan el resultado del ensayo de los ciclos en vivo, por si algo falla en el escenario.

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
| `R` | Reiniciar: dispersar las partículas para repetir el gesto |

## Estructura

```
src/
  main.js          arranque, loop de animación y teclas
  handTracking.js  cámara + MediaPipe -> getHands()
  gestures.js      reglas de pose (palma abierta, puño) y máquina de estados del gesto
  particles.js     creación, física y render de la constelación (disperso / formado)
  preview.js       vista previa de la cámara y marcadores de la palma
  config.js        constantes para afinar colores, fuerzas y radios
```

## Permisos de cámara en macOS

Si Chrome no puede usar la cámara, actívala en **System Settings → Privacy & Security → Camera**.
