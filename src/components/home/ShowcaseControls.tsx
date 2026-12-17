import { Maximize2 } from 'lucide-react';
import type { ShowcaseModel } from '../../types/showcase';
import { padNumber } from '../../utils/format';

interface ShowcaseControlsProps {
  models: ShowcaseModel[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onOpen: () => void;
}

export function ShowcaseControls({ models, activeIndex, onSelect, onOpen }: ShowcaseControlsProps) {
  return (
    <div className="showcase-controls">
      <div className="showcase-model-nav" role="group" aria-label="3D-моделі">
        {models.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`showcase-model-btn${index === activeIndex ? ' is-active' : ''}`}
            aria-pressed={index === activeIndex}
            onClick={() => onSelect(index)}
          >
            <span className="showcase-model-num">{padNumber(index + 1)}</span>
            <span>{item.shortName}</span>
          </button>
        ))}
      </div>

      <button type="button" className="showcase-open-btn" onClick={onOpen}>
        <Maximize2 size={14} aria-hidden="true" /> Роздивитися в 3D
      </button>
    </div>
  );
}
