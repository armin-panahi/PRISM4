import { execFileSync } from 'node:child_process'
import process from 'node:process'
import { build } from 'vite'

execFileSync(process.execPath, ['scripts/generate-resumes.mjs'], {
  stdio: 'inherit',
})

await build()

execFileSync(process.execPath, ['scripts/build-blog-index.mjs'], {
  stdio: 'inherit',
})
