import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import { handleApiRequest } from './api.ts';

type NextFunction = (error?: unknown) => void;

function toHeaders(nodeHeaders: IncomingMessage['headers']): Headers {
  const headers = new Headers();

  for (const [key, value] of Object.entries(nodeHeaders)) {
    if (typeof value === 'string') {
      headers.set(key, value);
    } else if (Array.isArray(value)) {
      headers.set(key, value.join(', '));
    }
  }

  return headers;
}

async function readBody(req: IncomingMessage): Promise<string | undefined> {
  const method = req.method ?? 'GET';
  if (method === 'GET' || method === 'HEAD') return undefined;

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as Uint8Array));
  }

  const body = Buffer.concat(chunks).toString('utf8');
  return body === '' ? undefined : body;
}

async function toWebRequest(req: IncomingMessage): Promise<Request> {
  const host = req.headers.host ?? 'localhost';
  const url = `http://${host}${req.url ?? '/'}`;
  const method = req.method ?? 'GET';
  const body = await readBody(req);

  return new Request(url, {
    method,
    headers: toHeaders(req.headers),
    body,
  });
}

/**
 * Vite middleware, який віддає ті самі /api/* маршрути, що й Vercel Functions.
 * Завдяки цьому npm run dev і npm run preview працюють із реальними fetch-запитами.
 */
export function nikoApiPlugin(): Plugin {
  const middleware = (req: IncomingMessage, res: ServerResponse, next: NextFunction): void => {
    const rawUrl = req.url ?? '/';
    const pathname = rawUrl.split('?')[0] ?? '/';

    if (pathname !== '/api' && !pathname.startsWith('/api/')) {
      next();
      return;
    }

    void (async () => {
      try {
        const request = await toWebRequest(req);
        const response = handleApiRequest(request);

        res.statusCode = response.status;
        response.headers.forEach((value, key) => {
          res.setHeader(key, value);
        });
        res.end(await response.text());
      } catch {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ message: 'Внутрішня помилка API.' }));
      }
    })();
  };

  return {
    name: 'niko-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
