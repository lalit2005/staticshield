export interface Snippet {
  title: string;
  code: string;
  caption: string;
  link: string;
}

/** The code an owner pastes into their site, for each framework. */
export function getSnippets(siteId: string, baseUrl: string): Snippet[] {
  const src = `${baseUrl}/script.js`;
  // Catches ad blockers and the like that stop script.js from loading.
  const check = `setInterval(()=>{window.staticshieldToken||window.location.replace("${baseUrl}/errors/request-blocked")},5e3);`;
  const css = '.staticshield-div { display: none }';
  const noscriptUrl = `0; url=${baseUrl}/errors/noscript`;

  const html = `<script src='${src}' data-site-id='${siteId}'></script> <script>${check}</script> <style>${css}</style> <noscript><meta http-equiv='refresh' content='${noscriptUrl}'/></noscript>`;
  const svelte = `<svelte:head> ${html} </svelte:head>`;

  return [
    {
      title: 'Vanilla HTML, JS, CSS',
      code: html,
      link: '/docs/with/html',
      caption:
        'Add this snippet to any page in the head tag to password protect it.',
    },
    {
      title: 'Nextjs 11 or greater',
      code: `<Script src='${src}' data-site-id='${siteId}' strategy='beforeInteractive'></Script><Script id='staticshield-check' strategy='beforeInteractive'>{\`${check}\`}</Script><style>{\`${css}\`}</style><noscript><meta httpEquiv='refresh' content='${noscriptUrl}'/></noscript>`,
      link: '/docs/with/nextjs-11',
      caption: "Do not forget to import Script from 'next/script'",
    },
    {
      title: 'Nextjs(<v11)',
      code: `<script src='${src}' data-site-id='${siteId}' /><script dangerouslySetInnerHTML={{ __html: \`${check}\` }} /><style>{\`${css}\`}</style><noscript><meta httpEquiv='refresh' content='${noscriptUrl}'/></noscript>`,
      link: '/docs/with/nextjs',
      caption: 'Do not forget to inject the script in Next.js <Head> tag.',
    },
    {
      title: 'Svelte',
      code: svelte,
      link: '/docs/with/svelte',
      caption: 'Add this to any svelte page to password protect it.',
    },
    {
      title: 'SvelteKit',
      code: svelte,
      link: '/docs/with/sveltekit',
      caption: 'Add the snippet in any page to password protect it.',
    },
    {
      title: 'VueJS',
      code: html,
      link: '/docs/with/vue',
      caption: 'Add the snippet in `index.html` to protect the whole Vue app.',
    },
    {
      title: 'NuxtJS',
      code: `<script>
export default {
  head() {
    return {
      script: [
        {
          hid: 'staticshield',
          src: '${src}',
          'data-site-id': '${siteId}',
        },
      ],
    }
  },
}
</script>

<style>
${css}
</style>
`,
      link: '/docs/with/nuxtjs',
      caption: 'Add the snippet in any page to password protect it.',
    },
    {
      title: 'Angular',
      code: `
ngOnInit(): void {
  const script = document.createElement("script")
  script.type = 'text/javascript';
  script.src = '${src}';
  script.dataset.siteId = '${siteId}';

  document.querySelector('head')?.appendChild(script);
}
`,
      link: '/docs/with/angular',
      caption:
        'Add the snippet in `app.component.ts` to protect the whole Angular app. To password protect a single page, add the snippet in `{page-component}.component.ts`',
    },
  ];
}
