import "@fontsource/google-sans/latin-700.css";
import { CONFIG } from "./config.js";
import { createConstellation } from "./particles.js";
import { startHandTracking } from "./handTracking.js";
import { createGestureDetector } from "./gestures.js";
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

async function main() {
  resizeCanvas();
  const constellation = await createConstellation(canvas);
  const gestures = createGestureDetector();

  window.addEventListener("resize", () => {
    resizeCanvas();
    constellation.layout();
  });

  // Teclas del modo presentación: F = pantalla completa, C = vista previa de la cámara, R = reiniciar (desde cualquier estado).
  window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if (key === "f") {
      const request = document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen();
      request.catch((err) => console.warn("[main] Pantalla completa no disponible:", err));
    } else if (key === "c") {
      preview.toggle();
    } else if (key === "r") {
      constellation.scatter();
      gestures.reset();
    }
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

    // Gestos -> acciones de la constelación.
    const { events, armedHands, charging } = gestures.update(hands, time);
    for (const event of events) {
      if (event.type === "form") constellation.form();
      if (event.type === "explode") constellation.explode(event.hand.palm.x, event.hand.palm.y);
      if (event.type === "clear") constellation.clear(event.hand.palm.x, event.hand.palm.y);
    }

    constellation.update(hands, time);
    constellation.draw();
    drawPalmMarkers(ctx, hands, armedHands, charging);
    glowCtx.drawImage(canvas, 0, 0, glow.width, glow.height);
    preview.draw(hands);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.__app = { constellation, gestures, getHands: () => (tracker ? tracker.getHands() : []) }; // para depurar desde la consola
}

main();
