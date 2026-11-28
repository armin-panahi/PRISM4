import { Link } from 'react-router'
export function NotFoundPage() {
  return (
    <section aria-labelledby="page-title">
      <h1 id="page-title" tabIndex={-1}>
        ۴۰۴ — صفحه پیدا نشد
      </h1>
      <p>این آدرس یا محتوای درخواستی وجود ندارد.</p>
      <Link to="/">بازگشت به خانه</Link>
    </section>
  )
}
