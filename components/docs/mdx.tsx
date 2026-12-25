import { useState, type ReactNode } from 'react';

const CALLOUT_STYLES = {
  info: 'border-blue-400 bg-blue-50',
  tip: 'border-green-400 bg-green-50',
  warning: 'border-yellow-400 bg-yellow-50',
};

const Callout = ({
  type = 'info',
  children,
}: {
  type?: keyof typeof CALLOUT_STYLES;
  children: ReactNode;
}) => (
  <div
    className={`px-5 my-6 border-l-4 rounded overflow-hidden ${CALLOUT_STYLES[type]}`}
  >
    {children}
  </div>
);

const Accordion = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <details className='px-5 py-3 my-6 border border-gray-300 rounded'>
    <summary className='font-semibold cursor-pointer'>{title}</summary>
    {children}
  </details>
);

function Loom({ url, title }: { url: string; title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return isOpen ? (
    <iframe
      src={url.replace('/share/', '/embed/')}
      title={title}
      allowFullScreen
      className='w-full my-6 rounded aspect-video'
    />
  ) : (
    <button
      type='button'
      className='px-4 py-2 my-6 border border-gray-300 rounded'
      onClick={() => setIsOpen(true)}
    >
      ▶ {title}
    </button>
  );
}

export const mdxComponents = { Callout, Accordion, Loom };
