import { members } from '../../data/members'
import type { SiteConfig } from '../types'

export const siteConfig: SiteConfig = {
  name: 'PRISM4',
  socials: [],
  stats: [
    { id: 'members', value: members.length },
    { id: 'packages', value: 4 },
    { id: 'languages', value: 2 },
  ],
}
