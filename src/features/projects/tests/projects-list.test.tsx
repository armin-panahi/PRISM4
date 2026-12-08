import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { ProjectsPage } from '../pages/ProjectsListPage'

function renderList(search = '') {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[`/projects${search}`]}>
      <ProjectsPage />
    </MemoryRouter>,
  )
}

test('the reset button and result count are hidden when no project filter is active', () => {
  const html = renderList()
  expect(html).not.toContain('پاک کردن همه فیلترها')
  expect(html).not.toContain('پروژه پیدا شد')
  expect(renderList('?source=home')).not.toContain('پروژه پیدا شد')
})

test.each(['?q=shop', '?member=sam-ghorbani', '?tag=React', '?tag=unknown'])('shows one reset button for %s', (search) => {
  const html = renderList(search)
  expect(html.match(/پاک کردن همه فیلترها/g)).toHaveLength(1)
  expect(html).not.toContain('برچسب های انتخاب شده')
  expect(html).toContain('role="status"')
})
