import { Check, ChevronDown } from 'lucide-react';
import { useSelect } from '../../hooks/useSelect';
import type { SelectOption } from '../../types/select';

export type { SelectOption };

interface SelectProps {
  id?: string;
  label?: string;
  ariaLabel?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
}

/**
 * Кастомний доступний select (select-only combobox за ARIA APG).
 * Фокус залишається на trigger, активний пункт позначається aria-activedescendant.
 */
export function Select({
  id,
  label,
  ariaLabel,
  value,
  options,
  onChange,
  className = '',
}: SelectProps) {
  const {
    selectId,
    labelId,
    listboxId,
    isOpen,
    activeIndex,
    selectedOption,
    hasOptions,
    rootRef,
    triggerRef,
    optionId,
    setActiveIndex,
    selectOption,
    handleTriggerClick,
    handleKeyDown,
  } = useSelect({ id, value, options, onChange });

  return (
    <div
      ref={rootRef}
      className={`select-control${isOpen ? ' is-open' : ''}${className ? ` ${className}` : ''}`}
    >
      {label && (
        <span className="select-label" id={labelId}>
          {label}
        </span>
      )}

      <div className="select-wrap">
        <button
          ref={triggerRef}
          id={selectId}
          type="button"
          className="select-trigger"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-labelledby={label ? labelId : undefined}
          aria-label={!label ? ariaLabel : undefined}
          aria-activedescendant={isOpen ? optionId(activeIndex) : undefined}
          disabled={!hasOptions}
          onClick={handleTriggerClick}
          onKeyDown={handleKeyDown}
        >
          <span className="select-value">{selectedOption?.label ?? ''}</span>
        </button>

        <ChevronDown className="select-chevron" size={14} aria-hidden="true" />

        {isOpen && (
          <ul
            id={listboxId}
            className="select-menu"
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            aria-label={!label ? ariaLabel : undefined}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === activeIndex;

              return (
                <li
                  key={option.value}
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  className={`select-option${isActive ? ' is-active' : ''}${
                    isSelected ? ' is-selected' : ''
                  }`}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectOption(option)}
                >
                  <span>{option.label}</span>
                  {isSelected && <Check size={14} aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
