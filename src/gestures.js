import { CONFIG } from "./config.js";

// Reglas geométricas sobre worldLandmarks (metros, 3D): no dependen de la distancia a la cámara.
const WRIST = 0;
const FINGERS = [
  [8, 6], // índice: [punta, articulación media (PIP)]
  [12, 10], // medio
  [16, 14], // anular
  [20, 18], // meñique
];
const THUMB_MCP = 2;
const THUMB_IP = 3;
const THUMB_TIP = 4;

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

// > 1 cuando la punta está más lejos de la muñeca que la articulación media (dedo estirado).
const fingerRatio = (lm, [tip, pip]) => dist(lm[WRIST], lm[tip]) / dist(lm[WRIST], lm[pip]);

// Rectitud del pulgar: 1 = completamente recto; baja cuando se dobla en la articulación (IP).
const thumbStraightness = (lm) =>
  dist(lm[THUMB_MCP], lm[THUMB_TIP]) / (dist(lm[THUMB_MCP], lm[THUMB_IP]) + dist(lm[THUMB_IP], lm[THUMB_TIP]));

// Palma completamente abierta: los cinco dedos extendidos.
export function isOpenPalm(lm) {
  const fingersOpen = FINGERS.every((finger) => fingerRatio(lm, finger) > CONFIG.fingerExtendedRatio);
  const thumbOpen = thumbStraightness(lm) > CONFIG.thumbStraightness;
  return fingersOpen && thumbOpen;
}

// Puño: los cuatro dedos doblados (el pulgar se ignora, cada persona lo cierra distinto).
export function isFist(lm) {
  return FINGERS.every((finger) => fingerRatio(lm, finger) < CONFIG.fingerFoldedRatio);
}

// ✌️: índice y medio extendidos, anular y meñique doblados (el pulgar se ignora).
export function isPeace(lm) {
  const [index, middle, ring, pinky] = FINGERS.map((finger) => fingerRatio(lm, finger));
  const up = (ratio) => ratio > CONFIG.fingerExtendedRatio;
  const down = (ratio) => ratio < CONFIG.fingerFoldedRatio;
  return up(index) && up(middle) && down(ring) && down(pinky);
}

// Máquina de estados del gesto "palma abierta -> puño" con la mano derecha:
//   idle --(palma abierta sostenida)--> armed --(puño confirmado)--> emite "form"
//   armed --(2 s sin palma abierta o se va la mano)--> idle
// En paralelo, la ✌️ de la mano derecha emite "explode" una sola vez por pose (disparo por flanco).
export function createGestureDetector() {
  let state = "idle";
  let openSince = null;
  let lastOpen = 0;
  let fistFrames = 0;
  let peaceFrames = 0;
  let peaceFired = false;
  let lastHands = null;
  let lastResult = { events: [], armedHands: [] };

  function reset() {
    state = "idle";
    openSince = null;
    fistFrames = 0;
    peaceFrames = 0;
    peaceFired = false;
  }

  // Llamar en cada cuadro. Solo evalúa cuando hay una detección nueva (getHands() cambia de arreglo).
  function update(hands, now) {
    if (hands === lastHands) return { events: [], armedHands: lastResult.armedHands };
    lastHands = hands;

    const events = [];
    const right = hands.find((hand) => hand.handedness === "right");

    if (!right) {
      reset();
    } else if (state === "idle") {
      if (isOpenPalm(right.worldLandmarks)) {
        openSince ??= now;
        if (now - openSince >= CONFIG.palmHoldMs) {
          state = "armed";
          lastOpen = now;
        }
      } else {
        openSince = null;
      }
    } else if (state === "armed") {
      if (isOpenPalm(right.worldLandmarks)) lastOpen = now;
      if (isFist(right.worldLandmarks)) {
        fistFrames++;
        if (fistFrames >= CONFIG.fistConfirmFrames) {
          events.push({ type: "form", hand: right });
          reset();
        }
      } else {
        fistFrames = 0;
        if (now - lastOpen > CONFIG.armedTimeoutMs) reset();
      }
    }

    if (right && isPeace(right.worldLandmarks)) {
      peaceFrames++;
      if (peaceFrames >= CONFIG.peaceConfirmFrames && !peaceFired) {
        events.push({ type: "explode", hand: right });
        peaceFired = true;
      }
    } else {
      peaceFrames = 0;
      peaceFired = false;
    }

    lastResult = { events, armedHands: state === "armed" ? [right] : [] };
    return lastResult;
  }

  return { update, reset };
}
