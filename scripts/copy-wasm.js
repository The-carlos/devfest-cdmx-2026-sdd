// Copia los archivos WASM de MediaPipe a public/wasm para servirlos localmente (sin CDN).
import { cpSync, existsSync } from "node:fs";

const src = "node_modules/@mediapipe/tasks-vision/wasm";
const dest = "public/wasm";

if (!existsSync(src)) {
  console.error(`[copy-wasm] No se encontró ${src}`);
  process.exit(1);
}
cpSync(src, dest, { recursive: true });
console.log(`[copy-wasm] WASM copiado a ${dest}`);
