import * as THREE from 'three';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EXPLODE } from '../config/dimensions';
import { layersFor } from '../config/layers';
import { LayerGroup } from './layerGroup';
import type { ModelPart } from './fiber';

/**
 * Loads the cable modelled in Blender (tools/blender/build_cable.py) and sorts every mesh
 * into a layer by its node name (PROJECT-PACK §4.3).
 * The .glb stores the cable along Y (glTF is Y-up); we turn it to lie along X.
 */
export async function loadCable(url: string): Promise<ModelPart> {
  const draco = new DRACOLoader().setDecoderPath(`${import.meta.env.BASE_URL}draco/`);
  const loader = new GLTFLoader().setDRACOLoader(draco);
  const gltf = await loader.loadAsync(url);
  draco.dispose();

  const cableNode = gltf.scene.getObjectByName('Cable_Group');
  if (!cableNode) throw new Error('Cable_Group node missing in cable.glb');

  const root = new THREE.Group();
  root.name = 'Cable_Group';
  root.add(cableNode);
  cableNode.rotation.z = -Math.PI / 2;

  // Each fiber is a child of its buffer tube in the file. For the explode view fibers must move
  // on their own, so we re-attach them to the cable (attach keeps the world position).
  const fibers: THREE.Object3D[] = [];
  cableNode.traverse((o) => { if (o.name.startsWith('Fiber_')) fibers.push(o); });
  fibers.forEach((f) => cableNode.attach(f));

  const find = (prefix: string) => cableNode.children.filter((c) => c.name.startsWith(prefix));
  const parts: Record<string, THREE.Object3D[]> = {
    sheath: [...find('Sheath'), ...find('CrossSectionCap')],
    aramid: find('AramidYarn'),
    waterblock: find('WaterBlock'),
    buffertube: find('BufferTube_'),
    fiber: find('Fiber_'),
    frp: find('FRP_Center'),
  };

  // Centre the cable at the origin so the camera can orbit its middle.
  cableNode.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(cableNode);
  cableNode.position.sub(box.getCenter(new THREE.Vector3()));

  const info = Object.fromEntries(layersFor('cable').map((l) => [l.id, l]));
  const count = Object.keys(EXPLODE.cableRank).length;
  const layers = Object.entries(parts).map(([id, objs]) => {
    if (objs.length === 0) throw new Error(`No meshes found for layer "${id}"`);
    return new LayerGroup(id, objs, EXPLODE.cable[id], EXPLODE.cableRank[id], count, new THREE.Color(info[id].color));
  });

  return {
    root,
    layers,
    dispose() {
      root.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      layers.forEach((l) => l.dispose());
    },
  };
}
