import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, useGLTF, useProgress } from '@react-three/drei';
import * as THREE from 'three';
import { showcaseModels } from '../../data/showcaseModels';
import type { ShowcaseModel } from '../../types/showcase';
import { prepareModel } from './modelUtils';
import { StudioRig } from './StudioRig';

showcaseModels.forEach((model) => {
  useGLTF.preload(model.model);
});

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

function CarouselModel({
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

function Platform() {
  return (
    <group position={[0, -0.02, 0]}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.006}>
        <ringGeometry args={[2.94, 2.96, 128]} />
        <meshBasicMaterial color="#c9a96e" transparent opacity={0.32} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.007}>
        <ringGeometry args={[1.55, 1.56, 128]} />
        <meshBasicMaterial color="#c9a96e" transparent opacity={0.16} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function LoadingOverlay() {
  const { active, progress } = useProgress();

  if (!active) return null;

  return (
    <div className="hero-3d-loading" aria-hidden="true">
      Завантажуємо 3D · {Math.round(progress)}%
    </div>
  );
}

function supportsWebGL(): boolean {
  const canvas = document.createElement('canvas');
  return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
}

interface Hero3DSceneProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  onOpen: (index: number) => void;
  active?: boolean;
}

export default function Hero3DScene({
  activeIndex,
  onSelect,
  onOpen,
  active = true,
}: Hero3DSceneProps) {
  const [hasWebGL] = useState(() => supportsWebGL());

  if (!hasWebGL) {
    return <div className="hero-3d-fallback">3D-модель недоступна у цьому браузері</div>;
  }

  return (
    <>
      <LoadingOverlay />
      <Canvas
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0, 1.8, 6.8], fov: 36 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        onCreated={({ gl }) => {
          gl.toneMappingExposure = 1.35;
          gl.domElement.style.touchAction = 'none';
        }}
        fallback={<div className="hero-3d-loading">3D недоступне у цьому браузері</div>}
      >
        <StudioRig />
        <ambientLight intensity={0.5} />
        <hemisphereLight args={['#f3eee4', '#0a0a0b', 0.55]} />
        <spotLight position={[0, 6, 3]} angle={0.45} penumbra={1} intensity={4} color="#fff4df" />
        <directionalLight position={[4, 7, 5]} intensity={3.4} />
        <directionalLight position={[-5, 4, 2]} intensity={2.1} color="#c9a96e" />
        <pointLight position={[0, 3, -4]} intensity={3} color="#f3eee4" />
        <pointLight position={[0, 1.5, 5]} intensity={1.6} color="#ffffff" />

        <Suspense fallback={null}>
          {showcaseModels.map((model, index) => (
            <CarouselModel
              key={model.id}
              model={model}
              index={index}
              activeIndex={activeIndex}
              isActive={index === activeIndex}
              onSelect={onSelect}
              onOpen={onOpen}
            />
          ))}
          <Platform />
          <ContactShadows
            key={activeIndex}
            position={[0, 0.012, 0]}
            opacity={0.58}
            scale={8}
            blur={2}
            far={3.2}
            resolution={128}
            frames={1}
          />
        </Suspense>

        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 2.1}
          minAzimuthAngle={-Math.PI / 2.5}
          maxAzimuthAngle={Math.PI / 2.5}
          target={[0, 1, 0]}
        />
      </Canvas>
    </>
  );
}
