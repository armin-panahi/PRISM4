import assert from 'node:assert/strict'
import { readFile, readdir, access } from 'node:fs/promises'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'

const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))

const entry = manifest['index.html']

assert.ok(entry?.file, 'Missing Vite client entry')

const directories = await readdir('dist/blog', {
  withFileTypes: true,
})

const articleDirectories = directories.filter((directory) => directory.isDirectory())

assert.ok(articleDirectories.length > 0, 'No static articles generated')

const files = [
  'dist/blog/index.html',
  ...articleDirectories.map((directory) => `dist/blog/${directory.name}/index.html`),
]

for (const file of files) {
  test('static blog page: ' + file, async () => {
    const html = await readFile(file, 'utf8')
    const dom = new JSDOM(html)

    try {
      const { document } = dom.window

      assert.equal(document.documentElement.lang, 'fa')
      assert.equal(document.documentElement.dir, 'rtl')

      assert.equal(document.querySelectorAll('#root').length, 1)
      assert.equal(document.querySelectorAll('.prism-layout').length, 1)
      assert.equal(document.querySelectorAll('main#main-content').length, 1)
      assert.equal(document.querySelectorAll('main h1').length, 1)

      assert.equal(document.querySelectorAll('.prism-layout > .prism-design > header').length, 1)

      assert.equal(document.querySelectorAll('.prism-layout > .prism-design > footer').length, 1)

      assert.ok(document.querySelector('#blog-top main'))
      assert.ok(document.title.trim())

      assert.ok(document.querySelector('meta[name="description"]')?.content.trim())

      const script = document.querySelector('script[type="module"][src]')

      assert.ok(script, 'Missing client script')
      assert.ok(script.getAttribute('src').endsWith('/' + entry.file))

      await access('dist/' + entry.file)

      assert.equal(document.querySelector('#other-language'), null)
      assert.equal(document.querySelector('script[src$="blog-controls.js"]'), null)

      if (file !== 'dist/blog/index.html') {
        assert.ok(document.querySelector('main article'))
        assert.ok(document.querySelector('article header h1'))
        assert.ok(document.querySelector('article header time'))
      }
    } finally {
      dom.window.close()
    }
  })
}
