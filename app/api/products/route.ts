import { handleApiRequest } from '../../../server/api';

export function GET(request: Request): Response {
  return handleApiRequest(request);
}
