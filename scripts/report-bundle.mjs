import console from 'node:console'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

const directory = resolve('dist')
const manifest = JSON.parse(readFileSync(resolve(directory, '.vite/manifest.json'), 'utf8'))
const seen = new Set()
const files = new Set()

function visit(key) {
  if (seen.has(key)) return
  seen.add(key)
  const chunk = manifest[key]
  if (!chunk) throw new Error(`Missing manifest entry: ${key}`)
  if (/\.(?:js|css)$/.test(chunk.file)) files.add(chunk.file)
  for (const css of chunk.css ?? []) files.add(css)
  for (const imported of chunk.imports ?? []) visit(imported)
}

const entries = Object.keys(manifest).filter((key) => manifest[key].isEntry)
if (!entries.length) throw new Error('No entry found in the Vite manifest')
entries.forEach(visit)
const size = (bytes) => `${(bytes / 1000).toFixed(2)} kB`
let js = 0
let jsGzip = 0
let css = 0
let cssGzip = 0
for (const file of [...files].sort()) {
  const content = readFileSync(resolve(directory, file))
  const compressed = gzipSync(content).length
  if (file.endsWith('.js')) {
    js += content.length
    jsGzip += compressed
  } else {
    css += content.length
    cssGzip += compressed
  }
  console.log(`${file}: ${size(content.length)} (${size(compressed)} gzip)`)
}
console.log(`Initial static JS: ${size(js)} (${size(jsGzip)} gzip)`)
console.log(`Initial static CSS: ${size(css)} (${size(cssGzip)} gzip)`)
console.log('Excludes dynamic imports, images, fonts, and actual network/cache effects.')
