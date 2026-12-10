import type { Article, Member, Project } from '../types/content'

// Component implementations belong to their feature owners.
// Components receive content through props; they must not fetch or duplicate it.
export interface MemberCardProps {
  /** Canonical record, including the collaboration availability flag. */
  member: Member
  priorityImage?: boolean
  /** Opt in only for non-carousel layouts that need a full-card resume link. */
  stretchLink?: boolean
}
export interface ProjectCardProps {
  project: Project
  members: readonly Member[]
}
export interface ArticleCardProps {
  article: Article
  showAuthor?: boolean
  author: Member
}
