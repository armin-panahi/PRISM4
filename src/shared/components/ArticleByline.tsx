import { Link } from 'react-router'
import type { ArticleCardProps } from './card-contracts'
import styles from './ArticleByline.module.css'

const persianDate = new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian',
  numberingSystem: 'arabext',
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function ArticleByline({ article, author }: ArticleCardProps) {
  return (
    <div className={styles.byline}>
      <Link to={`/team/${author.slug}`}>{author.name}</Link>
      <span aria-hidden="true">·</span>
      <time lang="fa" dir="rtl" dateTime={article.publishedAt}>
        {persianDate.format(new Date(article.publishedAt))}
      </time>
      {article.tags.map((tag) => (
        <bdi className={styles.tag} key={tag}>
          {tag}
        </bdi>
      ))}
    </div>
  )
}
