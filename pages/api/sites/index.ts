import { withUser } from '@/lib/server/auth';
import { commonPasswordWarning } from '@/lib/server/commonPassword';
import { hashPassword } from '@/lib/server/password';
import prisma from '@/lib/server/prisma';
import { toSiteRecord } from '@/lib/server/sites';
import { firstError, newSiteSchema } from '@/lib/siteSchema';

export default withUser({
  async GET(_req, res, userId) {
    const sites = await prisma.site.findMany({
      where: { user_id: userId },
      orderBy: { updated_at: 'desc' },
    });
    res.json(sites.map(toSiteRecord));
  },

  async POST(req, res, userId) {
    const parsed = newSiteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: firstError(parsed.error) });
    }
    const { password, ...data } = parsed.data;
    const warning = commonPasswordWarning(password);
    if (warning) return res.status(400).json({ message: warning });

    const site = await prisma.site.create({
      data: {
        ...data,
        site_url: data.site_url,
        user_id: userId,
        password_hash: await hashPassword(password),
      },
    });
    res.status(201).json(toSiteRecord(site));
  },
});
