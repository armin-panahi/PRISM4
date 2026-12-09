import { Link } from 'react-router'
import { Logo } from '../components/brand/Logo'
import { ArrowRightIcon, ArrowUpIcon, MailIcon, SocialIcon } from '../components/icons/index'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { IconButton } from '../components/ui/IconButton'
import { SectionBackdrop } from '../components/ui/SectionBackdrop'
import { fmt, formatYear } from '../i18n/index'
import { siteConfig } from '../data/site'
import { useI18n } from '../hooks/useI18n'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import styles from './Footer.module.css'

const NOW = new Date()

export function Footer() {
  const { t, locale } = useI18n()
  const reducedMotion = usePrefersReducedMotion()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const sectionLinks = [
    { to: '/#about', label: t.nav.about },
    { to: '/#team', label: t.nav.team },
    { to: '/#projects', label: t.nav.projects },
    { to: '/#insights', label: t.nav.insights },
    { to: '/#contact', label: t.nav.join },
  ]

  const yearLabel = fmt(t.footer.rights, { year: formatYear(NOW, locale) })

  return (
    <footer className={styles.footerRoot}>
      <div aria-hidden="true" className={styles.footerAtmosphere} />
      <SectionBackdrop variant="footer" />

      <Container className="relative pt-10 pb-[calc(6.75rem+env(safe-area-inset-bottom))] md:pt-12 md:pb-11 lg:pt-14">
        <div className={styles.topBand}>
          <div className={styles.topBandLead}>
            <p className={styles.studioEyebrow}>
              <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]" />
              <span>{t.hero.visualLabels.studio}</span>
            </p>
            <h2 className={styles.ctaTitle}>{t.footer.ctaTitle}</h2>
            <p className={styles.ctaDescription}>{t.footer.ctaDescription}</p>
          </div>
          <div className="shrink-0">
            <Button to="/#contact" size="md" withArrow className="max-md:w-full">
              {t.footer.ctaAction}
            </Button>
          </div>
        </div>

        <div className={styles.columnsGrid}>
          <div className={styles.brandCol}>
            <Logo />
            <p className={styles.tagline}>{t.footer.tagline}</p>
            <p className={styles.visionLine}>{t.hero.visualLabels.vision}</p>

            {siteConfig.socials.length > 0 ? (
              <ul className={styles.socialList} aria-label={t.a11y.socialLinks}>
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

          <nav aria-label={t.a11y.footerNav} className={styles.navCol}>
            <h3 className={styles.colHeading}>{t.footer.sections}</h3>
            <ul className={styles.navList}>
              {sectionLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.contactCol}>
            <h3 className={styles.colHeading}>{t.footer.contactTitle}</h3>
            {siteConfig.email ? (
              <ul className="mt-4 grid gap-3.5 text-sm">
                <li className="min-w-0">
                  <a href={`mailto:${siteConfig.email}`} dir="ltr" className={styles.emailLink}>
                    <span className={styles.emailBadge}>
                      <MailIcon size={16} />
                    </span>
                    <span className="truncate font-medium">{siteConfig.email}</span>
                  </a>
                </li>
              </ul>
            ) : null}
            <p className={styles.contactNote}>{t.contact.supportingNote}</p>
            <Link to="/team" className={styles.teamLink}>
              <span>{t.team.viewAll}</span>
              <ArrowRightIcon size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-start">
            <p>{yearLabel}</p>
            <span aria-hidden="true">·</span>
            <p>{t.footer.credit}</p>
          </div>

          <button type="button" onClick={scrollToTop} className={`group ${styles.backToTopBtn}`}>
            <span>{t.footer.backToTop}</span>
            <ArrowUpIcon size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
