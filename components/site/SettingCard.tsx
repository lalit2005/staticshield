import { Button, Card, Text } from '@geist-ui/react';
import type { ReactNode } from 'react';

interface Props {
  title: string;
  description: ReactNode;
  hint: string;
  children?: ReactNode;
  action: string;
  actionType?: 'secondary' | 'error';
  onAction?: () => void;
  disabled?: boolean;
  className?: string;
}

/** One boxed setting, with its button in the footer. */
export default function SettingCard({
  title,
  description,
  hint,
  children,
  action,
  actionType = 'secondary',
  onAction,
  disabled,
  className = '',
}: Props) {
  return (
    <Card className={`!mt-10 ${className}`}>
      <Text className='text-xl font-bold'>{title}</Text>
      <Text p>{description}</Text>
      {children}
      <Card.Footer className='!bg-warmgray-50'>
        <div className='flex items-center justify-between w-full'>
          <Text>{hint}</Text>
          <Button
            type={actionType}
            auto
            size='small'
            onClick={onAction}
            disabled={disabled}
          >
            {action}
          </Button>
        </div>
      </Card.Footer>
    </Card>
  );
}
