import { Link } from 'react-router-dom';
import { Logo } from '@/shared/components/brand/Logo';
import { ArrowUpIcon, MailIcon, SocialIcon } from '@/shared/components/icons';
import { Button } from '@/shared/components/ui/Button';
import { Container } from '@/shared/components/ui/Container';
import { IconButton } from '@/shared/components/ui/IconButton';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { fmt, formatYear } from '@/i18n';
import { navItems } from '@/shared/data/navigation';
import { siteConfig } from '@/shared/data/site';
import { useI18n } from '@/shared/hooks/useI18n';
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery';

const NOW = new Date();

export function Footer() {
  const { t, locale } = useI18n();
  const reducedMotion = usePrefersReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const sectionLinks = [
    { to: '/#about', label: t.nav.about },
    { to: '/#team', label: t.nav.team },
    { to: '/#projects', label: t.nav.projects },
    { to: '/#insights', label: t.nav.insights },
    { to: '/#contact', label: t.nav.join },
  ];

  const yearLabel = fmt(t.footer.rights, { year: formatYear(NOW, locale) });

  return (
    <footer className="border-line bg-canvas-alt relative isolate overflow-x-clip border-t">
      <SectionBackdrop variant="footer" />

      <Container className="relative pt-11 pb-[calc(6.75rem+env(safe-area-inset-bottom))] md:pt-14 md:pb-12 lg:pt-18">
        <div className="border-line flex flex-col justify-between gap-6 border-b pb-9 md:flex-row md:items-end md:pb-11">
          <div className="max-w-2xl min-w-0">
            <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
              <span
                aria-hidden="true"
                className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border"
              />
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]"
              />
              <span>{t.hero.visualLabels.studio}</span>
            </p>
            <h2 className="text-title text-fg mt-3.5 font-semibold break-words sm:mt-4">
              {t.footer.ctaTitle}
            </h2>
            <p className="text-lead text-fg-muted mt-3 max-w-xl sm:mt-3.5">
              {t.footer.ctaDescription}
            </p>
          </div>
          <div className="shrink-0">
            <Button to="/#contact" size="lg" withArrow className="max-md:w-full">
              {t.footer.ctaAction}
            </Button>
          </div>
        </div>

        <div className="grid gap-8 py-8 md:grid-cols-12 md:gap-7 md:py-11 lg:gap-10">
          <div className="min-w-0 md:col-span-4 lg:col-span-5">
            <Logo />
            <p className="text-fg-muted mt-4 max-w-sm text-sm leading-[1.88] sm:text-[0.9375rem]">
              {t.footer.tagline}
            </p>
            <p className="text-accent-text mt-2.5 text-xs font-medium">
              {t.hero.visualLabels.vision}
            </p>

            {siteConfig.socials.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={t.a11y.socialLinks}>
                {siteConfig.socials.map((social) => (
                  <li key={social.platform}>
                    <IconButton href={social.href} label={social.label} variant="outline">
                      <SocialIcon platform={social.platform} size={17} />
                    </IconButton>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="border-line/70 grid min-w-0 grid-cols-2 gap-6 border-t pt-7 md:col-span-5 md:gap-6 md:border-s md:border-t-0 md:ps-6 md:pt-0 lg:col-span-4 lg:ps-8">
            <nav aria-label={t.a11y.footerNav} className="min-w-0">
              <h3 className="text-fg text-sm font-semibold">{t.footer.explore}</h3>
              <ul className="mt-3 grid gap-0.5">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-fg-muted hover:text-accent-text inline-flex min-h-11 items-center text-sm transition-colors md:min-h-9"
                    >
                      {t.nav[item.id]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="min-w-0">
              <h3 className="text-fg text-sm font-semibold">{t.footer.sections}</h3>
              <ul className="mt-3 grid gap-0.5">
                {sectionLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-fg-muted hover:text-accent-text inline-flex min-h-11 items-center text-sm transition-colors md:min-h-9"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-line/70 min-w-0 border-t pt-7 md:col-span-3 md:border-s md:border-t-0 md:ps-6 md:pt-0 lg:ps-8">
            <h3 className="text-fg text-sm font-semibold">{t.footer.contactTitle}</h3>
            {siteConfig.email ? (
              <ul className="text-fg-muted mt-4 grid gap-3.5 text-sm">
                <li className="min-w-0">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    dir="ltr"
                    className="text-fg hover:text-accent-text inline-flex min-h-11 max-w-full items-center gap-3 transition-colors md:min-h-9"
                  >
                    <span className="border-line-strong text-accent-text grid size-9 shrink-0 place-items-center rounded-full border">
                      <MailIcon size={16} />
                    </span>
                    <span className="truncate font-medium">{siteConfig.email}</span>
                  </a>
                </li>
              </ul>
            ) : null}
            <p className="text-fg-muted mt-3.5 text-xs leading-relaxed sm:text-sm">
              {t.contact.supportingNote}
            </p>
            <Link
              to="/team"
              className="text-accent-text hover:text-fg mt-3 inline-flex min-h-11 items-center text-xs font-semibold transition-colors md:min-h-9"
            >
              {t.team.viewAll}
            </Link>
          </div>
        </div>

        <div className="border-line text-fg-subtle flex flex-col-reverse items-stretch justify-between gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center sm:text-sm">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-start">
            <p>{yearLabel}</p>
            <span aria-hidden="true">·</span>
            <p>{t.footer.credit}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group rounded-control border-line-strong bg-surface/65 text-fg hover:border-accent hover:text-accent-text inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2 text-xs font-semibold transition-colors active:scale-95 sm:justify-start md:min-h-10"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUpIcon
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </Container>
    </footer>
  );
}
