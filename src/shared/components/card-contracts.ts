import type { Article, Member, Project } from '../types/content'

// Component implementations belong to their feature owners.
// Components receive content through props; they must not fetch or duplicate it.
export interface MemberCardProps {
  member: Member
  priorityImage?: boolean
}
export interface ProjectCardProps {
  project: Project
  members: readonly Member[]
}
export interface ArticleCardProps {
  article: Article
  author: Member
}
