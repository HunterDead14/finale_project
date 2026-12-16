import { useCallback, useEffect, useState } from 'react';
import { getProductById } from '../api/products';

const INITIAL_RESULT = { requestKey: null, status: 'loading', product: null, error: null };

export function useProduct(id) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(INITIAL_RESULT);
  const requestKey = id ? `${id}:${attempt}` : null;

  useEffect(() => {
    if (!id || !requestKey) return undefined;

    const controller = new AbortController();

    getProductById(id, { signal: controller.signal })
      .then((product) => {
        setResult({ requestKey, status: 'success', product, error: null });
      })
      .catch((error) => {
        if (error?.name === 'AbortError') return;

        setResult({
          requestKey,
          status: 'error',
          product: null,
          error:
            error instanceof Error
              ? error.message
              : 'Не вдалося завантажити інструмент. Спробуйте ще раз.',
        });
      });

    return () => controller.abort();
  }, [id, requestKey]);

  const retry = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  if (!requestKey) {
    return { status: 'success', product: null, error: null, retry };
  }

  const isCurrent = result.requestKey === requestKey;

  return {
    status: isCurrent ? result.status : 'loading',
    product: isCurrent ? result.product : null,
    error: isCurrent ? result.error : null,
    retry,
  };
}
