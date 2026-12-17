import type { SplitPhase } from '../../hooks/useSplitTransitionController';

function SplitStage() {
  return (
    <div className="split-stage">
      <span className="split-orb" aria-hidden="true" />
      <span className="split-logo-word">
        N<span>!</span>KO
      </span>
      <span className="split-logo-sub">STORE</span>
    </div>
  );
}

interface SplitOverlayProps {
  phase: SplitPhase;
}

export function SplitOverlay({ phase }: SplitOverlayProps) {
  const overlayState = phase === 'idle' ? '' : ` is-${phase}`;

  return (
    <div className={`split-overlay${overlayState}`} aria-hidden="true">
      <div className="split-panel split-panel--left">
        <SplitStage />
      </div>
      <div className="split-panel split-panel--right">
        <SplitStage />
      </div>
      <span className="split-seam" />
    </div>
  );
}
