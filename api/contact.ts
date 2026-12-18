import type { ServerResponse } from 'node:http';
import { ApiRequest, readJsonBody, sendJson } from './_lib/http.js';

/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Forwards validated Contact Us submissions to a Google Apps Script Web App
 * connected to your Google Sheet.
 *
 * Google Apps Script (Extensions -> Apps Script inside your Google Sheet):
 *
 *   function doPost(e) {
 *     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *     var data = JSON.parse(e.postData.contents);
 *     if (sheet.getLastRow() === 0) {
 *       sheet.appendRow(['Timestamp', 'Name', 'Email', 'Message', 'Source']);
 *     }
 *     sheet.appendRow([data.submittedAt || data.timestamp, data.name, data.email, data.message, data.source]);
 *     return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
 *   }
 */

interface ContactInputBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export default async function handler(req: ApiRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  let body: ContactInputBody;
  try {
    body = await readJsonBody<ContactInputBody>(req);
  } catch (err) {
    sendJson(res, 400, { error: err instanceof Error ? err.message : 'Invalid request body' });
    return;
  }

  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 160);
  const message = cleanString(body.message, 4000);

  if (!name || !email || !message) {
    sendJson(res, 400, { error: 'Please complete your name, email, and message.' });
    return;
  }

  if (!EMAIL_RE.test(email)) {
    sendJson(res, 400, { error: 'Please enter a valid email address.' });
    return;
  }

  const webhookUrl = (
    process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
    process.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL ||
    ''
  ).trim();

  if (!webhookUrl) {
    sendJson(res, 503, {
      configured: false,
      error: 'Google Sheets webhook is not configured yet (set GOOGLE_SHEETS_WEBHOOK_URL).',
    });
    return;
  }

  const payload = {
    timestamp: new Date().toISOString(),
    submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    name,
    email,
    message,
    source: 'Portfolio Contact Form',
  };

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
    });

    const contentType = upstream.headers.get('content-type') || '';
    const responseText = await upstream.text();

    // Google Apps Script returns an HTML sign-in page if deployment access is not set to "Anyone"
    if (contentType.includes('text/html') && responseText.includes('ServiceLogin')) {
      sendJson(res, 502, {
        error: 'Google Apps Script requires "Who has access: Anyone" in Web App deployment settings.',
      });
      return;
    }

    if (!upstream.ok) {
      sendJson(res, 502, { error: 'Failed to save message to Google Sheets.' });
      return;
    }

    sendJson(res, 200, { ok: true });
  } catch (err) {
    console.error('Google Sheets webhook error:', err);
    sendJson(res, 502, { error: 'Unable to reach Google Sheets right now. Please try again.' });
  }
}
