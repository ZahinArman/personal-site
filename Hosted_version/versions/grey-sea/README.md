# Grey Sea version

A second version of the site, built from the "Grey Sea at Cox's Bazar" direction in `docs/design-directions.md`.
**It is not the live site.** The live site is the `index.html` at the top of the project.

The page is the overcast sea from your photo. Your name sits on the horizon line, split so you stand between "Zahin" and "Arman". Each section below is one step deeper: sky, mist, slate, deep water. Amber is the one accent colour.

This folder is self-contained: it has its own copy of the photo, project screenshots and icons, so it can be hosted on its own.

## Run it on localhost

From the `Hosted_version` folder (needs Node.js installed):

```bash
npx http-server versions/grey-sea -p 5175 -c-1
```

Then open http://localhost:5175

## Make it the live site

Upload the contents of this folder (`index.html` and `assets/`) instead of the top-level ones.
