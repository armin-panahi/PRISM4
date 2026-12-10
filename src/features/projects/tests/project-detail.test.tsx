import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { routes } from '../../../app/router/routes'
import { findProject } from '../../../shared/data/selectors'
import { members } from '../../../shared/data/members'

const project = findProject('sam-market')
if (!project) throw new Error('Expected Sam Market fixture')

async function renderProject(path: string) {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  })

  try {
    if (!router.state.initialized) {
      await new Promise<void>((resolve) => {
        const unsubscribe = router.subscribe((state) => {
          if (state.initialized) {
            unsubscribe()
            resolve()
          }
        })

        if (router.state.initialized) {
          unsubscribe()
          resolve()
        }
      })
    }

    return renderToStaticMarkup(<RouterProvider router={router} />)
  } finally {
    router.dispose()
  }
}

test('a known project renders the case study and links to its contributor', async () => {
  const html = await renderProject('/projects/sam-market')
  expect(html).toContain(project.title)
  expect(html).toContain('آموخته ها')
  expect(html).toContain('href="/team/sam-ghorbani"')
  expect(html).toContain('href="/projects?tag=React"')
  expect(html).toContain('href="https://sam-market.vercel.app/"')
})

test('an unknown project ID renders the shared 404 page', async () => {
  const html = await renderProject('/projects/unknown-project')
  expect(html).toMatch(/<h1\b[^>]*>\s*صفحه پیدا نشد\s*<\/h1>/)
  expect(html).toContain('۴۰۴')
  expect(html).not.toContain('آموخته ها')
})

test('renders shared member cards only for project contributors', async () => {
  const html = await renderProject('/projects/sam-market')
  for (const member of members) {
    const resumeLabel = `aria-label="مشاهده رزومه ${member.name}"`
    if (project.memberIds.includes(member.id)) {
      expect(html).toContain(resumeLabel)
    } else {
      expect(html).not.toContain(resumeLabel)
    }
  }
})

test('presents the case study as an ordered timeline and places tags in the hero', async () => {
  const html = await renderProject('/projects/sam-market')
  const timeline = html.match(/<ol[^>]*aria-label="مراحل توسعه پروژه"[^>]*>([\s\S]*?)<\/ol>/)?.[1]
  expect(timeline).toBeDefined()
  expect(timeline).toMatch(/مسئله[\s\S]*راه حل[\s\S]*آموخته ها/)
  const hero = html.match(/<header[^>]*>\s*<div[^>]*>[\s\S]*?id="page-title"[\s\S]*?<\/header>/)?.[0]
  expect(hero).toContain('id="project-tags-title"')
  for (const tag of project.tags) {
    expect(hero).toContain(`href="/projects?${new URLSearchParams({ tag }).toString()}"`)
  }
  expect(hero).not.toContain('مشاهده همه برچسب ها')
})
