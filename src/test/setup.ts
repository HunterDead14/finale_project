import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { resetNextNavigation } from './nextNavigationMock';

vi.mock('next/navigation', () => import('./nextNavigationMock'));
vi.mock('next/link', () => import('./nextLinkMock'));

afterEach(() => {
  cleanup();
  resetNextNavigation();
});

// jsdom не реалізує matchMedia і scrollTo, які використовують компоненти застосунку.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

window.scrollTo = vi.fn();

// HTMLDialogElement у jsdom не має showModal/close — додаємо мінімальну реалізацію.
if (typeof HTMLDialogElement !== 'undefined') {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
  };
}
