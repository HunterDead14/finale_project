import { useEffect, useState } from 'react';
import { startMockWorker } from '../mocks/start';

/**
 * Запускає MSW на рівні App, якщо не задано VITE_API_URL.
 * Повертає true, коли мок-API готовий приймати запити.
 */
export function useMockApi() {
  const [isReady, setIsReady] = useState(() => Boolean(import.meta.env.VITE_API_URL));

  useEffect(() => {
    if (import.meta.env.VITE_API_URL) return undefined;

    let isCancelled = false;

    startMockWorker()
      .catch((error) => {
        console.error('Не вдалося запустити MSW. Запити до /api можуть бути недоступні.', error);
      })
      .finally(() => {
        if (!isCancelled) setIsReady(true);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return isReady;
}
