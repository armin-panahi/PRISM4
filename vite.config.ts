import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Keep the existing React setup; Tailwind compiles package A's isolated design styles.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
