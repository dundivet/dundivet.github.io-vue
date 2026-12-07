// Server entry, used only at build time by scripts/prerender.mjs.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'

export { content, links, person } from './content.js'
export { SUPPORTED, DEFAULT, STORAGE_KEY, pathFor } from './locale.js'

export function render(locale) {
  return renderToString(createSSRApp(App, { locale }))
}
