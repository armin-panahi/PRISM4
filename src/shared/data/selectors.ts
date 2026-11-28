import { members } from './members'
import { projects } from './projects'
import { articles } from './articles'

export const findMember = (slug: string | undefined) =>
  members.find((member) => member.slug === slug)
export const findProject = (id: string | undefined) =>
  projects.find((project) => project.id === id)
export const findArticle = (slug: string | undefined) =>
  articles.find((article) => article.slug === slug)
export const projectsForMember = (id: string) =>
  projects.filter((project) => project.memberIds.includes(id))
export const articlesForMember = (id: string) =>
  articles.filter((article) => article.authorId === id)
