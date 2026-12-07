import { m } from 'motion/react';
import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PRISM_SPRING } from '@/shared/animations/presets';
import { Logo } from '@/shared/components/brand/Logo';
import { ArrowDownIcon, CloseIcon, MenuIcon } from '@/shared/components/icons';
import { Button } from '@/shared/components/ui/Button';
import { LanguageSwitch } from '@/shared/components/ui/LanguageSwitch';
import { ScrollProgress } from '@/shared/components/ui/ScrollProgress';
import { ThemeToggle } from '@/shared/components/ui/ThemeToggle';
import { getActiveNavTo, navItems } from '@/shared/data/navigation';
import { useI18n } from '@/shared/hooks/useI18n';
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery';
import { useScrolled } from '@/shared/hooks/useScrolled';
import { cn } from '@/shared/utils/cn';
import { TabletMenu } from './TabletMenu';

export function Navbar() {
  const { t } = useI18n();
  const scrolled = useScrolled(16);
  const reducedMotion = usePrefersReducedMotion();
  const { pathname, hash } = useLocation();

  const locationKey = `${pathname}${hash}`;
  const visibleNavItems = navItems.filter((item) => item.id !== 'about');
  const activeTo = getActiveNavTo(visibleNavItems, pathname, hash);

  const [openKey, setOpenKey] = useState<string | null>(null);
  const menuOpen = openKey === locationKey;

  const toggleMenu = useCallback(() => {
    setOpenKey((prev) => (prev === locationKey ? null : locationKey));
  }, [locationKey]);

  const closeMenu = useCallback(() => {
    setOpenKey(null);
  }, []);

  const handleSkipToMain = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById('main-content');
      if (!target) return;
      event.preventDefault();
      closeMenu();
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      target.focus({ preventScroll: true });
    },
    [closeMenu, reducedMotion],
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mq = window.matchMedia('(min-width: 768px) and (max-width: 1023px)');

    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setOpenKey(null);
    };

    mq.addEventListener('change', onChange);

    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full max-w-full md:top-3 md:px-[var(--spacing-gutter)]">
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-[14%] -top-4 -z-10 hidden h-20 rounded-full bg-[radial-gradient(closest-side,rgb(255_110_0/0.24),transparent)] transition-opacity duration-300 md:block',
          scrolled ? 'opacity-100' : 'opacity-75',
        )}
      />

      <div
        className={cn(
          'max-w-page relative z-10 mx-auto w-full min-w-0 transition-[box-shadow,opacity] duration-300',
          'md:header-gradient-frame md:rounded-2xl md:p-px',
          scrolled && 'md:shadow-[0_18px_48px_-16px_rgb(0_0_0/0.42)]',
        )}
      >
        <div
          className={cn(
            'relative flex h-12 min-h-12 w-full min-w-0 items-center justify-between gap-2 overflow-hidden sm:gap-4',
            'px-[var(--spacing-gutter)]',
            'transition-[background-image,box-shadow,border-color] duration-300',
            'max-md:border-b',
            scrolled
              ? 'max-md:header-gradient-shell-scrolled max-md:border-line-strong/80 max-md:shadow-[0_10px_30px_-14px_rgb(0_0_0/0.45)]'
              : 'max-md:header-gradient-shell max-md:border-line/70',
            'md:h-[4.1rem] md:min-h-[4.1rem]',
            'md:rounded-[calc(1rem-1px)] md:px-4',
            'lg:grid lg:h-[4.25rem] lg:min-h-[4.25rem]',
            'lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]',
            'lg:items-center lg:gap-4 lg:px-5 xl:gap-6',
            scrolled ? 'md:header-gradient-shell-scrolled' : 'md:header-gradient-shell',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-x-8 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_105_0/0.78)_30%,rgb(255_176_0/0.78)_70%,transparent)] transition-opacity duration-300 md:inset-x-10 md:top-0 md:bottom-auto',
              scrolled ? 'opacity-100' : 'opacity-70',
            )}
          />

          <div className="flex h-full min-w-0 shrink items-center gap-2 sm:gap-2.5 lg:justify-self-start">
            <a
              href="#main-content"
              onClick={handleSkipToMain}
              aria-label={t.a11y.skipToContent}
              className={cn(
                'header-skip-link group/skip order-2 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium whitespace-nowrap',
                'text-accent-fg shadow-cta border-transparent bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)]',
              )}
            >
              <ArrowDownIcon size={13} aria-hidden="true" className="shrink-0" />
              <span>{t.a11y.skipToContent}</span>
            </a>

            <div className="order-1 shrink-0">
              <Logo />
            </div>
          </div>

          <nav
            aria-label={t.a11y.mainNav}
            className="hidden h-full items-center lg:flex lg:justify-self-center"
          >
            <ul className="flex items-center gap-1 xl:gap-2">
              {visibleNavItems.map((item) => {
                const active = item.to === activeTo;

                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative inline-flex h-10 shrink-0 items-center rounded-lg px-3.5 text-[0.9rem] whitespace-nowrap transition-colors duration-200 xl:px-4',
                        active
                          ? 'text-fg font-semibold'
                          : 'text-fg-muted hover:text-fg font-medium',
                      )}
                    >
                      <span className="relative z-10">{t.nav[item.id]}</span>
                      {active ? (
                        <m.span
                          layoutId="desktop-nav-active-pill"
                          aria-hidden="true"
                          transition={PRISM_SPRING}
                          className="absolute inset-x-2.5 bottom-1.5 h-[2px] rounded-full bg-[linear-gradient(90deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] shadow-[0_2px_10px_rgb(255_105_0/0.65)]"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex h-full min-w-0 shrink-0 items-center gap-1.5 sm:gap-2.5 lg:justify-self-end">
            <div className="md:border-line/75 md:bg-canvas/45 max-md:contents md:inline-flex md:items-center md:gap-1 md:rounded-full md:border md:p-1 md:shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]">
              <LanguageSwitch className="max-sm:w-10 max-sm:justify-center max-sm:px-0 md:border-transparent md:bg-transparent md:shadow-none" />

              <span
                aria-hidden="true"
                className="bg-line-strong/65 hidden h-4 w-px md:block"
              />

              <ThemeToggle className="md:border-transparent md:bg-transparent md:shadow-none" />
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="tablet-nav-menu"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className={cn(
                'relative hidden size-10 shrink-0 items-center justify-center rounded-xl transition-[color,border-color,background-color,box-shadow,transform] duration-200 active:scale-95 md:inline-flex lg:hidden',
                menuOpen
                  ? 'border-accent/60 text-accent-fg border bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] shadow-[0_6px_18px_-4px_rgb(255_95_0/0.58)]'
                  : 'border-line-strong/80 bg-canvas/55 text-fg hover:border-accent/60 hover:bg-accent/10 hover:text-accent-text border',
              )}
            >
              <span
                className="relative grid size-5 place-items-center"
                aria-hidden="true"
              >
                <MenuIcon
                  size={19}
                  className={cn(
                    'col-start-1 row-start-1 transition-[transform,opacity] duration-200',
                    menuOpen
                      ? 'scale-50 rotate-90 opacity-0'
                      : 'scale-100 rotate-0 opacity-100',
                  )}
                />

                <CloseIcon
                  size={19}
                  className={cn(
                    'col-start-1 row-start-1 transition-[transform,opacity] duration-200',
                    menuOpen
                      ? 'scale-100 rotate-0 opacity-100'
                      : 'scale-50 -rotate-90 opacity-0',
                  )}
                />
              </span>
            </button>

            <div className="hidden lg:block">
              <Button
                to="/#contact"
                size="sm"
                withArrow
                className="whitespace-nowrap lg:px-3 lg:text-[0.8125rem] xl:px-4 xl:text-sm"
              >
                {t.nav.join}
              </Button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            <ScrollProgress />
          </div>
        </div>
      </div>

      <TabletMenu open={menuOpen} activeTo={activeTo} onClose={closeMenu} />
    </header>
  );
}
