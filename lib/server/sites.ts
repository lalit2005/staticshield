import type { Site } from '@prisma/client';
import type { SiteRecord } from 'types/interfaces';

/** What the owner's browser may see: everything but the hash and owner ID. */
export function toSiteRecord({
  password_hash: _hash,
  user_id: _userId,
  ...site
}: Site): SiteRecord {
  return JSON.parse(JSON.stringify(site));
}
