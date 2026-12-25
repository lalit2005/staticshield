![image](https://user-images.githubusercontent.com/69138026/123915493-30b28c80-d99e-11eb-8a64-2d07977661d0.png)

![image](https://user-images.githubusercontent.com/69138026/123914848-7b7fd480-d99d-11eb-9bca-463f4d7e68e6.png)

# [How I built it](https://lalit2005.hashnode.dev/staticshield)

## Demo

Password protect a website in less than 2 mins!!

https://user-images.githubusercontent.com/69138026/123917671-ab7ca700-d9a0-11eb-8531-4297d2b12ced.mp4


## Some useful links that you might require

1. StaticShield website - https://staticshield.vercel.app
2. StaticShield Docs - https://staticshield.vercel.app/docs (source in [`docs/`](./docs))
3. GitHub repo - https://github.com/Lalit2005/staticshield
4. GitHub repo (StaticShield examples) - https://github.com/Lalit2005/staticshield-examples

> **Note**
> StaticShield is client-side protection. The content of a protected page is still in its source code, so do not use it for secrets. [Read more](./docs/security.md)

## Tech stack 📚

1. Next.js - React framework
2. TailwindCSS and Geist UI - Styling
3. Turso (SQLite) with Prisma - Database
4. NextAuth.js - Authentication with GitHub or Google
5. SWR, React Hook Form and Zod - Data fetching, forms and validation
6. esbuild - Minifying the script that protected sites load
7. Web3forms - Form submissions (optional)
8. Vercel - Hosting

## Running it locally

```sh
cp .env.example .env.local   # then fill in the secrets and a GitHub OAuth app
npm install
npm run db:setup             # creates the tables, in ./local.db by default
npm run dev
```

After changing `prisma/schema.prisma`, update `db/schema.sql` to match. `npm run db:setup` only creates missing tables; it does not alter existing ones.

## Deploying for free

It runs on the free plans of Turso and Vercel. Follow [the self hosting guide](./docs/self-hosting.md).
