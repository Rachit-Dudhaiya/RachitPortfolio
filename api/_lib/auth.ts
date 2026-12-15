import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

const COOKIE_NAME = 'rachit_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

interface SessionPayload {
  email: string;
  iat: number;
  exp: number;
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function safeEqualText(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

export function getAuthConfig() {
  const email = (process.env.ADMIN_EMAIL || '').trim();
  const password = process.env.ADMIN_PASSWORD || '';
  const passwordHash = (process.env.ADMIN_PASSWORD_SHA256 || '').trim().toLowerCase();
  const secret = process.env.AUTH_SECRET || '';

  const configured = Boolean(email && (password || passwordHash) && secret.length >= 16);
  return { email, password, passwordHash, secret, configured };
}

export function verifyCredentials(inputEmail: string, inputPassword: string): boolean {
  const { email, password, passwordHash, configured } = getAuthConfig();
  if (!configured) return false;

  const emailMatches = safeEqualText(inputEmail.trim().toLowerCase(), email.toLowerCase());
  if (!emailMatches) return false;

  if (passwordHash) {
    const candidateHex = crypto.createHash('sha256').update(inputPassword, 'utf8').digest('hex').toLowerCase();
    return safeEqualText(candidateHex, passwordHash);
  }

  return safeEqualText(inputPassword, password);
}

export function createSessionToken(email: string): string {
  const { secret } = getAuthConfig();
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    email,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const { secret, configured } = getAuthConfig();
  if (!configured) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;

  const expectedSig = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
  if (!safeEqualText(sigB64, expectedSig)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as SessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!decoded.email || typeof decoded.exp !== 'number' || decoded.exp <= now) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) result[key] = decodeURIComponent(val);
  }
  return result;
}

export function getSessionFromRequest(req: IncomingMessage): SessionPayload | null {
  const cookies = parseCookies(req.headers.cookie);
  return verifySessionToken(cookies[COOKIE_NAME]);
}

function isHttpsRequest(req: IncomingMessage): boolean {
  const proto = req.headers['x-forwarded-proto'];
  if (typeof proto === 'string' && proto.includes('https')) return true;
  return process.env.NODE_ENV === 'production' && Boolean(process.env.VERCEL);
}

export function setSessionCookie(req: IncomingMessage, res: ServerResponse, token: string): void {
  const flags = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isHttpsRequest(req)) {
    flags.push('Secure');
  }
  res.setHeader('Set-Cookie', flags.join('; '));
}

export function clearSessionCookie(req: IncomingMessage, res: ServerResponse): void {
  const flags = [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isHttpsRequest(req)) {
    flags.push('Secure');
  }
  res.setHeader('Set-Cookie', flags.join('; '));
}
