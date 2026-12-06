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

  // Detección de manos (recursos locales, sin CDN)
  modelPath: "/models/hand_landmarker.task",
  wasmPath: "/wasm",
  numHands: 2,
  palmSmoothing: 0.5, // 0..1, mayor = sigue la mano más rápido pero tiembla más
};
