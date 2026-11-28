import { Link, useParams } from 'react-router'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { members } from '../../../shared/data/members'
import { findArticle } from '../../../shared/data/selectors'

export function ArticlePage() {
  const { slug } = useParams()
  const article = findArticle(slug)
  if (!article) return <NotFoundPage />

  const author = members.find((member) => member.id === article.authorId)
  if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')

  return (
    <article aria-labelledby="page-title">
      <Link to="/blog">بازگشت به وبلاگ</Link>
      <header>
        <h1 id="page-title" tabIndex={-1}>
          {article.title}
        </h1>
        <p>
          <Link to={`/team/${author.slug}`}>{author.name}</Link>
          {' · '}
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
        </p>
        {article.tags.length > 0 && <p>{article.tags.join('، ')}</p>}
      </header>
      {article.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </article>
  )
}
