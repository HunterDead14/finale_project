import type { ShowcaseModel } from '../../types/showcase';

interface ShowcasePanelProps {
  model: ShowcaseModel;
}

export function ShowcasePanel({ model }: ShowcasePanelProps) {
  return (
    <div className="showcase-panel">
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
  );
}
