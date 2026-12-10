import type { Article } from '../types/content'
import type { Locale } from '../prism-design/i18n/types'

export function articleText(article: Article, locale: Locale): Article {
  return locale === 'en' && article.english ? { ...article, ...article.english } : article
}

export function articleLocale(article: Article, locale: Locale): Locale {
  return locale === 'en' && article.english ? 'en' : 'fa'
}
