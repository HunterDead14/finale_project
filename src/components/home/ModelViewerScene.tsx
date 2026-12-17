import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls, useGLTF } from '@react-three/drei';
import type { ShowcaseModel } from '../../types/showcase';
import { prepareModel } from './modelUtils';
import { StudioRig } from './StudioRig';

interface ViewerModelProps {
  model: ShowcaseModel;
}

function ViewerModel({ model }: ViewerModelProps) {
  const { scene } = useGLTF(model.model);
  const prepared = useMemo(() => prepareModel(scene, 3.6), [scene]);

  return (
    <group rotation-y={model.rotationY}>
      <primitive object={prepared} />
    </group>
  );
}

interface ModelViewerSceneProps {
  model: ShowcaseModel;
}

export default function ModelViewerScene({ model }: ModelViewerSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 1.8, 7.5], fov: 36 }}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.45;
        gl.domElement.style.touchAction = 'none';
      }}
    >
      <StudioRig />
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#f3eee4', '#0a0a0b', 0.55]} />
      <spotLight position={[0, 6, 3]} angle={0.5} penumbra={1} intensity={4.5} color="#fff4df" />
      <directionalLight position={[4, 7, 5]} intensity={3.2} />
      <directionalLight position={[-5, 4, 2]} intensity={2} color="#c9a96e" />
      <pointLight position={[0, 2, 5]} intensity={2} color="#ffffff" />

      <Suspense fallback={null}>
        <ViewerModel model={model} />
        <ContactShadows
          position={[0, 0.012, 0]}
          opacity={0.55}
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
        enableZoom
        minDistance={4.5}
        maxDistance={10}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 1, 0]}
      />
    </Canvas>
  );
}
