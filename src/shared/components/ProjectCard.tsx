import { RouteLink } from './RouteLink'
import { CardTitleWords } from './CardTitleWords'
import type { ProjectCardProps } from './card-contracts'
import { ProjectTags } from './ProjectTags'
import { SocialIcon } from './SocialIcon'
import { PrismMark } from '../prism-design/components/brand/PrismMark'
import { useEnglish } from '../layouts/language'
import styles from './ProjectCard.module.css'

export function ProjectCard({ project, members, headingLevel = 2, textLocale }: ProjectCardProps) {
  const english = useEnglish()
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  const textDirection = textLocale === 'en' ? 'ltr' : textLocale === 'fa' ? 'rtl' : undefined
  const { repository, live } = project.links
  const externalLinks = [
    { kind: 'github' as const, href: repository, label: english ? 'GitHub repository' : 'مخزن گیت هاب' },
    { kind: 'live' as const, href: live, label: english ? 'Live project' : 'مشاهده نسخه زنده' },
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
        <div className={styles.intro}>
          <Heading className={styles.title}>
            <RouteLink className={styles.titleLink} to={`/projects/${encodeURIComponent(project.id)}`} aria-label={project.title} lang={textLocale}>
              <span className={styles.titleText} title={project.title} lang={textLocale} dir={textDirection}>
                <CardTitleWords title={project.title} />
              </span>
              <span className={styles.arrow} aria-hidden="true">
                ↖
              </span>
            </RouteLink>
          </Heading>
          <p className={styles.summary} lang={textLocale} dir={textDirection}>
            {project.summary}
          </p>
        </div>
      </div>
      <div className={styles.content}>
        <ProjectTags tags={project.tags} compact preview={{ limit: 7, to: `/projects/${encodeURIComponent(project.id)}` }} />
        <footer className={styles.footer}>
          {members.length > 0 ? (
            <>
              <span className={styles.memberLabel}>{english ? 'Contributors' : 'سازندگان'}</span>
              <ul className={styles.members} aria-label={english ? 'Project contributors' : 'اعضای پروژه'}>
                {members.map((member) => (
                  <li key={member.id}>
                    <RouteLink className={styles.memberLink} to={`/team/${encodeURIComponent(member.slug)}`}>
                      {member.avatar && <img className={styles.avatar} src={member.avatar.thumbnail ?? member.avatar.src} alt="" width={28} height={28} loading="lazy" />}
                      <span>{member.name}</span>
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
