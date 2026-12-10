import { articles } from '../../data/articles'
import { members } from '../../data/members'
import { projects } from '../../data/projects'
import type { SiteConfig } from '../types'

export const siteConfig: SiteConfig = {
  name: 'PRISM4',
  socials: [],
  stats: [
    { id: 'members', value: members.length },
    { id: 'projects', value: projects.length },
    { id: 'articles', value: articles.length },
  ],
}
