import { m } from 'motion/react'
import { useCallback, useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { PRISM_SPRING } from '../animations/presets'
import { Logo } from '../components/brand/Logo'
import { ArrowDownIcon, CloseIcon, MenuIcon } from '../components/icons/index'
import { Button } from '../components/ui/Button'
import { LanguageSwitch } from '../components/ui/LanguageSwitch'
import { ScrollProgress } from '../components/ui/ScrollProgress'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { getActiveNavTo, navItems } from '../data/navigation'
import { useI18n } from '../hooks/useI18n'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { useScrolled } from '../hooks/useScrolled'
import { cn } from '../utils/cn'
import { TabletMenu } from './TabletMenu'

export function Navbar() {
  const { t } = useI18n()
  const scrolled = useScrolled(16)
  const reducedMotion = usePrefersReducedMotion()
  const { pathname, hash } = useLocation()

  const locationKey = `${pathname}${hash}`
  const visibleNavItems = navItems.filter((item) => item.id !== 'about')
  const activeTo = getActiveNavTo(visibleNavItems, pathname, hash)

  const [openKey, setOpenKey] = useState<string | null>(null)
  const menuOpen = openKey === locationKey

  const toggleMenu = useCallback(() => {
    setOpenKey((prev) => (prev === locationKey ? null : locationKey))
  }, [locationKey])

  const closeMenu = useCallback(() => {
    setOpenKey(null)
  }, [])

  const handleSkipToMain = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById('main-content')
      if (!target) return
      event.preventDefault()
      closeMenu()
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      target.focus({ preventScroll: true })
    },
    [closeMenu, reducedMotion],
  )

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const mq = window.matchMedia('(min-width: 768px) and (max-width: 1023px)')

    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setOpenKey(null)
    }

    mq.addEventListener('change', onChange)

    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header data-scrolled={scrolled ? 'true' : 'false'} className="fixed inset-x-0 top-0 z-50 w-full max-w-full md:top-3 md:px-[var(--spacing-gutter)]">
      <div
        className={cn(
          'max-w-page relative z-10 mx-auto flex h-[3.75rem] min-h-[3.75rem] w-full min-w-0 items-center justify-between gap-3 overflow-hidden',
          'px-4 sm:px-6',
          'transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300',
          'max-md:border-b',
          'md:h-[3.875rem] md:min-h-[3.875rem] md:rounded-2xl md:border md:px-5',
          'lg:grid lg:h-[4.125rem] lg:min-h-[4.125rem]',
          'lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
          'lg:items-center lg:gap-4 lg:px-6 xl:gap-6',
          scrolled ? 'header-glass-scrolled' : 'header-glass',
        )}
      >
        <div className="relative z-10 flex h-full min-w-0 shrink items-center gap-2 sm:gap-2.5 lg:justify-self-start">
          <a
            href="#main-content"
            onClick={handleSkipToMain}
            aria-label={t.a11y.skipToContent}
            className={cn(
              'header-skip-link group/skip order-2 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium whitespace-nowrap',
              'bg-accent text-accent-fg border-transparent shadow-sm',
            )}
          >
            <ArrowDownIcon size={13} aria-hidden="true" className="shrink-0" />
            <span>{t.a11y.skipToContent}</span>
          </a>

          <div className="order-1 shrink-0">
            <Logo />
          </div>
        </div>

        <nav aria-label={t.a11y.mainNav} className="relative z-10 hidden h-full items-center lg:flex lg:justify-self-center">
          <ul className="flex items-center gap-1.5 xl:gap-2">
            {visibleNavItems.map((item) => {
              const active = item.to === activeTo

              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex h-10 shrink-0 items-center px-3.5 text-[0.875rem] whitespace-nowrap transition-colors duration-200 xl:px-4 xl:text-[0.90625rem]',
                      active ? 'text-fg font-semibold' : 'text-fg-muted hover:text-accent-text font-medium',
                    )}
                  >
                    <span>{t.nav[item.id]}</span>
                    {active ? (
                      <m.span
                        layoutId="desktop-nav-active-pill"
                        aria-hidden="true"
                        transition={reducedMotion ? { duration: 0.01 } : PRISM_SPRING}
                        className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[image:var(--header-nav-underline)]"
                      />
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative z-10 flex h-full min-w-0 shrink-0 items-center gap-3 sm:gap-3.5 lg:justify-self-end lg:gap-3">
          <LanguageSwitch />

          <ThemeToggle />

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="tablet-nav-menu"
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className={cn(
              'relative hidden size-11 shrink-0 items-center justify-center rounded-xl transition-[color,border-color,background-color,transform] duration-200 active:scale-95 md:inline-flex lg:hidden',
              menuOpen
                ? 'border-accent/55 bg-accent text-accent-fg border'
                : 'border-line-strong/75 bg-surface/75 dark:bg-surface-raised/75 text-fg hover:border-accent/45 hover:bg-accent/10 hover:text-accent-text border shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]',
            )}
          >
            <span className="relative grid size-5 place-items-center" aria-hidden="true">
              <MenuIcon size={19} className={cn('col-start-1 row-start-1 transition-[transform,opacity] duration-200', menuOpen ? 'scale-50 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100')} />

              <CloseIcon
                size={19}
                className={cn('col-start-1 row-start-1 transition-[transform,opacity] duration-200', menuOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0')}
              />
            </span>
          </button>

          <span aria-hidden="true" className="bg-line-strong/65 hidden h-5 w-px lg:block" />

          <div className="hidden lg:block">
            <Button to="/#contact" size="sm" withArrow className="whitespace-nowrap lg:h-10 lg:px-3.5 lg:text-[0.8125rem] xl:px-4 xl:text-sm">
              {t.nav.join}
            </Button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
          <ScrollProgress />
        </div>
      </div>

      <TabletMenu open={menuOpen} activeTo={activeTo} onClose={closeMenu} />
    </header>
  )
}
