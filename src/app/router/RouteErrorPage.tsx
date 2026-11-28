import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { NotFoundPage } from '../../shared/components/NotFoundPage'
export function RouteErrorPage() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404)
    return <NotFoundPage />
  return (
    <section>
      <h1 id="page-title" tabIndex={-1}>
        نمایش صفحه با مشکل روبه‌رو شد
      </h1>
      <p>دوباره تلاش کنید.</p>
      <Link to="/">بازگشت به خانه</Link>
    </section>
  )
}
