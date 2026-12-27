import * as THREE from "three";

export interface ScreenRenderer {
  texture: THREE.CanvasTexture;
  draw: (time: number, chapterProgress: number, isDark: boolean) => void;
  dispose: () => void;
}

/**
 * Generates an animated Dynamic AMOLED 2X canvas texture inspired by
 * flagship Galaxy wave graphics — updates at ~24fps to stay effortless on GPU.
 */
export function createScreenRenderer(): ScreenRenderer {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const draw = (time: number, progress: number, isDark: boolean) => {
    const t = time * 0.45;
    const p = Math.max(0, Math.min(1, progress));

    // Deep AMOLED obsidian backdrop
    const bg = ctx.createLinearGradient(0, 0, width, height);
    if (isDark) {
      bg.addColorStop(0, "#040714");
      bg.addColorStop(0.5, "#08122b");
      bg.addColorStop(1, "#05060f");
    } else {
      bg.addColorStop(0, "#0a1026");
      bg.addColorStop(0.5, "#11224a");
      bg.addColorStop(1, "#0c1430");
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Sweeping luminous aurora ribbons
    const ribShift = Math.sin(t * 0.8 + p * 3.1) * 60;
    const rad1 = ctx.createRadialGradient(
      width * (0.28 + Math.sin(t * 0.5) * 0.08),
      height * (0.68 + Math.cos(t * 0.4) * 0.06),
      20,
      width * 0.36,
      height * 0.55,
      width * 0.62
    );
    rad1.addColorStop(0, "rgba(56, 214, 245, 0.85)");
    rad1.addColorStop(0.32, "rgba(92, 118, 255, 0.55)");
    rad1.addColorStop(0.68, "rgba(124, 77, 255, 0.24)");
    rad1.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = rad1;
    ctx.fillRect(0, 0, width, height);

    const rad2 = ctx.createRadialGradient(
      width * (0.76 + Math.cos(t * 0.6) * 0.08),
      height * (0.3 + Math.sin(t * 0.45) * 0.07),
      10,
      width * 0.68,
      height * 0.35,
      width * 0.52
    );
    rad2.addColorStop(0, "rgba(196, 128, 255, 0.72)");
    rad2.addColorStop(0.38, "rgba(99, 102, 241, 0.38)");
    rad2.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = rad2;
    ctx.fillRect(0, 0, width, height);

    // Sculpted silky light arcs mimicking the flagship AMOLED wallpaper
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 6; i++) {
      const yBase = height * (0.88 - i * 0.1);
      const wave = ctx.createLinearGradient(0, yBase, width, yBase - 280);
      const alpha = 0.16 + (i % 2) * 0.14;
      wave.addColorStop(0, `rgba(56, 214, 245, ${alpha})`);
      wave.addColorStop(0.45, `rgba(220, 232, 255, ${alpha * 1.15})`);
      wave.addColorStop(0.75, `rgba(147, 92, 255, ${alpha})`);
      wave.addColorStop(1, "rgba(147, 92, 255, 0)");

      ctx.strokeStyle = wave;
      ctx.lineWidth = 22 - i * 2.4;
      ctx.beginPath();
      ctx.moveTo(-40, yBase + Math.sin(t + i) * 18);
      ctx.bezierCurveTo(
        width * 0.28,
        yBase - 140 - ribShift * 0.4 + i * 16,
        width * 0.62,
        yBase - 60 + Math.cos(t * 0.8 + i) * 32,
        width + 40,
        yBase - 320 + i * 24
      );
      ctx.stroke();
    }
    ctx.restore();

    // Subtle crisp UI overlay depending on story chapter
    ctx.save();
    if (p < 0.22) {
      // Minimal desktop hero lockup
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.font = "600 22px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("12:00", width / 2, 86);
      ctx.fillStyle = "rgba(226,236,255,0.58)";
      ctx.font = "400 13px monospace";
      ctx.fillText("GALAXY BOOK5 PRO 360  ·  COPILOT+ PC", width / 2, 114);
    } else if (p < 0.44) {
      // Display chapter showcase badge
      ctx.fillStyle = "rgba(6,10,22,0.52)";
      ctx.strokeStyle = "rgba(120,230,255,0.45)";
      ctx.lineWidth = 1.5;
      roundRect(ctx, width * 0.5 - 190, height * 0.5 - 64, 380, 128, 22);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#6ce5ff";
      ctx.font = "600 14px monospace";
      ctx.fillText("DYNAMIC AMOLED 2X", width / 2, height / 2 - 20);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 42px system-ui, -apple-system, sans-serif";
      ctx.fillText("3K · 120Hz", width / 2, height / 2 + 24);
      ctx.fillStyle = "rgba(225,235,255,0.75)";
      ctx.font = "400 13px system-ui, -apple-system, sans-serif";
      ctx.fillText("Anti-Reflective · DCI-P3 · Touch", width / 2, height / 2 + 48);
    } else if (p < 0.84) {
      // Subtle S Pen vector sketch canvas effect for 360° & Tablet chapters
      ctx.save();
      ctx.strokeStyle = "rgba(108, 229, 255, 0.72)";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      const strokeEnd = Math.max(0.1, Math.min(1, (p - 0.45) / 0.35));
      const steps = Math.floor(80 * strokeEnd);
      for (let s = 0; s <= steps; s++) {
        const u = s / 80;
        const x = width * 0.2 + u * width * 0.6;
        const y = height * 0.54 + Math.sin(u * Math.PI * 3.2 + t * 0.6) * 76 * Math.sin(u * Math.PI);
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Glowing brush point
      if (steps > 0) {
        const u = steps / 80;
        const gx = width * 0.2 + u * width * 0.6;
        const gy = height * 0.54 + Math.sin(u * Math.PI * 3.2 + t * 0.6) * 76 * Math.sin(u * Math.PI);
        const dot = ctx.createRadialGradient(gx, gy, 0, gx, gy, 24);
        dot.addColorStop(0, "rgba(255,255,255,0.95)");
        dot.addColorStop(0.4, "rgba(56,214,245,0.65)");
        dot.addColorStop(1, "rgba(56,214,245,0)");
        ctx.fillStyle = dot;
        ctx.beginPath();
        ctx.arc(gx, gy, 24, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Minimal Windows 11-inspired floating dock bar
    const dockW = 248;
    const dockH = 26;
    const dockX = (width - dockW) / 2;
    const dockY = height - 42;
    ctx.fillStyle = "rgba(8, 12, 24, 0.55)";
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1;
    roundRect(ctx, dockX, dockY, dockW, dockH, 9);
    ctx.fill();
    ctx.stroke();

    for (let k = 0; k < 7; k++) {
      ctx.fillStyle =
        k === 2
          ? "rgba(56, 214, 245, 0.9)"
          : k === 4
          ? "rgba(167, 139, 250, 0.85)"
          : "rgba(226, 234, 255, 0.55)";
      roundRect(ctx, dockX + 26 + k * 30, dockY + 6, 14, 14, 3);
      ctx.fill();
    }

    ctx.restore();
    texture.needsUpdate = true;
  };

  draw(0, 0, true);

  return {
    texture,
    draw,
    dispose: () => texture.dispose(),
  };
}

/**
 * Generates a subtle brushed anodized aluminum roughness map.
 */
export function createBrushedMetalMap(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#5a5a5a";
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const lum = 78 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
    ctx.fillRect(0, y, size, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

/**
 * Generates a subtle embossed lid logo texture for the anodized rear cover.
 */
export function createLidLogoTexture(isDarkMetal: boolean): THREE.CanvasTexture {
  const width = 512;
  const height = 128;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = isDarkMetal ? "rgba(220,230,248,0.62)" : "rgba(42,50,66,0.52)";
  ctx.font = "700 44px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Letter-spaced clean flagship wordmark
  ctx.fillText("SAMSUNG", width / 2, height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
