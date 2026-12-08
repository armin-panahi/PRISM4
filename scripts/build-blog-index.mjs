import { JSDOM } from 'jsdom'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const temporary = await mkdtemp(resolve('node_modules/.prism4-index-'))
try {
  await build({
    build: {
      ssr: 'scripts/render-blog-index.tsx',
      outDir: temporary,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'render.mjs' } },
    },
  })
  const { documentHtml, slugs, expectedArticles, isSafeArticleSlug } = await import(
    pathToFileURL(join(temporary, 'render.mjs')).href
  )
  if (!slugs.every(isSafeArticleSlug)) throw new Error('Invalid article slug in static build')
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
  const entry = manifest['index.html']
  if (!entry?.file) {
    throw new Error('Missing client entry in Vite manifest')
  }
  const clientEntry = '/' + entry.file
  const styles = await Promise.all(
    manifest['index.html'].css.map((file) => readFile(join('dist', file), 'utf8')),
  )
  // Static blog pages preload Vazirmatn. Keep fallback text stable on slower connections.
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
    const doc = new JSDOM(page).window.document
    const article = doc.querySelector('main article')
    if (
      doc.title !== title ||
      article?.querySelector('h1')?.textContent !== title ||
      article.querySelector('header time')?.dateTime !== date ||
      !author ||
      !article.querySelector('header')?.textContent.includes(author) ||
      ![...article.querySelectorAll('p')].some((p) => p.textContent === paragraph)
    ) {
      throw new Error('Static content mismatch: ' + slug)
    }
    await writeFile(join(path, 'index.html'), page)
    await writeFile(path + '.html', page)
  }
} finally {
  await rm(temporary, { recursive: true, force: true })
}
