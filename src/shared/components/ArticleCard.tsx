import { ArticleByline } from './ArticleByline'
import { articleText } from '../data/article-text'
import { useEnglish } from '../layouts/language'
import { Link } from 'react-router'
import type { ArticleCardProps } from './card-contracts'
import styles from './ArticleCard.module.css'

export function ArticleCard({ article, author }: ArticleCardProps) {
  const text = articleText(article, useEnglish())
  return (
    <article className={styles.card}>
      <h2>
        <Link to={`/blog/${article.slug}`}>{text.title}</Link>
      </h2>
      <p>{text.summary}</p>
      <footer className={styles.meta}>
        <ArticleByline article={article} author={author} />
      </footer>
    </article>
  )
}
