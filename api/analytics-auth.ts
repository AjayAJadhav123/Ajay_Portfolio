import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  clearSessionCookie,
  isAuthenticated,
  readJsonBody,
  setSessionCookie,
  signSessionToken,
  verifyPassword,
} from './_auth.js';

function sendJson(res: ServerResponse, status: number, body: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const passwordConfigured = Boolean(process.env.ANALYTICS_DASHBOARD_PASSWORD);

  if (req.method === 'GET') {
    return sendJson(res, 200, {
      authenticated: isAuthenticated(req),
      passwordConfigured,
    });
  }

  if (req.method === 'DELETE') {
    clearSessionCookie(res);
    return sendJson(res, 200, { authenticated: false });
  }

  if (req.method === 'POST') {
    if (!passwordConfigured) {
      return sendJson(res, 503, {
        error: 'ANALYTICS_DASHBOARD_PASSWORD is not configured on the server.',
        passwordConfigured: false,
      });
    }

    try {
      const body = await readJsonBody(req);
      const password = typeof body.password === 'string' ? body.password : '';
      if (!verifyPassword(password)) {
        return sendJson(res, 401, { error: 'Invalid passcode.' });
      }

      const token = signSessionToken();
      if (!token) {
        return sendJson(res, 500, { error: 'Failed to sign session token.' });
      }

      setSessionCookie(res, token);
      return sendJson(res, 200, { authenticated: true });
    } catch {
      return sendJson(res, 400, { error: 'Invalid JSON request body.' });
    }
  }

  res.statusCode = 405;
  res.end();
}
