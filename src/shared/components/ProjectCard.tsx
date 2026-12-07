import { Link } from 'react-router'
import type { ProjectCardProps } from './card-contracts'
import glass from '../styles/project-glass.module.css'

export function ProjectCard({ project, members }: ProjectCardProps) {
  return (
    <article>
      <h2>
        <Link className={glass.link} to={`/projects/${project.id}`}>
          {project.title} <span aria-hidden="true">←</span>
        </Link>
      </h2>
      <p>{project.summary}</p>
      {project.tags.length > 0 && (
        <ul className={glass.tags} aria-label="برچسب های پروژه">
          {project.tags.map((tag) => (
            <li className={glass.tag} key={tag}>
              <bdi>{tag}</bdi>
            </li>
          ))}
        </ul>
      )}
      {members.length > 0 && (
        <ul aria-label="اعضای پروژه">
          {members.map((member) => (
            <li key={member.id}>
              <Link className={glass.link} to={`/team/${member.slug}`}>
                {member.name} <span aria-hidden="true">←</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
