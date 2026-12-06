import { CONFIG } from "./config.js";

// Constelación: el texto "DevFest CDMX" formado por partículas que las manos dispersan como viento.
export async function createConstellation(canvas) {
  const ctx = canvas.getContext("2d");
  const fontSpec = (size) => CONFIG.font.replace("{size}", size);

  // Sin esto el canvas dibujaría con la fuente de respaldo y las partículas formarían otra tipografía.
  await document.fonts.load(fontSpec(100));

  let width = 0;
  let height = 0;
  let count = 0;
  let mode = "scattered"; // "scattered" (al iniciar) | "formed" (texto) | "cleared" (pantalla limpia)
  let clearX = 0; // punto desde donde sopla el viento del barrido
  let clearY = 0;

  // Structure of Arrays: un arreglo tipado por propiedad, sin miles de objetos.
  let x, y, vx, vy, homeX, homeY, color, phase;

  // Dibuja el texto en un canvas oculto y regresa los puntos opacos como [x0, y0, x1, y1, ...].
  function sampleText() {
    const off = document.createElement("canvas");
    off.width = width;
    off.height = height;
    const octx = off.getContext("2d", { willReadFrequently: true });

    octx.font = fontSpec(100);
    const fontSize = (100 * width * CONFIG.textWidthRatio) / octx.measureText(CONFIG.text).width;
    octx.font = fontSpec(Math.min(fontSize, height * 0.45));
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#fff";
    octx.fillText(CONFIG.text, width / 2, height / 2);

    const data = octx.getImageData(0, 0, width, height).data;
    let opaque = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 128) opaque++;
    // Paso fraccionario: así el número de partículas queda cerca del objetivo en cualquier tamaño de ventana.
    const step = Math.max(1, Math.sqrt(opaque / CONFIG.targetParticles));

    const points = [];
    for (let fy = 0; fy < height; fy += step) {
      for (let fx = 0; fx < width; fx += step) {
        const px = Math.round(fx);
        const py = Math.round(fy);
        if (data[(py * width + px) * 4 + 3] > 128) points.push(px, py);
      }
    }
    // Revolver los puntos para que, al reacomodarse, las partículas crucen la pantalla en vez de deslizarse en bloque.
    for (let i = points.length / 2 - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [points[2 * i], points[2 * j]] = [points[2 * j], points[2 * i]];
      [points[2 * i + 1], points[2 * j + 1]] = [points[2 * j + 1], points[2 * i + 1]];
    }
    return points;
  }

  // Recalcula las posiciones en el texto. Las partículas existentes conservan su posición y viajan a su nuevo lugar;
  // las nuevas aparecen en un punto al azar de la pantalla.
  function layout() {
    width = window.innerWidth;
    height = window.innerHeight;
    const points = sampleText();
    const newCount = points.length / 2;

    const prev = { x, y, vx, vy, color, phase, count };
    x = new Float32Array(newCount);
    y = new Float32Array(newCount);
    vx = new Float32Array(newCount);
    vy = new Float32Array(newCount);
    homeX = new Float32Array(newCount);
    homeY = new Float32Array(newCount);
    color = new Uint8Array(newCount);
    phase = new Float32Array(newCount);

    for (let i = 0; i < newCount; i++) {
      homeX[i] = points[2 * i];
      homeY[i] = points[2 * i + 1];
      if (i < prev.count) {
        x[i] = prev.x[i];
        y[i] = prev.y[i];
        vx[i] = prev.vx[i];
        vy[i] = prev.vy[i];
        color[i] = prev.color[i];
        phase[i] = prev.phase[i];
      } else if (mode === "cleared") {
        x[i] = -width; // con la pantalla limpia, las nuevas nacen fuera de la vista
        y[i] = -height;
        color[i] = Math.floor(Math.random() * CONFIG.colors.length);
        phase[i] = Math.random() * Math.PI * 2;
      } else {
        x[i] = Math.random() * width;
        y[i] = Math.random() * height;
        color[i] = Math.floor(Math.random() * CONFIG.colors.length);
        phase[i] = Math.random() * Math.PI * 2;
      }
    }
    count = newCount;
    if (mode === "scattered") spreadAcrossScreen();
  }

  // Da a cada partícula la velocidad justa para deslizarse (con la fricción del estado disperso)
  // hasta un punto al azar de la pantalla.
  function spreadAcrossScreen() {
    const friction = 1 - CONFIG.driftDamping;
    for (let i = 0; i < count; i++) {
      vx[i] = (Math.random() * width - x[i]) * friction;
      vy[i] = (Math.random() * height - y[i]) * friction;
    }
  }

  // Forma el texto: con el resorte activo, cada partícula viaja a su lugar desde donde esté.
  function form() {
    if (mode === "scattered") mode = "formed";
  }

  // Regresa al estado disperso desde cualquier estado; desde la pantalla limpia, regresan volando desde fuera.
  function scatter() {
    mode = "scattered";
    spreadAcrossScreen();
  }

  // Limpia la pantalla: un viento constante desde (x, y) saca a todas las partículas y ya no regresan.
  function clear(cx, cy) {
    if (mode === "cleared") return;
    mode = "cleared";
    clearX = cx;
    clearY = cy;
  }

  // Explota desde (x, y): un empujón de velocidad hacia afuera, mayor cerca del punto. El resorte las regresa solas.
  function explode(cx, cy) {
    if (mode !== "formed") return;
    const reach = Math.min(width, height) / 2;
    for (let i = 0; i < count; i++) {
      const dx = x[i] - cx;
      const dy = y[i] - cy;
      const d = Math.hypot(dx, dy) || 1;
      const jitter = 0.7 + Math.random() * 0.6; // evita que la explosión se vea como un anillo perfecto
      const speed = CONFIG.explosionForce * (0.3 + 0.7 * Math.exp(-d / reach)) * jitter;
      vx[i] += (dx / d) * speed;
      vy[i] += (dy / d) * speed;
    }
  }

  // Un paso de física. Formado: resorte hacia el texto + ruido de reposo.
  // Disperso: deriva lenta y rebote en los bordes. En ambos: repulsión y viento de cada mano.
  // Pantalla limpia: viento constante hacia afuera desde el punto del barrido, sin manos ni bordes.
  function update(hands, time) {
    const { spring, idleNoise, driftForce, handForce, windForce, clearForce } = CONFIG;
    const formed = mode === "formed";
    const cleared = mode === "cleared";
    const damping = formed ? CONFIG.damping : cleared ? CONFIG.clearDamping : CONFIG.driftDamping;
    const radius = Math.min(width, height) * CONFIG.handRadiusRatio;
    const radius2 = radius * radius;

    for (let i = 0; i < count; i++) {
      let fx, fy;
      if (cleared) {
        // Ya fuera de la vista: se quedan quietas junto al borde para que R las traiga de regreso desde ahí.
        const margin = CONFIG.particleSize * 4;
        if (x[i] < -margin || x[i] > width + margin || y[i] < -margin || y[i] > height + margin) continue;
        let dx = x[i] - clearX;
        let dy = y[i] - clearY;
        const d = Math.hypot(dx, dy);
        if (d < 1) {
          dx = Math.cos(phase[i]); // justo en la palma: dirección al azar (fija por partícula)
          dy = Math.sin(phase[i]);
        } else {
          dx /= d;
          dy /= d;
        }
        vx[i] = (vx[i] + dx * clearForce) * damping;
        vy[i] = (vy[i] + dy * clearForce) * damping;
        x[i] += vx[i];
        y[i] += vy[i];
        continue;
      }
      if (formed) {
        fx = (homeX[i] - x[i]) * spring + Math.cos(time * 0.0015 + phase[i]) * idleNoise;
        fy = (homeY[i] - y[i]) * spring + Math.sin(time * 0.0013 + phase[i] * 1.7) * idleNoise;
      } else {
        const angle = phase[i] + time * 0.0004 * (1 + (i % 3)); // cada partícula gira su rumbo a su ritmo
        fx = Math.cos(angle) * driftForce;
        fy = Math.sin(angle) * driftForce;
      }

      for (const { palm } of hands) {
        const dx = x[i] - palm.x;
        const dy = y[i] - palm.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < radius2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const falloff = (1 - d / radius) ** 2; // más fuerte cuanto más cerca de la palma
          fx += (dx / d) * handForce * falloff + palm.vx * windForce * falloff;
          fy += (dy / d) * handForce * falloff + palm.vy * windForce * falloff;
        }
      }

      vx[i] = (vx[i] + fx) * damping;
      vy[i] = (vy[i] + fy) * damping;
      x[i] += vx[i];
      y[i] += vy[i];

      if (!formed) {
        if (x[i] < 0 || x[i] > width) {
          x[i] = Math.min(Math.max(x[i], 0), width);
          vx[i] = -vx[i];
        }
        if (y[i] < 0 || y[i] > height) {
          y[i] = Math.min(Math.max(y[i], 0), height);
          vy[i] = -vy[i];
        }
      }
    }
  }

  // Render agrupado por color (4 cambios de fillStyle por cuadro). El fondo semitransparente deja un rastro sutil.
  function draw() {
    const [r, g, b] = CONFIG.background;
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${CONFIG.trailAlpha})`;
    ctx.fillRect(0, 0, width, height);

    const size = CONFIG.particleSize;
    const half = size / 2;
    for (let c = 0; c < CONFIG.colors.length; c++) {
      ctx.fillStyle = CONFIG.colors[c];
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        if (color[i] === c) ctx.rect(x[i] - half, y[i] - half, size, size);
      }
      ctx.fill();
    }
  }

  layout();

  return {
    layout,
    update,
    draw,
    form,
    scatter,
    explode,
    clear,
    get count() {
      return count;
    },
    get formed() {
      return mode === "formed";
    },
    get mode() {
      return mode;
    },
  };
}
