import NextLink from 'next/link';
import type { ComponentProps } from 'react';

type Props = Omit<ComponentProps<typeof NextLink>, 'color'> & {
  underline?: boolean;
  color?: boolean; // blue, like an inline link
};

/** A client-side link with the look of Geist's Link. */
export default function AppLink({
  underline,
  color,
  className = '',
  ...props
}: Props) {
  return (
    <NextLink
      className={`${underline ? 'hover:underline' : ''} ${
        color ? 'text-blue-600 hover:text-blue-500' : ''
      } ${className}`}
      {...props}
    />
  );
}
