How Staticshield works?

For StaticShield to work on your site, you will have to inject a small snippet that you can find in your
[sites dashboard](https://staticshield.vercel.app/dashboard).

It is a **really small** script (a little more than a kilo byte), therefore it does not slow down your page at any costs. And other thing that it requires is just `staticshield-div` class (or className in react ecosystem)
on the top level `div` of the page.

This script looks like below for password protecting a HTML page

```
<script src='https://staticshield.vercel.app/script.js' data-site-id='<SITE-ID>'></script>
<noscript>
	<meta http-equiv='refresh' content='0; url=https://staticshield.vercel.app/errors/noscript'/>
</noscript>
```

The `<SITE-ID>` is the ID of your site. You will find the complete snippet, with the ID filled in, in the
dashboard. All you have to do is copy
paste it in the right place and you can find that place here in the docs.

If you are not getting this, that's fine. You can directly jump into
your favourite framework's documentation part and you will find everything needed there 😀

## Under the hood

When the password protected page with the snippet loads, the script looks for a valid `token` in the browser
storage. If it does not find one, it will redirect you/the end user to a StaticShield hosted login page
where the user will be able to login with password

If the script finds a `token`, it validates it by sending it to StaticShield's servers, which check that it was issued
for this site ID and this domain. If the `token` is valid, the script removes the `staticshield-div` class to show the page.

All of this happens in the browser. Read [what that does and does not protect](/docs/features/security) before you use it.

If the `token` happens to be invalid, the user is then redirected to the login page. The token does not becomes invalid
usually unless it is edited/modified by anyone manually.

The `token` also becomes invalid if it has been expired. The expiration duration can be increased or decreased in the dashboard.

Now you can start integrating StaticShield in your website now.
