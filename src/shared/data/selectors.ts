import { members } from './members'
import { projects } from './projects'
import { articles } from './articles'
import type { Article } from '../types/content'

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

export function suggestedArticles(current: Article) {
  const others = articles.filter((article) => article.slug !== current.slug)
  const related = others.filter(
    (article) =>
      article.tags.some((tag) => current.tags.includes(tag)) ||
      article.authorId === current.authorId,
  )
  return related.length > 0 ? related : others
}
