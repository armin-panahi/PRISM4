import { cp, mkdir, writeFile } from 'node:fs/promises'

await mkdir('.vercel/output', { recursive: true })
await cp('dist', '.vercel/output/static', { recursive: true })
await writeFile(
  '.vercel/output/config.json',
  JSON.stringify({
    version: 3,
    routes: [
      { handle: 'filesystem' },
      { src: '/(?:assets|resumes|fonts|brand)/(.*)', status: 404 },
      { src: '/(?:favicon\\.ico|favicon-64\\.png|robots\\.txt)$', status: 404 },
      { src: '/(.*)', dest: '/index.html' },
    ],
  }),
)
