import {
  Avatar,
  Badge,
  Button,
  Popover,
  Textarea,
  useToasts,
} from '@geist-ui/react';
import {
  Book,
  LogOut,
  PlusSquare,
  Send,
  Smile,
  User,
} from '@geist-ui/react-icons';
import type { Session } from 'next-auth';
import { signOut } from 'next-auth/react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useState, type FormEvent, type ReactElement } from 'react';
import Logo from '@/components/Logo';
import { isFormEnabled, submitForm } from '@/lib/web3forms';

type SessionUser = Session['user'];

// Geist's types only allow a string here, though it takes any element.
const popoverContent = (element: ReactElement) => element as any;

function FeedbackForm({ user }: { user: SessionUser }) {
  const [feedback, setFeedback] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [, setToast] = useToasts();

  const send = async (event: FormEvent) => {
    event.preventDefault();
    setIsSending(true);
    try {
      await submitForm({
        subject: 'StaticShield feedback',
        message: feedback,
        name: user?.name || '',
        email: user?.email || '',
      });
      setFeedback('');
      setToast({
        text: 'Your feedback was successfully delivered',
        type: 'success',
      });
    } catch (error) {
      setToast({ text: error.message, type: 'error' });
    }
    setIsSending(false);
  };

  return (
    <form onSubmit={send}>
      <Popover.Item>Thanks for giving feedback 😀</Popover.Item>
      <Popover.Item>
        <Textarea
          aria-label='Feedback'
          required
          minLength={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
      </Popover.Item>
      <Popover.Item>
        <Button htmlType='submit' type='secondary' loading={isSending}>
          Send Feedback <Send className='p-1' />
        </Button>
      </Popover.Item>
    </form>
  );
}

const itemClass = 'flex items-center w-full font-bold hover:text-blue-600';
const iconClass = 'w-5 h-5 mr-3';

function UserMenu({ user }: { user: SessionUser }) {
  return (
    <div className='!min-w-[200px]'>
      <Popover.Item>
        <span className='flex items-center font-bold'>
          <User className={iconClass} />
          {user?.name || user?.email}
        </span>
      </Popover.Item>
      <Popover.Item line />
      {[
        { name: 'Add new site', href: '/new', Icon: PlusSquare },
        { name: 'Support', href: '/support', Icon: Smile },
        { name: 'Docs', href: '/docs', Icon: Book },
      ].map(({ name, href, Icon }) => (
        <Popover.Item key={href}>
          <NextLink href={href} className={itemClass}>
            <Icon className={iconClass} />
            {name}
          </NextLink>
        </Popover.Item>
      ))}
      <Popover.Item line />
      <Popover.Item>
        <button
          type='button'
          className={itemClass}
          onClick={() => signOut({ callbackUrl: '/' })}
        >
          <LogOut className={iconClass} />
          Logout
        </button>
      </Popover.Item>
    </div>
  );
}

export default function DashboardNavbar({
  user,
  isNewSiteButtonVisible,
}: {
  user: SessionUser;
  isNewSiteButtonVisible?: boolean;
}) {
  const router = useRouter();

  return (
    <div className='fixed inset-x-0 z-30 flex items-center justify-between px-6 mb-12 border-b border-gray-200 sm:px-16 bg-gray-50'>
      <NextLink href='/dashboard' className='flex items-center select-none'>
        <Logo />
        <Badge type='success' size='small' className='!hidden ml-2 sm:!block'>
          <strong>DASHBOARD</strong>
        </Badge>
      </NextLink>
      <div className='flex items-center gap-3'>
        {isFormEnabled && (
          <Popover
            content={popoverContent(<FeedbackForm user={user} />)}
            className='!hidden sm:!block'
          >
            <Button size='small' auto>
              Feedback
            </Button>
          </Popover>
        )}
        {isNewSiteButtonVisible && (
          <Button
            size='small'
            auto
            title='Password protect a new website'
            className='!hidden sm:!inline-flex items-center'
            onClick={() => router.push('/new')}
          >
            New site
          </Button>
        )}
        <Popover
          content={popoverContent(<UserMenu user={user} />)}
          placement='bottomEnd'
        >
          <Avatar
            src={user?.image || '/staticshield-100x100.png'}
            alt='Account menu'
            size='small'
            className='cursor-pointer'
          />
        </Popover>
      </div>
    </div>
  );
}
