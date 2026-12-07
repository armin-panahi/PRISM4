import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { fadeUp, stagger } from '@/shared/animations/presets';
import { Logo } from '@/shared/components/brand/Logo';
import { CloseIcon, SocialIcon } from '@/shared/components/icons';
import { Button } from '@/shared/components/ui/Button';
import { IconButton } from '@/shared/components/ui/IconButton';
import { LanguageSwitch } from '@/shared/components/ui/LanguageSwitch';
import { ThemeToggle } from '@/shared/components/ui/ThemeToggle';
import { siteConfig } from '@/shared/data/site';
import { useFocusTrap } from '@/shared/hooks/useFocusTrap';
import { useI18n } from '@/shared/hooks/useI18n';
import { useLockBodyScroll } from '@/shared/hooks/useLockBodyScroll';
import type { NavItem } from '@/shared/types';
import { cn } from '@/shared/utils/cn';

interface MobileMenuProps {
  id: string;
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  activeTo?: string;
}

const loadFeatures = () =>
  import('@/shared/animations/motionFeatures').then((module) => module.default);
const EASE = [0.16, 1, 0.3, 1] as const;

export default function MobileMenu({
  id,
  open,
  onClose,
  items,
  activeTo,
}: MobileMenuProps) {
  const { t, dir } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, open, onClose);
  useLockBodyScroll(open);

  const origin = `${dir === 'rtl' ? 8 : 92}% 28px`;

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        <AnimatePresence>
          {open ? (
            <m.div
              ref={panelRef}
              id={id}
              // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
              role="dialog"
              aria-modal="true"
              aria-label={t.a11y.menu}
              className="bg-canvas px-gutter fixed inset-0 z-[60] flex flex-col overflow-y-auto pt-4 pb-8 lg:hidden"
              initial={{ clipPath: `circle(0% at ${origin})` }}
              animate={{ clipPath: `circle(150% at ${origin})` }}
              exit={{
                clipPath: `circle(0% at ${origin})`,
                transition: { duration: 0.35, ease: EASE },
              }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -end-24 -top-24 size-[26rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
              />

              <div className="relative flex h-16 items-center justify-between">
                <Logo onClick={onClose} />
                <IconButton label={t.a11y.closeMenu} variant="outline" onClick={onClose}>
                  <CloseIcon />
                </IconButton>
              </div>

              <m.nav
                aria-label={t.a11y.mainNav}
                className="relative mt-8"
                variants={stagger}
                initial="hidden"
                animate="visible"
              >
                <ul className="flex flex-col">
                  {items
                    .filter((item) => item.id !== 'about')
                    .map((item) => {
                      const active = item.to === activeTo;
                      return (
                        <m.li
                          key={item.to}
                          variants={fadeUp}
                          className="border-line border-b"
                        >
                          <Link
                            to={item.to}
                            onClick={onClose}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'flex min-h-16 items-center justify-between py-3 text-3xl font-semibold tracking-tight transition-colors',
                              active
                                ? 'text-accent-text'
                                : 'text-fg hover:text-accent-text',
                            )}
                          >
                            {t.nav[item.id]}
                            {active ? (
                              <span
                                aria-hidden="true"
                                className="bg-accent size-2 rounded-full"
                              />
                            ) : null}
                          </Link>
                        </m.li>
                      );
                    })}
                </ul>
              </m.nav>

              <div className="relative mt-auto pt-10">
                <div className="mb-5 flex items-center gap-3">
                  <LanguageSwitch />
                  <ThemeToggle />
                </div>
                <Button to="/#contact" onClick={onClose} fullWidth size="lg" withArrow>
                  {t.nav.join}
                </Button>
                {siteConfig.socials.length > 0 ? (
                  <ul className="mt-6 flex gap-2" aria-label={t.a11y.socialLinks}>
                    {siteConfig.socials.map((social) => (
                      <li key={social.platform}>
                        <IconButton
                          href={social.href}
                          label={social.label}
                          variant="outline"
                        >
                          <SocialIcon platform={social.platform} size={18} />
                        </IconButton>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </LazyMotion>
    </MotionConfig>
  );
}
