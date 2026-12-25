// @ts-check
const frameworkDocs = '/docs/features/framework-agnostic';

/** @type {import('next').NextConfig} */
module.exports = {
  serverExternalPackages: [
    '@prisma/client',
    '@prisma/adapter-libsql',
    '@libsql/client',
    'libsql',
  ],
  async redirects() {
    return [
      ...['/signup', '/signin'].map((source) => ({
        source,
        destination: '/login',
        permanent: false,
      })),
      // Linked from older pages, but these guides were never written.
      ...['react', 'preact', 'gatsby'].map((name) => ({
        source: `/docs/with/${name}`,
        destination: frameworkDocs,
        permanent: false,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: '/api/verify-token',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET' },
        ],
      },
    ];
  },
};
