import { useEffect } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function StudioRig() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04).texture;

    Object.assign(scene, { environment, environmentIntensity: 1.05 });

    return () => {
      Object.assign(scene, { environment: null, environmentIntensity: 1 });
      environment.dispose();
      room.dispose?.();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}
