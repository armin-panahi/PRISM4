import { articleText, articleLocale } from '../../../shared/data/article-text'
import { useDictionary } from '../../../shared/layouts/language'
import { ArticleByline } from '../../../shared/components/ArticleByline'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { useParams } from 'react-router'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { members } from '../../../shared/data/members'
import { findArticle, suggestedArticles } from '../../../shared/data/selectors'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { ArrowRightIcon } from '../../../shared/prism-design/components/icons/index'
import styles from './Blog.module.css'
import defaultCover from '../../../assets/articles/related.svg'

export function ArticlePage() {
  const { t, locale } = useDictionary()
  const copy = t.pageUi
  const english = locale === 'en'
  const { slug } = useParams()
  const article = findArticle(slug)
  if (!article) return <NotFoundPage />

  const author = members.find((member) => member.id === article.authorId)
  if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
  const text = articleText(article, locale)
  const contentLocale = articleLocale(article, locale)
  const contentDir = contentLocale === 'en' ? 'ltr' : 'rtl'
  const suggestions = suggestedArticles(article).slice(0, 2)

  return (
    <article className={styles.story} aria-labelledby="page-title" data-document-description={text.summary}>
      <div className={`prism-design ${styles.backButton}`} dir={english ? 'ltr' : 'rtl'}>
        <Button to="/blog" variant="secondary" size="sm" leadingIcon={<ArrowRightIcon size={16} aria-hidden="true" className={styles.backIcon} />}>
          {copy.backToArticles}
        </Button>
      </div>
      <header>
        <img className={styles.banner} src={article.cover || defaultCover} alt="" width={640} height={360} fetchPriority="high" />
        <h1 id="page-title" tabIndex={-1} lang={contentLocale} dir={contentDir}>
          {text.title}
        </h1>
      </header>
      {text.paragraphs.map((paragraph, index) => (
        <p key={index} lang={contentLocale} dir={contentDir}>
          {paragraph}
        </p>
      ))}
      {text.sections?.map((section) => (
        <section key={section.id} className={styles.articleSection} lang={contentLocale} dir={contentDir} aria-labelledby={`section-${section.id}`}>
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
        <section className={`${styles.articleSection} ${styles.sources}`} aria-labelledby="article-sources">
          <h2 id="article-sources">{copy.articleSources}</h2>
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
      <div className={styles.storyByline} data-article-byline="">
        <ArticleByline article={article} author={author} maxTags={3} />
      </div>
      {suggestions.length > 0 && (
        <nav className={styles.related} aria-labelledby="more-articles">
          <h2 id="more-articles">{copy.furtherReading}</h2>
          <ul role="list">
            {suggestions.map((suggestion) => {
              const suggestionAuthor = members.find((member) => member.id === suggestion.authorId)
              if (!suggestionAuthor) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
              return (
                <li key={suggestion.slug}>
                  <ArticleCard article={suggestion} author={suggestionAuthor} />
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </article>
  )
}
