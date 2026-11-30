import { Link } from 'react-router'
import type { MemberCardProps } from './card-contracts'
import styles from './MemberCard.module.css'

function SocialIcon({ kind }: { kind: 'github' | 'linkedin' | 'email' }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === 'github' ? (
        <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.9c.1-1.1-.4-1.8-.9-2.2 3-.3 6.2-1.5 6.2-6.8 0-1.5-.5-2.7-1.4-3.7.1-.4.6-1.8-.1-3.6 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-6.9 0C5.5 1.4 4.3 1.8 4.3 1.8c-.7 1.8-.2 3.2-.1 3.6C3.3 6.4 2.8 7.6 2.8 9.1c0 5.3 3.2 6.5 6.2 6.8-.4.4-.9 1.1-.9 2.2V22" />
      ) : kind === 'email' ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      ) : (
        <>
          <rect x="3" y="9" width="4" height="12" rx="1" />
          <circle cx="5" cy="4" r="2" />
          <path d="M11 21V9h4v2c1-3 6-3 6 2v8h-4v-7c0-2-2-2-2 0v7z" />
        </>
      )}
    </svg>
  )
}

export function MemberCard({ member }: MemberCardProps) {
  const resumePath = `/team/${encodeURIComponent(member.slug)}`
  return (
    <article className={styles.card}>
      <Link
        className={styles.portrait}
        to={resumePath}
        aria-label={`مشاهده رزومه ${member.name}`}
      >
        {member.avatar ? (
          <img
            className={styles.avatar}
            src={member.avatar.src}
            alt={member.avatar.alt}
            width={640}
            height={640}
            loading="lazy"
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {member.name
              .split(/\s+/)
              .map((part) => part[0])
              .slice(0, 2)
              .join(' ')}
          </span>
        )}
        <span className={styles.arrow} aria-hidden="true">
          ↖
        </span>
        {member.projectRole && (
          <span className={styles.specialty}>
            <span className={styles.dot} aria-hidden="true" />
            <span>{member.projectRole}</span>
          </span>
        )}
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
                  <a
                    key={kind}
                    href={member.links[kind]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${kind === 'github' ? 'گیت هاب' : 'لینکدین'} ${member.name} (باز شدن در زبانه جدید)`}
                  >
                    <SocialIcon kind={kind} />
                  </a>
                ),
            )}
            {member.links.email && (
              <a
                href={`mailto:${member.links.email}`}
                aria-label={`ارسال ایمیل به ${member.name}`}
                title={`ارسال ایمیل به ${member.name}`}
              >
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
