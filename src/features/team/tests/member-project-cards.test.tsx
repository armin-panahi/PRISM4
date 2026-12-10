// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { MemberPage } from '../pages/MemberPage'
import { members } from '../../../shared/data/members'
import { projectsForMember } from '../../../shared/data/selectors'
import { memberText } from '../../../shared/data/member-text'
import { resumeProjectText } from '../../../shared/data/member-resume-text'
import { LanguageContext } from '../../../shared/layouts/language'

afterEach(cleanup)

const cases = members.flatMap((member) => (['fa', 'en'] as const).map((locale) => ({ member, locale, slug: member.slug })))

describe('Shared project cards on member resumes', () => {
  it.each(cases)('preserves related projects and shared card navigation for $slug ($locale)', ({ member, locale }) => {
    const english = locale === 'en'
    render(
      <MemoryRouter initialEntries={[`/team/${member.slug}`]}>
        <LanguageContext.Provider value={locale}>
          <Routes>
            <Route path="/team/:slug" element={<MemberPage />} />
          </Routes>
        </LanguageContext.Provider>
      </MemoryRouter>,
    )

    const section = within(screen.getByRole('region', { name: english ? 'My projects' : 'پروژه های من' }))
    const projects = projectsForMember(member.id)
    const cards = section.queryAllByRole('article')
    expect(cards).toHaveLength(projects.length)

    if (projects.length === 0) {
      expect(section.getByText(english ? 'No projects have been added for this member yet.' : 'هنوز پروژه ای برای این عضو ثبت نشده است.')).toBeDefined()
    }

    projects.forEach((project, index) => {
      const element = cards[index]
      if (!element) throw new Error(`Missing project card: ${project.id}`)
      const card = within(element)
      const preview = resumeProjectText(project, english)
      const projectPath = `/projects/${encodeURIComponent(project.id)}`
      const heading = card.getByRole('heading', { level: 3 })
      expect(within(heading).getByRole('link', { name: preview.text.title }).getAttribute('href')).toBe(projectPath)
      expect(heading.querySelector('[lang]')?.getAttribute('lang')).toBe(preview.locale)
      const summary = card.getByText(preview.text.summary)
      expect(summary.getAttribute('lang')).toBe(preview.locale)
      expect(summary.getAttribute('dir')).toBe(preview.locale === 'en' ? 'ltr' : 'rtl')

      if (project.image) {
        const image = card.getByRole('img', { name: project.image.alt })
        expect(image.getAttribute('src')).toBe(project.image.src)
      }

      const contributors = members.filter((contributor) => project.memberIds.includes(contributor.id))
      if (contributors.length) {
        const list = within(card.getByRole('list', { name: english ? 'Project contributors' : 'اعضای پروژه' }))
        expect(list.getAllByRole('link')).toHaveLength(contributors.length)
        for (const contributor of contributors) {
          const name = memberText(contributor, english).name
          expect(list.getByRole('link', { name }).getAttribute('href')).toBe(`/team/${encodeURIComponent(contributor.slug)}`)
        }
      }

      if (project.tags.length) {
        const tags = within(card.getByRole('list', { name: english ? 'Project tags' : 'برچسب های پروژه' }))
        const visibleTags = project.tags.slice(0, 7)
        expect(tags.getAllByRole('link')).toHaveLength(visibleTags.length + Number(project.tags.length > 7))
        for (const tag of visibleTags) {
          expect(tags.getByRole('link', { name: tag }).getAttribute('href')).toBe(`/projects?${new URLSearchParams({ tag }).toString()}`)
        }
        if (project.tags.length > 7) {
          const more = tags.getByRole('link', { name: english ? /^View all tags/ : /^مشاهده همه برچسب ها/ })
          expect(more.getAttribute('href')).toBe(projectPath)
        }
      }

      for (const [href, label] of [
        [project.links.repository, english ? 'GitHub repository' : 'مخزن گیت هاب'],
        [project.links.live, english ? 'Live project' : 'مشاهده نسخه زنده'],
      ] as const) {
        if (!href) {
          expect(card.queryByRole('link', { name: label })).toBeNull()
          continue
        }
        const link = card.getByRole('link', { name: label })
        expect(link.getAttribute('href')).toBe(href)
        expect(link.getAttribute('target')).toBe('_blank')
        expect(link.getAttribute('rel')).toBe('noopener noreferrer')
      }
    })
  })
})
