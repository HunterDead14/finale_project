import { useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import type { SelectOption } from '../types/select';

interface UseSelectParams {
  id?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

export interface UseSelectResult {
  selectId: string;
  labelId: string;
  listboxId: string;
  isOpen: boolean;
  activeIndex: number;
  selectedOption: SelectOption | undefined;
  hasOptions: boolean;
  rootRef: RefObject<HTMLDivElement | null>;
  triggerRef: RefObject<HTMLButtonElement | null>;
  optionId: (index: number) => string;
  setActiveIndex: (index: number) => void;
  selectOption: (option: SelectOption | undefined) => void;
  handleTriggerClick: () => void;
  handleKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

/**
 * Логіка доступного select-only combobox (ARIA APG):
 * відкриття/закриття, активний пункт, клавіатурна навігація та клік поза меню.
 */
export function useSelect({ id, value, options, onChange }: UseSelectParams): UseSelectResult {
  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const selectId = id ?? `select-${generatedId}`;
  const labelId = `${selectId}-label`;
  const listboxId = `${selectId}-listbox`;

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const selectedOption = options[selectedIndex] ?? options[0];
  const hasOptions = options.length > 0;
  const lastIndex = options.length - 1;

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const optionId = (index: number) => `${selectId}-option-${index}`;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const openMenu = () => {
    if (!hasOptions) return;
    setActiveIndex(selectedIndex);
    setIsOpen(true);
  };

  const selectOption = (option: SelectOption | undefined) => {
    if (!option) return;
    onChange(option.value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerClick = () => {
    if (isOpen) closeMenu();
    else openMenu();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;

    if (!isOpen) {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    switch (key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex(activeIndex >= lastIndex ? 0 : activeIndex + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex(activeIndex <= 0 ? lastIndex : activeIndex - 1);
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(lastIndex);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        selectOption(options[activeIndex]);
        break;
      case 'Escape':
        event.preventDefault();
        closeMenu();
        break;
      case 'Tab':
        closeMenu();
        break;
      default:
        break;
    }
  };

  return {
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
  };
}
