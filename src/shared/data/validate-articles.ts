import type { Article, Member } from '../types/content.ts'

export function validateArticles(
  articles: readonly Article[],
  members: readonly Pick<Member, 'id'>[],
): string[] {
  const errors: string[] = []
  const slugs = new Set<string>()
  const authorIds = new Set(members.map((member) => member.id))

  for (const article of articles) {
    if (
      !article.slug.trim() ||
      article.slug !== article.slug.trim() ||
      article.slug === '.' ||
      article.slug === '..'
    ) {
      errors.push(`Invalid article slug: "${article.slug}"`)
    }
    if (slugs.has(article.slug)) errors.push(`Duplicate article slug: ${article.slug}`)
    slugs.add(article.slug)
    if (!authorIds.has(article.authorId)) {
      errors.push(`Unknown author "${article.authorId}" for article "${article.slug}"`)
    }
    const date = new Date(article.publishedAt)
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(article.publishedAt) ||
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== article.publishedAt
    ) {
      errors.push(`Invalid publication date for article "${article.slug}": ${article.publishedAt}`)
    }
  }
  return errors
}
