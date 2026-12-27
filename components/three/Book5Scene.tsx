"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Image from "next/image";
import heroFallback from "@/assets/hero-device.webp";
import { buildLaptopRig, type LaptopRig } from "./buildLaptop";
import type { ChassisFinish, HingeMode } from "@/data/content";
import { hingeModes } from "@/data/content";

export interface Book5SceneProps {
  /** Normalized scroll progress [0..1] inside the storytelling stage (read from ref for 60fps zero-re-render choreography). */
  progressRef: React.MutableRefObject<number>;
  /** Selected anodized aluminum chassis finish. */
  finish: ChassisFinish;
  /** Whether dark studio mode is active. */
  isDark: boolean;
  /** Optional explicit hinge mode override triggered by user button click. */
  forcedMode: HingeMode["id"] | null;
  /** Optional callback updating a DOM node directly with the live hinge angle (degrees). */
  angleOutputRef?: React.RefObject<HTMLSpanElement | null>;
}

interface Pose {
  camPos: THREE.Vector3;
  lookAt: THREE.Vector3;
  rootRotX: number;
  rootRotY: number;
  rootRotZ: number;
  rootY: number;
  rootOffsetXDesktop: number; // shifts laptop away from active text rail
  hingeDeg: number;
  penPos: THREE.Vector3;
  penRot: THREE.Euler;
  penRing: number;
}

const KEYFRAMES: { t: number; pose: Pose }[] = [
  {
    // 01 / Hero arrival — dramatic 3/4 floating angle shifted right
    t: 0.0,
    pose: {
      camPos: new THREE.Vector3(0.45, 2.05, 6.2),
      lookAt: new THREE.Vector3(0, 0.55, 0),
      rootRotX: 0.14,
      rootRotY: -0.44,
      rootRotZ: -0.02,
      rootY: -0.15,
      rootOffsetXDesktop: 1.38,
      hingeDeg: 112,
      penPos: new THREE.Vector3(2.15, 0.42, 0.95),
      penRot: new THREE.Euler(0.15, -0.35, 0.58),
      penRing: 0.0,
    },
  },
  {
    // 02 / Dynamic AMOLED 2X — intimate front-on zoom toward glowing 3K screen
    t: 0.28,
    pose: {
      camPos: new THREE.Vector3(-0.35, 1.38, 4.75),
      lookAt: new THREE.Vector3(0, 0.92, -0.35),
      rootRotX: 0.04,
      rootRotY: 0.34,
      rootRotZ: 0.0,
      rootY: -0.35,
      rootOffsetXDesktop: -1.18,
      hingeDeg: 102,
      penPos: new THREE.Vector3(2.35, 0.85, 0.4),
      penRot: new THREE.Euler(0.4, 0.2, 1.1),
      penRing: 0.15,
    },
  },
  {
    // 03a / Hinge 360° — mid-articulation showcasing dual-axis barrels & Presentation mode
    t: 0.48,
    pose: {
      camPos: new THREE.Vector3(1.1, 1.65, 5.45),
      lookAt: new THREE.Vector3(0, 0.15, 0),
      rootRotX: 0.24,
      rootRotY: -0.68,
      rootRotZ: 0.04,
      rootY: 0.15,
      rootOffsetXDesktop: 1.25,
      hingeDeg: 210,
      penPos: new THREE.Vector3(2.2, 0.2, 1.2),
      penRot: new THREE.Euler(0.1, 0.5, 0.3),
      penRing: 0.1,
    },
  },
  {
    // 03b / Tent & folding into 360° Tablet
    t: 0.62,
    pose: {
      camPos: new THREE.Vector3(0.35, 1.72, 5.55),
      lookAt: new THREE.Vector3(0, 0.05, 0),
      rootRotX: 0.92,
      rootRotY: -0.35,
      rootRotZ: -0.04,
      rootY: 0.12,
      rootOffsetXDesktop: 1.18,
      hingeDeg: 318,
      penPos: new THREE.Vector3(1.85, 0.65, 0.72),
      penRot: new THREE.Euler(0.35, -0.4, 0.82),
      penRing: 0.45,
    },
  },
  {
    // 04 / S Pen & Performance — flipped face-up Tablet 360° with S Pen sweeping across AMOLED
    t: 0.76,
    pose: {
      camPos: new THREE.Vector3(-0.3, 2.35, 4.9),
      lookAt: new THREE.Vector3(0, 0.0, 0),
      rootRotX: Math.PI - 0.52,
      rootRotY: 0.18,
      rootRotZ: 0.06,
      rootY: 0.0,
      rootOffsetXDesktop: -1.16,
      hingeDeg: 356,
      penPos: new THREE.Vector3(0.65, -0.62, 0.45),
      penRot: new THREE.Euler(0.15, -0.35, -0.78),
      penRing: 0.92,
    },
  },
  {
    // 05 / Battery 76Wh & Ultra-slim 12.8mm closing showcase (sleek low side-profile silhouette)
    t: 1.0,
    pose: {
      camPos: new THREE.Vector3(0.55, 1.15, 5.8),
      lookAt: new THREE.Vector3(0, 0.3, 0),
      rootRotX: 0.22,
      rootRotY: 0.76,
      rootRotZ: -0.03,
      rootY: -0.1,
      rootOffsetXDesktop: 1.28,
      hingeDeg: 118,
      penPos: new THREE.Vector3(-2.1, -0.15, 0.82),
      penRot: new THREE.Euler(0.05, 0.2, 0.08),
      penRing: 0.0,
    },
  },
];

function createStudioEnvironment(renderer: THREE.WebGLRenderer, isDark: boolean) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  // Soft overhead studio softbox panels for realistic brushed-aluminum specular bands
  const panelGeo = new THREE.PlaneGeometry(12, 6);
  const topPanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({
      color: isDark ? 0xdbeafe : 0xffffff,
      side: THREE.DoubleSide,
    })
  );
  topPanel.position.set(0, 7, 1);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const cyanStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 2.2),
    new THREE.MeshBasicMaterial({
      color: isDark ? 0x38d6f5 : 0x7dd3fc,
      side: THREE.DoubleSide,
    })
  );
  cyanStrip.position.set(-7, 2.5, 4);
  cyanStrip.lookAt(0, 0, 0);
  envScene.add(cyanStrip);

  const violetStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 2.4),
    new THREE.MeshBasicMaterial({
      color: isDark ? 0x7c5cff : 0xc4b5fd,
      side: THREE.DoubleSide,
    })
  );
  violetStrip.position.set(7.5, 3, -3);
  violetStrip.lookAt(0, 0, 0);
  envScene.add(violetStrip);

  const warmBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({
      color: isDark ? 0x0b1020 : 0xe2e8f0,
      side: THREE.DoubleSide,
    })
  );
  warmBounce.position.set(0, -6, 0);
  warmBounce.rotation.x = -Math.PI / 2;
  envScene.add(warmBounce);

  const envRT = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  cyanStrip.geometry.dispose();
  violetStrip.geometry.dispose();
  warmBounce.geometry.dispose();
  envScene.traverse((o) => {
    if (o instanceof THREE.Mesh) (o.material as THREE.Material).dispose();
  });
  pmrem.dispose();
  return envRT;
}

function samplePose(progress: number, out: Pose) {
  const p = Math.max(0, Math.min(1, progress));
  let a = KEYFRAMES[0];
  let b = KEYFRAMES[KEYFRAMES.length - 1];
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (p >= KEYFRAMES[i].t && p <= KEYFRAMES[i + 1].t) {
      a = KEYFRAMES[i];
      b = KEYFRAMES[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, b.t - a.t);
  const raw = (p - a.t) / span;
  // Smoothstep easing for cinematic camera damping
  const k = raw * raw * (3 - 2 * raw);

  out.camPos.lerpVectors(a.pose.camPos, b.pose.camPos, k);
  out.lookAt.lerpVectors(a.pose.lookAt, b.pose.lookAt, k);
  out.rootRotX = THREE.MathUtils.lerp(a.pose.rootRotX, b.pose.rootRotX, k);
  out.rootRotY = THREE.MathUtils.lerp(a.pose.rootRotY, b.pose.rootRotY, k);
  out.rootRotZ = THREE.MathUtils.lerp(a.pose.rootRotZ, b.pose.rootRotZ, k);
  out.rootY = THREE.MathUtils.lerp(a.pose.rootY, b.pose.rootY, k);
  out.rootOffsetXDesktop = THREE.MathUtils.lerp(
    a.pose.rootOffsetXDesktop,
    b.pose.rootOffsetXDesktop,
    k
  );
  out.hingeDeg = THREE.MathUtils.lerp(a.pose.hingeDeg, b.pose.hingeDeg, k);
  out.penPos.lerpVectors(a.pose.penPos, b.pose.penPos, k);
  out.penRot.set(
    THREE.MathUtils.lerp(a.pose.penRot.x, b.pose.penRot.x, k),
    THREE.MathUtils.lerp(a.pose.penRot.y, b.pose.penRot.y, k),
    THREE.MathUtils.lerp(a.pose.penRot.z, b.pose.penRot.z, k)
  );
  out.penRing = THREE.MathUtils.lerp(a.pose.penRing, b.pose.penRing, k);
}

export function Book5Scene({
  progressRef,
  finish,
  isDark,
  forcedMode,
  angleOutputRef,
}: Book5SceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<LaptopRig | null>(null);
  const envRef = useRef<THREE.WebGLRenderTarget | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const themeRef = useRef(isDark);
  const forcedModeRef = useRef(forcedMode);
  const [webglFailed, setWebglFailed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const c = document.createElement("canvas");
      return !(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return true;
    }
  });

  useEffect(() => {
    themeRef.current = isDark;
    const renderer = rendererRef.current;
    const scene = sceneRef.current;
    if (!renderer || !scene) return;
    if (envRef.current) envRef.current.dispose();
    const nextEnv = createStudioEnvironment(renderer, isDark);
    scene.environment = nextEnv.texture;
    envRef.current = nextEnv;
  }, [isDark]);

  useEffect(() => {
    rigRef.current?.setFinish(finish);
  }, [finish]);

  useEffect(() => {
    forcedModeRef.current = forcedMode;
  }, [forcedMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglFailed) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const envRT = createStudioEnvironment(renderer, themeRef.current);
    scene.environment = envRT.texture;
    envRef.current = envRT;

    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0.45, 2.05, 6.2);

    // Studio lighting rig
    const hemi = new THREE.HemisphereLight(0xdcebff, 0x0b1120, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4.5, 6.5, 5.0);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x38d6f5, 1.45);
    rimCyan.position.set(-5.5, 2.2, -3.5);
    scene.add(rimCyan);

    const rimViolet = new THREE.DirectionalLight(0x8b6dff, 1.1);
    rimViolet.position.set(5.2, 1.4, -4.2);
    scene.add(rimViolet);

    // Laptop + S Pen rig
    const rig = buildLaptopRig(finish);
    rigRef.current = rig;
    scene.add(rig.root);

    // Subtle studio horizon ring under chassis
    const ringGeo = new THREE.RingGeometry(2.25, 2.285, 96);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38d6f5,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
    });
    const studioRing = new THREE.Mesh(ringGeo, ringMat);
    studioRing.position.y = -1.15;
    scene.add(studioRing);

    const innerRingGeo = new THREE.RingGeometry(1.55, 1.568, 96);
    innerRingGeo.rotateX(-Math.PI / 2);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x8b6dff,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.y = -1.16;
    scene.add(innerRing);

    // Subtle floating ambient dust motes
    const particleCount = 72;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.45) * 7;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x6ce5ff,
      size: 0.032,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Pointer tilt interaction
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.tx = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.ty = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Smooth animation state
    const targetPose: Pose = {
      camPos: new THREE.Vector3(),
      lookAt: new THREE.Vector3(),
      rootRotX: 0,
      rootRotY: 0,
      rootRotZ: 0,
      rootY: 0,
      rootOffsetXDesktop: 0,
      hingeDeg: 112,
      penPos: new THREE.Vector3(),
      penRot: new THREE.Euler(),
      penRing: 0,
    };

    let currentProgress = progressRef.current;
    let currentHinge = 112;
    let currentRootX = 0;
    let currentRootY = -0.15;
    let currentRotX = 0.14;
    let currentRotY = -0.44;
    let currentRotZ = -0.02;
    const currentCam = new THREE.Vector3(0.45, 2.05, 6.2);
    const currentLook = new THREE.Vector3(0, 0.55, 0);
    const currentPenPos = new THREE.Vector3(2.15, 0.42, 0.95);
    let currentPenRing = 0;
    let lastScreenDraw = -1;
    let lastReportedDeg = -1;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const damp = reducedMotion ? 1 : 1 - Math.exp(-5.4 * dt);

      currentProgress = THREE.MathUtils.lerp(currentProgress, progressRef.current, damp);
      samplePose(currentProgress, targetPose);

      // Apply user-selected hinge mode override seamlessly if active
      const activeOverride = forcedModeRef.current
        ? hingeModes.find((m) => m.id === forcedModeRef.current)
        : null;
      const desiredHinge = activeOverride ? activeOverride.angleDeg : targetPose.hingeDeg;

      // Responsive framing: shift sideways on wide viewports, center & pull back on mobile
      const w = container.clientWidth;
      const isDesktop = w >= 1024;
      const isMobile = w < 640;
      const desiredOffsetX = isDesktop ? targetPose.rootOffsetXDesktop : 0;
      const desiredScale = isMobile ? 0.66 : isDesktop ? 1.0 : 0.82;
      const mobileCamZ = isMobile ? 1.65 : 0;

      // Pointer parallax smoothing
      pointer.x = THREE.MathUtils.lerp(pointer.x, pointer.tx, damp * 0.6);
      pointer.y = THREE.MathUtils.lerp(pointer.y, pointer.ty, damp * 0.6);

      const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.055;
      const penBob = reducedMotion ? 0 : Math.cos(elapsed * 1.55) * 0.05;

      // If user forces Tablet mode, flip root smoothly so the glowing AMOLED faces the camera
      const tabletTilt = activeOverride?.id === "tablet" ? Math.PI - 0.55 : targetPose.rootRotX;
      const desiredRotX = activeOverride?.id === "tent" ? 0.35 : tabletTilt;

      currentCam.lerp(
        new THREE.Vector3(
          targetPose.camPos.x + pointer.x * 0.32,
          targetPose.camPos.y - pointer.y * 0.2,
          targetPose.camPos.z + mobileCamZ
        ),
        damp
      );
      currentLook.lerp(targetPose.lookAt, damp);
      camera.position.copy(currentCam);
      camera.lookAt(currentLook);

      currentHinge = THREE.MathUtils.lerp(currentHinge, desiredHinge, damp);
      currentRootX = THREE.MathUtils.lerp(currentRootX, desiredOffsetX, damp);
      currentRootY = THREE.MathUtils.lerp(
        currentRootY,
        targetPose.rootY + (isMobile ? 0.42 : 0) + bob,
        damp
      );
      currentRotX = THREE.MathUtils.lerp(currentRotX, desiredRotX + pointer.y * 0.07, damp);
      currentRotY = THREE.MathUtils.lerp(currentRotY, targetPose.rootRotY + pointer.x * 0.16, damp);
      currentRotZ = THREE.MathUtils.lerp(currentRotZ, targetPose.rootRotZ, damp);

      rig.setHingeAngle(currentHinge);
      rig.root.position.set(currentRootX, currentRootY, 0);
      rig.root.rotation.set(currentRotX, currentRotY, currentRotZ);
      rig.root.scale.setScalar(desiredScale);

      // S Pen spline float & pressure ring pulse
      currentPenPos.lerp(
        new THREE.Vector3(targetPose.penPos.x, targetPose.penPos.y + penBob, targetPose.penPos.z),
        damp
      );
      rig.sPenGroup.position.copy(currentPenPos);
      rig.sPenGroup.rotation.set(
        targetPose.penRot.x + (reducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.05),
        targetPose.penRot.y,
        targetPose.penRot.z
      );
      currentPenRing = THREE.MathUtils.lerp(currentPenRing, targetPose.penRing, damp);
      const ringMatRef = rig.pressureRing.material as THREE.MeshBasicMaterial;
      ringMatRef.opacity = currentPenRing * (0.45 + 0.35 * Math.sin(elapsed * 4.2));
      const pulseScale = 0.85 + 0.55 * ((Math.sin(elapsed * 4.2) + 1) / 2);
      rig.pressureRing.scale.setScalar(pulseScale);

      // Studio ambient rings react softly to theme
      ringMat.opacity = themeRef.current ? 0.18 : 0.24;
      innerRingMat.opacity = themeRef.current ? 0.12 : 0.16;
      studioRing.position.x = currentRootX * 0.72;
      innerRing.position.x = currentRootX * 0.72;
      studioRing.rotation.z = reducedMotion ? 0 : elapsed * 0.06;
      innerRing.rotation.z = reducedMotion ? 0 : -elapsed * 0.09;

      // Subtle particle drift
      pMat.opacity = themeRef.current ? 0.34 : 0.18;
      particles.rotation.y = reducedMotion ? 0 : elapsed * 0.018;

      // Update live hinge angle HUD directly (zero React re-renders!)
      const degRounded = Math.round(currentHinge);
      if (angleOutputRef?.current && degRounded !== lastReportedDeg) {
        lastReportedDeg = degRounded;
        angleOutputRef.current.textContent = `${degRounded}°`;
      }

      // Redraw dynamic AMOLED canvas texture at ~24fps to stay crisp & lightweight
      if (!reducedMotion && elapsed - lastScreenDraw > 1 / 24) {
        lastScreenDraw = elapsed;
        rig.screenRenderer.draw(elapsed, currentProgress, themeRef.current);
      } else if (reducedMotion && lastScreenDraw < 0) {
        lastScreenDraw = 0;
        rig.screenRenderer.draw(0, currentProgress, themeRef.current);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      rig.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      if (envRef.current) envRef.current.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
    // Intentionally initialize WebGL once; dynamic props flow through refs/effects above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (webglFailed) {
    return (
      <div className="relative h-full w-full flex items-center justify-center p-8 lg:justify-end lg:pr-20">
        <div className="relative max-w-lg w-full rounded-3xl overflow-hidden glass shadow-elegant">
          <Image
            src={heroFallback}
            alt="Samsung Galaxy Book5 Pro 360 16 inch màn hình Dynamic AMOLED 2X kèm S Pen"
            priority
            className="w-full h-auto"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-label="Mô hình 3D tương tác Galaxy Book5 Pro 360"
      role="img"
    />
  );
}
