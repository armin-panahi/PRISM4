import { ArticleByline } from './ArticleByline'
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
        <ArticleByline article={article} author={author} />
      </footer>
    </article>
  )
}
