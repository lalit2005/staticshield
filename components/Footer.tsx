import { Text } from '@geist-ui/react';
import AppLink from './AppLink';

const FRAMEWORKS = [
  ['Nextjs 11+', '/docs/with/nextjs-11'],
  ['Nextjs', '/docs/with/nextjs'],
  ['Svelte', '/docs/with/svelte'],
  ['Svelte Kit', '/docs/with/sveltekit'],
  ['Vuejs', '/docs/with/vue'],
  ['Nuxtjs', '/docs/with/nuxtjs'],
  ['Angular', '/docs/with/angular'],
  ['HTML', '/docs/with/html'],
  ['Any framework', '/docs/features/framework-agnostic'],
];

const USEFUL_LINKS = [
  ['Guides', '/with'],
  ['Docs', '/docs'],
  ['Support', '/support'],
  ['Made by Lalit', 'https://github.com/Lalit2005'],
];

const Column = ({ title, links }: { title: string; links: string[][] }) => (
  <div className='flex flex-col items-start gap-y-3'>
    <Text small className='mt-2 uppercase !font-bold !text-left'>
      {title}
    </Text>
    {links.map(([name, href]) => (
      <AppLink key={name} href={href} underline>
        {name}
      </AppLink>
    ))}
  </div>
);

export default function Footer() {
  return (
    <div className='py-10 mt-5 px-7 bg-warmgray-100'>
      <div className='grid max-w-xl grid-cols-2 sm:mx-auto'>
        <Column title='Frameworks' links={FRAMEWORKS} />
        <Column title='Useful Links' links={USEFUL_LINKS} />
      </div>
    </div>
  );
}
