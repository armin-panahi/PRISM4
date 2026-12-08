import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { readFile } from 'node:fs/promises'
import process from 'node:process'

const base = process.argv[2]
for (const slug of ['amirhossein-feizi', 'arman-gholamali', 'armin-panahi', 'sam-ghorbani']) {
  const relative = 'resumes/' + slug + '.pdf'
  const local = await readFile('dist/' + relative)
  assert.equal(local.subarray(0, 5).toString(), '%PDF-', relative)
  assert(local.subarray(-1024).includes('%%EOF'), relative + ' incomplete')
  if (base) {
    const url = new globalThis.URL(relative, base.endsWith('/') ? base : base + '/')
    const response = await globalThis.fetch(url)
    assert.equal(response.status, 200, url.href)
    assert.match(response.headers.get('content-type') || '', /application\/pdf/i)
    assert(
      local.equals(Buffer.from(await response.arrayBuffer())),
      relative + ' differs from build',
    )
  }
}
