import { execFileSync } from 'node:child_process'
import process from 'node:process'
import { build } from 'vite'

const resumes = 'scripts/generate-resumes.mjs'
const blog = 'scripts/build-blog-index.mjs'

// Resume generation must succeed before the production build.
execFileSync(process.execPath, [resumes], {
  stdio: 'inherit',
})

// Preserve the existing Vite configuration and manifest.
await build()

// Static blog generation must succeed after Vite creates its manifest.
execFileSync(process.execPath, [blog], {
  stdio: 'inherit',
})
