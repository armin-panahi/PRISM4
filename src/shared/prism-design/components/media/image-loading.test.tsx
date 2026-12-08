// @vitest-environment jsdom
import { cleanup, fireEvent, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../layouts/DesignProviders'
import type { Article, Member, Project } from '../../types'
import { ArticleCard } from '../cards/ArticleCard'
import { MemberCard } from '../cards/MemberCard'
import { ProjectCard } from '../cards/ProjectCard'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { CoverImage } from './CoverImage'
import { MemberPhoto } from './MemberPhoto'

const image = { src: '/fixture.webp', sources: [{ type: 'image/avif', srcSet: '/fixture.avif 800w' }] }
const member: Member = { id: 'fixture', slug: 'fixture', portrait: 'short', skills: [], socials: {}, name: 'Fixture', role: 'Fixture', bio: '', image: image.src }
const project: Project = { id: 'fixture', title: 'Fixture project', summary: 'Test fixture', technologies: [], cover: 'board', href: '/projects/fixture', image: image.src }
const article: Article = {
  id: 'fixture',
  authorId: member.id,
  author: member.name,
  title: 'Fixture article',
  excerpt: 'Test fixture',
  category: 'Test',
  publishedAt: '2026-01-01',
  readingMinutes: 1,
  cover: 'editorial',
  href: '/blog/fixture',
  image: image.src,
}

beforeEach(() => {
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
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  document.documentElement.style.removeProperty('color-scheme')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
})

describe('Design image loading', () => {
  it('loads project, article and member cards lazily even when featured', () => {
    const { container } = render(
      <MemoryRouter>
        <DesignProviders>
          <ProjectCard project={project} featured />
          <ArticleCard article={article} featured />
          <MemberCard member={member} />
        </DesignProviders>
      </MemoryRouter>,
    )
    const images = Array.from(container.querySelectorAll('img'))
    expect(images).toHaveLength(3)
    for (const img of images) {
      expect(img.getAttribute('loading')).toBe('lazy')
      expect(img.getAttribute('fetchpriority')).not.toBe('high')
    }
  })

  it('allows explicit eager loading and high priority for a critical card', () => {
    const { container } = render(
      <MemoryRouter>
        <DesignProviders>
          <ProjectCard project={project} imageLoading="eager" imageFetchPriority="high" />
        </DesignProviders>
      </MemoryRouter>,
    )
    const img = container.querySelector('img')
    expect(img?.getAttribute('loading')).toBe('eager')
    expect(img?.getAttribute('fetchpriority')).toBe('high')
  })

  it('keeps responsive source sets and sizes while preventing high priority on lazy images', () => {
    const { container } = render(<ResponsiveImage image={image} alt="Fixture" width={800} height={600} sizes="50vw" loading="lazy" fetchPriority="high" />)
    const source = container.querySelector('picture source')
    expect(source?.getAttribute('srcset')).toBe('/fixture.avif 800w')
    expect(source?.getAttribute('sizes')).toBe('50vw')
    expect(container.querySelector('img')?.getAttribute('sizes')).toBe('50vw')
    expect(container.querySelector('img')?.getAttribute('fetchpriority')).not.toBe('high')
  })

  it('falls back to artwork on broken covers and retries a different source', () => {
    const { container, rerender } = render(<CoverImage src={image} variant="board" />)
    const img = container.querySelector('img')
    if (!img) throw new Error('Expected the cover image')
    fireEvent.error(img)
    expect(container.querySelector('img')).toBeNull()
    expect(container.querySelector('svg')).not.toBeNull()
    rerender(<CoverImage src={{ src: '/replacement.webp' }} variant="board" />)
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/replacement.webp')
  })

  it('falls back to portrait artwork on a broken member photo and retries a different source', () => {
    const { container, rerender } = render(<MemberPhoto member={member} />)
    const img = container.querySelector('img')
    if (!img) throw new Error('Expected the member image')
    fireEvent.error(img)
    expect(container.querySelector('img')).toBeNull()
    expect(container.querySelector('svg')).not.toBeNull()
    rerender(<MemberPhoto member={{ ...member, image: '/replacement.webp' }} />)
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/replacement.webp')
  })
})
