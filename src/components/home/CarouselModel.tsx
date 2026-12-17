import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { showcaseModels } from '../../data/showcaseModels';
import type { ShowcaseModel } from '../../types/showcase';
import { prepareModel } from './modelUtils';

interface CarouselTarget {
  position: THREE.Vector3;
  scale: number;
  opacity: number;
  rotation: number;
}

function getTarget(index: number, activeIndex: number): CarouselTarget {
  const offset = (index - activeIndex + showcaseModels.length) % showcaseModels.length;

  if (offset === 0) {
    return {
      position: new THREE.Vector3(0, 0, 0.45),
      scale: 1,
      opacity: 1,
      rotation: 0,
    };
  }

  if (offset === 1) {
    return {
      position: new THREE.Vector3(2.5, 0, -1.2),
      scale: 0.36,
      opacity: 0.6,
      rotation: -0.5,
    };
  }

  return {
    position: new THREE.Vector3(-2.5, 0, -1.2),
    scale: 0.36,
    opacity: 0.6,
    rotation: 0.5,
  };
}

interface CarouselModelProps {
  model: ShowcaseModel;
  index: number;
  activeIndex: number;
  isActive: boolean;
  onSelect: (index: number) => void;
  onOpen: (index: number) => void;
}

export function CarouselModel({
  model,
  index,
  activeIndex,
  isActive,
  onSelect,
  onOpen,
}: CarouselModelProps) {
  const { scene } = useGLTF(model.model);
  const prepared = useMemo(() => prepareModel(scene), [scene]);
  const groupRef = useRef<THREE.Group | null>(null);
  const target = useMemo(() => getTarget(index, activeIndex), [index, activeIndex]);
  const [initial] = useState(() => ({
    position: target.position.clone(),
    scale: target.scale,
    rotation: target.rotation,
  }));

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const smoothing = 1 - Math.exp(-6 * delta);
    group.position.lerp(target.position, smoothing);

    const scale = THREE.MathUtils.damp(group.scale.x, target.scale, 7, delta);
    group.scale.setScalar(scale);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, target.rotation, 6, delta);

    prepared.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;

      const materials = Array.isArray(node.material) ? node.material : [node.material];
      materials.forEach((material) => {
        material.opacity = THREE.MathUtils.damp(material.opacity, target.opacity, 7, delta);
        material.depthWrite = target.opacity > 0.8;
      });
    });
  });

  return (
    <group
      ref={groupRef}
      position={initial.position}
      scale={initial.scale}
      rotation-y={initial.rotation}
      onClick={(event) => {
        event.stopPropagation();
        if (event.delta > 3) return;
        if (isActive) onOpen(index);
        else onSelect(index);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <group rotation-y={model.rotationY}>
        <primitive object={prepared} />
      </group>
    </group>
  );
}
