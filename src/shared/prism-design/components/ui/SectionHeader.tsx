import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface SectionHeaderProps {
  id?: string
  title: ReactNode
  description?: ReactNode
  eyebrow?: ReactNode
  action?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  caps?: boolean
  compact?: boolean
  className?: string
}

export function SectionHeader({ id, title, description, eyebrow, action, as: Heading = 'h2', caps = false, compact = false, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5', compact ? 'section-header-compact mb-3 sm:mb-4' : 'mb-8 sm:mb-12', className)}>
      <div className={cn('min-w-0', compact ? 'flex-1' : 'max-w-2xl')}>
        {eyebrow ? (
          <p className={cn('text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold sm:text-sm', compact ? 'mb-1.5' : 'mb-2.5 sm:mb-3.5')}>
            <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
            <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]" />
            <span>{eyebrow}</span>
          </p>
        ) : null}
        <Heading id={id} className={cn('text-title text-fg font-semibold break-words', caps && 'caps-en')}>
          {title}
        </Heading>
        {description ? <p className={cn('text-lead text-fg-muted break-words', compact ? 'mt-2 max-w-3xl' : 'mt-3.5 max-w-xl sm:mt-5')}>{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
