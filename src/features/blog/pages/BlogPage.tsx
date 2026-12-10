import { useDictionary } from '../../../shared/layouts/language'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { articles } from '../../../shared/data/articles'
import { members } from '../../../shared/data/members'
import styles from './Blog.module.css'

export function BlogPage() {
  const { t } = useDictionary()
  const copy = t.pageUi
  const description = copy.blogDescription

  return (
    <section data-page="blog" aria-labelledby="page-title" data-document-description={description}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{copy.blogEyebrow}</p>
        <h1 className={styles.listTitle} id="page-title" tabIndex={-1} data-document-title={copy.blogTitle}>
          {
            <>
              {copy.blogHeadingLead} <br className={styles.titleBreak} />
              {copy.blogHeadingPrefix && copy.blogHeadingPrefix + ' '}
              <span>{copy.blogHeadingFirst}</span> {copy.headingAnd} <span>{copy.blogHeadingSecond}</span>.
            </>
          }
        </h1>
      </header>
      {articles.length === 0 && <p>{copy.blogEmpty}</p>}
      <div className={styles.grid}>
        {articles.map((article, index) => {
          const author = members.find((member) => member.id === article.authorId)
          if (!author) throw new Error('نویسندهٔ مقاله در فهرست اعضا پیدا نشد.')
          return <ArticleCard key={article.slug} article={article} author={author} priorityCover={index === 0} />
        })}
      </div>
    </section>
  )
}
