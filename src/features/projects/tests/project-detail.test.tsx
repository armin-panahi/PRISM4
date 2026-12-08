import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { routes } from '../../../app/router/routes'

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
