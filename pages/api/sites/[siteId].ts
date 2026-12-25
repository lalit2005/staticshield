import { withUser } from '@/lib/server/auth';
import { commonPasswordWarning } from '@/lib/server/commonPassword';
import { hashPassword } from '@/lib/server/password';
import prisma from '@/lib/server/prisma';
import { toSiteRecord } from '@/lib/server/sites';
import { firstError, updateSiteSchema } from '@/lib/siteSchema';

// Every query filters on the owner too, so another user's site is a 404.
export default withUser({
  async GET(req, res, userId) {
    const site = await prisma.site.findFirst({
      where: { id: String(req.query.siteId), user_id: userId },
    });
    if (!site) return res.status(404).json({ message: 'Site not found' });
    res.json(toSiteRecord(site));
  },

  async PATCH(req, res, userId) {
    const parsed = updateSiteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: firstError(parsed.error) });
    }
    const { password, ...data } = parsed.data;
    const warning = password && commonPasswordWarning(password);
    if (warning) return res.status(400).json({ message: warning });

    const where = { id: String(req.query.siteId), user_id: userId };
    const { count } = await prisma.site.updateMany({
      where,
      data: {
        ...data,
        ...(password && { password_hash: await hashPassword(password) }),
      },
    });
    const site = count && (await prisma.site.findFirst({ where }));
    if (!site) return res.status(404).json({ message: 'Site not found' });
    res.json(toSiteRecord(site));
  },

  async DELETE(req, res, userId) {
    const { count } = await prisma.site.deleteMany({
      where: { id: String(req.query.siteId), user_id: userId },
    });
    if (!count) return res.status(404).json({ message: 'Site not found' });
    res.json({ success: true });
  },
});
