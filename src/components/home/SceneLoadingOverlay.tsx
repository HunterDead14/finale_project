import { useProgress } from '@react-three/drei';

export function SceneLoadingOverlay() {
  const { active, progress } = useProgress();

  if (!active) return null;

  return (
    <div className="hero-3d-loading" aria-hidden="true">
      Завантажуємо 3D · {Math.round(progress)}%
    </div>
  );
}
