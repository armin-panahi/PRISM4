import type { Article, Member, Project } from '../types/content'

// Component implementations belong to their feature owners.
// Components receive content through props; they must not fetch or duplicate it.
export interface MemberCardProps {
  member: Member
  priorityImage?: boolean
  /** Opt in only for non-carousel layouts that need a full-card resume link. */
  stretchLink?: boolean
}
export interface ProjectCardProps {
  project: Project
  members: readonly Member[]
  /** Use level 3 when the card is nested below a section heading. */
  headingLevel?: 2 | 3
  /** Language of the supplied title and summary, including untranslated fallbacks. */
  textLocale?: 'fa' | 'en'
}
export interface ArticleCardProps {
  article: Article
  showAuthor?: boolean
  author: Member
}
