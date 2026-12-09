import { JSDOM } from 'jsdom'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

function collectStyles(manifest, key, visited = new Set(), styles = new Set()) {
  if (visited.has(key)) return styles

  visited.add(key)

  const chunk = manifest[key]

  if (!chunk) {
    throw new Error('Missing manifest chunk: ' + key)
  }

  for (const imported of [...(chunk.imports ?? []), ...(chunk.dynamicImports ?? [])]) {
    collectStyles(manifest, imported, visited, styles)
  }

  for (const file of chunk.css ?? []) {
    styles.add(file)
  }

  return styles
}

const temporary = await mkdtemp(resolve('node_modules/.prism4-index-'))

try {
  await build({
    build: {
      ssr: 'scripts/render-blog-index.tsx',
      outDir: temporary,
      copyPublicDir: false,
      rollupOptions: {
        output: { entryFileNames: 'render.mjs' },
      },
    },
  })

  const { documentHtml, slugs, expectedArticles, isSafeArticleSlug } = await import(
    pathToFileURL(join(temporary, 'render.mjs')).href
  )

  if (!slugs.every(isSafeArticleSlug)) {
    throw new Error('Invalid article slug in static build')
  }

  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
  const entry = manifest['index.html']

  if (!entry?.file) {
    throw new Error('Missing client entry in Vite manifest')
  }

  const clientEntry = '/' + entry.file
  const cssFiles = [...collectStyles(manifest, 'index.html')]

  if (cssFiles.length === 0) {
    throw new Error('No CSS files found in Vite manifest')
  }

  const styles = await Promise.all(cssFiles.map((file) => readFile(join('dist', file), 'utf8')))

  const blogCss = styles
    .join('\n')
    .replace(/@font-face\s*\{[^}]*\}/g, (rule) =>
      rule.includes('/fonts/vazirmatn/')
        ? rule.replace(/font-display:\s*swap/, 'font-display:optional')
        : rule,
    )

  const digest = createHash('sha256').update(blogCss).digest('hex').slice(0, 16)
  const stylesheet = '/assets/blog-' + digest + '.css'

  await writeFile(join('dist', stylesheet.slice(1)), blogCss)

  const html = documentHtml(stylesheet, '/blog', clientEntry)

  await mkdir('dist/blog', { recursive: true })
  await writeFile('dist/blog/index.html', html)
  await writeFile('dist/blog.html', html)

  for (const { slug, title, author, date, paragraph } of expectedArticles) {
    const path = join('dist/blog', slug)

    await mkdir(path, { recursive: true })

    const page = documentHtml(stylesheet, '/blog/' + slug, clientEntry)
    const dom = new JSDOM(page)

    try {
      const doc = dom.window.document
      const article = doc.querySelector('main article')
      const byline = article?.querySelector(':scope > [data-article-byline]')

      if (
        doc.title !== title + ' | PRISM4' ||
        !article ||
        article.querySelector(':scope > header h1')?.textContent !== title ||
        byline?.querySelector('time')?.dateTime !== date ||
        !author ||
        !byline?.textContent.includes(author) ||
        ![...article.querySelectorAll(':scope > p, :scope > section p')].some(
          (p) => p.textContent === paragraph,
        )
      ) {
        throw new Error('Static content mismatch: ' + slug)
      }
    } finally {
      dom.window.close()
    }

    await writeFile(join(path, 'index.html'), page)
    await writeFile(path + '.html', page)
  }
} finally {
  await rm(temporary, { recursive: true, force: true })
}
