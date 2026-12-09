import { Link } from 'react-router'
import type { ProjectCardProps } from './card-contracts'

export function ProjectCard({ project, members }: ProjectCardProps) {
  return (
    <article>
      <h2>
        <Link to={`/projects/${project.id}`}>{project.title}</Link>
      </h2>
      <p>{project.summary}</p>
      {project.tags.length > 0 && <p>برچسب ها: {project.tags.join('، ')}</p>}
      {members.length > 0 && (
        <ul aria-label="اعضای پروژه">
          {members.map((member) => (
            <li key={member.id}>
              <Link to={`/team/${member.slug}`}>{member.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
