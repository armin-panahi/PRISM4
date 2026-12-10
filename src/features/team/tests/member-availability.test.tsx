// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MemberCard } from '../../../shared/components/MemberCard'
import { members } from '../../../shared/data/members'
import { memberText } from '../../../shared/data/member-text'
import * as selectors from '../../../shared/data/selectors'
import { LanguageContext } from '../../../shared/layouts/language'
import { MemberPage } from '../pages/MemberPage'

const member = members[0]
if (!member) throw new Error('Expected a canonical member')

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Member collaboration availability', () => {
  it('defines an explicit boolean for every canonical member', () => {
    expect(members).toHaveLength(4)
    for (const item of members) expect(typeof item.available).toBe('boolean')
  })

  it.each(['fa', 'en'] as const)('shows the portrait badge only for available members in %s', (locale) => {
    const english = locale === 'en'
    const label = english ? 'Available for collaboration' : 'آماده همکاری'
    const text = memberText(member, english)
    const linkName = english ? `View ${text.name}'s resume` : `مشاهده رزومه ${text.name}`
    const card = (available: boolean) => (
      <MemoryRouter>
        <LanguageContext.Provider value={locale}>
          <MemberCard member={{ ...member, available }} />
        </LanguageContext.Provider>
      </MemoryRouter>
    )

    const { rerender } = render(card(true))
    const link = screen.getByRole('link', { name: linkName })

    expect(screen.getAllByText(label)).toHaveLength(1)
    expect(link.contains(screen.getByText(label))).toBe(true)
    expect(link.getAttribute('aria-description')).toBe(label)
    if (text.projectRole) expect(screen.queryByText(text.projectRole)).toBeNull()

    rerender(card(false))

    expect(screen.queryByText(label)).toBeNull()
    expect(screen.getByRole('link', { name: linkName }).hasAttribute('aria-description')).toBe(false)
  })

  it.each(['fa', 'en'] as const)('shows availability only on the resume portrait when available in %s', (locale) => {
    const english = locale === 'en'
    const label = english ? 'Available for collaboration' : 'آماده همکاری'
    const text = memberText(member, english)
    const downloadName = english ? `Download ${text.name}’s resume (PDF)` : `دانلود رزومه ${text.name} (PDF)`
    const findMember = vi.spyOn(selectors, 'findMember').mockReturnValue({ ...member, available: true })

    const page = () => (
      <MemoryRouter initialEntries={[`/team/${member.slug}`]}>
        <LanguageContext.Provider value={locale}>
          <Routes>
            <Route path="/team/:slug" element={<MemberPage />} />
          </Routes>
        </LanguageContext.Provider>
      </MemoryRouter>
    )

    const { rerender } = render(page())
    const download = screen.getByRole('link', { name: downloadName })
    const downloadHref = download.getAttribute('href')
    const badge = screen.getByText(label)
    const portrait = screen.getByRole('img', { name: english ? `Photo of ${text.name}` : (member.avatar?.alt ?? '') })

    expect(screen.getAllByText(label)).toHaveLength(1)
    expect(portrait.parentElement?.contains(badge)).toBe(true)
    expect(download.parentElement?.contains(badge)).toBe(false)
    expect(downloadHref).toBeTruthy()
    expect(download.getAttribute('download')).toBe(`${member.slug}-resume.pdf`)
    if (text.projectRole) expect(screen.queryByText(text.projectRole)).toBeNull()

    findMember.mockReturnValue({ ...member, available: false })
    rerender(page())

    expect(screen.queryByText(label)).toBeNull()

    const unavailableDownload = screen.getByRole('link', { name: downloadName })

    expect(unavailableDownload.getAttribute('href')).toBe(downloadHref)
    expect(unavailableDownload.getAttribute('download')).toBe(`${member.slug}-resume.pdf`)
  })
})
