import { handleApiRequest } from '../server/api.ts';

export default {
  fetch(request: Request): Response {
    return handleApiRequest(request);
  },
};
