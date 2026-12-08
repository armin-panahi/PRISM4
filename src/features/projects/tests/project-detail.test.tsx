import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { routes } from '../../../app/router/routes'
import { findMember } from '../../../shared/data/selectors'

function renderProject(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return renderToStaticMarkup(<RouterProvider router={router} />)
}

test('a known project renders the case study and links to its contributor', () => {
  const html = renderProject('/projects/sam-market')
  expect(html).toContain('سام مارکت')
  expect(html).toContain('آموخته ها')
  expect(html).toContain('href="/team/sam-ghorbani"')
  expect(html).toContain('href="/projects?tag=React"')
  expect(html).toContain('href="https://sam-market.vercel.app/"')
})

test('an unknown project ID renders the shared 404 page', () => {
  const html = renderProject('/projects/unknown-project')
  expect(html).toContain('۴۰۴ — صفحه پیدا نشد')
  expect(html).not.toContain('آموخته ها')
})

test('renders the shared member card for the project contributor', () => {
  const html = renderProject('/projects/sam-market')
  const contributor = findMember('sam-ghorbani')!
  expect(html).toContain(`aria-label="مشاهده رزومه ${contributor.name}"`)
  expect(html).toContain(`alt="${contributor.avatar?.alt}"`)
  expect(html).toContain(contributor.bio)
  expect(html).toContain(`href="${contributor.links.github}"`)
  expect(html).not.toContain('aria-label="مشاهده رزومه آرمان غلامعلی"')
})

test('presents the case study as an ordered timeline and places tags in the hero', () => {
  const html = renderProject('/projects/sam-market')
  const timeline = html.match(/<ol[^>]*aria-label="مراحل توسعه پروژه"[^>]*>([\s\S]*?)<\/ol>/)?.[1]
  expect(timeline).toBeDefined()
  expect(timeline).toMatch(/مسئله[\s\S]*راه حل[\s\S]*آموخته ها/)
  const hero = html.match(/<header[^>]*>\s*<div[^>]*>[\s\S]*?id="page-title"[\s\S]*?<\/header>/)?.[0]
  expect(hero).toContain('id="project-tags-title"')
  expect(hero).toContain('href="/projects?tag=React"')
})
