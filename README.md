# Carlos J. Infante Ramos (dundivet.github.io)

Source of my personal site, published at https://dundivet.github.io/.

Built with Vue 3 and Vite. English at `/`, Spanish at `/es/`.

## Develop

```bash
npm install
npm run dev
```

Requires Node 20.19+ or 22.12+.

## Edit the content

All copy lives in `src/content.js`, once per language. Links are at the top of the same file. The `seo` block of each language holds the page title and the description that search engines and link previews show.

## How it is built

`npm run build` does three things:

1. builds the client into `dist/`;
2. builds a server version of the same app into `dist-server/`;
3. runs `scripts/prerender.mjs`, which renders each language to static HTML (`dist/index.html`, `dist/es/index.html`) with its own title, description, canonical and `hreflang` links, Open Graph tags and JSON-LD, and writes `dist/sitemap.xml`.

The browser then hydrates that HTML, so the content is in the page before any JavaScript runs.

A first-time visitor whose browser asks for Spanish is sent from `/` to `/es/`. The language switch remembers an explicit choice.

## Images

The link-preview cards (`public/og/`), the favicon and the touch icon are drawn by a script. Run it after changing the name, the role or the look:

```bash
npm run images
```

The portrait is `public/img/profile.jpg`, with two WebP sizes beside it (`profile-200.webp`, `profile-400.webp`). Replace all three together.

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
