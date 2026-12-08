import { Link } from 'react-router'
import type { ProjectCardProps } from './card-contracts'
import glass from '../styles/project-glass.module.css'
import styles from './ProjectCard.module.css'

export function ProjectCard({ project, members }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        {project.image ? (
          <img className={styles.image} src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
        ) : (
          <div className={styles.placeholder} aria-hidden="true">
            <span>PRISM4</span>
            <span className={styles.placeholderMark}>◇</span>
          </div>
        )}
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>
          <Link className={styles.titleLink} to={`/projects/${encodeURIComponent(project.id)}`}>
            {project.title}
            <span className={styles.arrow} aria-hidden="true">
              ↖
            </span>
          </Link>
        </h2>
        <p className={styles.summary}>{project.summary}</p>
        {project.tags.length > 0 && (
          <ul className={`${glass.tags} ${styles.tags}`} aria-label="برچسب های پروژه">
            {project.tags.map((tag) => (
              <li className={`${glass.tag} ${styles.tag}`} key={tag}>
                <bdi>{tag}</bdi>
              </li>
            ))}
          </ul>
        )}
        {members.length > 0 && (
          <footer className={styles.footer}>
            <span className={styles.memberLabel}>سازندگان</span>
            <ul className={styles.members} aria-label="اعضای پروژه">
              {members.map((member) => (
                <li key={member.id}>
                  <Link className={styles.memberLink} to={`/team/${encodeURIComponent(member.slug)}`}>
                    {member.avatar && <img className={styles.avatar} src={member.avatar.thumbnail ?? member.avatar.src} alt="" width={28} height={28} loading="lazy" />}
                    {member.name}
                  </Link>
                </li>
              ))}
            </ul>
          </footer>
        )}
      </div>
    </article>
  )
}
