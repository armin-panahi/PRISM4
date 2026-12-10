// @ts-check
import console from 'node:console'
import { createServer } from 'vite'
import { validateArticles } from '../src/shared/data/validate-articles.ts'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  /** @type {typeof import('../src/shared/data/articles.ts').articles} */
  const articles = (await server.ssrLoadModule('/src/shared/data/articles.ts')).articles
  /** @type {typeof import('../src/shared/data/members.ts').members} */
  const members = (await server.ssrLoadModule('/src/shared/data/members.ts')).members
  if (!Array.isArray(articles) || !Array.isArray(members)) {
    throw new Error('Invalid shared blog data exports')
  }
  const errors = validateArticles(articles, members)
  if (errors.length) throw new Error(errors.join('\n'))
  console.log(`Validated ${articles.length} articles, including development fixtures.`)
} finally {
  await server.close()
}
