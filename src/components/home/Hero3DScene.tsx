import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls, useGLTF } from '@react-three/drei';
import { showcaseModels } from '../../data/showcaseModels';
import { CarouselModel } from './CarouselModel';
import { HeroPlatform } from './HeroPlatform';
import { SceneLoadingOverlay } from './SceneLoadingOverlay';
import { StudioRig } from './StudioRig';

showcaseModels.forEach((model) => {
  useGLTF.preload(model.model);
});

function supportsWebGL(): boolean {
  if (typeof document === 'undefined') return false;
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
      <SceneLoadingOverlay />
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
          <HeroPlatform />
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
