// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi, beforeAll } from 'vitest'
import { configure } from '@testing-library/react'
import { routes } from './routes'
import { members } from '../../shared/data/members'
import { projects } from '../../shared/data/projects'
import { projectText } from '../../shared/data/project-text'
import { articles } from '../../shared/data/articles'
import { articleText } from '../../shared/data/article-text'
import { dictionaries } from '../../shared/prism-design/i18n'

// Only browser APIs absent in jsdom are simulated. The route tree, providers and pages are real.
beforeAll(() => {
  configure({ asyncUtilTimeout: 10000 })
})
const scrollIntoView = vi.fn()
const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
const routers: ReturnType<typeof createMemoryRouter>[] = []
const article = articles[0]
if (!article) throw new Error('Expected a canonical article')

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
  for (const meta of Array.from(document.head.querySelectorAll('meta[name="description"]'))) meta.remove()
  if (scrollDescriptor) Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
  else Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

async function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  routers.push(router)
  const view = render(<RouterProvider router={router} />)
  // Cold lazy-route imports include module transformation in isolated test workers.
  await waitFor(() => expect(router.state.initialized).toBe(true), { timeout: 5000 })
  await screen.findByRole('main', {}, { timeout: 5000 })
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
  const siteHeader = header[0]
  const siteFooter = footer[0]
  if (!siteHeader || !siteFooter) throw new Error('Missing shared site chrome')
  return { header: siteHeader, footer: siteFooter, main }
}

function clickLink(root: HTMLElement, href: string) {
  const link = root.querySelector<HTMLAnchorElement>(`a[href="${href}"]`)
  if (!link) throw new Error(`Missing link: ${href}`)
  fireEvent.click(link)
}

function canonicalCardMarkup(card: Element) {
  const clone = card.cloneNode(true)
  if (!(clone instanceof Element)) throw new Error('Expected cloned card element')
  // Only explicitly tested, layout-specific options are excluded.
  clone.removeAttribute('data-stretched-link')
  for (const image of Array.from(clone.querySelectorAll('img'))) {
    image.removeAttribute('loading')
    image.removeAttribute('fetchpriority')
  }
  return clone.outerHTML
}

const descriptions = {
  en: {
    general: 'PRISM4: meet our web development and design team, explore our members, resumes, projects and articles.',
    team: 'Meet the PRISM4 team of web developers and designers. Explore our members, their skills, portfolios and professional resumes.',
    blog: 'Read the PRISM4 team journal: experiences, ideas and practical articles about web development, React and interface design.',
  },
  fa: {
    general: 'PRISM4؛ معرفی تیم توسعه و طراحی وب، اعضا، رزومه‌ها، پروژه‌ها و مقالات تیم.',
    team: 'با اعضای تیم PRISM4، توسعه‌دهندگان و طراحان وب آشنا شوید و مهارت‌ها، نمونه‌کارها و رزومه‌های حرفه‌ای آن‌ها را مشاهده کنید.',
    blog: 'وبلاگ تیم PRISM4؛ تجربه ها، ایده ها و مقاله های کاربردی درباره توسعه وب، ری اکت و طراحی رابط کاربری.',
  },
}

function expectDescription(expected: string, original?: HTMLMetaElement) {
  const metas = document.head.querySelectorAll<HTMLMetaElement>('meta[name="description"]')
  expect(metas).toHaveLength(1)
  expect(document.querySelectorAll('meta[name="description"]')).toHaveLength(1)
  expect(metas[0]?.content).toBe(expected)
  if (original) expect(metas[0]).toBe(original)
}

function seedDescription() {
  const meta = document.createElement('meta')
  meta.name = 'description'
  meta.content = descriptions.fa.general
  document.head.append(meta)
  return meta
}

describe('SiteLayout with the production route tree', { timeout: 20000 }, () => {
  it('renders Home, the shared chrome, and non-interactive About principles', async () => {
    const { container } = await renderRoute('/')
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
    await waitFor(() => {
      expect(document.activeElement).toBe(main.querySelector('h1'))
    })
  })

  it('renders identical canonical member cards in Home and Team, apart from loading priority and stretched links', async () => {
    const { container, router } = await renderRoute('/')
    const home = Array.from(container.querySelectorAll('#team .canonical-member-card article'))
    expect(home).toHaveLength(members.length)
    expect(home.length).toBeGreaterThan(0)
    for (const card of home) expect(card.hasAttribute('data-stretched-link')).toBe(false)
    const homeCards = home.map(canonicalCardMarkup)

    await act(async () => {
      await router.navigate('/team')
    })

    const team = Array.from(container.querySelectorAll('#team-members article'))
    for (const card of team) expect(card.getAttribute('data-stretched-link')).toBe('true')
    expect(team.map(canonicalCardMarkup)).toEqual(homeCards)
    const images = Array.from(container.querySelectorAll('#team-members img'))
    expect(images.length).toBeGreaterThan(0)
    expect(images[0]?.getAttribute('loading')).toBe('eager')
    expect(images[0]?.getAttribute('fetchpriority')).toBe('high')
    for (const image of images.slice(1)) {
      expect(image.getAttribute('loading')).toBe('lazy')
      expect(image.getAttribute('fetchpriority')).not.toBe('high')
    }
  })

  it('keeps project contributor cards free of stretched links and preserves their independent links', async () => {
    const project = projects.find((item) => item.id === 'prism4')
    if (!project) throw new Error('Expected the canonical shared project')
    const { container } = await renderRoute(`/projects/${encodeURIComponent(project.id)}`)
    const cards = Array.from(container.querySelectorAll('[aria-labelledby="project-members-title"] article'))
    expect(cards).toHaveLength(project.memberIds.length)
    expect(cards.length).toBeGreaterThan(1)
    for (const member of members.filter((item) => project.memberIds.includes(item.id))) {
      const resumePath = `/team/${encodeURIComponent(member.slug)}`
      const card = cards.find((item) => item.querySelector(`a[href="${resumePath}"]`))
      if (!card) throw new Error(`Missing contributor card: ${member.id}`)
      expect(card.hasAttribute('data-stretched-link')).toBe(false)
      const links = Array.from(card.querySelectorAll('a'))
      expect(links.filter((link) => link.getAttribute('href') === resumePath)).toHaveLength(2)
      expect(links[0]?.getAttribute('draggable')).toBe('false')
      const destinations = links.map((link) => link.getAttribute('href'))
      for (const kind of ['github', 'linkedin'] as const) {
        if (member.links[kind]) expect(destinations).toContain(member.links[kind])
      }
      if (member.links.email) expect(destinations).toContain(`mailto:${member.links.email}`)
    }
  })

  it('updates the single description for the Team language and resets it on other routes', async () => {
    const { container, router } = await renderRoute('/team')
    const { header } = sharedChrome(container)
    expectDescription(descriptions.en.team)
    fireEvent.click(within(header).getByRole('button', { name: /Switch language to Persian/ }))
    expectDescription(descriptions.fa.team)
    await act(async () => {
      await router.navigate('/projects')
    })
    expectDescription(descriptions.fa.general)
  })

  it.each(['en', 'fa'] as const)('preserves one initial description on direct Blog entry in %s', async (locale) => {
    window.localStorage.setItem('prism4-lang', locale)
    const original = seedDescription()
    await renderRoute('/blog')
    await waitFor(() => {
      expectDescription(descriptions[locale].blog, original)
    })
  })

  it.each(['en', 'fa'] as const)('preserves one initial description on direct Article entry in %s', async (locale) => {
    window.localStorage.setItem('prism4-lang', locale)
    const original = seedDescription()
    await renderRoute(`/blog/${encodeURIComponent(article.slug)}`)
    await waitFor(() => {
      expectDescription(articleText(article, locale).summary, original)
    })
  })

  it('keeps one route-specific description through navigation, language switches and unknown routes', async () => {
    const original = seedDescription()
    const { container, router } = await renderRoute('/team')
    expectDescription(descriptions.en.team, original)
    const href = `/blog/${encodeURIComponent(article.slug)}`
    const navigate = async (path: string) => {
      await act(async () => {
        await router.navigate(path)
      })
    }
    await navigate('/blog')
    expectDescription(descriptions.en.blog, original)
    const { header } = sharedChrome(container)
    fireEvent.click(within(header).getByRole('button', { name: /Switch language to Persian/ }))
    expectDescription(descriptions.fa.blog, original)
    await navigate(href)
    expectDescription(articleText(article, 'fa').summary, original)
    fireEvent.click(within(header).getByRole('button', { name: /تغییر زبان به انگلیسی/ }))
    expectDescription(articleText(article, 'en').summary, original)
    for (const item of articles) {
      await navigate(`/blog/${encodeURIComponent(item.slug)}`)
      expectDescription(articleText(item, 'en').summary, original)
    }
    await navigate('/blog/missing-article')
    expectDescription(descriptions.en.general, original)
    await navigate(href)
    expectDescription(articleText(article, 'en').summary, original)
    await navigate('/projects')
    expectDescription(descriptions.en.general, original)
    await navigate('/team')
    expectDescription(descriptions.en.team, original)
    await navigate('/missing-route')
    expectDescription(descriptions.en.general, original)
    await navigate('/blog')
    expectDescription(descriptions.en.blog, original)
  })

  it('renders the canonical Team cards and uses the same chrome when navigating to Projects', async () => {
    const { container, router } = await renderRoute('/team')
    const { header, main } = sharedChrome(container)
    for (const member of members) {
      expect(main.querySelector(`a[href="/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
    clickLink(header, '/projects')
    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/projects')
      const current = sharedChrome(container)
      expect(current.header).toBe(header)
      for (const project of projects) {
        expect(current.main.querySelector(`a[href="/projects/${encodeURIComponent(project.id)}"]`)).not.toBeNull()
      }
      expect(document.activeElement).toBe(current.main.querySelector('h1'))
    })
    const current = sharedChrome(container)
    const project = projects[0]
    if (!project) throw new Error('Expected a canonical project')
    clickLink(current.main, `/projects/${encodeURIComponent(project.id)}`)
    await waitFor(() => {
      expect(router.state.location.pathname).toBe(`/projects/${encodeURIComponent(project.id)}`)
      expect(sharedChrome(container).main.querySelector('h1')?.textContent).toBe(projectText(project, 'en').text.title)
    })
  })

  it('keeps BlogShell as a reading surface on the blog list and detail', async () => {
    const { container, router } = await renderRoute('/blog')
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
    await waitFor(() => {
      expect(router.state.location.pathname).toBe(href)
      const current = sharedChrome(container)
      expect(current.header).toBe(header)
      expect(current.footer).toBe(footer)
      expect(current.main.querySelector('h1')?.textContent).toBe(articleText(article, 'en').title)
      expect(document.activeElement).toBe(current.main.querySelector('h1'))
    })
  })

  it('shares and restores language and theme across routes and a fresh router mount', async () => {
    const { container, router, unmount } = await renderRoute('/blog')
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
    const fresh = await renderRoute('/blog')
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
    const { container, router } = await renderRoute('/blog')
    const { footer } = sharedChrome(container)
    clickLink(footer, '/#contact')
    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/')
      expect(router.state.location.hash).toBe('#contact')
      const target = sharedChrome(container).main.querySelector('#contact')
      expect(target).not.toBeNull()
      expect(document.activeElement).toBe(target)
    })
    const { main, header } = sharedChrome(container)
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
    const { container, router } = await renderRoute('/missing-route')
    expect(within(sharedChrome(container).main).getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
    await act(async () => {
      await router.navigate('/blog/missing-article')
    })
    expect(within(sharedChrome(container).main).getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
  })
})
