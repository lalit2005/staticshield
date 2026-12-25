import { readFileSync } from 'node:fs';
import path from 'node:path';

const DOCS = [
  { slug: '', file: 'index', title: 'What is StaticShield' },
  { slug: 'working/how-it-works', file: 'how-it-works', title: 'How it works' },
  {
    slug: 'features/framework-agnostic',
    file: 'framework-agnostic',
    title: 'Framework agnostic',
  },
  { slug: 'features/security', file: 'security', title: 'Security' },
  { slug: 'with/nextjs-11', file: 'with-nextjs-11', title: 'Nextjs 11+' },
  { slug: 'with/nextjs', file: 'with-nextjs', title: 'Nextjs (<11)' },
  { slug: 'with/svelte', file: 'with-svelte', title: 'Svelte' },
  { slug: 'with/sveltekit', file: 'with-svelte-kit', title: 'Svelte Kit' },
  { slug: 'with/vue', file: 'with-vue', title: 'Vue.js' },
  { slug: 'with/nuxtjs', file: 'with-nuxtjs', title: 'Nuxt.js' },
  { slug: 'with/html', file: 'with-html', title: 'HTML' },
  { slug: 'with/angular', file: 'with-angular', title: 'Angular' },
  { slug: 'self-hosting', file: 'self-hosting', title: 'Self hosting' },
];

export const docsNav = DOCS.map(({ slug, title }) => ({
  href: `/docs/${slug}`.replace(/\/$/, ''),
  title,
}));

export const docsSlugs = DOCS.map(({ slug }) =>
  slug.split('/').filter(Boolean),
);

export function readDoc(slug: string[] = []) {
  const doc = DOCS.find((item) => item.slug === slug.join('/'));
  return {
    title: doc.title,
    source: readFileSync(
      path.join(process.cwd(), 'docs', `${doc.file}.md`),
      'utf8',
    ),
  };
}
