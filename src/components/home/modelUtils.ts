import * as THREE from 'three';

export const DEFAULT_MODEL_SIZE = 3.8;

export function prepareModel(scene: THREE.Object3D, targetSize = DEFAULT_MODEL_SIZE): THREE.Group {
  const clone = scene.clone(true);

  clone.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;

    node.castShadow = true;
    node.receiveShadow = true;

    const cloneMaterial = (material: THREE.Material) => {
      const copy = material.clone();
      copy.transparent = true;
      copy.opacity = 1;
      (copy as THREE.MeshStandardMaterial).envMapIntensity = 1.35;
      copy.needsUpdate = true;
      return copy;
    };

    if (Array.isArray(node.material)) {
      node.material = node.material.map(cloneMaterial);
    } else if (node.material) {
      node.material = cloneMaterial(node.material);
    }
  });

  clone.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(clone);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDimension = Math.max(size.x, size.y, size.z) || 1;

  clone.position.set(-center.x, -box.min.y, -center.z);

  const wrapper = new THREE.Group();
  wrapper.add(clone);
  wrapper.scale.setScalar(targetSize / maxDimension);

  return wrapper;
}
