import { ArticleCard } from '../../../shared/components/ArticleCard'
import { articles } from '../../../shared/data/articles'
import { members } from '../../../shared/data/members'

export function BlogPage() {
  return (
    <section aria-labelledby="page-title">
      <h1 id="page-title" tabIndex={-1}>
        وبلاگ
      </h1>
      {articles.length === 0 && <p>هنوز نوشته‌ای منتشر نشده است.</p>}
      {articles.map((article) => {
        const author = members.find((member) => member.id === article.authorId)
        if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
        return (
          <ArticleCard key={article.slug} article={article} author={author} />
        )
      })}
    </section>
  )
}
