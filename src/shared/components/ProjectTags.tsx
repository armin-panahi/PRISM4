import { RouteLink } from './RouteLink'
import glass from '../styles/project-glass.module.css'
import styles from './ProjectTags.module.css'

interface ProjectTagsProps {
  tags: readonly string[]
  compact?: boolean
  preview?: { limit: number; to: string }
}

export function ProjectTags({ tags, compact = false, preview }: ProjectTagsProps) {
  const visibleTags = preview ? tags.slice(0, preview.limit) : tags
  const hiddenCount = tags.length - visibleTags.length
  if (tags.length === 0) return null

  const tagClassName = `${glass.tag} ${styles.tag}${compact ? ` ${styles.compact}` : ''}`

  return (
    <ul className={compact ? `${glass.tags} ${styles.compactList}` : glass.tags} aria-label="برچسب های پروژه">
      {visibleTags.map((tag) => (
        <li key={tag}>
          <RouteLink className={tagClassName} to={{ pathname: '/projects', search: new URLSearchParams({ tag }).toString() }} state={{ scrollToProjectsTop: true }}>
            <bdi>{tag}</bdi>
          </RouteLink>
        </li>
      ))}
      {preview && hiddenCount > 0 && (
        <li>
          <RouteLink className={`${tagClassName} ${styles.more}`} to={preview.to} aria-label={`مشاهده همه برچسب ها (${hiddenCount.toLocaleString('fa-IR')} برچسب دیگر)`} title="مشاهده همه برچسب ها">
            <span aria-hidden="true">…</span>
          </RouteLink>
        </li>
      )}
    </ul>
  )
}
