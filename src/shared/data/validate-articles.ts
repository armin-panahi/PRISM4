import type { Article, Member } from '../types/content.ts'

export function isSafeArticleSlug(slug: string): boolean {
  return (
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) &&
    !/^(?:index|con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(slug)
  )
}

export function validateArticles(
  articles: readonly Article[],
  members: readonly Pick<Member, 'id'>[],
): string[] {
  const errors: string[] = []
  const slugs = new Set<string>()
  const authorIds = new Set(members.map((member) => member.id))

  for (const article of articles) {
    if (!isSafeArticleSlug(article.slug)) {
      errors.push(`Invalid article slug: "${article.slug}"`)
    }
    const normalizedSlug = article.slug.toLowerCase()
    if (slugs.has(normalizedSlug)) errors.push(`Duplicate article slug: ${article.slug}`)
    slugs.add(normalizedSlug)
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
