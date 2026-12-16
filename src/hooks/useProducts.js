import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../api/products';

const INITIAL_RESULT = { requestKey: null, status: 'loading', data: null, error: null };

export function useProducts() {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(INITIAL_RESULT);
  const requestKey = String(attempt);

  useEffect(() => {
    const controller = new AbortController();

    getProducts({ signal: controller.signal })
      .then((data) => {
        setResult({ requestKey, status: 'success', data, error: null });
      })
      .catch((error) => {
        if (error?.name === 'AbortError') return;

        setResult({
          requestKey,
          status: 'error',
          data: null,
          error:
            error instanceof Error
              ? error.message
              : 'Не вдалося завантажити колекцію. Спробуйте ще раз.',
        });
      });

    return () => controller.abort();
  }, [requestKey]);

  const retry = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  const isCurrent = result.requestKey === requestKey;

  return {
    status: isCurrent ? result.status : 'loading',
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    retry,
  };
}
