// True WebGL 3D Engine powered by Three.js + UnrealBloomPass Post-Processing
// 浙江埃美泽新材料有限公司 · 267 制冷剂星穹图谱 (AMZ Refrigerant Cosmos 3D)
// Features: Free 360° Quaternion Directional Control + Sci-Fi Fluorochemical C-F4 Molecular Quantum Core

import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export function getItemColor(item) {
  if (item.category === "HFO" || (item.gwp < 50 && item.category !== "HC" && item.category !== "无机/自然工质")) {
    return "#5eead4"; // Apple Mint-Aqua (4th-gen HFO / Ultra-low GWP)
  }
  if (item.category === "HC" || item.category === "无机/自然工质") {
    return "#64d2ff"; // Apple iOS Sky Blue (Natural / Inorganic)
  }
  if (item.category === "CFC" || item.category === "HCFC") {
    return "#f28b9c"; // Apple Soft Coral (Legacy HCFC / CFC)
  }
  if (item.gwp >= 3000 || item.category === "PFC") {
    return "#f5c26b"; // Apple Natural Titanium Gold (High-GWP / Cryo)
  }
  return "#a5b4fc"; // Apple Periwinkle Indigo (Mainstream HFC / Blends)
}

function createMidnightGradientTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(256, 230, 12, 256, 256, 360);
  g.addColorStop(0, "#101b33");
  g.addColorStop(0.45, "#070c18");
  g.addColorStop(1, "#020308");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftGlowTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.8)");
  g.addColorStop(0.55, "rgba(255,255,255,0.22)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createAtomBadgeTexture(symbol, atomicNum, accentHex) {
  const s = 128;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, s, s);

  // Apple-style minimal circular element pill
  ctx.beginPath();
  ctx.arc(64, 64, 46, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(18, 22, 32, 0.78)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Atomic number (subtle precision SF Pro)
  ctx.fillStyle = accentHex;
  ctx.font = '600 17px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(atomicNum, 64, 34);

  // Chemical element symbol (clean Apple off-white)
  ctx.fillStyle = "#f5f5f7";
  ctx.shadowColor = "rgba(0, 0, 0, 0.6)";
  ctx.shadowBlur = 3;
  ctx.font = '600 42px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
  ctx.fillText(symbol, 64, 72);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

function createChemTechDialTexture(compact = false) {
  const s = compact ? 512 : 1024;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  const cx = s / 2;
  const cy = s / 2;

  ctx.clearRect(0, 0, s, s);
  ctx.save();
  ctx.translate(cx, cy);
  if (compact) ctx.scale(0.5, 0.5);

  // Apple Watch Astronomy hairline precision ticks (72 fine marks)
  for (let i = 0; i < 72; i++) {
    const ang = (i / 72) * Math.PI * 2;
    const maj = i % 6 === 0;
    const r1 = maj ? 454 : 468;
    const r2 = 486;
    ctx.strokeStyle = maj ? "rgba(235, 242, 255, 0.68)" : "rgba(200, 216, 238, 0.24)";
    ctx.lineWidth = maj ? 2.6 : 1.3;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
    ctx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
    ctx.stroke();
  }

  // Ultra-clean minimal orbital arcs
  const arcs = [
    { r: 422, s: 0.15, e: 1.5, col: "rgba(100, 210, 255, 0.52)", w: 2.6 },
    { r: 422, s: 2.05, e: 3.5, col: "rgba(255, 255, 255, 0.28)", w: 2.0 },
    { r: 422, s: 4.15, e: 5.7, col: "rgba(165, 180, 252, 0.42)", w: 2.4 },
    { r: 374, s: 0.4, e: 5.8, col: "rgba(255, 255, 255, 0.12)", w: 1.5 },
  ];
  arcs.forEach((a) => {
    ctx.strokeStyle = a.col;
    ctx.lineWidth = a.w;
    ctx.beginPath();
    ctx.arc(0, 0, a.r, a.s, a.e);
    ctx.stroke();
  });

  // Minimalist Fluorocarbon Hexagon ring (precision hairline)
  const hexR = 304;
  ctx.strokeStyle = "rgba(226, 238, 255, 0.36)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const x = Math.cos(a) * hexR;
    const y = Math.sin(a) * hexR;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Alternating inner double-bond segments
  ctx.strokeStyle = "rgba(100, 210, 255, 0.44)";
  ctx.lineWidth = 2.0;
  for (let i = 0; i < 6; i += 2) {
    const a1 = (i * Math.PI) / 3;
    const a2 = ((i + 1) * Math.PI) / 3;
    const rIn = hexR * 0.87;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a1) * rIn, Math.sin(a1) * rIn);
    ctx.lineTo(Math.cos(a2) * rIn, Math.sin(a2) * rIn);
    ctx.stroke();
  }

  // Clean Apple SF Pro telemetry markings
  const labels = [
    { txt: "9 · F · 18.998", ang: -Math.PI / 2 },
    { txt: "C-F₄ · 109.5°", ang: Math.PI / 6 },
    { txt: "AMZ · FLUORO LAB", ang: (5 * Math.PI) / 6 },
  ];
  ctx.font = '500 22px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
  ctx.fillStyle = "rgba(226, 236, 250, 0.66)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  labels.forEach((lb) => {
    ctx.save();
    ctx.rotate(lb.ang + Math.PI / 2);
    ctx.fillText(lb.txt, 0, -396);
    ctx.restore();
  });

  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLabelTexture(code, colorHex, featured, compact = false) {
  // Crisp Retina SF Pro typography on both desktop and mobile (zero blurry pixelation!)
  const w = compact ? (featured ? 256 : 192) : (featured ? 320 : 256);
  const h = compact ? (featured ? 72 : 54) : (featured ? 90 : 72);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  ctx.clearRect(0, 0, w, h);

  const scaleK = compact ? 0.78 : 1.0;
  const fontSize = Math.round(
    (featured
      ? code.length > 8 ? 34 : code.length > 6 ? 39 : 44
      : code.length > 8 ? 24 : 28) * scaleK
  );
  ctx.font = `${featured ? 600 : 500} ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Clean subtle shadow for Apple-grade crispness on deep midnight space
  ctx.shadowColor = "rgba(2, 5, 14, 0.88)";
  ctx.shadowBlur = (featured ? 6 : 4) * scaleK;
  ctx.lineWidth = (featured ? 2.2 : 1.6) * scaleK;
  ctx.strokeStyle = "rgba(3, 6, 16, 0.65)";
  ctx.strokeText(code, w / 2, h / 2 + 1);

  ctx.fillStyle = featured ? "#eef2f7" : colorHex;
  ctx.globalAlpha = featured ? 0.94 : 0.84;
  ctx.fillText(code, w / 2, h / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

// Helper: create a 3D cylinder bond oriented cleanly from point A to point B
function createBondCylinder(pA, pB, radius, material) {
  const dir = new THREE.Vector3().subVectors(pB, pA);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 12), material);
  mesh.position.copy(pA).add(pB).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

// 8-way direction vector definitions (rotation axis in world space!)
const DIR_AXES = {
  right: { axis: new THREE.Vector3(0, 1, 0), zh: "缓速右旋", en: "Spin Right" },
  left: { axis: new THREE.Vector3(0, -1, 0), zh: "缓速左旋", en: "Spin Left" },
  up: { axis: new THREE.Vector3(-1, 0, 0), zh: "向上翻转", en: "Tilt Up" },
  down: { axis: new THREE.Vector3(1, 0, 0), zh: "向下翻转", en: "Tilt Down" },
  "diag-ur": { axis: new THREE.Vector3(-0.62, 0.78, 0).normalize(), zh: "右上斜旋", en: "Diag NE" },
  "diag-ul": { axis: new THREE.Vector3(-0.62, -0.78, 0).normalize(), zh: "左上斜旋", en: "Diag NW" },
  "diag-dr": { axis: new THREE.Vector3(0.62, 0.78, 0).normalize(), zh: "右下斜旋", en: "Diag SE" },
  "diag-dl": { axis: new THREE.Vector3(0.62, -0.78, 0).normalize(), zh: "左下斜旋", en: "Diag SW" },
};

export class CosmosEngine {
  constructor(canvas, items, callbacks = {}) {
    this.canvas = canvas;
    this.items = items;
    this.onSelectItem = callbacks.onSelectItem || (() => {});
    this.onIgniteStar = callbacks.onIgniteStar || (() => {});
    this.onDirectionChange = callbacks.onDirectionChange || (() => {});
    this.onReady = callbacks.onReady || (() => {});
    this._readyFired = false;

    this.mode = "sphere";
    this.filterFn = () => true;
    this.exploredSet = new Set();
    this.selectedId = null;
    this.hoveredId = null;
    this.starHovered = false;

    this.time = 0;
    this.clock = new THREE.Clock();
    this.supernovaWave = -1;
    this._pausedByVisibility = false;
    this._pausedByView = false;
    this.labelFocusMode = "focus"; // "focus" (clean readable density) | "all" (all 267 labels)
    this.isFilterActive = false;

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.isMobile =
      this.width <= 768 ||
      /Android|iPhone|iPad|iPod|MicroMessenger|Mobile/i.test(navigator.userAgent);
    // Direct single-pass WebGL on mobile (eliminates 12-pass UnrealBloomPass GPU stalls for 60fps!)
    this.useComposer = !this.isMobile;

    // 1. Scene, PerspectiveCamera, WebGLRenderer (+ Apple Studio Environment & Adaptive Post-Processing)
    this.scene = new THREE.Scene();
    this.scene.background = createMidnightGradientTexture();
    this.scene.fog = new THREE.FogExp2(0x050914, this.isMobile ? 0.014 : 0.013);

    this.baseCamZ = this.width < 768 ? 35.0 : 30.5;
    this.camera = new THREE.PerspectiveCamera(this.width < 768 ? 48 : 46, this.width / this.height, 0.1, 180);
    this.camera.position.set(0, 0, this.baseCamZ);
    this.targetCamZ = this.baseCamZ;
    this.targetCamY = 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: this.isMobile ? "default" : "high-performance",
      alpha: false,
    });
    this.renderer.setSize(this.width, this.height);
    // Crisp Retina pixel ratio on phones (1.65) without costly multi-pass bloom!
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.65 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.96;

    // Generate Apple Keynote Dark Studio Softbox HDR Environment for real Titanium & Optical Glass reflections!
    this._buildAppleStudioEnv();

    if (this.useComposer) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(Math.max(1, Math.floor(this.width * 0.5)), Math.max(1, Math.floor(this.height * 0.5))),
        0.18,
        0.30,
        0.64
      );
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());
    } else {
      this.composer = null;
      this.bloomPass = null;
    }

    // 2. Free 360° Quaternion Rotation State (No polar lock! User controls exact direction & slow speed!)
    this.autoRotateEnabled = true;
    this.speedMultiplier = 0.38; // Very gentle serene default ("极慢")
    this.baseSpinRate = 0.28;    // rad/s * multiplier => ~0.106 rad/s (1 full turn in ~59s!)
    this.autoAxis = new THREE.Vector3(0, 1, 0);
    this.currentDirKey = "right";
    this.dragVelX = 0; // pitch velocity from flick
    this.dragVelY = 0; // yaw velocity from flick
    this.targetQuat = null; // smooth slerp target for focusOn / resetView

    // Pointer / touch drag state
    this.isDragging = false;
    this.dragDist = 0;
    this._lastPtr = { x: 0, y: 0 };
    this._downPos = { x: 0, y: 0 };
    this._pinchDist = 0;

    // 3. Dynamic 3D Lighting (Controlled dynamically by brightness switcher; defaults to balanced Medium)
    this.ambientLight = new THREE.AmbientLight(0x3a6496, 0.78);
    this.scene.add(this.ambientLight);
    this.keyLight = new THREE.DirectionalLight(0xcbe3f8, 0.92);
    this.keyLight.position.set(10, 14, 18);
    this.scene.add(this.keyLight);

    this.lightCyan = new THREE.PointLight(0x1db8a6, 20, 46, 1.5);
    this.lightCyan.position.set(8, 6, 10);
    this.scene.add(this.lightCyan);

    this.lightGold = new THREE.PointLight(0xd99b32, 15, 40, 1.55);
    this.lightGold.position.set(-8, 7, -6);
    this.scene.add(this.lightGold);

    this.lightViolet = new THREE.PointLight(0x6d74d6, 15, 40, 1.55);
    this.lightViolet.position.set(0, -10, 7);
    this.scene.add(this.lightViolet);

    this.brightness = 0.62; // Default: Medium brightness
    this.labelOpacityScale = 1.05;

    this.glowTex = createSoftGlowTexture();
    this.rootGroup = new THREE.Group();
    // Slight initial aesthetic tilt
    this.rootGroup.quaternion.setFromEuler(new THREE.Euler(0.14, 0, 0));
    this.scene.add(this.rootGroup);

    // 4. Build Rich 3D Elements
    this._buildDeepSpaceStarfield();
    this._buildCryoSnow();
    this._buildCoreAndApexStar();
    this._buildFormationGuides();
    this._build267Nodes();
    this._buildTargetingReticle();
    this._buildSupernovaFX();

    // 5. Interaction & Raycasting
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-99, -99);
    this._bindEvents();
    this._updateGuideVisibility();
    this.setBrightness(this.brightness); // Apply default Medium brightness

    // Start 60fps Loop
    this._loop = this._loop.bind(this);
    this._raf = requestAnimationFrame(this._loop);
  }

  // --- Public 360° Directional Control API ---
  setSpinDirection(dirKey) {
    const spec = DIR_AXES[dirKey];
    if (!spec) return;
    this.currentDirKey = dirKey;
    this.autoAxis.copy(spec.axis).normalize();
    this.autoRotateEnabled = true;
    this.targetQuat = null;
    // Give a gentle immediate nudge in the chosen direction so feedback feels instant
    const nudge = new THREE.Quaternion().setFromAxisAngle(this.autoAxis, 0.08);
    this.rootGroup.quaternion.premultiply(nudge);
    this.onDirectionChange({ dirKey, paused: false, labelZh: spec.zh, labelEn: spec.en });
  }

  toggleAutoRotate() {
    this.autoRotateEnabled = !this.autoRotateEnabled;
    if (!this.autoRotateEnabled) {
      this.dragVelX = 0;
      this.dragVelY = 0;
    }
    const spec = DIR_AXES[this.currentDirKey] || { zh: "自由方向", en: "Free Axis" };
    this.onDirectionChange({
      dirKey: this.currentDirKey,
      paused: !this.autoRotateEnabled,
      labelZh: this.autoRotateEnabled ? spec.zh : "已暂停",
      labelEn: this.autoRotateEnabled ? spec.en : "Paused",
    });
    return this.autoRotateEnabled;
  }

  setSpinSpeed(mult) {
    this.speedMultiplier = Math.max(0.12, Math.min(2.5, mult));
    if (!this.autoRotateEnabled) this.toggleAutoRotate();
  }

  setBrightness(norm) {
    const val = THREE.MathUtils.clamp(Number(norm) || 0.62, 0.2, 1.0);
    this.brightness = val;
    const t = (val - 0.2) / 0.8; // 0 (20%) .. 1 (100%); default 0.62 => t=0.525 (Medium)

    this.renderer.toneMappingExposure = (this.useComposer ? 0.78 : 0.86) + t * 0.36;
    if (this.bloomPass) {
      this.bloomPass.strength = 0.12 + t * 0.30;
      this.bloomPass.radius = 0.28 + t * 0.20;
      this.bloomPass.threshold = 0.76 - t * 0.36;
    }

    const lightMult = 0.72 + t * 0.76;
    const emissiveMult = 0.76 + t * 0.94;
    this.labelOpacityScale = 0.84 + t * 0.42;

    if (this.ambientLight) this.ambientLight.intensity = 0.78 * lightMult;
    if (this.keyLight) this.keyLight.intensity = 0.92 * lightMult;
    if (this.lightCyan) this.lightCyan.intensity = 20 * lightMult;
    if (this.lightGold) this.lightGold.intensity = 15 * lightMult;
    if (this.lightViolet) this.lightViolet.intensity = 15 * lightMult;

    if (this.carbonMat) this.carbonMat.emissiveIntensity = 0.42 * emissiveMult;
    if (this.fCoreMat) this.fCoreMat.emissiveIntensity = (this.useComposer ? 0.40 : 0.54) * emissiveMult;
    if (this.bondMat) this.bondMat.emissiveIntensity = 0.36 * emissiveMult;
    if (this.hexAtomMat) this.hexAtomMat.emissiveIntensity = 0.36 * emissiveMult;
    if (this.orbMat) this.orbMat.emissiveIntensity = 0.20 * emissiveMult;
    if (this.mobileCoreHaloMat) this.mobileCoreHaloMat.opacity = Math.min(0.45, 0.16 + t * 0.22);
    if (this.hudDialMat) this.hudDialMat.opacity = Math.min(0.75, 0.32 + t * 0.34);
    if (this.starCoronaMat) this.starCoronaMat.opacity = Math.min(0.65, 0.22 + t * 0.30);
    if (this.starfieldMat) this.starfieldMat.opacity = Math.min(0.78, 0.32 + t * 0.38);
    if (this.galaxyPtsMat) this.galaxyPtsMat.opacity = Math.min(0.70, 0.28 + t * 0.34);
    if (this.treeGoldMat) this.treeGoldMat.emissiveIntensity = 0.48 * emissiveMult;
    if (this.helixTubeMats) {
      this.helixTubeMats.forEach((m) => {
        m.emissiveIntensity = 0.42 * emissiveMult;
        m.opacity = Math.min(0.72, 0.38 + t * 0.26);
      });
    }
    if (this.coreRingMats) {
      this.coreRingMats.forEach((m) => {
        m.opacity = Math.min(0.72, 0.30 + t * 0.34);
      });
    }
    if (this.snowMat) {
      const baseSnow = this.mode === "tree" ? 0.34 : 0.14;
      this.snowMat.opacity = Math.min(0.72, baseSnow * (0.7 + t * 0.9));
    }
  }

  resetView() {
    const mob = this.width < 768 ? 1.2 : 1.0;
    const tiltX = this.mode === "galaxy" ? 0.58 : this.mode === "sphere" ? 0.14 : 0.06;
    this.targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(tiltX, 0, 0));
    this.targetCamZ = (this.mode === "tree" ? 32.5 : this.mode === "helix" ? 32.0 : 30.5) * mob;
    this.targetCamY = 0;
    this.dragVelX = 0;
    this.dragVelY = 0;
  }

  _buildDeepSpaceStarfield() {
    const count = this.isMobile ? 650 : 2400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#e0f2fe"),
      new THREE.Color("#22f5d6"),
      new THREE.Color("#38bdf8"),
      new THREE.Color("#a78bfa"),
      new THREE.Color("#fde68a"),
    ];
    for (let i = 0; i < count; i++) {
      const r = 24 + Math.random() * 68;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    this.starfieldMat = new THREE.PointsMaterial({
      size: 0.30,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.40,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.starfield = new THREE.Points(geo, this.starfieldMat);
    this.scene.add(this.starfield);
  }

  _buildAppleStudioEnv() {
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x060a14);

      const addPanel = (col, x, y, z, sx, sy, rx, ry) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(sx, sy),
          new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })
        );
        m.position.set(x, y, z);
        m.rotation.set(rx, ry, 0);
        envScene.add(m);
      };

      // Top cool-white softbox (creates Apple Titanium signature specular curve!)
      addPanel(0xf0f7ff, 0, 12, 4, 18, 8, Math.PI / 2.2, 0);
      // Left sapphire accent softbox
      addPanel(0x64d2ff, -14, 3, 6, 10, 12, 0, Math.PI / 2.6);
      // Right warm champagne-silver studio fill
      addPanel(0xeef2f7, 14, 4, 4, 9, 10, 0, -Math.PI / 2.5);
      // Bottom subtle indigo bounce
      addPanel(0x1e3a5f, 0, -12, 2, 16, 10, -Math.PI / 2, 0);

      const rt = pmrem.fromScene(envScene, 0.04);
      this.scene.environment = rt.texture;
      pmrem.dispose();
    } catch (_) {
      // Fallback gracefully if PMREM unsupported on an older WebView
    }
  }

  _buildCryoSnow() {
    const count = this.isMobile ? 260 : 1600;
    const pos = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 34;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 34;
      speeds[i] = 0.015 + Math.random() * 0.032;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.snowSpeeds = speeds;
    this.snowMat = new THREE.PointsMaterial({
      size: 0.26,
      map: this.glowTex,
      color: 0x94b8db,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.snowPoints = new THREE.Points(geo, this.snowMat);
    this.scene.add(this.snowPoints);
  }

  _buildCoreAndApexStar() {
    this.coreGroup = new THREE.Group();
    this.rootGroup.add(this.coreGroup);

    const badgeC = createAtomBadgeTexture("C", "6", "#38bdf8");
    const badgeF = createAtomBadgeTexture("F", "9", "#22f5d6");

    // =========================================================================
    // 1. SCI-FI × CHEMISTRY CORE: "AMZ 氟碳四面体量子分子核 (C-F₄ Molecular Core)"
    // =========================================================================
    this.crystalSubgroup = new THREE.Group();
    this.moleculeGroup = new THREE.Group();
    this.crystalSubgroup.add(this.moleculeGroup);

    // 1a. Central Carbon Atom (C) — Apple Space Black Brushed Titanium Sphere + Precision Silver Rim
    this.carbonMat = new THREE.MeshStandardMaterial({
      color: 0x161c28,
      emissive: 0x0a2540,
      emissiveIntensity: 0.28,
      metalness: 0.96,
      roughness: 0.14,
      envMapIntensity: 1.85,
    });
    const carbonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, this.isMobile ? 22 : 36, this.isMobile ? 22 : 36),
      this.carbonMat
    );
    this.moleculeGroup.add(carbonMesh);

    const carbonWire = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.012, 10, 64),
      new THREE.MeshBasicMaterial({
        color: 0xdbeafe,
        transparent: true,
        opacity: 0.42,
      })
    );
    carbonWire.rotation.x = Math.PI * 0.38;
    this.carbonWire = carbonWire;
    this.moleculeGroup.add(carbonWire);

    const cSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: badgeC, transparent: true, opacity: 0.82, depthWrite: false })
    );
    cSprite.scale.set(0.80, 0.80, 1);
    cSprite.position.set(0, 0, 0.86);
    this.moleculeGroup.add(cSprite);

    // 1b. Four Tetrahedral Fluorine Atoms (F) — Apple Optical Aqua-Sapphire Crystal Spheres + Titanium Covalent Bonds
    const tetDirs = [
      new THREE.Vector3(1, 1, 1).normalize(),
      new THREE.Vector3(1, -1, -1).normalize(),
      new THREE.Vector3(-1, 1, -1).normalize(),
      new THREE.Vector3(-1, -1, 1).normalize(),
    ];
    const bondLen = 2.18;
    const fCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c7fa6,
      emissive: 0x0ea5c6,
      emissiveIntensity: 0.34,
      metalness: 0.24,
      roughness: 0.09,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.85,
    });
    this.fCoreMat = fCoreMat;
    const fCloudMat = new THREE.MeshPhysicalMaterial({
      color: 0x99e9f2,
      transparent: true,
      opacity: 0.13,
      roughness: 0.06,
      metalness: 0.1,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const bondMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      emissive: 0x1e3a5f,
      emissiveIntensity: 0.22,
      metalness: 0.94,
      roughness: 0.16,
      envMapIntensity: 1.65,
    });
    this.bondMat = bondMat;
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });

    this.bondPulses = [];
    this.fClouds = [];

    tetDirs.forEach((dir, idx) => {
      const fPos = dir.clone().multiplyScalar(bondLen);

      // Glossy optical sapphire-aqua Fluorine crystal sphere
      const fAtom = new THREE.Mesh(
        new THREE.SphereGeometry(0.41, this.isMobile ? 18 : 28, this.isMobile ? 18 : 28),
        fCoreMat
      );
      fAtom.position.copy(fPos);
      this.moleculeGroup.add(fAtom);

      // Subtle Apple optical glass outer shell (clean smooth sphere instead of jagged wireframe!)
      const fCloud = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, this.isMobile ? 14 : 20, this.isMobile ? 14 : 20),
        fCloudMat
      );
      fCloud.position.copy(fPos);
      this.moleculeGroup.add(fCloud);
      this.fClouds.push(fCloud);

      // Floating minimal "9 F" element marker
      const fBadge = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: badgeF, transparent: true, opacity: 0.78, depthWrite: false })
      );
      fBadge.scale.set(0.72, 0.72, 1);
      fBadge.position.copy(dir.clone().multiplyScalar(bondLen + 0.64));
      this.moleculeGroup.add(fBadge);

      // Precision dual parallel titanium covalent bond rods
      const perp = new THREE.Vector3(1, 0, 0).cross(dir);
      if (perp.lengthSq() < 0.01) perp.set(0, 1, 0).cross(dir);
      perp.normalize().multiplyScalar(0.058);

      const b1 = createBondCylinder(perp.clone(), fPos.clone().add(perp), 0.036, bondMat);
      const b2 = createBondCylinder(perp.clone().negate(), fPos.clone().sub(perp), 0.036, bondMat);
      this.moleculeGroup.add(b1, b2);

      // Luminous shared-electron pearl gliding along the C-F covalent bond
      const pBead = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 12), pulseMat);
      this.moleculeGroup.add(pBead);
      this.bondPulses.push({ mesh: pBead, dir, phase: idx * 1.57 });
    });

    // 1c. Outer Organic-Chemistry Hexagonal Fluorocarbon Ring (6 Bond Tubes + 6 Corner Nodes)
    this.hexRingGroup = new THREE.Group();
    const hexR = 3.05;
    const hexPts = [];
    const hexAtomMat = new THREE.MeshStandardMaterial({
      color: 0x2d8bb8,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.34,
      metalness: 0.8,
      roughness: 0.25,
    });
    this.hexAtomMat = hexAtomMat;
    const hexBondMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
    });
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const p = new THREE.Vector3(Math.cos(a) * hexR, 0, Math.sin(a) * hexR);
      hexPts.push(p);
      const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), hexAtomMat);
      node.position.copy(p);
      this.hexRingGroup.add(node);
    }
    for (let i = 0; i < 6; i++) {
      const rod = createBondCylinder(hexPts[i], hexPts[(i + 1) % 6], 0.026, hexBondMat);
      this.hexRingGroup.add(rod);
    }
    this.hexRingGroup.rotation.set(0.32, 0, 0.22);
    this.crystalSubgroup.add(this.hexRingGroup);

    // 1d. 3 Tilted Quantum Electron Orbitals (Bohr-Rutherford Chemistry meets Sci-Fi HUD)
    this.coreRings = [];
    this.coreRingMats = [];
    const orbitalSpecs = [
      { r: 2.85, col: 0x22f5d6, segs: 3, arc: 1.65, rx: 1.05, ry: 0.25 },
      { r: 3.25, col: 0x38bdf8, segs: 4, arc: 1.15, rx: -0.92, ry: 1.05 },
      { r: 3.65, col: 0x818cf8, segs: 2, arc: 2.4, rx: 0.42, ry: -0.95 },
    ];
    orbitalSpecs.forEach((sp, idx) => {
      const gRing = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: sp.col, transparent: true, opacity: 0.38 });
      this.coreRingMats.push(mat);
      for (let s = 0; s < sp.segs; s++) {
        const seg = new THREE.Mesh(new THREE.TorusGeometry(sp.r, 0.025, 8, 40, sp.arc), mat);
        seg.rotation.z = (s * Math.PI * 2) / sp.segs;
        gRing.add(seg);
      }
      // Two opposing orbiting electrons riding each quantum shell
      for (let e = 0; e < 2; e++) {
        const elec = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 10, 10),
          new THREE.MeshBasicMaterial({ color: e === 0 ? 0x93c5fd : sp.col })
        );
        elec.position.set(e === 0 ? sp.r : -sp.r, 0, 0);
        gRing.add(elec);
      }
      gRing.rotation.set(sp.rx, sp.ry, 0);
      this.crystalSubgroup.add(gRing);
      this.coreRings.push(gRing);
    });

    // 1e. Equatorial Chemistry Holographic Telemetry Spectrometer Dial ("9·F·18.998 | C-F4 · 109.5°")
    const dialTex = createChemTechDialTexture(this.isMobile);
    this.hudDialMat = new THREE.MeshBasicMaterial({
      map: dialTex,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const hudDial = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 7.2),
      this.hudDialMat
    );
    hudDial.rotation.x = Math.PI / 2;
    this.hudDial = hudDial;
    this.crystalSubgroup.add(hudDial);

    // Lightweight additive glow halo on mobile (replaces expensive multi-pass bloom at 0 GPU cost!)
    if (!this.useComposer) {
      this.mobileCoreHaloMat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0x1dd6c0,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const haloSp = new THREE.Sprite(this.mobileCoreHaloMat);
      haloSp.scale.set(6.8, 6.8, 1);
      this.crystalSubgroup.add(haloSp);
    }

    this.coreGroup.add(this.crystalSubgroup);

    // =========================================================================
    // 2. APEX FLUORO-MOLECULAR QUANTUM BEACON (Tree & Helix Modes)
    // =========================================================================
    this.starSubgroup = new THREE.Group();
    const miniMol = new THREE.Group();
    const miniC = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 24, 24),
      new THREE.MeshStandardMaterial({
        color: 0x0b1f3b,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.0,
        metalness: 0.9,
        roughness: 0.14,
      })
    );
    miniMol.add(miniC);
    tetDirs.forEach((d) => {
      const p = d.clone().multiplyScalar(1.32);
      const atom = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), fCoreMat);
      atom.position.copy(p);
      miniMol.add(atom);
      miniMol.add(createBondCylinder(new THREE.Vector3(0, 0, 0), p, 0.042, bondMat));
    });
    this.apexStarMesh = miniMol;
    this.starSubgroup.add(miniMol);

    this.apexRings = [];
    [
      { r: 1.85, col: 0x22f5d6, rx: 1.1 },
      { r: 2.2, col: 0xfbbf24, rx: -0.92 },
    ].forEach((sp) => {
      const rg = new THREE.Group();
      for (let s = 0; s < 3; s++) {
        const seg = new THREE.Mesh(
          new THREE.TorusGeometry(sp.r, 0.03, 8, 32, 1.5),
          new THREE.MeshBasicMaterial({ color: sp.col, transparent: true, opacity: 0.82 })
        );
        seg.rotation.z = (s * Math.PI * 2) / 3;
        rg.add(seg);
      }
      rg.rotation.x = sp.rx;
      this.starSubgroup.add(rg);
      this.apexRings.push(rg);
    });

    this.starCoronaMat = new THREE.SpriteMaterial({
      map: this.glowTex,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starCorona = new THREE.Sprite(this.starCoronaMat);
    starCorona.scale.set(4.8, 4.8, 1);
    this.starSubgroup.add(starCorona);
    this.coreGroup.add(this.starSubgroup);

    // Invisible hitbox sphere for clicking the central chemical core
    this.starHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(3.0, 12, 12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.coreGroup.add(this.starHitbox);
  }

  _buildFormationGuides() {
    this.guides = {};

    // A. SPHERE GUIDE
    const sphereG = new THREE.Group();
    const lattice = new THREE.Mesh(
      new THREE.IcosahedronGeometry(7.9, 2),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.075,
      })
    );
    sphereG.add(lattice);
    this.sphereLattice = lattice;

    [
      { r: 10.6, col: 0x22f5d6, rx: Math.PI * 0.42, ry: 0.25 },
      { r: 11.4, col: 0x38bdf8, rx: Math.PI * 0.56, ry: -0.35 },
      { r: 12.1, col: 0x818cf8, rx: Math.PI * 0.48, ry: 0.75 },
    ].forEach((sp) => {
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(sp.r, 0.03, 12, 128),
        new THREE.MeshBasicMaterial({ color: sp.col, transparent: true, opacity: 0.25 })
      );
      torus.rotation.set(sp.rx, sp.ry, 0);
      sphereG.add(torus);
    });
    this.guides.sphere = sphereG;
    this.rootGroup.add(sphereG);

    // B. HELIX GUIDE
    const helixG = new THREE.Group();
    const strandColors = [0x22f5d6, 0x818cf8];
    this.helixTubeMats = [];
    for (let s = 0; s < 2; s++) {
      const pts = [];
      for (let i = 0; i <= 120; i++) {
        const t = i / 120;
        const y = -8.6 + t * 17.2;
        const ang = t * Math.PI * 7.5 + s * Math.PI;
        pts.push(new THREE.Vector3(Math.cos(ang) * 5.4, y, Math.sin(ang) * 5.4));
      }
      const tubeMat = new THREE.MeshStandardMaterial({
        color: strandColors[s],
        emissive: strandColors[s],
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.46,
      });
      this.helixTubeMats.push(tubeMat);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.085, 8, false),
        tubeMat
      );
      helixG.add(tube);
    }
    const rungGeo = new THREE.CylinderGeometry(0.032, 0.032, 10.8, 6);
    const rungMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.22 });
    for (let i = 0; i < 30; i++) {
      const t = (i + 0.5) / 30;
      const rung = new THREE.Mesh(rungGeo, rungMat);
      rung.position.set(0, -8.4 + t * 16.8, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -t * Math.PI * 7.5;
      helixG.add(rung);
    }
    this.guides.helix = helixG;
    this.rootGroup.add(helixG);

    // C. CRYO-CRYSTAL TREE GUIDE
    const treeG = new THREE.Group();
    const goldPts = [];
    for (let i = 0; i <= 160; i++) {
      const t = i / 160;
      const y = 7.9 - t * 16.2;
      const r = 0.5 + Math.pow(t, 0.92) * 8.6;
      const ang = t * Math.PI * 10.5;
      goldPts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
    }
    this.treeGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd9b86c,
      emissive: 0xc27b14,
      emissiveIntensity: 0.52,
      roughness: 0.28,
      metalness: 0.78,
    });
    treeG.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(goldPts), 220, 0.085, 8, false),
        this.treeGoldMat
      )
    );
    const cyanPts = [];
    for (let i = 0; i <= 140; i++) {
      const t = i / 140;
      const y = 7.6 - t * 15.6;
      const r = 0.55 + Math.pow(t, 0.92) * 8.0;
      const ang = -t * Math.PI * 8.0 + Math.PI;
      cyanPts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
    }
    treeG.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cyanPts), 180, 0.05, 8, false),
        new THREE.MeshBasicMaterial({ color: 0x22f5d6, transparent: true, opacity: 0.45 })
      )
    );
    const innerCone = new THREE.Mesh(
      new THREE.ConeGeometry(7.2, 15.6, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9, wireframe: true, transparent: true, opacity: 0.08 })
    );
    innerCone.position.y = -0.2;
    treeG.add(innerCone);
    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(8.9, 0.05, 10, 96),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = -8.4;
    treeG.add(baseRing);
    this.guides.tree = treeG;
    this.rootGroup.add(treeG);

    // D. GWP ORBITAL GALAXY GUIDE
    const galG = new THREE.Group();
    const gCount = this.isMobile ? 900 : 4200;
    const gPos = new Float32Array(gCount * 3);
    const gCol = new Float32Array(gCount * 3);
    const cCore = new THREE.Color("#22f5d6");
    const cMid = new THREE.Color("#818cf8");
    const cRim = new THREE.Color("#fbbf24");
    for (let i = 0; i < gCount; i++) {
      const arm = i % 3;
      const dist = Math.pow(Math.random(), 0.72) * 13.5 + 1.5;
      const angle = (arm * Math.PI * 2) / 3 + dist * 0.42 + (Math.random() - 0.5) * (0.65 + dist * 0.04);
      gPos[i * 3] = Math.cos(angle) * dist;
      gPos[i * 3 + 1] = (Math.random() - 0.5) * (1.8 * (1 - dist / 16));
      gPos[i * 3 + 2] = Math.sin(angle) * dist;
      const t = Math.min(1, dist / 13.5);
      const c = t < 0.5 ? cCore.clone().lerp(cMid, t * 2) : cMid.clone().lerp(cRim, (t - 0.5) * 2);
      gCol[i * 3] = c.r;
      gCol[i * 3 + 1] = c.g;
      gCol[i * 3 + 2] = c.b;
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute("position", new THREE.BufferAttribute(gPos, 3));
    gGeo.setAttribute("color", new THREE.BufferAttribute(gCol, 3));
    this.galaxyPtsMat = new THREE.PointsMaterial({
      size: 0.28,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    galG.add(new THREE.Points(gGeo, this.galaxyPtsMat));
    [
      { r: 4.8, col: 0x22f5d6 },
      { r: 8.8, col: 0xa78bfa },
      { r: 12.2, col: 0xfbbf24 },
    ].forEach((lv) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(lv.r, 0.036, 10, 128),
        new THREE.MeshBasicMaterial({ color: lv.col, transparent: true, opacity: 0.3 })
      );
      ring.rotation.x = Math.PI / 2;
      galG.add(ring);
    });
    this.guides.galaxy = galG;
    this.rootGroup.add(galG);
  }

  _build267Nodes() {
    const n = this.items.length;
    const sortedByGwp = [...this.items].sort((a, b) => a.gwp - b.gwp);
    const gwpRank = new Map(sortedByGwp.map((it, idx) => [it.id, idx / (n - 1)]));

    const featured = this.items.filter((x) => x.featured);
    const others = this.items.filter((x) => !x.featured);

    const treeOrder = new Map();
    featured.forEach((it, idx) => {
      treeOrder.set(it.id, { t: (idx + 0.6) / (featured.length + 0.6), outer: true, k: idx });
    });
    others.forEach((it, idx) => {
      treeOrder.set(it.id, { t: (idx + 0.5) / (others.length + 0.5), outer: false, k: idx });
    });

    const interleaved = [];
    let fi = 0;
    let ni = 0;
    const step = n / Math.max(1, featured.length);
    for (let k = 0; k < n; k++) {
      if (fi < featured.length && (k >= fi * step || ni >= others.length)) {
        interleaved.push(featured[fi++]);
      } else {
        interleaved.push(others[ni++]);
      }
    }
    const sphereIdxMap = new Map(interleaved.map((it, idx) => [it.id, idx]));
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    // Sleek glossy Apple Astronomy star-bead spheres (smooth, studio-lit, never bulky!)
    const orbGeo = new THREE.SphereGeometry(0.112, 14, 10);
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0xd8e4f2,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.22,
      roughness: 0.16,
      metalness: 0.72,
      envMapIntensity: 1.55,
    });
    this.orbMat = orbMat;
    this.orbInstanced = new THREE.InstancedMesh(orbGeo, orbMat, n);
    this.orbInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.rootGroup.add(this.orbInstanced);

    this.spriteGroup = new THREE.Group();
    this.rootGroup.add(this.spriteGroup);
    this.clickableSprites = [];
    this._dummyObj = new THREE.Object3D();
    this._tmpWorldPos = new THREE.Vector3();

    this.nodes = this.items.map((item, i) => {
      const si = sphereIdxMap.get(item.id);
      const colorHex = getItemColor(item);
      const colorObj = new THREE.Color(colorHex);

      // 1. SPHERE
      const ySph = 1 - (si / (n - 1)) * 2;
      const rSlice = Math.sqrt(Math.max(0, 1 - ySph * ySph));
      const thetaSph = goldenAngle * si;
      const radSph = item.featured ? 9.15 : 7.55 + (si % 5) * 0.28;
      const sphere = new THREE.Vector3(
        Math.cos(thetaSph) * rSlice * radSph,
        ySph * radSph,
        Math.sin(thetaSph) * rSlice * radSph
      );

      // 2. HELIX
      const rank = 1 - gwpRank.get(item.id);
      const strand = si % 2;
      const hY = -8.2 + rank * 16.4;
      const hAng = rank * Math.PI * 7.5 + strand * Math.PI;
      const hRad = item.featured ? 5.95 : 4.8 + (si % 4) * 0.35;
      const helix = new THREE.Vector3(Math.cos(hAng) * hRad, hY, Math.sin(hAng) * hRad);

      // 3. CRYO-CRYSTAL TREE
      const to = treeOrder.get(item.id);
      const t = to.t;
      const treeY = 7.4 - t * 15.5;
      const maxConeR = 0.75 + Math.pow(t, 0.92) * 8.2;
      const treeR = to.outer ? maxConeR * 1.03 : maxConeR * (0.56 + (i % 5) * 0.09);
      const treeAng = to.k * goldenAngle * 2.1 + t * Math.PI * 9;
      const tree = new THREE.Vector3(Math.cos(treeAng) * treeR, treeY, Math.sin(treeAng) * treeR);

      // 4. GWP ORBITAL GALAXY
      const logGwp = Math.log10(Math.max(1, item.gwp) + 1) / Math.log10(15000);
      const galR = 4.2 + Math.min(1, logGwp) * 8.6 + ((i % 7) - 3) * 0.22;
      const arm = i % 3;
      const galAng = (arm * Math.PI * 2) / 3 + galR * 0.42 + i * 0.14;
      const galY = ((i % 9) - 4) * 0.28 * (1.25 - galR / 18);
      const galaxy = new THREE.Vector3(Math.cos(galAng) * galR, galY, Math.sin(galAng) * galR);

      const tex = createLabelTexture(item.code, colorHex, item.featured, this.isMobile);
      const spMat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(spMat);
      const baseScaleX = item.featured ? 2.5 : 1.58;
      const baseScaleY = item.featured ? 0.74 : 0.47;
      sprite.scale.set(baseScaleX, baseScaleY, 1);
      sprite.position.copy(sphere);
      sprite.userData = { nodeIndex: i, item };
      this.spriteGroup.add(sprite);
      this.clickableSprites.push(sprite);

      this.orbInstanced.setColorAt(i, colorObj);

      return {
        index: i,
        item,
        colorHex,
        colorObj,
        pos: sphere.clone(),
        vel: new THREE.Vector3(),
        targets: { sphere, helix, tree, galaxy },
        sprite,
        baseScaleX,
        baseScaleY,
        currentBoost: 1.0,
        selectHold: 0,
        pulse: 0,
        matched: true,
      };
    });

    if (this.orbInstanced.instanceColor) {
      this.orbInstanced.instanceColor.needsUpdate = true;
    }

    const linePts = [];
    const featNodes = this.nodes.filter((nd) => nd.item.featured);
    for (let i = 0; i < featNodes.length; i++) {
      for (let j = i + 1; j < featNodes.length; j++) {
        if (featNodes[i].targets.sphere.distanceTo(featNodes[j].targets.sphere) < 4.5) {
          linePts.push(featNodes[i].targets.sphere.clone(), featNodes[j].targets.sphere.clone());
        }
      }
    }
    this.guides.sphere.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(linePts),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2 })
      )
    );
  }

  _buildTargetingReticle() {
    // Soft luminous circular aura glow (no harsh rectangular box!)
    this.reticleGroup = new THREE.Group();
    const aura = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0x22f5d6,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    aura.scale.set(2.4, 2.4, 1);
    this.reticleGroup.add(aura);
    this.reticleGroup.visible = false;
    this.rootGroup.add(this.reticleGroup);
  }

  _buildSupernovaFX() {
    this.shockwave = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, 2),
      new THREE.MeshBasicMaterial({
        color: 0x22f5d6,
        wireframe: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      })
    );
    this.shockwave.visible = false;
    this.rootGroup.add(this.shockwave);
    this.shockwaveAge = -1;

    const fCount = this.isMobile ? 140 : 420;
    const fPos = new Float32Array(fCount * 3);
    const fCol = new Float32Array(fCount * 3);
    this.fwVels = [];
    const cols = [
      new THREE.Color("#fde047"),
      new THREE.Color("#22f5d6"),
      new THREE.Color("#38bdf8"),
      new THREE.Color("#a78bfa"),
    ];
    for (let i = 0; i < fCount; i++) {
      this.fwVels.push(new THREE.Vector3());
      const c = cols[i % cols.length];
      fCol[i * 3] = c.r;
      fCol[i * 3 + 1] = c.g;
      fCol[i * 3 + 2] = c.b;
    }
    const fGeo = new THREE.BufferGeometry();
    fGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
    fGeo.setAttribute("color", new THREE.BufferAttribute(fCol, 3));
    this.fwMat = new THREE.PointsMaterial({
      size: 0.65,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.fwPoints = new THREE.Points(fGeo, this.fwMat);
    this.fwPoints.visible = false;
    this.fwLife = 0;
    this.rootGroup.add(this.fwPoints);
  }

  _spawn3DFireworks(originVec, speedScale = 1.0) {
    const posAttr = this.fwPoints.geometry.getAttribute("position");
    for (let i = 0; i < this.fwVels.length; i++) {
      posAttr.setXYZ(i, originVec.x, originVec.y, originVec.z);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const spd = (0.14 + Math.random() * 0.34) * speedScale;
      this.fwVels[i].set(
        Math.sin(phi) * Math.cos(theta) * spd,
        Math.cos(phi) * spd + 0.06,
        Math.sin(phi) * Math.sin(theta) * spd
      );
    }
    posAttr.needsUpdate = true;
    this.fwPoints.visible = true;
    this.fwLife = 1.0;
    this.fwMat.opacity = 1.0;
  }

  _updateGuideVisibility() {
    Object.entries(this.guides).forEach(([k, grp]) => {
      grp.visible = k === this.mode;
    });
    const isApexMode = this.mode === "tree" || this.mode === "helix";
    this.crystalSubgroup.visible = !isApexMode;
    this.starSubgroup.visible = isApexMode;
    const t = ((this.brightness || 0.62) - 0.2) / 0.8;
    const baseSnow = this.mode === "tree" ? 0.34 : 0.14;
    this.snowMat.opacity = Math.min(0.72, baseSnow * (0.7 + t * 0.9));
  }

  setMode(mode) {
    if (!["sphere", "helix", "tree", "galaxy"].includes(mode)) return;
    this.mode = mode;
    this._updateGuideVisibility();

    for (const nd of this.nodes) {
      nd.vel.add(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.45,
          (Math.random() - 0.5) * 0.45,
          (Math.random() - 0.5) * 0.45
        )
      );
    }

    const mob = this.width < 768 ? 1.2 : 1.0;
    if (mode === "galaxy") {
      this.targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.58, 0, 0));
      this.targetCamZ = 28.5 * mob;
    } else if (mode === "tree") {
      this.targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.06, 0, 0));
      this.targetCamZ = 32.5 * mob;
    } else if (mode === "helix") {
      this.targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.05, 0, 0));
      this.targetCamZ = 32.0 * mob;
    } else {
      this.targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.14, 0, 0));
      this.targetCamZ = 30.5 * mob;
    }
  }

  setLabelFocusMode(mode) {
    this.labelFocusMode = mode === "all" ? "all" : "focus";
  }

  setPausedByView(paused) {
    this._pausedByView = Boolean(paused);
    if (!this._pausedByView) {
      this.clock.getDelta();
    }
  }

  setFilter(fn, isFiltered = false) {
    this.filterFn = fn;
    this.isFilterActive = Boolean(isFiltered);
    for (const nd of this.nodes) {
      nd.matched = fn(nd.item);
    }
  }

  setExplored(set) {
    this.exploredSet = set;
  }

  focusOn(item) {
    const nd = this.nodes.find((n) => n.item.id === item.id);
    if (!nd) return;
    this.selectedId = item.id;
    nd.pulse = 1.0;
    nd.selectHold = 1.1;

    // Smoothly slerp the 3D rootGroup quaternion so this node rotates directly toward the viewer (+Z)!
    const localDir = nd.targets[this.mode].clone().normalize();
    if (localDir.lengthSq() > 0.001) {
      this.targetQuat = new THREE.Quaternion().setFromUnitVectors(localDir, new THREE.Vector3(0, 0, 1));
    }
    this.targetCamZ = this.width < 768 ? 24 : 21.5;
    this._spawn3DFireworks(nd.pos, 0.55);
  }

  igniteSupernova() {
    this.supernovaWave = 0;
    this.shockwave.visible = true;
    this.shockwave.position.copy(this.coreGroup.position);
    this.shockwave.scale.setScalar(0.5);
    this.shockwave.material.opacity = 0.95;
    this.shockwaveAge = 0;
    this._spawn3DFireworks(this.coreGroup.position, 1.35);
  }

  _bindEvents() {
    window.addEventListener("resize", () => {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.camera.aspect = this.width / this.height;
      this.camera.fov = this.width < 768 ? 48 : 46;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.width, this.height);
      if (this.composer) {
        this.composer.setSize(this.width, this.height);
      }
      if (this.bloomPass) {
        this.bloomPass.setSize(
          Math.max(1, Math.floor(this.width * 0.5)),
          Math.max(1, Math.floor(this.height * 0.5))
        );
      }
    });

    document.addEventListener("visibilitychange", () => {
      this._pausedByVisibility = document.hidden;
      if (!document.hidden) {
        this.clock.getDelta();
      }
    });

    const updatePointer = (clientX, clientY) => {
      this.pointer.x = (clientX / this.width) * 2 - 1;
      this.pointer.y = -(clientY / this.height) * 2 + 1;
    };

    const startDrag = (x, y) => {
      this.isDragging = true;
      this.dragDist = 0;
      this._downPos = { x, y };
      this._lastPtr = { x, y };
      this.targetQuat = null;
      this.dragVelX = 0;
      this.dragVelY = 0;
    };

    const moveDrag = (x, y) => {
      const dx = x - this._lastPtr.x;
      const dy = y - this._lastPtr.y;
      this.dragDist += Math.hypot(dx, dy);
      this._lastPtr = { x, y };

      // True free 360° quaternion trackball rotation — zero pole locking!
      const sens = 0.0062;
      const qYaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * sens);
      const qPitch = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy * sens);
      this.rootGroup.quaternion.premultiply(qYaw);
      this.rootGroup.quaternion.premultiply(qPitch);
      this.rootGroup.quaternion.normalize();

      // Store flick momentum & let user's drag direction dynamically steer continuous slow spin!
      this.dragVelY = dx * 0.0045;
      this.dragVelX = dy * 0.0045;
      if (Math.hypot(dx, dy) > 2.2) {
        // World rotation axis corresponding to dragging by (dx, dy) is (dy, dx, 0)
        const dragAxis = new THREE.Vector3(dy, dx, 0);
        if (dragAxis.lengthSq() > 0.01) {
          this.autoAxis.copy(dragAxis.normalize());
          this.currentDirKey = "custom";
          this.onDirectionChange({
            dirKey: "custom",
            paused: !this.autoRotateEnabled,
            labelZh: this.autoRotateEnabled ? "随手控向" : "已暂停",
            labelEn: this.autoRotateEnabled ? "Custom Axis" : "Paused",
          });
        }
      }
    };

    const endDrag = (x, y) => {
      const wasTap = this.isDragging && this.dragDist < 9;
      this.isDragging = false;
      if (!wasTap) return;

      updatePointer(x, y);
      this.raycaster.setFromCamera(this.pointer, this.camera);

      const starHits = this.raycaster.intersectObject(this.starHitbox, false);
      if (starHits.length > 0) {
        this.igniteSupernova();
        this.onIgniteStar();
        return;
      }

      const hits = this.raycaster.intersectObjects(this.clickableSprites, false);
      let valid = hits.find((h) => {
        const nd = this.nodes[h.object.userData.nodeIndex];
        return nd && nd.sprite.visible && (nd.matched || nd.sprite.material.opacity > 0.25);
      });
      let pickedItem = valid ? valid.object.userData.item : null;

      // Mobile finger-tap forgiveness: pick nearest front visible node within 28px if exact sprite missed
      if (!pickedItem && this.isMobile) {
        let bestDist = 28;
        const proj = new THREE.Vector3();
        for (let i = 0; i < this.nodes.length; i++) {
          const nd = this.nodes[i];
          if (!nd.sprite.visible || !nd.matched) continue;
          proj.copy(nd.sprite.position).applyQuaternion(this.rootGroup.quaternion);
          if (proj.z < -2) continue;
          proj.project(this.camera);
          const sx = (proj.x * 0.5 + 0.5) * this.width;
          const sy = (-proj.y * 0.5 + 0.5) * this.height;
          const dist = Math.hypot(sx - x, sy - y);
          if (dist < bestDist) {
            bestDist = dist;
            pickedItem = nd.item;
          }
        }
      }

      if (pickedItem) {
        this.focusOn(pickedItem);
        this.onSelectItem(pickedItem);
      }
    };

    // Mouse controls
    this.canvas.addEventListener("mousedown", (e) => startDrag(e.clientX, e.clientY));
    this.canvas.addEventListener("mouseleave", () => {
      this.hoveredId = null;
      this.starHovered = false;
    });
    window.addEventListener("mousemove", (e) => {
      if (this.isDragging) {
        moveDrag(e.clientX, e.clientY);
        return;
      }
      // Skip expensive hover raycasting on touch/mobile devices
      if (this.isMobile) return;
      if (e.target !== this.canvas) {
        this.hoveredId = null;
        this.starHovered = false;
        return;
      }
      updatePointer(e.clientX, e.clientY);
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const starHits = this.raycaster.intersectObject(this.starHitbox, false);
      if (starHits.length > 0) {
        this.starHovered = true;
        this.hoveredId = null;
        this.canvas.style.cursor = "pointer";
        return;
      }
      this.starHovered = false;
      const hits = this.raycaster.intersectObjects(this.clickableSprites, false);
      const valid = hits.find((h) => {
        const nd = this.nodes[h.object.userData.nodeIndex];
        return nd && (nd.matched || nd.sprite.material.opacity > 0.25);
      });
      this.hoveredId = valid ? valid.object.userData.item.id : null;
      this.canvas.style.cursor = valid ? "pointer" : "grab";
    });
    window.addEventListener("mouseup", (e) => {
      if (this.isDragging) endDrag(e.clientX, e.clientY);
    });

    // Touch controls (1-finger free 360° trackball + 2-finger pinch zoom)
    this.canvas.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 2) {
          this.isDragging = false;
          this._pinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        } else if (e.touches.length === 1) {
          startDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    this.canvas.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length === 2) {
          e.preventDefault();
          const d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          if (this._pinchDist > 0 && d > 0) {
            const ratio = Math.pow(this._pinchDist / d, 1.48);
            this.targetCamZ = Math.max(8.5, Math.min(48, this.targetCamZ * ratio));
          }
          this._pinchDist = d;
        } else if (this.isDragging && e.touches.length === 1) {
          e.preventDefault();
          moveDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: false }
    );
    this.canvas.addEventListener(
      "touchend",
      (e) => {
        if (this.isDragging && e.changedTouches.length) {
          endDrag(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
        this._pinchDist = 0;
      },
      { passive: true }
    );

    // Smooth & Responsive Wheel Zoom (faster zoom in/out speed)
    this.canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        this.targetCamZ = Math.max(8.5, Math.min(48, this.targetCamZ + e.deltaY * 0.036));
      },
      { passive: false }
    );
  }

  _loop() {
    this._raf = requestAnimationFrame(this._loop);
    if (this._pausedByVisibility || this._pausedByView) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.time += dt;

    // 1. Camera Smooth & Snappy Zoom + Free 360° Quaternion Rotation
    const camLerp = 1 - Math.exp(-11.5 * dt);
    this.camera.position.z += (this.targetCamZ - this.camera.position.z) * camLerp;
    this.camera.position.y += (this.targetCamY - this.camera.position.y) * camLerp;
    this.camera.lookAt(0, 0, 0);

    if (!this.isDragging) {
      if (this.targetQuat) {
        this.rootGroup.quaternion.slerp(this.targetQuat, 0.075);
        if (this.rootGroup.quaternion.angleTo(this.targetQuat) < 0.008) {
          this.targetQuat = null;
        }
      } else {
        // Apply residual flick momentum with silky damping
        if (Math.abs(this.dragVelX) > 0.0001 || Math.abs(this.dragVelY) > 0.0001) {
          const qY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.dragVelY);
          const qX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), this.dragVelX);
          this.rootGroup.quaternion.premultiply(qY);
          this.rootGroup.quaternion.premultiply(qX);
          this.dragVelX *= 0.92;
          this.dragVelY *= 0.92;
        }
        // Serene slow auto-rotation along user-selected 3D axis
        if (this.autoRotateEnabled) {
          const stepAngle = this.baseSpinRate * this.speedMultiplier * dt;
          const qAuto = new THREE.Quaternion().setFromAxisAngle(this.autoAxis, stepAngle);
          this.rootGroup.quaternion.premultiply(qAuto);
        }
        this.rootGroup.quaternion.normalize();
      }
    }

    // 2. Dynamic Lights, Starfield & Cryo-Snow
    this.lightCyan.position.x = Math.cos(this.time * 0.45) * 11;
    this.lightCyan.position.z = Math.sin(this.time * 0.45) * 11;
    this.lightGold.position.x = Math.cos(-this.time * 0.35 + 2) * 10;
    this.lightGold.position.z = Math.sin(-this.time * 0.35 + 2) * 10;
    this.starfield.rotation.y += dt * 0.008;

    const snowPos = this.snowPoints.geometry.getAttribute("position");
    const fallMult = this.mode === "tree" ? 1.25 : 0.4;
    for (let i = 0; i < this.snowSpeeds.length; i++) {
      let y = snowPos.getY(i) - this.snowSpeeds[i] * fallMult;
      if (y < -14) y = 14;
      snowPos.setY(i, y);
    }
    snowPos.needsUpdate = true;

    // 3. Sci-Fi × Fluorochemical C-F4 Core Kinetic Animation
    const starTargetY = this.mode === "tree" ? 8.85 : this.mode === "helix" ? 9.45 : 0;
    this.coreGroup.position.y += (starTargetY - this.coreGroup.position.y) * 0.09;
    const corePulse = 1 + 0.035 * Math.sin(this.time * 2.8) + (this.starHovered ? 0.14 : 0);
    this.coreGroup.scale.setScalar(corePulse);

    // Gentle molecular vibration & rotation of the C-F4 tetrahedron
    this.moleculeGroup.rotation.y += dt * 0.42;
    this.moleculeGroup.rotation.x += dt * 0.18;
    if (this.carbonWire) this.carbonWire.rotation.y -= dt * 0.7;
    if (this.fClouds) {
      this.fClouds.forEach((fc, i) => {
        fc.rotation.y += dt * (0.9 + i * 0.15);
        fc.rotation.x -= dt * 0.6;
      });
    }
    // Shared electron pairs pulsing back and forth along each C-F covalent bond!
    if (this.bondPulses) {
      this.bondPulses.forEach((bp) => {
        const t = 0.28 + 0.56 * (0.5 + 0.5 * Math.sin(this.time * 3.4 + bp.phase));
        bp.mesh.position.copy(bp.dir).multiplyScalar(2.18 * t);
      });
    }
    if (this.hexRingGroup) {
      this.hexRingGroup.rotation.y -= dt * 0.28;
    }
    if (this.hudDial) {
      this.hudDial.rotation.z -= dt * 0.22;
    }
    this.coreRings.forEach((ring, i) => {
      ring.rotation.z += dt * (i % 2 === 0 ? 0.95 : -0.75) * (1 + i * 0.12);
      ring.rotation.x += dt * (0.18 - i * 0.05);
    });
    this.apexStarMesh.rotation.y += dt * 0.9;
    if (this.apexRings) {
      this.apexRings.forEach((rg, i) => {
        rg.rotation.z += dt * (i === 0 ? 1.3 : -1.0);
        rg.rotation.y += dt * 0.35;
      });
    }

    if (this.sphereLattice) this.sphereLattice.rotation.y -= dt * 0.04;
    if (this.guides.tree.visible) this.guides.tree.rotation.y += dt * 0.12;
    if (this.guides.galaxy.visible) this.guides.galaxy.rotation.y += dt * 0.06;

    // 4. Spring-Morph all 267 3D Nodes & Orbs
    const k = 0.075;
    const damp = 0.80;
    let selectedNode = null;

    for (let i = 0; i < this.nodes.length; i++) {
      const nd = this.nodes[i];
      const tgt = nd.targets[this.mode];

      nd.vel.x = (nd.vel.x + (tgt.x - nd.pos.x) * k) * damp;
      nd.vel.y = (nd.vel.y + (tgt.y - nd.pos.y) * k) * damp;
      nd.vel.z = (nd.vel.z + (tgt.z - nd.pos.z) * k) * damp;
      nd.pos.add(nd.vel);

      if (nd.pulse > 0) nd.pulse = Math.max(0, nd.pulse - dt * 1.2);
      if (this.supernovaWave >= 0) {
        const waveNorm = (9.5 - nd.pos.y) / 19.0;
        if (Math.abs(this.supernovaWave - waveNorm) < 0.13) {
          nd.pulse = 1.0;
        }
      }

      const isSel = nd.item.id === this.selectedId;
      const isHov = nd.item.id === this.hoveredId;
      const isExp = this.exploredSet.has(nd.item.id);
      if (isSel) selectedNode = nd;

      if (nd.selectHold > 0) nd.selectHold = Math.max(0, nd.selectHold - dt);

      // Gentle 3D depth-based opacity scaled by live brightness switcher
      this._tmpWorldPos.copy(nd.pos).applyQuaternion(this.rootGroup.quaternion);
      const depthT = THREE.MathUtils.clamp((this._tmpWorldPos.z + 10.5) / 21.0, 0, 1);

      // Readable density control:
      // - Mobile default ("focus"): show featured/supply models + any active filter/search/selected model
      // - Desktop default ("focus"): hide minor rear-hemisphere labels so foreground codes stay ultra-legible!
      const isPriority = isSel || isHov || nd.selectHold > 0 || nd.pulse > 0.05;
      let hideLabel = false;
      if (!isPriority) {
        if (!nd.matched) {
          hideLabel = this.isMobile || this.isFilterActive;
        } else if (this.labelFocusMode === "focus" && !this.isFilterActive) {
          if (this.isMobile) {
            hideLabel = !nd.item.featured || depthT < 0.24;
          } else {
            hideLabel = !nd.item.featured && depthT < 0.56;
          }
        } else if (this.isMobile) {
          hideLabel = !nd.item.featured && depthT < 0.34;
        }
      }

      nd.sprite.visible = !hideLabel;
      if (!hideLabel) {
        nd.sprite.position.set(nd.pos.x, nd.pos.y + 0.40, nd.pos.z);

        // Selected or hovered model code always renders cleanly in front — never obscured by any orb!
        const priorityFront = isSel || isHov || nd.selectHold > 0;
        nd.sprite.material.depthTest = !priorityFront;
        nd.sprite.renderOrder = priorityFront ? 12 : 2;

        // Enlarge cleanly when hovered or selected; slowly ease back to 1.0x when mouse moves away!
        const targetBoost = isHov
          ? isSel
            ? 1.72
            : 1.58
          : nd.selectHold > 0
            ? 1.66
            : 1.0 + nd.pulse * 0.22;
        const scaleRate =
          targetBoost > nd.currentBoost
            ? 1 - Math.exp(-10.5 * dt) // brisk enlarge
            : 1 - Math.exp(-1.85 * dt); // slow, silky recovery after mouse moves away
        nd.currentBoost += (targetBoost - nd.currentBoost) * scaleRate;
        nd.sprite.scale.set(nd.baseScaleX * nd.currentBoost, nd.baseScaleY * nd.currentBoost, 1);

        const baseOp = nd.matched
          ? nd.item.featured
            ? (0.42 + depthT * 0.48) * this.labelOpacityScale
            : (0.20 + depthT * 0.42) * this.labelOpacityScale
          : 0.06;
        const targetOp =
          isHov || nd.selectHold > 0 || nd.pulse > 0.15
            ? Math.min(0.99, 0.96 * Math.max(0.94, this.labelOpacityScale))
            : Math.min(0.96, baseOp);
        const opRate = targetOp > nd.sprite.material.opacity ? 0.18 : 0.06;
        nd.sprite.material.opacity += (targetOp - nd.sprite.material.opacity) * opRate;
      }

      this._dummyObj.position.copy(nd.pos);
      const orbScale =
        (nd.item.featured ? 1.05 : 0.68) *
        (nd.matched ? 1.0 : 0.28) *
        (1 + nd.pulse * 0.75 + (isExp ? 0.18 : 0) + (isSel ? 0.30 : 0));
      this._dummyObj.scale.setScalar(orbScale);
      if (!this.isMobile) {
        this._dummyObj.rotation.set(this.time + i * 0.1, this.time * 0.7 + i * 0.2, 0);
      }
      this._dummyObj.updateMatrix();
      this.orbInstanced.setMatrixAt(i, this._dummyObj.matrix);
    }
    this.orbInstanced.instanceMatrix.needsUpdate = true;

    // 5. Targeting 3D Reticle
    if (selectedNode) {
      this.reticleGroup.visible = true;
      this.reticleGroup.position.copy(selectedNode.pos);
      this.reticleGroup.rotation.z += dt * 1.6;
      this.reticleGroup.rotation.y += dt * 1.0;
    } else {
      this.reticleGroup.visible = false;
    }

    // 6. Supernova Wave & 3D Fireworks
    if (this.supernovaWave >= 0) {
      this.supernovaWave += dt * 1.35;
      if (this.supernovaWave > 1.35) this.supernovaWave = -1;
    }
    if (this.shockwaveAge >= 0) {
      this.shockwaveAge += dt * 1.4;
      this.shockwave.scale.setScalar(0.6 + this.shockwaveAge * 16);
      this.shockwave.rotation.y += dt * 2.0;
      this.shockwave.material.opacity = Math.max(0, 0.85 * (1 - this.shockwaveAge));
      if (this.shockwaveAge >= 1) {
        this.shockwaveAge = -1;
        this.shockwave.visible = false;
      }
    }
    if (this.fwLife > 0) {
      this.fwLife -= dt * 0.65;
      const posAttr = this.fwPoints.geometry.getAttribute("position");
      for (let i = 0; i < this.fwVels.length; i++) {
        const v = this.fwVels[i];
        posAttr.setXYZ(i, posAttr.getX(i) + v.x, posAttr.getY(i) + v.y, posAttr.getZ(i) + v.z);
        v.y -= 0.0045;
        v.multiplyScalar(0.982);
      }
      posAttr.needsUpdate = true;
      this.fwMat.opacity = Math.max(0, this.fwLife);
      if (this.fwLife <= 0) this.fwPoints.visible = false;
    }

    // 7. Render: Direct single-pass WebGL on mobile (60fps!), UnrealBloom composer on desktop!
    if (this.useComposer && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    if (!this._readyFired) {
      this._readyFired = true;
      this.onReady();
    }
  }
}
