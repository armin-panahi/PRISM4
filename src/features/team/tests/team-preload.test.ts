import { describe, expect, it } from 'vitest'
import html from '../../../../index.html?raw'
import { members } from '../../../shared/data/members'

// Resolve the same Vite asset URLs used by members.ts rather than comparing
// generated filenames or assuming that a member's ID always equals its filename.
const portraits = import.meta.glob<string>('/src/assets/team/**/*.{webp,png,jpg,jpeg,avif,svg}', {
  eager: true,
  import: 'default',
})

describe('Team LCP preload', () => {
  it('preloads the same portrait that TeamPage prioritizes', () => {
    const link = html.match(/<link\b[^>]*\bid="team-lcp-preload"[^>]*>/i)?.[0]
    const href = link?.match(/\bhref="([^"]+)"/)?.[1]
    const priority = members.find((member) => member.avatar)?.avatar
    if (!link || !href || !priority) {
      throw new Error('Expected the Team preload and priority portrait')
    }

    expect(link).toContain('rel="preload"')
    expect(link).toContain('as="image"')
    expect(link).toContain('fetchpriority="high"')
    expect(portraits[href]).toBeDefined()
    expect(portraits[href]).toBe(priority.src)
  })
})
