# Zahin Arman: personal site

## What's what

| Path | What it is |
|---|---|
| `index.html` | **The live site.** This is the page to publish. |
| `assets/css/` | The site's styles (`site.css`). |
| `assets/js/` | The site's script (`site.js`): theme switch, phone menu, sidebar dot, email link. |
| `assets/images/` | Your photo, project screenshots (`projects/`), and the plaster and wood textures (`textures/`). |
| `assets/icons/` | Tool and channel logos, with their licence notes in `icons-credits.json`. |
| `versions/grey-sea/` | A second design, "Grey Sea". Not live; self-contained. See its `README.md`. |
| `old-site/` | The previous design, archived. Not used by the live site. See `old-site/README.md`. |
| `docs/design-directions.md` | Every design direction offered in the redesign, to build another version from. |
| `PRODUCT.md`, `DESIGN.md` | Who the site is for, and the design rules of the live version. They stay at the top level because the design tools look for them there. |
| `.impeccable/`, `.claude/` | Hidden tool files. Not part of the site; don't upload them. |

## Run the live site on localhost

From this folder (needs Node.js installed):

```bash
npx http-server . -p 5173 -c-1
```

Then open http://localhost:5173

## Publish

Upload `index.html` and the `assets/` folder together. Nothing else is needed.
