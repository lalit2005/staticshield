import { Code, Input, Modal, Text, Toggle, useToasts } from '@geist-ui/react';
import { useRouter } from 'next/router';
import { useState } from 'react';
import type { SiteRecord } from 'types/interfaces';
import { api } from '@/lib/api';
import type { SiteUpdate } from '@/lib/siteSchema';
import SettingCard from './SettingCard';

const AdvancedSettingsTab: React.FC<{
  site: SiteRecord;
  update: (data: SiteUpdate) => Promise<void>;
}> = ({ site, update }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [typedName, setTypedName] = useState('');
  const [isBlocked, setIsBlocked] = useState(site.is_login_blocked);
  const [, setToast] = useToasts();
  const router = useRouter();

  const saveBlocked = async () => {
    try {
      await update({ is_login_blocked: isBlocked });
      setToast(
        isBlocked
          ? { text: 'Logins blocked successfully', type: 'warning' }
          : { text: 'Logins enabled successfully', type: 'success' },
      );
    } catch (error) {
      setToast({ text: error.message, type: 'error' });
    }
  };

  const deleteSite = async () => {
    try {
      await api(`/api/sites/${site.id}`, 'DELETE');
      setToast({
        text: `Successfully deleted ${site.site_name}`,
        type: 'success',
      });
      router.replace('/dashboard');
    } catch (error) {
      setToast({ text: error.message, type: 'error' });
    }
  };

  return (
    <div>
      <SettingCard
        title='Block logins'
        description={
          <>
            Block new logins temporarily. People who are already logged in keep
            access until their login expires. The{' '}
            <Code>Login expiration time</Code> can be changed in the General
            tab.
          </>
        }
        hint='Takes effect immediately'
        action='Save'
        onAction={saveBlocked}
      >
        Allow logins
        <Toggle
          size='large'
          className='mx-3'
          initialChecked={site.is_login_blocked}
          onChange={(e) => setIsBlocked(e.target.checked)}
        />
        Block logins
      </SettingCard>
      <SettingCard
        className='!border !border-red-500'
        title='Delete site'
        description={
          <>
            <span className='text-red-500'>Permanently remove</span> this
            website from StaticShield. Nobody will be able to log in to it
            anymore, so remember to remove StaticShield&apos;s code from your
            website.
          </>
        }
        hint='This action is irreversible'
        action='Delete permanently'
        actionType='error'
        onAction={() => setIsModalOpen(true)}
      />
      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <Modal.Title>Delete site</Modal.Title>
        <Modal.Subtitle>
          This deletion process cannot be reversed
        </Modal.Subtitle>
        <Modal.Content>
          <Text>
            Enter <Code>{site.site_name}</Code> to continue
          </Text>
          <Input
            width='100%'
            label='Name of site →'
            onChange={(e) => setTypedName(e.target.value)}
          />
        </Modal.Content>
        <Modal.Action passive onClick={() => setIsModalOpen(false)}>
          Cancel
        </Modal.Action>
        <Modal.Action
          onClick={deleteSite}
          disabled={typedName !== site.site_name}
        >
          Delete
        </Modal.Action>
      </Modal>
    </div>
  );
};

export default AdvancedSettingsTab;
