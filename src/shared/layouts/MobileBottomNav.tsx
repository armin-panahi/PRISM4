import { m } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { PRISM_SNAPPY_SPRING } from '@/shared/animations/presets';
import { BookOpenIcon, HomeIcon, LayersIcon, UsersIcon } from '@/shared/components/icons';
import { getActiveNavTo, navItems } from '@/shared/data/navigation';
import { useI18n } from '@/shared/hooks/useI18n';
import type { NavId } from '@/shared/types';
import { cn } from '@/shared/utils/cn';

const NAV_ICONS: Partial<Record<NavId, typeof HomeIcon>> = {
  home: HomeIcon,
  team: UsersIcon,
  projects: LayersIcon,
  insights: BookOpenIcon,
};

export function MobileBottomNav() {
  const { t } = useI18n();
  const { pathname, hash } = useLocation();
  const visibleItems = navItems.filter((item) => item.id !== 'about');
  const activeTo = getActiveNavTo(visibleItems, pathname, hash);

  return (
    <nav
      aria-label={t.a11y.mobileNav}
      className="fixed inset-x-2.5 bottom-[max(0.125rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-[min(24.5rem,calc(100vw-1.25rem))] min-[375px]:bottom-[max(0.375rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 -bottom-1.5 -z-10 h-5 rounded-full bg-[radial-gradient(closest-side,rgb(255_105_0/0.34),transparent)]"
      />

      <div className="header-gradient-frame rounded-full p-px">
        <div className="header-gradient-shell-scrolled relative overflow-hidden rounded-full px-1 py-0.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_180_0/0.78),transparent)]"
          />

          <ul className="grid grid-cols-4 items-center gap-0.5">
            {visibleItems.map((item) => {
              const active = item.to === activeTo;
              const Icon = NAV_ICONS[item.id] ?? HomeIcon;
              return (
                <li key={item.to} className="min-w-0">
                  <m.div whileTap={{ scale: 0.92 }} transition={PRISM_SNAPPY_SPRING}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group relative flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-full px-1.5 py-1 transition-colors duration-200',
                        active ? 'text-accent-fg' : 'text-fg-muted hover:text-fg',
                      )}
                    >
                      {active ? (
                        <m.span
                          layoutId="mobile-bottom-active-pill"
                          aria-hidden="true"
                          transition={PRISM_SNAPPY_SPRING}
                          className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#ff5a00_0%,#ff7a14_55%,#ffb000_100%)] shadow-[0_6px_18px_-4px_rgb(255_95_0/0.58)]"
                        />
                      ) : null}
                      <m.span
                        animate={active ? { y: -0.5, scale: 1.08 } : { y: 0, scale: 1 }}
                        transition={PRISM_SNAPPY_SPRING}
                        className="relative z-10"
                      >
                        <Icon
                          size={18}
                          strokeWidth={active ? 2.3 : 1.75}
                          aria-hidden="true"
                        />
                      </m.span>
                      <span
                        className={cn(
                          'relative z-10 max-w-full truncate text-[11px] leading-tight whitespace-nowrap',
                          active ? 'font-semibold' : 'font-medium',
                        )}
                      >
                        {t.nav[item.id]}
                      </span>
                    </Link>
                  </m.div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
