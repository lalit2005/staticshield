import { Breadcrumbs, Button, Row, Text } from '@geist-ui/react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import useSWR from 'swr';
import type { SiteRecord } from 'types/interfaces';
import Footer from '@/components/Footer';
import DashboardNavbar from '@/components/dashboard/Navbar';
import SiteCard from '@/components/dashboard/SiteCard';
import StatCards, { type Stats } from '@/components/dashboard/StatCards';
import withAuth from '@/components/withAuth';
import EmptyImage from '../../public/empty.png';

function getStats(sites: SiteRecord[]): Stats {
  return {
    logins: sites.reduce((sum, site) => sum + site.no_of_logins, 0),
    failedLogins: sites.reduce(
      (sum, site) => sum + site.no_of_failed_logins,
      0,
    ),
    // ISO dates sort alphabetically.
    lastLogin:
      sites
        .map((site) => site.last_login)
        .filter(Boolean)
        .sort()
        .pop() || null,
  };
}

export default withAuth(function Dashboard({ user }) {
  const { data: sites, error } = useSWR<SiteRecord[]>('/api/sites');
  const router = useRouter();
  const stats = getStats(sites || []);

  return (
    <div className='min-h-screen'>
      <Head>
        <title>Dashboard | StaticShield</title>
      </Head>
      <DashboardNavbar user={user} isNewSiteButtonVisible />
      <div className='flex min-h-screen md:ml-[3vw] lg:ml-[5vw]'>
        <div className='w-full px-6 lg:w-2/3 sm:px-16'>
          <div className='pt-24'>
            <Breadcrumbs>
              <Breadcrumbs.Item>StaticShield</Breadcrumbs.Item>
              <Breadcrumbs.Item>Dashboard</Breadcrumbs.Item>
              <Breadcrumbs.Item>Sites and Stats</Breadcrumbs.Item>
            </Breadcrumbs>
          </div>
          <Text h1 className='mt-5 font-extrabold'>
            Your Sites
          </Text>
          {error && <Text type='error'>{error.message}</Text>}
          {!sites && !error && (
            <Skeleton height={150} count={3} style={{ marginTop: '30px' }} />
          )}
          {sites?.map((site) => (
            <div key={site.id} className='my-10'>
              <SiteCard site={site} />
            </div>
          ))}
          {sites?.length === 0 && (
            <div>
              <p className='text-sm text-gray-700'>OH, IT&apos;S</p>
              <h3 className='text-3xl font-bold'>Empty here 😶</h3>
              <Image
                src={EmptyImage}
                placeholder='blur'
                alt=''
                className='w-64'
              />
              <Button onClick={() => router.push('/new')}>
                Password protect a site now
              </Button>
            </div>
          )}
          <div className='block mt-16 lg:hidden'>
            <Text h2 className='mb-10 font-extrabold'>
              Overall stats
            </Text>
            <StatCards {...stats} />
          </div>
        </div>
        <div className='hidden w-1/3 px-8 border-l lg:block border-warmgray-200 bg-warmgray-50'>
          <Row className='sticky top-0 flex-wrap pt-40 justify-evenly'>
            <StatCards {...stats} />
          </Row>
        </div>
      </div>
      <Footer />
    </div>
  );
});
