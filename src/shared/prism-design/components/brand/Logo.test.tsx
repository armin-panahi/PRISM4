// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { I18nContext } from '../../hooks/useI18n'
import { dictionaries, directionOf, type Locale } from '../../i18n'
import { Logo } from './Logo'
import { PrismMark } from './PrismMark'

afterEach(cleanup)

function renderLogo(locale: Locale, onClick = vi.fn()) {
  return render(
    <MemoryRouter>
      <I18nContext.Provider value={{ locale, dir: directionOf(locale), t: dictionaries[locale], setLocale: vi.fn(), toggleLocale: vi.fn() }}>
        <Logo onClick={onClick} className="brand-fixture" />
      </I18nContext.Provider>
    </MemoryRouter>,
  )
}

describe('PRISM4 branding', () => {
  it.each(['fa', 'en'] as const)('preserves the accessible home link and localized brand direction in %s', (locale) => {
    const onClick = vi.fn()
    renderLogo(locale, onClick)
    const link = screen.getByRole('link', { name: `PRISM4, ${dictionaries[locale].nav.home}` })
    expect(link.getAttribute('href')).toBe('/')
    expect(link.getAttribute('dir')).toBe(directionOf(locale))
    const wordmark = link.querySelector('span[dir="ltr"]')
    expect(wordmark?.textContent).toBe('PRISM4')
    expect(link.textContent).toBe('PRISM4')
    expect(link.classList.contains('brand-fixture')).toBe(true)
    const image = link.querySelector('img')
    expect(link.firstElementChild).toBe(image)
    expect(link.lastElementChild).toBe(wordmark)
    expect(image?.getAttribute('alt')).toBe('')
    expect(image?.getAttribute('aria-hidden')).toBe('true')
    expect(image?.getAttribute('width')).toBe('36')
    expect(image?.getAttribute('height')).toBe('36')
    fireEvent.click(link)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('uses the supplied optimized image and preserves the mark sizing API', () => {
    const { container } = render(<PrismMark size={48} className="mark-fixture" />)
    const image = container.querySelector('img')
    expect(image?.getAttribute('src')).toContain('prism4-logo-128.webp')
    expect(image?.getAttribute('width')).toBe('48')
    expect(image?.getAttribute('height')).toBe('48')
    expect(image?.classList.contains('mark-fixture')).toBe(true)
  })
})
