import { memberAvailabilityLabel } from '../data/member-text'
import styles from './MemberAvailabilityBadge.module.css'

type MemberAvailabilityBadgeProps = {
  available: boolean
  english: boolean
  placement?: 'portrait' | 'inline'
}

export function MemberAvailabilityBadge({ available, english, placement = 'inline' }: MemberAvailabilityBadgeProps) {
  if (!available) return null

  return (
    <span className={`${styles.badge} ${styles[placement]}`}>
      <span className={styles.dot} aria-hidden="true" />
      <span>{memberAvailabilityLabel(english)}</span>
    </span>
  )
}
