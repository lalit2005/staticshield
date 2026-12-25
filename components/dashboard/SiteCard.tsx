import { Card, Text, Dot } from '@geist-ui/react';
import NextLink from 'next/link';
import type { SiteRecord } from 'types/interfaces';

export default function SiteCard({ site }: { site: SiteRecord }) {
  const { site_desc, site_url, site_name, id, is_login_blocked } = site;
  const description =
    site_desc.length > 150 ? `${site_desc.slice(0, 150)}…` : site_desc;

  return (
    <NextLink href={`/site/${id}`} className='block'>
      <Card hoverable className='min-h-[40px] lg:max-w-md max-w-2xl'>
        <Text h3 className='-mb-1 font-bold'>
          <Dot
            type={is_login_blocked ? 'error' : 'success'}
            className='relative mx-2 bottom-1'
            title={`Logins to ${site_name} have been ${
              is_login_blocked ? 'blocked' : 'enabled'
            }`}
          />
          {site_name}
        </Text>
        <Text small type='secondary'>
          {site_url}
        </Text>
        <Text className=' !text-gray-700'>
          {description || 'No description ¯\\_(ツ)_/¯'}
        </Text>
      </Card>
    </NextLink>
  );
}
