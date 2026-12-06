import { CONFIG } from "./config.js";

// Esqueleto de la mano por dedo, cada dedo con un color de Google.
const FINGERS = [
  [0, 1, 2, 3, 4], // pulgar
  [0, 5, 6, 7, 8], // índice
  [9, 10, 11, 12], // medio
  [13, 14, 15, 16], // anular
  [0, 17, 18, 19, 20], // meñique
];
const PALM = [5, 9, 13, 17];

// Vista previa de la cámara (esquina inferior derecha) con el esqueleto dibujado encima.
export function createPreview(container, video, canvas) {
  const ctx = canvas.getContext("2d");

  function draw(hands) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(w * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // El video usa object-fit: cover; se replica ese recorte para que el esqueleto quede sobre la mano.
    const vw = video.videoWidth || 16;
    const vh = video.videoHeight || 9;
    const scale = Math.max(w / vw, h / vh);
    const ox = (w - vw * scale) / 2;
    const oy = (h - vh * scale) / 2;
    const toBox = (p) => [ox + p.x * vw * scale, oy + p.y * vh * scale];

    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const { landmarks } of hands) {
      FINGERS.forEach((finger, f) => {
        ctx.strokeStyle = CONFIG.colors[f % CONFIG.colors.length];
        ctx.beginPath();
        finger.forEach((i, n) => ctx[n ? "lineTo" : "moveTo"](...toBox(landmarks[i])));
        ctx.stroke();
      });
      ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
      ctx.beginPath();
      PALM.forEach((i, n) => ctx[n ? "lineTo" : "moveTo"](...toBox(landmarks[i])));
      ctx.stroke();
      ctx.fillStyle = "#fff";
      for (const p of landmarks) {
        const [x, y] = toBox(p);
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  return {
    draw,
    toggle: () => container.classList.toggle("hidden"),
    hide: () => container.classList.add("hidden"),
  };
}

// Indicador sutil de cada palma sobre la constelación, para que el público vea qué detecta la cámara.
// Las manos "armadas" (palma abierta reconocida, esperando el puño) llevan un anillo giratorio con los colores de Google.
export function drawPalmMarkers(ctx, hands, armedHands = [], charging = []) {
  for (const hand of hands) {
    const { palm } = hand;
    if (armedHands.includes(hand)) {
      drawArmedRing(ctx, palm);
      continue;
    }
    ctx.beginPath();
    ctx.arc(palm.x, palm.y, 22, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.stroke();

    const charge = charging.find((c) => c.hand === hand);
    if (charge) drawProgressRing(ctx, palm, charge.progress);
  }
}

// Anillo que se llena en sentido horario desde arriba; cada cuarto con un color de Google.
function drawProgressRing(ctx, palm, progress) {
  const radius = 34;
  const quarter = Math.PI / 2;
  const top = -quarter;
  const end = top + progress * Math.PI * 2;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  CONFIG.colors.forEach((color, i) => {
    const start = top + i * quarter;
    if (start >= end) return;
    ctx.beginPath();
    ctx.arc(palm.x, palm.y, radius, start, Math.min(start + quarter, end));
    ctx.strokeStyle = color;
    ctx.stroke();
  });
}

function drawArmedRing(ctx, palm) {
  const radius = 34;
  const rotation = performance.now() * 0.004;
  const quarter = Math.PI / 2;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  CONFIG.colors.forEach((color, i) => {
    const start = rotation + i * quarter + 0.12;
    ctx.beginPath();
    ctx.arc(palm.x, palm.y, radius, start, start + quarter - 0.24);
    ctx.strokeStyle = color;
    ctx.stroke();
  });
}
