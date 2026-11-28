import { useParams } from 'react-router'
import { findMember } from '../../../shared/data/selectors'
import { PagePlaceholder } from '../../../shared/components/PagePlaceholder'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
export function MemberPage() {
  const { slug } = useParams()
  const item = findMember(slug)
  return item ? <PagePlaceholder title={item.name} /> : <NotFoundPage />
}
