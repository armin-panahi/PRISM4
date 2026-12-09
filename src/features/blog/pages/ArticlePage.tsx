import { articleText } from '../../../shared/data/article-text'
import { useEnglish } from '../../../shared/layouts/language'
import { ArticleByline } from '../../../shared/components/ArticleByline'
import { Link, useParams } from 'react-router'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { members } from '../../../shared/data/members'
import { findArticle, suggestedArticles } from '../../../shared/data/selectors'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { ArrowRightIcon } from '../../../shared/prism-design/components/icons/index'
import styles from './Blog.module.css'
import defaultCover from '../../../assets/articles/related.svg'

export function ArticlePage() {
  const english = useEnglish()
  const { slug } = useParams()
  const article = findArticle(slug)
  if (!article) return <NotFoundPage />

  const author = members.find((member) => member.id === article.authorId)
  if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
  const text = articleText(article, english)
  const suggestions = suggestedArticles(article)

  return (
    <article className={styles.story} aria-labelledby="page-title" data-document-description={text.summary}>
      <div className={`prism-design ${styles.backButton}`} dir={english ? 'ltr' : 'rtl'}>
        <Button to="/blog" variant="secondary" size="sm" leadingIcon={<ArrowRightIcon size={16} aria-hidden="true" className={styles.backIcon} />}>
          {english ? 'Back to all articles' : 'بازگشت به همه مقالات'}
        </Button>
      </div>
      <header>
        <img className={styles.banner} src={article.cover || defaultCover} alt="" width={640} height={360} fetchPriority="high" />
        <h1 id="page-title" tabIndex={-1}>
          {text.title}
        </h1>
        <div className={styles.storyByline}>
          <ArticleByline article={article} author={author} />
        </div>
      </header>
      {text.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      {text.sections?.map((section) => (
        <section key={section.id} className={styles.articleSection} aria-labelledby={`section-${section.id}`}>
          <h2 id={`section-${section.id}`}>{section.title}</h2>
          {section.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>
      ))}
      {article.codeExample && (
        <figure className={styles.example}>
          <figcaption>{(english && article.english?.codeCaption) || article.codeExample.caption}</figcaption>
          <pre dir="ltr" tabIndex={0}>
            <code>{article.codeExample.code}</code>
          </pre>
        </figure>
      )}
      {article.sources && article.sources.length > 0 && (
        <section className={styles.articleSection} aria-labelledby="article-sources">
          <h2 id="article-sources">{english ? 'Sources and further reference' : 'منابع و مطالعه تکمیلی'}</h2>
          <ul>
            {article.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url}>
                  <bdi>{source.title}</bdi>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {suggestions.length > 0 && (
        <nav aria-labelledby="more-articles">
          <h2 id="more-articles">{english ? 'Further reading' : 'برای مطالعهٔ بیشتر'}</h2>
          <ul>
            {suggestions.map((suggestion) => (
              <li key={suggestion.slug}>
                <Link className={styles.relatedLink} to={`/blog/${encodeURIComponent(suggestion.slug)}`}>
                  <img src={suggestion.cover || defaultCover} alt="" width={112} height={63} loading="lazy" />
                  <span>
                    <strong>{articleText(suggestion, english).title}</strong>
                    <small>{articleText(suggestion, english).summary}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  )
}
