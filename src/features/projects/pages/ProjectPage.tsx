import { useParams } from 'react-router'
import { findProject } from '../../../shared/data/selectors'
import { PagePlaceholder } from '../../../shared/components/PagePlaceholder'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
export function ProjectPage() {
  const { id } = useParams()
  const item = findProject(id)
  return item ? <PagePlaceholder title={item.title} /> : <NotFoundPage />
}
