import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Deployed at https://dundivet.github.io/ (user site), so base stays '/'.
export default defineConfig({
  base: '/',
  plugins: [vue()],
})
