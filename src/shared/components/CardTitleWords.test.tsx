// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { CardTitleWords } from './CardTitleWords'
import { ProjectCard } from './ProjectCard'
import { ArticleCard } from './ArticleCard'
import { LocaleProvider } from '../../test/LocaleProvider'
import { projects } from '../data/projects'
import { articles } from '../data/articles'
import { members } from '../data/members'

afterEach(cleanup)

describe('alternating card title words', () => {
  it.each([
    ['One two three four five', ['two', 'four']],
    ['  One   two three\u00a0four  ', ['two', 'four']],
    [
      '\u0627\u0645\u0631\u0648\u0632 \u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u06cc \u062c\u062f\u06cc\u062f \u0645\u0627',
      ['\u067e\u0631\u0648\u0698\u0647\u200c\u0647\u0627\u06cc', '\u0645\u0627'],
    ],
    ...([
      [
        '\u0645\u0627 \u0645\u06cc \u062a\u0648\u0627\u0646\u06cc\u0645 \u06a9\u0627\u0631\u062a \u0647\u0627\u06cc \u062c\u062f\u06cc\u062f',
        ['\u0645\u06cc \u062a\u0648\u0627\u0646\u06cc\u0645', '\u062c\u062f\u06cc\u062f'],
      ],
      [
        '\u0645\u0647\u0645 \u062a\u0631\u06cc\u0646 \u067e\u0631\u0648\u0698\u0647 \u0647\u0627 \u06a9\u0647 \u0646\u0645\u06cc \u0634\u0646\u0627\u0633\u06cc\u0645',
        ['\u067e\u0631\u0648\u0698\u0647 \u0647\u0627', '\u0646\u0645\u06cc \u0634\u0646\u0627\u0633\u06cc\u0645'],
      ],
      ['One ? two three', ['two']],
    ] as const),
    ['PRISM4', []],
  ] as const)('preserves title text and accents every second word: %s', (title, highlighted) => {
    const { container } = render(<CardTitleWords title={title} />)
    expect(container.textContent).toBe(title)
    expect(Array.from(container.querySelectorAll('.text-accent-text'), (word) => word.textContent)).toEqual(highlighted)
  })

  it('uses alternating project accents and leaves localized article headings unaccented', () => {
    const project = { ...projects[0]!, english: { title: 'One two three four', summary: 'Project summary', problem: '', solution: '', learnings: [] } }
    const article = { ...articles[0]!, english: { title: 'Five six seven eight', summary: 'Article summary', paragraphs: [], tags: [] } }
    const author = members.find((member) => member.id === article.authorId)
    if (!author) throw new Error('Missing author fixture')
    render(
      <MemoryRouter>
        <LocaleProvider value="en">
          <ProjectCard project={project} members={[]} />
          <ArticleCard article={article} author={author} />
        </LocaleProvider>
      </MemoryRouter>,
    )
    for (const [title, highlighted] of [
      ['One two three four', ['two', 'four']],
      ['Five six seven eight', []],
    ] as const) {
      const heading = screen.getByRole('heading', { name: title })
      expect(heading.textContent?.trim().startsWith(title)).toBe(true)
      expect(Array.from(heading.querySelectorAll('.text-accent-text'), (word) => word.textContent)).toEqual(highlighted)
    }
  })
})
