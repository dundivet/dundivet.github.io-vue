// Each language has its own address: English at /, Spanish at /es/.
// That is what lets a search engine index both.

export const SUPPORTED = ['en', 'es']
export const DEFAULT = 'en'
export const STORAGE_KEY = 'dundivet.locale'

export const pathFor = (locale) => (locale === DEFAULT ? '/' : `/${locale}/`)

export function localeFromPath(pathname) {
  const first = pathname.split('/')[1]
  return SUPPORTED.includes(first) && first !== DEFAULT ? first : DEFAULT
}

// Remembered so that a visitor who picks a language is not sent back to the
// one their browser asks for (see the redirect added in scripts/prerender.mjs).
export function rememberLocale(locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Not being able to remember the choice is fine.
  }
}
