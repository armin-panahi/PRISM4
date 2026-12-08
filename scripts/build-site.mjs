import { existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import process from 'node:process'
import { build } from 'vite'

// Feature generators become available when their reviewed branches land.
const resumes = 'scripts/generate-resumes.mjs'
const blog = 'scripts/build-blog-index.mjs'
if (existsSync(resumes)) execFileSync(process.execPath, [resumes], { stdio: 'inherit' })
await build({ build: { manifest: existsSync(blog) } })
if (existsSync(blog)) execFileSync(process.execPath, [blog], { stdio: 'inherit' })
