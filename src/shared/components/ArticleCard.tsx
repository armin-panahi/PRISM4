import { ArticleByline } from './ArticleByline'
import { articleText, articleLocale } from '../data/article-text'
import { useDictionary } from '../layouts/language'
import { RouteLink } from './RouteLink'
import type { ArticleCardProps } from './card-contracts'
import defaultCover from '../../assets/articles/related.svg'
import styles from './ArticleCard.module.css'

export function ArticleCard({ article, author, showAuthor = true, priorityCover = false }: ArticleCardProps & { priorityCover?: boolean }) {
  const { t, locale } = useDictionary()
  const copy = t.pageUi
  const english = locale === 'en'
  const text = articleText(article, locale)
  const contentLocale = articleLocale(article, locale)
  const contentDir = contentLocale === 'en' ? 'ltr' : 'rtl'
  return (
    <article className={styles.card}>
      <RouteLink className={styles.mainLink} to={`/blog/${encodeURIComponent(article.slug)}`}>
        <div className={styles.cover}>
          <img src={article.cover || defaultCover} alt="" width={640} height={360} loading={priorityCover ? 'eager' : 'lazy'} fetchPriority={priorityCover ? 'high' : undefined} decoding="async" />
          <span className={styles.readAction} aria-hidden="true">
            <span className={styles.readLabel}>
              <span className={styles.readText} lang={english ? 'en' : 'fa'}>
                {copy.readArticle}
              </span>
            </span>
            <span className={styles.arrow}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <path d={english ? 'M7 17 17 7M7 7h10v10' : 'M17 17 7 7M7 17V7h10'} />
              </svg>
            </span>
          </span>
        </div>
        <div className={styles.body} lang={contentLocale} dir={contentDir}>
          <h2>{text.title}</h2>
          <p>{text.summary}</p>
        </div>
      </RouteLink>
      <footer className={styles.meta}>
        <ArticleByline article={article} author={author} showAuthor={showAuthor} firstTagOnly />
      </footer>
    </article>
  )
}
