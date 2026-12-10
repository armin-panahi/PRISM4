// @vitest-environment jsdom
import type { ReactNode } from 'react'
import samPortrait from '../../../assets/hero/sam.webp'
import amirhosseinPortrait from '../../../assets/hero/amirhossein.webp'
import armanPortrait from '../../../assets/hero/arman.webp'
import arminPortrait from '../../../assets/hero/armin.webp'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import { Navbar } from '../../../shared/prism-design/layouts/Navbar'
import { Footer } from '../../../shared/prism-design/layouts/Footer'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { articles } from '../../../shared/data/articles'
import { articleText } from '../../../shared/data/article-text'
import { memberText } from '../../../shared/data/member-text'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { InsightsPreview } from '../components/InsightsPreview'
import { HeroSection } from '../components/HeroSection'
import { HeroStats } from '../components/HeroStats'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { en } from '../../../shared/prism-design/i18n/en'
import { fa } from '../../../shared/prism-design/i18n/fa'
import { TeamPreview } from '../components/TeamPreview'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
import ContactForm from '../components/ContactForm'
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
  it.each(['fa', 'en'] as const)('shows canonical content counts in Hero stats in %s', (locale) => {
    const { container } = renderDesign(<HeroStats />, locale)
    const labels = locale === 'fa' ? ['پروژه ها', 'نوشته ها'] : ['Projects', 'Articles']
    const terms = Array.from(container.querySelectorAll('dt'))
    const values = Array.from(container.querySelectorAll('dd .sr-only'))
    expect(terms).toHaveLength(3)
    expect(terms.slice(1).map((term) => term.textContent)).toEqual(labels)
    expect(values.map((value) => value.textContent)).toEqual([members.length, projects.length, articles.length].map((count) => formatNumber(count, locale)))
  })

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
    expect(container.querySelectorAll('header')).toHaveLength(1)
    expect(container.querySelectorAll('footer')).toHaveLength(1)
  })

  it('uses canonical member slugs and project IDs in Home cards', () => {
    const { container } = renderDesign(
      <>
        <TeamPreview />
        <ProjectsShowcase />
      </>,
    )
    for (const member of members) {
      expect(container.querySelector(`a[href="/team/${encodeURIComponent(member.slug)}"]`)).not.toBeNull()
    }
    for (const project of projects.slice(0, 6)) {
      expect(container.querySelector(`a[href="/projects/${encodeURIComponent(project.id)}"]`)).not.toBeNull()
    }
  })

  it.each(['fa', 'en'] as const)('renders canonical project and article cards in Home in %s', (locale) => {
    const sortedArticles = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 6)
    const previewProjects = projects.slice(0, 6)
    const { container } = renderDesign(
      <>
        <ProjectsShowcase />
        <InsightsPreview />
      </>,
      locale,
    )
    const projectCards = Array.from(container.querySelectorAll('#projects article'))
    const articleCards = Array.from(container.querySelectorAll('#insights article'))
    expect(projectCards).toHaveLength(previewProjects.length)
    const projectCarousels = container.querySelectorAll('#projects [aria-roledescription="carousel"]')
    expect(projectCarousels).toHaveLength(1)
    expect(projectCarousels[0]?.querySelectorAll('[aria-roledescription="slide"] article')).toHaveLength(previewProjects.length)
    expect(articleCards).toHaveLength(sortedArticles.length)
    const reference = renderDesign(
      <>
        {previewProjects.map((project) => (
          <ProjectCard key={project.id} project={project} members={members.filter((member) => project.memberIds.includes(member.id))} />
        ))}
        {sortedArticles.map((article) => {
          const author = members.find((member) => member.id === article.authorId)
          if (!author) throw new Error('Expected canonical author')
          return <ArticleCard key={article.slug} article={article} author={author} />
        })}
      </>,
      locale,
    )
    const canonicalCards = Array.from(reference.container.querySelectorAll('article'))
    expect([...projectCards, ...articleCards].map((card) => card.outerHTML)).toEqual(canonicalCards.map((card) => card.outerHTML))
    expect(articleCards.map((card) => card.querySelector('h2')?.textContent)).toEqual(sortedArticles.map((article) => articleText(article, locale).title))
    for (const [index, article] of sortedArticles.entries()) {
      const author = members.find((member) => member.id === article.authorId)
      if (!author) throw new Error('Expected canonical author')
      const authorLink = articleCards[index]?.querySelector('a[href="/team/' + encodeURIComponent(author.slug) + '"]')
      expect(authorLink?.textContent).toBe(memberText(author, locale).name)
    }
  })

  it.each(['fa', 'en'] as const)('keeps Home section headings concise and carousel navigation above the cards in %s', (locale) => {
    const { container } = renderDesign(
      <>
        <TeamPreview />
        <ProjectsShowcase />
        <InsightsPreview />
      </>,
      locale,
    )
    const dictionary = locale === 'en' ? en : fa
    for (const id of ['team', 'projects', 'insights'] as const) {
      const section = container.querySelector('#' + id)
      if (!section) throw new Error('Missing section ' + id)
      const title = dictionary[id].title
      const heading = section.querySelector('h2[id="' + id + '-title"]')
      expect(section.querySelector('.section-header-compact .text-lead')).toBeNull()
      expect(heading?.textContent).toBe(title)
      expect(heading?.querySelector('.text-accent-text')?.textContent).toBe(id === 'team' ? '4' : id === 'projects' && locale === 'fa' ? '\u0645\u0646\u062a\u062e\u0628' : title.split(/\s+/)[1])
    }
    const memberButtons = Array.from(container.querySelectorAll('#team [role="group"] button'))
    expect(memberButtons.map((button) => button.textContent)).toEqual(members.map((member) => memberText(member, locale).name.split(' ')[0]))
    for (const controls of Array.from(container.querySelectorAll('.carousel-controls'))) {
      expect(controls.textContent?.trim()).toBe('')
    }
    const carousel = container.querySelector('#insights [aria-roledescription="carousel"]')
    const controls = carousel?.querySelector('.carousel-controls')
    const track = carousel?.querySelector('.carousel-track')
    if (!carousel || !controls || !track) throw new Error('Missing insights carousel structure')
    expect(carousel.querySelector('.home-carousel-header')?.contains(controls)).toBe(true)
    expect(controls.compareDocumentPosition(track) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    const buttons = Array.from(controls.querySelectorAll('button'))
    expect(buttons).toHaveLength(Math.min(articles.length, 6) + 2)
    expect(buttons.every((button) => button.getAttribute('aria-controls') === track.id)).toBe(true)
    expect(buttons.every((button) => Boolean(button.getAttribute('aria-label')))).toBe(true)
    expect(carousel.querySelector('a[href="/blog"]')).not.toBeNull()
  })

  it.each(['fa', 'en'] as const)('uses the dedicated Hero portraits and selects the foreground member in %s', (locale) => {
    const { container } = renderDesign(<HeroSection />, locale)
    const expected = [
      ['sam-ghorbani', samPortrait],
      ['amirhossein-feizi', amirhosseinPortrait],
      ['arman-gholamali', armanPortrait],
      ['armin-panahi', arminPortrait],
    ]
    const portraits = Array.from(container.querySelectorAll<HTMLButtonElement>('#top button[data-member-id]'))
    expect(portraits.map((button) => [button.dataset.memberId, button.querySelector('img')?.getAttribute('src')])).toEqual(expected)
    expect(portraits[0]?.getAttribute('aria-current')).toBe('true')
    for (const portrait of portraits) {
      expect(portrait.querySelector('img')?.getAttribute('loading')).toBe('eager')
      fireEvent.click(portrait)
      expect(portrait.getAttribute('aria-current')).toBe('true')
      const dictionary = locale === 'en' ? en : fa
      const memberId = portrait.dataset.memberId
      if (!memberId) throw new Error('Missing portrait member ID')
      const slideId = 'slide-' + memberId.split('-')[0]
      const caption = container.querySelector('.home-hero-caption')?.textContent
      expect(caption).toContain(dictionary.content.team[memberId]?.role)
      expect(caption).toContain(dictionary.content.slides[slideId]?.caption)
      expect(portraits.filter((button) => button.getAttribute('aria-current') === 'true')).toHaveLength(1)
    }
  })

  it('shows both accessible slogan lines with reduced motion and can navigate the slider', () => {
    renderDesign(<HeroSection />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Creative Minds.')
    const next = screen.getByRole('button', { name: 'Next slide' })
    fireEvent.click(next)
    expect(screen.getByRole('button', { name: /Show slide 2 of 4/ }).getAttribute('aria-current')).toBe('true')
  })

  it('validates contact fields without claiming delivery', async () => {
    renderDesign(<ContactForm />)
    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)
    const name = screen.getByLabelText('Name')
    expect(name.getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(name)
    fireEvent.change(name, { target: { value: 'Demo' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'demo@example.com' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'This is a demo message.' } })
    fireEvent.click(submit)
    await waitFor(() => expect(screen.getByRole('status').textContent?.toLowerCase()).toContain('no message was sent'))
    if (!(name instanceof HTMLInputElement)) throw new Error('Expected name input')
    expect(name.value).toBe('Demo')
  })

  it('renders Persian contact fields and keeps email left to right', () => {
    renderDesign(<ContactForm />, 'fa')
    expect(screen.getByRole('form', { name: 'فرم تماس با PRISM4' })).toBeDefined()
    expect(screen.getByLabelText('ایمیل').getAttribute('dir')).toBe('ltr')
    fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }))
    expect(screen.getByLabelText('نام').getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(screen.getByLabelText('نام'))
  })

  it('calls an explicitly provided submit handler only after validation', async () => {
    const onSubmit = vi.fn(async () => {})
    renderDesign(<ContactForm onSubmit={onSubmit} />)
    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'PRISM4' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'This is a test message.' } })
    fireEvent.click(submit)
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was sent successfully.'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({ name: 'PRISM4', email: 'test@example.com', message: 'This is a test message.' })
  })
})
