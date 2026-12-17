const API_BASE = (process.env.NEXT_PUBLIC_API_URL || '/api').replace(/\/+$/, '');

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(
    message: string,
    { status = 0, code = 'API_ERROR' }: { status?: number; code?: string } = {},
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  headers?: Record<string, string>;
  /** Перевизначити базовий URL (наприклад, для публічного DummyJSON). */
  baseUrl?: string;
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const data: unknown = await response.json();
    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string' &&
      data.message.trim()
    ) {
      return data.message;
    }
  } catch {
    // Відповідь без JSON — використаємо текст за статусом.
  }

  if (response.status === 404) return 'Ресурс не знайдено.';
  if (response.status >= 500) return 'Сервер тимчасово недоступний. Спробуйте ще раз.';
  return 'Не вдалося виконати запит. Спробуйте ще раз.';
}

/**
 * Спільний типізований fetch-клієнт.
 * Сигнал скасування передається з TanStack Query у fetch, тому застарілі
 * запити скасовуються під час швидкої навігації або зміни ключа запиту.
 */
export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { method = 'GET', body, signal, headers, baseUrl } = options;
  const base = (baseUrl ?? API_BASE).replace(/\/+$/, '');
  const hasBody = body !== undefined;

  let response: Response;

  try {
    response = await fetch(`${base}${path}`, {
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
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError('Не вдалося зв’язатися із сервером. Перевірте з’єднання.', {
      status: 0,
      code: 'NETWORK_ERROR',
    });
  }

  if (!response.ok) {
    const message = await readErrorMessage(response);
    throw new ApiError(message, {
      status: response.status,
      code: 'HTTP_ERROR',
    });
  }

  if (response.status === 204) return null as T;

  try {
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError('Сервер повернув некоректну відповідь. Спробуйте ще раз.', {
      status: response.status,
      code: 'INVALID_RESPONSE',
    });
  }
}
