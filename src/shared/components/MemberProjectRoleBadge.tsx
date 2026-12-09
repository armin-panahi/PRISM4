import styles from './MemberProjectRoleBadge.module.css'

type MemberProjectRoleBadgeProps = {
  label: string
}

export function MemberProjectRoleBadge({ label }: MemberProjectRoleBadgeProps) {
  return (
    <span className={styles.badge}>
      <span className={styles.dot} aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}
