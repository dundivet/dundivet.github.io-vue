import { ref, watchEffect } from 'vue'

const KEY = 'dundivet.locale'
const SUPPORTED = ['en', 'es']

function initialLocale() {
  try {
    const saved = localStorage.getItem(KEY)
    if (SUPPORTED.includes(saved)) return saved
  } catch {
    // Storage can be unavailable (private mode); fall through to the browser language.
  }
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase()
  return SUPPORTED.includes(browser) ? browser : 'en'
}

const locale = ref(initialLocale())

watchEffect(() => {
  document.documentElement.lang = locale.value
  try {
    localStorage.setItem(KEY, locale.value)
  } catch {
    // Not being able to remember the choice is fine.
  }
})

export function useLocale() {
  return { locale, supported: SUPPORTED }
}
