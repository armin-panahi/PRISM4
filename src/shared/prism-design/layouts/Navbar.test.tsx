// @vitest-environment jsdom
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from './DesignProviders'
import { Navbar } from './Navbar'

const TABLET_QUERY = '(48rem <= width < 64rem)'

function mockTabletViewport(initial: boolean) {
  let matches = initial
  const listeners = new Set<(event: MediaQueryListEvent) => void>()
  vi.stubGlobal('matchMedia', (media: string) => ({
    get matches() {
      return media === TABLET_QUERY ? matches : media === '(prefers-reduced-motion: reduce)'
    },
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn((type: string, listener: (event: MediaQueryListEvent) => void) => {
      if (media === TABLET_QUERY && type === 'change') listeners.add(listener)
    }),
    removeEventListener: vi.fn((type: string, listener: (event: MediaQueryListEvent) => void) => {
      if (media === TABLET_QUERY && type === 'change') listeners.delete(listener)
    }),
    dispatchEvent: vi.fn(() => true),
  }))
  return (next: boolean) => {
    act(() => {
      matches = next
      const event = Object.assign(new Event('change'), { matches, media: TABLET_QUERY })
      for (const listener of Array.from(listeners)) listener(event)
    })
  }
}

function renderNavbar() {
  return render(
    <MemoryRouter initialEntries={['/team']}>
      <DesignProviders>
        <Navbar />
      </DesignProviders>
    </MemoryRouter>,
  )
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  document.documentElement.classList.remove('dark')
  document.documentElement.style.removeProperty('color-scheme')
})

describe('Navbar responsive rendering', () => {
  it('does not mount the tablet panel outside its viewport', () => {
    mockTabletViewport(false)
    const { container } = renderNavbar()
    expect(container.querySelector('#tablet-nav-menu')).toBeNull()
    expect(container.querySelector('a[href="/team"]')).not.toBeNull()
  })

  it('preserves the mounted panel, open/close state and scroll lock on tablets', () => {
    mockTabletViewport(true)
    const { container } = renderNavbar()
    const panel = container.querySelector('#tablet-nav-menu')
    const toggle = container.querySelector<HTMLButtonElement>('[aria-controls="tablet-nav-menu"]')
    if (!panel || !toggle) throw new Error('Expected the tablet menu and toggle')
    const initialOverflow = document.body.style.overflow
    expect(panel.getAttribute('aria-hidden')).toBe('true')
    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(panel.getAttribute('aria-hidden')).toBe('false')
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(panel.getAttribute('aria-hidden')).toBe('true')
    expect(container.querySelector('#tablet-nav-menu')).toBe(panel)
    expect(document.body.style.overflow).toBe(initialOverflow)
  })

  it('closes and unlocks the menu when leaving the tablet viewport and remounts closed', () => {
    const resize = mockTabletViewport(false)
    const { container } = renderNavbar()
    const initialOverflow = document.body.style.overflow
    resize(true)
    const toggle = container.querySelector<HTMLButtonElement>('[aria-controls="tablet-nav-menu"]')
    if (!toggle) throw new Error('Expected the tablet menu toggle after resize')
    fireEvent.click(toggle)
    expect(document.body.style.overflow).toBe('hidden')
    resize(false)
    expect(container.querySelector('#tablet-nav-menu')).toBeNull()
    expect(document.body.style.overflow).toBe(initialOverflow)
    resize(true)
    expect(container.querySelector('#tablet-nav-menu')?.getAttribute('aria-hidden')).toBe('true')
    expect(container.querySelector('[aria-controls="tablet-nav-menu"]')?.getAttribute('aria-expanded')).toBe('false')
  })
})
