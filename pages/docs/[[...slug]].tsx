import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import NextLink from 'next/link';
import { MDXRemote, type MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import 'highlight.js/styles/github-dark.css';
import Navbar from '@/components/Navbar';
import { mdxComponents } from '@/components/docs/mdx';
import { docsNav, docsSlugs, readDoc } from '@/lib/server/docs';

interface Props {
  title: string;
  href: string;
  nav: typeof docsNav;
  content: MDXRemoteSerializeResult;
}

export default function Docs({ title, href, nav, content }: Props) {
  return (
    <div>
      <Head>
        <title>{`${title} | StaticShield docs`}</title>
      </Head>
      <Navbar />
      <div className='max-w-6xl px-6 pt-24 mx-auto md:flex md:gap-12'>
        <nav className='md:w-52 md:shrink-0'>
          {nav.map((item) => (
            <NextLink
              key={item.href}
              href={item.href}
              aria-current={item.href === href ? 'page' : undefined}
              className={`block py-1.5 hover:text-blue-600 ${
                item.href === href ? 'font-bold text-blue-600' : 'text-gray-700'
              }`}
            >
              {item.title}
            </NextLink>
          ))}
        </nav>
        <main className='min-w-0 pb-24 prose max-w-none grow'>
          <h1 className='mt-8 md:mt-0'>{title}</h1>
          <MDXRemote {...content} components={mdxComponents} />
        </main>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = (params?.slug as string[]) || [];
  const { title, source } = readDoc(slug);
  return {
    props: {
      title,
      href: ['/docs', ...slug].join('/'),
      nav: docsNav,
      content: await serialize(source, {
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [[rehypeHighlight, { ignoreMissing: true }]],
        },
      }),
    },
  };
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: docsSlugs.map((slug) => ({ params: { slug } })),
  fallback: false,
});
