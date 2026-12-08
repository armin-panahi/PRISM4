import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validateArticles } from '../src/shared/data/validate-articles.ts'
import { readPreference, writePreference } from '../src/shared/layouts/preferences.ts'

const article = { slug: 'example', authorId: 'author', publishedAt: '2024-02-29' }
const members = [{ id: 'author' }]

test('valid articles and an empty collection pass', () => {
  assert.deepEqual(validateArticles([article], members), [])
  assert.deepEqual(validateArticles([], members), [])
})
test('rejects duplicate or blank slugs and missing authors', () => {
  assert.match(validateArticles([article, article], members).join(), /Duplicate/)
  assert.match(
    validateArticles([{ ...article, slug: ' ' }], members).join(),
    /Invalid article slug/,
  )
  assert.match(validateArticles([article], []).join(), /Unknown author/)
})
test('rejects malformed dates and calendar rollover', () => {
  for (const publishedAt of [
    'invalid',
    '2023-02-29',
    '2024-02-30',
    '2024-13-01',
    '2024-01-01T00:00:00Z',
  ]) {
    assert.match(
      validateArticles([{ ...article, publishedAt }], members).join(),
      /Invalid publication date/,
    )
  }
})
test('preferences tolerate unavailable storage and failed writes', () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  try {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('Blocked')
      },
    })
    assert.equal(readPreference('theme'), null)
    assert.doesNotThrow(() => writePreference('theme', 'light'))
    const values = new Map()
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (key) => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value),
      },
    })
    writePreference('theme', 'light')
    assert.equal(readPreference('theme'), 'light')
    globalThis.localStorage.setItem = () => {
      throw new Error('Quota exceeded')
    }
    assert.doesNotThrow(() => writePreference('theme', 'dark'))
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor)
    else delete globalThis.localStorage
  }
})

test('accepts only safe lowercase article slugs', () => {
  for (const slug of [
    '.',
    '..',
    '../news',
    'one/two',
    'one\\two',
    'a%2fb',
    'index',
    'con',
    'CON',
    'React',
    'react.js',
    'release..notes',
    'react_hooks',
    '-react',
    'react-',
    'react--hooks',
    'مقاله',
  ]) {
    assert.match(validateArticles([{ ...article, slug }], members).join(), /Invalid article slug/)
  }

  for (const slug of ['react', 'react-hooks', 'react-19', '2026']) {
    assert.deepEqual(validateArticles([{ ...article, slug }], members), [])
  }
})

test('detects duplicate slugs regardless of case', () => {
  const errors = validateArticles([article, { ...article, slug: 'EXAMPLE' }], members)

  assert.match(errors.join(), /Duplicate article slug/)
  assert.match(errors.join(), /Invalid article slug/)
})
