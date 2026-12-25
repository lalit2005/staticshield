import { createHash } from 'node:crypto';
import type { NextApiRequest } from 'next';
import prisma from './prisma';

const WINDOW_SECONDS = 60;
const MAX_ATTEMPTS = 5;

// Kept in the database because serverless instances do not share memory.
export function rateLimitKey(siteId: string, req: NextApiRequest) {
  const forwarded = req.headers['x-forwarded-for'];
  const ip =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)
      ?.split(',')[0]
      .trim() || req.socket.remoteAddress;
  return createHash('sha256').update(`${siteId}|${ip}`).digest('hex');
}

/** Counts an attempt, and says whether it is within the limit. */
export async function allowAttempt(key: string): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const windowStart = now - (now % WINDOW_SECONDS);

  const [{ count }] = await prisma.$queryRaw<{ count: number | bigint }[]>`
    INSERT INTO "RateLimit" ("key", "window_start", "count")
    VALUES (${key}, ${windowStart}, 1)
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE
        WHEN "window_start" = excluded."window_start" THEN "count" + 1
        ELSE 1
      END,
      "window_start" = excluded."window_start"
    RETURNING "count"`;

  if (Math.random() < 0.02) {
    await prisma.rateLimit.deleteMany({
      where: { window_start: { lt: windowStart } },
    });
  }
  return Number(count) <= MAX_ATTEMPTS;
}

export const clearAttempts = (key: string) =>
  prisma.rateLimit.deleteMany({ where: { key } });
