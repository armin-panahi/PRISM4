import { useEnglish } from '../../../shared/layouts/language'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { articles } from '../../../shared/data/articles'
import { members } from '../../../shared/data/members'
import styles from './Blog.module.css'

export function BlogPage() {
  const english = useEnglish()
  return (
    <section aria-labelledby="page-title">
      <meta
        name="description"
        content={
          english
            ? 'Read the PRISM4 team journal: experiences, ideas and practical articles about web development, React and interface design.'
            : 'وبلاگ تیم PRISM4؛ تجربه ها، ایده ها و مقاله های کاربردی درباره توسعه وب، ری اکت و طراحی رابط کاربری.'
        }
      />
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{english ? 'From the team journal' : 'از نوشته های تیم ما بخوانید'}</p>
        <h1 className={styles.listTitle} id="page-title" tabIndex={-1} data-document-title={english ? 'Blog | PRISM4' : 'وبلاگ | PRISM4'}>
          {english ? (
            <>
              Ideas and experiences in <br className={styles.titleBreak} />
              <span>development</span> and <span>design</span>.
            </>
          ) : (
            <>
              از تجربه ها و ایده ها <br className={styles.titleBreak} />
              تا <span>توسعه وب</span> و <span>طراحی</span>.
            </>
          )}
        </h1>
      </header>
      {articles.length === 0 && <p>{english ? 'No posts have been published yet.' : 'هنوز نوشته‌ای منتشر نشده است.'}</p>}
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
