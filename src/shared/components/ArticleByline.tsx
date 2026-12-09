import { useEnglish } from '../layouts/language'
import { articleText } from '../data/article-text'
import { memberText } from '../data/member-text'
import { RouteLink } from './RouteLink'
import type { ArticleCardProps } from './card-contracts'
import styles from './ArticleByline.module.css'

const persianDate = new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian',
  numberingSystem: 'arabext',
  dateStyle: 'long',
  timeZone: 'UTC',
})

const englishDate = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function ArticleByline({ article, author, showAuthor = true, firstTagOnly = false, maxTags }: ArticleCardProps & { firstTagOnly?: boolean; maxTags?: number }) {
  const english = useEnglish()
  const text = articleText(article, english)
  const tags = text.tags.slice(0, firstTagOnly ? 1 : maxTags)
  return (
    <div className={styles.byline}>
      <div className={styles.details}>
        {showAuthor && (
          <RouteLink className={styles.author} to={`/team/${encodeURIComponent(author.slug)}`}>
            {author.avatar && <img src={author.avatar.thumbnail ?? author.avatar.src} alt="" width={32} height={32} loading="lazy" decoding="async" />}
            <span>{memberText(author, english).name}</span>
          </RouteLink>
        )}
        <time lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'} dateTime={article.publishedAt}>
          {(english ? englishDate : persianDate).format(new Date(article.publishedAt))}
        </time>
      </div>
      {tags.length > 0 && (
        <ul className={styles.tags} aria-label={english ? 'Article topics' : 'موضوعات مقاله'}>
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
