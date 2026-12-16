import { Suspense, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ModelViewerScene from './ModelViewerScene';

export default function ModelViewerModal({ model, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (model && !dialog.open) {
      dialog.showModal();
    } else if (!model && dialog.open) {
      dialog.close();
    }
  }, [model]);

  useEffect(() => {
    if (!model) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [model]);

  if (!model) return null;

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
