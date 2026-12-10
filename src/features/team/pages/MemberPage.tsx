import { projectText } from '../../../shared/data/project-text'
import { fmt } from '../../../shared/prism-design/i18n'
import { SocialIcon } from '../../../shared/components/SocialIcon'
import { MemberProjectRoleBadge } from '../../../shared/components/MemberProjectRoleBadge'
import { Link, useParams } from 'react-router'
import { findMember, projectsForMember, articlesForMember } from '../../../shared/data/selectors'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import type { Experience } from '../../../shared/types/content'
import defaultArticleCover from '../../../assets/articles/related.svg'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { ArrowRightIcon } from '../../../shared/prism-design/components/icons/index'
import { useDictionary } from '../../../shared/layouts/language'
import { memberText } from '../../../shared/data/member-text'
import { articleText, articleLocale } from '../../../shared/data/article-text'
import { resumeHistory } from '../../../shared/data/member-resume-text'
import styles from './MemberPage.module.css'

function HistorySection({ title, items, icon }: { title: string; items: readonly Experience[]; icon: 'education' | 'work' }) {
  const { t } = useDictionary()
  const copy = t.pageUi
  if (!items.length) return null

  return (
    <section className={`${styles.section} ${styles.timeline}`}>
      <h2 className={styles.timelineHeading}>
        <span className={styles.historyIcon} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {icon === 'work' ? (
              <>
                <rect x="3" y="7" width="18" height="14" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a20 20 0 0 0 18 0M12 11v4" />
              </>
            ) : (
              <path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15" />
            )}
          </svg>
        </span>
        {title}
      </h2>
      <ul className={styles.history}>
        {items.map((item, index) => (
          <li key={`${item.organization}-${item.title}-${index}`}>
            <h3>{item.title}</h3>
            <p>{item.organization}</p>
            {item.startDate && (
              <p className={styles.dates}>
                <bdi>{item.startDate}</bdi> — <bdi>{item.endDate || copy.present}</bdi>
              </p>
            )}
            {item.description && <p>{item.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function MemberPage() {
  const { t, locale } = useDictionary()
  const copy = t.pageUi
  const english = locale === 'en'
  const { slug } = useParams()
  const member = findMember(slug)

  if (!member) return <NotFoundPage />

  const text = memberText(member, locale)
  const education = resumeHistory(member.education, locale)
  const experience = resumeHistory(member.experience, locale)
  const projects = projectsForMember(member.id)
  const articles = articlesForMember(member.id)

  return (
    <article className={styles.page} aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <header className={styles.pageHeader}>
        <div className="prism-design">
          <Button to="/team" variant="secondary" size="sm" leadingIcon={<ArrowRightIcon size={16} aria-hidden="true" className={styles.backIcon} />}>
            {copy.backToTeam}
          </Button>
        </div>
        <p className={styles.pageLabel}>{copy.career}</p>
      </header>
      <div className={styles.layout}>
        <aside className={styles.profile} aria-label={fmt(copy.profile, { name: text.name })}>
          <div className={styles.portraitFrame}>
            {member.avatar ? (
              <img className={styles.portrait} src={member.avatar.src} alt={english ? fmt(copy.photoOf, { name: text.name }) : member.avatar.alt} width={640} height={640} />
            ) : (
              <div className={styles.initials} aria-hidden="true">
                {text.name
                  .split(/\s+/)
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join(' ')}
              </div>
            )}
            {text.projectRole && <MemberProjectRoleBadge label={text.projectRole} />}
          </div>
          <div className={styles.profileBody}>
            <h1 id="page-title" tabIndex={-1} data-document-title={fmt(copy.resumeTitle, { name: text.name })}>
              {text.name}
            </h1>
            <p className={styles.role}>{text.role}</p>
            {member.resumePdf && (
              <a
                className={styles.download}
                href={`${import.meta.env.BASE_URL}${member.resumePdf.replace(/^\/+/, '')}`}
                download={`${member.slug}-resume.pdf`}
                aria-label={fmt(copy.downloadNamedResume, { name: text.name })}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M12 3v12m-5-5 5 5 5-5" />
                  <path d="M5 16v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4" />
                </svg>
                {copy.downloadResume}
              </a>
            )}
            {(member.links.email || member.links.github || member.links.linkedin) && (
              <nav className={styles.contacts} aria-label={fmt(copy.contactMember, { name: text.name })}>
                {member.links.email && (
                  <a href={`mailto:${member.links.email}`} aria-label={fmt(copy.emailMember, { name: text.name })}>
                    <SocialIcon kind="email" /> {copy.email}
                  </a>
                )}
                {member.links.github && (
                  <a href={member.links.github} target="_blank" rel="noopener noreferrer" aria-label={fmt(copy.githubMember, { name: text.name })}>
                    <SocialIcon kind="github" /> {copy.github}
                  </a>
                )}
                {member.links.linkedin && (
                  <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label={fmt(copy.linkedinMember, { name: text.name })}>
                    <SocialIcon kind="linkedin" /> {copy.linkedin}
                  </a>
                )}
              </nav>
            )}
          </div>
        </aside>
        <div className={styles.details}>
          {text.bio && (
            <section className={styles.section}>
              <h2>{copy.aboutMe}</h2>
              <p>{text.bio}</p>
            </section>
          )}
          <HistorySection title={copy.education} items={education} icon="education" />
          <HistorySection title={copy.experience} items={experience} icon="work" />
          {member.skills.length > 0 && (
            <section className={styles.section}>
              <h2>{copy.skills}</h2>
              <ul className={styles.skills}>
                {member.skills.map((skill) => (
                  <li key={skill}>
                    <bdi>{skill}</bdi>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className={styles.section} aria-labelledby="member-projects">
            <h2 id="member-projects">{copy.myProjects}</h2>
            {projects.length ? (
              <ul className={styles.related}>
                {projects.map((project) => {
                  const { text: preview, locale: contentLocale } = projectText(project, locale)
                  return (
                    <li key={project.id} lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
                      <h3>
                        <Link to={`/projects/${encodeURIComponent(project.id)}`}>{preview.title}</Link>
                      </h3>
                      <p>{preview.summary}</p>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className={styles.empty}>{copy.noMemberProjects}</p>
            )}
          </section>
          <section className={styles.section} aria-labelledby="member-articles">
            <h2 id="member-articles">{copy.myArticles}</h2>
            {articles.length ? (
              <ul className={styles.articleGrid}>
                {articles.map((article) => {
                  const preview = articleText(article, locale)
                  const contentLocale = articleLocale(article, locale)
                  return (
                    <li className={styles.articleItem} key={article.slug} lang={contentLocale} dir={contentLocale === 'en' ? 'ltr' : 'rtl'}>
                      <Link className={styles.articleCard} to={`/blog/${encodeURIComponent(article.slug)}`}>
                        <div className={styles.articleCover}>
                          <img src={article.cover || defaultArticleCover} alt="" width={640} height={360} loading="lazy" decoding="async" />
                        </div>
                        <div className={styles.articleBody}>
                          <h3>{preview.title}</h3>
                          <p>{preview.summary}</p>
                        </div>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className={styles.empty}>{copy.noMemberArticles}</p>
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
