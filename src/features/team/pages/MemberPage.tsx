import { SocialIcon } from '../../../shared/components/SocialIcon'
import { Link, useParams } from 'react-router'
import {
  findMember,
  projectsForMember,
  articlesForMember,
} from '../../../shared/data/selectors'
import { NotFoundPage } from '../../../shared/components/NotFoundPage'
import type { Experience } from '../../../shared/types/content'
import styles from './MemberPage.module.css'

function HistorySection({
  title,
  items,
  icon,
}: {
  title: string
  items: readonly Experience[]
  icon: 'education' | 'work'
}) {
  if (!items.length) return null
  return (
    <section className={`${styles.section} ${styles.timeline}`}>
      <h2 className={styles.timelineHeading}>
        <span className={styles.historyIcon} aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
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
                <bdi>{item.startDate}</bdi> —{' '}
                <bdi>{item.endDate || 'تاکنون'}</bdi>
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
  const { slug } = useParams()
  const member = findMember(slug)
  if (!member) return <NotFoundPage />
  const projects = projectsForMember(member.id)
  const articles = articlesForMember(member.id)
  return (
    <article className={styles.page} aria-labelledby="page-title" dir="rtl">
      <header className={styles.pageHeader}>
        <Link className={styles.back} to="/team">
          <span aria-hidden="true">→</span> بازگشت به اعضای تیم
        </Link>
        <p className={styles.pageLabel}>مسیر حرفه ای و رزومه</p>
      </header>
      <div className={styles.layout}>
        <aside className={styles.profile} aria-label={`مشخصات ${member.name}`}>
          {member.avatar ? (
            <img
              className={styles.portrait}
              src={member.avatar.src}
              alt={member.avatar.alt}
              width={640}
              height={640}
            />
          ) : (
            <div className={styles.initials} aria-hidden="true">
              {member.name
                .split(/\s+/)
                .map((part) => part[0])
                .slice(0, 2)
                .join(' ')}
            </div>
          )}
          <div className={styles.profileBody}>
            {member.projectRole && (
              <p className={styles.badge}>{member.projectRole}</p>
            )}
            <h1
              id="page-title"
              tabIndex={-1}
              data-document-title={`PRISM4 | رزومه ${member.name}`}
            >
              {member.name}
            </h1>
            <p className={styles.role}>{member.role}</p>
            {member.resumePdf && (
              <a
                className={styles.download}
                href={`${import.meta.env.BASE_URL}${member.resumePdf.replace(/^\/+/, '')}`}
                download={`${member.slug}-resume.pdf`}
                aria-label={`دانلود رزومه ${member.name} (PDF)`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M12 3v12m-5-5 5 5 5-5" />
                  <path d="M5 16v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4" />
                </svg>
                دانلود رزومه (PDF)
              </a>
            )}
            {(member.links.email ||
              member.links.github ||
              member.links.linkedin) && (
              <nav
                className={styles.contacts}
                aria-label={`راه های ارتباط با ${member.name}`}
              >
                {member.links.email && (
                  <a href={`mailto:${member.links.email}`}>
                    <SocialIcon kind="email" /> ارسال ایمیل
                  </a>
                )}
                {member.links.github && (
                  <a
                    href={member.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`گیت هاب ${member.name} (زبانه جدید)`}
                  >
                    <SocialIcon kind="github" /> گیت هاب
                  </a>
                )}
                {member.links.linkedin && (
                  <a
                    href={member.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`لینکدین ${member.name} (زبانه جدید)`}
                  >
                    <SocialIcon kind="linkedin" /> لینکدین
                  </a>
                )}
              </nav>
            )}
          </div>
        </aside>
        <div className={styles.details}>
          {member.bio && (
            <section className={styles.section}>
              <h2>درباره من</h2>
              <p>{member.bio}</p>
            </section>
          )}
          <HistorySection
            title="تحصیلات"
            items={member.education}
            icon="education"
          />
          <HistorySection
            title="سوابق کاری"
            items={member.experience}
            icon="work"
          />
          {member.skills.length > 0 && (
            <section className={styles.section}>
              <h2>مهارت ها و ابزارها</h2>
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
            <h2 id="member-projects">پروژه های من</h2>
            {projects.length ? (
              <ul className={styles.related}>
                {projects.map((project) => (
                  <li key={project.id}>
                    <h3>
                      <Link to={`/projects/${encodeURIComponent(project.id)}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p>{project.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.empty}>
                هنوز پروژه ای برای این عضو ثبت نشده است.
              </p>
            )}
          </section>
          <section className={styles.section} aria-labelledby="member-articles">
            <h2 id="member-articles">نوشته های من</h2>
            {articles.length ? (
              <ul className={styles.related}>
                {articles.map((article) => (
                  <li key={article.slug}>
                    <h3>
                      <Link to={`/blog/${encodeURIComponent(article.slug)}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p>{article.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.empty}>
                هنوز نوشته ای برای این عضو منتشر نشده است.
              </p>
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
