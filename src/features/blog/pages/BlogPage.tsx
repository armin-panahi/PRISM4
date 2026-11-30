import { ArticleCard } from '../../../shared/components/ArticleCard'
import { articles } from '../../../shared/data/articles'
import { members } from '../../../shared/data/members'
import styles from './Blog.module.css'

export function BlogPage() {
  return (
    <section className={styles.list} aria-labelledby="page-title">
      <h1 className={styles.listTitle} id="page-title" tabIndex={-1}>
        وبلاگ
      </h1>
      {articles.length === 0 && <p>هنوز نوشته‌ای منتشر نشده است.</p>}
      <div className={styles.grid}>
        {articles.map((article) => {
          const author = members.find(
            (member) => member.id === article.authorId,
          )
          if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
          return (
            <ArticleCard key={article.slug} article={article} author={author} />
          )
        })}
      </div>
    </section>
  )
}
