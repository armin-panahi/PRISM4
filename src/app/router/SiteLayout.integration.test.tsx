// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from './routes'
import { members } from '../../shared/data/members'
import { projects } from '../../shared/data/projects'
import { articles } from '../../shared/data/articles'
import { articleText } from '../../shared/data/article-text'
import { dictionaries } from '../../shared/prism-design/i18n'

// Only browser APIs absent in jsdom are simulated. The route tree, providers and pages are real.
const scrollIntoView = vi.fn()
const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
const routers: ReturnType<typeof createMemoryRouter>[] = []
const article = articles[0]

beforeEach(() => {
  window.localStorage.clear()
  window.localStorage.setItem('prism4-lang', 'en')
  vi.stubGlobal('scrollTo', vi.fn())
  vi.stubGlobal('matchMedia', (media: string): MediaQueryList => ({
    matches: media === '(prefers-reduced-motion: reduce)',
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  }))
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    },
  )
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  scrollIntoView.mockClear()
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: scrollIntoView })
})

afterEach(() => {
  cleanup()
  for (const router of routers.splice(0)) router.dispose()
  window.localStorage.clear()
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  document.documentElement.classList.remove('dark')
  document.documentElement.style.removeProperty('color-scheme')
  if (scrollDescriptor) Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
  else Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  routers.push(router)
  const view = render(<RouterProvider router={router} />)
  return { ...view, router }
}

function sharedChrome(container: HTMLElement, locale: 'en' | 'fa' = 'en') {
  const shell = container.querySelector('.prism-layout')
  expect(shell).not.toBeNull()
  const header = container.querySelectorAll<HTMLElement>('.prism-layout > .prism-design > header')
  const footer = container.querySelectorAll<HTMLElement>('.prism-layout > .prism-design > footer')
  expect(header).toHaveLength(1)
  expect(footer).toHaveLength(1)
  const main = screen.getByRole('main')
  expect(container.querySelectorAll('main')).toHaveLength(1)
  expect(main.id).toBe('main-content')

  // Feature-local headers and card footers are not the global site chrome.
  const banners = screen.getAllByRole('banner').filter((element) => !main.contains(element))
  const contentinfos = screen.getAllByRole('contentinfo').filter((element) => !main.contains(element))
  expect(banners).toEqual([header[0]])
  expect(contentinfos).toEqual([footer[0]])

  const { mainNav, mobileNav, footerNav } = dictionaries[locale].a11y
  const nav = container.querySelectorAll(`nav[aria-label="${mobileNav}"]`)
  expect(nav).toHaveLength(1)
  // Also reject duplicate global navigation mounted inside feature content.
  for (const label of [mainNav, mobileNav, footerNav]) {
    expect(main.querySelector(`nav[aria-label="${label}"]`)).toBeNull()
  }
  expect(main.querySelector('a[href="#main-content"]')).toBeNull()
  return { header: header[0], footer: footer[0], main }
}

function clickLink(root: HTMLElement, href: string) {
  const link = root.querySelector<HTMLAnchorElement>(`a[href="${href}"]`)
  if (!link) throw new Error(`Missing link: ${href}`)
  fireEvent.click(link)
}

describe('SiteLayout with the production route tree', () => {
  it('renders Home, the shared chrome, and non-interactive About principles', () => {
    const { container } = renderRoute('/')
    const { main } = sharedChrome(container)
    expect(main.querySelector('#hero-title')).not.toBeNull()
    const about = main.querySelector('#about')
    expect(about).not.toBeNull()
    expect(about?.querySelectorAll('button, [role="button"], [tabindex="0"]')).toHaveLength(0)
    for (const id of ['team', 'projects', 'insights', 'contact']) {
      expect(main.querySelector(`#${id}`)).not.toBeNull()
    }
    const hero = main.querySelector('#top')
    expect(hero?.getAttribute('data-perf')).toBe('lite')
    expect(hero?.querySelectorAll('img[loading="eager"][fetchpriority="high"]')).toHaveLength(1)
    expect(main.querySelectorAll('#team img[loading="eager"], #projects img[loading="eager"], #insights img[loading="eager"]')).toHaveLength(0)
    expect(document.activeElement).toBe(main.querySelector('h1'))
  })

  it('renders identical canonical member cards in Home and Team', async () => {
    const { container, router } = renderRoute('/')
    const homeCards = Array.from(container.querySelectorAll('#team .canonical-member-card article'), (card) => card.outerHTML)
    expect(homeCards).toHaveLength(members.length)
    expect(homeCards.length).toBeGreaterThan(0)

    await act(async () => {
      await router.navigate('/team')
    })

    const teamCards = Array.from(container.querySelectorAll('#team-members article'), (card) => card.outerHTML)
    expect(teamCards).toEqual(homeCards)
  })

  it('renders the canonical Team cards and uses the same chrome when navigating to Projects', async () => {
    const { container, router } = renderRoute('/team')
    const { header, main } = sharedChrome(container)
    for (const member of members) {
      expect(main.querySelector(`a[href="/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
    clickLink(header, '/projects')
    await waitFor(() => expect(router.state.location.pathname).toBe('/projects'))
    const current = sharedChrome(container)
    expect(current.header).toBe(header)
    for (const project of projects) {
      expect(current.main.querySelector(`a[href="/projects/${encodeURIComponent(project.id)}"]`)).not.toBeNull()
    }
    expect(document.activeElement).toBe(current.main.querySelector('h1'))
    const project = projects[0]
    if (!project) throw new Error('Expected a canonical project')
    clickLink(current.main, `/projects/${encodeURIComponent(project.id)}`)
    await waitFor(() => expect(router.state.location.pathname).toBe(`/projects/${encodeURIComponent(project.id)}`))
    expect(sharedChrome(container).main.querySelector('h1')?.textContent).toBe(project.title)
  })

  it('keeps BlogShell as a reading surface on the blog list and detail', async () => {
    const { container, router } = renderRoute('/blog')
    const { header, footer, main } = sharedChrome(container)
    const blog = container.querySelector('#blog-top')
    expect(blog?.contains(main)).toBe(true)
    expect(blog?.contains(header)).toBe(false)
    expect(blog?.contains(footer)).toBe(false)
    expect(blog?.querySelector('nav[aria-label="Main"], nav[aria-label="Mobile bottom navigation"]')).toBeNull()
    for (const item of articles) {
      expect(main.querySelector(`a[href="/blog/${encodeURIComponent(item.slug)}"]`)).not.toBeNull()
    }
    const href = `/blog/${encodeURIComponent(article.slug)}`
    clickLink(main, href)
    await waitFor(() => expect(router.state.location.pathname).toBe(href))
    const current = sharedChrome(container)
    expect(current.header).toBe(header)
    expect(current.footer).toBe(footer)
    expect(current.main.querySelector('h1')?.textContent).toBe(articleText(article, true).title)
    expect(document.activeElement).toBe(current.main.querySelector('h1'))
  })

  it('shares and restores language and theme across routes and a fresh router mount', { timeout: 15000 }, async () => {
    const { container, router, unmount } = renderRoute('/blog')
    const { header } = sharedChrome(container)
    fireEvent.click(within(header).getByRole('button', { name: /Switch language to Persian/ }))
    fireEvent.click(within(header).getByRole('button', { name: dictionaries.fa.a11y.switchToLight }))
    expect(document.documentElement.lang).toBe('fa')
    expect(document.documentElement.dir).toBe('rtl')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('prism4-lang')).toBe('fa')
    expect(window.localStorage.getItem('prism4-theme')).toBe('light')
    expect(container.querySelector('#blog-top')?.getAttribute('data-theme')).toBe('light')
    expect(document.title).toBe('وبلاگ | PRISM4')
    for (const path of ['/team', '/projects', '/', `/blog/${encodeURIComponent(article.slug)}`]) {
      await act(async () => {
        await router.navigate(path)
      })
      sharedChrome(container, 'fa')
      expect(container.querySelector('.prism-layout')?.getAttribute('data-theme')).toBe('light')
      expect(document.documentElement.dir).toBe('rtl')
    }
    unmount()
    const fresh = renderRoute('/blog')
    const restored = sharedChrome(fresh.container, 'fa')
    expect(fresh.container.querySelector('#blog-top')?.getAttribute('data-theme')).toBe('light')
    expect(document.documentElement.lang).toBe('fa')
    fireEvent.click(within(restored.header).getByRole('button', { name: /تغییر زبان به انگلیسی/ }))
    fireEvent.click(within(restored.header).getByRole('button', { name: dictionaries.en.a11y.switchToDark }))
    expect(document.documentElement.dir).toBe('ltr')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('prism4-lang')).toBe('en')
    expect(window.localStorage.getItem('prism4-theme')).toBe('dark')
    expect(fresh.container.querySelector('#blog-top')?.getAttribute('data-theme')).toBe('dark')
  })

  it('moves focus on footer hash navigation and Skip to Content without smooth scrolling in reduced motion', async () => {
    const { container, router } = renderRoute('/blog')
    const { footer } = sharedChrome(container)
    clickLink(footer, '/#contact')
    await waitFor(() => expect(router.state.location.hash).toBe('#contact'))
    const { main, header } = sharedChrome(container)
    const target = main.querySelector('#contact')
    expect(target).not.toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(target))
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' })
    scrollIntoView.mockClear()
    const skip = header.querySelector<HTMLAnchorElement>('a[href="#main-content"]')
    if (!skip) throw new Error('Missing skip link')
    skip.focus()
    fireEvent.click(skip)
    expect(document.activeElement).toBe(main)
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' })
  })

  it('preserves the shared chrome on unknown routes and unknown blog articles', async () => {
    const { container, router } = renderRoute('/missing-route')
    expect(within(sharedChrome(container).main).getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
    await act(async () => {
      await router.navigate('/blog/missing-article')
    })
    expect(within(sharedChrome(container).main).getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
  })
})
