// Renders the one-page CV to PDF, once per language, from the built site.
// The CV is the page's own print layout (src/components/CvSheet.vue), so the
// PDFs always carry the same content as the website.
//
//   npm run cv
//
// Needs a Chromium for Playwright: `npx playwright install chromium`.
// Set CHROMIUM_PATH to use a browser that is already installed.
import { mkdir, writeFile } from 'node:fs/promises'
import { preview } from 'vite'
import { chromium } from 'playwright'

const LOCALES = ['en', 'es']
const OUT_DIRS = ['public/cv', 'dist/cv']
const fileName = (locale) => `carlos-j-infante-ramos-cv-${locale}.pdf`

const server = await preview({ preview: { port: 4179, strictPort: true }, logLevel: 'silent' })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
let failed = false

try {
  for (const locale of LOCALES) {
    const context = await browser.newContext()
    await context.addInitScript((value) => localStorage.setItem('dundivet.locale', value), locale)
    const page = await context.newPage()
    await page.goto('http://localhost:4179/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true })
    await context.close()

    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length
    for (const dir of OUT_DIRS) {
      await mkdir(dir, { recursive: true })
      await writeFile(`${dir}/${fileName(locale)}`, pdf)
    }
    console.log(`${fileName(locale)}: ${pages} page(s), ${Math.round(pdf.length / 1024)} kB`)
    if (pages !== 1) {
      failed = true
      console.error(`  The ${locale} CV no longer fits on one page. Shorten the copy or tighten CvSheet.vue.`)
    }
  }
} finally {
  await browser.close()
  await new Promise((resolve) => server.httpServer.close(resolve))
}

process.exit(failed ? 1 : 0)
