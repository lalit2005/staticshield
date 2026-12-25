import jwt from 'jsonwebtoken';
import { requireEnv } from './env';

export const signToken = (siteId: string, siteUrl: string, days: number) =>
  jwt.sign({ siteId, siteUrl }, requireEnv('JWT_SECRET'), {
    algorithm: 'HS256',
    expiresIn: `${days}d`,
  });

export function verifyToken(
  token: string,
  siteId: string,
  origin: string | null,
): 'valid' | 'expired' | 'invalid' {
  try {
    const payload = jwt.verify(token, requireEnv('JWT_SECRET'), {
      algorithms: ['HS256'],
    }) as { siteId?: string; siteUrl?: string };

    const matches =
      !!siteId &&
      payload.siteId === siteId &&
      !!origin &&
      origin === siteOrigin(payload.siteUrl);
    return matches ? 'valid' : 'invalid';
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) return 'expired';
    if (error instanceof jwt.JsonWebTokenError) return 'invalid';
    throw error;
  }
}

/** Protected sites are always https. */
export const siteOrigin = (siteUrl: string) => toOrigin(`https://${siteUrl}`);

export function toOrigin(url: unknown): string | null {
  try {
    const { origin } = new URL(String(url));
    return origin === 'null' ? null : origin;
  } catch {
    return null;
  }
}
