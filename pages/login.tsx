import { Button, Text } from '@geist-ui/react';
import { signIn, useSession } from 'next-auth/react';
import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { authOptions } from '@/lib/server/auth';

interface Props {
  providers: { id: string; name: string }[];
}

export default function Login({ providers }: Props) {
  const router = useRouter();
  const { status } = useSession();
  const { error, callbackUrl } = router.query;

  useEffect(() => {
    if (status === 'authenticated') router.replace('/dashboard');
  }, [router, status]);

  return (
    <div className='min-h-screen bg-gray-50'>
      <Head>
        <title>Sign in | StaticShield</title>
      </Head>
      <Navbar />
      <div className='flex flex-col items-center gap-4 px-6 pt-48 text-center'>
        <Text h2>Sign in to StaticShield</Text>
        {error && (
          <p className='px-3 py-1 text-red-500 border border-red-600 rounded'>
            {error === 'OAuthAccountNotLinked'
              ? 'Your email is already used with another sign-in method. Please use that one.'
              : 'Something went wrong while signing in. Please try again.'}
          </p>
        )}
        {providers.map(({ id, name }) => (
          <Button
            key={id}
            type='secondary'
            size='large'
            onClick={() =>
              signIn(id, {
                callbackUrl: callbackUrl?.toString() || '/dashboard',
              })
            }
          >
            Continue with {name}
          </Button>
        ))}
        {providers.length === 0 && (
          <p>Sign-in has not been configured yet. See .env.example.</p>
        )}
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async () => ({
  props: {
    providers: authOptions.providers.map(({ id, name }) => ({ id, name })),
  },
});
