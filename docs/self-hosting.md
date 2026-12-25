StaticShield can be self hosted, using only the free plans of [Turso](https://turso.tech) (database) and
[Vercel](https://vercel.com) (hosting). Vercel's free plan is for non-commercial use.

## 1. Database

Create a database in the [Turso dashboard](https://app.turso.tech), then copy its URL and create a token for it.

<Accordion title='Environment variables from this step'>

`TURSO_DATABASE_URL`= the URL, which starts with `libsql://`

`TURSO_AUTH_TOKEN`= the token

</Accordion>

Fork and clone the repo, put these two variables in a file called `.env.local`, and create the tables:

```sh
npm install
npm run db:setup
```

## 2. Authentication

[Create a GitHub OAuth app](https://github.com/settings/developers). Set the callback URL to
`https://<YOUR-DOMAIN>/api/auth/callback/github`.

If you want Google sign-in too, create an OAuth client in the Google Cloud console with the callback URL
`https://<YOUR-DOMAIN>/api/auth/callback/google`. Each button only appears when its variables are set.

<Accordion title='Environment variables from this step'>

`GITHUB_CLIENT_ID`=

`GITHUB_CLIENT_SECRET`=

`GOOGLE_CLIENT_ID`= (optional)

`GOOGLE_CLIENT_SECRET`= (optional)

</Accordion>

## 3. Secrets

Use a different random string for each of these. You can generate one with `openssl rand -hex 32`.

<Accordion title='Environment variables from this step'>

`NEXTAUTH_SECRET`= signs the sessions of the dashboard

`JWT_SECRET`= signs the logins to protected sites. Changing it logs everyone out.

`HASH_SECRET`= is mixed into the site passwords. Changing it makes every site password stop working.

</Accordion>

## 4. Deploy

Import your fork into Vercel, add all the variables above, and also:

`NEXTAUTH_URL`= the address of your deployment, such as `https://staticshield.vercel.app`

Then deploy. The code snippets in your dashboard point to your own deployment.

## Running it locally

Copy `.env.example` to `.env.local` and fill in the secrets and a GitHub OAuth app with the callback URL
`http://localhost:3000/api/auth/callback/github`. Leave the Turso variables empty to use a local file as the database.

```sh
npm install
npm run db:setup
npm run dev
```
