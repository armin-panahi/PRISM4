import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import process from 'node:process'
import console from 'node:console'
import { URL } from 'node:url'

const site = process.argv[2]
assert.ok(site, 'Deployment URL is required')

const base = new URL(site.replace(/\/?$/, '/'))

async function verifyDirectory(directory, route) {
  const local = await readFile(`${directory}/index.html`, 'utf8')
  const response = await globalThis.fetch(new URL(route, base))

  assert.equal(response.status, 200, route)
  assert.match(response.headers.get('content-type') ?? '', /text\/html/i)
  assert.equal(await response.text(), local, `Static HTML mismatch: ${route}`)

  console.log(`PASS: ${route}`)

  const entries = await readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    if (entry.isDirectory()) {
      await verifyDirectory(`${directory}/${entry.name}`, `${route}${entry.name}/`)
    }
  }
}

await verifyDirectory('dist/blog', 'blog/')

console.log('Deployed static blog checks passed.')
