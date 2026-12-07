import { Link, useParams } from 'react-router'
import { members } from '../../../shared/data/members'
import { findProject } from '../../../shared/data/selectors'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import styles from './ProjectDetailPage.module.css'
import glass from '../../../shared/styles/project-glass.module.css'

export function ProjectPage() {
  const { id } = useParams()
  const project = findProject(id)
  if (!project) return <NotFoundPage />
  const contributors = members.filter((member) => project.memberIds.includes(member.id))
  const { repository, live } = project.links
  return (
    <article className={styles.page} aria-labelledby="page-title">
      <header className={styles.hero}>
        <Link className={styles.back} to="/projects">
          <span aria-hidden="true">→</span>
          بازگشت به پروژه ها
        </Link>
        <h1 id="page-title" tabIndex={-1}>
          {project.title}
        </h1>
        <p>{project.summary}</p>
        {(repository || live) && (
          <ul className={styles.actions}>
            {live && (
              <li>
                <a className={`${styles.action} ${styles.primary}`} href={live} target="_blank">
                  مشاهده نسخه آنلاین
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            )}
            {repository && (
              <li>
                <a className={live ? styles.action : `${styles.action} ${styles.primary}`} href={repository} target="_blank">
                  مشاهده مخزن کد
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            )}
          </ul>
        )}
      </header>
      {project.image && <img className={styles.cover} src={project.image.src} alt={project.image.alt} />}
      <section className={styles.section}>
        <h2>مسئله</h2>
        <p>{project.problem}</p>
      </section>
      <section className={styles.section}>
        <h2>راه حل</h2>
        <p>{project.solution}</p>
      </section>
      {project.learnings.length > 0 && (
        <section className={`${styles.section} ${styles.wide}`}>
          <h2>آموخته ها</h2>
          <ul className={styles.learnings}>
            {project.learnings.map((learning, index) => (
              <li key={index}>{learning}</li>
            ))}
          </ul>
        </section>
      )}
      {project.tags.length > 0 && (
        <section className={styles.section}>
          <h2>برچسب ها</h2>
          <ul className={glass.tags}>
            {project.tags.map((tag) => (
              <li className={glass.tag} key={tag}>
                <bdi>{tag}</bdi>
              </li>
            ))}
          </ul>
        </section>
      )}
      {contributors.length > 0 && (
        <section className={styles.section}>
          <h2>اعضای پروژه</h2>
          <ul className={styles.contributors}>
            {contributors.map((contributor) => (
              <li key={contributor.id}>
                <Link className={glass.link} to={`/team/${contributor.slug}`}>
                  {contributor.name} <span aria-hidden="true">←</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
