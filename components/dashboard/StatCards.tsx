import { Card, Text, Tooltip } from '@geist-ui/react';
import { formatDistanceToNow } from 'date-fns';

export interface Stats {
  logins: number;
  failedLogins: number;
  /** ISO date of the latest login, if there was one. */
  lastLogin: string | null;
}

export default function StatCards({ logins, failedLogins, lastLogin }: Stats) {
  return (
    <>
      <Card width='300px' className='!mx-5 !my-5' type='success' shadow>
        <Text h5>Successful Logins</Text>
        <Text h2>{logins}</Text>
      </Card>
      <Card width='300px' className='!mx-5 !my-5' type='warning' shadow>
        <Text h5>Unsuccessful Logins</Text>
        <Text h2>{failedLogins}</Text>
      </Card>
      <Tooltip
        text={
          lastLogin ? new Date(lastLogin).toLocaleString() : 'No logins yet'
        }
        type='dark'
      >
        <Card width='300px' className='!mx-5 !my-5' type='secondary' shadow>
          <Text h5>Last Login</Text>
          <Text h2>
            {lastLogin
              ? formatDistanceToNow(new Date(lastLogin), { addSuffix: true })
              : 'Never'}
          </Text>
        </Card>
      </Tooltip>
    </>
  );
}
