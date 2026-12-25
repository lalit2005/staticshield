import { Divider, Snippet as GeistSnippet, Text } from '@geist-ui/react';
import AppLink from '@/components/AppLink';
import type { Snippet } from '@/lib/snippets';

const CodeSnippet: React.FC<Snippet> = ({ code, title, link, caption }) => {
  return (
    <div>
      <AppLink href={link} color className='font-bold'>
        {title}
      </AppLink>
      <div className='!mb-4'>
        <Text small>{caption}</Text>
      </div>
      <GeistSnippet symbol='' type='dark' text={code} width='70%' />
      <Divider />
    </div>
  );
};

export default CodeSnippet;
