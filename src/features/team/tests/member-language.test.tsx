// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { members } from '../../../shared/data/members'
import { memberText } from '../../../shared/data/member-text'
import { resumeDateText, resumeHistory, resumeProjectText } from '../../../shared/data/member-resume-text'
import { articlesForMember, projectsForMember } from '../../../shared/data/selectors'
import { articleText } from '../../../shared/data/article-text'
import { LanguageContext } from '../../../shared/layouts/language'
import { MemberPage } from '../pages/MemberPage'

afterEach(cleanup)

function page(slug: string, locale: 'fa' | 'en') {
  return (
    <MemoryRouter initialEntries={[`/team/${slug}`]}>
      <LanguageContext.Provider value={locale}>
        <Routes>
          <Route path="/team/:slug" element={<MemberPage />} />
        </Routes>
      </LanguageContext.Provider>
    </MemoryRouter>
  )
}

const persianCharacters = /[\u0600-\u06ff]/u

describe('Member resume localization', () => {
  it.each(members.map((member) => ({ slug: member.slug, member })))('switches the complete $slug profile between Persian and English', ({ slug, member }) => {
    const { rerender } = render(page(slug, 'fa'))
    const article = screen.getByRole('article', { name: member.name })
    const fa = within(article)
    expect(article.getAttribute('lang')).toBe('fa')
    expect(article.getAttribute('dir')).toBe('rtl')
    expect(fa.getByRole('heading', { level: 1 }).getAttribute('data-document-title')).toBe(`PRISM4 | رزومه ${member.name}`)
    expect(fa.getByRole('link', { name: 'بازگشت به اعضای تیم' }).getAttribute('href')).toBe('/team')
    expect(fa.getByText(member.bio)).toBeDefined()
    expect(fa.getByText(member.role)).toBeDefined()
    expect(fa.queryAllByText('آماده همکاری')).toHaveLength(member.available ? 1 : 0)
    const originalDownload = member.resumePdf ? fa.getByRole('link', { name: `دانلود رزومه ${member.name} (PDF)` }) : null
    const originalDownloadHref = originalDownload?.getAttribute('href')

    rerender(page(slug, 'en'))
    const text = memberText(member, true)
    const localized = screen.getByRole('article', { name: text.name })
    const en = within(localized)
    expect(localized).toBe(article)
    expect(localized.getAttribute('lang')).toBe('en')
    expect(localized.getAttribute('dir')).toBe('ltr')
    expect(localized.textContent).not.toMatch(persianCharacters)
    expect(en.getByRole('heading', { level: 1 }).getAttribute('data-document-title')).toBe(`PRISM4 | Resume: ${text.name}`)
    expect(en.getByRole('link', { name: 'Back to team' }).getAttribute('href')).toBe('/team')
    expect(en.getByText(text.bio)).toBeDefined()
    expect(en.getByText(text.role)).toBeDefined()
    expect(en.queryAllByText('Available for collaboration')).toHaveLength(member.available ? 1 : 0)
    if (text.projectRole) expect(en.queryByText(text.projectRole)).toBeNull()
    if (member.avatar) expect(en.getByRole('img', { name: `Photo of ${text.name}` }).getAttribute('src')).toBe(member.avatar.src)
    for (const heading of ['About me', 'Education', 'Work experience', 'Skills and tools', 'My projects', 'My articles']) {
      expect(en.getByRole('heading', { name: heading })).toBeDefined()
    }
    for (const items of [member.education, member.experience]) {
      for (const item of resumeHistory(items, true)) {
        expect(en.getAllByRole('heading', { name: item.title }).length).toBeGreaterThan(0)
        expect(en.getAllByText(item.organization).length).toBeGreaterThan(0)
        if (item.description) expect(en.getByText(item.description)).toBeDefined()
      }
    }
    const skillsSection = en.getByRole('heading', { name: 'Skills and tools' }).closest('section')
    if (!skillsSection) throw new Error('Expected skills section')
    for (const skill of member.skills) expect(within(skillsSection).getByText(skill, { exact: true })).toBeDefined()
    if (member.resumePdf) {
      const download = en.getByRole('link', { name: `Download ${text.name}’s resume (PDF)` })
      expect(download.getAttribute('href')).toBe(originalDownloadHref)
      expect(download.getAttribute('download')).toBe(`${member.slug}-resume.pdf`)
    }
    if (member.links.email) expect(en.getByRole('link', { name: `Email ${text.name}` }).getAttribute('href')).toBe(`mailto:${member.links.email}`)
    for (const kind of ['github', 'linkedin'] as const) {
      if (member.links[kind]) {
        const link = en.getByRole('link', { name: `${text.name} on ${kind === 'github' ? 'GitHub' : 'LinkedIn'} (opens in a new tab)` })
        expect(link.getAttribute('href')).toBe(member.links[kind])
        expect(link.getAttribute('target')).toBe('_blank')
      }
    }
    const projects = projectsForMember(member.id)
    if (!projects.length) expect(en.getByText('No projects have been added for this member yet.')).toBeDefined()
    for (const project of projects) {
      const preview = resumeProjectText(project, true)
      expect(preview.locale).toBe('en')
      expect(en.getByRole('link', { name: preview.text.title }).getAttribute('href')).toBe(`/projects/${project.id}`)
      expect(en.getByText(preview.text.summary)).toBeDefined()
    }
    const articles = articlesForMember(member.id)
    if (!articles.length) expect(en.getByText('No articles have been published by this member yet.')).toBeDefined()
    for (const item of articles) {
      const preview = articleText(item, true)
      expect(item.english).toBeDefined()
      const articleHeading = en.getByRole('heading', { name: preview.title })
      expect(articleHeading.closest('a')?.getAttribute('href')).toBe(`/blog/${item.slug}`)
      expect(en.getByText(preview.summary)).toBeDefined()
    }

    rerender(page(slug, 'fa'))
    expect(article.getAttribute('dir')).toBe('rtl')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(member.name)
  })

  it('translates all current history fields without changing the source records or inventing dates', () => {
    for (const member of members) {
      for (const original of [member.education, member.experience]) {
        const snapshot = JSON.stringify(original)
        const translated = resumeHistory(original, true)
        expect(translated).toHaveLength(original.length)
        expect(JSON.stringify(translated)).not.toMatch(persianCharacters)
        expect(JSON.stringify(original)).toBe(snapshot)
        expect(resumeHistory(original, false)).toBe(original)
        original.forEach((item, index) => {
          expect(Object.keys(translated[index] ?? {}).sort()).toEqual(Object.keys(item).sort())
        })
      }
    }
    expect(resumeDateText('مهر ۱۴۰۴')).toBe('Oct 2025')
    expect(resumeDateText('۱۴۰۰')).toBe('2021')
    expect(resumeDateText('فروردین ۱۴۰۵')).toBe('Apr 2026')
    expect(resumeDateText('آذر ۱۴۰۴')).toBe('Dec 2025')
    expect(resumeDateText('دی ۱۴۰۴')).toBe('Jan 2026')
    expect(resumeDateText('بهمن ۱۴۰۳')).toBe('Feb 2025')
    expect(resumeDateText('اسفند ۱۴۰۴')).toBe('Mar 2026')
    expect(resumeDateText('اردیبهشت ١٤٠٢')).toBe('May 2023')
    expect(resumeDateText('unknown')).toBe('unknown')
    expect(resumeDateText('پایان ثبت نشده')).toBe('End date not recorded')
    expect(resumeDateText('تاکنون')).toBe('Present')
  })

  it('preserves the localized not-found page for an unknown member', () => {
    const { rerender } = render(page('unknown-member', 'fa'))
    expect(screen.getByRole('heading', { name: 'صفحه پیدا نشد' })).toBeDefined()
    rerender(page('unknown-member', 'en'))
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeDefined()
  })
})
