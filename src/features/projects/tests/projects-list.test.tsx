import { LocaleProvider } from '../../../test/LocaleProvider'
import type { Locale } from '../../../shared/prism-design/i18n'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { ProjectsPage } from '../pages/ProjectsListPage'

function renderList(search = '', locale: Locale = 'fa') {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[`/projects${search}`]}>
      <LocaleProvider value={locale}>
        <ProjectsPage />
      </LocaleProvider>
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

test('reads a tag from the URL and prioritizes it among the six visible switches', () => {
  const html = renderList('?tag=VITE')
  expect(html.match(/role="switch"/g)).toHaveLength(6)
  expect(html).toMatch(/aria-checked="true"[^>]*><bdi>vite<\/bdi>/i)
  expect(html).toContain('href="/projects/sam-market"')
})

test('requires every selected tag from the URL', () => {
  expect(renderList('?tag=React&tag=TypeScript')).toContain('href="/projects/sam-market"')
  expect(renderList('?tag=React&tag=unknown')).not.toContain('href="/projects/sam-market"')
})

test('keeps the empty result state for an unknown member or tag', () => {
  for (const search of ['?member=unknown', '?tag=unknown']) {
    const html = renderList(search)
    expect(html).toContain('هیچ پروژه ای با فیلترهای انتخاب شده یافت نشد.')
    expect(html).not.toContain('href="/projects/sam-market"')
  }
})

test('matches English project text while preserving URL filters across languages', () => {
  const query = '?q=Sam+Market&member=sam-ghorbani'
  expect(renderList(query, 'en')).toContain('Sam Market')
  expect(renderList(query, 'fa')).toContain('href="/projects/sam-market"')
  expect(renderList(query, 'en')).toContain('Clear all filters')
  expect(renderList('?q=Sam+Market&member=unknown', 'en')).not.toContain('href="/projects/sam-market"')
})
