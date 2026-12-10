// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { members } from '../../../shared/data/members'
import { memberText } from '../../../shared/data/member-text'
import { LanguageContext } from '../../../shared/layouts/language'
import { TeamPage } from '../pages/TeamPage'

afterEach(cleanup)

function page(locale: 'fa' | 'en') {
  return (
    <MemoryRouter>
      <LanguageContext.Provider value={locale}>
        <TeamPage />
      </LanguageContext.Provider>
    </MemoryRouter>
  )
}

describe('Team directory localization', () => {
  it('switches page content, all four member cards, and text direction without remounting', () => {
    const { rerender } = render(page('fa'))
    const heading = screen.getByRole('heading', { level: 1 })
    const region = screen.getByRole('region')
    expect(region.getAttribute('lang')).toBe('fa')
    expect(region.getAttribute('dir')).toBe('rtl')
    expect(heading.getAttribute('data-document-title')).toBe('اعضا | PRISM4')
    expect(screen.getByRole('link', { name: 'مشاهده پروژه های تیم' }).getAttribute('href')).toBe('/projects')
    const faList = screen.getByRole('list', { name: 'اعضای تیم PRISM4' })
    expect(within(faList).getAllByRole('article')).toHaveLength(4)
    for (const member of members) {
      const card = within(faList).getByRole('heading', { name: member.name }).closest('article')
      if (!card) throw new Error('Expected member card')
      expect(Boolean(within(card).queryByText('آماده همکاری'))).toBe(member.available)
    }

    rerender(page('en'))
    expect(screen.getByRole('region')).toBe(region)
    expect(region.getAttribute('lang')).toBe('en')
    expect(region.getAttribute('dir')).toBe('ltr')
    expect(heading.getAttribute('data-document-title')).toBe('Team | PRISM4')
    expect(heading.textContent).toContain('developers')
    expect(screen.getByRole('link', { name: 'View team projects' }).getAttribute('href')).toBe('/projects')
    const enList = screen.getByRole('list', { name: 'PRISM4 team members' })
    const cards = within(enList).getAllByRole('article')
    expect(cards).toHaveLength(4)
    for (const member of members) {
      const text = memberText(member, true)
      const nameHeading = within(enList).getByRole('heading', { name: text.name })
      const card = nameHeading.closest('article')
      if (!card) throw new Error('Expected member card')
      expect(card.getAttribute('dir')).toBe('ltr')
      expect(card.getAttribute('lang')).toBe('en')
      expect(within(card).getByText(text.role)).toBeDefined()
      expect(within(card).getByText(text.bio)).toBeDefined()
      expect(within(card).getByText('View resume')).toBeDefined()
      expect(Boolean(within(card).queryByText('Available for collaboration'))).toBe(member.available)
      if (text.projectRole) expect(within(card).queryByText(text.projectRole)).toBeNull()
      expect(
        within(card)
          .getByRole('link', { name: `View ${text.name}'s resume` })
          .getAttribute('href'),
      ).toBe(`/team/${member.slug}`)
      if (member.avatar) expect(within(card).getByRole('img', { name: `Photo of ${text.name}` })).toBeDefined()
      if (member.links.email)
        expect(
          within(card)
            .getByRole('link', { name: `Email ${text.name}` })
            .getAttribute('href'),
        ).toBe(`mailto:${member.links.email}`)
      for (const kind of ['github', 'linkedin'] as const) {
        const url = member.links[kind]
        if (url) {
          const label = `${text.name} on ${kind === 'github' ? 'GitHub' : 'LinkedIn'} (opens in a new tab)`
          expect(within(card).getByRole('link', { name: label }).getAttribute('href')).toBe(url)
        }
      }
    }

    rerender(page('fa'))
    expect(region.getAttribute('dir')).toBe('rtl')
    expect(screen.getByRole('list', { name: 'اعضای تیم PRISM4' })).toBeDefined()
  })

  it('provides English names, roles, biographies, and responsibilities for all canonical members', () => {
    expect(members).toHaveLength(4)
    for (const member of members) {
      const english = memberText(member, true)
      expect(english.name).not.toBe(member.name)
      expect(english.role).not.toBe(member.role)
      expect(english.bio).not.toBe(member.bio)
      expect(english.projectRole).toBeTruthy()
      expect(english.projectRole).not.toBe(member.projectRole)
      expect([english.name, english.role, english.bio, english.projectRole].join(' ')).not.toMatch(/[\u0600-\u06ff]/u)
      expect(memberText(member, false)).toBe(member)
    }
  })
})
