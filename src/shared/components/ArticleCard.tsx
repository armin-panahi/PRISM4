import { ArticleByline } from './ArticleByline'
import { articleText } from '../data/article-text'
import { useEnglish } from '../layouts/language'
import { Link } from 'react-router'
import type { ArticleCardProps } from './card-contracts'
import defaultCover from '../../assets/articles/related.svg'
import styles from './ArticleCard.module.css'

export function ArticleCard({ article, author }: ArticleCardProps) {
  const english = useEnglish()
  const text = articleText(article, english)
  return (
    <article className={styles.card}>
      <Link className={styles.mainLink} to={`/blog/${encodeURIComponent(article.slug)}`}>
        <div className={styles.cover}>
          <img src={article.cover || defaultCover} alt="" width={640} height={360} loading="lazy" decoding="async" />
          <span className={styles.arrow} aria-hidden="true">
            {english ? '↗' : '↖'}
          </span>
        </div>
        <div className={styles.body}>
          <h2>{text.title}</h2>
          <p>{text.summary}</p>
          <span className={styles.readMore}>
            {english ? 'Read article' : 'مطالعه مقاله'} <span aria-hidden="true">{english ? '→' : '←'}</span>
          </span>
        </div>
      </Link>
      <footer className={styles.meta}>
        <ArticleByline article={article} author={author} firstTagOnly />
      </footer>
    </article>
  )
}
