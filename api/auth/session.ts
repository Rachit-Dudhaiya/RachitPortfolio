import type { ServerResponse } from 'node:http';
import { ApiRequest, sendJson } from '../_lib/http.js';
import { getAuthConfig, getSessionFromRequest } from '../_lib/auth.js';
import { getStorageMode } from '../_lib/store.js';

export default async function handler(req: ApiRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const config = getAuthConfig();
  if (!config.configured) {
    sendJson(res, 200, {
      authenticated: false,
      configured: false,
      storageMode: getStorageMode(),
    });
    return;
  }

  const session = getSessionFromRequest(req);
  if (!session) {
    sendJson(res, 200, {
      authenticated: false,
      configured: true,
      storageMode: getStorageMode(),
    });
    return;
  }

  sendJson(res, 200, {
    authenticated: true,
    configured: true,
    email: session.email,
    storageMode: getStorageMode(),
  });
}
