import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildFiber, type ModelPart } from './fiber';
import { loadCable } from './cable';
import { TIERS, lowerTier, pickInitialTier, type Tier } from './quality';
import type { Mode } from '../config/layers';

const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export interface SceneEvents {
  onSelect?: (layerId: string | null) => void;
  onContextLost?: () => void;
  onContextRestored?: () => void;
  onQuality?: (tier: Tier) => void;
}

interface ActivePart extends ModelPart {
  start: Map<THREE.Object3D, THREE.Vector3>;
}

/**
 * The 3D viewer. Small public API (PROJECT-PACK P2):
 *   setMode('fiber'|'cable'), selectLayer(id|null), setExplode(t 0..1), setQuality(tier)
 * Renderer creation lives only here, so a WebGPU option can be added later.
 */
export class OptiCoreScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 2000);
  private controls: OrbitControls;
  private parts: Partial<Record<Mode, ActivePart>> = {};
  private mode: Mode = 'cable';
  private explode = 0;
  private selected: string | null = null;
  private tier: Tier;
  private raf = 0;
  private last = performance.now();
  private resumeTimer = 0;
  private reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private camAnim: { t0: number; fromT: THREE.Vector3; toT: THREE.Vector3; fromD: number; toD: number } | null = null;
  private fps = { frames: 0, since: performance.now(), checks: 0 };
  private disposed = false;
  private readonly ray = new THREE.Raycaster();

  constructor(private readonly canvas: HTMLCanvasElement, private readonly events: SceneEvents = {}) {
    this.tier = pickInitialTier();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: TIERS[this.tier].antialias, alpha: true });
    this.renderer.setClearAlpha(0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.applyPixelRatio();

    // Soft studio environment made in code (no external file needed).
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // 3-point lighting (PROJECT-PACK §4.6): key, fill, cool rim.
    const key = new THREE.DirectionalLight(0xffffff, 1.0); key.position.set(40, 60, 40);
    const fill = new THREE.DirectionalLight(0xffffff, 0.35); fill.position.set(-40, 10, 30);
    const rim = new THREE.DirectionalLight(0x9fd8ff, 0.6); rim.position.set(-10, 20, -60);
    this.scene.add(key, fill, rim);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false; // two-finger drag = zoom only (PACK §4.7)
    this.controls.minPolarAngle = THREE.MathUtils.degToRad(15);
    this.controls.maxPolarAngle = THREE.MathUtils.degToRad(165);
    this.controls.autoRotate = !this.reducedMotion;
    this.controls.autoRotateSpeed = 1.43; // ~0.15 rad/s
    this.controls.addEventListener('start', () => { this.controls.autoRotate = false; clearTimeout(this.resumeTimer); });
    this.controls.addEventListener('end', () => {
      if (this.reducedMotion) return;
      this.resumeTimer = window.setTimeout(() => (this.controls.autoRotate = true), 4000);
    });

    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('dblclick', this.resetView);
    canvas.addEventListener('webglcontextlost', this.onLost);
    canvas.addEventListener('webglcontextrestored', this.onRestored);
    window.addEventListener('keydown', this.onKey);

    this.raf = requestAnimationFrame(this.tick);
  }

  // ---- public API ---------------------------------------------------------
  async init(): Promise<void> {
    this.parts.fiber = this.register(buildFiber(TIERS[this.tier]));
    this.parts.cable = this.register(await loadCable(`${import.meta.env.BASE_URL}models/cable.glb`));
    this.setMode(this.mode);
  }

  setMode(mode: Mode): void {
    this.mode = mode;
    this.selected = null;
    for (const [m, p] of Object.entries(this.parts) as [Mode, ActivePart][]) {
      if (m === mode) this.scene.add(p.root); else this.scene.remove(p.root);
    }
    this.explode = 0;
    this.layout();
    this.resetView();
    this.events.onSelect?.(null);
  }

  getMode(): Mode { return this.mode; }

  selectLayer(id: string | null): void {
    this.selected = this.selected === id ? null : id;
    const part = this.parts[this.mode];
    if (!part) return;
    for (const l of part.layers) {
      l.setState(this.selected === null ? 'normal' : l.id === this.selected ? 'selected' : 'dim');
    }
    if (this.selected) this.focusOn(this.selected);
    this.events.onSelect?.(this.selected);
  }

  setExplode(t: number): void {
    this.explode = Math.min(1, Math.max(0, t));
    this.layout();
    if (this.selected) this.focusOn(this.selected, true);
    else this.fitCamera(true);
  }

  setQuality(tier: Tier): void {
    this.tier = tier;
    this.applyPixelRatio();
    this.events.onQuality?.(tier);
  }

  getQuality(): Tier { return this.tier; }

  resize(width: number, height: number): void {
    if (width === 0 || height === 0) return;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.fitCamera(true);
  }

  /** Draw-call and triangle counts, for the performance budget (PACK §4.12). */
  stats(): { calls: number; triangles: number } {
    return { calls: this.renderer.info.render.calls, triangles: this.renderer.info.render.triangles };
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.resumeTimer);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('dblclick', this.resetView);
    this.canvas.removeEventListener('webglcontextlost', this.onLost);
    this.canvas.removeEventListener('webglcontextrestored', this.onRestored);
    window.removeEventListener('keydown', this.onKey);
    this.controls.dispose();
    Object.values(this.parts).forEach((p) => p?.dispose());
    this.scene.environment?.dispose();
    this.renderer.dispose();
  }

  // ---- internals ----------------------------------------------------------
  private register(part: ModelPart): ActivePart {
    const start = new Map<THREE.Object3D, THREE.Vector3>();
    part.layers.forEach((l) => l.objects.forEach((o) => start.set(o, o.position.clone())));
    return { ...part, start };
  }

  private layout(): void {
    const part = this.parts[this.mode];
    part?.layers.forEach((l) => l.setExplode(this.explode, part.start));
  }

  private applyPixelRatio(): void {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, TIERS[this.tier].maxPixelRatio));
  }

  /** Bounding box of what is currently shown (all layers, or just the selected one). */
  private boundsOf(layerId: string | null): THREE.Box3 {
    const part = this.parts[this.mode]!;
    const box = new THREE.Box3();
    part.root.updateMatrixWorld(true);
    for (const l of part.layers) {
      if (layerId && l.id !== layerId) continue;
      l.objects.forEach((o) => box.expandByObject(o));
    }
    return box;
  }

  private fitDistance(box: THREE.Box3): number {
    const size = box.getSize(new THREE.Vector3());
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * this.camera.aspect);
    const radius = Math.max(size.length() * 0.5, 1);
    // Fit the sphere in the narrower field of view; phones in portrait get ~20% more room (PACK §4.7).
    const d = radius / Math.sin(Math.min(vFov, hFov) / 2);
    return d * (this.camera.aspect < 1 ? 1.2 : 1) * 0.85;
  }

  private fitCamera(immediate: boolean): void {
    if (!this.parts[this.mode]) return;
    const box = this.boundsOf(null);
    this.moveCamera(box.getCenter(new THREE.Vector3()), this.fitDistance(box), immediate);
  }

  private focusOn(id: string, immediate = false): void {
    const box = this.boundsOf(id);
    const whole = this.boundsOf(null);
    // Look at the layer but keep enough distance to still see the whole model.
    this.moveCamera(box.getCenter(new THREE.Vector3()), this.fitDistance(whole) * 0.85, immediate);
  }

  private moveCamera(target: THREE.Vector3, distance: number, immediate: boolean): void {
    this.controls.minDistance = distance * 0.35;
    this.controls.maxDistance = distance * 2.5;
    if (immediate || this.reducedMotion) {
      const dir = this.camera.position.clone().sub(this.controls.target).normalize();
      this.controls.target.copy(target);
      this.camera.position.copy(target).addScaledVector(dir, distance);
      this.camAnim = null;
      return;
    }
    this.camAnim = {
      t0: performance.now(), fromT: this.controls.target.clone(), toT: target,
      fromD: this.camera.position.distanceTo(this.controls.target), toD: distance,
    };
  }

  private resetView = (): void => {
    this.camera.position.set(0, 0.35, 1).normalize().multiplyScalar(100);
    this.controls.target.set(0, 0, 0);
    if (this.parts[this.mode]) this.fitCamera(true);
    this.selected = null;
    this.parts[this.mode]?.layers.forEach((l) => l.setState('normal'));
    this.events.onSelect?.(null);
  };

  private onPointerDown = (e: PointerEvent): void => { this.downX = e.clientX; this.downY = e.clientY; };

  private onPointerUp = (e: PointerEvent): void => {
    // A tap, not the end of a drag: OrbitControls leaves the pointer where it started.
    const moved = Math.hypot(e.clientX - this.downX, e.clientY - this.downY);
    if (moved > 6) return;
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(ndc, this.camera);
    const part = this.parts[this.mode];
    if (!part) return;
    const meshes = part.layers.flatMap((l) => l.meshes);
    // Skip layers that are faded out: you should not select something you can barely see.
    const hit = this.ray.intersectObjects(meshes, false).find((h) => {
      const m = h.object as THREE.Mesh;
      return (m.material as THREE.Material).opacity > 0.3;
    });
    if (hit) this.selectLayer(hit.object.userData.layerId as string);
    else if (this.selected) this.selectLayer(this.selected); // tap on empty space clears
  };
  private downX = 0;
  private downY = 0;

  private onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && this.selected) this.selectLayer(this.selected);
  };

  private onLost = (e: Event): void => { e.preventDefault(); cancelAnimationFrame(this.raf); this.events.onContextLost?.(); };
  private onRestored = (): void => {
    this.raf = requestAnimationFrame(this.tick);
    this.events.onContextRestored?.();
  };

  private tick = (now: number): void => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.tick);
    if (document.hidden) return;
    const dt = Math.min((now - this.last) / 1000, 0.1);
    this.last = now;

    if (this.camAnim) {
      const k = Math.min(1, (now - this.camAnim.t0) / 600); // 600 ms, PACK §4.8
      const e = easeInOutCubic(k);
      const a = this.camAnim;
      const dir = this.camera.position.clone().sub(this.controls.target).normalize();
      this.controls.target.lerpVectors(a.fromT, a.toT, e);
      this.camera.position.copy(this.controls.target).addScaledVector(dir, THREE.MathUtils.lerp(a.fromD, a.toD, e));
      if (k >= 1) this.camAnim = null;
    }
    this.parts[this.mode]?.layers.forEach((l) => l.update(dt, this.reducedMotion));
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.watchFps(now);
  };

  /** During the first seconds, drop one quality tier if the frame rate is under 40 (PACK §4.11). */
  private watchFps(now: number): void {
    this.fps.frames++;
    if (now - this.fps.since < 2000) return;
    const fps = (this.fps.frames * 1000) / (now - this.fps.since);
    this.fps = { frames: 0, since: now, checks: this.fps.checks + 1 };
    if (fps < 40 && this.tier !== 'low' && this.fps.checks <= 3) this.setQuality(lowerTier(this.tier));
  }
}
