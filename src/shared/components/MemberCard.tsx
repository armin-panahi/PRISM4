import { Link } from 'react-router'
import type { MemberCardProps } from './card-contracts'
import styles from './MemberCard.module.css'

export function MemberCard({ member }: MemberCardProps) {
  return (
    <article className={styles.card}>
      {member.avatar ? (
        <img className={styles.avatar} src={member.avatar.src} alt={member.avatar.alt} width={72} height={72} loading="lazy" />
      ) : (
        <span className={styles.initials} aria-hidden="true">
          {member.name.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join(' ')}
        </span>
      )}
      <h2 className={styles.name}>{member.name}</h2>
      {member.role && <p className={styles.role}>{member.role}</p>}
      {member.skills.length > 0 && (
        <ul className={styles.skills} aria-label={`مهارت های ${member.name}`}>
          {member.skills.map((skill) => (
            <li key={skill}>
              <bdi>{skill}</bdi>
            </li>
          ))}
        </ul>
      )}
      <Link className={styles.resume} to={`/team/${encodeURIComponent(member.slug)}`}>
        مشاهده رزومه<span className={styles.srOnly}> {member.name}</span>
      </Link>
    </article>
  )
}
