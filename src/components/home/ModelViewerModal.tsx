import { Suspense, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { ShowcaseModel } from '../../types/showcase';
import ModelViewerScene from './ModelViewerScene';

interface ModelViewerModalProps {
  model: ShowcaseModel;
  onClose: () => void;
}

export default function ModelViewerModal({ model, onClose }: ModelViewerModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="model-viewer"
      aria-labelledby="model-viewer-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="model-viewer-stage">
        <Suspense fallback={<div className="hero-3d-loading">Завантажуємо 3D…</div>}>
          <ModelViewerScene model={model} />
        </Suspense>
        <span className="model-viewer-hint">Потягніть, щоб обернути · колесо — масштаб</span>
      </div>

      <aside className="model-viewer-info">
        <button
          type="button"
          className="model-viewer-close"
          onClick={onClose}
          aria-label="Закрити 3D-модель"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <span className="eyebrow">3D-модель · {model.category}</span>
        <h2 className="model-viewer-title" id="model-viewer-title">
          {model.name}
        </h2>
        <p className="model-viewer-description">{model.description}</p>

        <blockquote className="model-viewer-quote">«{model.quote}»</blockquote>
        <p className="model-viewer-history">{model.history}</p>

        <div className="model-viewer-specs">
          {model.specs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>
      </aside>
    </dialog>
  );
}
