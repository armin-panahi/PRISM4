import { useEnglish } from '../layouts/language'
import { articleText } from '../data/article-text'
import { Link } from 'react-router'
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

export function ArticleByline({ article, author, firstTagOnly = false }: ArticleCardProps & { firstTagOnly?: boolean }) {
  const english = useEnglish()
  const text = articleText(article, english)
  const tags = firstTagOnly ? text.tags.slice(0, 1) : text.tags
  return (
    <div className={styles.byline} role="region" tabIndex={0} aria-label={english ? 'Article author, date and topics' : 'نویسنده، تاریخ و موضوعات مقاله'}>
      <div className={styles.details}>
        <Link className={styles.author} to={`/team/${encodeURIComponent(author.slug)}`}>
          {author.avatar && <img src={author.avatar.src} alt="" width={32} height={32} loading="lazy" decoding="async" />}
          <span>{author.name}</span>
        </Link>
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
