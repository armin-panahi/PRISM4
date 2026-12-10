import { createMemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import {
  hasProjectFilters,
  resetProjectFilters,
  updateFilterParam,
  updateTagParams,
} from '../project-filter-params'

it('adds and removes repeated tag parameters while preserving the other filters', () => {
  const initial = new URLSearchParams('q=shop&member=sam&tag=html')
  const added = updateTagParams(initial, 'CSS', true)
  expect(added.getAll('tag')).toEqual(['html', 'CSS'])
  expect(updateTagParams(added, 'HTML', true).getAll('tag')).toEqual(['html', 'CSS'])
  const removed = updateTagParams(added, 'HTML', false)
  expect(removed.getAll('tag')).toEqual(['CSS'])
  expect(removed.get('q')).toBe('shop')
  expect(removed.get('member')).toBe('sam')
  expect(initial.getAll('tag')).toEqual(['html'])
})

it('restores the combined search, member and tags on Back and Forward', async () => {
  const router = createMemoryRouter([{ path: '/projects' }], {
    initialEntries: ['/projects?tag=HTML'],
  })
  const current = () => new URLSearchParams(router.state.location.search)
  const filters = () => ({
    query: current().get('q'),
    member: current().get('member'),
    tags: current().getAll('tag'),
  })

  try {
    await router.navigate({ search: updateFilterParam(current(), 'member', 'sam').toString() })
    await router.navigate({ search: updateTagParams(current(), 'CSS', true).toString() })
    await router.navigate(
      { search: updateFilterParam(current(), 'q', 'shop').toString() },
      { replace: true },
    )
    expect(filters()).toEqual({ query: 'shop', member: 'sam', tags: ['HTML', 'CSS'] })
    await router.navigate(-1)
    expect(filters()).toEqual({ query: null, member: 'sam', tags: ['HTML'] })
    await router.navigate(-1)
    expect(filters()).toEqual({ query: null, member: null, tags: ['HTML'] })
    await router.navigate(1)
    expect(filters()).toEqual({ query: null, member: 'sam', tags: ['HTML'] })
    await router.navigate(1)
    expect(filters()).toEqual({ query: 'shop', member: 'sam', tags: ['HTML', 'CSS'] })
  } finally {
    router.dispose()
  }
})

it('detects any project filter and ignores unrelated parameters', () => {
  for (const search of ['q=shop', 'member=sam', 'tag=React', 'tag=', 'q=']) {
    expect(hasProjectFilters(new URLSearchParams(search))).toBe(true)
  }
  expect(hasProjectFilters(new URLSearchParams('source=home'))).toBe(false)
})

it('resets all project filters without mutating the original or removing unrelated parameters', () => {
  const initial = new URLSearchParams('q=shop&member=sam&tag=React&tag=CSS&source=home')
  expect(resetProjectFilters(initial).toString()).toBe('source=home')
  expect(initial.toString()).toBe('q=shop&member=sam&tag=React&tag=CSS&source=home')
})

it('restores all filters on Back after reset and clears them on Forward', async () => {
  const original = 'q=shop&member=sam&tag=React&tag=CSS'
  const router = createMemoryRouter([{ path: '/projects' }], {
    initialEntries: [`/projects?${original}`],
  })
  try {
    await router.navigate({
      search: resetProjectFilters(new URLSearchParams(router.state.location.search)).toString(),
    })
    expect(router.state.location.search).toBe('')
    await router.navigate(-1)
    expect(router.state.location.search).toBe(`?${original}`)
    await router.navigate(1)
    expect(router.state.location.search).toBe('')
  } finally {
    router.dispose()
  }
})
