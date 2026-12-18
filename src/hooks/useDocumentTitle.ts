import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title ? `${title} — N!KO Store` : 'N!KO Store';
  }, [title]);
}
