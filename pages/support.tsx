import {
  Button,
  Divider,
  Input,
  Page,
  Text,
  Textarea,
  useToasts,
} from '@geist-ui/react';
import { useRouter } from 'next/router';
import { useState } from 'react';
import AppLink from '@/components/AppLink';
import Footer from '@/components/Footer';
import DashboardNavbar from '@/components/dashboard/Navbar';
import withAuth from '@/components/withAuth';
import { isFormEnabled, submitForm } from '@/lib/web3forms';

export default withAuth(function Support({ user }) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [, setToast] = useToasts();
  const router = useRouter();

  const send = async () => {
    if (!subject.trim() || !message.trim()) {
      setToast({
        text: 'Please enter a valid Subject and Description',
        type: 'error',
      });
      return;
    }
    setIsSending(true);
    try {
      await submitForm({
        subject,
        message,
        name: user?.name || '',
        email: user?.email || '',
      });
      setToast({ text: 'Message successfully delivered', type: 'success' });
      router.push('/dashboard');
    } catch (error) {
      setToast({ text: error.message, type: 'error' });
      setIsSending(false);
    }
  };

  return (
    <div>
      <DashboardNavbar user={user} isNewSiteButtonVisible />
      <Page>
        <Text h1 className='pt-20'>
          Support
        </Text>
        <Text>
          Found a bug or have a question? You can{' '}
          <AppLink
            color
            href='https://github.com/Lalit2005/staticshield/issues/new'
          >
            open an issue on GitHub
          </AppLink>
          {isFormEnabled && ', or send a message here'}.
        </Text>
        {isFormEnabled && (
          <>
            <Divider />
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              width='100%'
              placeholder='How to…'
            >
              Subject
            </Input>
            <Text className='text-base !text-gray-600'>Description</Text>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder='Can you help me with…'
              width='100%'
            />
            <Button
              className='mt-12'
              type='success'
              loading={isSending}
              onClick={send}
            >
              Send message
            </Button>
          </>
        )}
      </Page>
      <Footer />
    </div>
  );
});
