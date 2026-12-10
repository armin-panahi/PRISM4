// @ts-check
import { test } from 'vitest'
import assert from 'node:assert/strict'
import { renderResume } from './resume-template.mjs'

const member = {
  id: 'one',
  name: 'Test',
  role: '',
  bio: '',
  links: {},
  education: [],
  experience: [],
  skills: [],
}
const options = { member, projects: [], articles: [], font: '', css: '' }

test('selects only the member records and includes jointly owned projects', () => {
  const html = renderResume({
    ...options,
    projects: [
      {
        memberIds: ['one', 'two'],
        title: 'Shared project',
        summary: 'Shared summary',
        tags: [],
        links: {},
      },
      { memberIds: ['two'], title: 'Other project', summary: '', tags: [], links: {} },
    ],
    articles: [
      {
        authorId: 'one',
        title: 'Own article',
        summary: 'Own summary',
        publishedAt: '2026-12-05',
        tags: [],
      },
      { authorId: 'two', title: 'Other article', summary: '', publishedAt: '2026-12-05', tags: [] },
    ],
  })
  assert.match(html, /Shared project/)
  assert.match(html, /Own article/)
  assert.doesNotMatch(html, /Other project|Other article/)
})

test('reflects newly added data and handles empty sections', () => {
  const empty = renderResume(options)
  assert.match(empty, /هنوز پروژه ای/)
  assert.match(empty, /هنوز مقاله ای/)
  const next = renderResume({
    ...options,
    articles: [
      { authorId: 'one', title: 'New article', summary: '', tags: [], publishedAt: '2026-12-05' },
    ],
  })
  assert.match(next, /New article/)
  assert.doesNotMatch(next, /هنوز مقاله ای/)
})

test('escapes content and rejects executable links', () => {
  assert.match(
    renderResume({ ...options, member: { ...member, bio: '<script>bad()</script>' } }),
    /&lt;script&gt;/,
  )
  assert.throws(
    () =>
      renderResume({ ...options, member: { ...member, links: { github: 'javascript:alert(1)' } } }),
    /Unsupported/,
  )
})

test('keeps all entries when content grows', () => {
  const articles = Array.from({ length: 30 }, (_, index) => ({
    authorId: 'one',
    title: `Article-${String.fromCharCode(65 + index)}`,
    summary: 'Long content '.repeat(30),
    publishedAt: '2026-12-05',
    tags: [],
  }))
  const html = renderResume({ ...options, articles })
  for (const article of articles) assert.ok(html.includes(article.title))
})
