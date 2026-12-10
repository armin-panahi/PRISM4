import { RouteLink } from '../../../components/RouteLink'
import { useI18n } from '../../hooks/useI18n'
import { cn } from '../../utils/cn'
import { PrismMark } from './PrismMark'
import styles from './Logo.module.css'

interface LogoProps {
  className?: string
  onClick?: () => void
}

export function Logo({ className, onClick }: LogoProps) {
  const { t, dir } = useI18n()
  return (
    <RouteLink to="/" dir={dir} onClick={onClick} aria-label={`PRISM4, ${t.nav.home}`} className={cn('rounded-control inline-flex min-h-11 items-center gap-2.5', className)}>
      <PrismMark size={36} className="size-9 shrink-0 object-contain" />
      <span dir="ltr" className="text-fg text-xl font-semibold tracking-tight sm:text-[1.375rem]">
        PRISM<span className={styles.number}>4</span>
      </span>
    </RouteLink>
  )
}
