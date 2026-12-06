# Carlos J. Infante Ramos (dundivet.github.io)

Source of my personal site, published at https://dundivet.github.io/.

Built with Vue 3 and Vite. English and Spanish.

## Develop

```bash
npm install
npm run dev
```

Requires Node 20.19+ or 22.12+.

## Edit the content

All copy lives in `src/content.js`, once per language. Links are at the top of the same file.

## The CV

The "Download CV" button serves a one-page PDF per language from `public/cv/`. The PDFs are rendered from the page's own print layout (`src/components/CvSheet.vue`), so they carry the same content as the site. Regenerate them after changing the copy:

```bash
npx playwright install chromium   # once
npm run cv
```

The script fails if a CV no longer fits on one page.

## Publish

```bash
npm run cv
```

Copy the contents of `dist/` to the root of the `dundivet/dundivet.github.io` repository and push to `master`.

`public/service-worker.js` removes the caching service worker that the 2019 version registered. Keep it so returning visitors get the new site.
