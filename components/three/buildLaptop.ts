import * as THREE from "three";
import { createBrushedMetalMap, createLidLogoTexture, createScreenRenderer } from "./textures";
import type { ChassisFinish } from "@/data/content";
import { chassisFinishes } from "@/data/content";

export interface LaptopRig {
  root: THREE.Group;
  lidPivot: THREE.Group;
  sPenGroup: THREE.Group;
  pressureRing: THREE.Mesh;
  screenMaterial: THREE.MeshBasicMaterial;
  screenRenderer: ReturnType<typeof createScreenRenderer>;
  setFinish: (finish: ChassisFinish) => void;
  setHingeAngle: (degrees: number) => void;
  dispose: () => void;
}

function createRoundedSlabShape(w: number, d: number, r: number): THREE.Shape {
  const hw = w / 2;
  const hd = d / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return shape;
}

/**
 * Procedurally constructs the Galaxy Book5 Pro 360 (16") chassis, dual-axis 360° hinge,
 * backlit chiclet keyboard, side ports (TB4, HDMI, USB-A, microSD), AMOLED display,
 * and floating S Pen. All geometry is owned and cleanly disposed via `dispose()`.
 */
export function buildLaptopRig(initialFinish: ChassisFinish = "gray"): LaptopRig {
  const W = 3.56;
  const D = 2.52;
  const BH = 0.088;
  const LH = 0.044;
  const cornerR = 0.11;

  const root = new THREE.Group();
  const brushedMap = createBrushedMetalMap();
  const screenRenderer = createScreenRenderer();

  const initialPalette = chassisFinishes.find((f) => f.id === initialFinish) ?? chassisFinishes[0];

  const metalMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialPalette.metalHex),
    metalness: 0.88,
    roughness: 0.28,
    roughnessMap: brushedMap,
    clearcoat: 0.18,
    clearcoatRoughness: 0.35,
  });

  const deckMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialPalette.deckHex),
    metalness: 0.72,
    roughness: 0.38,
  });

  const chamferMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialPalette.edgeHex),
    metalness: 0.94,
    roughness: 0.18,
  });

  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x090b10,
    metalness: 0.2,
    roughness: 0.18,
  });

  const keyMat = new THREE.MeshStandardMaterial({
    color: 0x161922,
    metalness: 0.22,
    roughness: 0.58,
  });

  const keyGlowMat = new THREE.MeshBasicMaterial({
    color: 0x7fdfff,
    transparent: true,
    opacity: 0.22,
  });

  const portDarkMat = new THREE.MeshStandardMaterial({
    color: 0x050608,
    metalness: 0.3,
    roughness: 0.7,
  });

  const hingeBarrelMat = new THREE.MeshStandardMaterial({
    color: 0x2c3240,
    metalness: 0.92,
    roughness: 0.24,
  });

  // -------------------------------------------------------
  // 1. UNIBODY ALUMINUM BASE (top surface sits at Y = 0)
  // -------------------------------------------------------
  const baseShape = createRoundedSlabShape(W, D, cornerR);
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: BH - 0.016,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 16,
  });
  // Rotate so extrusion lies along -Y and top surface sits at Y = 0
  baseGeo.rotateX(Math.PI / 2);
  baseGeo.translate(0, -0.008, 0);

  const baseMesh = new THREE.Mesh(baseGeo, metalMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  root.add(baseMesh);

  // Inner subtle chamfer trim rim around deck
  const trimGeo = new THREE.BoxGeometry(W - 0.16, 0.004, D - 0.16);
  const trimMesh = new THREE.Mesh(trimGeo, deckMat);
  trimMesh.position.set(0, 0.001, 0);
  trimMesh.visible = false; // subtle optional detail kept off to preserve crisp top deck
  root.add(trimMesh);

  // Rubber feet on underside
  const footGeo = new THREE.BoxGeometry(0.46, 0.012, 0.055);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0d0f14, roughness: 0.95 });
  for (const [fx, fz] of [
    [-1.32, -1.04],
    [1.32, -1.04],
    [-1.32, 1.02],
    [1.32, 1.02],
  ]) {
    const foot = new THREE.Mesh(footGeo, footMat);
    foot.position.set(fx, -BH - 0.004, fz);
    root.add(foot);
  }

  // Bottom vent slit accents
  const ventGeo = new THREE.BoxGeometry(1.7, 0.005, 0.022);
  for (let v = 0; v < 4; v++) {
    const vent = new THREE.Mesh(ventGeo, portDarkMat);
    vent.position.set(0, -BH - 0.001, -0.68 + v * 0.075);
    root.add(vent);
  }

  // -------------------------------------------------------
  // 2. KEYBOARD WELL + CHICLET KEYS + LARGE GLASS TOUCHPAD
  // -------------------------------------------------------
  const kbWellGeo = new THREE.PlaneGeometry(W - 0.34, 1.06);
  const kbWellMat = new THREE.MeshStandardMaterial({
    color: 0x10131a,
    roughness: 0.72,
    metalness: 0.25,
  });
  const kbWell = new THREE.Mesh(kbWellGeo, kbWellMat);
  kbWell.rotation.x = -Math.PI / 2;
  kbWell.position.set(0, 0.002, -0.34);
  root.add(kbWell);

  // Instanced keyboard keys (clean, crisp, single draw call!)
  const keyRows = 6;
  const keyCols = 16;
  const keyBoxGeo = new THREE.BoxGeometry(0.155, 0.014, 0.125);
  const totalKeys = keyRows * keyCols;
  const keysInst = new THREE.InstancedMesh(keyBoxGeo, keyMat, totalKeys);
  const glowPlaneGeo = new THREE.PlaneGeometry(0.135, 0.105);
  const glowInst = new THREE.InstancedMesh(glowPlaneGeo, keyGlowMat, totalKeys);

  const dummy = new THREE.Object3D();
  const startX = -((keyCols - 1) * 0.192) / 2;
  const startZ = -0.78;
  let idx = 0;
  for (let r = 0; r < keyRows; r++) {
    for (let c = 0; c < keyCols; c++) {
      const zScale = r === 0 ? 0.58 : 1.0;
      const isSpaceArea = r === keyRows - 1 && c >= 5 && c <= 9;
      const kx = startX + c * 0.192;
      let xScale = 1.0;

      if (isSpaceArea) {
        if (c === 7) {
          xScale = 4.9;
        } else {
          // Collapse duplicate space slots neatly into origin
          dummy.position.set(0, -1, 0);
          dummy.scale.set(0.001, 0.001, 0.001);
          dummy.updateMatrix();
          keysInst.setMatrixAt(idx, dummy.matrix);
          glowInst.setMatrixAt(idx, dummy.matrix);
          idx++;
          continue;
        }
      }

      const kz = startZ + r * 0.165 + (r === 0 ? 0.02 : 0);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(xScale, 1, zScale);
      dummy.position.set(kx, 0.008, kz);
      dummy.updateMatrix();
      keysInst.setMatrixAt(idx, dummy.matrix);

      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.set(xScale, zScale, 1);
      dummy.position.set(kx, 0.003, kz);
      dummy.updateMatrix();
      glowInst.setMatrixAt(idx, dummy.matrix);
      idx++;
    }
  }
  keysInst.instanceMatrix.needsUpdate = true;
  glowInst.instanceMatrix.needsUpdate = true;
  root.add(keysInst);
  root.add(glowInst);

  // Oversized haptic glass touchpad (signature Galaxy Book5 Pro 360 feature)
  const tpShape = createRoundedSlabShape(1.42, 0.88, 0.06);
  const tpGeo = new THREE.ShapeGeometry(tpShape, 12);
  tpGeo.rotateX(-Math.PI / 2);
  const tpMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialPalette.deckHex).multiplyScalar(0.86),
    metalness: 0.35,
    roughness: 0.14,
    clearcoat: 0.8,
    clearcoatRoughness: 0.12,
  });
  const touchpad = new THREE.Mesh(tpGeo, tpMat);
  touchpad.position.set(0, 0.003, 0.68);
  root.add(touchpad);

  // Subtle etched border around touchpad
  const tpRimGeo = new THREE.EdgesGeometry(tpGeo);
  const tpRim = new THREE.LineSegments(
    tpRimGeo,
    new THREE.LineBasicMaterial({ color: 0x38d6f5, transparent: true, opacity: 0.24 })
  );
  tpRim.position.set(0, 0.004, 0.68);
  root.add(tpRim);

  // Side speaker micro-dot grilles
  const grilleGeo = new THREE.BoxGeometry(0.11, 0.004, 0.86);
  const leftGrille = new THREE.Mesh(grilleGeo, portDarkMat);
  leftGrille.position.set(-W / 2 + 0.14, 0.002, -0.34);
  const rightGrille = new THREE.Mesh(grilleGeo, portDarkMat);
  rightGrille.position.set(W / 2 - 0.14, 0.002, -0.34);
  root.add(leftGrille, rightGrille);

  // -------------------------------------------------------
  // 3. SIDE PORTS (Left: HDMI + 2× Thunderbolt 4 | Right: USB-A + microSD + audio)
  // -------------------------------------------------------
  const addPort = (x: number, z: number, w: number, h: number) => {
    const geo = new THREE.BoxGeometry(0.014, h, w);
    const mesh = new THREE.Mesh(geo, portDarkMat);
    mesh.position.set(x, -BH * 0.5, z);
    root.add(mesh);

    // Metallic rim accent
    const rim = new THREE.Mesh(
      new THREE.BoxGeometry(0.008, h + 0.009, w + 0.016),
      chamferMat
    );
    rim.position.set(x > 0 ? x - 0.004 : x + 0.004, -BH * 0.5, z);
    root.add(rim);
  };

  // Left side ports (-X)
  addPort(-W / 2 - 0.004, -0.68, 0.14, 0.036); // HDMI
  addPort(-W / 2 - 0.004, -0.44, 0.085, 0.022); // Thunderbolt 4 #1
  addPort(-W / 2 - 0.004, -0.28, 0.085, 0.022); // Thunderbolt 4 #2

  // Right side ports (+X)
  addPort(W / 2 + 0.004, -0.58, 0.135, 0.038); // USB-A
  addPort(W / 2 + 0.004, -0.36, 0.095, 0.018); // microSD
  const audioJack = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.018, 16), portDarkMat);
  audioJack.rotation.z = Math.PI / 2;
  audioJack.position.set(W / 2 + 0.002, -BH * 0.5, -0.18);
  root.add(audioJack);

  // Subtle status LED dot
  const led = new THREE.Mesh(
    new THREE.SphereGeometry(0.012, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x38d6f5 })
  );
  led.position.set(W / 2 - 0.02, -BH * 0.5, 0.1);
  root.add(led);

  // -------------------------------------------------------
  // 4. DUAL-AXIS 360° HINGE BARRELS
  // -------------------------------------------------------
  const hingeGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.28, 24);
  hingeGeo.rotateZ(Math.PI / 2);
  for (const hx of [-1.18, 1.18]) {
    const barrel = new THREE.Mesh(hingeGeo, hingeBarrelMat);
    barrel.position.set(hx, -BH * 0.1, -D / 2 + 0.015);
    root.add(barrel);

    // Chrome chamfer end-caps on hinge
    const ringGeo = new THREE.TorusGeometry(0.045, 0.005, 8, 24);
    ringGeo.rotateY(Math.PI / 2);
    for (const side of [-0.135, 0.135]) {
      const ring = new THREE.Mesh(ringGeo, chamferMat);
      ring.position.set(hx + side, -BH * 0.1, -D / 2 + 0.015);
      root.add(ring);
    }
  }

  // -------------------------------------------------------
  // 5. LID & 16" DYNAMIC AMOLED 2X DISPLAY (attached to lidPivot)
  // -------------------------------------------------------
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.026, -D / 2);
  root.add(lidPivot);

  // Lid aluminum outer shell (extends along +Z from 0 to D when closed at rotation.x = 0)
  const lidShape = createRoundedSlabShape(W, D, cornerR);
  const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
    depth: LH - 0.01,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 16,
  });
  lidGeo.rotateX(Math.PI / 2);
  // Translate so Z goes from 0 (hinge) to +D (front lip), Y goes from 0 (inner screen side) to +LH (outer shell)
  lidGeo.translate(0, LH - 0.005, D / 2);

  const lidMesh = new THREE.Mesh(lidGeo, metalMat);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  lidPivot.add(lidMesh);

  // Rear lid anodized logo
  let logoTexture = createLidLogoTexture(initialFinish === "gray");
  const logoMat = new THREE.MeshBasicMaterial({
    map: logoTexture,
    transparent: true,
    depthWrite: false,
  });
  const logoPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.24), logoMat);
  // Outer back of lid faces +Y when closed
  logoPlane.rotation.x = -Math.PI / 2;
  logoPlane.rotation.z = Math.PI;
  logoPlane.position.set(0, LH + 0.003, D * 0.5);
  lidPivot.add(logoPlane);

  // Edge-to-edge black glass bezel on inner side (faces -Y toward keyboard when closed)
  const glassShape = createRoundedSlabShape(W - 0.06, D - 0.06, cornerR * 0.72);
  const glassGeo = new THREE.ShapeGeometry(glassShape, 16);
  glassGeo.rotateX(Math.PI / 2); // face normal -> -Y
  const bezelMesh = new THREE.Mesh(glassGeo, bezelMat);
  bezelMesh.position.set(0, -0.002, D / 2);
  lidPivot.add(bezelMesh);

  // Live glowing 16" Dynamic AMOLED 2X display panel
  const screenW = W - 0.2;
  const screenD = D - 0.26;
  const screenGeo = new THREE.PlaneGeometry(screenW, screenD);
  // PlaneGeometry default normal is +Z. Rotate +PI/2 around X so normal points -Y and top faces hinge (+Z flip correction).
  screenGeo.rotateX(Math.PI / 2);
  const screenMaterial = new THREE.MeshBasicMaterial({
    map: screenRenderer.texture,
    toneMapped: false,
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMaterial);
  screenMesh.position.set(0, -0.004, D / 2 - 0.03);
  lidPivot.add(screenMesh);

  // Subtle top glass reflection sheen layer over AMOLED
  const sheenGeo = new THREE.PlaneGeometry(screenW, screenD);
  sheenGeo.rotateX(Math.PI / 2);
  const sheenMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.06,
    metalness: 0.9,
    roughness: 0.06,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
  });
  const sheenMesh = new THREE.Mesh(sheenGeo, sheenMat);
  sheenMesh.position.set(0, -0.0055, D / 2 - 0.03);
  lidPivot.add(sheenMesh);

  // FHD webcam module at front lip edge (top center when open)
  const camMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.006, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f1a33, metalness: 0.85, roughness: 0.1 })
  );
  camMesh.position.set(0, -0.003, D - 0.095);
  lidPivot.add(camMesh);

  const camLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.008, 12),
    new THREE.MeshBasicMaterial({ color: 0x38d6f5, transparent: true, opacity: 0.65 })
  );
  camLens.rotation.x = Math.PI / 2;
  camLens.position.set(0, -0.0065, D - 0.095);
  lidPivot.add(camLens);

  // -------------------------------------------------------
  // 6. AUTHENTIC SAMSUNG S PEN (floating independently)
  // -------------------------------------------------------
  const sPenGroup = new THREE.Group();
  const penBodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialPalette.edgeHex).multiplyScalar(0.75),
    metalness: 0.68,
    roughness: 0.28,
    clearcoat: 0.45,
  });
  const penTipMat = new THREE.MeshStandardMaterial({ color: 0x0d1016, roughness: 0.6 });
  const penAccentMat = new THREE.MeshBasicMaterial({ color: 0x38d6f5 });

  // Hex-inspired sleek barrel (slightly flattened cylindrical form)
  const penBody = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.38, 16), penBodyMat);
  penBody.scale.set(1, 1, 0.92);
  penBody.rotation.z = Math.PI / 2;
  sPenGroup.add(penBody);

  // Tapered cone nib holder
  const penCone = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.18, 16), penBodyMat);
  penCone.rotation.z = Math.PI / 2;
  penCone.position.set(-0.78, 0, 0);
  sPenGroup.add(penCone);

  // Precision fine tip
  const penNib = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.055, 12), penTipMat);
  penNib.rotation.z = Math.PI / 2;
  penNib.position.set(-0.88, 0, 0);
  sPenGroup.add(penNib);

  // End cap + cyan precision ring
  const penCap = new THREE.Mesh(new THREE.SphereGeometry(0.031, 14, 12), penBodyMat);
  penCap.scale.set(0.6, 1, 0.92);
  penCap.position.set(0.69, 0, 0);
  sPenGroup.add(penCap);

  const penRing = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.004, 8, 20), penAccentMat);
  penRing.rotation.y = Math.PI / 2;
  penRing.position.set(0.56, 0, 0);
  sPenGroup.add(penRing);

  // Side click button
  const penBtn = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.012, 0.02),
    chamferMat
  );
  penBtn.position.set(-0.34, 0.03, 0);
  sPenGroup.add(penBtn);

  // Glowing pressure ring halo that pulses in S Pen / Tablet chapters
  const pressureRing = new THREE.Mesh(
    new THREE.RingGeometry(0.09, 0.125, 32),
    new THREE.MeshBasicMaterial({
      color: 0x38d6f5,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  );
  pressureRing.position.set(-0.92, 0, 0);
  pressureRing.rotation.y = Math.PI / 2;
  sPenGroup.add(pressureRing);

  sPenGroup.position.set(1.9, 0.4, 1.0);
  root.add(sPenGroup);

  // -------------------------------------------------------
  // API Helpers
  // -------------------------------------------------------
  const setFinish = (finish: ChassisFinish) => {
    const pal = chassisFinishes.find((f) => f.id === finish) ?? chassisFinishes[0];
    metalMat.color.set(pal.metalHex);
    deckMat.color.set(pal.deckHex);
    chamferMat.color.set(pal.edgeHex);
    tpMat.color.set(pal.deckHex).multiplyScalar(0.86);
    penBodyMat.color.set(pal.edgeHex).multiplyScalar(0.75);

    const nextLogo = createLidLogoTexture(finish === "gray");
    logoMat.map = nextLogo;
    logoMat.needsUpdate = true;
    logoTexture.dispose();
    logoTexture = nextLogo;
  };

  const setHingeAngle = (degrees: number) => {
    const clamped = Math.max(0, Math.min(358, degrees));
    lidPivot.rotation.x = -(clamped * Math.PI) / 180;

    // Ease pivot Y cleanly so the lid never clips into the base past 180°
    if (clamped <= 180) {
      lidPivot.position.y = 0.024;
    } else {
      const k = Math.min(1, (clamped - 180) / 176);
      lidPivot.position.y = THREE.MathUtils.lerp(0.024, -BH - 0.008, k);
    }
  };

  setHingeAngle(112);

  const dispose = () => {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.InstancedMesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
    brushedMap.dispose();
    logoTexture.dispose();
    screenRenderer.dispose();
  };

  return {
    root,
    lidPivot,
    sPenGroup,
    pressureRing,
    screenMaterial,
    screenRenderer,
    setFinish,
    setHingeAngle,
    dispose,
  };
}
