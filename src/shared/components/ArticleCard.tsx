import { Link } from 'react-router'
import type { ArticleCardProps } from './card-contracts'
import styles from './ArticleCard.module.css'

export function ArticleCard({ article, author }: ArticleCardProps) {
  return (
    <article className={styles.card}>
      <h2>
        <Link to={`/blog/${article.slug}`}>{article.title}</Link>
      </h2>
      <p>{article.summary}</p>
      <footer className={styles.meta}>
        <Link to={`/team/${author.slug}`}>{author.name}</Link>
        {' · '}
        <time dir="ltr" dateTime={article.publishedAt}>
          {article.publishedAt}
        </time>
      </footer>
      {article.tags.length > 0 && <p>{article.tags.join('، ')}</p>}
    </article>
  )
}
