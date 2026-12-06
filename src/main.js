import "@fontsource/google-sans/latin-700.css";
import { CONFIG } from "./config.js";
import { createConstellation } from "./particles.js";
import { startHandTracking } from "./handTracking.js";
import { createPreview, drawPalmMarkers } from "./preview.js";

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const glow = document.getElementById("glow");
const glowCtx = glow.getContext("2d");
const video = document.getElementById("camera");
const notice = document.getElementById("notice");
const preview = createPreview(document.getElementById("preview"), video, document.getElementById("skeleton"));

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  glow.width = Math.round(window.innerWidth * CONFIG.glowScale);
  glow.height = Math.round(window.innerHeight * CONFIG.glowScale);
}

function showNotice(text) {
  notice.textContent = text;
  notice.hidden = !text;
}

// Teclas del modo presentación: F = pantalla completa, C = vista previa de la cámara.
window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key === "f") {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    request.catch((err) => console.warn("[main] Pantalla completa no disponible:", err));
  } else if (key === "c") {
    preview.toggle();
  }
});

async function main() {
  resizeCanvas();
  const constellation = await createConstellation(canvas);

  window.addEventListener("resize", () => {
    resizeCanvas();
    constellation.layout();
  });

  // Sin cámara, la constelación sigue animada con hands = [].
  let tracker = null;
  showNotice("Cargando detección de manos…");
  startHandTracking(video)
    .then((t) => {
      tracker = t;
      showNotice("");
    })
    .catch((err) => {
      console.warn("[main] Sin detección de manos:", err);
      preview.hide();
      showNotice("📷 Cámara no disponible: la constelación sigue funcionando sin interacción");
    });

  function frame(time) {
    const hands = tracker ? tracker.getHands() : [];
    constellation.update(hands, time);
    constellation.draw();
    drawPalmMarkers(ctx, hands);
    glowCtx.drawImage(canvas, 0, 0, glow.width, glow.height);
    preview.draw(hands);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.__constellation = constellation; // para depurar desde la consola
}

main();
