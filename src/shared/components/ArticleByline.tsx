import { formatDate } from '../prism-design/i18n'
import { useDictionary } from '../layouts/language'
import { articleText } from '../data/article-text'
import { memberText } from '../data/member-text'
import { RouteLink } from './RouteLink'
import type { ArticleCardProps } from './card-contracts'
import styles from './ArticleByline.module.css'

export function ArticleByline({ article, author, showAuthor = true, firstTagOnly = false, maxTags }: ArticleCardProps & { firstTagOnly?: boolean; maxTags?: number }) {
  const { t, locale } = useDictionary()
  const copy = t.pageUi
  const english = locale === 'en'
  const text = articleText(article, locale)
  const tags = text.tags.slice(0, firstTagOnly ? 1 : maxTags)
  return (
    <div className={styles.byline}>
      <div className={styles.details}>
        {showAuthor && (
          <RouteLink className={styles.author} to={`/team/${encodeURIComponent(author.slug)}`}>
            {author.avatar && <img src={author.avatar.thumbnail ?? author.avatar.src} alt="" width={32} height={32} loading="lazy" decoding="async" />}
            <span>{memberText(author, locale).name}</span>
          </RouteLink>
        )}
        <time lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'} dateTime={article.publishedAt}>
          {formatDate(article.publishedAt, locale)}
        </time>
      </div>
      {tags.length > 0 && (
        <ul className={styles.tags} aria-label={copy.articleTopics}>
          {tags.map((tag) => (
            <li className={styles.tag} key={tag}>
              <bdi>{tag}</bdi>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
