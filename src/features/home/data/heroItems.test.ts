import { describe, expect, it } from 'vitest'
import { buildHeroItems } from './heroItems'
import type { Member } from '../../../shared/types/content'
import type { Slide } from '../types/slider'

const member: Member = {
  id: 'member',
  available: false,
  slug: 'member',
  name: 'Member',
  role: 'Developer',
  bio: '',
  skills: [],
  experience: [],
  education: [],
  links: {},
}
const slide: Slide = { id: 'slide', memberId: 'member', accent: '#ff5a00', caption: '', focus: [] }

describe('buildHeroItems', () => {
  it('joins a slide to the existing member', () => {
    expect(buildHeroItems([slide], [member])).toEqual([{ slide, member }])
  })
  it('skips missing members and handles empty data', () => {
    expect(buildHeroItems([slide], [])).toEqual([])
    expect(buildHeroItems([], [member])).toEqual([])
  })
  it('preserves slide order', () => {
    const second = { ...slide, id: 'second' }
    expect(buildHeroItems([second, slide], [member]).map((item) => item.slide.id)).toEqual([
      'second',
      'slide',
    ])
  })
})
