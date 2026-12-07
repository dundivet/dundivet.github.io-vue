import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Deployed at https://dundivet.github.io/ (user site), so base stays '/'.
export default defineConfig({
  base: '/',
  plugins: [vue()],
  build: {
    // One stylesheet. The punch card's code is never downloaded on the
    // prerendered pages (see App.vue), so its styles cannot travel with it.
    cssCodeSplit: false,
  },
})
