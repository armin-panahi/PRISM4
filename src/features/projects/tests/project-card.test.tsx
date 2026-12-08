import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { projects } from '../../../shared/data/projects'
import { members } from '../../../shared/data/members'
import type { Project } from '../../../shared/types/content'

const project = projects.find((item) => item.id === 'sam-market')!
const contributors = members.filter((member) => project.memberIds.includes(member.id))

function renderCard(item: Project) {
  return renderToStaticMarkup(
    <MemoryRouter>
      <ProjectCard project={item} members={contributors} />
    </MemoryRouter>,
  )
}

test('the card renders project information and independent contributor links', () => {
  const html = renderCard(project)
  expect(html).toContain(project.title)
  expect(html).toContain(project.summary)
  expect(html).toContain('href="/projects/sam-market"')
  expect(html).toContain('href="/team/sam-ghorbani"')
  expect(html).toContain('href="/projects?tag=React"')
  expect(html).toContain('React')
})

test('the card displays the supplied cover with its alternative text', () => {
  const html = renderCard({ ...project, image: { src: '/test-cover.png', alt: 'Test project cover' } })
  expect(html).toContain('src="/test-cover.png"')
  expect(html).toContain('alt="Test project cover"')
})

test('the card renders a decorative fallback without a project image', () => {
  const html = renderCard({ ...project, image: undefined })
  expect(html).toContain('PRISM4')
  expect(html).not.toContain('Test project cover')
})

test('technology links encode special characters and do not nest inside the project link', () => {
  const html = renderCard({ ...project, tags: ['C++', 'React Router'] })
  expect(html).toContain('href="/projects?tag=C%2B%2B"')
  expect(html).toContain('href="/projects?tag=React+Router"')
  expect(html).not.toMatch(/<a\b[^>]*>(?:(?!<\/a>).)*<a\b/s)
})
