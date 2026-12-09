// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { articleText } from '../../data/article-text'
import { articles } from '../../data/articles'
import { I18nContext } from '../hooks/useI18n'
import { dictionaries, directionOf, type Locale } from '../i18n'
import { Footer } from './Footer'

afterEach(cleanup)

function renderFooter(locale: Locale) {
  return render(
    <MemoryRouter>
      <I18nContext.Provider value={{ locale, dir: directionOf(locale), t: dictionaries[locale], setLocale: vi.fn(), toggleLocale: vi.fn() }}>
        <Footer />
      </I18nContext.Provider>
    </MemoryRouter>,
  )
}

const cases = [
  { locale: 'fa', quick: 'دسترسی سریع', latest: 'آخرین نوشته‌ها', empty: 'هنوز نوشته‌ای منتشر نشده است.' },
  { locale: 'en', quick: 'Quick links', latest: 'Latest posts', empty: 'No posts have been published yet.' },
] as const

describe('Footer navigation', () => {
  it.each(cases)('exposes localized navigation landmarks and article links in $locale', ({ locale, quick, latest, empty }) => {
    renderFooter(locale)
    const footer = screen.getByRole('contentinfo')
    const quickNav = within(footer).getByRole('navigation', { name: quick })
    const latestNav = within(footer).getByRole('navigation', { name: latest })

    expect(
      within(quickNav)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual(['/#about', '/#team', '/#projects', '/#insights', '/#contact'])

    const expected = [...articles].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 4)
    const links = within(latestNav).queryAllByRole('link')
    expect(links).toHaveLength(expected.length)
    if (expected.length === 0) {
      expect(within(latestNav).getByText(empty)).toBeDefined()
    }
    for (const [index, article] of expected.entries()) {
      expect(links[index]?.getAttribute('href')).toBe(`/blog/${article.slug}`)
      expect(links[index]?.textContent).toBe(articleText(article, locale === 'en').title)
    }
  })
})
