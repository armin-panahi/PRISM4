import { Link, useParams } from 'react-router'
import { members } from '../../../shared/data/members'
import { findProject } from '../../../shared/data/selectors'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { ProjectTags } from '../../../shared/components/ProjectTags'
import { ProjectMemberCarousel } from '../components/ProjectMemberCarousel'
import styles from './ProjectDetailPage.module.css'

export function ProjectPage() {
  const { id } = useParams()
  const project = findProject(id)
  if (!project) return <NotFoundPage />

  const contributors = members.filter((member) => project.memberIds.includes(member.id))
  const { repository, live } = project.links

  return (
    <article className={styles.page} aria-labelledby="page-title">
      <Link className={styles.back} to="/projects">
        <span aria-hidden="true">→</span>
        بازگشت به پروژه ها
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>معرفی پروژه</span>
          <h1 id="page-title" tabIndex={-1}>
            {project.title}
          </h1>
          <p>{project.summary}</p>
          {(repository || live) && (
            <ul className={styles.actions}>
              {live && (
                <li>
                  <a className={`${styles.action} ${styles.primary}`} href={live} target="_blank" rel="noopener noreferrer">
                    مشاهده نسخه آنلاین <span aria-hidden="true">↗</span>
                  </a>
                </li>
              )}
              {repository && (
                <li>
                  <a className={live ? styles.action : `${styles.action} ${styles.primary}`} href={repository} target="_blank" rel="noopener noreferrer">
                    مشاهده مخزن کد <span aria-hidden="true">↗</span>
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        {project.image && <img className={styles.cover} src={project.image.src} alt={project.image.alt} />}
      </header>

      <div className={project.tags.length || contributors.length ? styles.layout : styles.layoutSingle}>
        <section className={styles.panel} aria-labelledby="case-study-title">
          <span className={styles.eyebrow}>CASE STUDY</span>
          <h2 id="case-study-title" className={styles.panelTitle}>
            مسیر توسعه پروژه
          </h2>

          <section className={styles.chapter}>
            <div className={styles.chapterHeading}>
              <span className={styles.number} aria-hidden="true">
                01
              </span>
              <h3>مسئله</h3>
            </div>
            <p>{project.problem}</p>
          </section>
          <section className={styles.chapter}>
            <div className={styles.chapterHeading}>
              <span className={styles.number} aria-hidden="true">
                02
              </span>
              <h3>راه حل</h3>
            </div>
            <p>{project.solution}</p>
          </section>
          {project.learnings.length > 0 && (
            <section className={styles.chapter}>
              <div className={styles.chapterHeading}>
                <span className={styles.number} aria-hidden="true">
                  03
                </span>
                <h3>آموخته ها</h3>
              </div>
              <ul className={styles.learnings}>
                {project.learnings.map((learning, index) => (
                  <li key={index}>{learning}</li>
                ))}
              </ul>
            </section>
          )}
        </section>

        {(project.tags.length > 0 || contributors.length > 0) && (
          <aside className={styles.sidebar} aria-label="اطلاعات تکمیلی پروژه">
            {project.tags.length > 0 && (
              <section className={styles.panel} aria-labelledby="project-tags-title">
                <span className={styles.eyebrow}>STACK</span>
                <h2 id="project-tags-title" className={styles.panelTitle}>
                  برچسب ها
                </h2>
                <ProjectTags tags={project.tags} />
              </section>
            )}
            {contributors.length > 0 && (
              <section className={styles.panel} aria-labelledby="project-members-title">
                <span className={styles.eyebrow}>TEAM</span>
                <h2 id="project-members-title" className={styles.panelTitle}>
                  اعضای پروژه
                </h2>
                <ProjectMemberCarousel key={project.id} members={contributors} />
              </section>
            )}
          </aside>
        )}
      </div>
    </article>
  )
}
