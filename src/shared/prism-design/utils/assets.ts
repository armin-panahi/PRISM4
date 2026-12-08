import { members } from '../../data/members'
import { projects } from '../../data/projects'
import { articles } from '../../data/articles'
import type { ImageSource } from '../types'

type AssetFolder = 'team' | 'projects' | 'articles'

export function resolveImage(folder: AssetFolder, id: string): ImageSource | undefined {
  const src =
    folder === 'team'
      ? members.find((member) => member.id === id)?.avatar?.src
      : folder === 'projects'
        ? projects.find((project) => project.id === id)?.image?.src
        : articles.find((article) => article.slug === id)?.cover
  return src ? { src } : undefined
}
