import { projectText } from '../../../shared/data/project-text'
import { useDictionary } from '../../../shared/layouts/language'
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
  const { t, locale } = useDictionary()
  const copy = t.projectUi
  const { id } = useParams()
  const project = findProject(id)
  if (!project) return <NotFoundPage />
  const { text, locale: contentLocale } = projectText(project, locale)

  const contributors = members.filter((member) => project.memberIds.includes(member.id))
  const { repository, live } = project.links

  return (
    <article className={styles.page} aria-labelledby="page-title">
      <Link className={styles.back} to="/projects">
        <span aria-hidden="true">→</span>
        {copy.back}
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>{copy.intro}</span>
          <h1 id="page-title" tabIndex={-1} lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
            {text.title}
          </h1>
          <p lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
            {text.summary}
          </p>
          {(repository || live) && (
            <ul className={styles.actions}>
              {live && (
                <li>
                  <a className={`${styles.action} ${styles.primary}`} href={live} target="_blank" rel="noopener noreferrer">
                    {copy.live}
                    <LiveIcon />
                  </a>
                </li>
              )}
              {repository && (
                <li>
                  <a className={live ? styles.action : `${styles.action} ${styles.primary}`} href={repository} target="_blank" rel="noopener noreferrer">
                    {copy.repository}
                    <SocialIcon kind="github" />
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
              {copy.technologies}
            </h2>
            <ProjectTags tags={project.tags} compact />
          </section>
        )}
      </header>

      <div className={contributors.length ? styles.layout : styles.layoutSingle}>
        <section className={styles.panel} aria-labelledby="case-study-title">
          <span className={styles.eyebrow}>CASE STUDY</span>
          <h2 id="case-study-title" className={styles.panelTitle}>
            {copy.journey}
          </h2>

          <ol className={styles.timeline} aria-label={copy.steps}>
            <li className={styles.chapter}>
              <span className={styles.number} aria-hidden="true">
                01
              </span>
              <div className={styles.chapterContent}>
                <h3>{copy.problem}</h3>
                <p lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
                  {text.problem}
                </p>
              </div>
            </li>
            <li className={styles.chapter}>
              <span className={styles.number} aria-hidden="true">
                02
              </span>
              <div className={styles.chapterContent}>
                <h3>{copy.solution}</h3>
                <p lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
                  {text.solution}
                </p>
              </div>
            </li>
            {text.learnings.length > 0 && (
              <li className={styles.chapter}>
                <span className={styles.number} aria-hidden="true">
                  03
                </span>
                <div className={styles.chapterContent}>
                  <h3>{copy.learnings}</h3>
                  <ul className={styles.learnings} lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
                    {text.learnings.map((learning, index) => (
                      <li key={index}>{learning}</li>
                    ))}
                  </ul>
                </div>
              </li>
            )}
          </ol>
        </section>

        {contributors.length > 0 && (
          <aside className={styles.sidebar} aria-label={copy.additional}>
            <section className={`${styles.panel} ${styles.membersPanel}`} aria-labelledby="project-members-title">
              <span className={styles.eyebrow}>TEAM</span>
              <h2 id="project-members-title" className={styles.panelTitle}>
                {copy.contributors}
              </h2>
              <ProjectMemberCarousel key={project.id} members={contributors} />
            </section>
          </aside>
        )}
      </div>
    </article>
  )
}
