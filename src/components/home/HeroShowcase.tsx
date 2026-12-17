import { lazy, Suspense } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { showcaseModels } from '../../data/showcaseModels';
import { useHeroShowcase } from '../../hooks/useHeroShowcase';
import { padNumber } from '../../utils/format';
import { ShowcaseControls } from './ShowcaseControls';
import { ShowcasePanel } from './ShowcasePanel';

const Hero3DScene = lazy(() => import('./Hero3DScene'));
const ModelViewerModal = lazy(() => import('./ModelViewerModal'));

interface HeroShowcaseProps {
  ready?: boolean;
}

export function HeroShowcase({ ready = true }: HeroShowcaseProps) {
  const {
    activeIndex,
    viewerIndex,
    sceneMounted,
    sceneInRange,
    stageRef,
    selectModel,
    openViewer,
    closeViewer,
    goToPrev,
    goToNext,
  } = useHeroShowcase(ready);

  const model = showcaseModels[activeIndex];
  const total = showcaseModels.length;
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
                onSelect={selectModel}
                onOpen={openViewer}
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
          onClick={goToPrev}
          aria-label="Попередня 3D-модель"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="showcase-arrow is-next"
          onClick={goToNext}
          aria-label="Наступна 3D-модель"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>

        <span className="showcase-hint">Обертайте мишею або пальцем</span>
        <span className="showcase-index" aria-hidden="true">
          {padNumber(activeIndex + 1)} / {padNumber(total)}
        </span>
      </div>

      <ShowcasePanel key={model.id} model={model} />

      <ShowcaseControls
        models={showcaseModels}
        activeIndex={activeIndex}
        onSelect={selectModel}
        onOpen={() => openViewer(activeIndex)}
      />

      <p className="visually-hidden" aria-live="polite">
        Показано {model.name}. {model.description}
      </p>

      {viewerIndex !== null && (
        <Suspense fallback={null}>
          <ModelViewerModal model={showcaseModels[viewerIndex]} onClose={closeViewer} />
        </Suspense>
      )}
    </div>
  );
}
