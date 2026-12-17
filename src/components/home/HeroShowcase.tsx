import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { showcaseModels } from '../../data/showcaseModels';

const Hero3DScene = lazy(() => import('./Hero3DScene'));
const ModelViewerModal = lazy(() => import('./ModelViewerModal'));
const SCENE_MARGIN = '400px 0px';

function pad(number: number): string {
  return String(number).padStart(2, '0');
}

function loadViewerChunks(): Promise<unknown> {
  return Promise.all([import('./Hero3DScene'), import('./ModelViewerModal')]);
}

interface HeroShowcaseProps {
  ready?: boolean;
}

export function HeroShowcase({ ready = true }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [sceneMounted, setSceneMounted] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );
  const [sceneInRange, setSceneInRange] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );
  const stageRef = useRef<HTMLDivElement | null>(null);
  const model = showcaseModels[activeIndex];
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
    if (!stage || typeof IntersectionObserver === 'undefined') return undefined;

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

  const sceneActive = sceneInRange && viewerIndex === null;

  return (
    <div className="showcase">
      <div className="showcase-stage" ref={stageRef}>
        <span className="showcase-glow" aria-hidden="true" />
        <span className="showcase-ring showcase-ring--outer" aria-hidden="true" />
        <span className="showcase-ring showcase-ring--inner" aria-hidden="true" />

        <div className="showcase-canvas" aria-hidden="true">
          {sceneMounted ? (
            <Suspense fallback={<div className="hero-3d-loading">Завантажуємо 3D…</div>}>
              <Hero3DScene
                activeIndex={activeIndex}
                active={sceneActive}
                onSelect={setActiveIndex}
                onOpen={setViewerIndex}
              />
            </Suspense>
          ) : (
            <div className="showcase-placeholder">
              <span className="showcase-placeholder-ring" />
              <span>3D-вітрина</span>
            </div>
          )}
        </div>

        <button
          type="button"
          className="showcase-arrow is-prev"
          onClick={() => go(-1)}
          aria-label="Попередня 3D-модель"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="showcase-arrow is-next"
          onClick={() => go(1)}
          aria-label="Наступна 3D-модель"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>

        <span className="showcase-hint">Обертайте мишею або пальцем</span>
        <span className="showcase-index" aria-hidden="true">
          {pad(activeIndex + 1)} / {pad(total)}
        </span>
      </div>

      <div className="showcase-panel" key={model.id}>
        <div className="showcase-panel-top">
          <span className="showcase-brand">
            {model.brand} · {model.category}
          </span>
          <span className="showcase-price">{model.priceLabel}</span>
        </div>
        <h4 className="showcase-name">{model.name}</h4>
        <p className="showcase-desc">{model.description}</p>
        <div className="showcase-specs">
          {model.specs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>
      </div>

      <div className="showcase-controls">
        <div className="showcase-model-nav" role="group" aria-label="3D-моделі">
          {showcaseModels.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`showcase-model-btn${index === activeIndex ? ' is-active' : ''}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              <span className="showcase-model-num">{pad(index + 1)}</span>
              <span>{item.shortName}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="showcase-open-btn"
          onClick={() => setViewerIndex(activeIndex)}
        >
          <Maximize2 size={14} aria-hidden="true" /> Роздивитися в 3D
        </button>
      </div>

      <p className="visually-hidden" aria-live="polite">
        Показано {model.name}. {model.description}
      </p>

      {viewerIndex !== null && (
        <Suspense fallback={null}>
          <ModelViewerModal
            model={showcaseModels[viewerIndex]}
            onClose={() => setViewerIndex(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
