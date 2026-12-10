import { projectText } from '../data/project-text'
import { memberText } from '../data/member-text'
import { useDictionary } from '../layouts/language'
import { RouteLink } from './RouteLink'
import { CardTitleWords } from './CardTitleWords'
import type { ProjectCardProps } from './card-contracts'
import { ProjectTags } from './ProjectTags'
import { SocialIcon } from './SocialIcon'
import { PrismMark } from '../prism-design/components/brand/PrismMark'
import styles from './ProjectCard.module.css'

export function ProjectCard({ project, members }: ProjectCardProps) {
  const { t, locale } = useDictionary()
  const copy = t.projectUi
  const { text, locale: contentLocale } = projectText(project, locale)
  const { repository, live } = project.links
  const externalLinks = [
    { kind: 'github' as const, href: repository, label: copy.githubRepository },
    { kind: 'live' as const, href: live, label: copy.liveProject },
  ]

  return (
    <article className={styles.card}>
      <div className={styles.overview}>
        <div className={styles.cover}>
          {project.image ? (
            <img className={styles.image} src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
          ) : (
            <div className={styles.placeholder} aria-hidden="true">
              <span>PRISM4</span>
              <PrismMark size={48} className={styles.placeholderMark} />
            </div>
          )}
        </div>
        <div className={styles.intro} lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
          <h2 className={styles.title}>
            <RouteLink className={styles.titleLink} to={`/projects/${encodeURIComponent(project.id)}`}>
              <span className={styles.titleText} title={text.title}>
                <CardTitleWords title={text.title} />
              </span>
              <span className={styles.arrow} aria-hidden="true">
                ↖
              </span>
            </RouteLink>
          </h2>
          <p className={styles.summary}>{text.summary}</p>
        </div>
      </div>
      <div className={styles.content}>
        <ProjectTags tags={project.tags} compact preview={{ limit: 7, to: `/projects/${encodeURIComponent(project.id)}` }} />
        <footer className={styles.footer}>
          {members.length > 0 ? (
            <>
              <span className={styles.memberLabel}>{copy.makers}</span>
              <ul className={styles.members} aria-label={copy.contributors}>
                {members.map((member) => (
                  <li key={member.id}>
                    <RouteLink className={styles.memberLink} to={`/team/${encodeURIComponent(member.slug)}`}>
                      {member.avatar && <img className={styles.avatar} src={member.avatar.thumbnail ?? member.avatar.src} alt="" width={28} height={28} loading="lazy" />}
                      <span>{memberText(member, locale).name}</span>
                    </RouteLink>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className={styles.emptyMembers} aria-hidden="true" />
          )}
          <div className={styles.links}>
            {externalLinks.map(({ kind, href, label }) =>
              href ? (
                <a key={kind} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <SocialIcon kind={kind} />
                </a>
              ) : null,
            )}
          </div>
        </footer>
      </div>
    </article>
  )
}
