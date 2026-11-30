import { ArticleByline } from '../../../shared/components/ArticleByline'
import { Link, useParams } from 'react-router'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { members } from '../../../shared/data/members'
import { findArticle, suggestedArticles } from '../../../shared/data/selectors'
import styles from './Blog.module.css'

export function ArticlePage() {
  const { slug } = useParams()
  const article = findArticle(slug)
  if (!article) return <NotFoundPage />

  const author = members.find((member) => member.id === article.authorId)
  if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
  const suggestions = suggestedArticles(article)

  return (
    <article className={styles.story} aria-labelledby="page-title">
      <Link to="/blog">بازگشت به وبلاگ</Link>
      <header>
        <h1 id="page-title" tabIndex={-1}>
          {article.title}
        </h1>
        <ArticleByline article={article} author={author} />
      </header>
      {article.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      {article.codeExample && (
        <figure className={styles.example}>
          <figcaption>{article.codeExample.caption}</figcaption>
          <pre dir="ltr" tabIndex={0}>
            <code>{article.codeExample.code}</code>
          </pre>
        </figure>
      )}
      {suggestions.length > 0 && (
        <nav aria-labelledby="more-articles">
          <h2 id="more-articles">برای مطالعهٔ بیشتر</h2>
          <ul>
            {suggestions.map((suggestion) => (
              <li key={suggestion.slug}>
                <Link to={`/blog/${suggestion.slug}`}>{suggestion.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  )
}
