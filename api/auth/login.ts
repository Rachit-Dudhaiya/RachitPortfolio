import type { ServerResponse } from 'node:http';
import { ApiRequest, readJsonBody, sendJson } from '../_lib/http.js';
import {
  getAuthConfig,
  verifyCredentials,
  createSessionToken,
  setSessionCookie,
} from '../_lib/auth.js';

export default async function handler(req: ApiRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const config = getAuthConfig();
  if (!config.configured) {
    sendJson(res, 503, {
      error: 'Admin auth environment variables (ADMIN_EMAIL, ADMIN_PASSWORD, AUTH_SECRET) are not configured.',
    });
    return;
  }

  try {
    const body = await readJsonBody<{ email?: string; password?: string }>(req);
    const email = (body.email || '').trim();
    const password = body.password || '';

    if (!email || !password) {
      sendJson(res, 400, { error: 'Email and password are required.' });
      return;
    }

    if (!verifyCredentials(email, password)) {
      sendJson(res, 401, { error: 'Invalid email or password.' });
      return;
    }

    const token = createSessionToken(config.email);
    setSessionCookie(req, res, token);
    sendJson(res, 200, { authenticated: true, email: config.email });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Login failed';
    sendJson(res, 400, { error: message });
  }
}
