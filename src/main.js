import { createApp, createSSRApp } from 'vue'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/600.css'
import './style.css'
import App from './App.vue'
import { localeFromPath } from './locale.js'

const locale = localeFromPath(location.pathname)
const root = document.getElementById('app')
document.documentElement.lang = locale

// The published pages arrive already rendered (scripts/prerender.mjs) and only
// need hydrating. The dev server sends an empty root, so there we mount.
const app = root.hasChildNodes() ? createSSRApp(App, { locale }) : createApp(App, { locale })
app.mount(root)
