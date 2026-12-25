import { Input, Textarea, useToasts } from '@geist-ui/react';
import { useState } from 'react';
import type { SiteRecord } from 'types/interfaces';
import {
  firstError,
  updateSiteSchema,
  type SiteUpdate,
} from '@/lib/siteSchema';
import SettingCard from './SettingCard';

interface Field {
  name: Exclude<keyof SiteUpdate, 'is_login_blocked'>;
  title: string;
  description: string;
  hint: string;
  placeholder?: string;
}

const FIELDS: Field[] = [
  {
    name: 'site_name',
    title: 'Site name',
    description: 'The name of your password protected website',
    hint: 'Please use 48 characters at maximum',
    placeholder: "Acme's website",
  },
  {
    name: 'site_desc',
    title: 'Site Description',
    description: 'A short description about your password protected site',
    hint: 'Please use 250 characters at maximum',
    placeholder: 'Description...',
  },
  {
    name: 'cap',
    title: 'Caption',
    description: 'A caption to be displayed in login page',
    hint: 'Please use 48 characters at maximum',
    placeholder: 'Sign in to view employee details',
  },
  {
    name: 'title',
    title: 'Title',
    description: 'Title to be shown in the login page',
    hint: 'Please use 64 characters at maximum',
    placeholder: 'This page is password protected',
  },
  {
    name: 'logo_url',
    title: 'Logo URL',
    description: 'URL of the logo to be displayed in the login page',
    hint: 'Recommended image dimension is 513 x 513',
    placeholder: 'https://mywebsite.com/logo.png',
  },
  {
    name: 'password',
    title: 'Password',
    description:
      'Set a new password. People who are already logged in stay logged in until their login expires.',
    hint: 'Please use 8 to 50 characters',
    placeholder: '••••••••••',
  },
  {
    name: 'max_login_duration',
    title: 'Login expiration time',
    description:
      'The number of days after which people have to log in again. Applies to new logins.',
    hint: 'Please use 1 to 365 days',
  },
];

interface Props {
  site: SiteRecord;
  update: (data: SiteUpdate) => Promise<void>;
}

function FieldCard({ field, site, update }: Props & { field: Field }) {
  const { name, title, description, hint, placeholder } = field;
  const [value, setValue] = useState(
    name === 'password' ? '' : String(site[name]),
  );
  const [isSaving, setIsSaving] = useState(false);
  const [, setToast] = useToasts();

  const save = async () => {
    const parsed = updateSiteSchema.safeParse({
      [name]: name === 'max_login_duration' ? Number(value) : value,
    });
    if (!parsed.success) {
      setToast({ text: firstError(parsed.error), type: 'error' });
      return;
    }
    setIsSaving(true);
    try {
      await update(parsed.data);
      if (name === 'password') setValue('');
      setToast({
        text: `Successfully updated ${title.toLowerCase()}`,
        type: 'success',
      });
    } catch (error) {
      setToast({ text: error.message, type: 'error' });
    }
    setIsSaving(false);
  };

  const inputProps = {
    value,
    placeholder,
    'aria-label': title,
    onChange: (e: { target: { value: string } }) => setValue(e.target.value),
  };

  return (
    <SettingCard
      title={title}
      description={description}
      hint={hint}
      action='Save'
      onAction={save}
      disabled={isSaving}
    >
      {name === 'site_desc' ? (
        <Textarea width='50%' minHeight='100px' {...inputProps} />
      ) : name === 'password' ? (
        <Input.Password
          width='70%'
          autoComplete='new-password'
          crossOrigin={undefined}
          {...inputProps}
        />
      ) : name === 'max_login_duration' ? (
        <Input type='number' labelRight='days' {...inputProps} />
      ) : (
        <Input width='70%' {...inputProps} />
      )}
    </SettingCard>
  );
}

export default function GeneralSettingsTab(props: Props) {
  return (
    <div>
      {FIELDS.map((field) => (
        <FieldCard key={field.name} field={field} {...props} />
      ))}
      <SettingCard
        title='Site URL'
        description='URL of the password protected website'
        hint='This field cannot be changed'
        action='Save'
        disabled
      >
        <Input
          disabled
          width='70%'
          initialValue={`https://${props.site.site_url}`}
        />
      </SettingCard>
    </div>
  );
}
