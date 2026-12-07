// Turns the built single-page app into static, indexable pages: one per
// language, each with its content already in the HTML and its own metadata.
//
// Runs as the last step of `npm run build`, after the client build (dist/)
// and the server build (dist-server/).
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { content, links, person, render, SUPPORTED, DEFAULT, STORAGE_KEY, pathFor } from '../dist-server/entry-server.js'

const SITE = links.site.replace(/\/$/, '')
const OG_IMAGE = (locale) => `${SITE}/og/carlos-j-infante-ramos-${locale}.png`
const today = new Date().toISOString().slice(0, 10)
const url = (locale) => SITE + pathFor(locale)

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function structuredData(locale) {
  const t = content[locale]
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: url(locale),
    name: t.seo.title,
    description: t.seo.description,
    inLanguage: locale,
    dateModified: today,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: person.name,
      alternateName: person.handle,
      jobTitle: t.role,
      description: t.seo.description,
      url: `${SITE}/`,
      image: `${SITE}/img/profile.jpg`,
      address: { '@type': 'PostalAddress', addressLocality: person.locality, addressCountry: person.country },
      alumniOf: { '@type': 'CollegeOrUniversity', name: person.university },
      knowsAbout: t.seo.knowsAbout,
      knowsLanguage: person.languages,
      sameAs: [links.linkedin, links.github, links.codersrank],
    },
  }
  // "<" is escaped so that no string in the data can close the script tag.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function head(locale, fonts) {
  const t = content[locale]
  const lines = [
    `<title>${escape(t.seo.title)}</title>`,
    `<meta name="description" content="${escape(t.seo.description)}" />`,
    `<meta name="author" content="${escape(person.name)}" />`,
    `<link rel="canonical" href="${url(locale)}" />`,
    ...SUPPORTED.map((code) => `<link rel="alternate" hreflang="${code}" href="${url(code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url(DEFAULT)}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${escape(person.name)}" />`,
    `<meta property="og:title" content="${escape(t.seo.title)}" />`,
    `<meta property="og:description" content="${escape(t.seo.description)}" />`,
    `<meta property="og:url" content="${url(locale)}" />`,
    `<meta property="og:locale" content="${t.seo.ogLocale}" />`,
    ...SUPPORTED.filter((code) => code !== locale).map(
      (code) => `<meta property="og:locale:alternate" content="${content[code].seo.ogLocale}" />`,
    ),
    `<meta property="og:image" content="${OG_IMAGE(locale)}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(`${person.name}. ${t.role}.`)}" />`,
    `<meta property="profile:first_name" content="Carlos J." />`,
    `<meta property="profile:last_name" content="Infante Ramos" />`,
    `<meta property="profile:username" content="${person.handle}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(t.seo.title)}" />`,
    `<meta name="twitter:description" content="${escape(t.seo.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE(locale)}" />`,
    ...fonts.map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`),
    `<script type="application/ld+json">${structuredData(locale)}</script>`,
  ]
  // On the default page only: a first-time visitor whose browser asks for
  // another supported language goes to it. Crawlers do not, and a visitor who
  // has picked a language with the switch stays where they chose.
  if (locale === DEFAULT) {
    const others = SUPPORTED.filter((code) => code !== DEFAULT)
    lines.push(
      `<script>try{var l=localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||(navigator.language||'').slice(0,2).toLowerCase();if(${JSON.stringify(others)}.indexOf(l)>-1)location.replace('/'+l+'/')}catch(e){}</script>`,
    )
  }
  return lines.join('\n    ')
}

const template = await readFile('dist/index.html', 'utf8')
const SEO_BLOCK = /<!--seo:[\s\S]*?<!--\/seo-->/
const ROOT = '<div id="app"></div>'
if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html lost its <!--seo--> block or its empty #app root; prerender needs both.')
}

// The two faces every screen needs straight away. Preloading them means the
// prerendered text does not sit in a fallback font while the CSS is read.
const assets = await readdir('dist/assets')
const fonts = [/^archivo-latin-wdth-normal-.*\.woff2$/, /^ibm-plex-mono-latin-400-normal-.*\.woff2$/]
  .map((pattern) => assets.find((file) => pattern.test(file)))
  .filter(Boolean)

for (const locale of SUPPORTED) {
  const body = await render(locale)
  const html = template
    .replace('<html lang="en">', `<html lang="${locale}">`)
    .replace(SEO_BLOCK, () => head(locale, fonts))
    .replace(ROOT, () => `<div id="app">${body}</div>`)
  const dir = `dist${pathFor(locale)}`
  await mkdir(dir, { recursive: true })
  await writeFile(`${dir}index.html`, html)
  console.log(`${pathFor(locale)}index.html: ${Math.round(html.length / 1024)} kB`)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${SUPPORTED.map(
  (locale) => `  <url>
    <loc>${url(locale)}</loc>
    <lastmod>${today}</lastmod>
${[...SUPPORTED.map((code) => [code, url(code)]), ['x-default', url(DEFAULT)]]
  .map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`)
  .join('\n')}
  </url>`,
).join('\n')}
</urlset>
`
await writeFile('dist/sitemap.xml', sitemap)
console.log('sitemap.xml')
