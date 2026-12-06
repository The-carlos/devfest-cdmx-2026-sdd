// Constantes del demo. Afinar aquí, no dentro de los módulos.
export const CONFIG = {
  // Texto y estilo
  text: "DevFest CDMX",
  font: '700 {size}px "Google Sans"',
  textWidthRatio: 0.86, // el texto ocupa este porcentaje del ancho de la ventana
  colors: ["#4285F4", "#EA4335", "#FBBC05", "#34A853"], // azul, rojo, amarillo, verde
  background: [11, 13, 18], // rgb, igual que --bg en style.css

  // Partículas
  targetParticles: 7000,
  particleSize: 2.2,
  trailAlpha: 0.3, // opacidad del fondo pintado en cada cuadro (menor = rastro más largo)
  glowScale: 0.25, // resolución de la capa de brillo respecto a la ventana

  // Física (unidades por cuadro a ~60 fps)
  spring: 0.005, // fuerza del resorte hacia la posición en el texto
  damping: 0.9, // fricción: la velocidad se multiplica por esto en cada cuadro
  idleNoise: 0.008, // movimiento sutil en reposo
  handRadiusRatio: 0.15, // radio de influencia de la mano, relativo al lado corto de la ventana
  handForce: 3, // empuje hacia afuera desde la palma
  windForce: 0.15, // empuje extra según la velocidad de la mano

  // Estado disperso (antes de formar el texto)
  driftForce: 0.04, // empuje de la deriva lenta
  driftDamping: 0.95, // fricción del estado disperso

  // Pantalla limpia (barrido con la palma izquierda)
  clearForce: 0.8, // aceleración del viento que saca a las partículas
  clearDamping: 0.97, // fricción del barrido (velocidad límite = clearForce * damping / (1 - damping))

  // Gestos (reglas sobre landmarks 3D, ver gestures.js)
  swapHandedness: false, // true si la cámara reporta la mano derecha como izquierda
  fingerExtendedRatio: 1.1, // punta/PIP respecto a la muñeca por encima de esto = dedo extendido (mano abierta real: 1.14–1.30)
  fingerFoldedRatio: 1.0, // por debajo de esto = dedo doblado
  thumbStraightness: 0.9, // pulgar extendido si está casi recto (1 = recto)
  palmHoldMs: 200, // tiempo que la palma debe sostenerse abierta para "armar" el gesto
  armedTimeoutMs: 2000, // tiempo para cerrar el puño después de abrir la palma
  fistConfirmFrames: 2, // detecciones seguidas con puño para confirmar
  peaceConfirmFrames: 3, // detecciones seguidas con ✌️ para explotar (filtra la ✌️ fugaz al cerrar el puño)
  clearHoldMs: 1000, // tiempo que la palma izquierda debe sostenerse abierta para limpiar la pantalla
  explosionForce: 40, // velocidad inicial de las partículas más cercanas a la palma al explotar

  // Detección de manos (recursos locales, sin CDN)
  modelPath: "/models/hand_landmarker.task",
  wasmPath: "/wasm",
  numHands: 2,
  palmSmoothing: 0.5, // 0..1, mayor = sigue la mano más rápido pero tiembla más
};
