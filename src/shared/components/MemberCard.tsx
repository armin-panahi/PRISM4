import { SocialIcon } from './SocialIcon'
import { MemberAvailabilityBadge } from './MemberAvailabilityBadge'
import { RouteLink } from './RouteLink'
import { memberAvailabilityLabel, memberText } from '../data/member-text'
import { useEnglish } from '../layouts/language'
import type { MemberCardProps } from './card-contracts'
import styles from './MemberCard.module.css'

export function MemberCard({ member, priorityImage = false, stretchLink = false }: MemberCardProps) {
  const english = useEnglish()
  const text = memberText(member, english)
  const resumeLabel = english ? `View ${text.name}'s resume` : `مشاهده رزومه ${text.name}`
  const emailLabel = english ? `Email ${text.name}` : `ارسال ایمیل به ${text.name}`
  const resumePath = `/team/${encodeURIComponent(member.slug)}`

  return (
    <article className={styles.card} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'} data-stretched-link={stretchLink ? 'true' : undefined}>
      <RouteLink className={styles.portrait} to={resumePath} aria-label={resumeLabel} aria-description={member.available ? memberAvailabilityLabel(english) : undefined} draggable={false}>
        {member.avatar ? (
          <img
            className={styles.avatar}
            src={member.avatar.src}
            alt={english ? `Photo of ${text.name}` : member.avatar.alt}
            width={640}
            height={640}
            loading={priorityImage ? 'eager' : 'lazy'}
            fetchPriority={priorityImage ? 'high' : undefined}
            draggable={false}
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {text.name
              .split(/\s+/)
              .map((part) => part[0])
              .slice(0, 2)
              .join(' ')}
          </span>
        )}
        <span className={styles.readAction} aria-hidden="true">
          <span className={styles.readLabel}>
            <span className={styles.readText} lang={english ? 'en' : 'fa'}>
              {english ? 'View resume' : 'مشاهده رزومه'}
            </span>
          </span>
          <span className={styles.arrow}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <path d={english ? 'M7 17 17 7M7 7h10v10' : 'M17 17 7 7M7 17V7h10'} />
            </svg>
          </span>
        </span>
        <MemberAvailabilityBadge available={member.available} english={english} placement="portrait" />
      </RouteLink>
      <div className={styles.content}>
        <h2 className={styles.name}>
          <RouteLink to={resumePath} draggable={false}>
            {text.name}
          </RouteLink>
        </h2>
        <p className={styles.role}>{text.role}</p>
        <p className={styles.bio}>{text.bio}</p>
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
                    aria-label={
                      english
                        ? `${text.name} on ${kind === 'github' ? 'GitHub' : 'LinkedIn'} (opens in a new tab)`
                        : `${kind === 'github' ? 'گیت هاب' : 'لینکدین'} ${text.name} (باز شدن در زبانه جدید)`
                    }
                  >
                    <SocialIcon kind={kind} />
                  </a>
                ),
            )}
            {member.links.email && (
              <a href={`mailto:${member.links.email}`} aria-label={emailLabel} title={emailLabel}>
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
