import { signIn, useSession } from 'next-auth/react';
import type { Session } from 'next-auth';
import type { ComponentType } from 'react';

/** Shows the page to signed-in users, and sends everyone else to /login. */
export default function withAuth(
  Page: ComponentType<{ user: Session['user'] }>,
) {
  return function AuthedPage() {
    const { data } = useSession({
      required: true,
      onUnauthenticated: () => signIn(),
    });
    return data ? <Page user={data.user} /> : null;
  };
}
