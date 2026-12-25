import type { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';
import { checkPassword } from '@/lib/server/password';
import prisma from '@/lib/server/prisma';
import {
  allowAttempt,
  clearAttempts,
  rateLimitKey,
} from '@/lib/server/rateLimit';
import { signToken, siteOrigin, toOrigin } from '@/lib/server/token';

const bodySchema = z.object({
  siteId: z.string().min(1).max(100),
  password: z.string().min(1).max(200),
  siteUrl: z.string().max(4096),
});

type LoginResponse = { success: boolean; token: string; message: string };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<LoginResponse>,
) {
  const fail = (status: number, message: string) =>
    res.status(status).json({ success: false, token: '', message });

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405, 'Method not allowed');
  }
  const body = bodySchema.safeParse(req.body);
  if (!body.success) return fail(400, 'Please enter a password');
  const { siteId, password, siteUrl } = body.data;

  const site = await prisma.site.findUnique({ where: { id: siteId } });
  if (!site) return fail(404, 'Site not found. Invalid URL');

  // Also stops this page from being used to redirect visitors elsewhere.
  if (toOrigin(siteUrl) !== siteOrigin(site.site_url)) {
    return fail(400, 'Invalid site');
  }

  const key = rateLimitKey(siteId, req);
  if (!(await allowAttempt(key))) {
    return fail(429, 'You have exceeded the rate limit. Try again later');
  }
  if (site.is_login_blocked) {
    return fail(
      403,
      'The login to the website has been temporarily blocked by the owner.',
    );
  }

  if (!(await checkPassword(password, site.password_hash))) {
    await prisma.site.updateMany({
      where: { id: siteId },
      data: {
        no_of_failed_logins: { increment: 1 },
        updated_at: site.updated_at,
      },
    });
    return fail(401, 'The password you entered is incorrect');
  }

  await prisma.site.updateMany({
    where: { id: siteId },
    data: {
      no_of_logins: { increment: 1 },
      last_login: new Date(),
      updated_at: site.updated_at,
    },
  });
  await clearAttempts(key);

  res.json({
    success: true,
    token: signToken(site.id, site.site_url, site.max_login_duration),
    message: 'success',
  });
}
