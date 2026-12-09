import { Link } from 'react-router'
import glass from '../styles/project-glass.module.css'
import styles from './ProjectTags.module.css'

interface ProjectTagsProps {
  tags: readonly string[]
  compact?: boolean
}

export function ProjectTags({ tags, compact = false }: ProjectTagsProps) {
  if (tags.length === 0) return null

  return (
    <ul className={compact ? `${glass.tags} ${styles.compactList}` : glass.tags} aria-label="برچسب های پروژه">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            className={`${glass.tag} ${styles.tag}${compact ? ` ${styles.compact}` : ''}`}
            to={{ pathname: '/projects', search: new URLSearchParams({ tag }).toString() }}
            state={{ scrollToProjectsTop: true }}
          >
            <bdi>{tag}</bdi>
          </Link>
        </li>
      ))}
    </ul>
  )
}
