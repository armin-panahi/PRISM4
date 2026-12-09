import { Link } from 'react-router'
import { useI18n } from '../../hooks/useI18n'
import { cn } from '../../utils/cn'
import { PrismMark } from './PrismMark'

interface LogoProps {
  className?: string
  onClick?: () => void
}

export function Logo({ className, onClick }: LogoProps) {
  const { t } = useI18n()
  return (
    <Link to="/" onClick={onClick} aria-label={`PRISM4, ${t.nav.home}`} className={cn('group inline-flex min-h-11 items-center gap-2.5 rounded-xl py-1 pe-1.5 sm:gap-3', className)}>
      <span className="border-line-strong/75 bg-surface/85 dark:bg-surface-raised/85 group-hover:border-accent/45 relative grid size-9 place-items-center overflow-hidden rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] transition-[transform,border-color] duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 motion-reduce:transform-none min-[375px]:size-[2.35rem]">
        <PrismMark size={22} className="relative z-10 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.05] motion-reduce:transform-none" />
      </span>
      <span dir="ltr" className="text-fg inline-flex items-baseline text-[1.18rem] font-bold tracking-[-0.035em] transition-colors duration-200 min-[375px]:text-[1.25rem] sm:text-[1.375rem]">
        <span>PRISM</span>
        <span className="text-gradient ms-[0.015em] font-extrabold">4</span>
      </span>
    </Link>
  )
}
