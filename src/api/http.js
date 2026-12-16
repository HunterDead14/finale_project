const API_BASE = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR' } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function readErrorMessage(response) {
  try {
    const data = await response.json();
    if (typeof data?.message === 'string' && data.message.trim()) return data.message;
  } catch {
    // Відповідь без JSON — використаємо текст за статусом.
  }

  if (response.status === 404) return 'Ресурс не знайдено.';
  if (response.status >= 500) return 'Сервер тимчасово недоступний. Спробуйте ще раз.';
  return 'Не вдалося виконати запит. Спробуйте ще раз.';
}

/**
 * Спільний fetch-клієнт для реального API або MSW-моку (коли VITE_API_URL не задано).
 */
export async function apiRequest(path, { method = 'GET', body, signal, headers } = {}) {
  const hasBody = body !== undefined;
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      signal,
      headers: {
        Accept: 'application/json',
        ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: hasBody ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new ApiError('Не вдалося зв’язатися із сервером. Перевірте з’єднання.', {
      status: 0,
      code: 'NETWORK_ERROR',
    });
  }

  if (!response.ok) {
    const message = await readErrorMessage(response);
    throw new ApiError(message, {
      status: response.status,
      code: response.status === 503 ? 'MOCK_FAILURE' : 'HTTP_ERROR',
    });
  }

  if (response.status === 204) return null;

  try {
    return await response.json();
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new ApiError('Сервер повернув некоректну відповідь. Спробуйте ще раз.', {
      status: response.status,
      code: 'INVALID_RESPONSE',
    });
  }
}
