import type { NextApiRequest, NextApiResponse } from 'next';
import { toOrigin, verifyToken } from '@/lib/server/token';

// Called by script.js from the protected site. CORS is set in next.config.js.
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ invalidtoken: boolean; expired: boolean }>,
) {
  res.setHeader('Cache-Control', 'no-store');

  // Browsers send Origin on this cross-origin request even when the site's
  // referrer policy removes Referer. With neither, the token is not accepted.
  const origin = toOrigin(req.headers.origin ?? req.headers.referer);
  const result = verifyToken(
    String(req.query.token ?? ''),
    String(req.query.siteId ?? ''),
    origin,
  );
  res.json({
    invalidtoken: result === 'invalid',
    expired: result === 'expired',
  });
}
