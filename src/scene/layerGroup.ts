import * as THREE from 'three';
import { EXPLODE } from '../config/dimensions';

const DIM_OPACITY = 0.07; // PROJECT-PACK FR-02: unselected layers fade to about 7%
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

interface ManagedMaterial {
  mat: THREE.MeshStandardMaterial;
  baseOpacity: number;
  baseEmissive: THREE.Color;
  baseEmissiveIntensity: number;
}

/**
 * One layer of the model (e.g. "sheath"): a bunch of meshes that move, fade and glow together.
 * Materials are cloned so changing one layer never changes another.
 */
export class LayerGroup {
  readonly meshes: THREE.Mesh[] = [];
  private mats: ManagedMaterial[] = [];
  private dim = 0; // 0 = normal, 1 = faded
  private glow = 0; // 0 = normal, 1 = highlighted
  private dimTarget = 0;
  private glowTarget = 0;
  private shiftAxis = new THREE.Vector3(1, 0, 0);

  constructor(
    readonly id: string,
    readonly objects: THREE.Object3D[],
    private readonly shiftAtOne: number,
    private readonly rank: number,
    private readonly rankCount: number,
    private readonly highlightColor: THREE.Color,
  ) {
    for (const o of objects) {
      o.traverse((c) => {
        if (!(c instanceof THREE.Mesh)) return;
        const src = c.material as THREE.MeshStandardMaterial;
        const mat = src.clone();
        c.material = mat;
        c.userData.layerId = id;
        this.meshes.push(c);
        this.mats.push({
          mat,
          baseOpacity: mat.opacity,
          baseEmissive: mat.emissive.clone(),
          baseEmissiveIntensity: mat.emissiveIntensity,
        });
      });
    }
    this.apply();
  }

  /** Explode slider t in 0..1 -> shift along the axis, inner layers first, each with easing. */
  setExplode(t: number, startPositions: Map<THREE.Object3D, THREE.Vector3>): void {
    const span = 1 - EXPLODE.stagger * (this.rankCount - 1);
    const local = Math.min(1, Math.max(0, (t - EXPLODE.stagger * this.rank) / span));
    const shift = this.shiftAtOne * easeOutCubic(local);
    for (const o of this.objects) {
      const start = startPositions.get(o)!;
      o.position.copy(start).addScaledVector(this.shiftAxis, shift);
    }
  }

  setState(state: 'normal' | 'selected' | 'dim'): void {
    this.dimTarget = state === 'dim' ? 1 : 0;
    this.glowTarget = state === 'selected' ? 1 : 0;
  }

  /** Called every frame. 250 ms ease (PROJECT-PACK §4.8); instant when reduced motion. */
  update(dtSeconds: number, instant: boolean): boolean {
    const k = instant ? 1 : 1 - Math.exp(-dtSeconds / 0.08);
    const before = this.dim + this.glow;
    this.dim += (this.dimTarget - this.dim) * k;
    this.glow += (this.glowTarget - this.glow) * k;
    if (Math.abs(this.dim - this.dimTarget) < 0.002) this.dim = this.dimTarget;
    if (Math.abs(this.glow - this.glowTarget) < 0.002) this.glow = this.glowTarget;
    const changed = before !== this.dim + this.glow;
    if (changed) this.apply();
    return changed;
  }

  private apply(): void {
    for (const m of this.mats) {
      const opacity = m.baseOpacity * (1 - this.dim * (1 - DIM_OPACITY));
      m.mat.opacity = opacity;
      m.mat.transparent = opacity < 0.999;
      m.mat.depthWrite = opacity > 0.6; // transparent layers must not hide what is behind them
      m.mat.emissive.copy(m.baseEmissive).lerp(this.highlightColor, this.glow * 0.6);
      m.mat.emissiveIntensity = m.baseEmissiveIntensity + this.glow * 0.5;
    }
  }

  /** Free GPU memory (cloned materials). Geometry is freed by the owner of the model. */
  dispose(): void {
    for (const m of this.mats) m.mat.dispose();
    this.mats = [];
  }
}
