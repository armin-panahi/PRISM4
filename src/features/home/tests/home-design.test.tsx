// @vitest-environment jsdom
import type { ReactNode } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import { Navbar } from '../../../shared/prism-design/layouts/Navbar'
import { Footer } from '../../../shared/prism-design/layouts/Footer'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { HeroSection } from '../components/HeroSection'
import { TeamPreview } from '../components/TeamPreview'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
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
    for (const project of projects) {
      expect(container.querySelector(`a[href="/projects/${encodeURIComponent(project.id)}"]`)).not.toBeNull()
    }
  })

  it('shows both accessible slogan lines with reduced motion and can navigate the slider', () => {
    renderDesign(<HeroSection />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Creative Minds.')
    const next = screen.getByRole('button', { name: 'Next slide' })
    fireEvent.click(next)
    expect(screen.getByRole('button', { name: /Show slide 2 of 4/ }).getAttribute('aria-current')).toBe('true')
  })
})
