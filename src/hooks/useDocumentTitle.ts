import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} — N!KO Store` : 'N!KO Store';
    return () => {
      document.title = previous;
    };
  }, [title]);
}
