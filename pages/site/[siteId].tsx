import {
  Breadcrumbs,
  Divider,
  Dot,
  Page,
  Row,
  Tabs,
  Text,
  Tooltip,
} from '@geist-ui/react';
import {
  AlertCircle,
  Code,
  ExternalLink,
  Settings,
} from '@geist-ui/react-icons';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import useSWR from 'swr';
import type { SiteRecord } from 'types/interfaces';
import AppLink from '@/components/AppLink';
import Footer from '@/components/Footer';
import DashboardNavbar from '@/components/dashboard/Navbar';
import StatCards from '@/components/dashboard/StatCards';
import AdvancedSettingsTab from '@/components/site/AdvancedSettingsTab';
import CodeSnippet from '@/components/site/CodeSnippet';
import GeneralSettingsTab from '@/components/site/GeneralSettingsTab';
import withAuth from '@/components/withAuth';
import { api } from '@/lib/api';
import { getSnippets } from '@/lib/snippets';
import type { SiteUpdate } from '@/lib/siteSchema';

export default withAuth(function SitePage({ user }) {
  const { siteId, code, redirect } = useRouter().query;
  const url = siteId
    ? `/api/sites/${encodeURIComponent(String(siteId))}`
    : null;
  const { data: site, error, mutate } = useSWR<SiteRecord>(url);

  // This page only renders in the browser, after sign-in.
  const snippets = site ? getSnippets(site.id, window.location.origin) : [];
  const htmlSnippet = snippets[0]?.code;

  // Pagely sends people here to protect a Pagely site, and wants the code back.
  useEffect(() => {
    if (code !== 'yes' || !redirect || !htmlSnippet) return;
    const target = new URL(String(redirect), 'https://pagely.site');
    if (target.origin !== 'https://pagely.site') return;
    target.searchParams.set('code', htmlSnippet);
    window.location.assign(target);
  }, [code, redirect, htmlSnippet]);

  const update = async (data: SiteUpdate) => {
    await mutate(await api<SiteRecord>(url, 'PATCH', data), false);
  };

  return (
    <div>
      <Head>
        <title>{`${site?.site_name || 'Site'} | StaticShield`}</title>
      </Head>
      <DashboardNavbar user={user} isNewSiteButtonVisible />
      <div className='pt-20'>
        <Page size='large'>
          <Breadcrumbs className='!mb-10'>
            <Breadcrumbs.Item>StaticShield</Breadcrumbs.Item>
            <Breadcrumbs.Item>
              <AppLink href='/dashboard' color>
                Dashboard
              </AppLink>
            </Breadcrumbs.Item>
            <Breadcrumbs.Item>
              {site?.site_name || 'Loading...'}
            </Breadcrumbs.Item>
          </Breadcrumbs>
          {error && <Text type='error'>{error.message}</Text>}
          {site && (
            <>
              <div className='flex items-center'>
                <h1 className='inline-block mr-5 text-3xl font-extrabold sm:text-4xl md:text-5xl'>
                  {site.site_name}
                </h1>
                <Tooltip
                  text={
                    site.is_login_blocked
                      ? 'Logins are blocked. Enable them in the Advanced tab below'
                      : 'Logins are enabled. Block them in the Advanced tab below'
                  }
                  type='dark'
                >
                  <Dot type={site.is_login_blocked ? 'error' : 'success'} />
                </Tooltip>
                <a
                  href={`https://${site.site_url}`}
                  title={site.site_url}
                  target='_blank'
                  rel='noreferrer'
                >
                  <ExternalLink className='inline-block ml-5 !text-blue-400 hover:!text-blue-600' />
                </a>
              </div>
              <Text size='large' type='secondary'>
                {site.site_desc || 'No description ¯\\_(ツ)_/¯'}
              </Text>
              <Divider volume={2} />
              <h2 className='my-10 text-2xl font-bold sm:!text-3xl md:text-5xl'>
                Some stats
              </h2>
              <Row className='flex-wrap !-ml-5 justify-evenly -mt-5'>
                <StatCards
                  logins={site.no_of_logins}
                  failedLogins={site.no_of_failed_logins}
                  lastLogin={site.last_login}
                />
              </Row>
              <Divider volume={2} />
              <h2 className='my-10 text-2xl font-bold sm:!text-3xl md:text-5xl'>
                Site Settings
              </h2>
              <Tabs initialValue='1'>
                <Tabs.Item
                  value='1'
                  label={
                    <>
                      <Code /> Code
                    </>
                  }
                >
                  <Text h3 className='mt-10'>
                    Code snippet
                  </Text>
                  <Text className='!mb-10'>
                    This is the code snippet you should add to your website, and
                    give the top level element of the page the class{' '}
                    <code>staticshield-div</code>.{' '}
                    <AppLink color href='/docs'>
                      Visit docs
                    </AppLink>{' '}
                    for more detailed usage. The content stays in the source of
                    your page, so{' '}
                    <AppLink color href='/docs/features/security'>
                      do not use this for secrets
                    </AppLink>
                    .
                  </Text>
                  {snippets.map((snippet) => (
                    <CodeSnippet key={snippet.title} {...snippet} />
                  ))}
                </Tabs.Item>
                <Tabs.Item
                  value='2'
                  label={
                    <>
                      <Settings /> General
                    </>
                  }
                >
                  <GeneralSettingsTab site={site} update={update} />
                </Tabs.Item>
                <Tabs.Item
                  value='3'
                  label={
                    <>
                      <AlertCircle /> Advanced
                    </>
                  }
                >
                  <AdvancedSettingsTab site={site} update={update} />
                </Tabs.Item>
              </Tabs>
            </>
          )}
        </Page>
      </div>
      <Footer />
    </div>
  );
});
