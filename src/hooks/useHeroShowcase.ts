import { useEffect, useRef, useState, type RefObject } from 'react';
import { showcaseModels } from '../data/showcaseModels';

const SCENE_MARGIN = '400px 0px';

function loadViewerChunks(): Promise<unknown> {
  return Promise.all([
    import('../components/home/Hero3DScene'),
    import('../components/home/ModelViewerModal'),
  ]);
}

export interface UseHeroShowcaseResult {
  activeIndex: number;
  viewerIndex: number | null;
  sceneMounted: boolean;
  sceneInRange: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
  selectModel: (index: number) => void;
  openViewer: (index: number) => void;
  closeViewer: () => void;
  goToPrev: () => void;
  goToNext: () => void;
}

/**
 * Стан 3D-вітрини: активна модель, відкритий перегляд, ліниве монтування сцени
 * та попереднє завантаження чанків, коли секція потрапляє у viewport.
 */
export function useHeroShowcase(ready: boolean): UseHeroShowcaseResult {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [sceneMounted, setSceneMounted] = useState(false);
  const [sceneInRange, setSceneInRange] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const total = showcaseModels.length;

  useEffect(() => {
    if (!ready) return undefined;

    let cancelled = false;
    const warm = () => {
      if (cancelled) return;
      loadViewerChunks().catch(() => {});
    };

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const idleCallback: typeof window.requestIdleCallback | undefined = window.requestIdleCallback;

    if (typeof idleCallback === 'function') {
      idleId = idleCallback.call(window, warm, { timeout: 2200 });
    } else {
      timeoutId = window.setTimeout(warm, 1200);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [ready]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      const timer = window.setTimeout(() => {
        setSceneMounted(true);
        setSceneInRange(true);
      }, 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setSceneInRange(entry.isIntersecting);
        if (entry.isIntersecting) setSceneMounted(true);
      },
      { rootMargin: SCENE_MARGIN, threshold: 0.01 },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const go = (direction: number) => {
    setActiveIndex((current) => (current + direction + total) % total);
  };

  return {
    activeIndex,
    viewerIndex,
    sceneMounted,
    sceneInRange,
    stageRef,
    selectModel: setActiveIndex,
    openViewer: setViewerIndex,
    closeViewer: () => setViewerIndex(null),
    goToPrev: () => go(-1),
    goToNext: () => go(1),
  };
}
