import {
  Button,
  Divider,
  Input,
  Note,
  Page,
  Text,
  Textarea,
} from '@geist-ui/react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { SiteRecord } from 'types/interfaces';
import DashboardNavbar from '@/components/dashboard/Navbar';
import withAuth from '@/components/withAuth';
import { api } from '@/lib/api';
import { newSiteSchema, type NewSite } from '@/lib/siteSchema';

const ErrorMessage = ({ children }: { children?: string }) =>
  children ? (
    <p className='px-3 py-1 text-base text-red-500 border border-red-600 rounded max-w-[384px]'>
      {children}
    </p>
  ) : null;

const check = (name: keyof NewSite) => (value: unknown) => {
  const result = newSiteSchema.shape[name].safeParse(value);
  return result.success || result.error.issues[0].message;
};

export default withAuth(function New({ user }) {
  const router = useRouter();
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<NewSite>({ defaultValues: { max_login_duration: 7 } });

  const { name, url, desc, id } = router.query;

  // Pagely links here with the details of the site to protect.
  useEffect(() => {
    if (name) setValue('site_name', String(name));
    if (url) setValue('site_url', String(url));
    if (desc) setValue('site_desc', String(desc));
  }, [name, url, desc, setValue]);

  const onSubmit = async (data: NewSite) => {
    setServerError('');
    try {
      const site = await api<SiteRecord>('/api/sites', 'POST', data);
      if (name && url && id) {
        router.push({
          pathname: `/site/${site.id}`,
          query: {
            code: 'yes',
            redirect: `https://pagely.site/password-protecting/${encodeURIComponent(String(id))}`,
          },
        });
      } else {
        router.push(`/site/${site.id}`);
      }
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <div>
      <Head>
        <title>Add new site | StaticShield</title>
      </Head>
      <DashboardNavbar user={user} />
      <Page className='!pt-28'>
        <Text h1>Add new site</Text>
        <Text type='secondary'>
          Please fill out the details of the site you want to password protect
        </Text>
        <Note className='my-10' type='secondary'>
          All the data can be changed later in the dashboard except URL of the
          website you want to password protect
        </Note>
        <div className='px-5 py-10 mt-10 border border-gray-500 rounded-lg'>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              placeholder="Acme's employee register"
              width='80%'
              {...register('site_name', { validate: check('site_name') })}
            >
              Name of site
            </Input>
            <ErrorMessage>{errors.site_name?.message}</ErrorMessage>
            <Divider />
            <Input
              placeholder='acme.com'
              label='https://'
              width='80%'
              {...register('site_url', { validate: check('site_url') })}
            >
              URL of site
            </Input>
            <ErrorMessage>{errors.site_url?.message}</ErrorMessage>
            <Divider />
            <Text type='secondary'>
              A short description for your site (optional)
            </Text>
            <Textarea
              placeholder='Acme helps grow your product...'
              width='80%'
              {...register('site_desc', { validate: check('site_desc') })}
            />
            <ErrorMessage>{errors.site_desc?.message}</ErrorMessage>
            <Divider />
            <Input
              placeholder='Sign in to view employee details'
              width='80%'
              {...register('cap', { validate: check('cap') })}
            >
              A caption to be displayed on login page (optional)
            </Input>
            <ErrorMessage>{errors.cap?.message}</ErrorMessage>
            <Divider />
            <Input.Password
              placeholder='••••••••••'
              width='80%'
              autoComplete='new-password'
              crossOrigin={undefined}
              {...register('password', { validate: check('password') })}
            >
              Password for your website. Keep it at least 8 characters long
            </Input.Password>
            <ErrorMessage>{errors.password?.message}</ErrorMessage>
            <Divider />
            <Input
              labelRight='days'
              type='number'
              {...register('max_login_duration', {
                valueAsNumber: true,
                validate: check('max_login_duration'),
              })}
            >
              Login expiration time
            </Input>
            <ErrorMessage>{errors.max_login_duration?.message}</ErrorMessage>
            <Divider />
            <ErrorMessage>{serverError}</ErrorMessage>
            <Button type='success' htmlType='submit' loading={isSubmitting}>
              Add site
            </Button>
          </form>
        </div>
      </Page>
    </div>
  );
});
