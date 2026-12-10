import { URL } from 'node:url'
import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { resolve, relative, isAbsolute } from 'node:path'
import process from 'node:process'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'

const base = process.env.PRISM_BASE_PATH || '/'
const origin = 'https://prism4.test'
const dist = resolve('dist')

const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))

const entry = manifest['index.html']

assert.ok(entry?.file, 'Missing Vite client entry')

async function verifyFile(file) {
  const target = resolve(dist, file)
  const location = relative(dist, target)

  assert.ok(!location.startsWith('..') && !isAbsolute(location), 'Asset outside dist: ' + file)

  const info = await stat(target)

  assert.ok(info.isFile(), 'Not a file: ' + file)
  assert.ok(info.size > 0, 'Empty asset: ' + file)
}

async function verifyAsset(value, pageUrl) {
  if (!value || /^(data:|blob:|#)/i.test(value)) return

  const url = new URL(value, pageUrl)

  if (url.origin !== origin) return

  assert.ok(url.pathname.startsWith(base), 'Incorrect base path: ' + value)

  const file = decodeURIComponent(url.pathname.slice(base.length))

  await verifyFile(file)

  if (file.endsWith('.css')) {
    const css = await readFile(resolve(dist, file), 'utf8')

    for (const match of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) {
      const asset = match[2]

      if (asset && !asset.startsWith('#')) {
        const assetUrl = new URL(asset, url)

        if (assetUrl.origin === origin) {
          assert.ok(assetUrl.pathname.startsWith(base), 'Incorrect CSS asset base: ' + asset)

          await verifyFile(decodeURIComponent(assetUrl.pathname.slice(base.length)))
        }
      }
    }
  }
}

test('all Vite manifest assets exist', async () => {
  for (const [key, chunk] of Object.entries(manifest)) {
    assert.ok(chunk.file, 'Missing file for: ' + key)

    await verifyFile(chunk.file)

    for (const file of [...(chunk.css ?? []), ...(chunk.assets ?? [])]) {
      await verifyFile(file)
    }

    for (const imported of [...(chunk.imports ?? []), ...(chunk.dynamicImports ?? [])]) {
      assert.ok(manifest[imported], 'Missing manifest dependency: ' + imported)
    }
  }
})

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
    const pageUrl = origin + base + file.slice(5).replace(/index\.html$/, '')
    const dom = new JSDOM(html, { url: pageUrl })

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
      const heading = document.querySelector('main h1')
      assert.ok(heading?.textContent.trim(), 'Missing page heading')
      const expectedTitle = heading.dataset.documentTitle ?? heading.textContent + ' | PRISM4'
      assert.equal(document.title, expectedTitle, 'Static and client document titles differ')

      assert.ok(document.querySelector('meta[name="description"]')?.content.trim())

      const icons = [...document.querySelectorAll('link[rel="icon"]')]
      assert.equal(icons.length, 2, 'Expected the two shared PRISM4 favicons')
      assert.ok(
        icons.some(
          (icon) =>
            icon.getAttribute('href') === base + 'favicon.ico' &&
            icon.getAttribute('sizes') === 'any',
        ),
        'Missing ICO favicon',
      )
      assert.ok(
        icons.some(
          (icon) =>
            icon.getAttribute('href') === base + 'favicon-64.png' &&
            icon.getAttribute('type') === 'image/png' &&
            icon.getAttribute('sizes') === '64x64',
        ),
        'Missing PNG favicon',
      )

      const script = document.querySelector('script[type="module"][src]')

      assert.ok(script, 'Missing client script')
      assert.equal(script.getAttribute('src'), base + entry.file)

      assert.ok(document.querySelector('link[rel="stylesheet"]'), 'Missing stylesheet')

      for (const element of document.querySelectorAll(
        'img[src], script[src], link[rel="stylesheet"][href], link[rel="preload"][href], link[rel="modulepreload"][href], link[rel="icon"][href]',
      )) {
        const value = element.getAttribute('src') || element.getAttribute('href')

        await verifyAsset(value, pageUrl)
      }

      assert.equal(document.querySelector('#other-language'), null)
      assert.equal(document.querySelector('script[src$="blog-controls.js"]'), null)

      if (file !== 'dist/blog/index.html') {
        const article = document.querySelector('main article')
        assert.ok(article)
        assert.ok(article.querySelector(':scope > header h1'))

        const byline = article.querySelector(':scope > [data-article-byline]')
        assert.ok(byline, 'Missing article byline')
        assert.ok(
          byline.querySelector('time[datetime]')?.dateTime,
          'Missing article publication date',
        )
      }

      const alias = file.replace(/\/index\.html$/, '.html')
      assert.equal(await readFile(alias, 'utf8'), html, 'Static HTML alias differs: ' + alias)
    } finally {
      dom.window.close()
    }
  })
}
