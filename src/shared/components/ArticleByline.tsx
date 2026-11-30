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

export function ArticleByline({ article, author }: ArticleCardProps) {
  const english = useEnglish()
  const text = articleText(article, english)
  return (
    <div className={styles.byline}>
      <Link to={`/team/${author.slug}`}>{author.name}</Link>
      <span aria-hidden="true">·</span>
      <time
        lang={english ? 'en' : 'fa'}
        dir={english ? 'ltr' : 'rtl'}
        dateTime={article.publishedAt}
      >
        {(english ? englishDate : persianDate).format(
          new Date(article.publishedAt),
        )}
      </time>
      {text.tags.map((tag) => (
        <bdi className={styles.tag} key={tag}>
          {tag}
        </bdi>
      ))}
    </div>
  )
}
