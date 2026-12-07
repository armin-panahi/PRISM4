import { Link, useParams } from 'react-router'
import { members } from '../../../shared/data/members'
import { findProject } from '../../../shared/data/selectors'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'

export function ProjectPage() {
  const { id } = useParams()
  const project = findProject(id)
  if (!project) return <NotFoundPage />
  const contributors = members.filter((member) => project.memberIds.includes(member.id))
  const { repository, live } = project.links
  return (
    <article aria-labelledby="page-title">
      <header>
        <Link to="/projects">بازگشت به پروژه ها</Link>
        <h1 id="page-title" tabIndex={-1}>
          {project.title}
        </h1>
        <p>{project.summary}</p>
        {(repository || live) && (
          <ul>
            {live && (
              <li>
                <a href={live} target="_blank">
                  مشاهده نسخه آنلاین
                </a>
              </li>
            )}
            {repository && (
              <li>
                <a href={repository} target="_blank">
                  مشاهده مخزن کد
                </a>
              </li>
            )}
          </ul>
        )}
      </header>
      {project.image && <img src={project.image.src} alt={project.image.alt} />}
      <section className="problem-section">
        <h2>مسئله</h2> <p>{project.problem}</p>
      </section>
      <section className="solution-section">
        <h2>راه حل</h2> <p>{project.solution}</p>
      </section>
      {project.learnings.length > 0 && (
        <section className="learnings-section">
          <h2>آموخته ها</h2>
          <ul>
            {project.learnings.map((learning, index) => (
              <li key={index}>{learning}</li>
            ))}
          </ul>
        </section>
      )}
      {project.tags.length > 0 && (
        <section className="tags-section">
          <h2>برچسب ها</h2>
          <ul>
            {project.tags.map((tag) => (
              <li key={tag}>
                <bdi>{tag}</bdi>
              </li>
            ))}
          </ul>
        </section>
      )}
      {contributors.length > 0 && (
        <section className="contributors-section">
          <h2>اعضای پروژه</h2>
          <ul>
            {contributors.map((contributor) => (
              <li key={contributor.id}>
                <Link to={`/team/${contributor.slug}`}>{contributor.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
