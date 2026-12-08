import { expect, test } from 'vitest'
import { getVisibleTags } from '../projects-filters'

const tags = ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Docker', 'Vite', 'Vitest']

test('shows at most six tags by default in their original order', () => {
  expect(getVisibleTags(tags, '', [])).toEqual(tags.slice(0, 6))
  expect(getVisibleTags(tags.slice(0, 3), '', [])).toEqual(tags.slice(0, 3))
})

test('searches all tags, including those outside the default six', () => {
  expect(getVisibleTags(tags, ' VIT ', [])).toEqual(['Vite', 'Vitest'])
  expect(getVisibleTags(tags, 'unknown', [])).toEqual([])
})

test('does not limit search results to six', () => {
  const matching = Array.from({ length: 8 }, (_, index) => `Tech ${index}`)
  expect(getVisibleTags(matching, 'tech', [])).toEqual(matching)
})

test('prioritizes selected tags from the URL when no search is active', () => {
  expect(getVisibleTags(tags, '', [' vite '])).toEqual(['Vite', ...tags.slice(0, 5)])
  expect(getVisibleTags(tags, '   ', ['VITEST', 'missing'])).toEqual([
    'Vitest',
    ...tags.slice(0, 5),
  ])
})

test('keeps the default limit even when more than six tags are selected', () => {
  expect(getVisibleTags(tags, '', tags)).toEqual(tags.slice(0, 6))
  expect(getVisibleTags(tags, 'vitest', tags)).toEqual(['Vitest'])
})
