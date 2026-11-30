import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' : le site fonctionne aussi depuis un sous-dossier (GitHub Pages, etc.)
export default defineConfig({
  plugins: [vue()],
  base: './'
})
