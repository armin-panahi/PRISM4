// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import { ContactSection } from '../components/ContactSection'
import { mockMatchMedia } from '../hooks/mockMatchMedia'

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = []
  private target: Element | null = null
  private readonly callback: IntersectionObserverCallback

  observe = vi.fn((target: Element) => {
    this.target = target
  })
  disconnect = vi.fn()
  unobserve = vi.fn()

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    MockIntersectionObserver.instances.push(this)
  }

  triggerIntersection() {
    if (!this.target) throw new Error('Expected the observer to have a target')

    this.callback(
      [{ isIntersecting: true, target: this.target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }
}

function renderContactSection(locale = 'en') {
  window.localStorage.setItem('prism4-lang', locale)

  return render(
    <MemoryRouter>
      <DesignProviders>
        <ContactSection />
      </DesignProviders>
    </MemoryRouter>,
  )
}

const originalScrollIntoView = HTMLElement.prototype.scrollIntoView

beforeEach(() => {
  MockIntersectionObserver.instances = []
  mockMatchMedia((query) => query.includes('prefers-reduced-motion'))
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    value: vi.fn(),
  })
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  vi.restoreAllMocks()
  vi.unstubAllGlobals()

  if (originalScrollIntoView) {
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: originalScrollIntoView,
    })
  } else {
    delete (HTMLElement.prototype as Partial<HTMLElement>).scrollIntoView
  }
})

describe('ContactSection lazy form', () => {
  it('loads the form when its panel enters the observer root margin and disconnects the observer', async () => {
    renderContactSection()

    expect(screen.queryByRole('form', { name: 'PRISM4 contact form' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Open Contact Form' })).toBeDefined()

    const observer = MockIntersectionObserver.instances[0]
    expect(observer).toBeDefined()
    expect(observer.observe).toHaveBeenCalledTimes(1)

    act(() => observer.triggerIntersection())

    expect(await screen.findByRole('form', { name: 'PRISM4 contact form' })).toBeDefined()
    expect(observer.disconnect).toHaveBeenCalled()
  })

  it('loads the form from its CTA and moves focus to the first field', async () => {
    renderContactSection()

    fireEvent.click(screen.getByRole('button', { name: 'Open Contact Form' }))

    const nameInput = await screen.findByLabelText('Full name')
    await waitFor(() => expect(document.activeElement).toBe(nameInput))
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled()
  })

  it('disconnects the observer when the section unmounts', () => {
    const { unmount } = renderContactSection()
    const observer = MockIntersectionObserver.instances[0]

    expect(observer.observe).toHaveBeenCalledTimes(1)
    unmount()

    expect(observer.disconnect).toHaveBeenCalled()
  })

  it('renders the form immediately when IntersectionObserver is unavailable', async () => {
    vi.stubGlobal('IntersectionObserver', undefined)

    renderContactSection()

    expect(await screen.findByRole('form', { name: 'PRISM4 contact form' })).toBeDefined()
    expect(screen.queryByRole('button', { name: 'Open Contact Form' })).toBeNull()
  })
})
