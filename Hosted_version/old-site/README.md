# Old site (archived, not in use)

This is the previous version of the site, kept for reference only.
It was originally named `zahin-portfolio (1).html` and has been renamed to `index.html`. The contents are unchanged.

**The live site is the `index.html` one folder up, not this one.** Do not upload this folder when publishing.

## Run it on localhost

From the `Hosted_version` folder (needs Node.js installed):

```bash
npx http-server old-site -p 5174 -c-1
```

Then open http://localhost:5174

The new site runs on port 5173 (see the main `README.md`), so both can run at the same time without clashing.

## Known limits when run locally

- It loads Tailwind from the internet (`cdn.tailwindcss.com`), so it needs a connection to look right.
- The two **Email** buttons point at `/cdn-cgi/l/email-protection...`, a Cloudflare feature of the old host. Locally they lead to a "not found" page. Everything else works.
- The contact form never sent anything, here or online. It only shows a thank-you alert.
