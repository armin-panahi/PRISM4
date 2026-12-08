import { SocialIcon } from './SocialIcon'
import { MemberProjectRoleBadge } from './MemberProjectRoleBadge'
import { Link } from 'react-router'
import type { MemberCardProps } from './card-contracts'
import styles from './MemberCard.module.css'

export function MemberCard({ member }: MemberCardProps) {
  const resumePath = `/team/${encodeURIComponent(member.slug)}`

  return (
    <article className={styles.card}>
      <Link className={styles.portrait} to={resumePath} aria-label={`مشاهده رزومه ${member.name}`}>
        {member.avatar ? (
          <img className={styles.avatar} src={member.avatar.src} alt={member.avatar.alt} width={640} height={640} loading="lazy" />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {member.name
              .split(/\s+/)
              .map((part) => part[0])
              .slice(0, 2)
              .join(' ')}
          </span>
        )}
        <span className={styles.readAction} aria-hidden="true">
          <span className={styles.readLabel}>
            <span className={styles.readText} lang="fa">
              مشاهده رزومه
            </span>
          </span>
          <span className={styles.arrow}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <path d="M17 17 7 7M7 17V7h10" />
            </svg>
          </span>
        </span>
        {member.projectRole && <MemberProjectRoleBadge label={member.projectRole} />}
      </Link>
      <div className={styles.content}>
        <h2 className={styles.name}>
          <Link to={resumePath}>{member.name}</Link>
        </h2>
        <p className={styles.role}>{member.role}</p>
        <p className={styles.bio}>{member.bio}</p>
        <footer className={styles.footer}>
          <div className={styles.socials}>
            {(['github', 'linkedin'] as const).map(
              (kind) =>
                member.links[kind] && (
                  <a key={kind} href={member.links[kind]} target="_blank" rel="noopener noreferrer" aria-label={`${kind === 'github' ? 'گیت هاب' : 'لینکدین'} ${member.name} (باز شدن در زبانه جدید)`}>
                    <SocialIcon kind={kind} />
                  </a>
                ),
            )}
            {member.links.email && (
              <a href={`mailto:${member.links.email}`} aria-label={`ارسال ایمیل به ${member.name}`} title={`ارسال ایمیل به ${member.name}`}>
                <SocialIcon kind="email" />
              </a>
            )}
          </div>
          <span className={styles.brand}>PRISM4</span>
        </footer>
      </div>
    </article>
  )
}
