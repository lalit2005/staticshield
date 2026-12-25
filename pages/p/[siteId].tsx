import { useToasts } from '@geist-ui/react';
import { ArrowRight, Lock } from '@geist-ui/react-icons';
import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState, type FormEvent } from 'react';
import { api } from '@/lib/api';
import prisma from '@/lib/server/prisma';
import Logo from '../../public/logo.svg';

interface Props {
  id: string;
  title: string;
  caption: string;
  logoUrl: string;
  notice: string;
}

export default function SiteLogin({
  id,
  title,
  caption,
  logoUrl,
  notice,
}: Props) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [, setToast] = useToasts();
  const heading = title || 'This page is password protected';

  useEffect(() => {
    if (notice) setToast({ text: notice, type: 'warning' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notice]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const siteUrl = String(router.query.redirecturl ?? '');
      const { token } = await api<{ token: string }>(
        '/api/login-to-site',
        'POST',
        { password, siteId: id, siteUrl },
      );
      const redirectUrl = new URL(siteUrl);
      redirectUrl.searchParams.set('staticshield-token', token);
      window.location.replace(redirectUrl);
    } catch (error) {
      setToast({ text: error.message, type: 'error' });
      setIsLoading(false);
    }
  };

  return (
    <div className='max-w-md min-h-screen mx-auto'>
      <Head>
        <title>{heading}</title>
        <meta name='robots' content='noindex' />
        <meta name='referrer' content='no-referrer' />
      </Head>
      <div className='text-center pt-[30vh]'>
        {logoUrl && (
          <img src={logoUrl} className='mx-auto mb-8 -mt-12 h-28' alt='' />
        )}
        <h1 className='mb-5 text-xl font-medium sm:text-2xl'>{heading}</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor='password' hidden>
            Enter password
          </label>
          <Lock className='inline-block px-2 !text-gray-400' />
          <input
            type='password'
            id='password'
            autoFocus
            required
            placeholder='Enter password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='px-5 py-2 border-b border-gray-400 rounded'
          />
          <button type='submit' aria-label='Log in' disabled={isLoading}>
            <ArrowRight
              className={`inline-block px-3 !text-gray-500 hover:!text-gray-900 ${
                isLoading ? 'animate-pulse' : ''
              }`}
            />
          </button>
        </form>
        <p className='!mt-7 text-sm text-gray-700'>{caption}</p>
      </div>
      <NextLink
        href='/'
        className='flex items-center justify-center mt-40 hover:underline'
      >
        <span className='text-gray-700'>Powered by</span>
        <Image src={Logo} alt='' className='w-5 h-5 ml-2 mr-1' />
        <span className='font-medium'>StaticShield</span>
      </NextLink>
    </div>
  );
}

// Rendered on each request, so that the owner's changes show at once.
export const getServerSideProps: GetServerSideProps<Props> = async ({
  params,
  query,
  res,
}) => {
  res.setHeader('Cache-Control', 'private, no-store');

  const site = await prisma.site.findUnique({
    where: { id: String(params.siteId) },
    select: {
      id: true,
      title: true,
      cap: true,
      logo_url: true,
      is_login_blocked: true,
    },
  });
  if (!site) return { notFound: true };
  if (site.is_login_blocked) {
    return {
      redirect: { destination: '/errors/logins-blocked', permanent: false },
    };
  }

  return {
    props: {
      id: site.id,
      title: site.title,
      caption: site.cap,
      logoUrl: site.logo_url,
      notice:
        query.expired === '1'
          ? 'Your session has expired. Please login again'
          : query.invalidtoken === '1'
            ? 'Your saved login is not valid for this page. Please login again'
            : '',
    },
  };
};
