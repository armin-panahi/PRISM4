export interface Experience {
  title: string
  organization: string
  startDate: string
  endDate?: string
  description?: string
}
export interface Member {
  id: string
  slug: string
  name: string
  role: string
  projectRole?: string
  bio: string
  skills: readonly string[]
  experience: readonly Experience[]
  education: readonly Experience[]
  avatar?: { src: string; alt: string; thumbnail?: string }
  links: { email?: string; github?: string; linkedin?: string }
  resumePdf?: string
}
export interface Project {
  id: string
  title: string
  summary: string
  problem: string
  solution: string
  learnings: readonly string[]
  tags: readonly string[]
  memberIds: readonly string[]
  featured?: boolean
  image?: { src: string; alt: string }
  links: { live?: string; repository?: string }
}
export interface Article {
  /** Decorative cover artwork; the adjacent title provides its context. */
  cover?: string
  slug: string
  title: string
  summary: string
  authorId: string
  publishedAt: string
  tags: readonly string[]
  /** Plain text paragraphs; no unsanitized HTML. */
  english?: Pick<Article, 'title' | 'summary' | 'paragraphs' | 'tags'> & {
    codeCaption?: string
  }
  paragraphs: readonly string[]
  codeExample?: { caption: string; code: string }
}
