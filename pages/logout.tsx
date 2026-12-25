import { Button, Text } from '@geist-ui/react';
import { signOut } from 'next-auth/react';
import Navbar from '@/components/Navbar';

export default function Logout() {
  return (
    <div className='min-h-screen bg-gray-50'>
      <Navbar />
      <div className='flex flex-col items-center gap-4 pt-48 text-center'>
        <Text h2>Log out of StaticShield?</Text>
        <Button
          type='secondary'
          size='large'
          onClick={() => signOut({ callbackUrl: '/' })}
        >
          Log out
        </Button>
      </div>
    </div>
  );
}
