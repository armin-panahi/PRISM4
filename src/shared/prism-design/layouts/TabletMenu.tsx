import { m } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { PRISM_EASE, PRISM_SNAPPY_SPRING } from '../animations/presets'
import { ArrowUpRightIcon, BookOpenIcon, HomeIcon, LayersIcon, UsersIcon } from '../components/icons/index'
import { Button } from '../components/ui/Button'
import { formatNumber } from '../i18n/index'
import { navItems } from '../data/navigation'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useI18n } from '../hooks/useI18n'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import type { NavId } from '../types/index'
import { cn } from '../utils/cn'

const NAV_ICONS: Partial<Record<NavId, typeof HomeIcon>> = {
  home: HomeIcon,
  team: UsersIcon,
  projects: LayersIcon,
  insights: BookOpenIcon,
}

interface TabletMenuProps {
  open: boolean
  activeTo?: string
  onClose: () => void
}

export function TabletMenu({ open, activeTo, onClose }: TabletMenuProps) {
  const { t, locale } = useI18n()
  const reducedMotion = usePrefersReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const visibleItems = navItems.filter((item) => item.id !== 'about')

  useLockBodyScroll(open)
  useFocusTrap(panelRef, open, onClose)

  return (
    <div className="hidden md:block lg:hidden">
      <m.div
        aria-hidden="true"
        onClick={onClose}
        initial={false}
        animate={open ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.22, ease: PRISM_EASE }}
        className={cn('bg-canvas/70 fixed inset-0 z-0', open ? 'pointer-events-auto visible backdrop-blur-[6px]' : 'pointer-events-none invisible')}
      />

      <m.div
        id="tablet-nav-menu"
        ref={panelRef}
        aria-hidden={!open}
        initial={false}
        animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -10, scale: 0.985 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.26, ease: PRISM_EASE }}
        className={cn('pointer-events-none absolute inset-x-[var(--spacing-gutter)] top-full z-10 origin-top pt-3 will-change-transform', open ? 'visible' : 'invisible')}
      >
        <div className={cn('header-glass-scrolled max-w-page relative mx-auto overflow-hidden rounded-2xl border p-5 sm:p-6', open ? 'pointer-events-auto' : 'pointer-events-none')}>
          <nav aria-label={t.a11y.mainNav} className="relative z-10">
            <ul className="grid grid-cols-2 gap-3">
              {visibleItems.map((item, i) => {
                const active = item.to === activeTo
                const Icon = NAV_ICONS[item.id] ?? HomeIcon
                return (
                  <m.li
                    key={item.to}
                    initial={false}
                    animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{
                      duration: reducedMotion ? 0.01 : 0.24,
                      delay: open && !reducedMotion ? 0.03 + i * 0.03 : 0,
                      ease: PRISM_EASE,
                    }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  >
                    <Link
                      to={item.to}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group relative flex min-h-[4.35rem] min-w-0 items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-3.5 transition-[color,background-color,border-color] duration-200',
                        active
                          ? 'border-accent/45 bg-surface/90 dark:bg-surface-raised/90 text-fg'
                          : 'border-line/70 bg-surface/55 dark:bg-surface-raised/45 text-fg hover:border-accent/35 hover:bg-surface/85 dark:hover:bg-surface-raised/80',
                      )}
                    >
                      {active ? <span aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-[image:var(--header-nav-underline)]" /> : null}

                      <span className="flex min-w-0 items-center gap-3">
                        <m.span
                          aria-hidden="true"
                          animate={active ? { scale: 1.04 } : { scale: 1 }}
                          transition={PRISM_SNAPPY_SPRING}
                          className={cn(
                            'grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-200',
                            active ? 'bg-accent text-accent-fg' : 'bg-fg/[0.05] text-accent-text group-hover:bg-accent/12',
                          )}
                        >
                          <Icon size={18} strokeWidth={active ? 2.25 : 1.85} />
                        </m.span>
                        <span className="min-w-0">
                          <span className={cn('block text-[10px] leading-none font-semibold tabular-nums', active ? 'text-accent-text' : 'text-fg-subtle')}>{formatNumber(i + 1, locale, 2)}</span>
                          <span className={cn('mt-1 block truncate text-[0.96rem] whitespace-nowrap', active ? 'font-bold' : 'font-semibold')}>{t.nav[item.id]}</span>
                        </span>
                      </span>
                      <ArrowUpRightIcon
                        size={16}
                        aria-hidden="true"
                        className={cn(
                          'shrink-0 transition-transform duration-200 rtl:-scale-x-100',
                          active
                            ? 'text-accent-text opacity-100'
                            : 'text-fg-subtle group-hover:text-accent-text opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 rtl:group-hover:-translate-x-0.5',
                        )}
                      />
                    </Link>
                  </m.li>
                )
              })}
            </ul>
          </nav>

          <div className="border-line/70 relative z-10 mt-4 flex flex-wrap items-center justify-between gap-4 border-t pt-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[var(--header-blue)]">{t.hero.visualLabels.studio}</p>
              <p className="text-fg-muted mt-0.5 text-xs font-medium">{t.hero.visualLabels.vision}</p>
            </div>
            <Button to="/#contact" size="sm" withArrow onClick={onClose} className="shrink-0 whitespace-nowrap">
              {t.nav.join}
            </Button>
          </div>
        </div>
      </m.div>
    </div>
  )
}
