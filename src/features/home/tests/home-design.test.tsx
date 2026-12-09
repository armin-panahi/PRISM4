// @vitest-environment jsdom
import type { ReactNode } from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import { Navbar } from '../../../shared/prism-design/layouts/Navbar'
import { Footer } from '../../../shared/prism-design/layouts/Footer'
import { articles } from '../../../shared/data/articles'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { HeroSection } from '../components/HeroSection'
import { TeamPreview } from '../components/TeamPreview'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
import { InsightsPreview } from '../components/InsightsPreview'
import ContactForm, { FORMSPREE_ENDPOINT } from '../components/ContactForm'
import { mockMatchMedia } from '../hooks/mockMatchMedia'

function renderDesign(children: ReactNode, locale = 'en') {
  window.localStorage.setItem('prism4-lang', locale)
  return render(
    <MemoryRouter>
      <DesignProviders>{children}</DesignProviders>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  mockMatchMedia((query) => query.includes('prefers-reduced-motion'))
  if (typeof IntersectionObserver === 'undefined') {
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
  }
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Package A visual integration', () => {
  it('uses the existing route URLs in the shared header and footer', () => {
    const { container } = renderDesign(
      <>
        <Navbar />
        <Footer />
      </>,
    )
    for (const to of ['/', '/team', '/projects', '/blog', '/#contact']) {
      expect(container.querySelector(`a[href="${to}"]`)).not.toBeNull()
    }
    const footer = container.querySelector('footer')
    expect(footer).not.toBeNull()
    const footerHeadings = Array.from(footer?.querySelectorAll('h3') ?? [], (heading) => heading.textContent)
    expect(footerHeadings).not.toContain('Explore')
    expect(footerHeadings).not.toContain('پیمایش')
    expect(footerHeadings).toEqual(['On this page', 'Contact'])
    expect(footer?.querySelector('a[href="/#contact"]')).not.toBeNull()
    expect(container.querySelectorAll('header')).toHaveLength(1)
    expect(container.querySelectorAll('footer')).toHaveLength(1)
  })

  it('renders well-spaced header utility controls, clear bilingual toggle, active route state, and interactive tablet menu', () => {
    const { container } = renderDesign(<Navbar />)
    const header = container.querySelector('header')
    expect(header).not.toBeNull()

    const langButton = screen.getByRole('button', { name: 'Switch language to Persian' })
    const themeButton = screen.getByRole('button', { name: 'Switch to light theme' })
    const menuButton = screen.getByRole('button', { name: 'Open menu' })

    expect(langButton.className).toContain('h-11')
    expect(langButton.className).not.toContain('max-sm:w-10')
    expect(langButton.textContent).toContain('FA')
    expect(langButton.textContent).toContain('EN')
    expect(themeButton.className).toContain('size-11')
    expect(menuButton.className).toContain('size-11')

    const controlsGroup = langButton.parentElement
    expect(controlsGroup?.className).toContain('gap-3')
    expect(controlsGroup?.className).toContain('sm:gap-3.5')

    const nav = screen.getByRole('navigation', { name: 'Main' })
    const homeLink = nav.querySelector('a[href="/"]')
    const projectsLink = nav.querySelector('a[href="/projects"]')
    expect(homeLink?.getAttribute('aria-current')).toBe('page')
    expect(homeLink?.className).not.toContain('bg-fg/')
    expect(projectsLink?.className).not.toContain('hover:bg-')
    expect(projectsLink?.className).not.toContain('border')
    expect(projectsLink?.querySelectorAll('*')).toHaveLength(1)
    expect(homeLink?.innerHTML).toContain('--header-nav-underline')
    expect(header?.querySelector('.header-logo-tile')).toBeNull()

    const tabletMenu = container.querySelector('#tablet-nav-menu')
    expect(tabletMenu?.getAttribute('aria-hidden')).toBe('true')
    expect(menuButton.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(menuButton)
    expect(menuButton.getAttribute('aria-expanded')).toBe('true')
    expect(tabletMenu?.getAttribute('aria-hidden')).toBe('false')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(menuButton.getAttribute('aria-expanded')).toBe('false')
    expect(tabletMenu?.getAttribute('aria-hidden')).toBe('true')

    fireEvent.click(menuButton)
    const tabletProjectsLink = tabletMenu?.querySelector('a[href="/projects"]')
    expect(tabletProjectsLink).not.toBeNull()
    if (tabletProjectsLink) fireEvent.click(tabletProjectsLink)
    expect(menuButton.getAttribute('aria-expanded')).toBe('false')
  })

  it('tracks vertical scroll progress accurately from top to bottom, syncs header glass scrolled state, and resets at top', () => {
    const scrollHeightDesc = Object.getOwnPropertyDescriptor(document.documentElement, 'scrollHeight')
    const innerHeightDesc = Object.getOwnPropertyDescriptor(window, 'innerHeight')
    const scrollYDesc = Object.getOwnPropertyDescriptor(window, 'scrollY')

    let currentScrollY = 0
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 2800 })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })
    Object.defineProperty(window, 'scrollY', { configurable: true, get: () => currentScrollY })
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      cb(0)
      return 1
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())

    try {
      const { container, unmount } = renderDesign(<Navbar />)
      const header = container.querySelector<HTMLElement>('header')
      const shell = header?.firstElementChild as HTMLElement | null
      const rail = container.querySelector<HTMLElement>('[data-scroll-progress]')
      expect(header).not.toBeNull()
      expect(shell).not.toBeNull()
      expect(rail).not.toBeNull()

      expect(header?.getAttribute('data-scrolled')).toBe('false')
      expect(shell?.className).toContain('header-glass')
      expect(shell?.className).not.toContain('header-glass-scrolled')
      expect(rail?.getAttribute('data-active')).toBe('false')
      expect(rail?.getAttribute('data-complete')).toBe('false')
      expect(rail?.style.getPropertyValue('--scroll-progress')).toBe('0.0000')
      expect(rail?.querySelectorAll('.prism-progress-fill')).toHaveLength(1)
      expect(rail?.querySelector('.prism-progress-glint')).toBeNull()
      expect(header?.querySelector('.header-rgb-seam')).toBeNull()

      currentScrollY = 1000
      fireEvent.scroll(window)
      expect(header?.getAttribute('data-scrolled')).toBe('true')
      expect(shell?.className).toContain('header-glass-scrolled')
      expect(rail?.getAttribute('data-active')).toBe('true')
      expect(rail?.getAttribute('data-complete')).toBe('false')
      expect(rail?.style.getPropertyValue('--scroll-progress')).toBe('0.5000')

      currentScrollY = 2000
      fireEvent.scroll(window)
      expect(rail?.getAttribute('data-active')).toBe('true')
      expect(rail?.getAttribute('data-complete')).toBe('true')
      expect(rail?.style.getPropertyValue('--scroll-progress')).toBe('1.0000')

      currentScrollY = 0
      fireEvent.scroll(window)
      expect(header?.getAttribute('data-scrolled')).toBe('false')
      expect(shell?.className).toContain('header-glass')
      expect(shell?.className).not.toContain('header-glass-scrolled')
      expect(rail?.getAttribute('data-active')).toBe('false')
      expect(rail?.getAttribute('data-complete')).toBe('false')
      expect(rail?.style.getPropertyValue('--scroll-progress')).toBe('0.0000')

      unmount()
    } finally {
      if (scrollHeightDesc) Object.defineProperty(document.documentElement, 'scrollHeight', scrollHeightDesc)
      else Reflect.deleteProperty(document.documentElement, 'scrollHeight')
      if (innerHeightDesc) Object.defineProperty(window, 'innerHeight', innerHeightDesc)
      else Reflect.deleteProperty(window, 'innerHeight')
      if (scrollYDesc) Object.defineProperty(window, 'scrollY', scrollYDesc)
      else Reflect.deleteProperty(window, 'scrollY')
    }
  })

  it('uses canonical member slugs, project IDs, and full-width Team grid in Home cards', () => {
    const { container } = renderDesign(
      <>
        <TeamPreview />
        <ProjectsShowcase />
      </>,
    )
    const teamList = container.querySelector('#team ul')
    expect(teamList).not.toBeNull()
    expect(teamList?.className).not.toContain('--content-width')
    for (const member of members) {
      expect(container.querySelector(`a[href="/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
    for (const project of projects) {
      expect(container.querySelector(`a[href="/projects/${encodeURIComponent(project.id)}"]`)).not.toBeNull()
    }
  })

  it('shows PRISM4 welcome label above the team headline, omits the old intro and stats strip, and navigates all hero slides', () => {
    const { container } = renderDesign(<HeroSection />)
    const hero = container.querySelector('#top')
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toContain('Creative Minds.')

    const welcomeText = screen.getByText('Welcome to PRISM4')
    expect(welcomeText.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(hero?.textContent).not.toContain('04 Perspectives')
    expect(hero?.querySelector('dl')).toBeNull()

    expect(container.querySelector('a[href="/projects"]')).not.toBeNull()
    expect(container.querySelector('a[href="/team"]')).not.toBeNull()
    expect(container.querySelector('a[href="/#contact"]')).toBeNull()
    expect(container.querySelectorAll('img[loading="eager"][fetchpriority="high"]')).toHaveLength(1)

    const roster = screen.getByRole('group', { name: 'PRISM4 team members' })
    for (const member of ['Arman Gholamali', 'Armin Panahi', 'Sam Ghorbani', 'Amirhossein Feizi']) {
      expect(roster.textContent).toContain(member)
    }

    const carousel = container.querySelector('[aria-roledescription="carousel"]')
    expect(carousel?.getAttribute('style')).not.toContain('--slide-counter')
    expect(carousel?.getAttribute('style')).toContain('--slide-accent')

    const next = screen.getByRole('button', { name: 'Next slide' })
    fireEvent.click(next)
    expect(screen.getByRole('button', { name: /Show slide 2 of 4/ }).getAttribute('aria-current')).toBe('true')

    const prev = screen.getByRole('button', { name: 'Previous slide' })
    fireEvent.click(prev)
    expect(screen.getByRole('button', { name: /Show slide 1 of 4/ }).getAttribute('aria-current')).toBe('true')

    cleanup()
    const faView = renderDesign(<HeroSection />, 'fa')
    const faHero = faView.container.querySelector('#top')
    const faHeading = screen.getByRole('heading', { level: 1 })
    const faWelcome = screen.getByText('به PRISM4 خوش آمدید')
    expect(faWelcome.compareDocumentPosition(faHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(faHeading.textContent).toContain('ما تیمی از')
    expect(faHero?.textContent).not.toContain('معماری ۴ بخشی')
    expect(faHero?.querySelector('dl')).toBeNull()
  })

  it('caps Home insights at most 4 articles, renders the 3 About principles + 4 scopes, and omits Team on GitHub from ContactSection', async () => {
    const { AboutSection } = await import('../components/AboutSection')
    const { ContactSection } = await import('../components/ContactSection')

    const { container } = renderDesign(
      <>
        <AboutSection />
        <InsightsPreview />
        <ContactSection />
      </>,
    )

    const about = container.querySelector('#about')
    expect(about).not.toBeNull()
    expect(about?.querySelectorAll('button, [role="button"], [tabindex="0"]')).toHaveLength(0)
    expect(about?.querySelector('a[href="/team"]')).not.toBeNull()
    expect(about?.textContent).toContain('One team, multiple dimensions')
    for (const principle of ['Design', 'Engineering', 'Experience']) {
      expect(about?.textContent).toContain(principle)
    }
    for (const scope of ['Home & Design System', 'Team & Routing', 'Projects & Testing', 'Blog & Deployment']) {
      expect(about?.textContent).toContain(scope)
    }

    const insightCards = container.querySelectorAll('#insights article')
    expect(insightCards.length).toBeGreaterThan(0)
    expect(insightCards.length).toBeLessThanOrEqual(4)
    expect(insightCards.length).toBe(Math.min(articles.length, 4))
    expect(container.querySelector('#insights a[href="/blog"]')).not.toBeNull()

    const contact = container.querySelector('#contact')
    expect(contact?.textContent).not.toContain('Team on GitHub')
    expect(contact?.textContent).toContain('Direct inquiry routing')
  })

  it('renders equal-weight Projects and Insights cards with preserved project details, omits problem/solution/review blocks, and enables mobile carousel on small viewports', () => {
    mockMatchMedia((query) => query.includes('prefers-reduced-motion') || query.includes('max-width: 767px'))

    const { container } = renderDesign(
      <>
        <ProjectsShowcase />
        <InsightsPreview />
      </>,
      'en',
    )

    const projectsSection = container.querySelector('#projects')
    const projectCards = container.querySelectorAll('#projects article')
    expect(projectCards.length).toBeGreaterThan(0)
    expect(projectCards.length).toBeLessThanOrEqual(5)
    expect(projectsSection?.querySelector('a[href="/projects"]')).not.toBeNull()
    expect(projectsSection?.textContent).not.toContain('Featured Case Study')

    const firstProject = projects[0]
    expect(projectsSection?.textContent).toContain(firstProject.title)
    expect(projectsSection?.textContent).toContain(firstProject.summary)
    for (const [idx, learning] of firstProject.learnings.entries()) {
      expect(projectsSection?.textContent).toContain(String(idx + 1).padStart(2, '0'))
      expect(projectsSection?.textContent).toContain(learning)
    }
    for (const tag of firstProject.tags) {
      expect(projectsSection?.textContent).toContain(tag)
    }
    expect(projectsSection?.querySelector('a[href="/team/sam-ghorbani"]')).not.toBeNull()
    expect(projectsSection?.querySelector(`a[href="/projects/${encodeURIComponent(firstProject.id)}"]`)).not.toBeNull()
    if (firstProject.links.live) {
      expect(projectsSection?.querySelector(`a[href="${firstProject.links.live}"]`)).not.toBeNull()
    }
    if (firstProject.links.repository) {
      expect(projectsSection?.querySelector(`a[href="${firstProject.links.repository}"]`)).not.toBeNull()
    }

    expect(projectsSection?.textContent).not.toContain(firstProject.problem)
    expect(projectsSection?.textContent).not.toContain(firstProject.solution)
    expect(projectsSection?.textContent).not.toContain('Problem Statement')
    expect(projectsSection?.textContent).not.toContain('Problem Solving')
    expect(projectsSection?.textContent).not.toContain('Problem Review')

    const insightRegion = container.querySelector('#insights [role="region"][aria-roledescription="carousel"]')
    expect(insightRegion).not.toBeNull()
    const slides = insightRegion?.querySelectorAll('[aria-roledescription="slide"]')
    const insightCards = container.querySelectorAll('#insights article')
    expect(slides?.length).toBe(insightCards.length)
    expect(container.querySelector('#insights')?.textContent).not.toContain('Lead Essay')
    expect(container.querySelector('#insights a[href="/blog"]')).not.toBeNull()
  })

  it('renders ProjectsShowcase and InsightsPreview cleanly with preserved details in Persian RTL mode', () => {
    const { container } = renderDesign(
      <>
        <ProjectsShowcase />
        <InsightsPreview />
      </>,
      'fa',
    )

    const projectsSection = container.querySelector('#projects')
    const firstProject = projects[0]
    expect(projectsSection?.querySelector('a[href="/projects"]')).not.toBeNull()
    expect(projectsSection?.textContent).toContain('نمونه‌کار')
    expect(projectsSection?.textContent).toContain(firstProject.title)
    expect(projectsSection?.textContent).toContain(firstProject.summary)
    for (const [idx, learning] of firstProject.learnings.entries()) {
      const persianNum = new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2 }).format(idx + 1)
      expect(projectsSection?.textContent).toContain(persianNum)
      expect(projectsSection?.textContent).toContain(learning)
    }
    expect(projectsSection?.textContent).not.toContain(firstProject.problem)
    expect(projectsSection?.textContent).not.toContain(firstProject.solution)
    expect(projectsSection?.textContent).not.toContain('شرح مسئله')
    expect(projectsSection?.textContent).not.toContain('حل مسئله')
    expect(projectsSection?.textContent).not.toContain('مرور مسئله')
    expect(container.querySelector('#insights a[href="/blog"]')).not.toBeNull()
    expect(container.querySelectorAll('#projects article').length).toBeLessThanOrEqual(5)
    expect(container.querySelectorAll('#insights article').length).toBeLessThanOrEqual(4)
  })

  it('switches between Dark Prismatic and Warm Stone Light themes on HomePage while keeping single eager hero LCP image', async () => {
    const { HomePage } = await import('../pages/HomePage')
    const { container } = renderDesign(
      <>
        <Navbar />
        <HomePage />
      </>,
    )
    expect(container.querySelectorAll('img[loading="eager"][fetchpriority="high"]')).toHaveLength(1)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    const toggle = screen.getByRole('button', { name: /theme/i })
    fireEvent.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(container.querySelector('#hero-title')).not.toBeNull()
    expect(container.querySelector('#about')).not.toBeNull()
    expect(container.querySelector('#team')).not.toBeNull()
    expect(container.querySelector('#projects')).not.toBeNull()
    expect(container.querySelector('#insights')).not.toBeNull()
    expect(container.querySelector('#contact')).not.toBeNull()
  })

  it('validates fields and submits to the real Formspree endpoint with loading and success states', async () => {
    let resolveFetch!: (value: Response) => void
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)

    renderDesign(<ContactForm />)
    const form = screen.getByRole('form', { name: 'PRISM4 contact form' })
    expect(form.getAttribute('action')).toBe(FORMSPREE_ENDPOINT)

    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)

    const name = screen.getByLabelText('Full name') as HTMLInputElement
    expect(name.getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(name)
    expect(fetchMock).not.toHaveBeenCalled()

    fireEvent.change(name, { target: { value: 'Nima' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'nima@example.com' } })
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Project collaboration' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello team, let us collaborate on a UI build.' } })

    fireEvent.click(submit)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      FORMSPREE_ENDPOINT,
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({ Accept: 'application/json' }),
      }),
    )

    const busyButton = screen.getByRole('button', { name: /Sending/ }) as HTMLButtonElement
    expect(busyButton.disabled).toBe(true)
    expect(form.getAttribute('aria-busy')).toBe('true')

    resolveFetch({
      ok: true,
      json: async () => ({ ok: true }),
    } as Response)

    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was sent successfully.'))
    expect(name.value).toBe('')
  })

  it('preserves user input, displays server field errors, and allows retry when Formspree fails', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        json: async () => ({
          error: 'Validation failed',
          errors: [{ field: 'email', message: 'Email domain rejected' }],
        }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ok: true }),
      } as Response)
    vi.stubGlobal('fetch', fetchMock)

    renderDesign(<ContactForm />)
    const name = screen.getByLabelText('Full name') as HTMLInputElement
    const email = screen.getByLabelText('Email') as HTMLInputElement
    const subject = screen.getByLabelText('Subject') as HTMLInputElement
    const message = screen.getByLabelText('Message') as HTMLTextAreaElement

    fireEvent.change(name, { target: { value: 'Arman' } })
    fireEvent.change(email, { target: { value: 'arman@example.com' } })
    fireEvent.change(subject, { target: { value: 'Design feedback' } })
    fireEvent.change(message, { target: { value: 'Checking Formspree error preservation and retry.' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('Validation failed'))
    expect(email.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('Email domain rejected')).toBeDefined()
    expect(name.value).toBe('Arman')
    expect(email.value).toBe('arman@example.com')
    expect(subject.value).toBe('Design feedback')
    expect(message.value).toBe('Checking Formspree error preservation and retry.')

    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }))
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was sent successfully.'))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('renders Persian contact fields and keeps email left to right', () => {
    renderDesign(<ContactForm />, 'fa')
    expect(screen.getByRole('form', { name: 'فرم تماس با PRISM4' })).toBeDefined()
    expect(screen.getByLabelText('ایمیل').getAttribute('dir')).toBe('ltr')
    fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }))
    expect(screen.getByLabelText('نام و نام خانوادگی').getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(screen.getByLabelText('نام و نام خانوادگی'))
  })

  it('calls an explicitly provided submit handler only after validation', async () => {
    const onSubmit = vi.fn(async () => {})
    renderDesign(<ContactForm onSubmit={onSubmit} />)
    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'PRISM4' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Architecture' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'This is a test message.' } })
    fireEvent.click(submit)
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was sent successfully.'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'PRISM4',
      email: 'test@example.com',
      subject: 'Architecture',
      message: 'This is a test message.',
    })
  })
})
