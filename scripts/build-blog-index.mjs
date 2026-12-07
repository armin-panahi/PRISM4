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
  const { documentHtml, slugs, isSafeArticleSlug } = await import(
    pathToFileURL(join(temporary, 'render.mjs')).href
  )
  if (!slugs.every(isSafeArticleSlug)) throw new Error('Invalid article slug in static build')
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
  const styles = await Promise.all(
    manifest['index.html'].css.map((file) => readFile(join('dist', file), 'utf8')),
  )
  const html = documentHtml(styles.join('\n'))
  await mkdir('dist/blog', { recursive: true })
  await writeFile('dist/blog/index.html', html)
  await writeFile('dist/blog.html', html)
  for (const slug of slugs) {
    const path = join('dist/blog', slug)
    await mkdir(path, { recursive: true })
    const page = documentHtml(styles.join('\n'), '/blog/' + slug)
    if (
      !page.includes('<article') ||
      !page.includes('<h1') ||
      !page.includes('name="description"') ||
      !page.includes('id="other-language"')
    ) {
      throw new Error('Incomplete static article: ' + slug)
    }
    await writeFile(join(path, 'index.html'), page)
    await writeFile(path + '.html', page)
  }
} finally {
  await rm(temporary, { recursive: true, force: true })
}
