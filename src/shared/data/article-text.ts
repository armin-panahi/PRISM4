import type { Article } from '../types/content'

export function articleText(article: Article, english: boolean) {
  return english && article.english
    ? { ...article, ...article.english }
    : article
}
