import * as THREE from 'three';
import { EXPLODE, FIBER_DISPLAY_RATIO, FIBER_MODEL } from '../config/dimensions';
import { layersFor } from '../config/layers';
import { LayerGroup } from './layerGroup';
import type { TierSettings } from './quality';

export interface ModelPart {
  root: THREE.Group;
  layers: LayerGroup[];
  /** Cleanup for geometries this part created itself. */
  dispose(): void;
}

/**
 * Fiber_Group (PROJECT-PACK §4.3): Core, Cladding and Coating as concentric shells.
 * Radii follow the DISPLAY ratio 1:3:5 (diameters), so the thin core stays visible.
 * Real sizes are ~8 : 125 : 250 µm, see FIBER_REAL: the UI says the sizes are exaggerated.
 */
export function buildFiber(tier: TierSettings): ModelPart {
  const root = new THREE.Group();
  root.name = 'Fiber_Group';
  const L = FIBER_MODEL.length;
  const unit = 0.5; // radius of 1 ratio part
  const rCore = FIBER_DISPLAY_RATIO.core * unit;
  const rClad = FIBER_DISPLAY_RATIO.cladding * unit;
  const rCoat = FIBER_DISPLAY_RATIO.coating * unit;
  const seg = tier.radialSegments;
  const geometries: THREE.BufferGeometry[] = [];
  const info = Object.fromEntries(layersFor('fiber').map((l) => [l.id, l]));

  // A hollow shell = a rectangle (r_in..r_out by 0..L) spun around the axis.
  const shell = (rIn: number, rOut: number): THREE.BufferGeometry => {
    const profile = [
      new THREE.Vector2(rIn, 0), new THREE.Vector2(rOut, 0), new THREE.Vector2(rOut, L),
      new THREE.Vector2(rIn, L), new THREE.Vector2(rIn, 0),
    ];
    const g = new THREE.LatheGeometry(profile, seg);
    g.translate(0, -L / 2, 0);
    g.rotateZ(-Math.PI / 2); // lathe axis is Y; the cable scene runs along X
    geometries.push(g);
    return g;
  };
  const rod = (r: number): THREE.BufferGeometry => {
    const g = new THREE.CylinderGeometry(r, r, L, seg);
    g.rotateZ(-Math.PI / 2);
    geometries.push(g);
    return g;
  };

  const mk = (name: string, geo: THREE.BufferGeometry, color: string, opts: THREE.MeshPhysicalMaterialParameters) => {
    const mat = new THREE.MeshPhysicalMaterial({ color, side: THREE.DoubleSide, ...opts });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = name;
    root.add(mesh);
    return mesh;
  };

  const core = mk('Core', rod(rCore), info.core.color, {
    emissive: new THREE.Color(info.core.color), emissiveIntensity: 0.6, roughness: 0.1,
  });
  const clad = mk('Cladding', shell(rCore + 0.01, rClad), info.cladding.color,
    tier.transmission
      ? { transmission: 0.9, ior: 1.46, thickness: 0.5, roughness: 0.05 }
      : { transparent: true, opacity: 0.4, roughness: 0.05 });
  const coat = mk('Coating', shell(rClad + 0.01, rCoat), info.coating.color, {
    transparent: true, opacity: 0.55, roughness: 0.35, clearcoat: 0.3,
  });
  clad.renderOrder = 1;
  coat.renderOrder = 2;

  const count = Object.keys(EXPLODE.fiberRank).length;
  const layers = [
    new LayerGroup('core', [core], EXPLODE.fiber.core, EXPLODE.fiberRank.core, count, new THREE.Color(info.core.color)),
    new LayerGroup('cladding', [clad], EXPLODE.fiber.cladding, EXPLODE.fiberRank.cladding, count, new THREE.Color(info.cladding.color)),
    new LayerGroup('coating', [coat], EXPLODE.fiber.coating, EXPLODE.fiberRank.coating, count, new THREE.Color(info.coating.color)),
  ];

  return {
    root,
    layers,
    dispose() {
      geometries.forEach((g) => g.dispose());
      layers.forEach((l) => l.dispose());
    },
  };
}
