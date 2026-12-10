import { RouteLink } from './RouteLink'
import { useEnglish } from '../layouts/language'
import glass from '../styles/project-glass.module.css'
import styles from './ProjectTags.module.css'

interface ProjectTagsProps {
  tags: readonly string[]
  compact?: boolean
  preview?: { limit: number; to: string }
}

export function ProjectTags({ tags, compact = false, preview }: ProjectTagsProps) {
  const english = useEnglish()
  const visibleTags = preview ? tags.slice(0, preview.limit) : tags
  const hiddenCount = tags.length - visibleTags.length
  if (tags.length === 0) return null

  const tagClassName = `${glass.tag} ${styles.tag}${compact ? ` ${styles.compact}` : ''}`
  const moreTitle = english ? 'View all tags' : 'مشاهده همه برچسب ها'
  const moreLabel = english
    ? `View all tags (${hiddenCount.toLocaleString('en-US')} more ${hiddenCount === 1 ? 'tag' : 'tags'})`
    : `مشاهده همه برچسب ها (${hiddenCount.toLocaleString('fa-IR')} برچسب دیگر)`

  return (
    <ul className={compact ? `${glass.tags} ${styles.compactList}` : glass.tags} aria-label={english ? 'Project tags' : 'برچسب های پروژه'}>
      {visibleTags.map((tag) => (
        <li key={tag}>
          <RouteLink className={tagClassName} to={{ pathname: '/projects', search: new URLSearchParams({ tag }).toString() }} state={{ scrollToProjectsTop: true }}>
            <bdi>{tag}</bdi>
          </RouteLink>
        </li>
      ))}
      {preview && hiddenCount > 0 && (
        <li>
          <RouteLink className={`${tagClassName} ${styles.more}`} to={preview.to} aria-label={moreLabel} title={moreTitle}>
            <span aria-hidden="true">…</span>
          </RouteLink>
        </li>
      )}
    </ul>
  )
}
