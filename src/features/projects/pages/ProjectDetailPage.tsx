import { Link, useParams } from 'react-router'
import { members } from '../../../shared/data/members'
import { findProject } from '../../../shared/data/selectors'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import { ProjectTags } from '../../../shared/components/ProjectTags'
import { LiveIcon } from '../../../shared/components/icons'
import { SocialIcon } from '../../../shared/components/SocialIcon'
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
                    مشاهده نسخه آنلاین <LiveIcon />
                  </a>
                </li>
              )}
              {repository && (
                <li>
                  <a className={live ? styles.action : `${styles.action} ${styles.primary}`} href={repository} target="_blank" rel="noopener noreferrer">
                    مشاهده مخزن کد <SocialIcon kind="github" />
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        {project.image && <img className={styles.cover} src={project.image.src} alt={project.image.alt} />}
        {project.tags.length > 0 && (
          <section className={styles.tagStrip} aria-labelledby="project-tags-title">
            <h2 id="project-tags-title" className={styles.tagTitle}>
              <span className={styles.eyebrow}>STACK</span>
              فناوری ها و برچسب ها
            </h2>
            <ProjectTags tags={project.tags} compact />
          </section>
        )}
      </header>

      <div className={contributors.length ? styles.layout : styles.layoutSingle}>
        <section className={styles.panel} aria-labelledby="case-study-title">
          <span className={styles.eyebrow}>CASE STUDY</span>
          <h2 id="case-study-title" className={styles.panelTitle}>
            مسیر توسعه پروژه
          </h2>

          <ol className={styles.timeline} aria-label="مراحل توسعه پروژه">
            <li className={styles.chapter}>
              <span className={styles.number} aria-hidden="true">
                01
              </span>
              <div className={styles.chapterContent}>
                <h3>مسئله</h3>
                <p>{project.problem}</p>
              </div>
            </li>
            <li className={styles.chapter}>
              <span className={styles.number} aria-hidden="true">
                02
              </span>
              <div className={styles.chapterContent}>
                <h3>راه حل</h3>
                <p>{project.solution}</p>
              </div>
            </li>
            {project.learnings.length > 0 && (
              <li className={styles.chapter}>
                <span className={styles.number} aria-hidden="true">
                  03
                </span>
                <div className={styles.chapterContent}>
                  <h3>آموخته ها</h3>
                  <ul className={styles.learnings}>
                    {project.learnings.map((learning, index) => (
                      <li key={index}>{learning}</li>
                    ))}
                  </ul>
                </div>
              </li>
            )}
          </ol>
        </section>

        {contributors.length > 0 && (
          <aside className={styles.sidebar} aria-label="اطلاعات تکمیلی پروژه">
            <section className={`${styles.panel} ${styles.membersPanel}`} aria-labelledby="project-members-title">
              <span className={styles.eyebrow}>TEAM</span>
              <h2 id="project-members-title" className={styles.panelTitle}>
                اعضای پروژه
              </h2>
              <ProjectMemberCarousel key={project.id} members={contributors} />
            </section>
          </aside>
        )}
      </div>
    </article>
  )
}
