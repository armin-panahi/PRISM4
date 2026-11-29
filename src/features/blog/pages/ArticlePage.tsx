import { useParams } from 'react-router'
import { findArticle } from '../../../shared/data/selectors'
import { PagePlaceholder } from '../../../shared/components/PagePlaceholder'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
export function ArticlePage() {
  const { slug } = useParams()
  const item = findArticle(slug)
  return item ? <PagePlaceholder title={item.title} /> : <NotFoundPage />
}
