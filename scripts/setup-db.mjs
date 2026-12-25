// Creates any missing tables in Turso, or in a local SQLite file.
// Safe to run more than once.
import { existsSync, readFileSync } from 'node:fs';
import { createClient } from '@libsql/client';

for (const file of ['.env.local', '.env']) {
  if (existsSync(file)) process.loadEnvFile(file);
}

const url = process.env.TURSO_DATABASE_URL || 'file:./local.db';
const client = createClient({
  url,
  authToken: process.env.TURSO_AUTH_TOKEN || undefined,
});

await client.executeMultiple(
  readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8'),
);
const { rows } = await client.execute(
  "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
);
console.log(
  `Database ready (${url.startsWith('file:') ? url : new URL(url).host}): ${rows.map((row) => row.name).join(', ')}`,
);
client.close();
