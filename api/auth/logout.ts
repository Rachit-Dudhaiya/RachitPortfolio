import type { ServerResponse } from 'node:http';
import { ApiRequest, sendJson } from '../_lib/http.js';
import { clearSessionCookie } from '../_lib/auth.js';

export default async function handler(req: ApiRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  clearSessionCookie(req, res);
  sendJson(res, 200, { authenticated: false });
}
