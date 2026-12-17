import { useEffect } from 'react';
import { startMockWorker } from '../mocks/start';

/**
 * Запускає MSW на рівні App, якщо не задано VITE_API_URL.
 * Запити з src/api/http.js самостійно чекають на цей самий проміс,
 * тому окремий екран завантаження в App не потрібен.
 */
export function useMockApi() {
  useEffect(() => {
    if (import.meta.env.VITE_API_URL) return;

    startMockWorker().catch((error) => {
      console.error('Не вдалося запустити MSW. Запити до /api можуть бути недоступні.', error);
    });
  }, []);
}
