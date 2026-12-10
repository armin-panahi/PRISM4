import { SocialIcon } from '../../../shared/components/SocialIcon'
import { MemberProjectRoleBadge } from '../../../shared/components/MemberProjectRoleBadge'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { Link, useParams } from 'react-router'
import { findMember, projectsForMember, articlesForMember } from '../../../shared/data/selectors'
import { members } from '../../../shared/data/members'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import type { Experience } from '../../../shared/types/content'
import defaultArticleCover from '../../../assets/articles/related.svg'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { ArrowRightIcon } from '../../../shared/prism-design/components/icons/index'
import { useEnglish } from '../../../shared/layouts/language'
import { memberText } from '../../../shared/data/member-text'
import { articleText } from '../../../shared/data/article-text'
import { resumeHistory, resumeProjectText } from '../../../shared/data/member-resume-text'
import styles from './MemberPage.module.css'

function HistorySection({ title, items, icon, english }: { title: string; items: readonly Experience[]; icon: 'education' | 'work'; english: boolean }) {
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
                <bdi>{item.startDate}</bdi> — <bdi>{item.endDate || (english ? 'Present' : 'تاکنون')}</bdi>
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
  const english = useEnglish()
  const { slug } = useParams()
  const member = findMember(slug)

  if (!member) return <NotFoundPage />

  const text = memberText(member, english)
  const education = resumeHistory(member.education, english)
  const experience = resumeHistory(member.experience, english)
  const projects = projectsForMember(member.id)
  const articles = articlesForMember(member.id)

  return (
    <article className={styles.page} aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <header className={styles.pageHeader}>
        <div className="prism-design">
          <Button to="/team" variant="secondary" size="sm" leadingIcon={<ArrowRightIcon size={16} aria-hidden="true" className={styles.backIcon} />}>
            {english ? 'Back to team' : 'بازگشت به اعضای تیم'}
          </Button>
        </div>
        <p className={styles.pageLabel}>{english ? 'Career and resume' : 'مسیر حرفه ای و رزومه'}</p>
      </header>
      <div className={styles.layout}>
        <aside className={styles.profile} aria-label={english ? `${text.name} profile` : `مشخصات ${text.name}`}>
          <div className={styles.portraitFrame}>
            {member.avatar ? (
              <img className={styles.portrait} src={member.avatar.src} alt={english ? `Photo of ${text.name}` : member.avatar.alt} width={640} height={640} />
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
            <h1 id="page-title" tabIndex={-1} data-document-title={english ? `PRISM4 | Resume: ${text.name}` : `PRISM4 | رزومه ${text.name}`}>
              {text.name}
            </h1>
            <p className={styles.role}>{text.role}</p>
            {member.resumePdf && (
              <a
                className={styles.download}
                href={`${import.meta.env.BASE_URL}${member.resumePdf.replace(/^\/+/, '')}`}
                download={`${member.slug}-resume.pdf`}
                aria-label={english ? `Download ${text.name}’s resume (PDF)` : `دانلود رزومه ${text.name} (PDF)`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M12 3v12m-5-5 5 5 5-5" />
                  <path d="M5 16v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4" />
                </svg>
                {english ? 'Download resume (PDF)' : 'دانلود رزومه (PDF)'}
              </a>
            )}
            {(member.links.email || member.links.github || member.links.linkedin) && (
              <nav className={styles.contacts} aria-label={english ? `Contact ${text.name}` : `راه های ارتباط با ${text.name}`}>
                {member.links.email && (
                  <a href={`mailto:${member.links.email}`} aria-label={english ? `Email ${text.name}` : `ارسال ایمیل به ${text.name}`}>
                    <SocialIcon kind="email" /> {english ? 'Email' : 'ایمیل'}
                  </a>
                )}
                {member.links.github && (
                  <a href={member.links.github} target="_blank" rel="noopener noreferrer" aria-label={english ? `${text.name} on GitHub (opens in a new tab)` : `گیت هاب ${text.name} (زبانه جدید)`}>
                    <SocialIcon kind="github" /> {english ? 'GitHub' : 'گیت هاب'}
                  </a>
                )}
                {member.links.linkedin && (
                  <a
                    href={member.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={english ? `${text.name} on LinkedIn (opens in a new tab)` : `لینکدین ${text.name} (زبانه جدید)`}
                  >
                    <SocialIcon kind="linkedin" /> {english ? 'LinkedIn' : 'لینکدین'}
                  </a>
                )}
              </nav>
            )}
          </div>
        </aside>
        <div className={styles.details}>
          {text.bio && (
            <section className={styles.section}>
              <h2>{english ? 'About me' : 'درباره من'}</h2>
              <p>{text.bio}</p>
            </section>
          )}
          <HistorySection title={english ? 'Education' : 'تحصیلات'} items={education} icon="education" english={english} />
          <HistorySection title={english ? 'Work experience' : 'سوابق کاری'} items={experience} icon="work" english={english} />
          {member.skills.length > 0 && (
            <section className={styles.section}>
              <h2>{english ? 'Skills and tools' : 'مهارت ها و ابزارها'}</h2>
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
            <h2 id="member-projects">{english ? 'My projects' : 'پروژه های من'}</h2>
            {projects.length ? (
              <ul className={styles.projectGrid}>
                {projects.map((project) => {
                  const { text: preview, locale } = resumeProjectText(project, english)
                  const contributors = members
                    .filter((contributor) => project.memberIds.includes(contributor.id))
                    .map((contributor) => ({ ...contributor, name: memberText(contributor, english).name }))

                  return (
                    <li key={project.id}>
                      <ProjectCard project={{ ...project, title: preview.title, summary: preview.summary }} members={contributors} headingLevel={3} textLocale={locale} />
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className={styles.empty}>{english ? 'No projects have been added for this member yet.' : 'هنوز پروژه ای برای این عضو ثبت نشده است.'}</p>
            )}
          </section>
          <section className={styles.section} aria-labelledby="member-articles">
            <h2 id="member-articles">{english ? 'My articles' : 'نوشته های من'}</h2>
            {articles.length ? (
              <ul className={styles.articleGrid}>
                {articles.map((article) => {
                  const preview = articleText(article, english)
                  const locale = english && article.english ? 'en' : 'fa'
                  return (
                    <li className={styles.articleItem} key={article.slug} lang={locale} dir={locale === 'en' ? 'ltr' : 'rtl'}>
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
              <p className={styles.empty}>{english ? 'No articles have been published by this member yet.' : 'هنوز نوشته ای برای این عضو منتشر نشده است.'}</p>
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
