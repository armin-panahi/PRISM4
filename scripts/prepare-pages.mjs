import process from 'node:process'
import { copyFile, readFile, stat, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const base = process.argv[2]
const html = await readFile('dist/index.html', 'utf8')
const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map((match) => match[1])
if (!assets.some((asset) => asset.endsWith('.js'))) throw new Error('Missing application entry')
for (const asset of assets) {
  if (!asset.startsWith(base)) throw new Error('Incorrect Pages asset path: ' + asset)
  if (!(await stat(join('dist', asset.slice(base.length)))).size)
    throw new Error('Empty asset: ' + asset)
}
await copyFile('dist/index.html', 'dist/404.html')
await writeFile('dist/.nojekyll', '')
