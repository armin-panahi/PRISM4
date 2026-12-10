import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.PRISM_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    manifest: true,
    assetsInlineLimit(file) {
      if (/[/\\]assets[/\\](articles|team[/\\]thumbnails)[/\\]/.test(file)) return false
    },
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-runtime',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: 'router',
              test: /node_modules[\\/](react-router|react-router-dom)[\\/]/,
              priority: 20,
            },
            // Let the dependency graph split Motion instead of forcing all features into one chunk.
          ],
        },
      },
    },
  },
})
