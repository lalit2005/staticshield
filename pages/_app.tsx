import '@fontsource/inter/variable.css';
import '@fontsource/ibm-plex-mono/400.css';
import 'nprogress/nprogress.css';
import '@/styles/globals.css';
import { CssBaseline, GeistProvider } from '@geist-ui/react';
import { SessionProvider } from 'next-auth/react';
import { NextSeo } from 'next-seo';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import NProgress from 'nprogress';
import { useEffect } from 'react';
import { SWRConfig } from 'swr';
import PwaImages from '@/components/PwaImages';
import { fetcher } from '@/lib/api';

NProgress.configure({ showSpinner: false });

const DESCRIPTION =
  'StaticShield is the easiest way to password protect websites';

export default function MyApp({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  const { events } = useRouter();

  useEffect(() => {
    const start = () => NProgress.start();
    const stop = () => NProgress.done();
    events.on('routeChangeStart', start);
    events.on('routeChangeComplete', stop);
    events.on('routeChangeError', stop);
    return () => {
      events.off('routeChangeStart', start);
      events.off('routeChangeComplete', stop);
      events.off('routeChangeError', stop);
    };
  }, [events]);

  return (
    <SessionProvider session={session}>
      <SWRConfig value={{ fetcher }}>
        <Head>
          <link rel='manifest' href='/manifest.json' />
          <meta name='theme-color' content='#000' />
        </Head>
        <NextSeo
          title='StaticShield'
          description={DESCRIPTION}
          openGraph={{
            url: 'https://staticshield.vercel.app',
            title: 'StaticShield',
            description: DESCRIPTION,
            images: [{ url: 'https://staticshield.vercel.app/ogimage.png' }],
            site_name: 'StaticShield',
          }}
          twitter={{ handle: '@lalitcodes', cardType: 'summary_large_image' }}
        />
        <PwaImages />
        <GeistProvider>
          <CssBaseline />
          <Component {...pageProps} />
        </GeistProvider>
      </SWRConfig>
    </SessionProvider>
  );
}
