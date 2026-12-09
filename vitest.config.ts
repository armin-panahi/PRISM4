import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    include: ['src/**/*.test.{ts,tsx}', 'scripts/{blog,resume}.test.mjs'],
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}', 'scripts/resume-template.mjs'],
      exclude: [
        '**/*.test.*',
        'src/shared/data/blog/**',
        'src/shared/data/projects.ts',
        'src/shared/data/members.ts',
      ],
    },
  },
})
