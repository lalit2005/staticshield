## What StaticShield protects against

StaticShield puts a password page in front of a static website. It keeps out casual visitors, and people who come across
the link without the password.

<Callout type="warning">
  **This is client-side protection.** The content of your page is still in its source code. The page is only hidden with CSS
  until a script has checked the visitor's login. Anyone who turns off JavaScript, uses "View source" or downloads the page
  with a tool such as `curl` can read everything in it without the password.
</Callout>

Do not use StaticShield for secrets, personal data, or anything that would cause harm if it were read. For those, use
protection on the server, such as the password protection of your hosting provider, so that the content is never sent
to someone who has not logged in.

## How passwords are stored

StaticShield never stores your site's password in plain text. It stores a salted [bcrypt](https://en.wikipedia.org/wiki/Bcrypt)
hash of the password combined with a secret key that is kept outside the database.

## How logins work

- After five attempts in a minute, further attempts to log in to the same site from the same IP address are refused until the minute is over.
- A login gives the browser a signed token. It is only valid for one site ID on one domain, and expires after the number of
  days set in the dashboard.
- Blocking logins or changing the password applies to new logins at once. People who are already logged in keep access until
  their token expires.
