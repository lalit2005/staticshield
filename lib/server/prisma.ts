import { PrismaClient } from '@prisma/client';
import type { PrismaLibSQL } from '@prisma/adapter-libsql';

const url = process.env.TURSO_DATABASE_URL || 'file:./local.db';

// Turso is reached over HTTP. Only a local file needs the native SQLite driver.
const { PrismaLibSQL: Adapter }: { PrismaLibSQL: typeof PrismaLibSQL } =
  url.startsWith('file:')
    ? require('@prisma/adapter-libsql')
    : require('@prisma/adapter-libsql/web');

const createClient = () =>
  new PrismaClient({
    adapter: new Adapter({
      url,
      authToken: process.env.TURSO_AUTH_TOKEN || undefined,
    }),
  });

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

const prisma = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
