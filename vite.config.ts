import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.PRISM_BASE_PATH || '/',
  plugins: [react()],
  build: {
    assetsInlineLimit(file) {
      if (/[/\\]assets[/\\](articles|team[/\\]thumbnails)[/\\]/.test(file)) return false
    },
  },
})
