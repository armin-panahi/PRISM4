import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { members } from '../../../shared/data/members'
import type { Member } from '../../../shared/types/content'
import { ProjectMemberCarousel } from '../components/ProjectMemberCarousel'

function renderCarousel(contributors: readonly Member[]) {
  return renderToStaticMarkup(
    <MemoryRouter>
      <ProjectMemberCarousel members={contributors} />
    </MemoryRouter>,
  )
}

test('renders nothing for a project without contributors', () => {
  expect(renderCarousel([])).toBe('')
})

test('renders a single shared card without carousel controls', () => {
  const [member] = members
  if (!member) throw new Error('Expected a member fixture')
  const html = renderCarousel([member])
  expect(html).toContain(`href="/team/${member.slug}"`)
  expect(html).not.toContain('عضو بعدی')
  expect(html).not.toContain('aria-roledescription')
})

test('renders each contributor and manual navigation when there are multiple members', () => {
  const contributors = members.slice(0, 3)
  const html = renderCarousel(contributors)
  expect(html).toContain('aria-roledescription="کاروسل"')
  expect(html).toContain('aria-label="عضو قبلی"')
  expect(html).toContain('aria-label="عضو بعدی"')
  expect(html.match(/aria-current="true"/g)).toHaveLength(1)
  for (const member of contributors) {
    expect(html).toContain(`href="/team/${member.slug}"`)
    expect(html).toContain(`aria-label="نمایش ${member.name}"`)
  }
})
