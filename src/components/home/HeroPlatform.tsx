import * as THREE from 'three';

export function HeroPlatform() {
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
