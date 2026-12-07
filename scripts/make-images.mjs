// Draws the images that are not photographs: the link-preview card for each
// language (what LinkedIn, WhatsApp or Slack show when the site is shared) and
// the icons. Run it when the name, the role or the look changes:
//
//   npm run images
//
// Needs a Chromium for Playwright, like scripts/make-cv.mjs.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { content, links, person } from '../src/content.js'
import { ROWS, punchCard } from '../src/hollerith.js'
import { SUPPORTED } from '../src/locale.js'

const dataUrl = async (path, type) => `data:${type};base64,${(await readFile(path)).toString('base64')}`

const archivo = await dataUrl('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', 'font/woff2')
const mono400 = await dataUrl('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', 'font/woff2')
const mono600 = await dataUrl('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2', 'font/woff2')
const photo = await dataUrl('public/img/profile.jpg', 'image/jpeg')
const favicon = await readFile('public/favicon.svg', 'utf8')

const fonts = `
  @font-face { font-family: Archivo; src: url(${archivo}) format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
  @font-face { font-family: Plex; src: url(${mono400}) format('woff2'); font-weight: 400; }
  @font-face { font-family: Plex; src: url(${mono600}) format('woff2'); font-weight: 600; }
`

// The same card as the site's PunchCard.vue, drawn at a fixed width.
function cardMarkup(text) {
  return punchCard(text)
    .map(
      (column) =>
        `<div class="column"><span class="print">${column.char === '&' ? '&amp;' : column.char}</span>${ROWS.map(
          (row, y) => `<span${column.rows.includes(row) ? ' class="punched"' : ''}>${y > 1 ? row : ''}</span>`,
        ).join('')}</div>`,
    )
    .join('')
}

function previewCard(locale) {
  const t = content[locale]
  const site = links.site.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><style>
    ${fonts}
    * { box-sizing: border-box; margin: 0; }
    body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #f2eee3; color: #1c1b19; font-family: Archivo, sans-serif; }
    .top { position: absolute; left: 64px; right: 64px; top: 56px; display: flex; justify-content: space-between; align-items: flex-start; }
    h1 { font-weight: 800; font-stretch: 125%; font-size: 100px; line-height: 0.9; letter-spacing: -0.035em; }
    h1 span { display: block; color: #1d4e89; }
    .role { margin-top: 26px; font-weight: 600; font-stretch: 112%; font-size: 35px; line-height: 1.2; }
    .facts { margin-top: 8px; font-family: Plex, monospace; font-size: 20px; color: #57534a; }
    .mount { flex: none; width: 292px; height: 292px; padding: 16px 16px 12px; display: grid; grid-template-rows: minmax(0, 1fr) auto;
      background: #e8dcbb; border: 1px solid #bfae7c; clip-path: polygon(13% 0, 100% 0, 100% 100%, 0 100%, 0 13%); }
    .mount img { display: block; width: 100%; height: 100%; object-fit: cover; border: 1px solid #1c1b19; }
    .mount p { margin-top: 10px; font-family: Plex, monospace; font-weight: 600; font-size: 13.5px; line-height: 1; letter-spacing: 0.2em; text-transform: uppercase; white-space: nowrap; }
    /* The card rises from the bottom edge, like the top card of a deck. */
    .card { position: absolute; left: 64px; top: 478px; width: 1072px; aspect-ratio: 7.375 / 3.25; background: #e8dcbb; border: 1px solid #bfae7c;
      clip-path: polygon(3.2% 0, 100% 0, 100% 100%, 0 100%, 0 12%); }
    .grid { display: grid; grid-template-columns: repeat(80, 1fr); height: 100%; padding: 23.6px 25.7px 25.7px; font-family: Plex, monospace; font-size: 8.8px; line-height: 1; }
    .column { display: grid; grid-template-rows: 1.25fr repeat(12, 1fr); color: #ac9e6e; }
    .column span { display: grid; place-items: center; }
    .column .print { font-weight: 600; color: #57534a; }
    .punched { margin: 6% 16%; color: transparent; background: #f2eee3; box-shadow: inset 0 1.3px 1.3px #2a251866; }
  </style></head><body>
    <div class="top">
      <div>
        <h1>Carlos J. <span>Infante</span> <span>Ramos</span></h1>
        <p class="role">${t.role.replace('&', '&amp;')}</p>
        <p class="facts">${t.place}. ${t.since}.</p>
      </div>
      <div class="mount"><img src="${photo}" alt=""><p>${site}</p></div>
    </div>
    <div class="card"><div class="grid">${cardMarkup(t.card.text)}</div></div>
  </body></html>`
}

const iconPage = (size, padding, background) => `<!doctype html><html><head><style>
  * { margin: 0; } body { width: ${size}px; height: ${size}px; background: ${background}; display: grid; place-items: center; }
  svg { width: ${size - padding * 2}px; height: ${size - padding * 2}px; display: block; }
</style></head><body>${favicon}</body></html>`

// An .ico file can simply wrap a PNG: a 6-byte header, one 16-byte entry, the image.
function ico(png, size) {
  const header = Buffer.alloc(22)
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(1, 4) // one image
  header.writeUInt8(size, 6)
  header.writeUInt8(size, 7)
  header.writeUInt16LE(1, 10) // colour planes
  header.writeUInt16LE(32, 12) // bits per pixel
  header.writeUInt32LE(png.length, 14)
  header.writeUInt32LE(22, 18) // offset of the image
  return Buffer.concat([header, png])
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  await mkdir('public/og', { recursive: true })
  for (const locale of SUPPORTED) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
    await page.setContent(previewCard(locale))
    await page.evaluate(() => document.fonts.ready)
    const file = `public/og/${person.name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}-${locale}.png`
    await page.screenshot({ path: file })
    await page.close()
    console.log(file)
  }

  const touch = await browser.newPage({ viewport: { width: 180, height: 180 } })
  await touch.setContent(iconPage(180, 26, '#f2eee3'))
  await touch.screenshot({ path: 'public/apple-touch-icon.png' })
  console.log('public/apple-touch-icon.png')

  const small = await browser.newPage({ viewport: { width: 32, height: 32 } })
  await small.setContent(iconPage(32, 0, 'transparent'))
  await writeFile('public/favicon.ico', ico(await small.screenshot({ omitBackground: true }), 32))
  console.log('public/favicon.ico')
} finally {
  await browser.close()
}
