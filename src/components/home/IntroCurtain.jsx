import { useCallback, useEffect, useRef, useState } from 'react';
import { IntroScene } from './intro/IntroScene';

const ORBIT_MS = 2300;
const LOGO_MS = 1750;
const SPLIT_MS = 800;
const SKIP_MS = 180;

const PHASE_SCHEDULE = {
  orbit: [ORBIT_MS, 'logo'],
  logo: [LOGO_MS, 'split'],
  split: [SPLIT_MS, 'done'],
};

export function IntroCurtain({ onDone }) {
  const [phase, setPhase] = useState('orbit');
  const [isSkipping, setIsSkipping] = useState(false);
  const sceneRef = useRef(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    const html = document.documentElement;
    const { body } = document;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, []);

  useEffect(() => {
    if (phase === 'done') return undefined;

    if (isSkipping) {
      const skipTimer = window.setTimeout(() => {
        setPhase('done');
        finish();
      }, SKIP_MS);

      return () => window.clearTimeout(skipTimer);
    }

    const [delay, nextPhase] = PHASE_SCHEDULE[phase];
    const timer = window.setTimeout(() => {
      setPhase(nextPhase);
      if (nextPhase === 'done') finish();
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, isSkipping, finish]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const applyParallax = () => {
      frame = 0;
      scene.style.setProperty('--parallax-x', `${(targetX * 6).toFixed(2)}px`);
      scene.style.setProperty('--parallax-y', `${(targetY * 6).toFixed(2)}px`);
    };

    const handlePointerMove = (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!frame) frame = window.requestAnimationFrame(applyParallax);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleSkip = () => {
    if (isSkipping) return;
    setIsSkipping(true);
  };

  return (
    <div className={`intro-root intro-root--${phase}${isSkipping ? ' is-skipping' : ''}`}>
      <div className="intro" aria-hidden="true" ref={sceneRef}>
        <div className="intro-panel intro-panel--left">
          <IntroScene />
        </div>
        <div className="intro-panel intro-panel--right">
          <IntroScene />
        </div>
        <span className="intro-seam" />
      </div>
      <button type="button" className="intro-skip" onClick={handleSkip}>
        Пропустити інтро
      </button>
    </div>
  );
}
