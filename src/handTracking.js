import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";
import { CONFIG } from "./config.js";

// Muñeca y bases de los dedos: su promedio es un centro de palma más estable que un solo punto.
const PALM_LANDMARKS = [0, 5, 9, 13, 17];
const FRAME_MS = 1000 / 60;

// Enciende la cámara y la detección de manos. Lanza un error si no hay cámara o se niega el permiso.
export async function startHandTracking(video) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { width: 1280, height: 720, facingMode: "user" },
    audio: false,
  });
  video.srcObject = stream;
  await video.play();

  const fileset = await FilesetResolver.forVisionTasks(CONFIG.wasmPath);
  const createLandmarker = (delegate) =>
    HandLandmarker.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: CONFIG.modelPath, delegate },
      runningMode: "VIDEO",
      numHands: CONFIG.numHands,
    });

  let landmarker;
  try {
    landmarker = await createLandmarker("GPU");
  } catch (err) {
    console.warn("[handTracking] GPU no disponible, usando CPU:", err);
    landmarker = await createLandmarker("CPU");
  }

  let hands = [];
  let lastVideoTime = -1;
  let lastDetection = 0;

  // Convierte un resultado crudo de MediaPipe al contrato de getHands(): en espejo, en pantalla y suavizado.
  function toHands(result, now) {
    const dt = Math.max(now - lastDetection, 1);
    const next = result.landmarks.map((raw, i) => {
      const landmarks = raw.map(({ x, y, z }) => ({ x: 1 - x, y, z }));
      let px = 0;
      let py = 0;
      for (const i of PALM_LANDMARKS) {
        px += landmarks[i].x;
        py += landmarks[i].y;
      }
      const target = {
        x: (px / PALM_LANDMARKS.length) * window.innerWidth,
        y: (py / PALM_LANDMARKS.length) * window.innerHeight,
      };

      // Suavizado contra la misma mano del cuadro anterior (la más cercana), si existe.
      const prev = nearest(hands, target);
      const k = CONFIG.palmSmoothing;
      const x = prev ? prev.palm.x + (target.x - prev.palm.x) * k : target.x;
      const y = prev ? prev.palm.y + (target.y - prev.palm.y) * k : target.y;
      // Velocidad en píxeles por cuadro (a 60 fps), la unidad que usa la física de las partículas.
      const vx = prev ? ((x - prev.palm.x) / dt) * FRAME_MS : 0;
      const vy = prev ? ((y - prev.palm.y) / dt) * FRAME_MS : 0;

      // El modelo recibe el video sin espejo, así que la etiqueta es la mano de la persona.
      let handedness = result.handedness[i][0].categoryName.toLowerCase();
      if (CONFIG.swapHandedness) handedness = handedness === "right" ? "left" : "right";

      return { palm: { x, y, vx, vy }, landmarks, worldLandmarks: result.worldLandmarks[i], handedness };
    });
    lastDetection = now;
    return next;
  }

  // Regresa las manos detectadas. Solo corre el modelo cuando la cámara entregó un cuadro nuevo.
  function getHands() {
    if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {
      lastVideoTime = video.currentTime;
      const now = performance.now();
      hands = toHands(landmarker.detectForVideo(video, now), now);
    }
    return hands;
  }

  return { getHands };
}

function nearest(hands, point) {
  let best = null;
  let bestD = Infinity;
  for (const hand of hands) {
    const d = Math.hypot(hand.palm.x - point.x, hand.palm.y - point.y);
    if (d < bestD) {
      bestD = d;
      best = hand;
    }
  }
  return best;
}
